import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { assertValidOrAbsentRootBinding } from '../helpers/rootBindingInvariant';

const ROOT = process.cwd();
const LING_DIR = path.join(ROOT, 'public', 'data', 'linguistic');
const GOV_REPORTS_DIR = path.join(ROOT, 'docs', 'governance', 'reports');
const ADMIN_REPORTS_DIR = path.join(ROOT, 'public', 'admin-reports');

function readJson<T>(absPath: string): T {
  return JSON.parse(fs.readFileSync(absPath, 'utf8').replace(/^\uFEFF/, '')) as T;
}

function parseCsv(absPath: string): Array<Record<string, string>> {
  const lines = fs.readFileSync(absPath, 'utf8').replace(/^\uFEFF/, '').trim().split(/\r?\n/);
  const headers = lines[0].split(',');
  return lines.slice(1).map((line) => {
    const out: string[] = [];
    let cur = '';
    let inQ = false;
    for (let i = 0; i < line.length; i++) {
      const ch = line[i];
      if (ch === '"') {
        if (inQ && line[i + 1] === '"') {
          cur += '"';
          i++;
        } else {
          inQ = !inQ;
        }
      } else if (ch === ',' && !inQ) {
        out.push(cur);
        cur = '';
      } else {
        cur += ch;
      }
    }
    out.push(cur);
    const rec: Record<string, string> = {};
    headers.forEach((h, idx) => {
      rec[h] = out[idx] ?? '';
    });
    return rec;
  });
}

describe('AG-DICT-149 — ADY Root Expansion & Canonical Unused Root Cleanup', () => {
  const lexemes = readJson<Array<Record<string, any>>>(path.join(LING_DIR, 'lexemes.json'));
  const roots = readJson<Array<Record<string, any>>>(path.join(LING_DIR, 'roots.json'));
  const wordFamilies = readJson<Array<Record<string, any>>>(path.join(LING_DIR, 'word_families.json'));
  const families = readJson<Array<Record<string, any>>>(path.join(LING_DIR, 'families.json'));
  const rootsAudit = readJson<Record<string, any>>(path.join(ADMIN_REPORTS_DIR, 'roots-audit.json'));

  const lexById = new Map(lexemes.map((l) => [String(l.id), l]));
  const rootIdSet = new Set(roots.map((r) => String(r.id)));

  it('preserves exact post-AG-DICT-149 canonical inventory and M3 NO-GO status', () => {
    expect(lexemes.length).toBeGreaterThanOrEqual(52048);
    expect(roots).toHaveLength(4632);
    expect(wordFamilies).toHaveLength(7951);
    expect(families).toHaveLength(7951);
    expect(rootsAudit.unusedWordFamilies).toBe(0);
    expect(rootsAudit.brokenRootRefs).toBe(0);
    expect(rootsAudit.unusedRoots).toBe(18);
    expect(wordFamilies.filter((w) => String(w.id).startsWith('WF-NE'))).toHaveLength(45);
    expect(lexemes.filter((l) => l.wordFamilyId === 'WF-BORROWING')).toHaveLength(382);

    const morphLinked = lexemes.filter(
      (l) => l.derivation && Array.isArray(l.derivation.morphemeIds) && l.derivation.morphemeIds.length > 0,
    );
    expect(morphLinked).toHaveLength(282);
  });

  it('removes all 39 verified redundant/artifact roots with zero dangling references', () => {
    const cleanup = parseCsv(path.join(GOV_REPORTS_DIR, 'AG_DICT_149_ROOT_CLEANUP_LEDGER.csv'));
    expect(cleanup).toHaveLength(55);
    const removed = cleanup.filter((r) => r.decision.startsWith('REMOVED_'));
    expect(removed).toHaveLength(39);

    const removedIds = new Set(removed.map((r) => r.rootId));
    for (const rid of removedIds) {
      expect(rootIdSet.has(rid), `Removed root ${rid} must not exist in roots.json`).toBe(false);
    }
    for (const lx of lexemes) {
      expect(removedIds.has(String(lx.rootId ?? '')), `${lx.id}.rootId`).toBe(false);
      for (const r of lx.rootIds || []) {
        expect(removedIds.has(String(r)), `${lx.id}.rootIds`).toBe(false);
      }
    }
  });

  it('applies all 310 AG-DICT-149 ADY root and word-family bindings cleanly', () => {
    const applied = parseCsv(path.join(GOV_REPORTS_DIR, 'AG_DICT_149_APPLIED_CHANGES.csv'));
    expect(applied).toHaveLength(310);

    // Arkadiev & Maisak (2016, Paket B 329a8305): L-ADY-B76-038 (чӀэсын "altında oturmak")
    // was rebound from R-SH1E ("yeni") to positional verb root R-S / WF-S ("oturmak").
    // Kloş e85f0226: L-ADY-M75-144 (тхьакӀум "kulak") and L-HARVEST-ADY-00807 (тхьакӏумэ "kulak")
    // moved from R-TKH ("tanrı") to R-TKHEK1UME ("kulak").
    // Kloş 413f2d2b: L-ADY-M80-0520 (гъотыгъуай "zor bulunur") moved from R-GHWALH to R-GHUETYN ("bulmak").
    const SUPERSEDED_BINDINGS: Record<string, { rootId: string; wordFamilyId: string }> = {
      'L-ADY-B76-038': { rootId: 'R-S', wordFamilyId: 'WF-S' },
      'L-ADY-M75-144': { rootId: 'R-TKHEK1UME', wordFamilyId: 'WF-TKHEK1UME' },
      'L-HARVEST-ADY-00807': { rootId: 'R-TKHEK1UME', wordFamilyId: 'WF-TKHEK1UME' },
      'L-ADY-M80-0520': { rootId: 'R-GHUETYN', wordFamilyId: 'WF-GHUETYN' },
    };

    for (const row of applied) {
      const lx = lexById.get(row.lexemeId);
      expect(lx, row.lexemeId).toBeDefined();
      expect(lx?.dialect, `${row.lexemeId}.dialect`).toBe('ADY');
      const expected = SUPERSEDED_BINDINGS[row.lexemeId];
      const expectedRootId = expected ? expected.rootId : row.newRootId;
      const expectedWfId = expected ? expected.wordFamilyId : row.newWordFamilyId;
      expect(lx?.rootId, `${row.lexemeId}.rootId`).toBe(expectedRootId);
      expect(lx?.rootIds?.[0], `${row.lexemeId}.rootIds[0]`).toBe(expectedRootId);
      if (expectedWfId) {
        expect(lx?.wordFamilyId, `${row.lexemeId}.wordFamilyId`).toBe(expectedWfId);
        expect(lx?.wordFamilyId).not.toBe('WF-BORROWING');
      }
      assertValidOrAbsentRootBinding(lx as any, row.lexemeId);
    }
  });

  it('keeps unverified/homonym-colliding risky ADY items strictly HOLD', () => {
    for (const holdId of ['L-ADY-M80-0210', 'L-ADY-M80-1848', 'L-ADY-COV-053', 'ADY-110-0070']) {
      const lx = lexById.get(holdId);
      expect(lx, holdId).toBeDefined();
      expect(lx?.rootId ?? null, `${holdId}.rootId`).toBeNull();
      assertValidOrAbsentRootBinding(lx as any, holdId);
    }
  });
});
