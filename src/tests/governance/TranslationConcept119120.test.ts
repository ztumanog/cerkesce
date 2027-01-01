import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

const ROOT = process.cwd();
const LING = path.join(ROOT, 'public/data/linguistic');
const CSV_PATH = path.join(
  ROOT,
  'docs/governance/reports/AG_DICT_TRANSLATION_CONCEPT_119_120_DECISIONS.csv',
);

interface Lx {
  id: string;
  translations?: Record<string, string>;
}

interface Concept {
  id: string;
  tr?: string;
  en?: string;
  ar?: string;
}

const FIXED_119_EN_IDS = [
  'L-KQENESHCHXQYF1EN',
  'L-XUSHCHYGHETYN',
  'L-SHCH-YN',
  'L-XUZESHCH-EGHENEN',
  'L-XEGUVEN',
  'L-XUELHESHCH-YN',
  'L-XESK-YK-YN',
  'L-XESHCHHERYUEN',
  'L-XEDZHEGUHYN',
  'L-XUEUKEYN',
  'L-XEK-IIK-YN',
  'L-SHCH-EU-UK-YN',
  'L-USHCHTYK-YN',
  'L-EPYUDYN',
  'L-EPYXYN',
  'L-KEYSHCH-ETS-EFTYN',
  'L-XUZEK-ELHYGHEK-UEN',
  'L-XUZETE-YGHEN',
  'L-XUE-UETEZHYN',
  'L-XUEGHEK-UETEN',
  'L-XUEGHET-YGHUEN',
  'L-XEUZYK-YN',
  'L-SHCH-E-YGHEN',
  'L-SHCH-EUT-YPSHCHHEN',
  'L-SHCH-EGUEN',
  'L-SHCH-EUK-EN',
  'L-ZHYLE-ZHYLEK-ERE',
];

const FIXED_119_RU_IDS = [
  'L-PEZHYR',
  'L-ZERYKHUAR',
  'L-KHUNUR',
  'L-ZYGHELHAGHUE',
  'L-XELHET',
  'L-GHAZE',
  'L-EIGHE',
  'L-VERIFIED-00176',
  'L-VERIFIED-01078',
  'L-VERIFIED-01089',
  'L-VERIFIED-01652',
  'L-AUTO-00361',
  'L-AUTO-01088',
];

describe('AG-DICT-TRANSLATION-CONCEPT-119-120 — verified translation repairs and EN/AR Concept enrichment', () => {
  const lexemes = JSON.parse(fs.readFileSync(path.join(LING, 'lexemes.json'), 'utf8')) as Lx[];
  const concepts = JSON.parse(fs.readFileSync(path.join(LING, 'concepts.json'), 'utf8')) as Concept[];
  const lexById = new Map(lexemes.map((l) => [l.id, l]));

  it('1) preserves lexeme and concept totals', () => {
    expect(lexemes).toHaveLength(53252);
    expect(concepts).toHaveLength(20667);
  });

  it('2) all 27 repaired Package 119 EN translations contain no Russian transliteration leaks', () => {
    const leakRe = /\b(?:perrin|prostorechie|ustar|prich|nepereh|pereh|razg|sushch|nar\.)\b/i;
    for (const id of FIXED_119_EN_IDS) {
      const en = String(lexById.get(id)?.translations?.en ?? '').trim();
      expect(en.length, `${id} EN should be non-empty`).toBeGreaterThan(0);
      expect(leakRe.test(en), `${id} EN leak: ${en}`).toBe(false);
    }
  });

  it('3) all 13 repaired Package 119 RU translations contain no cross-ref см. stubs', () => {
    const smRe = /(?:^|\s)см\.?(?:\s|$)/;
    for (const id of FIXED_119_RU_IDS) {
      const ru = String(lexById.get(id)?.translations?.ru ?? '').trim();
      expect(ru.length, `${id} RU should be non-empty`).toBeGreaterThan(0);
      expect(smRe.test(ru), `${id} RU stub: ${ru}`).toBe(false);
    }
  });

  it('4) Package 120 EN/AR empty concept baselines strictly improved (EN <= 3919, AR <= 4478)', () => {
    const enEmpty = concepts.filter((c) => !String(c.en ?? '').trim()).length;
    const arEmpty = concepts.filter((c) => !String(c.ar ?? '').trim()).length;
    expect(enEmpty).toBeLessThanOrEqual(3919);
    expect(arEmpty).toBeLessThanOrEqual(4478);

    // Every filled EN/AR label satisfies basic script hygiene
    for (const c of concepts) {
      const en = String(c.en ?? '').trim();
      if (en) {
        expect(/[A-Za-z]/.test(en), `${c.id} EN has Latin`).toBe(true);
      }
      const ar = String(c.ar ?? '').trim();
      if (ar) {
        expect(/[\u0600-\u06FF]/.test(ar), `${c.id} AR has Arabic`).toBe(true);
      }
    }
  });

  it('5) consolidated decisions CSV covers all 13,817 field/decision opportunities', () => {
    expect(fs.existsSync(CSV_PATH)).toBe(true);
    const lines = fs
      .readFileSync(CSV_PATH, 'utf8')
      .trim()
      .split(/\r?\n/);
    // 1 header + 13,817 decision rows
    expect(lines.length).toBe(13818);
  });
});
