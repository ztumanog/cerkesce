import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  createMorphemeReferenceRegistry,
  resolveMorphemeReference,
  validateDerivationMorphemeIds,
} from '@/domain/linguistic/MorphemeReferenceContract';
import { isProposedMorphemeV2, type MorphemeV2Record } from '@/domain/linguistic/MorphemeV2';

const ROOT = process.cwd();
const V1_PATH = path.join(ROOT, 'public/data/linguistic/morphemes.json');
const V2_PATH = path.join(ROOT, 'public/data/linguistic/morphemes_v2.json');
const SOURCES_PATH = path.join(ROOT, 'public/data/linguistic/morpheme_sources.json');
const LEXEMES_PATH = path.join(ROOT, 'public/data/linguistic/lexemes.json');

interface SourceRegistry {
  sources: Array<{
    sourceId: string;
    pageEvidence: Array<{ recordId: string; locator: string }>;
  }>;
}

interface LexemeLike {
  id: string;
  derivation?: { morphemeIds?: string[] } | string;
}

const TARGET_IDS = ['M-GHEY', 'M-XXE', 'M-VEKH', 'M-ZEGUY', 'M-RIZE'] as const;

describe('AG-DICT-AMALTUS-V2-INTEGRATION-109 — 5 ProposedMorphemeV2 regression checks', () => {
  const v1 = JSON.parse(fs.readFileSync(V1_PATH, 'utf8')) as Array<{ id: string }>;
  const v2 = JSON.parse(fs.readFileSync(V2_PATH, 'utf8')) as MorphemeV2Record[];
  const sourceRegistry = JSON.parse(fs.readFileSync(SOURCES_PATH, 'utf8')) as SourceRegistry;
  const lexemesRaw = JSON.parse(fs.readFileSync(LEXEMES_PATH, 'utf8')) as
    | LexemeLike[]
    | { lexemes: LexemeLike[] };
  const lexemes = Array.isArray(lexemesRaw) ? lexemesRaw : lexemesRaw.lexemes;

  const confirmedById = new Map(
    v2.filter((r) => r.idStatus === 'CONFIRMED').map((r) => [r.id as string, r]),
  );
  const sourceMap = new Map(sourceRegistry.sources.map((s) => [s.sourceId, s]));
  const registry = createMorphemeReferenceRegistry(v2, v1);

  it('1) maintains exact totals (1273 = 1254 CONFIRMED + 18 PROPOSED + 1 HOLD), frozen V1 (373), and unique keys', () => {
    const confirmed = v2.filter((r) => r.idStatus === 'CONFIRMED');
    const proposed = v2.filter((r) => r.idStatus === 'PROPOSED');
    const hold = v2.filter((r) => r.idStatus === 'HOLD');

    expect(v1).toHaveLength(373);
    expect(v2).toHaveLength(1273);
    expect(confirmed).toHaveLength(1254);
    expect(proposed).toHaveLength(18);
    expect(hold).toHaveLength(1);
    expect(new Set(confirmed.map((r) => r.id)).size).toBe(confirmed.length);
    expect(proposed.map((r) => r.legacyId)).toEqual([
      'R-SHU',
      ...TARGET_IDS,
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
    expect(hold.map((r) => r.legacyId)).toEqual(['R-GE']);
  });

  it('2) enforces strict ProposedMorphemeV2 MSD-1.1 contract on all 5 records without promoting to CONFIRMED', () => {
    for (const pid of TARGET_IDS) {
      const rec = v2.find((r) => isProposedMorphemeV2(r) && r.proposedId === pid);
      expect(rec, `Missing ProposedMorphemeV2 ${pid}`).toBeDefined();
      if (!rec || !isProposedMorphemeV2(rec)) continue;

      expect(rec.idStatus).toBe('PROPOSED');
      expect(rec.id).toBeNull();
      expect(rec.legacyId).toBe(pid);
      expect(rec.legacyIds).toEqual([pid]);
      expect(rec.expertApproval).toBe('PENDING');
      expect(rec.ipa).toBe('');
      expect(rec.dialectScope).toBe('kabardian');
      expect(typeof rec.legacy?.type).toBe('string');
      expect(rec.legacy.type.length).toBeGreaterThan(0);
      expect(rec.legacy.origin).toBe('AG-DICT-AMALTUS-V2-INTEGRATION-109');
      expect(rec.sources?.length ?? 0).toBeGreaterThanOrEqual(2);

      if (pid === 'M-ZEGUY') {
        expect(rec.role).toBe('compound_prefix');
        expect(rec.components).toEqual(['M-ZA', 'M-GUE']);
        for (const cid of rec.components ?? []) {
          expect(confirmedById.get(cid)?.idStatus).toBe('CONFIRMED');
        }
      }
    }
  });

  it('3) maintains bidirectional provenance between morphemes_v2.json sources[] and morpheme_sources.json pageEvidence[]', () => {
    for (const pid of TARGET_IDS) {
      const rec = v2.find((r) => isProposedMorphemeV2(r) && r.proposedId === pid);
      expect(rec).toBeDefined();
      for (const sref of rec?.sources ?? []) {
        const entry = sourceMap.get(sref.sourceId);
        expect(entry, `Missing sourceId ${sref.sourceId}`).toBeDefined();
        expect(
          entry?.pageEvidence.some((pe) => pe.recordId === pid && pe.locator === sref.locator),
          `Missing pageEvidence (${pid}, ${sref.locator}) in ${sref.sourceId}`,
        ).toBe(true);
      }
    }
  });

  it('4) excludes M-GHYM and has zero live lexeme references to any of the 5 PROPOSED IDs', () => {
    expect(
      v2.some(
        (r) =>
          r.id === 'M-GHYM' ||
          r.legacyId === 'M-GHYM' ||
          (isProposedMorphemeV2(r) && r.proposedId === 'M-GHYM'),
      ),
    ).toBe(false);

    const targetSet = new Set<string>(TARGET_IDS);
    const badLexemes: string[] = [];
    for (const lx of lexemes) {
      const deriv = lx.derivation;
      if (deriv && typeof deriv === 'object' && Array.isArray(deriv.morphemeIds)) {
        if (deriv.morphemeIds.some((mid) => targetSet.has(mid))) {
          badLexemes.push(lx.id);
        }
      }
    }
    expect(badLexemes).toEqual([]);
  });

  it('5) blocks all 5 PROPOSED IDs from live derivation (PROPOSED_MORPHEME_FORBIDDEN) and preserves M3 NO-GO isolation', () => {
    for (const pid of TARGET_IDS) {
      expect(resolveMorphemeReference(registry, pid).status).toBe('REJECTED_PROPOSED');
    }
    const validation = validateDerivationMorphemeIds(registry, TARGET_IDS, {
      dialect: 'KBD',
      requireEvidence: true,
      evidenceSources: ['AMALTUS_MORF'],
    });
    expect(validation.valid).toBe(false);
    expect(validation.errors.map((e) => e.code)).toEqual(
      TARGET_IDS.map(() => 'PROPOSED_MORPHEME_FORBIDDEN'),
    );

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
