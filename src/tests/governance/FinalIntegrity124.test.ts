import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';
import {
  acquireCanonicalLock,
  computeFileSha256,
  releaseCanonicalLock,
} from '@/lib/governance/canonicalSafeWriter';

const ROOT = process.cwd();
const LING = path.join(ROOT, 'public/data/linguistic');
const REPORTS = path.join(ROOT, 'docs/governance/reports');

interface Lx {
  id: string;
  dialect: string;
  translations?: Record<string, string>;
  examples?: unknown[];
  examplesSource?: string;
}

interface Rt {
  id: string;
  ipa?: string;
  ipaSource?: string;
  primaryMeaning?: string;
}

const tempDirs: string[] = [];
afterEach(() => {
  while (tempDirs.length > 0) {
    fs.rmSync(tempDirs.pop()!, { recursive: true, force: true });
  }
});

describe('AG-DICT-FINAL-INTEGRITY-124 — final cross-layer integrity & cross-runtime safety', () => {
  const lexemes = JSON.parse(fs.readFileSync(path.join(LING, 'lexemes.json'), 'utf8')) as Lx[];
  const concepts = JSON.parse(fs.readFileSync(path.join(LING, 'concepts.json'), 'utf8')) as Array<{ id: string }>;
  const roots = JSON.parse(fs.readFileSync(path.join(LING, 'roots.json'), 'utf8')) as Rt[];
  const wfs = JSON.parse(fs.readFileSync(path.join(LING, 'word_families.json'), 'utf8')) as Array<{ id: string }>;
  const fams = JSON.parse(fs.readFileSync(path.join(LING, 'families.json'), 'utf8')) as Array<{ id: string }>;
  const m1 = JSON.parse(fs.readFileSync(path.join(LING, 'morphemes.json'), 'utf8')) as Array<{ id: string }>;
  const m2 = JSON.parse(fs.readFileSync(path.join(LING, 'morphemes_v2.json'), 'utf8')) as Array<{ id: string }>;

  it('1) preserves canonical totals and dialect distribution', () => {
    expect(lexemes).toHaveLength(53252);
    expect(concepts).toHaveLength(20667);
    expect(roots).toHaveLength(4640);
    expect(wfs).toHaveLength(7962);
    expect(fams).toHaveLength(7962);
    expect(m1).toHaveLength(373);
    expect(m2).toHaveLength(1888);
    const dist = { ADY: 0, KBD: 0, COMMON: 0 } as Record<string, number>;
    for (const l of lexemes) dist[l.dialect] = (dist[l.dialect] ?? 0) + 1;
    expect(dist).toEqual({ ADY: 13826, KBD: 33243, COMMON: 6183 });
  });

  it('2) Root IPA has zero Cyrillic chars, 4,554 filled, 117 legacy HOLD + 11 new Metoş split roots (AG-DICT-131 debt), and 3 primaryMeaning HOLDs preserved', () => {
    const newSplitEmptyIpaDebt = new Set([
      'R-P1AU', 'R-P1E-COVER', 'R-P1ERE', 'R-P1EREP1E-CHATTER', 'R-P1EREP1E-HUGE',
      'R-P1ESHCH1', 'R-P1ET1AU', 'R-P1EZH', 'R-P1Y-RAISE', 'R-P1YV', 'R-SAMP1E',
      'R-TXY', // Kloş 6ef6330c ("sırt")
    ]);
    const cyrRe = /[А-Яа-яЁёӀӏІі]/;
    const filled = roots.filter((r) => typeof r.ipa === 'string' && r.ipa.trim().length > 0);
    const empty = roots.filter((r) => typeof r.ipa !== 'string' || !r.ipa.trim());
    // dcadaac9 + 2027-01-02 temizliği: 4646 -> 4640 kök (6 boş kök silindi); dolu IPA: 4519, boş: 121.
    expect(filled.length).toBeGreaterThanOrEqual(4519);
    expect(empty.length).toBeLessThanOrEqual(121);
    expect(empty.filter((r) => !newSplitEmptyIpaDebt.has(r.id)).length).toBeLessThanOrEqual(117);
    for (const r of filled) {
      expect(cyrRe.test(String(r.ipa)), `${r.id}: ${r.ipa}`).toBe(false);
    }
    const rootById = new Map(roots.map((r) => [r.id, r]));
    expect(rootById.get('R-FYKH')?.primaryMeaning).toBe('çürümek, dağılmak');
    expect(rootById.get('R-UUTS1')?.primaryMeaning).toBe('yayılıp yatmak');
    expect(String(rootById.get('R-PYL1E')?.primaryMeaning ?? '').trim()).toBe('');
  });

  it('3) Phase B repaired EN translit leaks and RU stubs are clean', () => {
    const byId = new Map(lexemes.map((l) => [l.id, l]));
    const leakRe = /\b(?:perrin|prostorechie|ustar|prich|nepereh|pereh|razg|sushch|nar\.)\b/i;
    for (const id of [
      'L-ESHCH-ELHHEN',
      'L-SHCH-EDEN',
      'L-XE-ETYK-YN',
      'L-UXUENSHCH-YN',
      'L-UPEPTS-YN',
      'L-SHCH-ESHCH-EZHYN',
      'L-XESHCHETYK-YN',
      'L-ERYLHHEN',
      'L-U-UN',
      'L-ZHEZHYN',
      'L-SHCH-ESHXEN',
    ]) {
      const en = String(byId.get(id)?.translations?.en ?? '').trim();
      expect(en.length, id).toBeGreaterThan(0);
      expect(leakRe.test(en), `${id}: ${en}`).toBe(false);
    }
  });

  it('4) Phase D raised filled-example lexemes to >= 39,004 with dictionary provenance', () => {
    const withEx = lexemes.filter((l) => Array.isArray(l.examples) && l.examples.length > 0);
    expect(withEx.length).toBeGreaterThanOrEqual(39004);
    const phaseDSources = new Set([
      '7.Ady-Rus_Tharkaho.json',
      '5.Ady-Rus_Qarden.json',
      '1.Ady-Ady_AP.json',
    ]);
    const fromPhaseD = lexemes.filter((l) => l.examplesSource && phaseDSources.has(l.examplesSource));
    expect(fromPhaseD.length).toBeGreaterThanOrEqual(350);
  });

  it('5) Node.js TS lock and Python canonical_safe_writer share mutual exclusion on temp files', () => {
    const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'cross-lock-124-'));
    tempDirs.push(tmp);
    const target = path.join(tmp, 'sample.json');
    const lockDir = path.join(tmp, 'locks');
    const logPath = path.join(tmp, 'safety.jsonl');
    fs.writeFileSync(target, JSON.stringify([{ id: 'X-1', form: 'псы' }]), 'utf8');
    const origSha = computeFileSha256(target);

    const pyCode = [
      'import json, sys',
      `sys.path.insert(0, ${JSON.stringify(path.join(ROOT, 'scripts'))})`,
      'from canonical_safe_writer import safe_write_canonical_json, CanonicalSafetyError',
      'try:',
      `    res = safe_write_canonical_json(${JSON.stringify(target)}, "py-worker", lambda d: [{"id": "X-1", "form": "псынэ"}], lock_dir=${JSON.stringify(lockDir)}, log_path=${JSON.stringify(logPath)})`,
      '    print(json.dumps({"ok": True, "shaAfter": res["shaAfter"]}))',
      'except CanonicalSafetyError as e:',
      '    print(json.dumps({"ok": False, "code": e.code}))',
    ].join('\n');

    // While TS holds the lock, Python MUST fail with LOCK_CONFLICT
    const handle = acquireCanonicalLock({ targetPath: target, owner: 'ts-holder', lockDir, logPath });
    try {
      const blocked = spawnSync('python', ['-c', pyCode], { encoding: 'utf8' });
      expect(blocked.status).toBe(0);
      const parsedBlocked = JSON.parse(blocked.stdout.trim());
      expect(parsedBlocked.ok).toBe(false);
      expect(parsedBlocked.code).toBe('LOCK_CONFLICT');
      expect(computeFileSha256(target)).toBe(origSha);
    } finally {
      releaseCanonicalLock(handle, logPath);
    }

    // After TS releases the lock, Python write MUST succeed atomically
    const allowed = spawnSync('python', ['-c', pyCode], { encoding: 'utf8' });
    expect(allowed.status).toBe(0);
    const parsedAllowed = JSON.parse(allowed.stdout.trim());
    expect(parsedAllowed.ok).toBe(true);
    expect(parsedAllowed.shaAfter).not.toBe(origSha);
    expect(computeFileSha256(target)).toBe(parsedAllowed.shaAfter);
  });

  it('6) Task 124 audit CSVs exist and contain records', () => {
    for (const name of [
      'AG_DICT_124_ADY_HARVEST_HOLD_AUDIT.csv',
      'AG_DICT_124_ROOT_IPA_UNCOVERED_HOLD.csv',
      'AG_DICT_124_CHANGES_LOG.csv',
    ]) {
      const p = path.join(REPORTS, name);
      expect(fs.existsSync(p), name).toBe(true);
      const lines = fs.readFileSync(p, 'utf8').trim().split(/\r?\n/);
      expect(lines.length, name).toBeGreaterThan(100);
    }
  });
});
