import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { computeDataHealthV2 } from '../../../scripts/report-governance.mjs';
import {
  isValidDataHealthV2Report,
  isValidDataHealthV3Report,
  type DataHealthV2Report,
} from '@/infra/governance/govReports';

/**
 * WP 057 (AG-DICT-MASTER-COMPLETION-050-060)
 * Data Health V3 geriye dönük uyumlu yönetişim katmanı regresyon testleri.
 * Kural: Değişebilir üretim kayıt sayıları sabit kodlanmaz.
 */

const DATA_HEALTH_PATH = path.join(process.cwd(), 'public', 'admin-reports', 'data-health.json');

const syntheticRoots = [{ id: 'R-1', form: 'а' }];
const syntheticWfs = [{ id: 'WF-1', conceptIds: ['WATER'] }];
const syntheticConcepts = [{ id: 'WATER', status: 'active' }, { id: 'TREE', status: 'active' }];
const syntheticMorphemesV2 = [
  { idStatus: 'CONFIRMED', id: 'M-ADY-1', form: 'гъэ-', dialectScope: 'both' },
  { idStatus: 'PROPOSED', id: null, legacyId: 'R-PROP', proposedId: 'M-PROP' },
  { idStatus: 'HOLD', id: null, legacyId: 'R-GE', proposedId: null },
];
const syntheticLexemes = [
  {
    id: 'L-1',
    form: 'псы',
    dialect: 'ADY',
    rootId: 'R-1',
    wordFamilyId: 'WF-1',
    conceptId: 'WATER',
    translations: { tr: 'su', en: 'water', ru: 'вода', ar: 'ماء' },
    examples: [{ sentence: 'псыр чъыӀэ', source: 'AIG' }, 'псы ишъу'],
    examplesSource: 'AIG',
    sources: ['D00_AIG'],
    derivation: { rootIds: ['R-1'], morphemeIds: ['M-ADY-1'], source: 'SYNTH-057' },
    relatedConcepts: [{ conceptId: 'TREE', type: 'same_concept_group' }],
  },
  {
    id: 'L-2',
    form: 'хьэ',
    dialect: 'KBD',
    conceptId: 'TREE',
    translations: { tr: 'test', en: '', ru: '', ar: '' },
    examples: [],
    derivation: { rootIds: ['R-1'] },
  },
];

function readLive(): DataHealthV2Report {
  const raw = fs.readFileSync(DATA_HEALTH_PATH, 'utf-8').replace(/^\uFEFF/, '');
  return JSON.parse(raw) as DataHealthV2Report;
}

