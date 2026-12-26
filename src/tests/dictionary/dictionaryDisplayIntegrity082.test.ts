import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { GET as searchGet } from '../../../app/api/search/route';
import {
  MISSING_TRANSLATION_TEXT,
  buildVerifiedSourceGroups,
  buildVerifiedTranslationCards,
  computeDrawerDisplayMetrics,
} from '@/lib/dictionary/displayIntegrity';
import { resolveLexemeSources } from '@/lib/normalizers/lexemeProvenanceResolver';
import { normalizeToSourceContents } from '@/lib/normalizers/sourceContentNormalizer';
import type { DictionaryEntry, SourceContent } from '@/types/dictionary';

function readSource(relPath: string): string {
  return fs.readFileSync(path.join(process.cwd(), relPath), 'utf8');
}

describe('AG-DICT-DICTIONARY-DISPLAY-INTEGRITY-082', () => {
  it('1) /api/search?q=псынэ returns 4 distinct verified languages and never copies TR into non-TR kaynaklar', async () => {
    const req = new Request('http://localhost/api/search?q=' + encodeURIComponent('псынэ') + '&mode=tam&limit=5');
    const res = await searchGet(req as any);
    expect(res.status).toBe(200);
    const json = await res.json();
    const psyne = json.results.find((r: any) => r.id === 'L-PSYNE');
    expect(psyne).toBeDefined();

    expect(psyne.tr).toBe('pınar, kaynak');
    expect(psyne.en).toBe('well, spring, source');
    expect(psyne.ru).toBe('колодец, родник, источник');
    expect(psyne.ar).toBe('عين الماء، الينبوع/ البئر');
    expect(psyne.dialect).toBe('COMMON');

    // No non-TR source dictionary may receive Turkish gloss
    for (const k of psyne.kaynaklar) {
      const tl = String(k.targetLanguage || '').toLowerCase();
      if (tl !== 'tr') {
        expect(k.anlam, `Source ${k.sözlük} (${tl}) leaked TR gloss`).not.toBe(psyne.tr);
      }
      if (tl === 'en') expect(k.anlam).toBe(psyne.en);
      if (tl === 'ru') expect(k.anlam).toBe(psyne.ru);
      if (tl === 'ar') expect(k.anlam).toBe(psyne.ar);
      if (tl === 'ady' || tl === 'kbd' || !tl) expect(k.anlam).toBe('');
    }

    const entry = psyne as DictionaryEntry;
    const sc = normalizeToSourceContents(entry);
    const cards = buildVerifiedTranslationCards(entry, sc);
    expect(cards).toHaveLength(4);
    expect(cards.find((c) => c.key === 'tr')?.value).toBe('pınar, kaynak');
    expect(cards.find((c) => c.key === 'en')?.value).toBe('well, spring, source');
    expect(cards.find((c) => c.key === 'ru')?.value).toBe('колодец, родник, источник');
    expect(cards.find((c) => c.key === 'ar')?.value).toBe('عين الماء، الينبوع/ البئر');
    expect(cards.every((c) => c.isVerified)).toBe(true);
  }, 30_000);

  it('2) missing EN translation displays MISSING_TRANSLATION_TEXT and never falls back to TR', () => {
    const entry: DictionaryEntry = {
      id: 'TEST-MISSING-EN',
      word: 'тест',
      dialect: 'ADY',
      tr: 'deneme',
      translations: { tr: 'deneme', en: '', ru: 'тест', ar: 'اختبار' },
      kaynaklar: [],
    };
    const cards = buildVerifiedTranslationCards(entry, []);
    const enCard = cards.find((c) => c.key === 'en');
    expect(enCard?.isVerified).toBe(false);
    expect(enCard?.value).toBeNull();
    expect(enCard?.displayText).toBe(MISSING_TRANSLATION_TEXT);
    expect(enCard?.displayText).not.toBe('deneme');
  });

  it('3) missing RU translation displays MISSING_TRANSLATION_TEXT on real canonical L-LENTKHUIY', async () => {
    const req = new Request('http://localhost/api/search?q=' + encodeURIComponent('лъэнтхуий') + '&mode=tam&limit=5');
    const res = await searchGet(req as any);
    const json = await res.json();
    const lex = json.results.find((r: any) => r.id === 'L-LENTKHUIY');
    expect(lex).toBeDefined();
    const cards = buildVerifiedTranslationCards(lex, normalizeToSourceContents(lex));
    const ruCard = cards.find((c) => c.key === 'ru');
    expect(ruCard?.isVerified).toBe(false);
    expect(ruCard?.displayText).toBe(MISSING_TRANSLATION_TEXT);
    expect(ruCard?.displayText).not.toBe(lex.tr);
  }, 30_000);

  it('4) missing AR translation displays MISSING_TRANSLATION_TEXT on real canonical L-ADY-TSUAK1E', async () => {
    const req = new Request('http://localhost/api/search?q=' + encodeURIComponent('цуакъэ') + '&mode=tam&limit=5');
    const res = await searchGet(req as any);
    const json = await res.json();
    const lex = json.results.find((r: any) => r.id === 'L-ADY-TSUAK1E');
    expect(lex).toBeDefined();
    const cards = buildVerifiedTranslationCards(lex, normalizeToSourceContents(lex));
    const arCard = cards.find((c) => c.key === 'ar');
    expect(arCard?.isVerified).toBe(false);
    expect(arCard?.displayText).toBe(MISSING_TRANSLATION_TEXT);
    expect(arCard?.displayText).not.toBe(lex.tr);
  }, 30_000);

  it('5) rejects cross-language Turkish leaks in RU/AR source entries and never copies TR', () => {
    const entry: DictionaryEntry = {
      id: 'TEST-LEAK',
      word: 'псынэ',
      dialect: 'COMMON',
      tr: 'pınar, kaynak',
      translations: { tr: 'pınar, kaynak' },
    };
    const pollutedSources: SourceContent[] = [
      {
        sourceId: '5.Ady-Rus_Qarden.json-0',
        sourceName: 'Kardanov',
        sourceLanguage: 'kbd',
        targetLanguage: 'ru',
        meanings: ['pınar, kaynak'],
      },
      {
        sourceId: '2.Ady-Ara.json-1',
        sourceName: 'Lash',
        sourceLanguage: 'ady',
        targetLanguage: 'ar',
        meanings: ['pınar, kaynak'],
      },
      {
        sourceId: '15.Kbd-En-Jonty.json-2',
        sourceName: 'Yamisha',
        sourceLanguage: 'kbd',
        targetLanguage: 'en',
        meanings: ['well, spring, source'],
      },
    ];
    const cards = buildVerifiedTranslationCards(entry, pollutedSources);
    expect(cards.find((c) => c.key === 'ru')?.isVerified).toBe(false);
    expect(cards.find((c) => c.key === 'ru')?.displayText).toBe(MISSING_TRANSLATION_TEXT);
    expect(cards.find((c) => c.key === 'ar')?.isVerified).toBe(false);
    expect(cards.find((c) => c.key === 'ar')?.displayText).toBe(MISSING_TRANSLATION_TEXT);
    expect(cards.find((c) => c.key === 'en')?.value).toBe('well, spring, source');

    const groups = buildVerifiedSourceGroups(pollutedSources, 'pınar, kaynak');
    expect(groups.find((g) => g.key === 'ru')).toBeUndefined();
    expect(groups.find((g) => g.key === 'ar')).toBeUndefined();
    expect(groups.find((g) => g.key === 'en')?.meanings).toEqual(['well, spring, source']);
  });

  it('6) deduplicates identical meanings across multiple sources (1 unique meaning, not 14)', async () => {
    const req = new Request('http://localhost/api/search?q=' + encodeURIComponent('псынэ') + '&mode=tam&limit=5');
    const res = await searchGet(req as any);
    const json = await res.json();
    const psyne = json.results.find((r: any) => r.id === 'L-PSYNE');
    const sc = normalizeToSourceContents(psyne);
    const resolved = psyne.resolvedSources || resolveLexemeSources(psyne.sources);
    const cards = buildVerifiedTranslationCards(psyne, sc);
    const metrics = computeDrawerDisplayMetrics(psyne, sc, resolved, cards);

    expect(metrics.uniqueMeaningCount).toBe(1);
    expect(metrics.uniqueMeaningCount).not.toBe(14);
  }, 30_000);

  it('7) translationLanguageCount counts only verified TR/EN/RU/AR (max 4) and never mixes ADY/KBD dialects', async () => {
    const req = new Request('http://localhost/api/search?q=' + encodeURIComponent('псынэ') + '&mode=tam&limit=5');
    const res = await searchGet(req as any);
    const json = await res.json();
    const psyne = json.results.find((r: any) => r.id === 'L-PSYNE');
    const sc = normalizeToSourceContents(psyne);
    const resolved = psyne.resolvedSources || resolveLexemeSources(psyne.sources);
    const cards = buildVerifiedTranslationCards(psyne, sc);
    const metrics = computeDrawerDisplayMetrics(psyne, sc, resolved, cards);

    expect(metrics.translationLanguageCount).toBe(4);
    expect(metrics.translationLanguageCount).toBeLessThanOrEqual(4);
    expect(metrics.dialect).toEqual({ code: 'COMMON', label: 'Ortak (COMMON)' });
  }, 30_000);

  it('8) separates sourceDictionaryCount from sourceRecordCount and excludes synthetic lexeme-* IDs', () => {
    const entry: DictionaryEntry = {
      id: 'TEST-COUNT',
      word: 'псынэ',
      dialect: 'COMMON',
      tr: 'pınar',
      dictionaryEvidence: { sourceCount: 16, sources: [] },
    };
    const sc: SourceContent[] = [
      { sourceId: 'lexeme-tr', sourceName: 'Synthetic TR', targetLanguage: 'tr', meanings: ['pınar'] },
      { sourceId: '8.Ady-Tur_Huvaj.json-0', sourceName: 'Huvaj', targetLanguage: 'tr', meanings: ['pınar'] },
      { sourceId: '8.Ady-Tur_Huvaj.json-1', sourceName: 'Huvaj', targetLanguage: 'tr', meanings: ['pınar'] },
    ];
    const cards = buildVerifiedTranslationCards(entry, sc);
    const metrics = computeDrawerDisplayMetrics(entry, sc, [], cards);
    expect(metrics.sourceDictionaryCount).toBe(1);
    expect(metrics.sourceRecordCount).toBe(16);
  });

  it('9) contains zero unproven popularity/frequency labels in user-facing dictionary UI files', () => {
    const uiFiles = [
      'src/components/dictionary/KelimeDetayDrawer.tsx',
      'src/components/dictionary/SozlukEkrani.tsx',
      'src/components/dictionary/KelimeKarti.tsx',
      'app/arama/AramaClient.tsx',
      'src/components/features/AkilliKlavye.tsx',
      'src/components/homepage/FeaturedLexemeGrid.tsx',
      'app/lexeme/[id]/LexemeDetailClient.tsx',
    ];
    const forbidden = [
      /en yaygın/i,
      /en popüler/i,
      /en çok kullanılan/i,
      /sık kullanılan/i,
      /en çok aranan/i,
      /popüler arama/i,
      /popüler sözcükler/i,
      /öncelikli kaynak/i,
    ];
    for (const rel of uiFiles) {
      const content = readSource(rel);
      for (const re of forbidden) {
        expect(content, `${rel} matched forbidden claim ${re}`).not.toMatch(re);
      }
    }
  });

  it('10) SozlukEkrani forwards multilingual fields and preserves canonical dialect priority', () => {
    const src = readSource('src/components/dictionary/SozlukEkrani.tsx');
    expect(src).toContain('entry.dialect || entry.lehce || kaynakDialect');
    expect(src).toContain('translations: kelime.translations');
    expect(src).toContain('senses: kelime.senses');
    expect(src).toContain('resolvedSources: kelime.resolvedSources');
    expect(src).toContain('tr: item.tr');
    expect(src).toContain('en: item.en');
    expect(src).toContain('ru: item.ru');
    expect(src).toContain('ar: item.ar');
    expect(src).not.toMatch(/\bContainer\b/);
  });
});
