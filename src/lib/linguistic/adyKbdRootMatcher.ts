/**
 * AG-DICT-135 — ADY–KBD Fonolojik Eşleştirme ve Morfolojik Kök Adayı Eşleştiricisi
 *
 * Bu modül, köksüz ADY lexeme'ler için KBD/COMMON lexeme + Root + Word Family
 * adaylarını üretir ve sınıflandırır. Pure/yan etkisiz fonksiyonlardan oluşur;
 * canonical veri yazmaz, girdi nesnelerini mutasyona uğratmaz.
 *
 * Kurallar (AG-DICT-135):
 * - Eşleştirme satır sırasına değil Lexeme ID'ye dayanır; index girişleri ID ile sıralanır.
 * - Ӏ/ӏ/1 normalizasyonu yalnızca karşılaştırma katmanındadır; canonical form korunur.
 * - Öbiçim benzerliği (similarityScore) yalnızca sıralama içindir; kök kanıtı değildir.
 * - `conceptId` eşitliği tek başına Root kanıtı değildir.
 * - `R-GU` / `гу` etimoloji şablonları kanıt kabul edilmez.
 * - 3 grafemden kısa kök formları kanıt sayılmaz.
 * - Aynı normalize forma sahip birden fazla Root ID'si (eşsesli kök) ayrı tutulur;
 *   adayda hangi ID'nin seçildiği belirsizse REVIEW'e düşer.
 * - Aynı ADY biçimi için birden fazla KBD adayı korunur ve sıralanır.
 * - ADY/KBD lehçe kimlikleri korunur; lehçe dışı hedef (ADY) aday olarak dönmez.
 */

import { splitsCircassianGrapheme } from '@/domain/morphology/utils/phonology';
import { convertAdyToKbd } from '@/lib/dialectConverter';

export type CandidateSignal =
  | 'CONVERSION_EXACT'
  | 'DIALECT_VARIANT'
  | 'REVERSE_DIALECT_VARIANT'
  | 'MEANING_SIMILARITY';

export interface MatchLexeme {
  id: string;
  form: string;
  dialect?: string;
  rootId?: string | null;
  rootIds?: string[];
  wordFamilyId?: string | null;
  dialectVariants?: { adyghe?: string; kabardian?: string } | null;
  translations?: Record<string, string> | null;
  tr?: string;
  en?: string;
  ru?: string;
  conceptId?: string | null;
  pos?: string;
  partOfSpeech?: string;
  sources?: string[];
  notes?: string;
}

export interface MatchRoot {
  id: string;
  form?: string;
  primaryMeaning?: string;
  secondaryMeanings?: string[];
  dialectVariants?: { adyghe?: string; kabardian?: string } | null;
}

export interface MatchWordFamily {
  id: string;
  rootId?: string;
  rootForm?: string;
  conceptIds?: string[];
  lexemeIds?: string[];
}

export interface MatchAttestation {
  /** ADY biçimi en az bir yayımlanmış sözlükte tanıklanmış mı */
  adyAttested: boolean;
  adySourceNames: string[];
  /** KBD biçimi en az bir kaynakta tanıklanmış mı */
  kbdAttested: boolean;
  kbdSourceNames: string[];
  /** Kök morfemi Amaltus/Kumakhov morfem kaynağında tanıklı mı (opsiyonel destek) */
  rootMorphemeAttested: boolean;
  rootMorphemeEvidence: string | null;
}

export interface RootCandidate {
  adyLexemeId: string;
  adyForm: string;
  normalizedAdyForm: string;
  convertedForm: string;
  kbdLexemeId: string;
  kbdForm: string;
  kbdDialect: string;
  kbdRootId: string | null;
  kbdWordFamilyId: string | null;
  similarityScore: number;
  signals: CandidateSignal[];
  rootForm: string | null;
  rootInConverted: boolean;
  rootInKbd: boolean;
  rootPositionOk: boolean;
  rootPositionReason: string | null;
  rootCompound: boolean;
  rootPrimaryMeaning: string;
  rootMeaningConsistent: boolean;
  rootGraphemeLength: number;
  blockedRoot: boolean;
  shortRoot: boolean;
  homonymRootIds: string[];
  meaningFields: string[];
  conceptMatch: boolean;
  familyCompatible: boolean;
  familyReasons: string[];
  morphParse: string;
}

