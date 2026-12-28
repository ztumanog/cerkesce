import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { NounCaseParser } from '@/domain/morphology/NounCaseParser';
import { AdverbDecompiler } from '@/domain/morphology/AdverbDecompiler';
import { InflectionHandler } from '@/domain/morphology/InflectionHandler';
import { MorphemeParser } from '@/domain/morphology/MorphemeParser';
import { VerbPrefixDecompiler } from '@/domain/morphology/VerbPrefixDecompiler';
import { RootExtractor } from '@/domain/morphology/RootExtractor';
import { RootClassifier } from '@/domain/morphology/RootClassifier';
import { DictionaryProvider } from '@/domain/morphology/DictionaryProvider';
import { MorphologyAnalyzer } from '@/domain/morphology/MorphologyAnalyzer';
import { stripStemFinalVowel } from '@/domain/grammar';

const LING = path.join(process.cwd(), 'public', 'data', 'linguistic');
const rootsData = JSON.parse(fs.readFileSync(path.join(LING, 'roots.json'), 'utf8'));
const lexemesData = JSON.parse(fs.readFileSync(path.join(LING, 'lexemes.json'), 'utf8'));
const morphemesData = JSON.parse(fs.readFileSync(path.join(LING, 'morphemes.json'), 'utf8'));