describe('WP 057 — Data Health V3 yönetişim regresyon testleri', () => {
  it('1) Canlı data-health.json hem V2 hem V3 doğrulayıcılarından geçer', () => {
    const live = readLive();
    expect(isValidDataHealthV2Report(live)).toBe(true);
    expect(isValidDataHealthV3Report(live)).toBe(true);
    expect(live.v3Governance?.version).toBe('v3');
  });

  it('2) Kaynak izlenebilirliği göstergeleri tutarlıdır; verilmeyen taxonomyV2Edges null kalır', () => {
    const syn = computeDataHealthV2(
      syntheticLexemes,
      syntheticRoots,
      syntheticWfs,
      syntheticConcepts,
      syntheticMorphemesV2,
      { v1MorphemeCount: 2 },
    );
    expect(syn.v3Governance.sourceTraceability.lexemesWithSources).toBe(1);
    expect(syn.v3Governance.sourceTraceability.lexemesWithDerivationSource).toBe(1);
    expect(syn.v3Governance.sourceTraceability.lexemesWithExamplesSource).toBe(1);
    expect(syn.v3Governance.sourceTraceability.totalExamples).toBe(2);
    expect(syn.v3Governance.sourceTraceability.examplesWithSource).toBe(1);
    expect(syn.v3Governance.sourceTraceability.relatedConceptsLiveEdges).toBe(1);
    expect(syn.v3Governance.sourceTraceability.taxonomyV2Edges).toBeNull();
    expect(syn.v3Governance.reviewHoldSummary.placeholderDerivationRootsWithEmptyRootId).toBe(1);

    const live = readLive();
    if (!isValidDataHealthV3Report(live)) throw new Error('invalid v3 live');
    expect(live.v3Governance.sourceTraceability.examplesWithSource).toBeLessThanOrEqual(
      live.v3Governance.sourceTraceability.totalExamples,
    );
    expect(live.v3Governance.sourceTraceability.taxonomyV2Edges).toBeGreaterThan(0);
  });

  it('3) Üç bağımsız kanıt düzeyi birbirinden ayrı raporlanır', () => {
    const live = readLive();
    if (!isValidDataHealthV3Report(live)) throw new Error('invalid v3 live');
    const el = live.v3Governance.evidenceLevels;
    expect(el.sourceAttestation.count).toBe(live.evidence.lexemeSourceAttestation.attested);
    expect(el.morphologicalEvidence.morphemeLinkedLexemes).toBe(live.evidence.canonicalMorphemeLinkedLexemes);
    expect(el.morphologicalEvidence.derivationRootLinkedLexemes).toBeGreaterThan(
      el.morphologicalEvidence.morphemeLinkedLexemes,
    );
    expect(el.multilingualFill.disclaimer).toContain('veri doğruluğu değildir');
  });

  it('4) REVIEW/HOLD ve eksik alan özeti ALL dilimiyle birebir örtüşür', () => {
    const live = readLive();
    if (!isValidDataHealthV3Report(live)) throw new Error('invalid v3 live');
    const rh = live.v3Governance.reviewHoldSummary;
    expect(rh.emptyRootLinks).toBe(live.structuralIntegrity.emptyRootLinksNotAnError);
    expect(rh.emptyWordFamilyLinks).toBe(live.structuralIntegrity.emptyWordFamilyLinksNotAnError);
    expect(rh.emptyExamples).toBe(live.byDialect.ALL.fill.examples.totalMissing);
    expect(rh.emptyTranslations.en).toBe(live.byDialect.ALL.fill.en.totalMissing);
    expect(rh.emptyTranslations.ru).toBe(live.byDialect.ALL.fill.ru.totalMissing);
    expect(rh.emptyTranslations.ar).toBe(live.byDialect.ALL.fill.ar.totalMissing);
    expect(rh.m3V2Proposed).toBe(live.evidence.m3Inventory.v2Proposed);
    expect(rh.m3V2Hold).toBe(live.evidence.m3Inventory.v2Hold);
  });

  it('5) M3 tüketici güvenlik değişmezleri (NO-GO, 0 kırık morfem, kalkanlar aktif)', () => {
    const live = readLive();
    if (!isValidDataHealthV3Report(live)) throw new Error('invalid v3 live');
    const m3s = live.v3Governance.m3SafetyStatus;
    expect(m3s.liveIntegrationStatus).toBe('NO-GO');
    expect(m3s.brokenDerivationMorphemeRefs).toBe(0);
    expect(m3s.inflectionHandlerAuditGuarded).toBe(true);
    expect(m3s.v2BuilderWriteProtected).toBe(true);
    if (m3s.v1FrozenCount !== null) {
      expect(m3s.v1V2DeltaCount).toBe(m3s.v2Total - m3s.v1FrozenCount);
    }
  });

  it('6) Eksik veya bozuk v3Governance isValidDataHealthV3Report tarafından reddedilir', () => {
    const live = readLive();
    const { v3Governance: _omit, ...onlyV2 } = live;
    expect(isValidDataHealthV2Report(onlyV2)).toBe(true);
    expect(isValidDataHealthV3Report(onlyV2)).toBe(false);
    expect(
      isValidDataHealthV3Report({
        ...live,
        v3Governance: {
          ...live.v3Governance,
          m3SafetyStatus: { ...live.v3Governance?.m3SafetyStatus, liveIntegrationStatus: 'GO' },
        },
      }),
    ).toBe(false);
  });
});