export type DecisionClass =
  | 'VERIFIED_ROOT'
  | 'VERIFIED_FAMILY'
  | 'CANDIDATE'
  | 'REVIEW'
  | 'HOLD'
  | 'REJECTED';

export interface CandidateVerdict {
  decision: DecisionClass;
  reasonCodes: string[];
}

export const BLOCKED_ROOT_IDS: ReadonlySet<string> = new Set(['R-GU']);
export const MIN_ROOT_GRAPHEMES = 3;
export const MEANING_SIMILARITY_MIN = 0.6;
export const NEAR_COGNATE_SIMILARITY_MIN = 0.75;

const PALOCHKA = 'Ӏ';

/** Karşılaştırma normalizasyonu: küçük harf + Ӏ/ӏ/1/| → U+04C0. Canonical forma dokunulmaz. */
export function normalizeMatchForm(text: string | null | undefined): string {
  return String(text || '')
    .toLowerCase()
    .replace(/[ӏӀ1|]/g, PALOCHKA)
    .replace(/\s+/g, ' ')
    .trim();
}

export function graphemeLength(form: string | null | undefined): number {
  return [...String(form || '')].length;
}

/** Hedef kök formu en az 3 grafem mi? Kısa kökler kanıt sayılmaz. */
export function isShortRoot(rootForm: string | null | undefined): boolean {
  return graphemeLength(rootForm) < MIN_ROOT_GRAPHEMES;
}

/** R-GU / гу etimoloji şablonu engeli. */
export function isBlockedRoot(rootId: string | null | undefined): boolean {
  return Boolean(rootId && BLOCKED_ROOT_IDS.has(rootId));
}

/** needle, haystack içinde grafem sınırını bozmadan geçen ilk konum (yoksa -1). */
export function findAtGraphemeBoundary(haystack: string, needle: string): number {
  const h = normalizeMatchForm(haystack);
  const n = normalizeMatchForm(needle);
  if (!h || !n) return -1;
  let idx = h.indexOf(n);
  while (idx >= 0) {
    if (!splitsCircassianGrapheme(h, idx) && !splitsCircassianGrapheme(h, idx + n.length)) {
      return idx;
    }
    idx = h.indexOf(n, idx + 1);
  }
  return -1;
}

/** needle, haystack içinde grafem sınırını bozmadan geçiyor mu? */
export function containsAtGraphemeBoundary(haystack: string, needle: string): boolean {
  return findAtGraphemeBoundary(haystack, needle) >= 0;
}

/** Bilinen işlevsel/çekim önekleri (RootExtractor INFLECTIONAL_PREFIXES + dönüşlülük önekleri). */
export const KNOWN_ROOT_PREFIXES: readonly string[] = [
  'къыхуэ', 'къэгъэ', 'зэхуэ', 'зэгъэ', 'хуэгъэ',
  'хуэ', 'ху', 'къэ', 'гъэ', 'зэ', 'те', 'дэ', 'хэ', 'щы', 'Ӏу', 'пы',
  'зыпы', 'зы', 'мэ', 'мы',
];

/** Tek harfli fiil kişi önekleri (yalnız yalnız başına kaldığında kabul edilir). */
export const PERSON_PREFIX_CHARS: ReadonlySet<string> = new Set(['е', 'и', 'у', 'д', 'с', 'ф', 'ш', 'т', 'п', 'о', 'м']);

/**
 * Kök formun KBD sözcük içindeki konumunu denetler:
 * - kök başta (idx 0) → ok
 * - kök öncesi parça başka bir kök formu → compound (ok, ek anlam kapısı gerekir)
 * - kök öncesi parça bilinen öneklerden soyulup bitiyor (veya kalan kısım kök) → ok
 * - aksi halde yapısal kanıt zayıf → REVIEW
 */
export function analyzeRootPosition(
  kbdForm: string,
  rootForm: string,
  rootForms: ReadonlySet<string>,
): { ok: boolean; compound: boolean; reason: string | null } {
  const idx = findAtGraphemeBoundary(kbdForm, rootForm);
  if (idx < 0) return { ok: false, compound: false, reason: 'ROOT_NOT_AT_BOUNDARY' };
  if (idx === 0) return { ok: true, compound: false, reason: null };
  const h = normalizeMatchForm(kbdForm);
  let prefix = h.slice(0, idx);
  if (rootForms.has(prefix)) return { ok: true, compound: true, reason: null };
  let changed = true;
  while (changed && prefix) {
    changed = false;
    for (const pfx of KNOWN_ROOT_PREFIXES) {
      if (prefix.startsWith(pfx) && prefix.length > pfx.length && !splitsCircassianGrapheme(prefix, pfx.length)) {
        prefix = prefix.slice(pfx.length);
        changed = true;
        break;
      }
    }
    if (prefix && rootForms.has(prefix)) prefix = '';
  }
  if (!prefix) return { ok: true, compound: false, reason: null };
  if (prefix.length === 1 && PERSON_PREFIX_CHARS.has(prefix)) return { ok: true, compound: false, reason: null };
  return { ok: false, compound: false, reason: 'ROOT_PREFIX_UNRECOGNIZED' };
}

