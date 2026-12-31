import { performance } from 'node:perf_hooks';
import { describe, expect, it } from 'vitest';
import { getCanonicalLexemes } from '@/lib/linguistic/canonicalLexemesCache';
import {
  buildBigramQueryFilter,
  clearMultilingualSearchCache,
  matchesBigramFilter,
  searchMultilingualCrossDialect,
} from '@/lib/search/multilingualSearchEngine';

function buildTestBloom(strings: string[]): Int32Array {
  const bloom = new Int32Array(strings.length * 8);
  for (let i = 0; i < strings.length; i++) {
    const s = strings[i];
    const base = i << 3;
    for (let j = 0; j < s.length - 1; j++) {
      const c0 = s.charCodeAt(j);
      const c1 = s.charCodeAt(j + 1);
      if (c0 === 10 || c1 === 10) continue;
      const h = ((c0 * 31 + c1) ^ (c0 >>> 3)) & 255;
      bloom[base + (h >>> 5)] |= 1 << (h & 31);
    }
  }
  return bloom;
}

function measureWarmMedian<T>(fn: () => T, samples = 5): { result: T; medianMs: number } {
  // Settle V8 TurboFan JIT & post-prime GC before timing steady-state warm latency
  const result = fn();
  const timings: number[] = [];
  for (let i = 0; i < samples; i++) {
    const t0 = performance.now();
    fn();
    timings.push(performance.now() - t0);
  }
  timings.sort((a, b) => a - b);
  return { result, medianMs: timings[Math.floor(timings.length / 2)] };
}

describe('AG-DICT-FINAL-DELIVERY-088 — Kayıpsız 256-bit bigram bloom filtresi ve sıcak arama hızı', () => {
  it('1) Signed Int32 bit-31 güvenliği: water, earth, toprak, псынэ, sun, su ve çok kelimeli/tek harfli sorgularda sıfır yanlış negatif', () => {
    const list = getCanonicalLexemes();
    const corpus = list.map((l) =>
      [
        String(l.translations?.tr ?? l.tr ?? l.meaning ?? '').toLocaleLowerCase('tr-TR'),
        String(l.translations?.en ?? l.en ?? '').toLowerCase(),
        String(l.translations?.ru ?? l.ru ?? '').toLowerCase(),
        String(l.translations?.ar ?? l.ar ?? '').toLowerCase(),
      ].join('\n'),
    );
    const bloom = buildTestBloom(corpus);

    const probes = [
      'water',
      'earth',
      'toprak',
      'псынэ',
      'sun',
      'su',
      'el yapımı',
      'a',
      'i̇',
    ];
    for (const q of probes) {
      const filter = buildBigramQueryFilter(q);
      let falseNegatives = 0;
      for (let i = 0; i < corpus.length; i++) {
        if (corpus[i].includes(q) && !matchesBigramFilter(bloom, i << 3, filter)) {
          falseNegatives += 1;
        }
      }
      expect(falseNegatives, `false negatives for "${q}"`).toBe(0);
    }
  }, 30000);

  it('2) Sıcak baslayan aramaları (earth, water, псынэ) < 80ms tamamlanır ve beklenen sonuçlar birebir korunur', () => {
    clearMultilingualSearchCache();
    // Cold prime
    searchMultilingualCrossDialect('toprak', { mode: 'baslayan', limit: 10 });

    const { result: earthRes, medianMs: earthMs } = measureWarmMedian(() =>
      searchMultilingualCrossDialect('earth', { mode: 'baslayan', limit: 10 }),
    );
    expect(earthMs).toBeLessThan(80);
    const earthConcept = earthRes.conceptMatches.find((c) => c.conceptId === 'EARTH');
    expect(earthConcept).toBeDefined();
    expect(earthConcept?.kbd.some((m) => m.form === 'щӀы')).toBe(true);
    expect(earthConcept?.ady.some((m) => m.form === 'чӀы')).toBe(true);

    const { result: waterRes, medianMs: waterMs } = measureWarmMedian(() =>
      searchMultilingualCrossDialect('water', { mode: 'baslayan', limit: 10 }),
    );
    expect(waterMs).toBeLessThan(80);
    expect(waterRes.conceptMatches.some((c) => c.conceptId === 'WATER')).toBe(true);

    const { result: psyneRes, medianMs: psyneMs } = measureWarmMedian(() =>
      searchMultilingualCrossDialect('псынэ', { mode: 'baslayan', limit: 10 }),
    );
    expect(psyneMs).toBeLessThan(80);
    expect(psyneRes.lexemeMatches.some((m) => m.id === 'L-PSYNE')).toBe(true);
  }, 30000);
});
