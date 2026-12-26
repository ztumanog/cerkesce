import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { GET as sourceGet } from '../../../app/api/sozluk/source/route';
import { GET as searchGet } from '../../../app/api/search/route';
import { lookupSourceEntry } from '@/lib/dictionary/sourceEntryLookup';

function readSrc(rel: string): string {
  return fs.readFileSync(path.join(process.cwd(), rel), 'utf8');
}

describe('AG-DICT-SOURCE-STORAGE-HYGIENE-085 — WP A kaynak erişimi ve katalog doğrulama', () => {
  it('1) 0.Ady-Ady_AIG.json kaynağı Batı (ADY) ady→ady olarak açılır ve özgün tanım döndürür', async () => {
    const req = new Request(
      'http://localhost/api/sozluk/source?file=0.Ady-Ady_AIG.json&word=' + encodeURIComponent('псынэ'),
    );
    const res = await sourceGet(req as any);
    expect(res.status).toBe(200);
    const json = await res.json();
    expect(json.ok).toBe(true);
    expect(json.status).toBe('FOUND');
    expect(json.bibliography?.dialectLabel).toBe('Batı (ADY)');
    expect(json.bibliography?.sourceLanguage).toBe('ady');
    expect(json.bibliography?.targetLanguage).toBe('ady');
    expect(json.bibliography?.year).toBe('2006');
    expect(json.bibliography?.totalWords).toBe(15139);
    expect(json.matches.length).toBeGreaterThan(0);
    expect(json.matches[0].headword).toBe('псынэ');
    expect(json.matches[0].targetLanguage).toBe('ady');
  });

  it('2) 1.Ady-Ady_AP.json (Apaşev 2008) dosya adına rağmen Doğu (KBD) kbd→ru olarak açılır', async () => {
    const req = new Request(
      'http://localhost/api/sozluk/source?file=1.Ady-Ady_AP.json&word=' + encodeURIComponent('псынэ'),
    );
    const res = await sourceGet(req as any);
    expect(res.status).toBe(200);
    const json = await res.json();
    expect(json.ok).toBe(true);
    expect(json.status).toBe('FOUND');
    expect(json.bibliography?.dialectLabel).toBe('Doğu (KBD)');
    expect(json.bibliography?.sourceLanguage).toBe('kbd');
    expect(json.bibliography?.targetLanguage).toBe('ru');
    expect(json.bibliography?.year).toBe('2008');
    expect(json.bibliography?.totalWords).toBe(27268);
    expect(json.matches.length).toBeGreaterThan(0);
    expect(json.matches[0].targetLanguage).toBe('ru');
    // Rusça tanım Türkçe "pınar, kaynak" ile değiştirilmemiş olmalı
    expect(json.matches[0].definitions.join(' ')).not.toBe('pınar, kaynak');
  });

  it('3) ADY/KBD lehçe etiketleri katalog kararlarıyla tüm kritik kaynaklarda tutarlıdır', () => {
    const expected: Array<[string, string, string, string]> = [
      ['0.Ady-Ady_AIG.json', 'Batı (ADY)', 'ady', 'ady'],
      ['1.Ady-Ady_AP.json', 'Doğu (KBD)', 'kbd', 'ru'],
      ['5.Ady-Rus_Qarden.json', 'Doğu (KBD)', 'kbd', 'ru'],
      ['6.Ady-Rus_Sherdjes.json', 'Doğu (KBD)', 'kbd', 'ru'],
      ['36.Kbd-Rus-Aciklamali-LSD.json', 'Doğu (KBD)', 'kbd', 'ru'],
      ['8.Ady-Tur_Huvaj.json', 'Ortak (COMMON)', 'ady/kbd', 'tr'],
    ];
    for (const [file, dialectLabel, srcLang, trgLang] of expected) {
      const res = lookupSourceEntry({ file, word: 'псынэ' });
      expect(res.bibliography?.dialectLabel, file).toBe(dialectLabel);
      expect(res.bibliography?.sourceLanguage, file).toBe(srcLang);
      expect(res.bibliography?.targetLanguage, file).toBe(trgLang);
    }
  });

  it('4) Kaynak madde başı ve tanımı doğrudan ham kaynak dosyasından gelir (Sukunov + LSD şemaları dahil)', () => {
    const sukunov = lookupSourceEntry({ file: '34.Kbd-Ru&En&Tr_Sukunov.json', word: 'Вагъуэц1у' });
    expect(sukunov.status).toBe('FOUND');
    expect(sukunov.matches[0].headword).toBe('Вагъуэц1у');
    expect(sukunov.matches[0].multiGloss?.tr).toBe('Ak Yıldız');
    expect(sukunov.matches[0].multiGloss?.en).toBe('Sirius, Dog Star');
    expect(sukunov.matches[0].multiGloss?.ru).toBe('Сириус');

    const lsd = lookupSourceEntry({ file: '36.Kbd-Rus-Aciklamali-LSD.json', word: 'Ӏагъ' });
    expect(lsd.status).toBe('FOUND');
    expect(lsd.matches[0].targetLanguage).toBe('ru');
    expect(lsd.matches[0].definitions[0]).toContain('междом');
  });

  it('5) Kaynak anlamı hedef dile sadıktır ve Türkçe sızıntısı üretmez', () => {
    const huvaj = lookupSourceEntry({ file: '8.Ady-Tur_Huvaj.json', word: 'псынэ' });
    expect(huvaj.status).toBe('FOUND');
    expect(huvaj.matches[0].targetLanguage).toBe('tr');

    const ap = lookupSourceEntry({ file: '1.Ady-Ady_AP.json', word: 'псынэ' });
    expect(ap.status).toBe('FOUND');
    expect(ap.matches[0].targetLanguage).toBe('ru');
    expect(ap.matches[0].definitions.join(' ')).toMatch(/[\u0400-\u04FF]/);
  });

  it('6) Path traversal, bilinmeyen kaynak, katalog-only ve bulunamayan madde güvenle ele alınır', async () => {
    const travReq = new Request(
      'http://localhost/api/sozluk/source?file=../linguistic/lexemes.json&word=' + encodeURIComponent('псынэ'),
    );
    const travRes = await sourceGet(travReq as any);
    expect(travRes.status).toBe(404);
    const travJson = await travRes.json();
    expect(travJson.status).toBe('UNKNOWN_SOURCE');

    const badReq = new Request('http://localhost/api/sozluk/source?file=0.Ady-Ady_AIG.json');
    expect((await sourceGet(badReq as any)).status).toBe(400);

    const ext = lookupSourceEntry({ sourceId: 'ALMATUS_KESHOKOV', word: 'псынэ' });
    expect(ext.status).toBe('EXTERNAL_CATALOG_ONLY');
    expect(ext.bibliography?.title).toContain('Keşokov');

    const miss = lookupSourceEntry({ file: '0.Ady-Ady_AIG.json', word: 'zzzznonexistent9999' });
    expect(miss.status).toBe('ENTRY_NOT_FOUND');
    expect(miss.matches).toEqual([]);
  });

  it('7) İstemci bileşenleri ham /data/*.json kaynak sözlüklerini tarayıcıya indirmez', () => {
    for (const rel of [
      'src/components/dictionary/SourceEntryViewer.tsx',
      'src/components/dictionary/KelimeDetayDrawer.tsx',
      'app/lexeme/[id]/LexemeDetailClient.tsx',
    ]) {
      const code = readSrc(rel);
      expect(code, rel).not.toMatch(/fetch\(\s*['"`]\/data\/\d+\./);
      expect(code, rel).not.toContain('node:fs');
    }
    const viewer = readSrc('src/components/dictionary/SourceEntryViewer.tsx');
    expect(viewer).toContain('/api/sozluk/source?');
  });

  it('8) Kaynak sözlük sayısı ile tanıklık sayısı ayrı gösterilir', () => {
    const viewer = readSrc('src/components/dictionary/SourceEntryViewer.tsx');
    expect(viewer).toContain('kaynak sözlük');
    expect(viewer).toContain('tanıklık');
    expect(viewer).toContain('attestationCount > resolvedSources.length');
  });

  it('9) Geçersiz 0000 yıllar döndürülmez veya kullanıcıya gösterilmez', () => {
    const res = lookupSourceEntry({ file: '16.Kbd-En-Ziwar.json', word: 'псынэ' });
    expect(res.bibliography?.year).not.toBe('0000');
    const viewer = readSrc('src/components/dictionary/SourceEntryViewer.tsx');
    expect(viewer).toContain('isValidYear');
    expect(viewer).toContain('stripInvalidYearLabels');
  });

  it('10) Mevcut /api/search?q=псынэ araması bozulmadan çalışır', async () => {
    const req = new Request('http://localhost/api/search?q=' + encodeURIComponent('псынэ') + '&mode=tam&limit=5');
    const res = await searchGet(req as any);
    expect(res.status).toBe(200);
    const json = await res.json();
    const psyne = json.results.find((r: any) => r.id === 'L-PSYNE');
    expect(psyne).toBeDefined();
    expect(psyne.tr).toBe('pınar, kaynak');
    expect(psyne.dialect).toBe('COMMON');
  }, 30_000);
});