/** Levenshtein tabanlı normalize benzerlik (0..1). Yalnızca aday sıralama puanıdır. */
export function levenshteinRatio(a: string, b: string): number {
  const s = normalizeMatchForm(a);
  const t = normalizeMatchForm(b);
  if (s === t) return 1;
  if (!s.length || !t.length) return 0;
  const sa = [...s];
  const ta = [...t];
  const prev = new Array<number>(ta.length + 1);
  const cur = new Array<number>(ta.length + 1);
  for (let j = 0; j <= ta.length; j++) prev[j] = j;
  for (let i = 1; i <= sa.length; i++) {
    cur[0] = i;
    for (let j = 1; j <= ta.length; j++) {
      const cost = sa[i - 1] === ta[j - 1] ? 0 : 1;
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + cost);
    }
    for (let j = 0; j <= ta.length; j++) prev[j] = cur[j];
  }
  const dist = prev[ta.length];
  return 1 - dist / Math.max(sa.length, ta.length);
}

const MEANING_STOPWORDS = new Set([
  'bir', 'ile', 've', 'veya', 'gibi', 'için', 'olan', 'olarak', 'değil', 'daha', 'çok',
  'the', 'and', 'for', 'with', 'that', 'this', 'from', 'into', 'one', 'something',
  'или', 'для', 'что', 'как', 'это', 'его', 'она', 'они', 'при',
]);

export function meaningTokens(text: string | null | undefined): string[] {
  const out: string[] = [];
  const seen = new Set<string>();
  for (const part of String(text || '').toLowerCase().replace(/ё/g, 'е').split(/[,;\/()\[\]\n.]+/)) {
    const token = part.trim().replace(/\s+/g, ' ');
    if (token.length < 3 || MEANING_STOPWORDS.has(token) || seen.has(token)) continue;
    seen.add(token);
    out.push(token);
  }
  return out;
}

export function lexemeMeaningFields(lexeme: MatchLexeme): string[] {
  return ['tr', 'en', 'ru'].filter((key) =>
    Boolean(lexeme.translations?.[key] || (lexeme as unknown as Record<string, unknown>)[key]),
  );
}

export function lexemeMeaningText(lexeme: MatchLexeme, field: string): string {
  return String(lexeme.translations?.[field] || (lexeme as unknown as Record<string, unknown>)[field] || '');
}

/** İki lexeme arasında paylaşılan anlam alanlarını döndürür (['tr'] gibi). */
export function meaningFieldsOverlap(a: MatchLexeme, b: MatchLexeme): string[] {
  const hits: string[] = [];
  for (const field of ['tr', 'en', 'ru']) {
    const A = new Set(meaningTokens(lexemeMeaningText(a, field)));
    if (A.size === 0) continue;
    const B = meaningTokens(lexemeMeaningText(b, field));
    if (B.some((token) => A.has(token))) hits.push(field);
  }
  return hits;
}

export function buildLexemeIndex(lexemes: MatchLexeme[]): Map<string, MatchLexeme> {
  const map = new Map<string, MatchLexeme>();
  for (const lexeme of lexemes) map.set(lexeme.id, lexeme);
  return map;
}

/**
 * Sıra bağımsız KBD/COMMON lexeme index'i (yalnızca rootId'si dolu hedef lexeme'ler).
 * Aynı normalize forma sahip kayıtlar ID'ye göre deterministik sıralanır.
 */
export function buildLinkedKbdFormIndex(lexemes: MatchLexeme[]): Map<string, MatchLexeme[]> {
  const map = new Map<string, MatchLexeme[]>();
  for (const lexeme of lexemes) {
    if (lexeme.dialect === 'ADY') continue;
    if (!lexeme.rootId) continue;
    const key = normalizeMatchForm(lexeme.form);
    if (!key) continue;
    const arr = map.get(key);
    if (arr) arr.push(lexeme);
    else map.set(key, [lexeme]);
  }
  for (const arr of map.values()) arr.sort((a, b) => a.id.localeCompare(b.id));
  return map;
}

