import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

const ROOT = process.cwd();
const V1_PATH = path.join(ROOT, 'public/data/linguistic/morphemes.json');
const V2_PATH = path.join(ROOT, 'public/data/linguistic/morphemes_v2.json');
const SOURCES_PATH = path.join(ROOT, 'public/data/linguistic/morpheme_sources.json');

interface MorphemeSourceRef {
  sourceId: string;
  locator?: string;
  evidenceType: string;
  verification: string;
}

interface MorphemeV2Record {
  idStatus: 'CONFIRMED' | 'PROPOSED' | 'HOLD';
  id?: string;
  legacyId?: string;
  form: string;
  role: string;
  autonomy: string;
  attachment: string;
  wordClass?: string;
  dialectScope: string;
  sources?: MorphemeSourceRef[];
}

interface SourceRegistry {
  sources: Array<{
    sourceId: string;
    pageEvidence: Array<{ recordId: string; locator: string }>;
  }>;
}

const BATCH1_IDS = [
  'M-1EPY', 'M-1ESHCH1E', 'M-ZHHEKHE', 'M-ZE1Y', 'M-ZEDE',
  'M-ZELHY', 'M-ZEPKYRY', 'M-ZEPE', 'M-ZEF1E', 'M-ZEKHUE',
  'M-ZESHCH1E', 'M-LHYKUE', 'M-LHESHCH1Y', 'M-PESHCH1E', 'M-KHYF1E',
  'M-SHCHHEDE', 'M-SHCHHEPYRY', 'M-SHCHHESHCHY', 'M-O-PRES', 'M-GHUAF1E',
  'M-NED', 'M-PKE', 'M-PKHY-SFX', 'M-RINE', 'M-SHCHXU-SFX',
];

const BATCH2_IDS = [
  'M-NEKH', 'M-SYME', 'M-KUDEY', 'M-MYGHUE', 'M-GUSHCHE', 'M-A1E',
  'M-APSHCHIY', 'M-GUER', 'M-1EDZHE', 'M-1AGH', 'M-1AGHU', 'M-1EU',
];

