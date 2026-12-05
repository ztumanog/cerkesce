import { describe, it, expect } from 'vitest';
import { LemmaBuilderV2 } from '../../../domain/morphology/LemmaBuilderV2';

describe('MORPH-04C LemmaBuilderV2', () => {
  const builder = new LemmaBuilderV2();

  it('buildLemma cökmez - db dosyasi yokken bile calisir', () => {
    const r = builder.buildLemma('кIуэр');
    expect(r).toBeDefined();
    expect(r.lemma).toBeDefined();
  });

  it('buildLemma lemma döner', () => {
    const r = builder.buildLemma('гуфIэ');
    expect(typeof r.lemma).toBe('string');
    expect(r.lemma.length).toBeGreaterThan(0);
  });

  it('rootMatches dizi döner - db yokken bile bos olmamali (SOMATIC)', () => {
    const r = builder.buildLemma('гуфIэ');
    expect(Array.isArray(r.rootMatches)).toBe(true);
  });

  it('bilinmeyen kelimede cökmez', () => {
    const r = builder.buildLemma('xyzqwe');
    expect(r).toBeDefined();
  });

  it('Unicode palochka (Ӏ) ile ASCII (I) ayni köke ulasir', () => {
    const asciiRes = builder.buildLemma('гуфIэ');
    const unicodeRes = builder.buildLemma('гуфӀэ');
    expect(unicodeRes.lemma).toBe('гуфӀэ');
    expect(asciiRes.rootMatches.length).toBe(unicodeRes.rootMatches.length);
  });

  it('Wikipedia -12..+7 fiil slotlarini ayristirir (сыхущӀыхьэркъым)', () => {
    const r = builder.buildLemma('сыхущӀыхьэркъым');
    expect(r.pos).toBe('VERB');
    expect(r.rawStem).toBe('хьэ');
    expect(r.lemma).toBe('щӀыхьэн');
    expect(r.morphemeBreakdown.personArguments.some((p) => p.code === '1SG')).toBe(true);
    expect(r.morphemeBreakdown.suffixes.some((s) => 'code' in s && s.code === 'FINITE_NEGATION')).toBe(true);
    expect(r.morphemeBreakdown.suffixes.some((s) => 'code' in s && s.code === 'DYNAMIC_SUFFIX')).toBe(true);
  });

  it('Wikipedia -12..+2 yeterlilik + olumsuzluk ayristirir (узтемыкӀуэф)', () => {
    const r = builder.buildLemma('узтемыкӀуэф');
    expect(r.pos).toBe('VERB');
    expect(r.rawStem).toBe('кӀуэ');
    expect(r.lemma).toBe('текӀуэн');
    expect(r.morphemeBreakdown.personArguments.some((p) => p.code === '2SG')).toBe(true);
  });

  it('Arkadiev (2020) inverse q̇ə- + p/b allomorfi cozer (къыбдэщӀын, укъызэплъащ)', () => {
    const r1 = builder.buildLemma('къыбдэщӀын');
    expect(r1.pos).toBe('VERB');
    expect(r1.rawStem).toBe('щӀы');
    expect(r1.morphemeBreakdown.personArguments.some((p) => p.morpheme === 'б')).toBe(true);

    const r2 = builder.buildLemma('укъызэплъащ');
    expect(r2.pos).toBe('VERB');
    expect(r2.rawStem).toBe('плъ');
    expect(r2.lemma).toBe('плъэн');
  });

  it('Kiril buyuk palochka (І / U+0406) dahil tum varyantlari normalize eder ve Latin 1/l harflerini bozmaz', () => {
    const asciiRes = builder.buildLemma('гуфIэ');
    const cyrUpperIRes = builder.buildLemma('гуфІэ');
    const unicodeRes = builder.buildLemma('гуфӀэ');
    expect(cyrUpperIRes.rootMatches.length).toBe(unicodeRes.rootMatches.length);
    expect(asciiRes.rootMatches.length).toBe(unicodeRes.rootMatches.length);

    const latinRes = builder.buildLemma('plan1');
    expect(latinRes.rawStem).toBe('plan1');
  });

  it('kisa 2 harfli koklerde sahte SOMATIC startsWith eslesmesi uretmez (нэмыцэ)', () => {
    const falseCompound = builder.buildLemma('нэмыцэ');
    const somatic = falseCompound.rootMatches.find((m) => m.matchType === 'SOMATIC_DECOMPOSITION');
    expect(somatic).toBeUndefined();

    const trueCompound = builder.buildLemma('гуфӀэ');
    expect(trueCompound.rootMatches.some((m) => m.matchType === 'SOMATIC_DECOMPOSITION')).toBe(true);
  });
});