export function buildDialectVariantIndex(lexemes: MatchLexeme[]): Map<string, MatchLexeme[]> {
  const map = new Map<string, MatchLexeme[]>();
  for (const lexeme of lexemes) {
    if (lexeme.dialect === 'ADY') continue;
    if (!lexeme.rootId) continue;
    const adyVariant = lexeme.dialectVariants?.adyghe;
    if (!adyVariant) continue;
    const key = normalizeMatchForm(adyVariant);
    const arr = map.get(key);
    if (arr) arr.push(lexeme);
    else map.set(key, [lexeme]);
  }
  for (const arr of map.values()) arr.sort((a, b) => a.id.localeCompare(b.id));
  return map;
}

export function buildMeaningIndex(lexemes: MatchLexeme[]): Map<string, MatchLexeme[]> {
  const map = new Map<string, MatchLexeme[]>();
  for (const lexeme of lexemes) {
    if (lexeme.dialect === 'ADY' || !lexeme.rootId) continue;
    const tokens = new Set<string>();
    for (const field of ['tr', 'en', 'ru']) {
      for (const token of meaningTokens(lexemeMeaningText(lexeme, field))) tokens.add(token);
    }
    for (const token of tokens) {
      const arr = map.get(token);
      if (arr) arr.push(lexeme);
      else map.set(token, [lexeme]);
    }
  }
  for (const arr of map.values()) arr.sort((a, b) => a.id.localeCompare(b.id));
  return map;
}

export function buildRootIndex(roots: MatchRoot[]): {
  byId: Map<string, MatchRoot>;
  byForm: Map<string, MatchRoot[]>;
} {
  const byId = new Map<string, MatchRoot>();
  const byForm = new Map<string, MatchRoot[]>();
  for (const root of roots) byId.set(root.id, root);
  for (const root of roots) {
    if (!root.form) continue;
    const key = normalizeMatchForm(root.form);
    const arr = byForm.get(key);
    if (arr) arr.push(root);
    else byForm.set(key, [root]);
  }
  for (const arr of byForm.values()) arr.sort((a, b) => a.id.localeCompare(b.id));
  return { byId, byForm };
}

export function buildWordFamilyIndex(families: MatchWordFamily[]): Map<string, MatchWordFamily> {
  const map = new Map<string, MatchWordFamily>();
  for (const family of families) map.set(family.id, family);
  return map;
}

export interface CandidateIndexes {
  lexemeById: Map<string, MatchLexeme>;
  kbdByForm: Map<string, MatchLexeme[]>;
  reverseVariant: Map<string, MatchLexeme[]>;
  meaningIndex: Map<string, MatchLexeme[]>;
  rootById: Map<string, MatchRoot>;
  rootByForm: Map<string, MatchRoot[]>;
  familyById: Map<string, MatchWordFamily>;
}

export function buildCandidateIndexes(
  lexemes: MatchLexeme[],
  roots: MatchRoot[],
  families: MatchWordFamily[],
): CandidateIndexes {
  const rootIdx = buildRootIndex(roots);
  return {
    lexemeById: buildLexemeIndex(lexemes),
    kbdByForm: buildLinkedKbdFormIndex(lexemes),
    reverseVariant: buildDialectVariantIndex(lexemes),
    meaningIndex: buildMeaningIndex(lexemes),
    rootById: rootIdx.byId,
    rootByForm: rootIdx.byForm,
    familyById: buildWordFamilyIndex(families),
  };
}

function pushSignal(
  signals: CandidateSignal[],
  signal: CandidateSignal,
): void {
  if (!signals.includes(signal)) signals.push(signal);
}

/**
 * Word Family anlam uyumu: ADY kavramı aile kavramlarında mı, ya da ADY anlamı
 * aile üyelerinden biriyle / kök anlamıyla örtüşüyor mu?
 */
