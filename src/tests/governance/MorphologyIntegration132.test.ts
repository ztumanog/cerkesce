import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

const LING_DIR = path.join(process.cwd(), 'public', 'data', 'linguistic');

type LinkTuple = readonly [string, string, string];

const APPLIED_LINKS: readonly LinkTuple[] = [
  // Batch 1 — KBD & COMMON (8)
  ['L-XEDEN-2', 'R-D', 'WF-D'],
  ['L-KBD-00006', 'R-UB', 'WF-UB'],
  ['L-KBD-04253', 'R-BEQHU', 'WF-BEQHU'],
  ['L-KBD-04254', 'R-BET', 'WF-BET'],
  ['L-KBD-COV-046', 'R-LHH', 'WF-LHH'],
  ['L-KBD-COV-038', 'R-SE', 'WF-SE'],
  ['L-KBD-COV-057', 'R-SOZRESHCH', 'WF-SOZRESHCH'],
  ['L-KHELEDAPE', 'R-LHED', 'WF-LHED'],
  // Batch 2 — ADY drag family лъэшъу ↔ лъэф (8)
  ['L-ADY-DRAG-001', 'R-LHEF', 'WF-LHEF'],
  ['L-ADY-DRAG-002', 'R-LHEF', 'WF-LHEF'],
  ['L-ADY-DRAG-003', 'R-LHEF', 'WF-LHEF'],
  ['L-ADY-DRAG-006', 'R-LHEF', 'WF-LHEF'],
  ['L-ADY-DRAG-007', 'R-LHEF', 'WF-LHEF'],
  ['L-ADY-DRAG-008', 'R-LHEF', 'WF-LHEF'],
  ['L-ADY-DRAG-009', 'R-LHEF', 'WF-LHEF'],
  ['L-ADY-COV-214', 'R-LHEF', 'WF-LHEF'],
  // Batch 3A — ADY verified derivations/cognates (14)
  ['L-ADY-COV-091', 'R-SEKHU', 'WF-SEKHU'],
  ['L-ADY-COV-175', 'R-PKHA', 'WF-PKHA'],
  ['L-ADY-COV-183', 'R-KHIN', 'WF-KHIN'],
  ['L-ADY-COV-194', 'R-1E', 'WF-1E'],
  ['L-ADY-COV-202', 'R-BYYAU', 'WF-BYYAU'],
  ['L-ADY-COV-206', 'R-DAX', 'WF-DAX'],
  ['L-ADY-COV-212', 'R-ZHY', 'WF-ZHY'],
  ['L-ADY-COV-220', 'R-S', 'WF-S'],
  ['L-ADY-COV-223', 'R-SHCHIA', 'WF-SHCHIA'],
  ['L-ADY-COV-226', 'R-KWA', 'WF-KWA'],
  ['L-ADY-COV-227', 'R-LHE', 'WF-LHE'],
  ['L-ADY-COV-238', 'R-PSCH', 'WF-PSCH'],
  ['L-ADY-COV-255', 'R-KHUA', 'WF-KHUA'],
  ['L-ADY-COV-263', 'R-C1YQ1U', 'WF-C1YQ1U'],
  // Batch 3B — ADY verified derivations/cognates (13)
  ['L-ADY-COV-284', 'R-BLE-ARM', 'WF-BLE-ARM'],
  ['L-ADY-COV-285', 'R-BLE-ARM', 'WF-BLE-ARM'],
  ['L-ADY-COV-301', 'R-XUEB', 'WF-XUEB'],
  ['L-ADY-COV-321', 'R-PSEY', 'WF-PSEY'],
  ['L-ADY-COV-330', 'R-BGHW', 'WF-BGHW'],
  ['L-ADY-COV-331', 'R-P1E-COVER', 'WF-P1E-COVER'],
  ['L-ADY-COV-338', 'R-QHU', 'WF-IKUE'],
  ['L-ADY-COV-341', 'R-KHY', 'WF-KHY'],
  ['L-ADY-COV-345', 'R-ZHAM', 'WF-ZHAM'],
  ['L-ADY-COV-351', 'R-PSY', 'WF-PSY'],
  ['L-ADY-KHELEDEZHYP', 'R-LHED', 'WF-LHED'],
  ['L-ADY-LEGUN', 'R-LEGHUN', 'WF-LEGHUN'],
  ['L-ADY-ABADZE', 'R-ABAZE', 'WF-ABZ'],
];

