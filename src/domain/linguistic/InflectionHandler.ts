import fs from 'fs';
import path from 'path';

function loadVerbConjugations(): Record<string, unknown> {
  const candidates = [
    path.join(process.cwd(), 'public', 'data', 'linguistic', 'verb-conjugations.json'),
    path.resolve(__dirname, '../../../public/data/linguistic/verb-conjugations.json'),
  ];
  for (const filePath of candidates) {
    try {
      if (fs.existsSync(filePath)) {
        const raw = fs.readFileSync(filePath, 'utf-8').replace(/^\uFEFF/, '');
        return JSON.parse(raw) as Record<string, unknown>;
      }
    } catch {
      // Fallback to next candidate or empty object
    }
  }
  return {};
}

const verbConjugationsData = loadVerbConjugations();

/**
 * P4-005: InflectionHandler
 * Kök + ek -> çekimli form. Önce kendi verb-conjugations.json veritabanına bakar,
 * orada yoksa eski basit yöntemle (kök + sonek) üretir. Vikisözlük'e canlı bağlı değildir.
 */

import {
  CAUSATIVE_PREFIXES,
  CircassianDialect,
  VERB_INFLECTION_TABLE,
  VerbInflectionRule,
  VerbTemplateZone,
  combineMorphemesPhonologically,
} from '../grammar';

export interface InflectionHandlerInput {
  rootId: string;
  morphemeIds: string[];
  rule: 'suffix' | 'prefix' | 'compound' | 'reduplication';
  dialect?: CircassianDialect;
  applyPhonology?: boolean;
}

export interface InflectionHandlerOutput {
  form: string;
  components: string[];
  rule: string;
  confidence: number;
}

export interface Root {
  id: string;
  form: string;
}

export interface Morpheme {
  id: string;
  form: string;
  type: 'lexical' | 'grammatical';
  zone?: VerbTemplateZone;
}

export class InflectionHandler {
  private verbConjugations: Record<string, any>;
  private roots: Map<string, Root>;
  private morphemes: Map<string, Morpheme>;

  constructor(
    roots: Root[],
    morphemes: Morpheme[],
    verbConjugations: Record<string, any> = verbConjugationsData as any
  ) {
    this.roots = new Map(roots.map((r) => [r.id, r]));
    this.morphemes = new Map(morphemes.map((m) => [m.id, m]));
    this.verbConjugations = verbConjugations;
  }

  inflect(input: InflectionHandlerInput): InflectionHandlerOutput {
    const root = this.roots.get(input.rootId);
    if (!root) {
      return { form: '', components: [], rule: input.rule, confidence: 0 };
    }
    if (input.rule === 'reduplication') {
      const form = `${root.form}-${root.form}`;
      return { form, components: [root.form, root.form], rule: input.rule, confidence: 1.0 };
    }
    const components: string[] = [root.form];
    let form = root.form;
    let resolvedCount = 0;
    for (const mid of input.morphemeIds) {
      const m = this.morphemes.get(mid);
      if (m) {
        resolvedCount += 1;
        components.push(m.form);
        if (input.rule === 'prefix') {
          form = input.applyPhonology ? combineMorphemesPhonologically(m.form, form) : m.form + form;
        } else {
          form = form + m.form;
        }
      }
    }
    const confidence = input.morphemeIds.length === 0 ? 1.0 : Number((resolvedCount / input.morphemeIds.length).toFixed(2));
    return { form, components, rule: input.rule, confidence };
  }

  inflectAll(inputs: InflectionHandlerInput[]): InflectionHandlerOutput[] {
    return inputs.map((i) => this.inflect(i));
  }

  deriveCausative(stem: string, dialect: CircassianDialect = 'kabardian'): InflectionHandlerOutput {
    const cleanStem = stem.trim();
    if (!cleanStem) {
      return { form: '', components: [], rule: 'causative', confidence: 0 };
    }
    const prefix = CAUSATIVE_PREFIXES[dialect][0] || 'гъэ';
    if (CAUSATIVE_PREFIXES[dialect].some((p) => cleanStem.startsWith(p))) {
      return { form: cleanStem, components: [cleanStem], rule: 'causative_already_marked', confidence: 0.9 };
    }
    const form = combineMorphemesPhonologically(prefix, cleanStem);
    return { form, components: [prefix, cleanStem], rule: 'causative', confidence: 1.0 };
  }

