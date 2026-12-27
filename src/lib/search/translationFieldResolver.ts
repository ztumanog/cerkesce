/**
 * @file src/lib/search/translationFieldResolver.ts
 * @description AG-DICT-TRANSLATION-CONTRACT-108A
 * Canonical translation field priority resolver shared by the multilingual search engine.
 *
 * Priority:
 *   1. Valid non-empty `record.translations[lang]`
 *   2. Valid non-empty legacy top-level `record[lang]`
 *   3. Safe fallback (`record.meaning` for `tr` only; `''` otherwise)
 *
 * For senses:
 *   1. Valid non-empty `sense.translations[lang]`
 *   2. Valid non-empty `sense[lang]`
 *   3. `sense.lang === lang ? sense.gloss : ''`
 */

import type { TranslationFieldCarrier, TranslationLangCode } from '@/types/dictionary';

export const TRANSLATION_LANG_CODES: readonly TranslationLangCode[] = ['tr', 'en', 'ru', 'ar'] as const;

const PLACEHOLDER_VALUES = new Set(['', '?', '??', '???', '-', '--', '—']);

function isPlainRecord(val: unknown): val is Record<string, unknown> {
  return val !== null && typeof val === 'object' && !Array.isArray(val);
}

/**
 * Formats a scalar string or array of strings cleanly.
 * Rejects placeholders and safely ignores unexpected objects/primitives.
 */
export function formatTranslationField(val: unknown): string {
  if (val === null || val === undefined) return '';
  if (typeof val === 'string') {
    const trimmed = val.trim();
    return PLACEHOLDER_VALUES.has(trimmed) ? '' : trimmed;
  }
  if (Array.isArray(val)) {
    const parts: string[] = [];
    for (const item of val) {
      if (typeof item !== 'string') continue;
      const trimmed = item.trim();
      if (trimmed && !PLACEHOLDER_VALUES.has(trimmed)) {
        parts.push(trimmed);
      }
    }
    return parts.join(', ');
  }
  return '';
}

/**
 * Resolves a lexeme-level translation field with strict `translations[lang]` priority
 * and safe fallback to legacy top-level `[lang]` (and `meaning` for `tr` only).
 */
export function resolveTranslationField(
  record: TranslationFieldCarrier | null | undefined,
  lang: TranslationLangCode,
): string {
  if (!record || typeof record !== 'object') return '';

  const trans = isPlainRecord(record.translations) ? record.translations : null;
  if (trans) {
    const canonical = formatTranslationField(trans[lang]);
    if (canonical) return canonical;
  }

  const legacy = formatTranslationField(record[lang]);
  if (legacy) return legacy;

  if (lang === 'tr') {
    const meaning = formatTranslationField(record.meaning);
    if (meaning) return meaning;
  }

  return '';
}

/**
 * Resolves a sense-level translation field with `sense.translations[lang]` priority,
 * falling back to `sense[lang]` and `sense.lang === lang ? sense.gloss : ''`.
 */
export function resolveSenseTranslationField(
  sense: TranslationFieldCarrier | null | undefined,
  lang: TranslationLangCode,
): string {
  if (!sense || typeof sense !== 'object') return '';

  const trans = isPlainRecord(sense.translations) ? sense.translations : null;
  if (trans) {
    const canonical = formatTranslationField(trans[lang]);
    if (canonical) return canonical;
  }

  const legacy = formatTranslationField(sense[lang]);
  if (legacy) return legacy;

  if (sense.lang === lang) {
    return formatTranslationField(sense.gloss);
  }

  return '';
}
