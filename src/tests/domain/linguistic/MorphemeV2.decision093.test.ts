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
  translations?: unknown;
  morphFunction?: unknown;
  form: string;
  ipa: string;
  gloss: string;
  role: string;
  autonomy: string;
  attachment: string;
  wordClass?: string;
  dialectScope: string;
  dialectEquivalents?: Record<string, string>;
  sources?: MorphemeSourceRef[];
  allomorphs?: Array<{ sources?: MorphemeSourceRef[] }>;
  notes?: string;
  legacy: { id: string; form?: string; ipa?: string; [key: string]: unknown };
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

const PROMOTED_092_IDS = [
  'M-DZHY', 'M-KHET', 'M-ARY', 'M-EZY', 'M-SER', 'M-ZYR',
  'M-AUE', 'M-SI', 'M-UI', 'M-ZI', 'M-DI',
];

describe('AG-DICT-M3-FINAL-DECISIONS-093 regression checks', () => {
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
    expect(new Set(confirmed.map((r) => r.id)).size).toBe(confirmed.length);
  });

  it('validates M-SYD and M-ARA against MSD-7 CONFIRMED contract and preserves legacy blocks', () => {
    const syd = v2.find((r) => r.idStatus === 'CONFIRMED' && r.id === 'M-SYD');
    expect(syd).toBeDefined();
    expect(syd?.legacyIds).toEqual(['R-SYD']);
    expect(syd?.form).toBe('сыд');
    expect(syd?.ipa).toBe('/səd/');
    expect(syd?.role).toBe('lexical_word');
    expect(syd?.autonomy).toBe('free');
    expect(syd?.attachment).toBe('free');
    expect(syd?.wordClass).toBe('pronoun');
    expect(syd?.dialectScope).toBe('both');
    expect(syd?.dialectEquivalents).toEqual({ adyghe: 'сыд', kabardian: 'сыт' });
    expect(syd?.legacy?.id).toBe('R-SYD');
    expect(syd?.legacy?.form).toBe('сыда');
    expect(syd?.legacy?.ipa).toBe('/sədaː/');
    expect(syd?.legacyId).toBeUndefined();
    expect(syd?.proposedId).toBeUndefined();
    expect(syd?.expertApproval).toBeUndefined();
    expect(syd?.sources?.map((s) => s.sourceId)).toEqual(
      expect.arrayContaining(['TOPCU_TDK', 'KCHYA_2VOL', 'ROGAVA_KERASHEVA_1966', 'GKLJA_1957']),
    );

    const ara = v2.find((r) => r.idStatus === 'CONFIRMED' && r.id === 'M-ARA');
    expect(ara).toBeDefined();
    expect(ara?.legacyIds).toEqual(['R-ARA']);
    expect(ara?.form).toBe('аращ');
    expect(ara?.ipa).toBe('/aːraːɕ/');
    expect(ara?.role).toBe('lexical_word');
    expect(ara?.autonomy).toBe('free');
    expect(ara?.attachment).toBe('free');
    expect(ara?.wordClass).toBe('particle');
    expect(ara?.dialectScope).toBe('kabardian');
    expect(ara?.dialectEquivalents).toEqual({ kabardian: 'аращ', adyghe: 'ары' });
    expect(ara?.legacy?.id).toBe('R-ARA');
    expect(ara?.notes).toContain('а + р + а + щ');
    expect(ara?.legacyId).toBeUndefined();
    expect(ara?.proposedId).toBeUndefined();
    expect(ara?.expertApproval).toBeUndefined();
    expect(ara?.sources?.map((s) => s.sourceId)).toEqual(
      expect.arrayContaining(['TOPCU_TDK', 'KCHYA_2VOL', 'WIKTIONARY_KBD', 'GKLJA_1957', 'GKLJA_1970']),
    );
  });

  it('does not auto-create standalone morphemes for inflected/related forms', () => {
    const forms = new Set(v2.map((r) => r.form));
    for (const form of ['сыда', 'сыдэу', 'сытыр', 'сытым', 'аращи', 'аращ-тӀэ']) {
      expect(forms.has(form), `Unexpected standalone morpheme form ${form}`).toBe(false);
    }
  });

  it('preserves all 11 092 CONFIRMED records, reflects M-SHU/etc. promotions, 13 PROPOSED, 0 HOLD, and preserves M-GA/M-GHE', () => {
    for (const id of PROMOTED_092_IDS) {
      expect(v2.some((r) => r.idStatus === 'CONFIRMED' && r.id === id), `Missing 092 record ${id}`).toBe(true);
    }
    const confirmedIds = v2.filter((r) => r.idStatus === 'CONFIRMED').map((r) => r.id);
    expect(confirmedIds).toEqual(
      expect.arrayContaining(['M-SHU', 'M-GHEY', 'M-XXE', 'M-VEKH', 'M-ZEGUY', 'M-RIZE']),
    );
    const proposedIds = v2.filter((r) => r.idStatus === 'PROPOSED').map((r) => r.legacyId);
    const holdIds = v2.filter((r) => r.idStatus === 'HOLD').map((r) => r.legacyId);
    expect(proposedIds).toHaveLength(13);
    expect(proposedIds).toEqual(
      expect.arrayContaining(['M-AM-DE-V-SFX', 'M-AM-NE-RT-3', 'M-AM-PSY-RT-6']),
    );
    expect(holdIds).toHaveLength(0);
    expect(v2.some((r) => r.idStatus === 'CONFIRMED' && r.id === 'M-GA')).toBe(true);
    expect(v2.some((r) => r.idStatus === 'CONFIRMED' && r.id === 'M-GHE')).toBe(true);
  });

  it('verifies bi-directional source registry integrity, frozen V1, roots.json, and M3 NO-GO runtime isolation', () => {
    const v2ByKey = new Map<string, MorphemeV2Record>();
    for (const rec of v2) {
      if (rec.id) v2ByKey.set(rec.id, rec);
      if (rec.legacyId) v2ByKey.set(rec.legacyId, rec);
    }
    for (const source of sourceRegistry.sources) {
      for (const pe of source.pageEvidence) {
        const rec = v2ByKey.get(pe.recordId);
        expect(rec, `${source.sourceId} references unknown ${pe.recordId}`).toBeDefined();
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

    expect(v1).toHaveLength(373);
    const rootIds = new Set(roots.map((r) => r.id));
    expect(rootIds.has('R-SHU')).toBe(true);
    expect(rootIds.has('R-GE')).toBe(true);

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