  /**
   * Tam tablo erisimi:
   * getConjugation('лъэӀуэн','indicative','present','1sg',false) -> солъаӀуэр
   * getConjugation('лъэӀуэн','imperative',null,'2sg',false) -> лъаӀуэ
   * getConjugation('лъэӀуэн','participles','subject','1sg',false) -> сылъаӀуэ (subject + present varsayilan)
   * getConjugation('лъэӀуэн','participles','subject','1sg',false,'perfect') -> сылъэӀуа gibi alt zaman da verilebilir
   */
  getConjugation(
    verb: string,
    mood: string,
    tense: string | null,
    person: string,
    negative = false,
    subTense: string = 'present'
  ): InflectionHandlerOutput {
    const ruleName = `${mood}_${tense ?? ''}_${person}`;
    const entry = this.verbConjugations[verb?.trim()];
    if (!entry) {
      return { form: '', components: [], rule: ruleName, confidence: 0 };
    }
    const conj = entry.conjugations?.[mood];
    if (!conj) {
      return { form: '', components: [], rule: ruleName, confidence: 0 };
    }
    const pick = (table: any): string | undefined => {
      if (!table) return undefined;
      // dogrudan kisi tablosu: { positive: { 1sg: ... }, negative: {...} }
      if (table.positive && typeof table.positive === 'object' && typeof table.positive[person] === 'string') {
        return negative ? table.negative?.[person] : table.positive?.[person];
      }
      // iki katmanli: { present: { positive... }, perfect: {...} } -> subTense'e bak, yoksa present'e bak
      if (table[subTense]?.positive) {
        return negative ? table[subTense].negative?.[person] : table[subTense].positive?.[person];
      }
      if (table.present?.positive) {
        return negative ? table.present.negative?.[person] : table.present.positive?.[person];
      }
      // dubitative gibi: { ghen_...: { positive... }, ghent_...: {...} } -> ilk buldugunu al
      for (const sub of Object.values<any>(table)) {
        const f = pick(sub);
        if (f) return f;
      }
      return undefined;
    };

    // 1. tense yoksa: mood dogrudan kisi tablosu (surprise, optative, imperative gibi)
    if (!tense) {
      const form = pick(conj);
      if (form) return { form, components: [form], rule: ruleName, confidence: 1.0 };
      return { form: '', components: [], rule: ruleName, confidence: 0 };
    }
    // 2. tense varsa: conj[tense] icine bak
    const form = pick(conj[tense]);
    if (form) return { form, components: [form], rule: ruleName, confidence: 1.0 };
    // 3. Geri uyum: conj dogrudan tense ise (eski duz yapi)
    const fallback = pick(conj);
    if (fallback) return { form: fallback, components: [fallback], rule: ruleName, confidence: 1.0 };
    return { form: '', components: [], rule: ruleName, confidence: 0 };
  }

  getFullEntry(verb: string): any | null {
    return this.verbConjugations[verb?.trim()] ?? null;
  }

  inflectVerbStem(
    infinitiveOrStem: string,
    tenseOrMood: VerbInflectionRule['tenseOrMood'],
    dialect: CircassianDialect = 'kabardian',
    negative = false,
    person: string = '3sg'
  ): InflectionHandlerOutput {
    const clean = infinitiveOrStem.trim();
    if (!clean) {
      return { form: '', components: [], rule: tenseOrMood, confidence: 0 };
    }

    // 1. Kendi veritabaninda ara - yeni yapi: indicative.present gibi
    const entry = this.verbConjugations[clean];
    if (entry?.conjugations?.indicative?.[tenseOrMood]) {
      const table = entry.conjugations.indicative[tenseOrMood];
      const form = negative ? table.negative?.[person] : table.positive?.[person];
      if (form) {
        return { form, components: [form], rule: `indicative_${tenseOrMood}_${person}`, confidence: 1.0 };
      }
    }
    // 1b. Eski duz yapi geriye donuk uyum: conjugations[tense][person]
    if (entry?.conjugations?.[tenseOrMood]?.[person]) {
      const table = entry.conjugations[tenseOrMood];
      const form = negative ? table[person].negative : table[person].positive;
      if (form) {
        return { form, components: [form], rule: `${tenseOrMood}_${person}`, confidence: 1.0 };
      }
    }
    // 1c. infinitive tekil
    if (tenseOrMood === 'infinitive' && entry?.conjugations?.infinitive) {
      const form = negative ? entry.conjugations.infinitive.negative : entry.conjugations.infinitive.positive;
      if (form) return { form, components: [form], rule: 'infinitive', confidence: 1.0 };
    }

    // 2. Fallback: eski yontem
    const bareStem = clean.endsWith('н') && clean.length > 2 ? clean.slice(0, -1) : clean;
    const rule = VERB_INFLECTION_TABLE.find((r) => r.tenseOrMood === tenseOrMood);
    if (!rule) {
      return { form: clean, components: [clean], rule: tenseOrMood, confidence: 0.5 };
    }
    const suffix = negative && rule.negativeSuffix ? rule.negativeSuffix : dialect === 'adyghe' ? rule.adygheSuffix : rule.kabardianSuffix;
    const form = bareStem + suffix;
    return { form, components: [bareStem, suffix], rule: `${tenseOrMood}${negative ? '_neg' : ''}`, confidence: 1.0 };
  }
}