export function checkFamilyCompatibility(
  ady: MatchLexeme,
  kbd: MatchLexeme,
  indexes: CandidateIndexes,
): { compatible: boolean; reasons: string[] } {
  const reasons: string[] = [];
  if (!kbd.wordFamilyId) return { compatible: false, reasons: ['NO_WORD_FAMILY'] };
  const family = indexes.familyById.get(kbd.wordFamilyId);
  if (!family) return { compatible: false, reasons: ['WORD_FAMILY_NOT_FOUND'] };
  if (ady.conceptId && (family.conceptIds || []).includes(ady.conceptId)) {
    reasons.push(`FAMILY_CONCEPT:${ady.conceptId}`);
  }
  if (reasons.length === 0 && (family.lexemeIds || []).length) {
    for (const memberId of family.lexemeIds || []) {
      const member = indexes.lexemeById.get(memberId);
      if (!member || member.id === kbd.id) continue;
      const shared = meaningFieldsOverlap(ady, member);
      if (shared.length) {
        reasons.push(`FAMILY_MEMBER_MEANING:${memberId}:${shared.join('+')}`);
        break;
      }
    }
  }
  if (reasons.length === 0) {
    const root = indexes.rootById.get(kbd.rootId || '');
    if (root) {
      const rootMeaning = [root.primaryMeaning || '', ...(root.secondaryMeanings || [])].join('; ');
      for (const field of ['tr', 'en', 'ru']) {
        const A = new Set(meaningTokens(lexemeMeaningText(ady, field)));
        const B = meaningTokens(rootMeaning);
        if (A.size && B.some((token) => A.has(token))) {
          reasons.push(`ROOT_MEANING:${field}`);
          break;
        }
      }
    }
  }
  return { compatible: reasons.length > 0, reasons };
}

function makeCandidate(
  ady: MatchLexeme,
  kbd: MatchLexeme,
  convertedForm: string,
  signals: CandidateSignal[],
  indexes: CandidateIndexes,
): RootCandidate {
  const root = kbd.rootId ? indexes.rootById.get(kbd.rootId) : undefined;
  const rootForm = root?.form ? normalizeMatchForm(root.form) : null;
  const homonymRoots = rootForm ? indexes.rootByForm.get(rootForm) || [] : [];
  const rootFormSet = new Set(indexes.rootByForm.keys());
  const rootPos = rootForm
    ? analyzeRootPosition(kbd.form, rootForm, rootFormSet)
    : { ok: false, compound: false, reason: 'NO_ROOT_FORM' as string | null };
  const family = checkFamilyCompatibility(ady, kbd, indexes);
  const rootMeaningTokens = new Set(meaningTokens(root?.primaryMeaning || ''));
  for (const extra of root?.secondaryMeanings || []) for (const t of meaningTokens(extra)) rootMeaningTokens.add(t);
  const wordTokens = new Set<string>();
  for (const field of ['tr', 'en', 'ru']) {
    for (const t of meaningTokens(lexemeMeaningText(ady, field))) wordTokens.add(t);
    for (const t of meaningTokens(lexemeMeaningText(kbd, field))) wordTokens.add(t);
  }
  const rootMeaningConsistent = rootMeaningTokens.size > 0 && [...rootMeaningTokens].some((t) => wordTokens.has(t));
  return {
    adyLexemeId: ady.id,
    adyForm: ady.form,
    normalizedAdyForm: normalizeMatchForm(ady.form),
    convertedForm,
    kbdLexemeId: kbd.id,
    kbdForm: kbd.form,
    kbdDialect: String(kbd.dialect || ''),
    kbdRootId: kbd.rootId || null,
    kbdWordFamilyId: kbd.wordFamilyId || null,
    similarityScore: Math.round(levenshteinRatio(convertedForm, kbd.form) * 100) / 100,
    signals,
    rootForm,
    rootInConverted: Boolean(rootForm && containsAtGraphemeBoundary(convertedForm, rootForm)),
    rootInKbd: Boolean(rootForm && containsAtGraphemeBoundary(kbd.form, rootForm)),
    rootPositionOk: rootPos.ok,
    rootPositionReason: rootPos.reason,
    rootCompound: rootPos.compound,
    rootPrimaryMeaning: root?.primaryMeaning || '',
    rootMeaningConsistent,
    rootGraphemeLength: rootForm ? graphemeLength(rootForm) : 0,
    blockedRoot: isBlockedRoot(kbd.rootId),
    shortRoot: !rootForm || isShortRoot(rootForm),
    homonymRootIds: homonymRoots.length > 1 ? homonymRoots.map((r) => r.id) : [],
    meaningFields: meaningFieldsOverlap(ady, kbd),
    conceptMatch: Boolean(ady.conceptId && kbd.conceptId && ady.conceptId === kbd.conceptId),
    familyCompatible: family.compatible,
    familyReasons: family.reasons,
    morphParse: '',
  };
}

