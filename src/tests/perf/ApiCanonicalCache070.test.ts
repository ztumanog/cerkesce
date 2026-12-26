import { NextRequest } from 'next/server';
import { describe, expect, it } from 'vitest';
import { GET as getRoot } from '../../../app/api/sozluk/root/[id]/route';
import { GET as getDialectSearch } from '../../../app/api/dialect-search/route';
import { POST as postSozlukSearch } from '../../../app/api/sozluk/search/route';
import {
  clearCanonicalLexemesCache,
  getCanonicalCacheStats,
} from '@/lib/linguistic/canonicalLexemesCache';

describe('WP 070 — Read-only API rotalarında paylaşılan canonicalLexemesCache', () => {
  it('1) Üç rota aynı mtime-doğrulamalı önbelleği paylaşır ve sıcak çağrılar hızlıdır', async () => {
    clearCanonicalLexemesCache();
    const statsBefore = getCanonicalCacheStats();

    // Cold call populates shared cache
    const res1 = await getRoot(new NextRequest('http://localhost/api/sozluk/root/R-LHE'), {
      params: Promise.resolve({ id: 'R-LHE' }),
    });
    expect(res1.status).toBe(200);
    const body1 = (await res1.json()) as { id: string; count: number };
    expect(body1.id).toBe('R-LHE');
    expect(body1.count).toBeGreaterThan(0);

    const statsAfterFirst = getCanonicalCacheStats();
    expect(statsAfterFirst.lexemeLoadCount).toBe(statsBefore.lexemeLoadCount + 1);

    // Warm root call should reuse cache (no 78 MB reload)
    const t0 = performance.now();
    const res2 = await getRoot(new NextRequest('http://localhost/api/sozluk/root/R-SHX'), {
      params: Promise.resolve({ id: 'R-SHX' }),
    });
    const warmMs = performance.now() - t0;
    expect(res2.status).toBe(200);
    const body2 = (await res2.json()) as { id: string; requestedId?: string };
    expect(body2.id).toBe('R-SHKH');
    expect(body2.requestedId).toBe('R-SHX');
    expect(warmMs).toBeLessThan(500);

    // Dialect search reuses the same cache
    const res3 = await getDialectSearch(
      new NextRequest('http://localhost/api/dialect-search?q=%D0%BF%D1%81%D1%8B'),
    );
    expect(res3.status).toBe(200);
    const body3 = (await res3.json()) as { count: number; results: unknown[] };
    expect(body3.count).toBeGreaterThan(0);
    expect(Array.isArray(body3.results)).toBe(true);

    // Sozluk search POST reuses the same cache
    const res4 = await postSozlukSearch(
      new NextRequest('http://localhost/api/sozluk/search', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ query: 'su' }),
      }),
    );
    expect(res4.status).toBe(200);
    const body4 = (await res4.json()) as { results: unknown[] };
    expect(Array.isArray(body4.results)).toBe(true);
    expect(body4.results.length).toBeGreaterThan(0);

    // All 4 calls across 3 API routes must trigger ONLY 1 lexemes.json disk load
    const statsFinal = getCanonicalCacheStats();
    expect(statsFinal.lexemeLoadCount).toBe(statsBefore.lexemeLoadCount + 1);
  });
});
