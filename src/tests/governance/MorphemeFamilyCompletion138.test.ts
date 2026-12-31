import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

const ROOT = process.cwd();
const LING_DIR = path.join(ROOT, 'public', 'data', 'linguistic');
const REPORTS_DIR = path.join(ROOT, 'public', 'admin-reports');
const GOV_REPORTS_DIR = path.join(ROOT, 'docs', 'governance', 'reports');

function readJson<T>(absPath: string): T {
  return JSON.parse(fs.readFileSync(absPath, 'utf8').replace(/^\uFEFF/, '')) as T;
}

function parseCsv(absPath: string): Array<Record<string, string>> {
  const lines = fs
    .readFileSync(absPath, 'utf8')
    .replace(/^\uFEFF/, '')
    .split(/\r?\n/)
    .filter((l) => l.trim().length > 0);
  const headers = splitCsvLine(lines[0]);
  return lines.slice(1).map((line) => {
    const vals = splitCsvLine(line);
    const obj: Record<string, string> = {};
    headers.forEach((h, i) => {
      obj[h] = vals[i] ?? '';
    });
    return obj;
  });
}

function splitCsvLine(line: string): string[] {
  const out: string[] = [];
  let cur = '';
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') {
      if (inQuotes && line[i + 1] === '"') {
        cur += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (ch === ',' && !inQuotes) {
      out.push(cur);
      cur = '';
    } else {
      cur += ch;
    }
  }
  out.push(cur);
  return out;
}

const REMOVED_WF_IDS = [
  'WF-BEMP',
  'WF-SAMP_EIMYH',
  'WF-ZEXEP_YK_YN',
  'WF-P_AK',
  'WF-ZETEP',
  'WF-PIE',
  'WF-P_ASHCH_ERYSHCH',
  'WF-P_ASHCH_ETKHYTKHEU',
  'WF-SHCHH',
  'WF-SHHYE',
];

