/**
 * CURATION-WRITE-SAFETY-FIX-001
 * Tek kaynaklı (single source of truth) lexeme yama doğrulama, diff hesabı
 * ve yalnızca değişen alanları uygulayan (diff-only) yazım yardımcıları.
 *
 * Hem dry-run hem onay (confirm) yolu aynı `computeLexemeDiff` çıktısını kullanır;
 * beyaz liste dışı alanlar 400 ile reddedilir; değişmemiş alanlara (ör. `circassianDefinition`)
 * dokunulmaz ve gereksiz `|| null` dönüşümleri uygulanmaz.
 */

export const SCALAR_LEXEME_FIELDS = [
  'form',
  'dialect',
  'ipa',
  'partOfSpeech',
  'conceptId',
  'meaning',
  'circassianDefinition',
  'literalMeaning',
  'notes',
  'status',
  'etymologyType',
  'source',
  'etymology',
  'dialectNote',
  'audioUrl',
  'scientificName',
] as const;

const NULLABLE_SCALAR_FIELDS = new Set<string>([
  'dialect',
  'ipa',
  'literalMeaning',
  'status',
  'etymologyType',
  'source',
  'etymology',
  'dialectNote',
  'audioUrl',
  'scientificName',
]);

const TRANSLATION_KEYS = ['tr', 'en', 'ru', 'ar'] as const;

export const WRITABLE_TRANSLATION_KEYS: ReadonlySet<string> = new Set(TRANSLATION_KEYS);

export const WRITABLE_LEXEME_FIELDS: ReadonlySet<string> = new Set<string>([
  ...SCALAR_LEXEME_FIELDS,
  'wordFamilyId',
  'isLemma',
  'translations',
  ...TRANSLATION_KEYS,
  'rootIds',
  'senses',
  'examples',
  'dialectVariants',
  'derivation',
  'sources',
  'tags',
]);

export const WF_SYNC_FIELDS: ReadonlySet<string> = new Set<string>([
  'wordFamilyId',
  'conceptId',
  'rootIds',
  'dialect',
  'isLemma',
  'form',
]);

export class LexemePatchValidationError extends Error {
  readonly status = 400;

  constructor(message: string) {
    super(message);
    this.name = 'LexemePatchValidationError';
  }
}

export interface LexemeDiffEntry {
  field: string;
  oldValue: unknown;
  newValue: unknown;
}

export interface ComputedLexemePatch {
  diff: LexemeDiffEntry[];
  parsedRootIds?: string[];
  parsedTags?: string[];
  normalizedWordFamilyId?: string;
}

function isPlainObject(val: unknown): val is Record<string, any> {
  return typeof val === 'object' && val !== null && !Array.isArray(val);
}

export function parseCsvOrArray(val: unknown): string[] {
  if (Array.isArray(val)) return val.map((r) => String(r).trim()).filter(Boolean);
  if (typeof val === 'string') return val.split(',').map((r) => r.trim()).filter(Boolean);
  return [];
}

function formatTranslationValue(val: unknown): string {
  if (Array.isArray(val)) return val.join(', ');
  return val === null || val === undefined ? '' : String(val);
}

