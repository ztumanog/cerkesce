import { describe, expect, it } from 'vitest';
import {
  autoConvertScript,
  cyrillicToLatin,
  detectScript,
  latinToCyrillic,
} from '@/lib/scriptConverter';
import { normalizeLatinToKiril } from '@/lib/latinNormalize';

describe('AG-DICT-UI-UNIFICATION-073 — scriptConverter (ADY/KBD ayrımı & KARAR-15 uyumu)', () => {
  it('1) detectScript boş, Kiril, Latin ve karma girdileri doğru algılar', () => {
    expect(detectScript('')).toBe('empty');
    expect(detectScript('   123 ! ')).toBe('empty');
    expect(detectScript('псы')).toBe('cyrillic');
    expect(detectScript('шъхьэхуитыныгъэ')).toBe('cyrillic');
    expect(detectScript('psy')).toBe('latin');
    expect(detectScript("shch'ale")).toBe('latin');
    expect(detectScript('псы water')).toBe('mixed');
  });

  it('2) latinToCyrillic KARAR-15 normalizeLatinToKiril davranışını korur', () => {
    for (const sample of ['gh', 'ghu', 'gu', 'kh', 'q', 'k', 'hy', 'h', 'xh', "a'", 'a1', 'aI', 'sh', 'ch']) {
      expect(latinToCyrillic(sample, 'KBD')).toBe(normalizeLatinToKiril(sample));
    }
  });

  it('3) ADY ve KBD yazım sistemleri birbirine karıştırılmaz (Latin → Kiril)', () => {
    expect(latinToCyrillic('shw', 'ADY')).toBe('шъ');
    expect(latinToCyrillic('zhw', 'ADY')).toBe('жъ');
    expect(latinToCyrillic('chw', 'ADY')).toBe('чъ');

    expect(latinToCyrillic('shch', 'KBD')).toBe('щ');
    expect(latinToCyrillic("shch'", 'KBD')).toBe('щӀ');

    // Mevcut Kiril sözcükler korunur, boşluk/noktalama bozulmaz; KARAR-15 y→й, ı→ы ayrımı korunur
    expect(latinToCyrillic('псы, psı!', 'KBD')).toBe('псы, псы!');
    expect(latinToCyrillic('psy', 'KBD')).toBe('псй');
  });

  it('4) cyrillicToLatin ADY (шъ/жъ/чъ) ile KBD (щ/ж/ч) ayrımını, palochka ve baş harfi korur', () => {
    expect(cyrillicToLatin('шъ', 'ADY')).toBe('shw');
    expect(cyrillicToLatin('жъ', 'ADY')).toBe('zhw');
    expect(cyrillicToLatin('чъ', 'ADY')).toBe('chw');

    expect(cyrillicToLatin('щ', 'KBD')).toBe('shch');
    expect(cyrillicToLatin('щӀ', 'KBD')).toBe("shch'");
    expect(cyrillicToLatin('кӀуэн', 'KBD')).toBe("k'uen");
    expect(cyrillicToLatin('пӏэ', 'KBD')).toBe("p'e");
    expect(cyrillicToLatin('Псы', 'KBD')).toBe('Psy');
    expect(cyrillicToLatin('Гъу', 'KBD')).toBe('Ghu');
  });

  it('5) autoConvertScript doğru yönü seçer ve boş/karma girdiyi bozmaz', () => {
    const lat = autoConvertScript('ghu', 'KBD');
    expect(lat.detected).toBe('latin');
    expect(lat.direction).toBe('LAT2CYR');
    expect(lat.output).toBe('гъу');

    const cyr = autoConvertScript('шъ', 'ADY');
    expect(cyr.detected).toBe('cyrillic');
    expect(cyr.direction).toBe('CYR2LAT');
    expect(cyr.output).toBe('shw');

    const empty = autoConvertScript('   ', 'KBD');
    expect(empty.direction).toBe('NONE');
    expect(empty.output).toBe('   ');

    const mixed = autoConvertScript('псы psy', 'KBD');
    expect(mixed.detected).toBe('mixed');
    expect(mixed.direction).toBe('NONE');
    expect(mixed.output).toBe('псы psy');
  });
});