/**
 * Aday üretimi: convertAdyToKbd çıktısı + lehçe varyantı + ters lehçe varyantı +
 * anlam örtüşmesi (yarışma/ranking). Aynı KBD lexeme ID'si tekrarlanmaz; sinyaller birleştirilir.
 */
export function generateCandidates(
  ady: MatchLexeme,
  indexes: CandidateIndexes,
  converter: (form: string) => string = convertAdyToKbd,
): RootCandidate[] {
  const converted = converter(ady.form);
  const byKbdId = new Map<string, RootCandidate>();
  const add = (kbd: MatchLexeme, signal: CandidateSignal, convForCandidate: string) => {
    const existing = byKbdId.get(kbd.id);
    if (existing) {
      pushSignal(existing.signals, signal);
      return;
    }
    byKbdId.set(kbd.id, makeCandidate(ady, kbd, convForCandidate, [signal], indexes));
  };

  for (const kbd of indexes.kbdByForm.get(normalizeMatchForm(converted)) || []) {
    add(kbd, 'CONVERSION_EXACT', converted);
  }
  const dv = ady.dialectVariants?.kabardian;
  if (dv) {
    for (const kbd of indexes.kbdByForm.get(normalizeMatchForm(dv)) || []) {
      add(kbd, 'DIALECT_VARIANT', converted);
    }
  }
  for (const kbd of indexes.reverseVariant.get(normalizeMatchForm(ady.form)) || []) {
    add(kbd, 'REVERSE_DIALECT_VARIANT', converted);
  }
  const tokens = new Set<string>();
  for (const field of lexemeMeaningFields(ady)) {
    for (const token of meaningTokens(lexemeMeaningText(ady, field))) tokens.add(token);
  }
  for (const token of tokens) {
    for (const kbd of indexes.meaningIndex.get(token) || []) {
      if (byKbdId.has(kbd.id)) continue;
      const score = levenshteinRatio(converted, kbd.form);
      if (score < MEANING_SIMILARITY_MIN) continue;
      add(kbd, 'MEANING_SIMILARITY', converted);
    }
  }

  const out = [...byKbdId.values()];
  out.sort(
    (a, b) =>
      b.similarityScore - a.similarityScore ||
      a.kbdLexemeId.localeCompare(b.kbdLexemeId),
  );
  return out;
}

/**
 * Tek bir aday için karar verir. Kaynak tanıklığı (attestation) sağlanmadan
 * VERIFIED_* verilmez.
 */