describe('AG-DICT-138 — Üyesiz Word Family Temizliği ve Doğrulanmış derivation.morphemeIds Genişlemesi', () => {
  const lexemes = readJson<Array<Record<string, any>>>(path.join(LING_DIR, 'lexemes.json'));
  const roots = readJson<Array<Record<string, any>>>(path.join(LING_DIR, 'roots.json'));
  const wordFamilies = readJson<Array<Record<string, any>>>(path.join(LING_DIR, 'word_families.json'));
  const families = readJson<Array<Record<string, any>>>(path.join(LING_DIR, 'families.json'));
  const v1Morphemes = readJson<Array<Record<string, any>>>(path.join(LING_DIR, 'morphemes.json'));
  const morphemes = readJson<Array<Record<string, any>>>(path.join(LING_DIR, 'morphemes_v2.json'));
  const rootsAudit = readJson<Record<string, any>>(path.join(REPORTS_DIR, 'roots-audit.json'));

  const lexById = new Map(lexemes.map((l) => [String(l.id), l]));
  const rootIds = new Set(roots.map((r) => String(r.id)));
  const v1MorphemeIds = new Set(v1Morphemes.map((m) => String(m.id)));
  const morphemeById = new Map(morphemes.map((m) => [String(m.id), m]));

  it('Paket A: 10 üyesiz Word Family her iki katalogdan kaldırılmış ve 7960/0 üyesiz WF sağlanmıştır', () => {
    expect(lexemes).toHaveLength(53046);
    expect(roots).toHaveLength(4645);
    expect(wordFamilies).toHaveLength(7979);
    expect(families).toHaveLength(7979);

    const wfIds = new Set(wordFamilies.map((w) => String(w.id)));
    const famIds = new Set(families.map((f) => String(f.id)));
    for (const removed of REMOVED_WF_IDS) {
      expect(wfIds.has(removed), `word_families.json still has ${removed}`).toBe(false);
      expect(famIds.has(removed), `families.json still has ${removed}`).toBe(false);
    }

    // Protected families preserved
    expect(wordFamilies.filter((w) => String(w.id).startsWith('WF-NE'))).toHaveLength(46);
    expect(wfIds.has('WF-BORROWING')).toBe(true);
    expect(famIds.has('WF-BORROWING')).toBe(true);

    // Zero unused word families live and in audit
    const usedWfIds = new Set(lexemes.map((l) => l.wordFamilyId).filter(Boolean));
    const liveUnused = wordFamilies.filter((w) => !usedWfIds.has(w.id));
    expect(liveUnused).toHaveLength(0);
    expect(rootsAudit.unusedWordFamilies).toBe(0);
    expect(rootsAudit.orphanWordFamilies || []).toEqual([]);

    // Decision CSV parity
    const wfCsv = parseCsv(path.join(GOV_REPORTS_DIR, 'AG_DICT_138_UNUSED_WF_DECISIONS.csv'));
    expect(wfCsv).toHaveLength(10);
    expect(wfCsv.every((r) => r.decision === 'REMOVE' && r.status === 'APPLIED')).toBe(true);
    expect(new Set(wfCsv.map((r) => r.wordFamilyId))).toEqual(new Set(REMOVED_WF_IDS));
  });

  it('Paket B: derivation.morphemeIds 16 -> 166 genişlemiş ve %100 CONFIRMED V2 morfemlerine bağlıdır', () => {
    expect(morphemes).toHaveLength(1903);
    expect(morphemes.filter((m) => m.idStatus === 'CONFIRMED')).toHaveLength(1772);
    expect(morphemes.filter((m) => m.idStatus === 'PROPOSED')).toHaveLength(99);
    expect(morphemes.filter((m) => m.idStatus === 'HOLD')).toHaveLength(32);

    const linked = lexemes.filter(
      (l) => l.derivation && Array.isArray(l.derivation.morphemeIds) && l.derivation.morphemeIds.length > 0,
    );
    // AG-DICT-138 delivered 166; AG-DICT-141 Paket C promoted +116 verified V1∩V2 reserves (-> 282).
    expect(linked.length).toBeGreaterThanOrEqual(166);

    for (const lx of linked) {
      for (const mid of lx.derivation.morphemeIds as string[]) {
        expect(v1MorphemeIds.has(mid), `${lx.id} references non-V1 morpheme ${mid} while M3 NO-GO`).toBe(true);
        const m = morphemeById.get(mid);
        expect(m, `${lx.id} references unknown morpheme ${mid}`).toBeDefined();
        expect(m!.idStatus, `${lx.id} references non-CONFIRMED morpheme ${mid}`).toBe('CONFIRMED');
      }
    }

    // Verify exact CSV parity for applied items (150 APPLY + 16 EXISTING_AUDIT)
    const csvRows = parseCsv(path.join(GOV_REPORTS_DIR, 'AG_DICT_138_MORPHEME_DECISIONS.csv'));
    const existingRows = csvRows.filter((r) => r.decision === 'EXISTING_AUDIT');
    const appliedRows = csvRows.filter((r) => r.decision === 'APPLY');
    const holdRows = csvRows.filter((r) => r.decision === 'HOLD');
    const reviewRows = csvRows.filter((r) => r.decision === 'REVIEW');

    expect(existingRows).toHaveLength(16);
    expect(appliedRows).toHaveLength(150);
    expect(holdRows.length).toBeGreaterThan(0);
    expect(reviewRows.length).toBeGreaterThan(0);

    for (const row of appliedRows) {
      const lx = lexById.get(row.lexemeId);
      expect(lx, `Missing applied lexeme ${row.lexemeId}`).toBeDefined();
      const d = lx!.derivation;
      expect(d, `${row.lexemeId} missing derivation`).toBeDefined();
      expect(d.morphemeIds).toEqual([row.morphemeId]);
      expect(d.rootIds).toEqual([row.rootId]);
      expect(lx!.rootId).toBe(row.rootId);
      expect(rootIds.has(row.rootId), `${row.lexemeId} invalid rootId ${row.rootId}`).toBe(true);
      expect(String(d.source || '')).toContain('AG-DICT-138');
      expect(String(d.source || '')).toContain(`base:${row.baseLexemeId}`);
      expect(lexById.has(row.baseLexemeId), `${row.lexemeId} missing base ${row.baseLexemeId}`).toBe(true);
      const baseLx = lexById.get(row.baseLexemeId)!;
      expect(baseLx.rootId, `${row.lexemeId} base rootId mismatch`).toBe(lx!.rootId);

      // Dialect scope guard
      const m = morphemeById.get(row.morphemeId)!;
      if (m.dialectScope === 'kabardian') {
        expect(lx!.dialect).toBe('KBD');
      } else if (m.dialectScope === 'adyghe') {
        expect(lx!.dialect).toBe('ADY');
      }
    }
  });
});
