/**
 * VerbConjugator v2 - Tam slot tabanli fiil cekimi
 * MORPH-RULE-002: Wikipedia Circassian morphology slot template -12..+7
 * Fiil = [-12..-1] + [0 ROOT] + [+1..+7]
 * Ornek: къэмыкӀуэжыфынутэмэ = къэ- + мы- + кӀуэ + -ж + -ф + -ну + -тэ + -мэ
 */
export interface VerbSpec {
  infinitive: string;
  directional?: string;
  causative?: string;
  root: string;
  thematic: 'э' | 'ы';
  meaningTr?: string;
}
export type Person = 'сэ' | 'уэ' | 'абы' | 'дэ' | 'фэ' | 'абыхэм';
export const PERSONS: Person[] = ['сэ', 'уэ', 'абы', 'дэ', 'фэ', 'абыхэм'];
const PERSON_MARKER: Record<Person, string> = {
  'сэ': 'з', 'уэ': 'б', 'абы': 'й', 'дэ': 'д', 'фэ': 'в', 'абыхэм': '',
};
function personMarker(p: Person, after: string): string {
  if (p === 'абы' && after.startsWith('гъэ')) return 'и';
  if (p === 'абыхэм') return '';
  return PERSON_MARKER[p];
}
function negMarker(p: Person): string { return 'мы'; }
export interface ConjugationTable {
  infinitive: string;
  neg_infinitive: string;
  infinitive_personal: { positive: Record<Person, string>; negative: Record<Person, string> };
  imperative: { positive: Record<string, string>; negative: Record<string, string> };
  indicative: Record<string, Record<Person, string>>;
  interrogative: Record<string, Record<Person, string>>;
  conditional: Record<string, Record<Person, string>>;
}
// ---- v1: iki fiilden cikan kural (geriye uyumlu) ----
export function generateConjugation(spec: VerbSpec): ConjugationTable {
  const dir = spec.directional || '';
  const caus = spec.causative || '';
  const govde = caus + spec.root;
  const govdeThematic = govde + spec.thematic;
  const infinitive = dir + govdeThematic + 'н';
  const stemFor = (p: Person, neg = false): string => {
    const m = personMarker(p, caus);
    const negStr = neg ? negMarker(p) : '';
    if (neg && p === 'уэ') return dir + 'у' + negStr + govde;
    if (neg && p === 'абыхэм') return dir + 'а' + negStr + govde;
    if (neg && p === 'абы') return dir + 'и' + negStr + govde;
    if (neg && p === 'сэ') return dir + m + negStr + govde;
    if (!neg && p === 'абыхэм' && dir) return dir.slice(0, -1) + 'а' + govde;
    if (!neg && p === 'абы' && dir) return dir.slice(0, -1) + 'и' + govde;
    return dir + m + govde;
  };
  const mapPersons = (fn: (p: Person) => string): Record<Person, string> => {
    const out = {} as Record<Person, string>;
    for (const p of PERSONS) out[p] = fn(p);
    return out;
  };
  const pastStem = (p: Person, neg = false): string => stemFor(p, neg) + 'а';
  return {
    infinitive,
    neg_infinitive: dir + 'мы' + govdeThematic + 'н',
    infinitive_personal: {
      positive: mapPersons((p) => stemFor(p) + spec.thematic + 'н'),
      negative: mapPersons((p) => stemFor(p, true) + spec.thematic + 'н'),
    },
    imperative: {
      positive: { 'уэ': dir + govdeThematic + 'ж!', 'фэ': dir + 'в' + govdeThematic + 'ж!' },
      negative: { 'уэ': dir + 'у' + 'мы' + govdeThematic + 'ж!', 'фэ': dir + 'в' + 'мы' + govdeThematic + 'ж!' },
    },
    indicative: {
      present_positive: mapPersons((p) => {
        if (p === 'абы' && dir) return dir.slice(0, -1) + 'и' + govde + '(ыр)';
        if (p === 'абыхэм' && dir) return dir.slice(0, -1) + 'а' + govde + '(ыр)';
        if (dir) return dir.slice(0, -1) + 'ы' + personMarker(p, caus) + 'о' + govde + '(ыр)';
        if (p === 'абы') return govde + spec.thematic + 'р';
        if (p === 'абыхэм') return govde + spec.thematic + 'р';
        return 'сы' + personMarker(p, caus) + 'о' + govde + spec.thematic + 'р';
      }),
      present_negative: mapPersons((p) => stemFor(p) + spec.thematic + 'ркъым'),
      imperfect_positive: mapPersons((p) => stemFor(p) + spec.thematic + 'рт'),
      imperfect_negative: mapPersons((p) => stemFor(p) + spec.thematic + 'ртэкъым'),
      perfect_positive: mapPersons((p) => pastStem(p) + 'щ'),
      perfect_negative: mapPersons((p) => pastStem(p) + 'къым'),
      pluperfect_positive: mapPersons((p) => pastStem(p) + 'т'),
      pluperfect_negative: mapPersons((p) => pastStem(p) + 'тэкъым'),
      remote_past_positive: mapPersons((p) => stemFor(p) + spec.thematic + 'гъащ'),
      remote_past_negative: mapPersons((p) => stemFor(p) + spec.thematic + 'гъакъым'),
      future_indefinite_positive: mapPersons((p) => stemFor(p) + spec.thematic + 'нщ'),
      future_indefinite_negative: mapPersons((p) => stemFor(p) + spec.thematic + 'нкъым'),
      future_definite_positive: mapPersons((p) => stemFor(p) + spec.thematic + 'нущ'),
      future_definite_negative: mapPersons((p) => stemFor(p) + spec.thematic + 'нукъым'),
    },
    interrogative: {
      present_positive: mapPersons((p) => stemFor(p) + 'рэ'),
      present_negative: mapPersons((p) => stemFor(p) + spec.thematic + 'ркъэ'),
      perfect_positive: mapPersons((p) => pastStem(p)),
      perfect_negative: mapPersons((p) => pastStem(p) + 'къэ'),
    },
    conditional: {
      present_positive: mapPersons((p) => stemFor(p) + 'мэ'),
      present_negative: mapPersons((p) => stemFor(p, true) + 'мэ'),
      perfect_positive: mapPersons((p) => pastStem(p) + 'мэ'),
      perfect_negative: mapPersons((p) => pastStem(p) + 'мэ'),
    },
  };
}
export const BLEGHEZHYN_SPEC: VerbSpec = {
  infinitive: 'блэгъэжын', directional: 'блэ', causative: 'гъэ', root: 'ж', thematic: 'ы',
  meaningTr: 'yanindan kosturmak, yanindan gecirmek',
};
export const LHEUEN_SPEC: VerbSpec = {
  infinitive: 'лъэӀуэн', directional: 'лъэ', causative: '', root: 'Ӏу', thematic: 'э',
  meaningTr: 'istemek, dilemek',
};
// ---- v2: tam slot sablonu -12..+7 ----
export const SLOT_ORDER = [-12, -11, -10, -9, -8, -7, -6, -5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5, 6, 7];
export type SlotMap = Partial<Record<number, string>>;
export interface VerbSpecV2 {
  infinitive: string;
  slots: SlotMap; // 0 = kok, digerleri ekler. Or: { '-11': 'къэ-', '-2': 'мы-', '0': 'кӀуэ', '1': '-ж' }
  meaningTr?: string;
  dialect?: 'KBD' | 'ADY';
}
// Slotlari sirali birlestir: -12..+7, bos slot atlanir, '-' temizlenir
export function buildFromSlots(slots: SlotMap): string {
  const VOWELS = ['а', 'э', 'ы', 'и', 'о', 'у', 'ө', 'е'];
  let out = '';
  for (const s of SLOT_ORDER) {
    const v = slots[s];
    if (!v) continue;
    let clean = v.replace(/^-/, '').replace(/-$/, '');
    if (out && clean) {
      const last = out[out.length - 1];
      const first = clean[0];
      const lastIsVowel = VOWELS.includes(last);
      const firstIsVowel = VOWELS.includes(first);
      if (!lastIsVowel && !firstIsVowel) out += 'ы';
    }
    out += clean;
  }
  return out;
}
// ADY <-> KBD cevirisi icin src/lib/dialectConverter.ts kullanilir, burada tekrar tanimlanmaz
// Tek kaynak: src/lib/dialectConverter.ts - burada sadece yonlendirme
// Not: lehce cevirisi burada yapilmaz, cagiran yer src/lib/dialectConverter.ts kullanir
// v2: bir kok + slot setinden zaman/kip uretimi
// +3 tense + +7 mood degisir, on ekler sabit kalir
export function generateConjugationV2(spec: VerbSpecV2): Record<string, string> {
  const base = { ...spec.slots };
  const prefixPart = buildFromSlots({ ...base, 0: '', 1: '', 2: '', 3: '', 4: '', 5: '', 6: '', 7: '' });
  const root = base[0] || '';
  const rep = base[1] || '';
  const pot = base[2] || '';
  const rootPerfect = root.replace(/[эы]$/, 'а');
  const mk = (tense: string, mood: string, usePerfectRoot = false): string => {
    const r = usePerfectRoot ? rootPerfect : root;
    if (tense === '' && mood.startsWith('м')) return prefixPart + r + rep + pot + mood;
    return prefixPart + r + rep + pot + tense + mood;
  };
  return {
    infinitive: prefixPart + root + rep + pot + 'н',
    present: mk('', 'р'),
    perfect: mk('', 'щ', true),
    imperfect: mk('э', 'рт'),
    future_indefinite: mk('э', 'нщ'),
    future_definite: mk('э', 'нущ'),
    conditional: mk('', 'мэ'),
    concessive: mk('', 'ми'),
    interrogative: mk('', 'а'),
    negative_present: mk('э', 'ркъым'),
  };
}
// Makaledeki zincir testi
export const CHAIN_TEST: VerbSpecV2 = {
  infinitive: 'къэмыкӀуэжыфынутэмэ',
  slots: { '-11': 'къэ-', '-2': 'мы-', '0': 'кӀуэ', '1': 'ж', '2': 'ф', '3': 'ну', '4': 'тэ', '7': 'мэ' },
  meaningTr: 'eger geri donememis olsaydi',
};
