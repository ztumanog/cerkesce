import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { GET as searchGet } from '../../app/api/search/route';
import { GET as familyGet } from '../../app/api/sozluk/family/[id]/route';
import {
  getCanonicalLexemes,
  getCanonicalWordFamiliesMap,
} from '@/lib/linguistic/canonicalLexemesCache';

const SEARCH_QUERIES = ['toprak', 'earth', 'щӀы', 'су', 'хьэ', 'iyi', 'well', 'bir'] as const;
const SAMPLE_FAMILIES = [
  'WF-1E',
  'WF-1UEKHU',
  'WF-A',
  'WF-ABD',
  'WF-ABE',
  'WF-ABY',
  'WF-ADA',
  'WF-ADAQE',
  'WF-ADE',
  'WF-AK',
] as const;

describe('CLIENT-LIGHTWEIGHT-INDEX-001: lightweight client data loading', () => {
  it('SearchBox ve KelimeDetayDrawer artik /data/linguistic/lexemes.json veya word_families.json indirmez', () => {
    const searchBoxSrc = fs.readFileSync(
      path.join(process.cwd(), 'src/components/dictionary/SearchBox.tsx'),
      'utf8',
    );
    const drawerSrc = fs.readFileSync(
      path.join(process.cwd(), 'src/components/dictionary/KelimeDetayDrawer.tsx'),
      'utf8',
    );

    for (const src of [searchBoxSrc, drawerSrc]) {
      expect(src).not.toContain('/data/linguistic/lexemes.json');
      expect(src).not.toContain('/data/linguistic/word_families.json');
    }
    expect(drawerSrc).not.toContain('loadWordFamilyMap');
    expect(searchBoxSrc).toContain('/api/search?');
    expect(searchBoxSrc).toContain('suggest=1');
    expect(drawerSrc).toContain('/api/sozluk/family/');
    expect(drawerSrc).toContain('view=drawer');
  });

  it('8 zorunlu sorguda /api/search?suggest=1 sonucu tam /api/search ile birebir ayni kimlik, sira, lehce, kavram ve TR anlam uretir', async () => {
    for (const q of SEARCH_QUERIES) {
      const fullReq = new Request(
        `http://localhost/api/search?q=${encodeURIComponent(q)}&mode=baslayan&limit=5`,
      );
      const suggestReq = new Request(
        `http://localhost/api/search?q=${encodeURIComponent(q)}&mode=baslayan&limit=5&suggest=1`,
      );

      const fullRes = await searchGet(fullReq as any);
      const suggestRes = await searchGet(suggestReq as any);
      expect(fullRes.status).toBe(200);
      expect(suggestRes.status).toBe(200);

      const fullText = await fullRes.text();
      const suggestText = await suggestRes.text();
      const fullJson = JSON.parse(fullText);
      const suggestJson = JSON.parse(suggestText);

      // Compact payload strictly smaller than full /api/search and << 8 KB
      expect(suggestText.length).toBeLessThan(8192);
      expect(suggestText.length).toBeLessThan(fullText.length);

      expect(suggestJson.results.map((r: any) => r.id)).toEqual(
        fullJson.results.map((r: any) => r.id),
      );
      expect(suggestJson.results.map((r: any) => r.dialect)).toEqual(
        fullJson.results.map((r: any) => r.dialect),
      );
      expect(suggestJson.results.map((r: any) => r.conceptId ?? null)).toEqual(
        fullJson.results.map((r: any) => r.conceptId ?? null),
      );
      expect(suggestJson.results.map((r: any) => r.tr ?? '')).toEqual(
        fullJson.results.map((r: any) => r.tr ?? ''),
      );
      expect(suggestJson.conceptMatches.map((c: any) => c.conceptId)).toEqual(
        fullJson.conceptMatches.slice(0, 5).map((c: any) => c.conceptId),
      );
    }
  }, 30_000);

  it('10 gercek WordFamily icin /api/sozluk/family/[id]?view=drawer eski loadWordFamilyMap algoritmasiyla birebir esittir', async () => {
    const wfMap = getCanonicalWordFamiliesMap();
    const lexemes = getCanonicalLexemes().filter((l: any) => l?.status !== 'uncertain');

    const byFamily: Record<string, any[]> = {};
    for (const lx of lexemes) {
      const wfId = lx?.wordFamilyId;
      if (!wfId || !lx?.form) continue;
      if (!byFamily[wfId]) byFamily[wfId] = [];
      byFamily[wfId].push({
        id: lx.id,
        form: lx.form,
        literalMeaning: lx.literalMeaning || lx.dictionaryEvidence?.meanings?.tr || '',
        partOfSpeech: lx.partOfSpeech,
        etymologyType: lx.etymologyType,
      });
    }

    for (const wfId of SAMPLE_FAMILIES) {
      const fam = wfMap.get(wfId);
      expect(fam, `Missing family ${wfId}`).toBeDefined();

      const rf = (fam!.rootForm || '').toLowerCase();
      const expectedMembers = (byFamily[wfId] || []).slice().sort((a, b) => {
        const aIsRoot = a.form.toLowerCase() === rf ? 1 : 0;
        const bIsRoot = b.form.toLowerCase() === rf ? 1 : 0;
        if (aIsRoot !== bIsRoot) return bIsRoot - aIsRoot;
        if (a.form.length !== b.form.length) return a.form.length - b.form.length;
        const cmp = a.form.localeCompare(b.form, 'ru');
        return cmp !== 0 ? cmp : a.id.localeCompare(b.id);
      });
      const expected = {
        id: wfId,
        rootForm: fam!.rootForm || fam!.root || expectedMembers[0]?.form,
        ...(fam!.etymologyType ? { etymologyType: fam!.etymologyType } : {}),
        count: expectedMembers.length,
        members: expectedMembers.map((m) => ({
          id: m.id,
          form: m.form,
          literalMeaning: m.literalMeaning,
          ...(m.partOfSpeech ? { partOfSpeech: m.partOfSpeech } : {}),
          ...(m.etymologyType ? { etymologyType: m.etymologyType } : {}),
        })),
      };

      const req = new Request(`http://localhost/api/sozluk/family/${encodeURIComponent(wfId)}?view=drawer`);
      const res = await familyGet(req as any, { params: Promise.resolve({ id: wfId }) });
      expect(res.status).toBe(200);
      const data = await res.json();
      expect(data).toEqual(expected);
    }
  }, 30_000);

  it('/api/sozluk/family/[id] bilinmeyen ID icin 404 ve tam gorunumde geriye donuk uyumlu alanlari dondurur', async () => {
    const missRes = await familyGet(
      new Request('http://localhost/api/sozluk/family/WF-NONEXISTENT-999999?view=drawer') as any,
      { params: Promise.resolve({ id: 'WF-NONEXISTENT-999999' }) },
    );
    expect(missRes.status).toBe(404);

    const fullRes = await familyGet(
      new Request('http://localhost/api/sozluk/family/WF-ABY') as any,
      { params: Promise.resolve({ id: 'WF-ABY' }) },
    );
    expect(fullRes.status).toBe(200);
    const fullJson = await fullRes.json();
    expect(fullJson).toHaveProperty('headword');
    expect(fullJson).toHaveProperty('roots');
    expect(fullJson).toHaveProperty('concepts');
    expect(fullJson).toHaveProperty('members');
    expect(fullJson).toHaveProperty('count');
  });
});
