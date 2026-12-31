/**
 * İnceleme kuyruğu (review queue) kuralları.
 *
 * Amaç: Windows-1254 / UTF-8 kodlama bozulmalarını (ör. `dayan?kl?`, `?ekmek`,
 * `???`, `(?)`, tek başına `?`) gerçek Türkçe soru işaretinden (`ne?`, `kaç?`,
 * `kimdi?, hangi biriymiş? (Batı)`) ayırmak.
 */

function isObject(v: unknown): v is Record<string, unknown> {
  return v !== null && typeof v === 'object' && !Array.isArray(v);
}

function asText(v: unknown): string {
  if (Array.isArray(v)) {
    return v
      .map((x) => String(x ?? '').trim())
      .filter(Boolean)
      .join(', ');
  }
  return typeof v === 'string' ? v : v != null ? String(v) : '';
}

function getTrText(lexeme: Record<string, unknown>): string {
  const translations = isObject(lexeme.translations) ? lexeme.translations : {};
  return asText(translations.tr);
}

/**
 * Türkçe metinde gerçek kodlama/mojibake veya belirsizlik işareti olarak `?`
 * olup olmadığını denetler. Sözcük/cümle sonundaki olağan soru işareti
 * (`ne?`, `kaç?`, `kimdi?, hangi biriymiş?`) geçerlidir.
 */
export function hasCorruptedQuestionMark(value: string): boolean {
  if (!value || !value.includes('?')) return false;
  if (/\?\p{L}/u.test(value)) return true;
  if (/\?{2,}/.test(value)) return true;
  if (/\(\s*\?\s*\)/.test(value)) return true;
  if (/^[\s?.,;:()!-]+$/.test(value)) return true;
  return false;
}

export function getReviewQueueReasons(lexeme: Record<string, unknown>): string[] {
  const reasons: string[] = [];
  if (hasCorruptedQuestionMark(getTrText(lexeme))) reasons.push("tr'de bozuk ?");
  if (asText(lexeme.literalMeaning).includes('<')) reasons.push("literal'de HTML");
  if (!asText(lexeme.conceptId).trim()) reasons.push('conceptId boş');
  return reasons;
}

export function isReviewQueueIssue(lexeme: Record<string, unknown>): boolean {
  return getReviewQueueReasons(lexeme).length > 0;
}
