import fs from 'node:fs';
import path from 'node:path';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import Kaynaklar from '@/components/layout/Kaynaklar';
import { FooterWrapper } from '@/components/layout/FooterWrapper';
import {
  CANONICAL_SOURCE_CATALOG,
  SOURCE_CATEGORIES,
  auditCanonicalSources,
  checkCatalogInternalIntegrity,
  isInternalPipelineTag,
  resolveSourceTag,
} from '@/lib/governance/canonicalSourceCatalog';

const ROOT = process.cwd();

describe('AG-DICT-139 — Kanonik Kaynak Kataloğu, Kaynaklar UI ve Amaltus/KCHYA 2013 Düzeltmesi', () => {
  it('1) Katalog 5 kategoride 65 benzersiz kaynak içerir; mükerrer ID veya takma ad çakışması yoktur', () => {
    expect(CANONICAL_SOURCE_CATALOG).toHaveLength(65);
    expect(SOURCE_CATEGORIES.map((c) => c.id)).toEqual([
      'dictionaries',
      'grammar_morphology',
      'academic_studies',
      'corpora_texts',
      'digital_sources',
    ]);

    const integrity = checkCatalogInternalIntegrity();
    expect(integrity.duplicateSourceIds).toEqual([]);
    expect(integrity.aliasCollisions).toEqual([]);

    const byCat: Record<string, number> = {};
    for (const e of CANONICAL_SOURCE_CATALOG) {
      byCat[e.category] = (byCat[e.category] ?? 0) + 1;
    }
    expect(byCat).toEqual({
      dictionaries: 42,
      grammar_morphology: 13,
      academic_studies: 5,
      corpora_texts: 3,
      digital_sources: 2,
    });
  });

  it('2) Amaltus kaydı Кабардино-черкесский язык (2013) olarak düzeltilmiş, eski takma adlar korunmuş ve ayrı eserler ayrılmıştır', () => {
    const kchya = CANONICAL_SOURCE_CATALOG.find((e) => e.sourceId === 'KCHYA_2VOL');
    expect(kchya).toBeDefined();
    expect(kchya!.category).toBe('grammar_morphology');
    expect(kchya!.title).toBe('Кабардино-черкесский язык');
    expect(kchya!.turkishTitle).toBe('Kabardey-Çerkes Dili');
    expect(kchya!.year).toBe('2013');
    expect(kchya!.author).toContain('М. А. Кумахов');
    expect(kchya!.publisher).toBe('Институт гуманитарных исследований Правительства КБР и КБНЦ РАН');
    expect(kchya!.editorialBoard).toEqual([
      'М. Л. Апажев',
      'Б. Ч. Бижоев',
      'Н. Н. Зекореев',
      'Х. Т. Таов',
    ]);
    expect(kchya!.volumes).toEqual([
      'Cilt I: Yazı tarihi, fonetik, fonoloji, morfoloji, sözdizimi.',
      'Cilt II: Söz varlığı, deyimbilim, diyalektoloji, sözlü şiir dili, onomastik.',
    ]);
    expect(kchya!.aliases).toContain('Amaltus');
    expect(kchya!.aliases).toContain('AMALTUS_MORF');
    expect(kchya!.copyrightNote).toContain('herkese açık yayımlanmaz');

    // Geriye dönük takma adlar KCHYA_2VOL'e çözülür
    expect(resolveSourceTag('Amaltus').sourceId).toBe('KCHYA_2VOL');
    expect(resolveSourceTag('AMALTUS_MORF').sourceId).toBe('KCHYA_2VOL');
    expect(resolveSourceTag('amaltus-morf').sourceId).toBe('KCHYA_2VOL');
    expect(resolveSourceTag('KCHYA_2VOL').sourceId).toBe('KCHYA_2VOL');

    // Farklı eserler yanlışlıkla birleştirilmemiştir
    const keshokov = CANONICAL_SOURCE_CATALOG.find((e) => e.sourceId === 'ALMATUS_KESHOKOV');
    const gutova = CANONICAL_SOURCE_CATALOG.find((e) => e.sourceId === 'GUTOVA_PROVERBS');
    expect(keshokov).toBeDefined();
    expect(gutova).toBeDefined();
    expect(keshokov!.sourceId).not.toBe('KCHYA_2VOL');
    expect(gutova!.sourceId).not.toBe('KCHYA_2VOL');

    // Kaynaklar.tsx çıktısında tek KCHYA_2VOL kartı ve eksiksiz künye
    const markup = renderToStaticMarkup(React.createElement(Kaynaklar));
    expect(markup.match(/data-source-id="KCHYA_2VOL"/g) ?? []).toHaveLength(1);
    expect(markup.match(/data-source-id="AMALTUS_MORF"/g) ?? []).toHaveLength(0);
    expect(markup).toContain('Кабардино-черкесский язык');
    expect(markup).toContain('Kabardey-Çerkes Dili');
    expect(markup).toContain('М. А. Кумахов');
    expect(markup).toContain('Институт гуманитарных исследований Правительства КБР и КБНЦ РАН');
    expect(markup).toContain('М. Л. Апажев, Б. Ч. Бижоев, Н. Н. Зекореев, Х. Т. Таов');
    expect(markup).toContain('Cilt I: Yazı tarihi, fonetik, fonoloji, morfoloji, sözdizimi.');
    expect(markup).toContain('Cilt II: Söz varlığı, deyimbilim, diyalektoloji, sözlü şiir dili, onomastik.');
    expect(markup).toContain('Amaltus');
    expect(markup).toContain('AMALTUS_MORF');
    expect(markup.match(/data-source-id="ALMATUS_KESHOKOV"/g) ?? []).toHaveLength(1);
    expect(markup.match(/data-source-id="GUTOVA_PROVERBS"/g) ?? []).toHaveLength(1);
  });

  it('3) Kaynak kimlik eşleştirme (Topçu, Huvaj, Apazhev, Odezhdeko, Baghy, Hakunov, Bratov, Wiktionary) ve dahili etiket ayrımı çalışır', () => {
    expect(resolveSourceTag('Murat Topçu (cerkessozluk.com)').sourceId).toBe('TOPCU_TDK');
    expect(resolveSourceTag('TOPCU_TDK').sourceId).toBe('TOPCU_TDK');
    expect(resolveSourceTag('Huvaj (2007)').sourceId).toBe('DICT_08_HUVAJ_ADY_TR_2007');
    expect(resolveSourceTag('Huvaj TR-ADY (2007)').sourceId).toBe('DICT_28_HUVAJ_TR_ADY_2007');
    expect(resolveSourceTag('Apazhev 2008').sourceId).toBe('DICT_01_APAZHEV_2008');
    expect(resolveSourceTag('Apazhev-Kokov 2008 (KBD)').sourceId).toBe('DICT_18_APAZHEV_KOKOV_2008');
    expect(resolveSourceTag('36_lsd').sourceId).toBe('DICT_36_APAZHEV_KOKOV_LSD_2008');
    expect(resolveSourceTag('Одэжьдэкъо (1960)').sourceId).toBe('DICT_24_ODEZHDEKO_1960');
    expect(resolveSourceTag('abaze_p24').sourceId).toBe('DICT_27_ABAZE_2005');
    expect(resolveSourceTag('Багъы П.М.').sourceId).toBe('BAGHY_ADIGABZE');
    expect(resolveSourceTag('Hakunov 1992 s.210').sourceId).toBe('HAKUNOV_1992');
    expect(resolveSourceTag('Matasović 2010: 95').sourceId).toBe('MATASOVIC_2010');
    expect(resolveSourceTag('Kuipers 1960: 76-78').sourceId).toBe('KUIPERS_1960');
    expect(resolveSourceTag('urusov-1980-b72').sourceId).toBe('URUSOV_1980');
    expect(resolveSourceTag('Wiktionary (2023)').sourceId).toBe('WIKTIONARY_KBD');
    expect(resolveSourceTag('MOROZ_2015').sourceId).toBe('MOROZ_2015');
    expect(resolveSourceTag('KAMBACHOKOV_KAVKAZOLOGIYA').sourceId).toBe('KAMBACHOKOV_KAVKAZOLOGIYA');
    expect(resolveSourceTag('КӀыщокъуэ Алим (БищӀо Б.Ч.)').sourceId).toBe('ALMATUS_KESHOKOV');

    for (const internalTag of [
      'TUM',
      'tum:hilmi_2013_rev',
      'corpus:ru_ady_parallel',
      'cefr-a1-batch',
      'Kitaplar/wordlist_full.csv',
      'lexemes-sync-2026',
      'mixed-batch-2026-safe',
      'loanword-batch1',
      'AG-DICT-138 (base:L-X, V2-CONFIRMED:M-GA)',
      'ocr:aday_inceleme',
    ]) {
      expect(isInternalPipelineTag(internalTag), internalTag).toBe(true);
      expect(resolveSourceTag(internalTag).kind, internalTag).toBe('INTERNAL_PIPELINE_TAG');
    }
  });

  it('4) Telif hakkı korumalı kitap PDF dosyaları public/ altında yayımlanmaz', () => {
    const publicDir = path.join(ROOT, 'public');
    const foundPdfs: string[] = [];
    const walk = (dir: string) => {
      for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) walk(full);
        else if (entry.name.toLowerCase().endsWith('.pdf')) foundPdfs.push(path.relative(ROOT, full));
      }
    };
    walk(publicDir);
    const forbidden = foundPdfs.filter((p) =>
      /kabardino_cherkesskiy|hakunov|bratov|kumakhov|rogava|urusov|taov|alfabeleri/i.test(p),
    );
    expect(forbidden).toEqual([]);
  });

  it('5) auditCanonicalSources ve AG_DICT_139_SOURCE_AUDIT.json 0 mükerrer/çakışma raporlar', () => {
    const synthetic = auditCanonicalSources({
      labelCounts: [
        { label: 'Amaltus', count: 10, field: 'test' },
        { label: 'KCHYA_2VOL', count: 5, field: 'test' },
        { label: 'tum:hilmi_2013_rev', count: 4, field: 'test' },
        { label: 'DANEF Sözlük', count: 1, field: 'test' },
      ],
    });
    expect(synthetic.duplicateSourceIds).toEqual([]);
    expect(synthetic.aliasCollisions).toEqual([]);
    expect(synthetic.catalogMatchedLabels).toBe(2);
    expect(synthetic.internalPipelineLabels).toHaveLength(1);
    expect(synthetic.unresolvedLabels).toHaveLength(1);

    const auditPath = path.join(ROOT, 'docs', 'governance', 'reports', 'AG_DICT_139_SOURCE_AUDIT.json');
    expect(fs.existsSync(auditPath)).toBe(true);
    const liveAudit = JSON.parse(fs.readFileSync(auditPath, 'utf8'));
    expect(liveAudit.catalogTotal).toBe(63);
    expect(liveAudit.duplicateSourceIds).toEqual([]);
    expect(liveAudit.aliasCollisions).toEqual([]);
    expect(liveAudit.catalogMatchedSourceIds.length).toBeGreaterThanOrEqual(60);
  });

  it('6) FooterWrapper Kaynaklar bağlantısı doğrudan /kaynaklar rotasına yönlendirir (footer altına gömülmez)', () => {
    const markup = renderToStaticMarkup(React.createElement(FooterWrapper));
    expect(markup).toContain('href="/kaynaklar"');
    expect(markup).toContain('>Kaynaklar</a>');
    expect(markup).not.toContain('data-category-section=');
    expect(markup).not.toContain('data-source-id=');
  });
});