describe('AG-DICT-AMALTUS-M3-IMPORT-099 regression checks (Batch 1 + Batch 2)', () => {
  const v1 = JSON.parse(fs.readFileSync(V1_PATH, 'utf8')) as unknown[];
  const v2 = JSON.parse(fs.readFileSync(V2_PATH, 'utf8')) as MorphemeV2Record[];
  const sourceRegistry = JSON.parse(fs.readFileSync(SOURCES_PATH, 'utf8')) as SourceRegistry;

  it('maintains exact V2 counts (1273 total: 1254 CONFIRMED, 18 PROPOSED, 1 HOLD) and zero duplicate CONFIRMED IDs', () => {
    const confirmed = v2.filter((r) => r.idStatus === 'CONFIRMED');
    expect(v2).toHaveLength(1273);
    expect(confirmed).toHaveLength(1254);
    expect(v2.filter((r) => r.idStatus === 'PROPOSED').map((r) => r.legacyId)).toEqual([
      'R-SHU',
      'M-GHEY',
      'M-XXE',
      'M-VEKH',
      'M-ZEGUY',
      'M-RIZE',
      'M-AM-BE-ADJ-SFX',
      'M-AM-BE-ADV-SFX',
      'M-AM-BGY-PFX',
      'M-AM-VE-RT-5',
      'M-AM-VE-ABUND-SFX',
      'M-AM-GU-RT-6',
      'M-AM-DE-V-SFX',
      'M-AM-D-1PL-INTR-PFX',
      'M-AM-D-1PL-TR-PFX',
      'M-AM-DZHE-PRIV-SFX',
      'M-AM-ZH-ADJ-SFX',
      'M-AM-ZH-PRON-SFX',
    ]);
    expect(v2.filter((r) => r.idStatus === 'HOLD').map((r) => r.legacyId)).toEqual(['R-GE']);
    expect(new Set(confirmed.map((r) => r.id)).size).toBe(confirmed.length);
  });

  it('validates all 25 Batch 1 bound KBD affixes/preverbs and bi-directional source links', () => {
    const byId = new Map(v2.filter((r) => r.id).map((r) => [r.id as string, r]));
    const sourceMap = new Map(sourceRegistry.sources.map((s) => [s.sourceId, s]));

    for (const id of BATCH1_IDS) {
      const rec = byId.get(id);
      expect(rec, `Missing ${id}`).toBeDefined();
      expect(rec?.idStatus).toBe('CONFIRMED');
      expect(rec?.autonomy).toBe('bound');
      expect(rec?.dialectScope).toBe(id === 'M-ZEDE' ? 'both' : 'kabardian');
      expect(rec?.sources?.some((s) => s.sourceId === 'AMALTUS_MORF')).toBe(true);
      expect(rec?.sources?.some((s) => s.sourceId !== 'AMALTUS_MORF' && s.verification === 'verified_page')).toBe(true);

      for (const ref of rec?.sources ?? []) {
        const entry = sourceMap.get(ref.sourceId);
        expect(entry, `Missing source ${ref.sourceId}`).toBeDefined();
        expect(
          entry?.pageEvidence.some((pe) => pe.recordId === id && pe.locator === ref.locator),
          `Missing pageEvidence (${id}, ${ref.locator}) in ${ref.sourceId}`,
        ).toBe(true);
      }
    }
  });

  it('validates all 12 Batch 2 free KBD functional words and bi-directional source links', () => {
    const byId = new Map(v2.filter((r) => r.id).map((r) => [r.id as string, r]));
    const sourceMap = new Map(sourceRegistry.sources.map((s) => [s.sourceId, s]));

    for (const id of BATCH2_IDS) {
      const rec = byId.get(id);
      expect(rec, `Missing ${id}`).toBeDefined();
      expect(rec?.idStatus).toBe('CONFIRMED');
      expect(rec?.role).toBe('lexical_word');
      expect(rec?.autonomy).toBe('free');
      expect(rec?.attachment).toBe('free');
      expect(rec?.dialectScope).toBe('kabardian');
      expect(rec?.wordClass).toBeDefined();
      expect(rec?.sources?.some((s) => s.sourceId === 'AMALTUS_MORF')).toBe(true);
      expect(rec?.sources?.some((s) => s.sourceId === 'KCHYA_2VOL' && s.verification === 'verified_page')).toBe(true);

      for (const ref of rec?.sources ?? []) {
        const entry = sourceMap.get(ref.sourceId);
        expect(entry, `Missing source ${ref.sourceId}`).toBeDefined();
        expect(
          entry?.pageEvidence.some((pe) => pe.recordId === id && pe.locator === ref.locator),
          `Missing pageEvidence (${id}, ${ref.locator}) in ${ref.sourceId}`,
        ).toBe(true);
      }
    }
  });

  it('preserves protected records, frozen V1 (373), and M3 NO-GO runtime isolation', () => {
    expect(v1).toHaveLength(373);
    const byId = new Set(v2.filter((r) => r.idStatus === 'CONFIRMED').map((r) => r.id));
    for (const id of ['M-SYD', 'M-ARA', 'M-GA', 'M-GHE', 'M-ME', 'M-LE', 'M-L1E']) {
      expect(byId.has(id), `Expected protected ${id} to remain CONFIRMED`).toBe(true);
    }
    for (const rel of [
      'src/domain/morphology/MorphologyAnalyzer.ts',
      'src/domain/morphology/VerbPrefixDecompiler.ts',
      'src/domain/morphology/VerbSuffixDecompiler.ts',
    ]) {
      const code = fs.readFileSync(path.join(ROOT, rel), 'utf8');
      expect(code).not.toContain('morphemes_v2.json');
      expect(code).not.toContain('MorphemeReferenceContract');
    }
  });

  it('links KUMAKHOV_VAMLING_1995 bi-directionally to M-O-PRES without altering M-ME, R-SHU, or R-GE', () => {
    const kvSource = sourceRegistry.sources.find((s) => s.sourceId === 'KUMAKHOV_VAMLING_1995');
    expect(kvSource).toBeDefined();
    expect(
      kvSource?.pageEvidence.some(
        (pe) => pe.recordId === 'M-O-PRES' && pe.locator === 's. 92, 97, 99, 101, 103, 104, 106, 109',
      ),
    ).toBe(true);

    const mOPres = v2.find((r) => r.id === 'M-O-PRES');
    expect(mOPres?.sources?.some(
      (s) =>
        s.sourceId === 'KUMAKHOV_VAMLING_1995' &&
        s.locator === 's. 92, 97, 99, 101, 103, 104, 106, 109' &&
        s.verification === 'verified_page',
    )).toBe(true);

    const mMe = v2.find((r) => r.id === 'M-ME');
    expect(mMe?.idStatus).toBe('CONFIRMED');
    expect(mMe?.sources?.some((s) => s.sourceId === 'KUMAKHOV_VAMLING_1995')).toBe(false);
    expect(v2.find((r) => r.legacyId === 'R-SHU')?.idStatus).toBe('PROPOSED');
    expect(v2.find((r) => r.legacyId === 'R-GE')?.idStatus).toBe('HOLD');
  });
});