export function evaluateCandidate(
  candidate: RootCandidate,
  attestation?: MatchAttestation,
): CandidateVerdict {
  const reasons: string[] = [];
  const formalIdentity =
    candidate.signals.includes('CONVERSION_EXACT') ||
    candidate.signals.includes('REVERSE_DIALECT_VARIANT');

  if (candidate.blockedRoot) {
    return { decision: 'REJECTED', reasonCodes: ['BLOCKED_ROOT_R_GU'] };
  }
  if (candidate.meaningFields.length === 0) {
    if (formalIdentity) {
      return { decision: 'REVIEW', reasonCodes: ['FORM_IDENTITY_MEANING_CONFLICT'] };
    }
    return {
      decision: 'REJECTED',
      reasonCodes: [candidate.conceptMatch ? 'CONCEPT_ONLY_NO_MEANING' : 'NO_MEANING_OVERLAP'],
    };
  }
  if (candidate.shortRoot) {
    return { decision: 'CANDIDATE', reasonCodes: ['SHORT_ROOT_NOT_EVIDENCE'] };
  }
  if (!candidate.rootInConverted) {
    return {
      decision: formalIdentity ? 'REVIEW' : 'REJECTED',
      reasonCodes: ['ROOT_FORM_NOT_IN_CONVERTED_FORM'],
    };
  }
  if (candidate.homonymRootIds.length > 1) {
    return { decision: 'REVIEW', reasonCodes: ['HOMONYM_ROOT_FORM'] };
  }
  if (!candidate.rootPositionOk) {
    return {
      decision: formalIdentity ? 'REVIEW' : 'REJECTED',
      reasonCodes: [candidate.rootPositionReason || 'ROOT_POSITION_INVALID'],
    };
  }
  if (candidate.rootCompound && !candidate.familyCompatible && !candidate.rootMeaningConsistent) {
    return { decision: 'REVIEW', reasonCodes: ['COMPOUND_ROOT_MEANING_UNCONFIRMED'] };
  }

  if (formalIdentity) {
    const adyAttested = Boolean(attestation?.adyAttested);
    const kbdAttested = Boolean(attestation?.kbdAttested);
    if (!adyAttested || !kbdAttested) {
      if (!adyAttested) reasons.push('ADY_SOURCE_ATTESTATION_MISSING');
      if (!kbdAttested) reasons.push('KBD_SOURCE_ATTESTATION_MISSING');
      return { decision: 'CANDIDATE', reasonCodes: reasons };
    }
    if (attestation?.rootMorphemeAttested) reasons.push('AMALTUS_KUMAKHOV_ROOT_MORPHEME');
    if (candidate.familyCompatible) {
      reasons.push('ROOT_AND_FAMILY_VERIFIED');
      return { decision: 'VERIFIED_FAMILY', reasonCodes: reasons };
    }
    reasons.push('ROOT_VERIFIED_FAMILY_UNCONFIRMED');
    return { decision: 'VERIFIED_ROOT', reasonCodes: reasons };
  }

  if (
    candidate.similarityScore >= NEAR_COGNATE_SIMILARITY_MIN &&
    candidate.rootInKbd &&
    candidate.meaningFields.length > 0
  ) {
    return { decision: 'CANDIDATE', reasonCodes: ['NEAR_COGNATE_NEEDS_LINGUISTIC_REVIEW'] };
  }
  return {
    decision: 'REJECTED',
    reasonCodes: [candidate.signals.includes('DIALECT_VARIANT') ? 'DIALECT_SYNONYM_NOT_COGNATE' : 'NON_COGNATE'],
  };
}

const DECISION_PRECEDENCE: DecisionClass[] = [
  'VERIFIED_FAMILY',
  'VERIFIED_ROOT',
  'REVIEW',
  'CANDIDATE',
  'HOLD',
  'REJECTED',
];

export interface LexemeDecision {
  adyLexemeId: string;
  decision: DecisionClass;
  selectedCandidate: RootCandidate | null;
  reasonCodes: string[];
  candidateCount: number;
}

/**
 * Bir ADY lexeme'in tüm adaylarını değerlendirip tek karara indirger.
 * Birden fazla farklı rootId'li doğrulanmış aday varsa REVIEW'e düşer.
 */
export function decideLexeme(
  adyLexemeId: string,
  verdicts: Array<{ candidate: RootCandidate; verdict: CandidateVerdict }>,
): LexemeDecision {
  if (verdicts.length === 0) {
    return { adyLexemeId, decision: 'HOLD', selectedCandidate: null, reasonCodes: ['NO_CANDIDATE'], candidateCount: 0 };
  }
  const verified = verdicts.filter((v) => v.verdict.decision.startsWith('VERIFIED'));
  const verifiedRootIds = new Set(verified.map((v) => v.candidate.kbdRootId || ''));
  if (verified.length > 0 && verifiedRootIds.size > 1) {
    return {
      adyLexemeId,
      decision: 'REVIEW',
      selectedCandidate: null,
      reasonCodes: ['MULTIPLE_VERIFIED_ROOTS'],
      candidateCount: verdicts.length,
    };
  }
  const sorted = [...verdicts].sort((a, b) => {
    const pa = DECISION_PRECEDENCE.indexOf(a.verdict.decision);
    const pb = DECISION_PRECEDENCE.indexOf(b.verdict.decision);
    return pa - pb || b.candidate.similarityScore - a.candidate.similarityScore || a.candidate.kbdLexemeId.localeCompare(b.candidate.kbdLexemeId);
  });
  const top = sorted[0];
  const verifiedElsewhere = verified.length > 0 && !top.verdict.decision.startsWith('VERIFIED');
  return {
    adyLexemeId,
    decision: top.verdict.decision,
    selectedCandidate: top.verdict.decision.startsWith('VERIFIED') ? top.candidate : null,
    reasonCodes: verifiedElsewhere ? [...top.verdict.reasonCodes, 'CONFLICTING_VERIFIED_CANDIDATE'] : top.verdict.reasonCodes,
    candidateCount: verdicts.length,
  };
}
