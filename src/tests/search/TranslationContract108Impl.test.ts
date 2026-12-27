import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import type { CanonicalLexemeRecord } from '@/lib/linguistic/canonicalLexemesCache';
import { normalizeAramaResult } from '@/lib/search/aramaViewModel';
import {
  extractStructuredSenses,
  searchMultilingualCrossDialect,
} from '@/lib/search/multilingualSearchEngine';
import {
  isStaleSingleSenseLegacyClone,
  resolveCanonicalTranslation,
  resolveSenseTranslationField,
} from '@/lib/search/translationFieldResolver';
import type { TranslationFieldCarrier } from '@/types/dictionary';

const ROOT = process.cwd();
const LEXEMES_PATH = path.join(ROOT, 'public/data/linguistic/lexemes.json');
const HARVEST_105_CSV = path.join(
  ROOT,
  'docs/governance/reports/AG_DICT_HARVEST_ENRICHMENT_105_DECISIONS.csv',
);

function parseCsvLine(line: string): string[] {
  const out: string[] = [];
  let cur = '';
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (inQuotes) {
      if (ch === '"' && line[i + 1] === '"') {
        cur += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        cur += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ',') {
      out.push(cur);
      cur = '';
    } else {
      cur += ch;
    }
  }
  out.push(cur);
  return out;
}

