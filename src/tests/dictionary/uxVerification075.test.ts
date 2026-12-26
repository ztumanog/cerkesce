import fs from 'node:fs';
import path from 'node:path';
import { NextRequest } from 'next/server';
import { describe, expect, it } from 'vitest';
import { GET as searchGet } from '../../../app/api/search/route';
import { POST as morphAnalyzePost } from '../../../app/api/morphology/analyze/route';
import { POST as morphInflectPost } from '../../../app/api/morphology/inflect/route';
import { convertDialectTextDetailed } from '@/lib/dialectConverter';
import { cyrillicToLatin, latinToCyrillic } from '@/lib/scriptConverter';

const ROOT = process.cwd();
const readSrc = (rel: string) => fs.readFileSync(path.join(ROOT, rel), 'utf-8');

describe('WP 075 — Kullanıcı Deneyimi (Uçtan Uca Kontroller: /sozluk, /morphology, /converter)', () => {
  it('1) /api/search ADY, KBD, Latin ve boş/olmayan sorguları güvenle işler', async () => {
    const adyRes = await searchGet(new NextRequest('http://localhost/api/search?q=%D0%BC%D0%B0%D1%84%D1%8D&mode=tam'));
    expect(adyRes.status).toBe(200);
    const adyBody = (await adyRes.json()) as { success: boolean; results: unknown[] };
    expect(adyBody.success).toBe(true);
    expect(adyBody.results.length).toBeGreaterThan(0);

    const latRes = await searchGet(new NextRequest('http://localhost/api/search?q=su&mode=tam'));
    expect(latRes.status).toBe(200);
    const latBody = (await latRes.json()) as { success: boolean; results: unknown[] };
    expect(latBody.success).toBe(true);
    expect(latBody.results.length).toBeGreaterThan(0);

    const missRes = await searchGet(new NextRequest('http://localhost/api/search?q=zzzznonexistent9999&mode=tam'));
    expect(missRes.status).toBe(200);
    const missBody = (await missRes.json()) as { results: unknown[] };
    expect(missBody.results.length).toBe(0);
  }, 30000);

  it('2) /api/morphology/analyze ve /inflect tekil sözcük, öbek ve boş/hatalı girdileri güvenle işler', async () => {
    const wordRes = await morphAnalyzePost(
      new NextRequest('http://localhost/api/morphology/analyze', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ word: 'сиунэ' }),
      }),
    );
    expect(wordRes.status).toBe(200);
    const wordBody = (await wordRes.json()) as { word: string; isMultiWord: boolean };
    expect(wordBody.word).toBe('сиунэ');
    expect(wordBody.isMultiWord).toBe(false);

    const phraseRes = await morphAnalyzePost(
      new NextRequest('http://localhost/api/morphology/analyze', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ word: 'щӀалэм унэшхуэр ищӀащ' }),
      }),
    );
    expect(phraseRes.status).toBe(200);
    const phraseBody = (await phraseRes.json()) as { isMultiWord: boolean };
    expect(phraseBody.isMultiWord).toBe(true);

    const emptyRes = await morphAnalyzePost(
      new NextRequest('http://localhost/api/morphology/analyze', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ word: '   ' }),
      }),
    );
    expect(emptyRes.status).toBe(400);

    const infRes = await morphInflectPost(
      new NextRequest('http://localhost/api/morphology/inflect', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ verb: 'кӀуэн', tenseOrMood: 'present', dialect: 'kabardian' }),
      }),
    );
    expect(infRes.status).toBe(200);
    const infBody = (await infRes.json()) as { form: string };
    expect(typeof infBody.form).toBe('string');
    expect(infBody.form.length).toBeGreaterThan(0);
  });

  it('3) Dönüştürücü ADY↔KBD ve Latin↔Kiril ayrımını korur; boş girdide güvenle boş döner', () => {
    expect(convertDialectTextDetailed('', 'W2E').output).toBe('');
    const w2e = convertDialectTextDetailed('мафэ', 'W2E');
    expect(w2e.output.length).toBeGreaterThan(0);
    const e2w = convertDialectTextDetailed('махуэ', 'E2W');
    expect(e2w.output.length).toBeGreaterThan(0);

    // ADY/KBD ortografi ayrımı
    expect(latinToCyrillic('shw', 'ADY')).toBe('шъ');
    expect(cyrillicToLatin('шъ', 'ADY')).toBe('shw');
    expect(latinToCyrillic('shch', 'KBD')).toBe('щ');
    expect(cyrillicToLatin('щ', 'KBD')).toBe('shch');
  });

  it('4) Escape klavye erişilebilirliği, hata/boş sonuç durumları ve görsel uyum üç sayfada aktiftir', () => {
    const sozluk = readSrc('src/components/dictionary/SozlukEkrani.tsx');
    const searchBox = readSrc('src/components/dictionary/SearchBox.tsx');
    const morph = readSrc('app/sozluk/morphology/page.tsx');
    const conv = readSrc('src/components/dictionary/DialectConverter.tsx');
    const unified = readSrc('src/components/dictionary/UnifiedSearchField.tsx');

    // Escape klavye kapatma
    expect(searchBox).toContain('if (klavyeAcik) setKlavyeAcik(false)');
    expect(unified).toContain("if (e.key === 'Escape' && isOpen) setOpen(false)");
    expect(morph).toContain("if (e.key === 'Escape') setVerbKeyboardOpen(false)");
    expect(conv).toContain("if (e.key === 'Escape' && klavyeAcik) setKlavyeAcik(false)");

    // Açık hata durumları (role="alert") ve boş sonuç ayrımı
    expect(sozluk).toContain('role="alert"');
    expect(sozluk).toContain('aramaHatasi');
    expect(morph).toContain('role="alert"');
    expect(morph).toContain('analyzeError');
    expect(morph).toContain("morphemes.length === 0 && displayRoot === '-'");

    // Görsel uyum: ortak SozlukWorkspaceShell ve kullanılmayan Container temizliği
    expect(sozluk).toContain('SozlukWorkspaceShell');
    expect(sozluk).not.toMatch(/\bContainer\b/);
    expect(morph).toContain('SozlukWorkspaceShell');
    expect(conv).toContain('SozlukWorkspaceShell');
  });
});
