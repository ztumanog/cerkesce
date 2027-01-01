import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

const ROOT = process.cwd();
const V1_PATH = path.join(ROOT, 'public/data/linguistic/morphemes.json');
const V2_PATH = path.join(ROOT, 'public/data/linguistic/morphemes_v2.json');
const SOURCES_PATH = path.join(ROOT, 'public/data/linguistic/morpheme_sources.json');
const ROOTS_PATH = path.join(ROOT, 'public/data/linguistic/roots.json');

interface MorphemeSourceRef {
  sourceId: string;
  locator: string;
  evidenceType: string;
  verification: string;
  reviewNote?: string;
}

interface MorphemeV2Record {
  idStatus: 'CONFIRMED' | 'PROPOSED' | 'HOLD';
  id?: string;
  legacyId?: string;
  legacyIds?: string[];
  proposedId?: string;
  holdReason?: string;
  collisionTypes?: unknown;
  expertApproval?: unknown;
  form: string;
  role: string;
  autonomy: string;
  attachment: string;
  wordClass?: string;
  dialectScope: string;
  sources?: MorphemeSourceRef[];
  allomorphs?: Array<{ sources?: MorphemeSourceRef[] }>;
  legacy: { id: string; [key: string]: unknown };
}

interface SourceRegistry {
  sources: Array<{
    sourceId: string;
    pageEvidence: Array<{
      recordId: string;
      locator: string;
    }>;
  }>;
}

const PROMOTED_SPECS = [
  { id: 'M-DZHY', legacyId: 'R-DZHY', role: 'lexical_word', autonomy: 'free', attachment: 'free', wordClass: 'adverb', dialectScope: 'both' },
  { id: 'M-KHET', legacyId: 'R-KHET', role: 'lexical_word', autonomy: 'free', attachment: 'free', wordClass: 'pronoun', dialectScope: 'both' },
  { id: 'M-ARY', legacyId: 'R-ARY', role: 'lexical_word', autonomy: 'free', attachment: 'free', wordClass: 'particle', dialectScope: 'adyghe' },
  { id: 'M-EZY', legacyId: 'R-EZY', role: 'lexical_word', autonomy: 'free', attachment: 'free', wordClass: 'pronoun', dialectScope: 'kabardian' },
  { id: 'M-SER', legacyId: 'R-SER', role: 'lexical_word', autonomy: 'free', attachment: 'free', wordClass: 'pronoun', dialectScope: 'both' },
  { id: 'M-ZYR', legacyId: 'R-ZYR', role: 'lexical_word', autonomy: 'free', attachment: 'free', wordClass: 'pronoun', dialectScope: 'kabardian' },
  { id: 'M-AUE', legacyId: 'R-AUE', role: 'lexical_word', autonomy: 'free', attachment: 'free', wordClass: 'conjunction', dialectScope: 'both' },
  { id: 'M-SI', legacyId: 'R-SI', role: 'inflectional', autonomy: 'bound', attachment: 'prefix', wordClass: undefined, dialectScope: 'both' },
  { id: 'M-UI', legacyId: 'R-UI', role: 'inflectional', autonomy: 'bound', attachment: 'prefix', wordClass: undefined, dialectScope: 'both' },
  { id: 'M-ZI', legacyId: 'R-ZI', role: 'inflectional', autonomy: 'bound', attachment: 'prefix', wordClass: undefined, dialectScope: 'both' },
  { id: 'M-DI', legacyId: 'R-DI', role: 'inflectional', autonomy: 'bound', attachment: 'prefix', wordClass: undefined, dialectScope: 'kabardian' },
] as const;