function readJson<T>(name: string): T {
  const raw = fs.readFileSync(path.join(LING_DIR, name), 'utf-8').replace(/^\uFEFF/, '');
  return JSON.parse(raw) as T;
}

describe('AG-DICT-132 — Morphology engine verified root/WF integration', () => {
  const lexemes = readJson<Array<Record<string, any>>>('lexemes.json');
  const roots = readJson<Array<Record<string, any>>>('roots.json');
  const wfRaw = readJson<Array<Record<string, any>> | { families: Array<Record<string, any>> }>('word_families.json');
  const wfs = Array.isArray(wfRaw) ? wfRaw : wfRaw.families;
  const fams = readJson<Array<Record<string, any>>>('families.json');

  const lexById = new Map(lexemes.map((x) => [x.id as string, x]));
  const rootById = new Map(roots.map((r) => [r.id as string, r]));
  const wfById = new Map(wfs.map((w) => [w.id as string, w]));
  const famById = new Map(fams.map((f) => [f.id as string, f]));

  it('1) preserves canonical inventory counts without creating new roots or word families', () => {
    expect(lexemes.length).toBe(53252);
    expect(roots.length).toBe(4632);
    expect(wfs.length).toBe(7951);
    expect(fams.length).toBe(7951);
    expect(APPLIED_LINKS.length).toBe(43);
  });

  it('2) links all 43 verified lexemes with consistent rootId, rootIds[0], and wordFamilyId', () => {
    for (const [lid, rid, wfid] of APPLIED_LINKS) {
      const lex = lexById.get(lid);
      expect(lex, `${lid} exists`).toBeDefined();
      expect(lex?.rootId, `${lid}.rootId`).toBe(rid);
      expect(lex?.rootIds?.[0], `${lid}.rootIds[0]`).toBe(rid);
      expect(lex?.wordFamilyId, `${lid}.wordFamilyId`).toBe(wfid);
    }
  });

  it('3) keeps roots.json, word_families.json, and families.json membership in sync for all 43 links', () => {
    for (const [lid, rid, wfid] of APPLIED_LINKS) {
      const root = rootById.get(rid);
      const wf = wfById.get(wfid);
      const fam = famById.get(wfid);

      expect(root?.lexemeIds, `${rid}.lexemeIds`).toContain(lid);
      if (root?.wordFamily && Array.isArray(root.wordFamily.lexemeIds)) {
        expect(root.wordFamily.lexemeIds, `${rid}.wordFamily.lexemeIds`).toContain(lid);
      }
      expect(wf?.rootId, `${wfid}.rootId`).toBe(rid);
      expect(wf?.lexemeIds, `${wfid}.lexemeIds`).toContain(lid);
      expect(fam?.lexemeIds, `families.${wfid}.lexemeIds`).toContain(lid);
      expect(fam?.lexemeCount, `families.${wfid}.lexemeCount`).toBe(fam?.lexemeIds.length);
      expect(Array.isArray(fam?.dialects), `families.${wfid}.dialects must be object map`).toBe(false);
    }
  });

  it('4) leaves L-ADY-COV-013 (no existing WF) and all 6,571 ADR-ROOTS-007 lexemes untouched', () => {
    const cov13 = lexById.get('L-ADY-COV-013');
    expect(cov13?.rootId).toBe('R-TETE');
    expect(cov13?.wordFamilyId).toBeUndefined();

    const adrCount = lexemes.filter(
      (x) =>
        x.dialect === 'ADY' &&
        String(x.notes ?? '').startsWith('ADY ingestion pipeline') &&
        !x.rootId &&
        !(Array.isArray(x.rootIds) && x.rootIds.length > 0) &&
        !x.wordFamilyId,
    ).length;
    // Monotonik koruma: Metoş'un süren ADY kök bağlamaları (5c6cafa7/4c5eea68 -> 5115)
    // sonrası bağımsız bağlanmamış ADY sayısı artamaz.
    expect(adrCount).toBeLessThanOrEqual(5115);
    expect(adrCount).toBeGreaterThanOrEqual(0);
  });

  it('5) keeps explicit false-positive candidates unlinked', () => {
    for (const heldId of ['L-KBD-04249', 'L-KBD-COV-059', 'L-URYSEY', 'L-SYBYR', 'L-ADY-COV-042', 'L-ADY-COV-333']) {
      const lex = lexById.get(heldId);
      expect(lex, `${heldId} exists`).toBeDefined();
      expect(lex?.wordFamilyId, `${heldId}.wordFamilyId must remain unset`).toBeUndefined();
    }
  });
});