describe('AG-DICT-129 — Fonolojik ve Morfofonolojik Doğrulama (Kumakhov 1989)', () => {
  const ncp = new NounCaseParser();
  const adv = new AdverbDecompiler();
  const vpd = new VerbPrefixDecompiler();
  const rc = new RootClassifier();
  const mp = new MorphemeParser(morphemesData);
  const re = new RootExtractor(rootsData, lexemesData);
  const dp = new DictionaryProvider();
  dp.loadLexemes(lexemesData);
  const analyzer = new MorphologyAnalyzer(dp, rootsData, lexemesData);
  const genericIH = new InflectionHandler([
    { type: 'case', suffix: 'уэ', meaning: 'zarf durumu' },
    { type: 'case', suffix: 'у', meaning: 'zarf durumu' },
    { type: 'case', suffix: 'р', meaning: 'belirtili yalın' },
    { type: 'case', suffix: 'м', meaning: 'ergatif' },
  ]);

  // Grup 1: Dudaksıl ve çok karakterli ünsüz koruması (negatif testler)
  describe('Grup 1: Çok karakterli / dudaksıl ünsüzler -у / -уэ olarak bölünmemeli', () => {
    const LABIAL_BARE_FORMS = [
      'гу', 'ку', 'кӀу', 'ху', 'гъу', 'хъу', 'къу', 'кхъу', 'Ӏу',
      'цӀыху', 'цӀыхъу', 'фэху', 'гъуэгу', 'гъогу', 'чӀыгу', 'пхъу',
      'бгъу', 'шӀу', 'шъу', 'тӀу', 'пӀу', 'Ӏуэху',
      'гуэ', 'куэ', 'гъуэ', 'къуэ', 'кхъуэ', 'Ӏуэ',
    ];

    it('NounCaseParser dudaksıl ünsüzlü yalın biçimleri bare bırakır', () => {
      for (const w of LABIAL_BARE_FORMS) {
        const r = ncp.parse(w);
        expect(r.case, `NounCaseParser yanlış böldü: ${w} -> ${r.stem}+${r.suffix}`).toBe('bare');
      }
    });

    it('AdverbDecompiler dudaksıl ünsüzlü yalın biçimleri bare bırakır', () => {
      for (const w of LABIAL_BARE_FORMS) {
        const r = adv.decompile(w);
        expect(r.type, `AdverbDecompiler yanlış böldü: ${w} -> ${r.stem}+${r.suffix}`).toBe('bare');
      }
    });

    it('InflectionHandler dudaksıl ünsüzleri -у / -уэ çekimi saymaz', () => {
      for (const w of LABIAL_BARE_FORMS) {
        const r = genericIH.analyze(w);
        expect(r.matched, `InflectionHandler yanlış böldü: ${w} -> ${r.base}`).toBe(false);
      }
    });

    it('MorphemeParser çok karakterli ünsüzleri tek tek karakterlere ve ADVERBIAL ekine bölmez', () => {
      const checks: Record<string, string[]> = {
        'гу': ['гу'],
        'ку': ['ку'],
        'кӀу': ['кӀу'],
        'ху': ['ху'],
        'гъу': ['гъу'],
        'хъу': ['хъу'],
        'къу': ['къу'],
        'кхъу': ['кхъу'],
        'Ӏу': ['Ӏу'],
        'пхъу': ['п', 'хъу'],
        'бгъу': ['б', 'гъу'],
        'шӀу': ['шӀу'],
        'тӀу': ['тӀу'],
        'пӀу': ['пӀу'],
        'гъуэ': ['гъу', 'э'],
        'кхъуэ': ['кхъу', 'э'],
      };
      for (const [w, expectedForms] of Object.entries(checks)) {
        const r = mp.parse(w);
        expect(r.morphemes.map((m) => m.form), `MorphemeParser: ${w}`).toEqual(expectedForms);
        expect(r.morphemes.some((m) => m.code === 'ADVERBIAL'), `Yanlış ADVERBIAL: ${w}`).toBe(false);
      }
    });

    it('grammar.ts stripStemFinalVowel tam dudaksıl ünsüz listesini korur', () => {
      for (const g of ['кхъу', 'ху', 'шӀу', 'шъу', 'жъу', 'тӀу', 'пӀу', 'щӀу', 'хьу', 'дзу', 'цӀу', 'гу', 'ку', 'кӀу', 'гъу', 'хъу', 'къу', 'Ӏу']) {
        expect(stripStemFinalVowel(g), `stripStemFinalVowel bozdu: ${g}`).toBe(g);
      }
    });

    it('MorphologyAnalyzer dudaksıl köklerde case:-у üretmez', () => {
      for (const w of ['гу', 'ку', 'кӀу', 'ху', 'гъу', 'хъу', 'къу', 'кхъу', 'Ӏу', 'цӀыху', 'гъуэгу', 'гъогу', 'чӀыгу', 'пхъу', 'Ӏуэху', 'шӀу', 'шъу', 'пӀу']) {
        const r = analyzer.analyze(w);
        const hasBogusCase = (r.morphemes || []).some((m) => m.type === 'case' && (m.morpheme === 'у' || m.morpheme === 'уэ'));
        expect(hasBogusCase, `Analyzer yanlış case(-у/-уэ): ${w} -> ${JSON.stringify(r.morphemes)}`).toBe(false);
      }
    });
  });

  // Grup 2: Pozitif türetim / çekim koruması
  describe('Grup 2: Gerçek çekim ve türetimler korunmalı', () => {
    it('дахэу -> дахэ + у (adverbial), дахэуэ -> дахэ + уэ (adverbial)', () => {
      const r1 = ncp.parse('дахэу');
      expect(r1.case).toBe('adverbial');
      expect(r1.stem).toBe('дахэ');
      expect(r1.suffix).toBe('у');

      const r2 = ncp.parse('дахэуэ');
      expect(r2.case).toBe('adverbial');
      expect(r2.stem).toBe('дахэ');
      expect(r2.suffix).toBe('уэ');
    });

    it('шакӀуэхэу (plural_adverbial), унэр/унэм/унэуэ ve гур/гум/гукӀэ korunur', () => {
      expect(ncp.parse('шакӀуэхэу').case).toBe('plural_adverbial');
      expect(ncp.parse('унэр')).toMatchObject({ case: 'nominative', stem: 'унэ', suffix: 'р' });
      expect(ncp.parse('унэм')).toMatchObject({ case: 'ergative', stem: 'унэ', suffix: 'м' });
      expect(ncp.parse('унэуэ')).toMatchObject({ case: 'adverbial', stem: 'унэ', suffix: 'уэ' });
      expect(ncp.parse('гур')).toMatchObject({ case: 'nominative', stem: 'гу', suffix: 'р' });
      expect(ncp.parse('гум')).toMatchObject({ case: 'ergative', stem: 'гу', suffix: 'м' });
      expect(ncp.parse('гукӀэ')).toMatchObject({ case: 'instrumental', stem: 'гу', suffix: 'кӀэ' });
      expect(ncp.parse('кӀуэр')).toMatchObject({ case: 'nominative', stem: 'кӀуэ', suffix: 'р' });
    });

    it('gerçek fiil türetim ve zincirleri korunur', () => {
      expect(vpd.parse('ӀукӀын').prefixes.map((p) => p.morpheme)).toEqual(['Ӏу']);
      expect(vpd.parse('Ӏухьэн').prefixes.map((p) => p.morpheme)).toEqual(['Ӏу']);
      expect(vpd.parse('Ӏуплъэн').prefixes.map((p) => p.morpheme)).toEqual(['Ӏу']);
      expect(vpd.parse('сыкӀуащ').prefixes.map((p) => p.morpheme)).toEqual(['сы']);
      expect(vpd.parse('къэкӀуащ').prefixes.map((p) => p.morpheme)).toEqual(['къэ']);
      expect(vpd.parse('къыбдэщӀын').prefixes.map((p) => p.morpheme)).toEqual(['къы', 'б', 'дэ']);
      expect(vpd.parse('узтемыкӀуэф').prefixes.map((p) => p.morpheme)).toEqual(['у', 'з', 'те', 'мы']);
      expect(analyzer.analyze('гъэсэгъуей').morphemes?.map((m) => m.morpheme)).toEqual(['гъэсэ', 'гъуей']);
      expect(analyzer.analyze('гъэсэгъуафӀэ').morphemes?.map((m) => m.morpheme)).toEqual(['гъэсэ', 'гъуафӀэ']);
    });
  });

  // Grup 3: VerbPrefixDecompiler sıkmalı ünsüzler, Ӏуэ koruması ve ADY/KBD ayrımı
  describe('Grup 3: Sıkmalı ünsüz (тӀ/фӀ/пӀ), Ӏуэ kökü ve ADY го-/чӀэ- preverbleri', () => {
    it('тӀу, тӀысын, тӀупщын, къытӀысын içinde тӀ sıkmalı digrafı bölünmez', () => {
      expect(vpd.parse('тӀу').prefixes).toEqual([]);
      expect(vpd.parse('тӀысын').prefixes).toEqual([]);
      expect(vpd.parse('тӀупщын').prefixes).toEqual([]);
      expect(vpd.parse('къытӀысын').prefixes.map((p) => p.morpheme)).toEqual(['къы']);
    });

    it('фӀэкӀын, фӀэщӀын, къыфӀэкӀын içinde фӀ digrafı bölünmez ve фӀэ- korunur', () => {
      expect(vpd.parse('фӀэкӀын').prefixes.map((p) => ({ m: p.morpheme, t: p.type }))).toEqual([
        { m: 'фӀэ', t: 'applicative' },
      ]);
      expect(vpd.parse('фӀэщӀын').prefixes.map((p) => ({ m: p.morpheme, t: p.type }))).toEqual([
        { m: 'фӀэ', t: 'applicative' },
      ]);
      expect(vpd.parse('къыфӀэкӀын').prefixes.map((p) => ({ m: p.morpheme, t: p.type }))).toEqual([
        { m: 'къы', t: 'directional' },
        { m: 'фӀэ', t: 'applicative' },
      ]);
    });

    it('къыпӀутын ve сыпӀун içinde пӀ digrafı bölünmez', () => {
      expect(vpd.parse('къыпӀутын').prefixes.map((p) => p.morpheme)).toEqual(['къы']);
      expect(vpd.parse('сыпӀун').prefixes.map((p) => p.morpheme)).toEqual(['сы']);
    });

    it('Ӏуэтэн ve Ӏуэху içinde Ӏу- yer öneki olarak ayrılmaz (Kumakhov 1989 gl4 s.245)', () => {
      expect(vpd.parse('Ӏуэтэн').prefixes).toEqual([]);
      expect(vpd.parse('Ӏуэху').prefixes).toEqual([]);
      expect(vpd.parse('Ӏотэн').prefixes).toEqual([]);
    });

    it('ADY го-/чӀэ- ile KBD гуэ-/щӀэ- preverbleri ayrı korunur, kökler birleştirilmez', () => {
      expect(vpd.parse('госын').prefixes.map((p) => p.morpheme)).toEqual(['го']);
      expect(vpd.parse('гуэсын').prefixes.map((p) => p.morpheme)).toEqual(['гуэ']);
      expect(vpd.parse('гощэн').prefixes.map((p) => p.morpheme)).toEqual(['го']);
      expect(vpd.parse('чӀэхьан').prefixes.map((p) => p.morpheme)).toEqual(['чӀэ']);
      expect(vpd.parse('щӀэхьэн').prefixes.map((p) => p.morpheme)).toEqual(['щӀэ']);

      // ADY/KBD yazım çiftleri aynı köke zorla birleştirilmez
      expect(analyzer.analyze('кӀон').root).toBe('кӀо');
      expect(analyzer.analyze('кӀуэн').root).toBe('кӀуэ');
      expect(analyzer.analyze('гъо').root).toBe('гъо');
      expect(analyzer.analyze('гъуэ').root).toBe('гъуэ');
      expect(analyzer.analyze('ко').root).toBe('ко');
      expect(analyzer.analyze('куэ').root).not.toBe('ко');
      // го-/гуэ- ayrı ADY/KBD preverbleri olarak korunur; ortak bağlı kök -сы (Kumakhov 1989 gl4 s.132) doğru bulunur
      const gosyn = analyzer.analyze('госын');
      const guesyn = analyzer.analyze('гуэсын');
      expect(gosyn.verbPrefixes?.prefixes.map((p) => p.morpheme)).toEqual(['го']);
      expect(guesyn.verbPrefixes?.prefixes.map((p) => p.morpheme)).toEqual(['гуэ']);
      expect(gosyn.root).toBe('сы');
      expect(guesyn.root).toBe('сы');
    });
  });

  // Grup 4: RootExtractor, RootClassifier, DictionaryProvider
  describe('Grup 4: RootExtractor, RootClassifier ve DictionaryProvider sınırları', () => {
    it('RootExtractor çok karakterli ünsüz ve tek karakterli prefix eşleşmesiyle yanlış kök döndürmez', () => {
      expect(re.extract('кӀу').rootId).not.toBe('R-K');
      expect(re.extract('Ӏотэн').rootId).not.toBe('R-IIE');
      expect(re.extract('Ӏуэтэн').rootId).toBe('R-UET');
    });

    it('RootClassifier нэпсы bileşiğini BOUND (-сы) olarak sınıflandırmaz', () => {
      expect(rc.classify('нэпсы').type).not.toBe('BOUND');
      expect(rc.classify('псы').type).toBe('STABLE');
      expect(rc.classify('сы').type).toBe('BOUND');
      expect(rc.classify('-сы').type).toBe('BOUND');
    });

    it('DictionaryProvider DEFAULT_CORE_ENTRIES kanonik lexemeIndex rootIds bilgisini gölgelemez', () => {
      const kEntry = dp.findEntry('кӀуэн');
      expect(kEntry?.rootIds?.length).toBeGreaterThan(0);
      const uEntry = dp.findEntry('унэ');
      expect(uEntry?.lexemeId).toBeTruthy();
      expect(analyzer.analyze('кӀуэн').rootId).toBe('R-KWA');
    });
  });
});
