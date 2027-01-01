/**
 * AG-DICT-M3-CONSUMER-CONTRACT-030
 * M3 V1/V2 referans sözleşmesi, V2-only 11 ID uyumluluğu ve güvenlik testleri.
 * (Sabit 373 / 384 sayaçları başarı koşulu YAPILMAZ.)
 */
import fs from 'node:fs';
import path from 'node:path';
import { describe, it, expect } from 'vitest';
import morphemesV1 from '../../../../public/data/linguistic/morphemes.json';
import morphemesV2 from '../../../../public/data/linguistic/morphemes_v2.json';
import {
  createMorphemeReferenceRegistry,
  resolveMorphemeReference,
  validateDerivationMorphemeIds,
  auditV1ConsumerResolution,
  projectConfirmedToV1Adapter,
  type MorphemeV2Record,
} from '@/domain/linguistic';
import { InflectionHandler } from '@/domain/linguistic/InflectionHandler';
import { createMorphemeOfflinePilot } from '@/domain/morphology/MorphemeOfflinePilot';

const v1 = morphemesV1 as unknown as Array<{ id: string; form: string; type: 'lexical' | 'grammatical' }>;
const v2 = morphemesV2 as unknown as MorphemeV2Record[];
const registry = createMorphemeReferenceRegistry(v2, v1);

const V2_ONLY_11 = [
  'M-GHEN-MOOD',
  'M-RET-OPT',
  'M-TEMI-CONC',
  'M-GHA-PAST',
  'M-YE-DAT',
  'M-MY-NEG',
  'M-PY-PREV',
  'M-SH1E-PREV',
  'M-A-PERF',
  'M-KE-QNEG',
  'M-T-IMPF',
] as const;

