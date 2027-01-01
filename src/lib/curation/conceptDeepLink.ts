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
  const out: string[] = [];
  if (Array.isArray(l.senses)) {
    for (const s of l.senses) {
      if (!s || typeof s !== 'object') continue;
      const sense = s as Record<string, unknown>;
      if (sense.conceptId !== undefined && sense.conceptId !== null) {
        const cid = norm(sense.conceptId);
        if (cid.length > 0) out.push(cid);
      }
      if (Array.isArray(sense.conceptIds)) {
        for (const v of sense.conceptIds) {
          const cid = norm(v);
          if (cid.length > 0) out.push(cid);
        }
      }
    }
  }
  // @deprecated ADR-GOV-015: 4.162 legacy ust-duzey lexeme.conceptIds kaydi temizlenene kadar yedek okuma
  if (Array.isArray(l.conceptIds)) {
    for (const v of l.conceptIds) {
      const cid = norm(v);
      if (cid.length > 0) out.push(cid);
    }
  }
  return out;
}

/**
 * URL'deki ?concept= degerini lexeme listesiyle eslestirir.
 * - Parametre yoksa: none (varsayilan ilk kayit korunur)
 * - Eslesme varsa: match (once birincil conceptId, sonra senses[].conceptId / senses[].conceptIds, yedek olarak legacy conceptIds)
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