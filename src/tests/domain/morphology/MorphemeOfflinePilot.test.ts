import { describe, expect, it } from 'vitest';
import morphemesV2 from '../../../../public/data/linguistic/morphemes_v2.json';
import {
  createMorphemeOfflinePilot,
  type OfflinePilotInput,
  type OfflinePilotSegment,
} from '../../../domain/morphology/MorphemeOfflinePilot';

const pilot = createMorphemeOfflinePilot(morphemesV2);

function segments(input: OfflinePilotInput): OfflinePilotSegment[] {
  return pilot.parse(input).segments;
}

describe('MORPHEME-OFFLINE-PILOT-001', () => {
  it('лъа remains opaque; it is not assumed to be a variant of лъэ', () => {
    expect(segments({ form: 'лъа', dialect: 'KBD' })).toEqual([
      { kind: 'opaque', surfaceForm: 'лъа' },
    ]);
  });

  it('лъагъун remains opaque without a supported root analysis', () => {
    expect(segments({ form: 'лъагъун', dialect: 'KBD' })).toEqual([
      { kind: 'opaque', surfaceForm: 'лъагъун' },
    ]);
  });

  // Amaltus cites пшэхъуалъэ as an adjective; this allowlisted lexeme is the noun пшахъуалъэ.
  // The spelling and part of speech differ, so this example does not establish a general suffix rule.
  it('пшахъуалъэ → opaque stem + M-LHE-SFX (KBD allowlist example)', () => {
    expect(segments({ form: 'пшахъуалъэ', dialect: 'KBD' })).toEqual([
      { kind: 'opaque', surfaceForm: 'пшахъуа' },
      { kind: 'morpheme', morphemeId: 'M-LHE-SFX', surfaceForm: 'лъэ' },
    ]);
  });

  it('гулъэ → opaque stem + M-LHE-SFX (L-VERIFIED-00204, KBD)', () => {
    expect(segments({ form: 'гулъэ', dialect: 'KBD' })).toEqual([
      { kind: 'opaque', surfaceForm: 'гу' },
      { kind: 'morpheme', morphemeId: 'M-LHE-SFX', surfaceForm: 'лъэ' },
    ]);
  });

  it('лъэ is not misclassified as the suffix', () => {
    expect(segments({ form: 'лъэ', dialect: 'KBD' })).toEqual([
      { kind: 'morpheme', morphemeId: 'M-LHE-ROOT', surfaceForm: 'лъэ' },
    ]);
  });

  it('лъатэ is not misclassified as the suffix', () => {
    expect(segments({ form: 'лъатэ', dialect: 'KBD' })).toEqual([
      { kind: 'opaque', surfaceForm: 'лъатэ' },
    ]);
  });

  it('лъалъэ is not misclassified as the suffix', () => {
    expect(segments({ form: 'лъалъэ', dialect: 'KBD' })).toEqual([
      { kind: 'opaque', surfaceForm: 'лъалъэ' },
    ]);
  });

  it('does not generalize either morpheme outside KBD', () => {
    expect(segments({ form: 'лъа', dialect: 'ADY' })).toEqual([
      { kind: 'opaque', surfaceForm: 'лъа' },
    ]);
  });

  it('never emits an identity outside the two-record allowlist', () => {
    const inputs = [
      { form: 'лъа', dialect: 'KBD' },
      { form: 'лъагъун', dialect: 'KBD' },
      { form: 'пшахъуалъэ', dialect: 'KBD' },
      { form: 'гулъэ', dialect: 'KBD' },
      { form: 'лъэ', dialect: 'KBD' },
      { form: 'лъатэ', dialect: 'KBD' },
      { form: 'лъа', dialect: 'ADY' },
    ];
    const ids = inputs.flatMap(input =>
      segments(input)
        .filter(segment => segment.kind === 'morpheme')
        .map(segment => segment.morphemeId)
    );

    expect(ids.every(id => id === 'M-LHE-ROOT' || id === 'M-LHE-SFX')).toBe(true);
  });

  // --- MORPHEME-PILOT-SUPPORT-001 düzeltme testleri ---
  // Kök/sonek eşsesliliği: `лъэ` tam biçimi sonek olarak ASLA sınıflanmaz; doğrulanmamış
  // `...лъэ` biçimleri (kök bileşiği, tireli biçimler) bilinçli olarak OPAK kalır.

  it('палъэ (kök bileşiği, L-KBD-03788, KBD) remains opaque — not the suffix', () => {
    expect(segments({ form: 'палъэ', dialect: 'KBD' })).toEqual([
      { kind: 'opaque', surfaceForm: 'палъэ' },
    ]);
  });

  it('hyphenated лъэ forms remain opaque in KBD', () => {
    for (const form of ['Ӏэ-лъэ', 'налъэ-пылъэ', 'къелъэ-нелъэ', 'фӀыгъуэ-фӀылъэ']) {
      expect(segments({ form, dialect: 'KBD' })).toEqual([
        { kind: 'opaque', surfaceForm: form },
      ]);
    }
  });

  it('unverified ...лъэ forms are not auto-segmented (шылъэ, KBD)', () => {
    expect(segments({ form: 'шылъэ', dialect: 'KBD' })).toEqual([
      { kind: 'opaque', surfaceForm: 'шылъэ' },
    ]);
  });

  it('лъэ with its canonical COMMON dialect label (L-LHE) remains opaque', () => {
    expect(segments({ form: 'лъэ', dialect: 'COMMON' })).toEqual([
      { kind: 'opaque', surfaceForm: 'лъэ' },
    ]);
  });

  it('лъатэ with its canonical COMMON dialect label (L-LHATE) remains opaque', () => {
    expect(segments({ form: 'лъатэ', dialect: 'COMMON' })).toEqual([
      { kind: 'opaque', surfaceForm: 'лъатэ' },
    ]);
  });
});
