/**
 * AG-DICT-ADY-MORPH-EVIDENCE-031
 * Permanent regression tests for the 3 multi-source-verified ADY morphemes
 * and 6 multi-source-verified ADY dialectScope/dialectEquivalents enrichments
 * applied to public/data/linguistic/morphemes_v2.json.
 *
 * Non-negotiable checks:
 * - V1 morphemes.json stays frozen (373 records)
 * - M3 live integration stays NO-GO (runtime parsers do not import V2/contract)
 * - Zero fragile total-count equality on V2 (asserts >= 387 only)
 */
import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  createMorphemeReferenceRegistry,
  resolveMorphemeReference,
  validateDerivationMorphemeIds,
} from '@/domain/linguistic/MorphemeReferenceContract';
import type { MorphemeV2Record } from '@/domain/linguistic/MorphemeV2';

const ROOT = process.cwd();
const V1_PATH = path.join(ROOT, 'public/data/linguistic/morphemes.json');
const V2_PATH = path.join(ROOT, 'public/data/linguistic/morphemes_v2.json');

const v1 = JSON.parse(fs.readFileSync(V1_PATH, 'utf8')) as Array<{ id: string; form: string }>;
const v2 = JSON.parse(fs.readFileSync(V2_PATH, 'utf8')) as MorphemeV2Record[];
const registry = createMorphemeReferenceRegistry(v2, v1);

const NEW_ADY_IDS = ['M-SHWO-2PL-ADY', 'M-MA-3SG-ADY', 'M-FE-BEN-ADY'] as const;
const ENRICHED_BOTH_IDS = ['M-DE2', 'M-GUE', 'M-I', 'M-MY-NEG', 'M-SHXUE', 'M-ZHYEY'] as const;

describe('AG-DICT-ADY-MORPH-EVIDENCE-031 — M3 V2 ADY morpheme regressions', () => {
  it('registers the 3 new multi-source-verified ADY morphemes as CONFIRMED V2_ONLY', () => {
    expect(v2.length).toBeGreaterThanOrEqual(387);
    for (const id of NEW_ADY_IDS) {
      const res = resolveMorphemeReference(registry, id);
      expect(res.status).toBe('RESOLVED');
      if (res.status !== 'RESOLVED') continue;
      expect(res.presence).toBe('V2_ONLY');
      expect(res.record.dialectScope).toBe('adyghe');
      expect(res.record.role).toBe('inflectional');
      expect(res.record.autonomy).toBe('bound');
      expect(res.record.attachment).toBe('prefix');
      expect(res.record.sources?.length ?? 0).toBeGreaterThanOrEqual(2);
      const srcIds = new Set((res.record.sources ?? []).map((s) => s.sourceId));
      expect(srcIds.has('AIG_2006')).toBe(true);
      expect(srcIds.has('THREEVOL_ADY')).toBe(true);
    }
  });

  it('enforces ADY/KBD dialect isolation for the 3 new ADY-scoped morphemes', () => {
    const adyResult = validateDerivationMorphemeIds(registry, NEW_ADY_IDS, {
      dialect: 'ADY',
      requireEvidence: true,
      evidenceSources: ['AIG_2006', 'THREEVOL_ADY'],
    });
    expect(adyResult.valid).toBe(true);
    expect(adyResult.errors).toHaveLength(0);
    expect(adyResult.v2OnlyIds).toEqual([...NEW_ADY_IDS]);

    const kbdResult = validateDerivationMorphemeIds(registry, NEW_ADY_IDS, {
      dialect: 'KBD',
      requireEvidence: true,
      evidenceSources: ['AIG_2006', 'THREEVOL_ADY'],
    });
    expect(kbdResult.valid).toBe(false);
    expect(kbdResult.errors.filter((e) => e.code === 'DIALECT_MISMATCH')).toHaveLength(3);
  });

  it('enriches the 6 multi-source-verified records to both with adyghe equivalents and preserves KUMAKHOV_1989', () => {
    for (const id of ENRICHED_BOTH_IDS) {
      const res = resolveMorphemeReference(registry, id);
      expect(res.status).toBe('RESOLVED');
      if (res.status !== 'RESOLVED') continue;
      expect(res.record.dialectScope).toBe('both');
      expect(res.record.dialectEquivalents?.adyghe).toBeTruthy();

      for (const dialect of ['ADY', 'KBD'] as const) {
        const check = validateDerivationMorphemeIds(registry, [id], {
          dialect,
          requireEvidence: true,
          evidenceSources: ['AIG_2006', 'THREEVOL_ADY'],
        });
        expect(check.valid).toBe(true);
      }
    }

    for (const kumId of ['M-SHXUE', 'M-ZHYEY'] as const) {
      const res = resolveMorphemeReference(registry, kumId);
      expect(res.status).toBe('RESOLVED');
      if (res.status !== 'RESOLVED') continue;
      const kumCite = (res.record.sources ?? []).find(
        (s) => s.sourceId === 'KUMAKHOV_1989' && s.locator === 's. 73',
      );
      expect(kumCite).toBeDefined();
      expect(kumCite?.verification).toBe('verified_page');
    }
  });

  it('preserves homonym separation (M-FE-BEN-ADY vs M-FE; M-MA-3SG-ADY vs M-ME)', () => {
    const feBen = resolveMorphemeReference(registry, 'M-FE-BEN-ADY');
    const feSfx = resolveMorphemeReference(registry, 'M-FE');
    expect(feBen.status === 'RESOLVED' && feBen.record.attachment).toBe('prefix');
    expect(feSfx.status === 'RESOLVED' && feSfx.record.attachment).toBe('suffix');

    const ma3sg = resolveMorphemeReference(registry, 'M-MA-3SG-ADY');
    const meNeg = resolveMorphemeReference(registry, 'M-ME');
    expect(ma3sg.status === 'RESOLVED' && ma3sg.record.form).toBe('ма-');
    expect(meNeg.status === 'RESOLVED' && meNeg.record.form).toBe('мэ-');
    expect(ma3sg.status === 'RESOLVED' && meNeg.status === 'RESOLVED' && ma3sg.record.id !== meNeg.record.id).toBe(true);
  });

  it('keeps V1 frozen (373), zero duplicate CONFIRMED IDs, 0 HOLD / 13 PROPOSED, and M3 runtime isolation (NO-GO)', () => {
    expect(v1).toHaveLength(373);
    const confirmedIds = v2.filter((r) => r.idStatus === 'CONFIRMED').map((r) => r.id);
    expect(new Set(confirmedIds).size).toBe(confirmedIds.length);
    const holdIds = v2.filter((r) => r.idStatus === 'HOLD').map((r) => r.legacyId);
    expect(holdIds).toHaveLength(0);
    expect(v2.filter((r) => r.idStatus === 'PROPOSED')).toHaveLength(13);

    for (const rel of [
      'src/domain/morphology/VerbPrefixDecompiler.ts',
      'src/domain/morphology/MorphologyAnalyzer.ts',
    ]) {
      const src = fs.readFileSync(path.join(ROOT, rel), 'utf8');
      expect(src).not.toContain('morphemes_v2.json');
      expect(src).not.toContain('MorphemeReferenceContract');
    }
  });
});
