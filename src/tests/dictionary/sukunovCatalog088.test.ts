import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { lookupSourceEntry } from '@/lib/dictionary/sourceEntryLookup';
import { resolveLexemeSources } from '@/lib/normalizers/lexemeProvenanceResolver';
import { resolveSourceMetadata } from '@/lib/normalizers/sourceMetadataResolver';

function readJson<T>(rel: string): T {
  return JSON.parse(fs.readFileSync(path.join(process.cwd(), rel), 'utf8').replace(/^\uFEFF/, '')) as T;
}

const SUKUNOV_FILE = '34.Kbd-Ru&En&Tr_Sukunov.json';

describe('AG-DICT-SUKUNOV-CATALOG-088 — Sukunov katalog eşitleme ve Jonty tarih koruması', () => {
  const pubDicts = readJson<Array<Record<string, any>>>('public/data/dictionaries.json');
  const srcDicts = readJson<Array<Record<string, any>>>('src/data/dictionaries.json');

  it('1) Her iki katalogda 34.Kbd-Ru&En&Tr_Sukunov.json tam bir kez bulunur ve mükerrer anahtar yoktur', () => {
    const pubMatches = pubDicts.filter((d) => d.file === SUKUNOV_FILE);
    const srcMatches = srcDicts.filter((d) => d.file === SUKUNOV_FILE);

    expect(pubMatches).toHaveLength(1);
    expect(srcMatches).toHaveLength(1);
    expect(srcDicts).toHaveLength(38);

    const pubKeys = pubDicts.map((d) => String(d.file || d.sourceId));
    const srcKeys = srcDicts.map((d) => String(d.file || d.sourceId));
    expect(new Set(pubKeys).size).toBe(pubKeys.length);
    expect(new Set(srcKeys).size).toBe(srcKeys.length);

    const pubEntry = pubMatches[0];
    const srcEntry = srcMatches[0];

    const sharedFields = [
      'file',
      'title',
      'originalTitle',
      'dialect',
      'author',
      'editor',
      'publisher',
      'year',
      'total_words',
      'sourceLanguage',
      'targetLanguage',
      'confidence',
      'shortLabel',
      'shortLabelKiril',
      'note',
    ] as const;

    for (const field of sharedFields) {
      expect(srcEntry[field], field).toEqual(pubEntry[field]);
    }

    expect(srcEntry.dialect).toBe('DOGU');
    expect(srcEntry.author).toBe('H. H. Sukunov, I. H. Sukunova');
    expect(srcEntry.editor).toBe('A. N. Baskakov');
    expect(srcEntry.publisher).toBe('Эль-Фа, Nalçik');
    expect(srcEntry.year).toBe('1998');
    expect(srcEntry.total_words).toBe(2669);
    expect(srcEntry.sourceLanguage).toBe('kbd');
    expect(srcEntry.targetLanguage).toBe('tr');
    expect(srcEntry.confidence).toBe('VERIFIED');
    expect(srcEntry.shortLabel).toBe('Sukunov (1998)');
    expect(srcEntry.shortLabelKiril).toBe('Сукунов (1998)');
    expect(String(srcEntry.displayName || '')).toContain('Sukunov');
    expect(String(srcEntry.displayName || '')).toContain('1998');
  });

  it('2) resolveSourceMetadata, resolveLexemeSources ve lookupSourceEntry Sukunov için uçtan uca çalışır', () => {
    const withExt = resolveSourceMetadata(SUKUNOV_FILE);
    const withoutExt = resolveSourceMetadata('34.Kbd-Ru&En&Tr_Sukunov');

    for (const meta of [withExt, withoutExt]) {
      expect(meta.file).toBe(SUKUNOV_FILE);
      expect(meta.title).toBe('Kabardeyce-Rusça-İngilizce-Türkçe Resimli Sözlük');
      expect(meta.author).toBe('H. H. Sukunov, I. H. Sukunova');
      expect(meta.year).toBe('1998');
      expect(meta.dialect).toBe('DOGU');
      expect(meta.sourceLanguage).toBe('kbd');
      expect(meta.targetLanguage).toBe('tr');
      expect(meta.displayName).toBeTruthy();
    }

    const resolved = resolveLexemeSources([SUKUNOV_FILE]);
    expect(resolved).toHaveLength(1);
    expect(resolved[0].dialectLabel).toBe('Doğu (KBD)');
    expect(String(resolved[0].year)).toBe('1998');

    const lookup = lookupSourceEntry({ file: SUKUNOV_FILE, word: 'Вагъуэц1у' });
    expect(lookup.status).toBe('FOUND');
    expect(lookup.bibliography?.dialectLabel).toBe('Doğu (KBD)');
    expect(String(lookup.bibliography?.year)).toBe('1998');
    expect(lookup.matches.length).toBeGreaterThan(0);
    expect(lookup.matches[0].multiGloss?.tr).toBe('Ak Yıldız');
  });

  it('3) Jonty 2018 ve 2023 sürüm tarihleri ile diğer özel katalog kayıtları korunur', () => {
    const srcByKey = new Map(srcDicts.map((d) => [String(d.file || d.sourceId), d]));

    const jonty2018 = [
      '11.En-Kbd-Jonty.json',
      '13.Kbd-Ar-Jonty.json',
      '15.Kbd-En-Jonty.json',
      '19.Kbd-Ru-2-Jonty.json',
      '20.Kbd-Ru-Jonty.json',
      '21.Kbd-Tu-Jonty.json',
      '22.Ru-Kbd-Jonty.json',
      '26.Tu-Kbd-Jonty.json',
    ];
    for (const file of jonty2018) {
      expect(String(srcByKey.get(file)?.year), file).toBe('2018');
    }

    expect(String(srcByKey.get('14.Kbd-En-2-Jonty.json')?.year)).toBe('2023');
    expect(srcByKey.has('Cerkes_Alfabeleri_2015.pdf')).toBe(true);
    expect(srcByKey.has('ALMATUS_KESHOKOV')).toBe(true);
  });
});