describe('AG-DICT-M3-EVIDENCE-DECISION-092 regression checks', () => {
  const v1 = JSON.parse(fs.readFileSync(V1_PATH, 'utf8')) as unknown[];
  const v2 = JSON.parse(fs.readFileSync(V2_PATH, 'utf8')) as MorphemeV2Record[];
  const sourceRegistry = JSON.parse(fs.readFileSync(SOURCES_PATH, 'utf8')) as SourceRegistry;
  const roots = JSON.parse(fs.readFileSync(ROOTS_PATH, 'utf8')) as Array<{ id: string }>;

  it('maintains exact V2 status counts (1888 total: 1875 CONFIRMED, 13 PROPOSED, 0 HOLD) and zero duplicate CONFIRMED IDs', () => {
    const confirmed = v2.filter((r) => r.idStatus === 'CONFIRMED');
    const proposed = v2.filter((r) => r.idStatus === 'PROPOSED');
    const hold = v2.filter((r) => r.idStatus === 'HOLD');

    expect(v2).toHaveLength(1888);
    expect(confirmed).toHaveLength(1875);
    expect(proposed).toHaveLength(13);
    expect(hold).toHaveLength(0);

    const confirmedIds = confirmed.map((r) => r.id);
    expect(new Set(confirmedIds).size).toBe(confirmedIds.length);
  });

  it('validates all 11 promoted CONFIRMED records against MSD-7 contract and source registry', () => {
    const sourceMap = new Map(sourceRegistry.sources.map((s) => [s.sourceId, s]));

    for (const spec of PROMOTED_SPECS) {
      const rec = v2.find((r) => r.idStatus === 'CONFIRMED' && r.id === spec.id);
      expect(rec, `Missing promoted record ${spec.id}`).toBeDefined();
      if (!rec) continue;

      expect(rec.legacyIds).toEqual([spec.legacyId]);
      expect(rec.legacyId).toBeUndefined();
      expect(rec.proposedId).toBeUndefined();
      expect(rec.holdReason).toBeUndefined();
      expect(rec.collisionTypes).toBeUndefined();
      expect(rec.expertApproval).toBeUndefined();

      expect(rec.role).toBe(spec.role);
      expect(rec.autonomy).toBe(spec.autonomy);
      expect(rec.attachment).toBe(spec.attachment);
      expect(rec.wordClass).toBe(spec.wordClass);
      expect(rec.dialectScope).toBe(spec.dialectScope);

      expect(rec.legacy?.id).toBe(spec.legacyId);
      expect(rec.sources && rec.sources.length > 0).toBe(true);

      expect(rec.sources?.some((s) => s.verification === 'verified_page')).toBe(true);

      for (const ref of rec.sources ?? []) {
        if (ref.sourceId === 'AMALTUS_MORF') {
          expect(ref.verification).toBe('verified_entry');
        } else {
          expect(ref.verification).toBe('verified_page');
        }
        const sourceEntry = sourceMap.get(ref.sourceId);
        expect(sourceEntry, `Missing sourceId ${ref.sourceId} in morpheme_sources.json`).toBeDefined();
        expect(
          sourceEntry?.pageEvidence.some(
            (pe) => pe.recordId === spec.id && pe.locator === ref.locator,
          ),
          `Missing pageEvidence (${spec.id}, ${ref.locator}) in ${ref.sourceId}`,
        ).toBe(true);
      }
    }
  });

  it('verifies full bi-directional integrity of morpheme_sources.json pageEvidence against morphemes_v2.json', () => {
    const v2ByKey = new Map<string, MorphemeV2Record>();
    for (const rec of v2) {
      if (rec.id) v2ByKey.set(rec.id, rec);
      if (rec.legacyId) v2ByKey.set(rec.legacyId, rec);
    }

    for (const source of sourceRegistry.sources) {
      for (const pe of source.pageEvidence) {
        const rec = v2ByKey.get(pe.recordId);
        expect(rec, `${source.sourceId} references unknown record ${pe.recordId}`).toBeDefined();
        const matchesRecordRef = rec?.sources?.some(
          (ref) => ref.sourceId === source.sourceId && ref.locator === pe.locator,
        );
        const matchesAllomorphRef = rec?.allomorphs?.some((allo) =>
          allo.sources?.some(
            (ref) => ref.sourceId === source.sourceId && ref.locator === pe.locator,
          ),
        );
        expect(
          Boolean(matchesRecordRef || matchesAllomorphRef),
          `${pe.recordId} missing ref (${source.sourceId}, ${pe.locator})`,
        ).toBe(true);
      }
    }
  });

  it('reflects promoted M-SHU/M-GHEY/etc., 13 remaining PROPOSED, and 0 HOLD', () => {
    const confirmedIds = v2
      .filter((r) => r.idStatus === 'CONFIRMED')
      .map((r) => r.id);
    expect(confirmedIds).toEqual(
      expect.arrayContaining(['M-GHEY', 'M-RIZE', 'M-VEKH', 'M-XXE', 'M-ZEGUY', 'M-SHU']),
    );
    const mShu = v2.find((r) => r.idStatus === 'CONFIRMED' && r.id === 'M-SHU');
    expect(mShu?.legacyIds).toEqual(['R-SHU']);

    const proposedLegacyIds = v2
      .filter((r) => r.idStatus === 'PROPOSED')
      .map((r) => r.legacyId)
      .sort();
    expect(proposedLegacyIds).toHaveLength(13);
    expect(proposedLegacyIds).toEqual(
      expect.arrayContaining(['M-AM-DE-V-SFX', 'M-AM-NE-RT-3', 'M-AM-PSY-RT-6']),
    );

    const holdLegacyIds = v2
      .filter((r) => r.idStatus === 'HOLD')
      .map((r) => r.legacyId);
    expect(holdLegacyIds).toHaveLength(0);
  });

  it('keeps V1 frozen at 373, preserves colliding root IDs in roots.json, and enforces M3 NO-GO runtime isolation', () => {
    expect(v1).toHaveLength(373);

    const rootIds = new Set(roots.map((r) => r.id));
    for (const id of ['R-KHET', 'R-SER', 'R-AUE', 'R-SHU']) {
      expect(rootIds.has(id), `Expected roots.json to keep ${id}`).toBe(true);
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
});
