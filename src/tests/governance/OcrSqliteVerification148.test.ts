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

describe('AG-DICT-148 — Existing OCR/SQLite Corpus Verification & Canonical Fixes', () => {
  const lexemes = readJson<Array<Record<string, any>>>(path.join(LING_DIR, 'lexemes.json'));
  const roots = readJson<Array<Record<string, any>>>(path.join(LING_DIR, 'roots.json'));
  const wordFamilies = readJson<Array<Record<string, any>>>(path.join(LING_DIR, 'word_families.json'));
  const families = readJson<Array<Record<string, any>>>(path.join(LING_DIR, 'families.json'));
  const rootsAudit = readJson<Record<string, any>>(path.join(ADMIN_REPORTS_DIR, 'roots-audit.json'));

  const lexById = new Map(lexemes.map((l) => [String(l.id), l]));

  const verifiedBindings: Array<[string, string, string]> = [
    ['L-ADY-COV-326', 'R-PSHCHY', 'WF-PSHCHY'],
    ['L-CHYZHE', 'R-ZHYZH', 'WF-ZHYZH'],
    ['L-ADY-S81-0017', 'R-ZHYZH', 'WF-ZHYZH'],
    ['ADY-110-0492', 'R-ZHYZH', 'WF-ZHYZH'],
    ['L-ADY-M80-1440', 'R-ZHYZH', 'WF-ZHYZH'],
    ['L-ADY-M82-0362', 'R-TYDE', 'WF-R-DEN'],
    ['L-ADY-M82-0363', 'R-TYDE', 'WF-R-DEN'],
    ['L-ADY-M75-125', 'R-TUTYN', 'WF-TUTYN'],
    ['L-ADY-M80-1504', 'R-UBE', 'WF-UBE'],
    ['L-ADY-M80-0258', 'R-SHCHAY', 'WF-SHCHAY'],
  ];

  it('applies all 10 OCR/SQLite-verified ADY root and word-family bindings cleanly', () => {
    for (const [lexId, expectedRoot, expectedWf] of verifiedBindings) {
      const lx = lexById.get(lexId);
      expect(lx, lexId).toBeDefined();
      expect(lx?.rootId, `${lexId}.rootId`).toBe(expectedRoot);
      expect(lx?.rootIds?.[0], `${lexId}.rootIds[0]`).toBe(expectedRoot);
      expect(lx?.wordFamilyId, `${lexId}.wordFamilyId`).toBe(expectedWf);
      assertValidOrAbsentRootBinding(lx as any, lexId);
    }
  });

  it('keeps unverified/homonym-colliding risky ADY items strictly unlinked (HOLD)', () => {
    for (const holdId of ['L-ADY-M80-0210', 'L-ADY-M80-1848']) {
      const lx = lexById.get(holdId);
      expect(lx, holdId).toBeDefined();
      expect(lx?.rootId ?? null, `${holdId}.rootId`).toBeNull();
      assertValidOrAbsentRootBinding(lx as any, holdId);
    }
  });

  it('preserves canonical inventory counts, zero drift, and M3 NO-GO status', () => {
    expect(lexemes).toHaveLength(53259);
    expect(roots).toHaveLength(4645);
    expect(wordFamilies).toHaveLength(7982);
    expect(families).toHaveLength(7982);
    expect(rootsAudit.unusedWordFamilies).toBe(0);
    expect(rootsAudit.brokenRootRefs).toBe(0);

    const morphLinked = lexemes.filter(
      (l) => l.derivation && Array.isArray(l.derivation.morphemeIds) && l.derivation.morphemeIds.length > 0,
    );
    expect(morphLinked).toHaveLength(282);
  });

  it('ships complete AG-DICT-148 OCR/SQLite audit CSV ledgers and final report', () => {
    const riskyLines = fs
      .readFileSync(path.join(GOV_REPORTS_DIR, 'AG_DICT_148_RISKY_ADY_DECISIONS.csv'), 'utf8')
      .trim()
      .split(/\r?\n/)
      .slice(1);
    expect(riskyLines).toHaveLength(3);

    const unusedLines = fs
      .readFileSync(path.join(GOV_REPORTS_DIR, 'AG_DICT_148_UNUSED_ROOTS_OCR_AUDIT.csv'), 'utf8')
      .trim()
      .split(/\r?\n/)
      .slice(1);
    expect(unusedLines).toHaveLength(69);

    const reportPath = path.join(GOV_REPORTS_DIR, 'AG_DICT_148_FINAL_REPORT.md');
    expect(fs.existsSync(reportPath)).toBe(true);
    expect(fs.statSync(reportPath).size).toBeGreaterThan(500);
  });
});