export function computeLexemeDiff(
  currentItem: Record<string, any>,
  changes: unknown,
): ComputedLexemePatch {
  if (!isPlainObject(changes)) {
    throw new LexemePatchValidationError('changes alanı geçerli bir nesne olmalıdır.');
  }

  const disallowedKeys = Object.keys(changes).filter((k) => !WRITABLE_LEXEME_FIELDS.has(k));
  if (disallowedKeys.length > 0) {
    throw new LexemePatchValidationError(
      `İzin verilmeyen alan(lar): ${disallowedKeys.join(', ')}`,
    );
  }

  if (changes.translations !== undefined) {
    if (!isPlainObject(changes.translations)) {
      throw new LexemePatchValidationError('translations alanı geçerli bir nesne olmalıdır.');
    }
    const disallowedTrKeys = Object.keys(changes.translations).filter(
      (k) => !WRITABLE_TRANSLATION_KEYS.has(k),
    );
    if (disallowedTrKeys.length > 0) {
      throw new LexemePatchValidationError(
        `İzin verilmeyen translations alt alan(lar)ı: ${disallowedTrKeys.join(', ')}`,
      );
    }
  }

  const diff: LexemeDiffEntry[] = [];

  const checkScalar = (field: string, oldVal: unknown, newVal: unknown) => {
    if (newVal !== undefined && String(newVal ?? '') !== String(oldVal ?? '')) {
      diff.push({ field, oldValue: oldVal ?? '', newValue: newVal });
    }
  };

  for (const field of SCALAR_LEXEME_FIELDS) {
    if (field === 'form') {
      if (changes.form !== undefined) {
        const trimmedForm = String(changes.form ?? '').trim();
        if (!trimmedForm) {
          throw new LexemePatchValidationError('form alanı boş bırakılamaz.');
        }
        checkScalar('form', String(currentItem.form ?? '').trim(), trimmedForm);
      }
      continue;
    }
    const oldVal =
      field === 'partOfSpeech'
        ? (currentItem.partOfSpeech ?? currentItem.pos)
        : currentItem[field];
    checkScalar(field, oldVal, changes[field]);
  }

  let normalizedWordFamilyId: string | undefined;
  if (changes.wordFamilyId !== undefined) {
    normalizedWordFamilyId = String(changes.wordFamilyId ?? '').trim();
    checkScalar('wordFamilyId', String(currentItem.wordFamilyId ?? '').trim(), normalizedWordFamilyId);
  }

  if (changes.isLemma !== undefined) {
    const oldVal = Boolean(currentItem.isLemma);
    const newVal = Boolean(changes.isLemma);
    if (oldVal !== newVal) {
      diff.push({ field: 'isLemma', oldValue: oldVal, newValue: newVal });
    }
  }

  for (const lang of TRANSLATION_KEYS) {
    const oldVal = formatTranslationValue(currentItem.translations?.[lang]);
    const newVal =
      changes[lang] !== undefined ? changes[lang] : changes.translations?.[lang];
    checkScalar(`translations.${lang}`, oldVal, newVal);
  }

  let parsedRootIds: string[] | undefined;
  if (changes.rootIds !== undefined) {
    parsedRootIds = parseCsvOrArray(changes.rootIds);
    const oldRootsStr = Array.isArray(currentItem.rootIds)
      ? currentItem.rootIds.join(', ')
      : currentItem.rootId || '';
    const newRootsStr = parsedRootIds.join(', ');
    if (oldRootsStr !== newRootsStr) {
      diff.push({ field: 'rootIds', oldValue: oldRootsStr, newValue: newRootsStr });
    }
  }

  const checkJsonField = (
    field: string,
    oldVal: unknown,
    newVal: unknown,
    fallbackOld: unknown,
  ) => {
    if (newVal === undefined) return;
    const beforeNorm = JSON.stringify(oldVal ?? fallbackOld);
    const afterNorm = JSON.stringify(newVal);
    if (beforeNorm !== afterNorm) {
      diff.push({ field, oldValue: oldVal ?? fallbackOld, newValue: newVal });
    }
  };

  checkJsonField('senses', currentItem.senses, changes.senses, []);
  checkJsonField('examples', currentItem.examples, changes.examples, []);
  checkJsonField('dialectVariants', currentItem.dialectVariants, changes.dialectVariants, {});
  checkJsonField('derivation', currentItem.derivation, changes.derivation, {});
  checkJsonField('sources', currentItem.sources, changes.sources, []);

  let parsedTags: string[] | undefined;
  if (changes.tags !== undefined) {
    parsedTags = parseCsvOrArray(changes.tags);
    checkJsonField('tags', currentItem.tags, parsedTags, []);
  }

  return { diff, parsedRootIds, parsedTags, normalizedWordFamilyId };
}

/**
 * Yalnızca `computed.diff` içinde yer alan alanları uygular.
 * Değişmeyen alanlara (`circassianDefinition`, `translations`, `|| null` dönüşümleri vb.)
 * kesinlikle dokunulmaz.
 */
export function applyLexemeDiff(
  currentItem: Record<string, any>,
  computed: ComputedLexemePatch,
): Record<string, any> {
  if (computed.diff.length === 0) {
    return currentItem;
  }

  const updated: Record<string, any> = { ...currentItem };
  let translationsCloned = false;

  for (const entry of computed.diff) {
    const { field, newValue } = entry;

    if (field === 'form') {
      updated.form = String(newValue).trim();
    } else if (field === 'partOfSpeech') {
      const nextPos = String(newValue ?? '').trim() || null;
      updated.partOfSpeech = nextPos;
      updated.pos = nextPos;
    } else if (field === 'conceptId') {
      const nextCid = String(newValue ?? '').trim() || null;
      updated.conceptId = nextCid;
      if (
        nextCid &&
        Array.isArray(currentItem.conceptIds) &&
        currentItem.conceptIds.length > 0
      ) {
        updated.conceptIds = [
          nextCid,
          ...currentItem.conceptIds.filter((c: unknown) => c !== nextCid),
        ];
      }
    } else if (field === 'wordFamilyId') {
      updated.wordFamilyId = computed.normalizedWordFamilyId || null;
    } else if (field === 'circassianDefinition') {
      updated.circassianDefinition = String(newValue ?? '').trim() || null;
    } else if (NULLABLE_SCALAR_FIELDS.has(field)) {
      updated[field] = newValue || null;
    } else if (field === 'meaning' || field === 'notes') {
      updated[field] = newValue;
    } else if (field === 'isLemma') {
      updated.isLemma = Boolean(newValue);
    } else if (field.startsWith('translations.')) {
      const lang = field.slice('translations.'.length);
      if (WRITABLE_TRANSLATION_KEYS.has(lang)) {
        if (!translationsCloned) {
          updated.translations = { ...(currentItem.translations || {}) };
          translationsCloned = true;
        }
        updated.translations[lang] = newValue;
      }
    } else if (field === 'rootIds') {
      const nextRoots = computed.parsedRootIds ?? [];
      updated.rootIds = nextRoots;
      updated.rootId = nextRoots[0] ?? null;
    } else if (
      field === 'senses' ||
      field === 'examples' ||
      field === 'dialectVariants' ||
      field === 'derivation' ||
      field === 'sources'
    ) {
      updated[field] = newValue;
    } else if (field === 'tags') {
      updated.tags = computed.parsedTags ?? [];
    }
  }

  return updated;
}
