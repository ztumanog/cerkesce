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
  allomorphs?: Array<{ surfaceForm: string }>;
  sources?: MorphemeSourceRef[];
  notes?: string;
}

interface SourceRegistry {
  sources: Array<{
    sourceId: string;
    bibliographicVerification: string;
    pageEvidence: Array<{ recordId: string; locator: string }>;
  }>;
}

const BATCH_A_IDS = [
  'M-Y-ERG-ADY',
  'M-SHCH-ERG-ADY',
  'M-BY-ERG-KBD',
  'M-Y-POSS3-ADY',
  'M-GHOT-OPT-ADY',
  'M-EP-NEG-ADY',
  'M-GHUAY-ADY',
  'M-GHOSH1U-ADY',
  'M-SHWU-POT-ADY',
  'M-1O-DEG-ADY',
  'M-YK1I-CONJ-ADY',
];

describe('AG-DICT-ADY-MORPHEME-101 regression checks (Batch A + Batch B)', () => {
  const v1 = JSON.parse(fs.readFileSync(V1_PATH, 'utf8')) as unknown[];
  const v2 = JSON.parse(fs.readFileSync(V2_PATH, 'utf8')) as MorphemeV2Record[];
  const sourceRegistry = JSON.parse(fs.readFileSync(SOURCES_PATH, 'utf8')) as SourceRegistry;
  const byId = new Map(v2.filter((r) => r.id).map((r) => [r.id as string, r]));
  const sourceMap = new Map(sourceRegistry.sources.map((s) => [s.sourceId, s]));

  it('maintains exact V2 totals (1888 total: 1875 CONFIRMED, 13 PROPOSED, 0 HOLD), zero duplicate IDs, and frozen V1 (373)', () => {
    const confirmed = v2.filter((r) => r.idStatus === 'CONFIRMED');
    const confirmedIds = new Set(confirmed.map((r) => r.id));
    const proposedIds = v2.filter((r) => r.idStatus === 'PROPOSED').map((r) => r.legacyId);
    const holdIds = v2.filter((r) => r.idStatus === 'HOLD').map((r) => r.legacyId);
    expect(v1).toHaveLength(373);
    expect(v2).toHaveLength(1888);
    expect(confirmed).toHaveLength(1875);
    expect(proposedIds).toHaveLength(13);
    expect(proposedIds).toEqual(
      expect.arrayContaining(['M-AM-DE-V-SFX', 'M-AM-NE-RT-3', 'M-AM-PSY-RT-6']),
    );
    expect([...confirmedIds]).toEqual(
      expect.arrayContaining(['M-SHU', 'M-GHEY', 'M-XXE', 'M-VEKH', 'M-ZEGUY', 'M-RIZE']),
    );
    expect(holdIds).toHaveLength(0);
    expect(confirmedIds.size).toBe(confirmed.length);
  });

  it('validates TAOV_1967 and all 11 Batch A morphemes (10 ADY + 1 KBD) with bi-directional verified_page provenance', () => {
    expect(sourceMap.get('TAOV_1967')?.bibliographicVerification).toBe('verified_entry');
    expect(sourceMap.get('GUNCHOKOVA_TERCHUKOVA_2010')?.bibliographicVerification).toBe('verified_entry');

    for (const id of BATCH_A_IDS) {
      const rec = byId.get(id);
      expect(rec, `Missing ${id}`).toBeDefined();
      expect(rec?.idStatus).toBe('CONFIRMED');
      expect(rec?.dialectScope).toBe(id === 'M-BY-ERG-KBD' ? 'kabardian' : 'adyghe');
      expect(rec?.sources?.length).toBeGreaterThan(0);

      expect(rec?.sources?.some((s) => s.verification === 'verified_page')).toBe(true);

      for (const ref of rec?.sources ?? []) {
        if (ref.sourceId === 'AMALTUS_MORF') {
          expect(ref.verification).toBe('verified_entry');
        } else {
          expect(ref.verification).toBe('verified_page');
        }
        const entry = sourceMap.get(ref.sourceId);
        expect(entry, `Missing source ${ref.sourceId}`).toBeDefined();
        expect(
          entry?.pageEvidence.some((pe) => pe.recordId === id && pe.locator === ref.locator),
          `Missing pageEvidence (${id}, ${ref.locator}) in ${ref.sourceId}`,
        ).toBe(true);
      }
    }

    expect(byId.get('M-EP-NEG-ADY')?.allomorphs?.some((a) => a.surfaceForm === '-п')).toBe(true);
    expect(byId.get('M-YK1I-CONJ-ADY')?.wordClass).toBe('conjunction');
    expect(byId.get('M-YK1I-CONJ-ADY')?.attachment).toBe('free');
    expect(byId.get('M-SHCH-ERG-ADY')?.id).not.toBe(byId.get('M-BY-ERG-KBD')?.id);
  });

  it('validates Batch B metadata updates on M-CH1E, M-ZEDE, and M-RE without merging distinct morphemes', () => {
    const ch1e = byId.get('M-CH1E');
    expect(ch1e?.dialectScope).toBe('adyghe');
    expect(ch1e?.role).toBe('inflectional');
    expect(ch1e?.autonomy).toBe('bound');
    expect(ch1e?.attachment).toBe('prefix');
    expect(byId.get('M-SH1E-PREV')?.dialectScope).toBe('kabardian');

    const zede = byId.get('M-ZEDE');
    expect(zede?.dialectScope).toBe('both');
    expect(zede?.sources?.map((s) => s.sourceId)).toEqual(
      expect.arrayContaining(['AMALTUS_MORF', 'KCHYA_2VOL', 'GUNCHOKOVA_TERCHUKOVA_2010']),
    );

    const mre = byId.get('M-RE');
    expect(mre?.dialectScope).toBe('both');
    expect(mre?.role).toBe('inflectional');
    expect(mre?.autonomy).toBe('bound');
    expect(mre?.gloss).toBe('COORD');
    expect(mre?.sources?.map((s) => s.sourceId)).toEqual(
      expect.arrayContaining(['TAOV_1967', 'GUNCHOKOVA_TERCHUKOVA_2010']),
    );

    for (const id of ['M-CH1E', 'M-ZEDE', 'M-RE']) {
      for (const ref of byId.get(id)?.sources ?? []) {
        const entry = sourceMap.get(ref.sourceId);
        expect(
          entry?.pageEvidence.some((pe) => pe.recordId === id && pe.locator === ref.locator),
          `Missing pageEvidence (${id}, ${ref.locator}) in ${ref.sourceId}`,
        ).toBe(true);
      }
    }
  });

  it('preserves protected records and M3 NO-GO runtime isolation', () => {
    for (const id of ['M-SYD', 'M-ARA', 'M-GA', 'M-GHE', 'M-ME', 'M-M', 'M-WE', 'M-SHCH', 'M-BY']) {
      expect(byId.get(id)?.idStatus, `Expected ${id} CONFIRMED`).toBe('CONFIRMED');
    }
    expect(v2.find((r) => r.id === 'M-SHU')?.idStatus).toBe('CONFIRMED');
    expect(v2.filter((r) => r.idStatus === 'HOLD')).toHaveLength(0);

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
});
