import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  computeDataHealthV2,
  computeHealth,
} from '../../../scripts/report-governance.mjs';
import {
  isDataHealthStale,
  isValidDataHealthV2Report,
  type DataHealthV2Report,
} from '@/infra/governance/govReports';

/**
 * AG-DICT-DATA-HEALTH-032 — Regresyon testleri (10 zorunlu senaryo).
 * Kural: 48.729 gibi değişebilir üretim sayıları sabit kodlanmaz.
 */

const REPORTS_DIR = path.join(process.cwd(), 'public', 'admin-reports');

const syntheticRoots = [
  { id: 'R-1', form: 'а' },
  { id: 'R-2', form: 'б' },
];
const syntheticWfs = [
  { id: 'WF-1', conceptIds: ['WATER'] },
  { id: 'WF-2', conceptIds: ['TREE'] },
];
const syntheticConcepts = [
  { id: 'WATER', status: 'active' },
  { id: 'TREE', status: 'active' },
];
const syntheticMorphemesV2 = [
  { idStatus: 'CONFIRMED', id: 'M-ADY-1', form: 'шъо-', dialectScope: 'adyghe', dialectEquivalents: { adyghe: 'шъо-' } },
  { idStatus: 'CONFIRMED', id: 'M-KBD-1', form: 'фы-', dialectScope: 'kabardian' },
  { idStatus: 'CONFIRMED', id: 'M-BOTH-1', form: 'мы-', dialectScope: 'both', dialectEquivalents: { adyghe: 'мы-' } },
  { idStatus: 'PROPOSED', id: null, legacyId: 'R-PROP', proposedId: 'M-PROP' },
  { idStatus: 'HOLD', id: null, legacyId: 'R-GE', proposedId: null },
];

const syntheticLexemes = [
  {
    id: 'L-ADY-1',
    form: 'псы',
    dialect: 'ADY',
    rootId: 'R-1',
    rootIds: ['R-1'],
    wordFamilyId: 'WF-1',
    conceptId: 'WATER',
    ipa: 'psə',
    translations: { tr: 'su', en: 'water', ru: 'вода', ar: 'ماء' },
    examples: [{ text: 'псыр чъыӀэ' }],
    sources: ['D00_AIG'],
    derivation: { rootIds: ['R-1'], morphemeIds: ['M-ADY-1'] },
  },
  {
    // ADY: root/WF absent (not an error!), EN empty string, AR absent, examples empty array
    id: 'L-ADY-2',
    form: 'хьэ',
    dialect: 'ADY',
    conceptId: 'TREE',
    ipa: 'ħa',
    translations: { tr: 'test', en: '', ru: 'тест' },
    examples: [],
  },
  {
    // KBD: fully filled, no source field
    id: 'L-KBD-1',
    form: 'жыг',
    dialect: 'KBD',
    rootId: 'R-2',
    rootIds: ['R-2'],
    wordFamilyId: 'WF-2',
    conceptId: 'TREE',
    ipa: 'ʒəɣ',
    translations: { tr: 'ağaç', en: 'tree', ru: 'дерево', ar: 'شجرة' },
    examples: [{ text: 'жыгыр инщ' }],
  },
  {
    // COMMON: empty string rootId & wordFamilyId (distinct from absent!)
    id: 'L-COM-1',
    form: 'мафэ',
    dialect: 'COMMON',
    rootId: '',
    wordFamilyId: '',
    conceptId: 'WATER',
    ipa: 'maːfa',
    translations: { tr: 'gün', en: 'day', ru: 'день', ar: 'يوم' },
    examples: [{ text: 'мафэ фэбэ' }],
  },
];

function readJson<T>(name: string): T {
  const raw = fs.readFileSync(path.join(REPORTS_DIR, name), 'utf-8').replace(/^\uFEFF/, '');
  return JSON.parse(raw) as T;
}

