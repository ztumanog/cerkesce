import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { DICTIONARY_SOURCES } from '@/constants/dictionarySources';
import { lookupSourceEntry } from '@/lib/dictionary/sourceEntryLookup';
import {
  auditDictionariesRegistry,
  resolveLexemeSources,
} from '@/lib/normalizers/lexemeProvenanceResolver';

function readJson<T>(rel: string): T {
  return JSON.parse(fs.readFileSync(path.join(process.cwd(), rel), 'utf8').replace(/^\uFEFF/, '')) as T;
}

describe('public/data sözlük kataloğu ADY / KBD / COMMON sınıflandırma regresyonu', () => {
  const pubDicts = readJson<Array<Record<string, any>>>('public/data/dictionaries.json');
  const srcDicts = readJson<Array<Record<string, any>>>('src/data/dictionaries.json');
  const pubByFile = new Map(pubDicts.map((d) => [String(d.file || d.sourceId), d]));
  const srcByFile = new Map(srcDicts.map((d) => [String(d.file || d.sourceId), d]));

  it('1) public/data altındaki tüm 36 numaralı sözlük dosyası katalogda mevcuttur ve 13 ADY / 21+1 KBD / 2 COMMON dağılımını korur', () => {
    const diskFiles = fs
      .readdirSync(path.join(process.cwd(), 'public', 'data'))
      .filter((f) => /^\d+\..+\.json$/.test(f))
      .sort();

    expect(diskFiles).toHaveLength(36);
    for (const f of diskFiles) {
      expect(pubByFile.has(f), `${f} public/data/dictionaries.json içinde olmalı`).toBe(true);
    }

    const adyLocal = pubDicts.filter((d) => d.file && String(d.dialect).toLowerCase() === 'western');
    const kbdLocal = pubDicts.filter((d) => d.file && ['dogu', 'kbd'].includes(String(d.dialect).toLowerCase()));
    const kbdExternal = pubDicts.filter((d) => !d.file && String(d.dialect).toLowerCase() === 'kbd');
    const commonLocal = pubDicts.filter((d) => d.file && String(d.dialect).toLowerCase() === 'common');

    expect(adyLocal).toHaveLength(13);
    expect(kbdLocal).toHaveLength(21);
    expect(kbdExternal).toHaveLength(1);
    expect(kbdExternal[0].sourceId).toBe('ALMATUS_KESHOKOV');
    expect(commonLocal.map((d) => d.file).sort()).toEqual([
      '28.Tur-Ady_Huvaj.json',
      '8.Ady-Tur_Huvaj.json',
    ]);
  });

  it('2) 1.Ady-Ady_AP, 25.Rus-Ady_UASP, 27.Tur-Ady_Abaze, 28.Tur-Ady_Huvaj ve 8.Ady-Tur_Huvaj her üç katmanda doğrudur', () => {
    const checks: Array<[string, string, string, string, string]> = [
      ['1.Ady-Ady_AP.json', 'DOGU', 'KBD', 'kbd', 'ru'],
      ['25.Rus-Ady_UASP.json', 'DOGU', 'KBD', 'ru', 'kbd'],
      ['27.Tur-Ady_Abaze.json', 'DOGU', 'KBD', 'tr', 'kbd'],
      ['28.Tur-Ady_Huvaj.json', 'COMMON', 'COMMON', 'tr', 'ady/kbd'],
      ['8.Ady-Tur_Huvaj.json', 'COMMON', 'COMMON', 'ady/kbd', 'tr'],
    ];

    for (const [file, jsonDialect, constDialect, srcLang, trgLang] of checks) {
      const pub = pubByFile.get(file);
      const src = srcByFile.get(file);
      const cst = DICTIONARY_SOURCES.find((d) => d.file === file);

      expect(pub?.dialect, `pub ${file} dialect`).toBe(jsonDialect);
      expect(pub?.sourceLanguage, `pub ${file} src`).toBe(srcLang);
      expect(pub?.targetLanguage, `pub ${file} trg`).toBe(trgLang);

      expect(src?.dialect, `src ${file} dialect`).toBe(jsonDialect);
      expect(src?.sourceLanguage, `src ${file} src`).toBe(srcLang);
      expect(src?.targetLanguage, `src ${file} trg`).toBe(trgLang);

      expect(cst?.dialect, `const ${file} dialect`).toBe(constDialect);
      expect(cst?.sourceLanguage, `const ${file} src`).toBe(srcLang);
      expect(cst?.targetLanguage, `const ${file} trg`).toBe(trgLang);
    }

    // Doğrulanmamış yayınevi kaldırılmış olmalı
    expect(pubByFile.get('25.Rus-Ady_UASP.json')?.publisher).toBeUndefined();
    expect(srcByFile.get('25.Rus-Ady_UASP.json')?.publisher).toBeUndefined();
  });

  it('3) resolveLexemeSources ve lookupSourceEntry 25/27 için Doğu (KBD), 8/28 için Ortak (COMMON) döndürür', () => {
    const resolved = resolveLexemeSources([
      '25.Rus-Ady_UASP.json',
      '27.Tur-Ady_Abaze.json',
      '28.Tur-Ady_Huvaj.json',
      '8.Ady-Tur_Huvaj.json',
    ]);
    expect(resolved).toHaveLength(4);
    expect(resolved.find((r) => r.file === '25.Rus-Ady_UASP.json')?.dialectLabel).toBe('Doğu (KBD)');
    expect(resolved.find((r) => r.file === '27.Tur-Ady_Abaze.json')?.dialectLabel).toBe('Doğu (KBD)');
    expect(resolved.find((r) => r.file === '28.Tur-Ady_Huvaj.json')?.dialectLabel).toBe('Ortak (COMMON)');
    expect(resolved.find((r) => r.file === '8.Ady-Tur_Huvaj.json')?.dialectLabel).toBe('Ortak (COMMON)');

    expect(lookupSourceEntry({ file: '25.Rus-Ady_UASP.json', word: 'агрессия' }).bibliography?.dialectLabel).toBe('Doğu (KBD)');
    expect(lookupSourceEntry({ file: '27.Tur-Ady_Abaze.json', word: 'adam' }).bibliography?.dialectLabel).toBe('Doğu (KBD)');
    expect(lookupSourceEntry({ file: '28.Tur-Ady_Huvaj.json', word: 'afedersin' }).bibliography?.dialectLabel).toBe('Ortak (COMMON)');
    expect(lookupSourceEntry({ file: '8.Ady-Tur_Huvaj.json', word: 'псынэ' }).bibliography?.dialectLabel).toBe('Ortak (COMMON)');
  });

  it('4) auditDictionariesRegistry yeni eksik-lehçe uyarısı üretmez ve src/data özel alanları korunur', () => {
    const audit = auditDictionariesRegistry();
    expect(audit.reviewCount).toBe(14);
    expect(audit.reviewEntries.every((r) => !r.missingFields.includes('dialect'))).toBe(true);

    // Körlemesine eşitleme yapılmadığı doğrulanır
    expect(srcByFile.has('Cerkes_Alfabeleri_2015.pdf')).toBe(true);
    expect(String(srcByFile.get('0.Ady-Ady_AIG.json')?.displayName ?? '')).toContain('Hatanov');
  });
});