describe('AG-DICT-TRANSLATION-CONTRACT-108-IMPLEMENTATION — Phase A–C regression suite (12 scenarios)', () => {
  const lexemes = JSON.parse(fs.readFileSync(LEXEMES_PATH, 'utf8')) as CanonicalLexemeRecord[];
  const byId = new Map(lexemes.map((l) => [l.id, l]));

  it('1) canonical translations.* wins over conflicting legacy fields for TR/EN/RU/AR', () => {
    const rec: TranslationFieldCarrier = {
      tr: 'eski tr',
      meaning: 'eski meaning',
      en: 'legacy en',
      ru: 'старый ru',
      ar: 'قديم ar',
      translations: {
        tr: 'kanonik tr',
        en: 'canonical en',
        ru: 'канонический ru',
        ar: 'صحيح ar',
      },
    };
    expect(resolveCanonicalTranslation(rec, 'tr')).toBe('kanonik tr');
    expect(resolveCanonicalTranslation(rec, 'en')).toBe('canonical en');
    expect(resolveCanonicalTranslation(rec, 'ru')).toBe('канонический ru');
    expect(resolveCanonicalTranslation(rec, 'ar')).toBe('صحيح ar');
  });

  it('2) conflicting legacy values do not leak into single-sense structured extraction or search index', () => {
    const ashch = byId.get('L-ASHCH-2')!;
    expect(isStaleSingleSenseLegacyClone(ashch, ashch.senses![0], 'ru', ashch.senses!.length)).toBe(true);
    expect(isStaleSingleSenseLegacyClone(ashch, ashch.senses![0], 'en', ashch.senses!.length)).toBe(true);
    const structured = extractStructuredSenses(ashch);
    expect(structured[0]?.ru).toBeUndefined();
    expect(structured[0]?.en).toBeUndefined();
    expect(structured[0]?.ar).toBe('ذلك، هناك، هو .. لـ');
  });

  it('3) safe fallback applies when translations object is missing or malformed', () => {
    expect(resolveCanonicalTranslation({ translations: undefined, en: 'safe en' }, 'en')).toBe('safe en');
    expect(resolveCanonicalTranslation({ translations: null, ru: 'резерв' }, 'ru')).toBe('резерв');
    expect(resolveCanonicalTranslation({ translations: 'bad', tr: 'güvenli tr' }, 'tr')).toBe('güvenli tr');
    expect(resolveCanonicalTranslation({ translations: {}, tr: '', meaning: 'yedek meaning' }, 'tr')).toBe('yedek meaning');
  });

  it('4) strict default blocks unverified LEGACY_ONLY_TRANS_EMPTY non-TR entries from auto-entering search', () => {
    const cov217 = byId.get('L-ADY-COV-217')!;
    expect(cov217.translations?.ar).toBeUndefined();
    expect(resolveCanonicalTranslation(cov217, 'ar')).toBe('');
    expect(resolveCanonicalTranslation(cov217, 'ar', { allowLegacyFallback: true })).toBe('صنّارة حياكة، إبرة معقوفة');
  });

  it('5) L-ZEKHUM stale legacy Russian (охранять/сохранить/сберечь) produces ZERO false search matches', () => {
    const zekhum = byId.get('L-ZEKHUM')!;
    expect(resolveCanonicalTranslation(zekhum, 'ru')).toBe('');
    for (const q of ['охранять', 'сохранить', 'сберечь']) {
      const res = searchMultilingualCrossDialect(q, { mode: 'tam', limit: 50 });
      expect(res.lexemeMatches.some((l) => l.id === 'L-ZEKHUM'), `L-ZEKHUM leaked for "${q}"`).toBe(false);
    }
    const whenRes = searchMultilingualCrossDialect('when', { mode: 'tam', limit: 50 });
    expect(whenRes.lexemeMatches.some((l) => l.id === 'L-ZEKHUM')).toBe(true);
  });

  it('6) L-ASHCH-2 stale EN/RU (клейстер/wheatpaste/flourpaste) produces ZERO false matches while canonical matches work', () => {
    for (const badQ of ['клейстер', 'wheatpaste', 'flourpaste']) {
      const res = searchMultilingualCrossDialect(badQ, { mode: 'tam', limit: 50 });
      expect(res.lexemeMatches.some((l) => l.id === 'L-ASHCH-2'), `L-ASHCH-2 leaked for "${badQ}"`).toBe(false);
    }
    const canonicalRu = searchMultilingualCrossDialect('того', { mode: 'tam', limit: 50 });
    expect(canonicalRu.lexemeMatches.some((l) => l.id === 'L-ASHCH-2')).toBe(true);
    const canonicalForm = searchMultilingualCrossDialect('ащ', { mode: 'tam', limit: 50 });
    expect(canonicalForm.lexemeMatches.some((l) => l.id === 'L-ASHCH-2')).toBe(true);
  });

  it('7) aramaViewModel.normalizeAramaResult enforces canonical translations.* priority consistently', () => {
    const norm = normalizeAramaResult({
      id: 'L-VM-108',
      form: 'ащ',
      tr: 'eski tr',
      meaning: 'eski meaning',
      en: 'legacy en',
      ru: 'клейстер',
      translations: { tr: 'kanonik tr', en: 'canonical en', ru: 'тот, того' },
    });
    expect(norm.tr).toBe('kanonik tr');
    expect(norm.en).toBe('canonical en');
    expect(norm.ru).toBe('тот, того');

    // Empty translations object preserves legacy compatibility for minimal DTOs when tr missing
    const minimal = normalizeAramaResult({
      id: 'DICT-MIN',
      form: 'псы',
      tr: 'su',
      en: 'water',
      ru: 'вода',
    });
    expect(minimal.tr).toBe('su');
    expect(minimal.en).toBe('water');
    expect(minimal.ru).toBe('вода');
  });

  it('8) preserves multi-sense senses[] intact (L-K1UE-IMP + s.translations.ar priority)', () => {
    const k1ue = byId.get('L-K1UE-IMP')!;
    expect(k1ue.senses?.length).toBeGreaterThan(1);
    const structured = extractStructuredSenses(k1ue);
    expect(structured.some((s) => s.ru === 'иди!')).toBe(true);
    expect(structured.some((s) => s.tr === 'gelmek')).toBe(true);

    expect(
      resolveSenseTranslationField({ ar: 'قديم', translations: { ar: 'جديد' } }, 'ar'),
    ).toBe('جديد');
  });

  it('9) keeps ADY / KBD / COMMON dialect separation intact', () => {
    const earth = searchMultilingualCrossDialect('toprak', { mode: 'tam', limit: 30 });
    const earthC = earth.conceptMatches.find((c) => c.conceptId === 'EARTH');
    expect(earthC?.kbd.some((m) => m.dialect === 'KBD' && m.form === 'щӀы')).toBe(true);
    expect(earthC?.ady.some((m) => m.dialect === 'ADY' && m.form === 'чӀы')).toBe(true);

    const water = searchMultilingualCrossDialect('su', { mode: 'tam', limit: 30 });
    const waterC = water.conceptMatches.find((c) => c.conceptId === 'WATER');
    expect(waterC?.common.some((m) => m.dialect === 'COMMON' && m.id === 'L-PSY')).toBe(true);
  });

  it('10) keeps Concept uniqueness and exact_form ranking intact', () => {
    const el = searchMultilingualCrossDialect('el', { mode: 'tam', limit: 20 });
    expect(new Set(el.conceptMatches.map((c) => c.conceptId)).size).toBe(el.conceptMatches.length);

    const psyne = searchMultilingualCrossDialect('псынэ', { mode: 'tam', limit: 20 });
    expect(psyne.lexemeMatches[0]?.form).toBe('псынэ');
    expect(psyne.lexemeMatchMeta.get(psyne.lexemeMatches[0].id)?.matchType).toBe('exact_form');
  });

  it('11) reads all 85 Harvest 105 APPROVED_FILL entries (79 AR + 6 RU) accurately', () => {
    const lines = fs.readFileSync(HARVEST_105_CSV, 'utf8').trim().split(/\r?\n/);
    const header = parseCsvLine(lines[0]);
    const idxId = header.indexOf('lexeme_id');
    const idxLang = header.indexOf('target_lang');
    const idxVal = header.indexOf('proposed_value');
    const idxDec = header.indexOf('decision_105');

    let arOk = 0;
    let ruOk = 0;
    for (let i = 1; i < lines.length; i++) {
      const cols = parseCsvLine(lines[i]);
      if (cols[idxDec] !== 'APPROVED_FILL') continue;
      const lex = byId.get(cols[idxId]);
      const lang = cols[idxLang] as 'ar' | 'ru';
      expect(resolveCanonicalTranslation(lex, lang), `${cols[idxId]}.${lang}`).toBe(cols[idxVal].trim());
      if (lang === 'ar') arOk += 1;
      if (lang === 'ru') ruOk += 1;
    }
    expect(arOk).toBe(79);
    expect(ruOk).toBe(6);

    expect(searchMultilingualCrossDialect('срочно', { mode: 'tam', limit: 20 }).lexemeMatches.some((l) => l.id === 'ADY-110-0314')).toBe(true);
    expect(searchMultilingualCrossDialect('мятый', { mode: 'tam', limit: 20 }).lexemeMatches.some((l) => l.id === 'ADY-110-0080')).toBe(true);
    expect(searchMultilingualCrossDialect('баӀо', { mode: 'tam', limit: 20 }).lexemeMatches.some((l) => l.id === 'ADY-110-0033')).toBe(true);
  });

  it('12) never throws on missing, null, or malformed translations objects', () => {
    const cases: unknown[] = [null, undefined, {}, { translations: null }, { translations: 123 }, { translations: [] }, { translations: { tr: { bad: true } } }];
    for (const c of cases) {
      expect(() => resolveCanonicalTranslation(c as TranslationFieldCarrier, 'tr')).not.toThrow();
      expect(() => resolveCanonicalTranslation(c as TranslationFieldCarrier, 'ar')).not.toThrow();
    }
    expect(isStaleSingleSenseLegacyClone(null, null, 'ru', 1)).toBe(false);
    expect(isStaleSingleSenseLegacyClone(byId.get('L-ASHCH-2'), byId.get('L-ASHCH-2')!.senses![0], 'ru', 2)).toBe(false);
  });
});
