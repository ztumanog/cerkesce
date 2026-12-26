import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

const ROOT = process.cwd();
const LINGUISTIC_DIR = path.join(ROOT, 'public', 'data', 'linguistic');
const REPORTS_DIR = path.join(ROOT, 'public', 'admin-reports');

function readJson<T>(absPath: string): T {
  return JSON.parse(fs.readFileSync(absPath, 'utf8').replace(/^\uFEFF/, '')) as T;
}

describe('AG-DICT-DATA-QUALITY-090 — Veri Kalitesi Regresyon Testleri', () => {
  const lexemes = readJson<Array<Record<string, any>>>(path.join(LINGUISTIC_DIR, 'lexemes.json'));
  const byId = new Map(lexemes.map((lx) => [String(lx.id), lx]));

  it('Batch 1) 215 legacy concept alanı kanonik conceptId ile birebir hizalanmıştır', () => {
    const mismatched = lexemes.filter((lx) => lx.concept && lx.conceptId && lx.concept !== lx.conceptId);
    expect(mismatched).toHaveLength(0);

    const conceptsAudit = readJson<Record<string, any>>(path.join(REPORTS_DIR, 'concepts-audit.json'));
    expect(conceptsAudit.conceptFieldMismatch).toBe(0);
    expect(conceptsAudit.conceptIdMismatch).toBe(0);
    expect(conceptsAudit.emptyConceptIds).toBe(0);

    const samples: Array<[string, string]> = [
      ['L-UN', 'HOUSE'],
      ['L-ESEP', 'CALCULATION'],
      ['ADY-109-0100', 'SUITABLE'],
      ['L-ZHEUAPETYN', 'ANSWER'],
    ];
    for (const [id, expectedConceptId] of samples) {
      const lx = byId.get(id);
      expect(lx, id).toBeDefined();
      expect(lx!.conceptId, `${id}.conceptId`).toBe(expectedConceptId);
      expect(lx!.concept, `${id}.concept`).toBe(expectedConceptId);
    }
  });

  it('Batch 2) 2 üyesiz kök ve 1 üyesiz kelime ailesi temizlenmiştir (4671/7949)', () => {
    const roots = readJson<Array<Record<string, any>>>(path.join(LINGUISTIC_DIR, 'roots.json'));
    const wordFamilies = readJson<Array<Record<string, any>>>(path.join(LINGUISTIC_DIR, 'word_families.json'));
    const families = readJson<Array<Record<string, any>>>(path.join(LINGUISTIC_DIR, 'families.json'));

    expect(roots).toHaveLength(4671);
    expect(wordFamilies).toHaveLength(7949);
    expect(families).toHaveLength(7949);
    expect(roots.some((r) => r.id === 'R-PSHCHTE' || r.id === 'R-KOMANDIROVK')).toBe(false);
    expect(wordFamilies.some((w) => w.id === 'WF-PSHCHTE')).toBe(false);
    expect(families.some((f) => f.id === 'WF-PSHCHTE')).toBe(false);

    const rootsAudit = readJson<Record<string, any>>(path.join(REPORTS_DIR, 'roots-audit.json'));
    expect(rootsAudit.unusedRoots).toBe(0);
    expect(rootsAudit.unusedWordFamilies).toBe(0);
    expect(rootsAudit.brokenRootRefs).toBe(0);
  });

  it('Batch 3) 15 kaynak doğrulamalı ADY-RU çeviri saf Kiril olarak doldurulmuştur (ruEmpty=615)', () => {
    const expected: Record<string, string> = {
      'ADY-110-0055': 'насекомое',
      'ADY-110-0092': 'кричал, крикнул',
      'ADY-110-0191': 'перепрыгивает',
      'ADY-110-0211': 'рыболовный крючок',
      'ADY-110-0221': 'разгружает, опорожняет',
      'ADY-110-0294': 'серебряник',
      'ADY-110-0457': 'март',
      'ADY-110-0503': 'ночной кошмар',
      'ADY-110-0532': 'свисает, провисает',
      'ADY-110-0711': 'трудно осилить, трудно одолеть',
      'ADY-110-0725': 'беда, несчастье',
      'ADY-110-0731': 'сковородка с ручкой',
      'ADY-110-0772': 'справедливость',
      'ADY-110-0810': 'вырывает (от тошноты)',
      'ADY-110-0839': 'передвинуть, отодвинуть',
    };
    for (const [id, val] of Object.entries(expected)) {
      const lx = byId.get(id);
      expect(lx, id).toBeDefined();
      expect(lx!.translations?.ru, `${id}.translations.ru`).toBe(val);
      expect(/[A-Za-z]/.test(val)).toBe(false);
    }

    const trAudit = readJson<Record<string, any>>(path.join(REPORTS_DIR, 'translations-audit.json'));
    expect(trAudit.ruEmpty).toBe(615);
    expect(trAudit.ruLatinWords).toBe(0);
  });
});