describe('AG-DICT-M3-CONSUMER-CONTRACT-030: M3 V1/V2 referans sözleşmesi', () => {
  it('1) Yeni 11 V2-only Tier-1 kimliğinin tamamı V2_ONLY olarak çözümlenir', () => {
    for (const id of V2_ONLY_11) {
      const res = resolveMorphemeReference(registry, id);
      expect(res.status).toBe('RESOLVED');
      if (res.status === 'RESOLVED') {
        expect(res.presence).toBe('V2_ONLY');
        expect(res.record.idStatus).toBe('CONFIRMED');
      }
    }
  });

  it('2) Geçersiz, mükerrer ve kanıtsız morfem referanslarını reddeder', () => {
    const unknown = validateDerivationMorphemeIds(
      registry,
      ['-ей', '-э', 'M-DOES-NOT-EXIST'],
      { dialect: 'KBD' },
    );
    expect(unknown.valid).toBe(false);
    expect(unknown.errors.map((e) => e.code)).toEqual([
      'UNKNOWN_MORPHEME_ID',
      'UNKNOWN_MORPHEME_ID',
      'UNKNOWN_MORPHEME_ID',
    ]);

    const dup = validateDerivationMorphemeIds(registry, ['M-N', 'M-N'], { dialect: 'KBD' });
    expect(dup.valid).toBe(false);
    expect(dup.errors.some((e) => e.code === 'DUPLICATE_MORPHEME_ID')).toBe(true);

    const noEv = validateDerivationMorphemeIds(registry, ['M-N'], {
      dialect: 'KBD',
      requireEvidence: true,
      evidenceSources: [],
    });
    expect(noEv.valid).toBe(false);
    expect(noEv.errors.some((e) => e.code === 'MISSING_SOURCE_EVIDENCE')).toBe(true);
  });

  it('3) V1-only tüketicide sessiz düşürmeyi yakalar ve bellek-içi V2 adaptörüyle sıfır kayıp sağlar', () => {
    const audit = auditV1ConsumerResolution(registry, v1, ['M-N', ...V2_ONLY_11, 'M-NOPE']);
    expect(audit.resolvedInV1).toEqual(['M-N']);
    expect(audit.droppedByV1ButValidInV2).toEqual([...V2_ONLY_11]);
    expect(audit.unknownInBoth).toEqual(['M-NOPE']);

    // Katı V1-only tüketici modunda V2 ID sessizce geçmez
    const strictV1 = validateDerivationMorphemeIds(registry, ['M-YE-DAT', 'M-N'], {
      dialect: 'KBD',
      v1ConsumerStrictCheck: true,
    });
    expect(strictV1.valid).toBe(false);
    expect(strictV1.v2OnlyIds).toEqual(['M-YE-DAT']);
    expect(strictV1.errors.some((e) => e.code === 'V1_CONSUMER_WOULD_DROP_V2_ID')).toBe(true);

    // Adaptör sayesinde InflectionHandler, morphemes.json birleştirilmeden V2-only ID'yi çözer
    const adapter = projectConfirmedToV1Adapter(v2);
    const handler = new InflectionHandler([{ id: 'R-TEST', form: 'хьэ' }], adapter);
    const out = handler.inflect({
      rootId: 'R-TEST',
      morphemeIds: ['M-GHEN-MOOD'],
      rule: 'suffix',
    });
    expect(out.confidence).toBeGreaterThan(0);
    expect(out.components).toContain('-гъэн');
  });

  it('4) PROPOSED ve HOLD (sentetik R-GE fikstürü) morfemlerin otomatik bağlanmasını engeller', () => {
    const syntheticHold = {
      idStatus: 'HOLD' as const,
      id: null,
      legacyId: 'R-GE' as const,
      legacyIds: ['R-GE' as const],
      proposedId: null,
      holdReason: 'Sentetik HOLD güvenlik fikstürü (canlı HOLD=0 sonrası koruma testi).',
      equivalenceStatus: 'UNVERIFIED' as const,
      expertDecision: 'REQUIRED' as const,
      form: 'гэ',
      gloss: 'sentetik hold',
      legacy: { id: 'R-GE', type: 'prefix' },
    };
    const registryWithHold = createMorphemeReferenceRegistry([...v2, syntheticHold], v1);
    const res = validateDerivationMorphemeIds(
      registryWithHold,
      ['R-GE', 'M-AM-DE-V-SFX'],
      { dialect: 'KBD' },
    );
    expect(res.valid).toBe(false);
    expect(res.errors.find((e) => e.id === 'R-GE')?.code).toBe('HOLD_MORPHEME_FORBIDDEN');
    expect(res.errors.find((e) => e.id === 'M-AM-DE-V-SFX')?.code).toBe('PROPOSED_MORPHEME_FORBIDDEN');
  });

  it('5) Kök/serbest sözcük reddini ve bileşik preverb ayrımını zorunlu kılar', () => {
    const rootRes = validateDerivationMorphemeIds(
      registry,
      ['M-SE', 'M-MY', 'M-TKHALE', 'M-PY'],
      { dialect: 'KBD' },
    );
    expect(rootRes.valid).toBe(false);
    expect(rootRes.errors).toHaveLength(4);
    expect(rootRes.errors.every((e) => e.code === 'ROOT_OR_FREE_LEXICAL_FORBIDDEN')).toBe(true);

    const compAllowed = validateDerivationMorphemeIds(
      registry,
      ['M-KYDE', 'M-ZEKHE', 'M-BGHEDE', 'M-N'],
      { dialect: 'KBD', allowCompositePreverbs: true },
    );
    expect(compAllowed.valid).toBe(true);
    expect(compAllowed.atomicMorphemeIds).toEqual(['M-N']);
    expect(compAllowed.compositePreverbIds).toEqual(['M-KYDE', 'M-ZEKHE', 'M-BGHEDE']);

    const compBlocked = validateDerivationMorphemeIds(
      registry,
      ['M-KYDE'],
      { dialect: 'KBD', allowCompositePreverbs: false },
    );
    expect(compBlocked.valid).toBe(false);
    expect(compBlocked.errors[0].code).toBe('COMPOSITE_PREVERB_NOT_ALLOWED');
  });

  it('6) Lehçe uyumsuzluğunu engeller (KBD morfemi ADY lexeme üzerinde reddedilir)', () => {
    const bad = validateDerivationMorphemeIds(registry, ['M-YE-DAT', 'M-GHEN-MOOD'], {
      dialect: 'ADY',
    });
    expect(bad.valid).toBe(false);
    expect(bad.errors.every((e) => e.code === 'DIALECT_MISMATCH')).toBe(true);

    const goodBoth = validateDerivationMorphemeIds(registry, ['M-MY-NEG'], {
      dialect: 'ADY',
    });
    expect(goodBoth.valid).toBe(true);
    expect(goodBoth.atomicMorphemeIds).toEqual(['M-MY-NEG']);
  });

  it('7) MorphemeOfflinePilot uyumluluğu ve M3 canlı entegrasyon NO-GO kilidi korunur', () => {
    const pilot = createMorphemeOfflinePilot(v2);
    expect(pilot.parse({ form: 'гулъэ', dialect: 'KBD' }).segments).toEqual([
      { kind: 'opaque', surfaceForm: 'гу' },
      { kind: 'morpheme', morphemeId: 'M-LHE-SFX', surfaceForm: 'лъэ' },
    ]);

    const repoRoot = path.resolve(__dirname, '../../../../');
    for (const rel of [
      'src/domain/morphology/MorphologyAnalyzer.ts',
      'src/domain/morphology/VerbPrefixDecompiler.ts',
      'src/domain/morphology/VerbSuffixDecompiler.ts',
    ]) {
      const txt = fs.readFileSync(path.join(repoRoot, rel), 'utf-8');
      expect(txt).not.toContain('morphemes_v2');
      expect(txt).not.toContain('MorphemeReferenceContract');
    }
  });
});
