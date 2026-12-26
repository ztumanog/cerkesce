import fs from 'node:fs';
import path from 'node:path';
import { NextRequest } from 'next/server';
import { describe, expect, it } from 'vitest';
import { GET as searchGet } from '../../../app/api/search/route';
import { getHomepageInitialData, normalizePosCategory } from '@/lib/homepage/homepageData';

const ROOT = process.cwd();
const readSrc = (rel: string) => fs.readFileSync(path.join(ROOT, rel), 'utf-8');

describe('AG-DICT-HOMEPAGE-DESIGN-081 — Ana sayfa tasarımı, dört dilli tanıtım ve footer', () => {
  it('1) getHomepageInitialData doğrulanmış data-health.json değerlerini sabit kodlamadan okur', () => {
    const reportRaw = JSON.parse(
      fs.readFileSync(path.join(ROOT, 'public/admin-reports/data-health.json'), 'utf-8'),
    ) as {
      lexemes: number;
      roots: number;
      wordFamilies: number;
      activeConcepts: number;
      byDialect: Record<
        'ALL' | 'ADY' | 'KBD' | 'COMMON',
        { lexemes: number; fill: Record<'tr' | 'en' | 'ru' | 'ar', { filled: number }> }
      >;
    };

    const { stats } = getHomepageInitialData();
    expect(stats.lexemes).toBe(reportRaw.lexemes);
    expect(stats.roots).toBe(reportRaw.roots);
    expect(stats.wordFamilies).toBe(reportRaw.wordFamilies);
    expect(stats.activeConcepts).toBe(reportRaw.activeConcepts);

    expect(stats.languages.map((l) => l.code)).toEqual(['TR', 'EN', 'RU', 'AR']);
    expect(stats.dialects.map((d) => d.code)).toEqual(['ADY', 'KBD', 'COMMON']);

    const byCode = new Map(stats.languages.map((l) => [l.code, l.filled]));
    expect(byCode.get('TR')).toBe(reportRaw.byDialect.ALL.fill.tr.filled);
    expect(byCode.get('EN')).toBe(reportRaw.byDialect.ALL.fill.en.filled);
    expect(byCode.get('RU')).toBe(reportRaw.byDialect.ALL.fill.ru.filled);
    expect(byCode.get('AR')).toBe(reportRaw.byDialect.ALL.fill.ar.filled);

    const dByCode = new Map(stats.dialects.map((d) => [d.code, d.count]));
    expect(dByCode.get('ADY')).toBe(reportRaw.byDialect.ADY.lexemes);
    expect(dByCode.get('KBD')).toBe(reportRaw.byDialect.KBD.lexemes);
    expect(dByCode.get('COMMON')).toBe(reportRaw.byDialect.COMMON.lexemes);

    // Sabit kodlanmış veya sahte sayaç yasağı
    const statsComp = readSrc('src/components/homepage/CorpusStatsBar.tsx');
    const multiComp = readSrc('src/components/homepage/MultilingualShowcase.tsx');
    for (const src of [statsComp, multiComp]) {
      expect(src).not.toMatch(/48[.,]?729|4[.,]?673|7[.,]?950|12[.,]?480\+|3[.,]?2M\+/);
    }
  });

  it('2) Dört karşılık dilinin (TR, EN, RU, AR) tamamında /api/search gerçek sonuç döndürür', async () => {
    const queries = [
      { lang: 'TR', q: 'su' },
      { lang: 'EN', q: 'water' },
      { lang: 'RU', q: 'вода' },
      { lang: 'AR', q: 'ماء' },
    ];

    for (const { lang, q } of queries) {
      const res = await searchGet(
        new NextRequest(`http://localhost/api/search?q=${encodeURIComponent(q)}&mode=tam`),
      );
      expect(res.status, `${lang} status`).toBe(200);
      const body = (await res.json()) as { success: boolean; results: unknown[] };
      expect(body.success, `${lang} success`).toBe(true);
      expect(body.results.length, `${lang} (${q}) result count`).toBeGreaterThan(0);
    }
  }, 30000);

  it('3) Öne çıkan sözcük kartları gerçek kanonik alanları ve doğru POS sınıflandırmasını kullanır', () => {
    expect(normalizePosCategory('noun')).toBe('noun');
    expect(normalizePosCategory('verb')).toBe('verb');
    expect(normalizePosCategory('transitive verb')).toBe('verb');
    expect(normalizePosCategory('adj')).toBe('adjective');
    expect(normalizePosCategory('adj.')).toBe('adjective');
    expect(normalizePosCategory('adv')).toBe('adverb');
    expect(normalizePosCategory('interj')).toBe('other');
    expect(normalizePosCategory(null)).toBe('other');

    const { featured } = getHomepageInitialData();
    expect(featured.length).toBeGreaterThanOrEqual(4);
    const seenIds = new Set<string>();
    for (const item of featured) {
      expect(seenIds.has(item.id)).toBe(false);
      seenIds.add(item.id);
      expect(item.form.length).toBeGreaterThan(0);
      expect(item.tr.length).toBeGreaterThan(0);
      expect(['ADY', 'KBD', 'COMMON']).toContain(item.dialect);
      expect(['noun', 'verb', 'adjective', 'adverb', 'other']).toContain(item.posCategory);
    }

    // Sahte seslendirme düğmesi veya sahte görüntülenme sayacı yok
    const gridSrc = readSrc('src/components/homepage/FeaturedLexemeGrid.tsx');
    expect(gridSrc).not.toMatch(/görüntülenme|dinle|Volume2|<audio/i);
  });

  it('4) Footer zorunlu metinleri, teknik sınırlar ve M3 NO-GO koruması sağlanır', () => {
    const footerSrc = readSrc('src/components/layout/Footer.tsx');
    expect(footerSrc).toContain('© 2026 Çerkesçe Sözlük ve Dil Korpusu');
    expect(footerSrc).toContain('Proje Sahibi ve Tasarım:');
    expect(footerSrc).toContain('Zeki Tuman');
    expect(footerSrc).toContain('Geliştirme ve Katkı:');
    expect(footerSrc).toContain('Yusuf Tuman');
    expect(footerSrc).toContain('flex-col md:flex-row');
    expect(footerSrc).toContain('https://acikkitap.com.tr');
    expect(footerSrc).toContain('onKaynaklarAc');

    // Metadata yalnızca layout.tsx içinde; output: 'export' yasak
    const homePage = readSrc('app/page.tsx');
    const sozlukPage = readSrc('app/sozluk/page.tsx');
    const nextConfig = readSrc('next.config.ts');
    expect(homePage).not.toMatch(/export\s+(?:const|async\s+function)\s+metadata/);
    expect(sozlukPage).not.toMatch(/export\s+(?:const|async\s+function)\s+metadata/);
    expect(nextConfig).not.toContain("output: 'export'");
    expect(nextConfig).toContain("output: 'standalone'");

    // M3 NO-GO: yeni ana sayfa modüllerinde morphemes_v2 referansı yok
    for (const rel of [
      'src/lib/homepage/homepageData.ts',
      'src/lib/homepage/posUtils.ts',
      'src/components/homepage/CircassianMotifDivider.tsx',
      'src/components/homepage/CorpusStatsBar.tsx',
      'src/components/homepage/FeaturedLexemeGrid.tsx',
      'src/components/homepage/MultilingualShowcase.tsx',
    ]) {
      expect(readSrc(rel)).not.toContain('morphemes_v2');
    }
  });
});
