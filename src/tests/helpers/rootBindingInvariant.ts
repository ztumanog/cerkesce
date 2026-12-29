import fs from 'node:fs';
import path from 'node:path';
import { expect } from 'vitest';

interface LexemeLike {
  id: string;
  rootId?: string;
  rootIds?: string[];
  wordFamilyId?: string;
}

interface MembershipLike {
  id: string;
  lexemeIds?: string[];
  rootId?: string | null;
  wordFamily?: { id?: string } | null;
}

interface BindingIndex {
  rootsById: Map<string, MembershipLike>;
  wfById: Map<string, MembershipLike>;
  wfIdsByRootId: Map<string, string[]>;
}

let cachedIndex: BindingIndex | null = null;

function getBindingIndex(): BindingIndex {
  if (cachedIndex) return cachedIndex;
  const lingDir = path.join(process.cwd(), 'public', 'data', 'linguistic');
  const roots = JSON.parse(fs.readFileSync(path.join(lingDir, 'roots.json'), 'utf8')) as MembershipLike[];
  const wfRaw = JSON.parse(fs.readFileSync(path.join(lingDir, 'word_families.json'), 'utf8')) as
    | MembershipLike[]
    | { families: MembershipLike[] };
  const wfs = Array.isArray(wfRaw) ? wfRaw : wfRaw.families;
  const wfIdsByRootId = new Map<string, string[]>();
  for (const w of wfs) {
    if (w.rootId) {
      const arr = wfIdsByRootId.get(w.rootId) ?? [];
      arr.push(w.id);
      wfIdsByRootId.set(w.rootId, arr);
    }
  }
  cachedIndex = {
    rootsById: new Map(roots.map((r) => [r.id, r])),
    wfById: new Map(wfs.map((w) => [w.id, w])),
    wfIdsByRootId,
  };
  return cachedIndex;
}

/**
 * Strengthened invariant replacing legacy "rootId must be absent" checks after
 * source-attested ADY root/word-family bindings (7c7c997d, 9ffb138e, ac051c10):
 * - If absent: BOTH rootId and wordFamilyId must be absent (and rootIds empty/absent).
 * - If bound: BOTH must exist and be mutually consistent across lexemes.json,
 *   roots.json, and word_families.json (no half-bound drift or broken refs).
 */
export function assertValidOrAbsentRootBinding(lexeme: LexemeLike | undefined, label?: string): void {
  const ctx = label ?? String(lexeme?.id ?? 'lexeme');
  expect(lexeme, `${ctx} must exist`).toBeDefined();
  const rootId = lexeme!.rootId;
  const wordFamilyId = lexeme!.wordFamilyId;
  const hasRoot = typeof rootId === 'string' && rootId.trim().length > 0;
  const hasWf = typeof wordFamilyId === 'string' && wordFamilyId.trim().length > 0;

  if (!hasRoot && !hasWf) {
    expect(lexeme!.rootId, `${ctx}.rootId`).toBeUndefined();
    expect(lexeme!.wordFamilyId, `${ctx}.wordFamilyId`).toBeUndefined();
    const rootIds = lexeme!.rootIds;
    expect(!Array.isArray(rootIds) || rootIds.length === 0, `${ctx}.rootIds must be empty when unlinked`).toBe(true);
    return;
  }

  expect(hasRoot, `${ctx} has wordFamilyId=${wordFamilyId} but missing rootId`).toBe(true);
  expect(lexeme!.rootIds?.[0], `${ctx}.rootIds[0] must match rootId`).toBe(rootId);

  const { rootsById, wfById, wfIdsByRootId } = getBindingIndex();
  const root = rootsById.get(rootId!);
  expect(root, `${ctx}.rootId ${rootId} must exist in roots.json`).toBeDefined();
  expect(root!.lexemeIds, `${rootId}.lexemeIds must include ${lexeme!.id}`).toContain(lexeme!.id);

  if (!hasWf) {
    // Allow root-only binding strictly when the canonical root genuinely has NO Word Family yet
    // (e.g., R-GHUENSHEJ for L-GHUENSHEDZH / L-ADY-M82-0001). If the root owns a WF, wordFamilyId is mandatory.
    expect(root!.wordFamily?.id ?? null, `${ctx} has rootId=${rootId} with root.wordFamily=${root!.wordFamily?.id} but missing wordFamilyId`).toBeNull();
    expect(wfIdsByRootId.get(rootId!) ?? [], `${ctx} has rootId=${rootId} with WFs but missing wordFamilyId`).toEqual([]);
    return;
  }

  const wf = wfById.get(wordFamilyId!);
  expect(wf, `${ctx}.wordFamilyId ${wordFamilyId} must exist in word_families.json`).toBeDefined();
  expect(wf!.lexemeIds, `${wordFamilyId}.lexemeIds must include ${lexeme!.id}`).toContain(lexeme!.id);
}
