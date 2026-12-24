export type DeepLinkResolution =
  | { kind: 'none' }
  | { kind: 'match'; id: string }
  | { kind: 'miss'; requested: string };

type LexemeLike = Record<string, unknown>;

const norm = (v: unknown): string => String(v ?? '').trim().toUpperCase();

function conceptIdsOf(l: LexemeLike): string[] {
  const concept = l.concept as { id?: unknown } | undefined;
  const raw = l.conceptId ?? l.concept_id ?? l.cid ?? concept?.id;
  if (raw === undefined || raw === null) return [];
  const arr: unknown[] = Array.isArray(raw) ? raw : [raw];
  return arr.map(norm).filter((v) => v.length > 0);
}

function secondaryConceptIdsOf(l: LexemeLike): string[] {
  if (!Array.isArray(l.conceptIds)) return [];
  return l.conceptIds.map(norm).filter((v) => v.length > 0);
}

/**
 * URL'deki ?concept= degerini lexeme listesiyle eslestirir.
 * - Parametre yoksa: none (varsayilan ilk kayit korunur)
 * - Eslesme varsa: match (once birincil conceptId, yoksa conceptIds icinden kaydin id'si)
 * - Eslesme yoksa: miss (cagiran ilk kaydi secer ve uyari gosterir)
 */
export function resolveConceptDeepLink(
  search: string,
  lexemes: ReadonlyArray<LexemeLike>,
): DeepLinkResolution {
  const requested = new URLSearchParams(search).get('concept')?.trim() ?? '';
  if (!requested) return { kind: 'none' };

  const target = norm(requested).split(/[:#]/)[0];
  const matchesTarget = (v: string) => v === target || v.split(/[:#]/)[0] === target;
  const hit =
    lexemes.find((l) => conceptIdsOf(l).some(matchesTarget)) ??
    lexemes.find((l) => secondaryConceptIdsOf(l).some(matchesTarget));
  const id = hit ? String(hit.id ?? hit._id ?? '') : '';
  if (!id) return { kind: 'miss', requested };
  return { kind: 'match', id };
}