describe('AG-DICT-DATA-HEALTH-032 — Regresyon testleri', () => {
  it('1) ALL toplamı = ADY + ADG + KBD + COMMON (sentetik + canlı data-health.json)', () => {
    const syn = computeDataHealthV2(syntheticLexemes, syntheticRoots, syntheticWfs, syntheticConcepts, syntheticMorphemesV2);
    expect(syn.byDialect.ALL.lexemes).toBe(
      syn.byDialect.ADY.lexemes +
        syn.byDialect.ADG.lexemes +
        syn.byDialect.KBD.lexemes +
        syn.byDialect.COMMON.lexemes,
    );
    expect(syn.otherOrInvalidDialectCount).toBe(0);

    const live = readJson<DataHealthV2Report>('data-health.json');
    expect(isValidDataHealthV2Report(live)).toBe(true);
    expect(live.byDialect.ALL.lexemes).toBe(
      live.byDialect.ADY.lexemes +
        live.byDialect.ADG.lexemes +
        live.byDialect.KBD.lexemes +
        live.byDialect.COMMON.lexemes +
        live.otherOrInvalidDialectCount,
    );
  });

  it('2) Tüm doluluk yüzdeleri [0, 100] aralığındadır', () => {
    const live = readJson<DataHealthV2Report>('data-health.json');
    for (const dk of ['ALL', 'ADY', 'ADG', 'KBD', 'COMMON'] as const) {
      for (const metric of Object.values(live.byDialect[dk].fill)) {
        expect(metric.fillPct).toBeGreaterThanOrEqual(0);
        expect(metric.fillPct).toBeLessThanOrEqual(100);
        expect(metric.filled + metric.totalMissing).toBe(live.byDialect[dk].lexemes);
        expect(metric.absent + metric.empty).toBe(metric.totalMissing);
      }
    }
  });

  it('3) Boş Root/WF bağlantısı yapısal hata sayılmaz; kırık referans sayılır', () => {
    const clean = computeDataHealthV2(syntheticLexemes, syntheticRoots, syntheticWfs, syntheticConcepts, syntheticMorphemesV2);
    expect(clean.structuralIntegrity.totalStructuralErrors).toBe(0);
    expect(clean.structuralIntegrity.emptyRootLinksNotAnError).toBe(2); // L-ADY-2 (absent) + L-COM-1 (empty)
    expect(clean.structuralIntegrity.emptyWordFamilyLinksNotAnError).toBe(2);

    const broken = computeDataHealthV2(
      [
        ...syntheticLexemes,
        {
          id: 'L-BROKEN',
          form: 'x',
          dialect: 'ADY',
          rootId: 'R-MISSING',
          wordFamilyId: 'WF-MISSING',
          conceptId: 'NO_CONCEPT',
          derivation: { rootIds: ['R-NOPE'], morphemeIds: ['M-KBD-1'] }, // KBD-only on ADY!
        },
      ],
      syntheticRoots,
      syntheticWfs,
      syntheticConcepts,
      syntheticMorphemesV2,
    );
    expect(broken.structuralIntegrity.brokenRootRefs).toBe(1);
    expect(broken.structuralIntegrity.brokenWordFamilyRefs).toBe(1);
    expect(broken.structuralIntegrity.brokenConceptRefs).toBe(1);
    expect(broken.structuralIntegrity.invalidDerivationLinks).toBe(2); // R-NOPE + M-KBD-1 dialect mismatch
    expect(broken.structuralIntegrity.totalStructuralErrors).toBe(5);
  });

  it('4) Mükerrer Lexeme ID ve mükerrer Morpheme ID doğru tespit edilir', () => {
    const dup = computeDataHealthV2(
      [...syntheticLexemes, { ...syntheticLexemes[0] }],
      syntheticRoots,
      syntheticWfs,
      syntheticConcepts,
      [...syntheticMorphemesV2, { idStatus: 'CONFIRMED', id: 'M-ADY-1', form: 'шъо-', dialectScope: 'adyghe' }],
    );
    expect(dup.structuralIntegrity.duplicateLexemeIds).toBe(1);
    expect(dup.structuralIntegrity.duplicateMorphemeIds).toBe(1);
  });

  it('5) Eksik veya bozuk data-health.json geçersiz sayılır ve sahte 0 üretmez', () => {
    expect(isValidDataHealthV2Report(null)).toBe(false);
    expect(isValidDataHealthV2Report({})).toBe(false);
    expect(isValidDataHealthV2Report({ schemaVersion: 'wrong' })).toBe(false);
    const live = readJson<DataHealthV2Report>('data-health.json');
    expect(live.evidence.globalSourceConflictLedger).toBeNull();
    expect(
      isValidDataHealthV2Report({
        ...live,
        byDialect: {
          ...live.byDialect,
          ALL: {
            ...live.byDialect.ALL,
            fill: { ...live.byDialect.ALL.fill, root: { ...live.byDialect.ALL.fill.root, fillPct: 120 } },
          },
        },
      }),
    ).toBe(false);
  });

  it('6) isDataHealthStale bayat ve güncel raporları doğru ayırır', () => {
    const t0 = Date.parse('2026-12-26T12:00:00.000Z');
    expect(isDataHealthStale({ generatedAt: '2026-12-26T12:00:00.000Z' }, [t0 + 5000])).toBe(true);
    expect(isDataHealthStale({ generatedAt: '2026-12-26T12:00:00.000Z' }, [t0 - 5000])).toBe(false);
    expect(isDataHealthStale({ generatedAt: '2026-12-26T12:00:00.000Z' }, [t0 + 500])).toBe(false);
  });

  it('7) PROPOSED / REVIEW / HOLD sayıları doğru hesaplanır; eksik 031 verisi null kalır', () => {
    const no031 = computeDataHealthV2(syntheticLexemes, syntheticRoots, syntheticWfs, syntheticConcepts, syntheticMorphemesV2);
    expect(no031.evidence.m3Inventory.v2Confirmed).toBe(3);
    expect(no031.evidence.m3Inventory.v2Proposed).toBe(1);
    expect(no031.evidence.m3Inventory.v2Hold).toBe(1);
    expect(no031.evidence.adyEvidence031.available).toBe(false);
    expect(no031.evidence.adyEvidence031.reviewCount).toBeNull();
    expect(no031.evidence.adyEvidence031.proposedCount).toBeNull();
    expect(no031.evidence.adyEvidence031.uniqueOpenDecisionKeys).toBeNull();
  });

  it('8) Kaynak tanıklığı morfolojik kanıttan ayrı tutulur ve M3 canlı entegrasyonu NO-GO kalır', () => {
    const syn = computeDataHealthV2(syntheticLexemes, syntheticRoots, syntheticWfs, syntheticConcepts, syntheticMorphemesV2);
    expect(syn.evidence.lexemeSourceAttestation.attested).toBe(1); // L-ADY-1 has sources
    expect(syn.evidence.canonicalMorphemeLinkedLexemes).toBe(1); // L-ADY-1 has derivation.morphemeIds
    expect(syn.evidence.m3Inventory.liveIntegrationStatus).toBe('NO-GO');
    expect(syn.evidence.lexemeSourceAttestation.disclaimer).toContain('morfolojik doğrulama anlamına gelmez');

    const live = readJson<DataHealthV2Report>('data-health.json');
    expect(live.evidence.m3Inventory.liveIntegrationStatus).toBe('NO-GO');
    expect(live.evidence.lexemeSourceAttestation.attested).toBeGreaterThan(
      live.evidence.canonicalMorphemeLinkedLexemes,
    );
  });

  it('9) Lehçe filtreleri ADY/KBD/COMMON izolasyonunu korur ve absent vs empty ayrımını yapar', () => {
    const syn = computeDataHealthV2(syntheticLexemes, syntheticRoots, syntheticWfs, syntheticConcepts, syntheticMorphemesV2);
    expect(syn.byDialect.ADY.lexemes).toBe(2);
    expect(syn.byDialect.KBD.lexemes).toBe(1);
    expect(syn.byDialect.COMMON.lexemes).toBe(1);
    // ADY: L-ADY-2 has absent rootId, absent ar, empty en, empty examples array
    expect(syn.byDialect.ADY.fill.root.absent).toBe(1);
    expect(syn.byDialect.ADY.fill.root.empty).toBe(0);
    expect(syn.byDialect.ADY.fill.ar.absent).toBe(1);
    expect(syn.byDialect.ADY.fill.en.empty).toBe(1);
    expect(syn.byDialect.ADY.fill.examples.empty).toBe(1);
    // COMMON: L-COM-1 has empty string rootId (NOT absent)
    expect(syn.byDialect.COMMON.fill.root.absent).toBe(0);
    expect(syn.byDialect.COMMON.fill.root.empty).toBe(1);
    // KBD must not affect ADY root fill (KBD is 100%, ADY is 50%)
    expect(syn.byDialect.KBD.fill.root.fillPct).toBe(100);
    expect(syn.byDialect.ADY.fill.root.fillPct).toBe(50);
  });

  it('10) Mevcut health.json göstergeleri korunur ve data-health.json ALL toplamlarıyla eşleşir', () => {
    const synLegacy = computeHealth(syntheticLexemes, syntheticRoots, syntheticWfs);
    const synV2 = computeDataHealthV2(syntheticLexemes, syntheticRoots, syntheticWfs, syntheticConcepts, syntheticMorphemesV2);
    expect(synLegacy.lexemes).toBe(synV2.lexemes);
    expect(synLegacy.fill.rootEmpty).toBe(synV2.byDialect.ALL.fill.root.totalMissing);
    expect(synLegacy.fill.wordFamilyEmpty).toBe(synV2.byDialect.ALL.fill.wordFamily.totalMissing);
    expect(synLegacy.fill.arabicEmpty).toBe(synV2.byDialect.ALL.fill.ar.totalMissing);
    expect(synLegacy.fill.withExamples).toBe(synV2.byDialect.ALL.fill.examples.filled);

    const legacy = readJson<Record<string, any>>('health.json');
    const live = readJson<DataHealthV2Report>('data-health.json');
    expect(legacy.lexemes).toBe(live.lexemes);
    expect(legacy.roots).toBe(live.roots);
    expect(legacy.wordFamilies).toBe(live.wordFamilies);
    expect(legacy.fill.rootEmpty).toBe(live.byDialect.ALL.fill.root.totalMissing);
    expect(legacy.fill.wordFamilyEmpty).toBe(live.byDialect.ALL.fill.wordFamily.totalMissing);
    expect(legacy.fill.arabicEmpty).toBe(live.byDialect.ALL.fill.ar.totalMissing);
    expect(legacy.fill.withExamples).toBe(live.byDialect.ALL.fill.examples.filled);
  });

  it('11) ADG bağımsız kanonik kategori olarak izlenir (çift sayım yok, ADY ile karışmaz)', () => {
    // ADG kayıtları yoksa: 0 kayıt, ADY kopyalanmaz, yüzdeler [0, 100]
    const live = readJson<DataHealthV2Report>('data-health.json');
    expect(live.byDialect.ADG.lexemes).toBe(0);
    expect(live.dialectModelMetadata?.adg.isAliasOfAdy).toBe(false);
    expect(live.evidence.adgEvidence?.reviewHoldCount).toBe(0);
    expect(live.evidence.m3Inventory.v2AdgScope).toBe(0);

    // byDialect.ADG eksikse şema doğrulayıcı reddetmelidir (sahte 0 üretmez)
    const { ADG: _removed, ...withoutAdg } = live.byDialect;
    expect(isValidDataHealthV2Report({ ...live, byDialect: withoutAdg })).toBe(false);

    // Sentetik ADG kaydı ile bağımsız doluluk ve ALL toplamı (çift sayım yok)
    const withAdg = computeDataHealthV2(
      [
        ...syntheticLexemes,
        {
          id: 'L-ADG-1',
          form: 'тест',
          dialect: 'ADG',
          rootId: 'R-1',
          wordFamilyId: 'WF-1',
          conceptId: 'WATER',
          ipa: 'test',
          translations: { tr: 'deneme', en: '', ru: 'тест', ar: 'تجربة' },
          examples: [],
          derivation: { rootIds: ['R-1'], morphemeIds: ['M-BOTH-1'] },
        },
      ],
      syntheticRoots,
      syntheticWfs,
      syntheticConcepts,
      syntheticMorphemesV2,
    );
    expect(withAdg.byDialect.ADG.lexemes).toBe(1);
    expect(withAdg.byDialect.ADY.lexemes).toBe(2); // ADY etkilenmez
    expect(withAdg.byDialect.ALL.lexemes).toBe(
      withAdg.byDialect.ADY.lexemes +
        withAdg.byDialect.ADG.lexemes +
        withAdg.byDialect.KBD.lexemes +
        withAdg.byDialect.COMMON.lexemes,
    );
    expect(withAdg.byDialect.ADG.fill.root.fillPct).toBe(100);
    expect(withAdg.byDialect.ADG.fill.en.empty).toBe(1);
    expect(withAdg.byDialect.ADG.fill.examples.empty).toBe(1);
    expect(withAdg.evidence.adgEvidence?.canonicalMorphemeLinkedLexemes).toBe(1);
  });

  it('12) M3 V1/V2 ayrımı ve tekil açık ADY morfem karar anahtarları dinamik doğrulanır', () => {
    const live = readJson<DataHealthV2Report>('data-health.json');
    const m3 = live.evidence.m3Inventory;
    expect(m3.v1FrozenCount).not.toBeNull();
    expect(m3.v2Total).toBeGreaterThanOrEqual(m3.v1FrozenCount ?? 0);
    expect(m3.v2Confirmed + m3.v2Proposed + m3.v2Hold).toBe(m3.v2Total);
    expect(m3.liveIntegrationStatus).toBe('NO-GO');

    const e031 = live.evidence.adyEvidence031;
    expect(e031.available).toBe(true);
    expect(typeof e031.uniqueOpenDecisionKeys).toBe('number');
    expect(e031.uniqueOpenDecisionKeys).toBeGreaterThan(0);
    expect(e031.uniqueOpenDecisionKeys).toBeLessThanOrEqual(
      (e031.proposedCount ?? 0) + (e031.reviewCount ?? 0) + (e031.holdCount ?? 0),
    );
  });
});
