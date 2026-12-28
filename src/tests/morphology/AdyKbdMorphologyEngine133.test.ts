import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { MorphologyAnalyzer } from '@/domain/morphology/MorphologyAnalyzer';
import { DictionaryProvider } from '@/domain/morphology/DictionaryProvider';
import { VerbPrefixDecompiler } from '@/domain/morphology/VerbPrefixDecompiler';
import { VerbSuffixDecompiler } from '@/domain/morphology/VerbSuffixDecompiler';
import { PossessiveParser } from '@/domain/morphology/PossessiveParser';
import { NominalDerivationDecompiler } from '@/domain/morphology/NominalDerivationDecompiler';
import { NounCaseParser } from '@/domain/morphology/NounCaseParser';
import { MorphemeParser } from '@/domain/morphology/MorphemeParser';
import {
  detectOrthographicDialect,
  generateStemAlternationCandidates,
} from '@/domain/morphology/utils/phonology';
import { POST } from '../../../app/api/morphology/analyze/route';

const LING_DIR = path.join(process.cwd(), 'public', 'data', 'linguistic');
const lexemes = JSON.parse(fs.readFileSync(path.join(LING_DIR, 'lexemes.json'), 'utf-8'));
const roots = JSON.parse(fs.readFileSync(path.join(LING_DIR, 'roots.json'), 'utf-8'));

const provider = new DictionaryProvider();
provider.loadLexemes(lexemes);
const realAnalyzer = new MorphologyAnalyzer(provider, roots, lexemes);

describe('AG-DICT-133 — ADY & KBD Morfoloji Motoru Tamamlanma Regresyon Testleri', () => {
  describe('1) Fonolojik gövde dönüşümleri ve lehçe imzası', () => {
    it('ortografik lehçe imzasını doğru belirler', () => {
      expect(detectOrthographicDialect('щӀалэ')).toBe('KBD');
      expect(detectOrthographicDialect('кхъуэ')).toBe('KBD');
      expect(detectOrthographicDialect('фӀэкӀын')).toBe('KBD');
      expect(detectOrthographicDialect('чӀэлъэшъон')).toBe('ADY');
      expect(detectOrthographicDialect('бзэгужъый')).toBe('ADY');
      expect(detectOrthographicDialect('унэ')).toBe('UNDETERMINED');
    });

    it('apokop, dudaksıllaşma ve vurgu öncesi ünlü daralması adaylarını üretir', () => {
      const ku = generateStemAlternationCandidates('кӀу').map((c) => c.candidate);
      expect(ku).toContain('кӀуэ');
      expect(ku).toContain('кӀо');

      const dex = generateStemAlternationCandidates('дэх').map((c) => c.candidate);
      expect(dex).toContain('дахэ');

      const kel = generateStemAlternationCandidates('кӀэл').map((c) => c.candidate);
      expect(kel).toContain('кӀалэ');
    });
  });

  describe('2) ADY sonlu fiil çekimi ve preverb çözümlemeleri', () => {
    const vpd = new VerbPrefixDecompiler();
    const vsd = new VerbSuffixDecompiler();

    it('сыкӀуагъэ: 1SG + кӀу + ADY geçmiş -агъэ', () => {
      const r = realAnalyzer.analyze('сыкӀуагъэ');
      expect(r.source).toBe('verb');
      expect(r.morphemes?.map((m) => m.morpheme)).toEqual(['сы', 'кӀу', 'агъэ']);
      expect(r.isVerified).toBe(true);
      expect(r.evidence.some((e) => e.sourceRef.includes('Rogava'))).toBe(true);
    });

    it('кӀуагъэп: ADY bileşik geçmiş olumsuz -агъэ + -п', () => {
      const r = vsd.parse('кӀуагъэп');
      expect(r.stem).toBe('кӀу');
      expect(r.suffixes.map((s) => s.morpheme)).toEqual(['агъэ', 'п']);
      expect(r.suffixes[1].type).toBe('negative');
    });

    it('сыкӀорэп: 1SG + кӀо + ADY dinamik -рэ + olumsuz -п', () => {
      const r = realAnalyzer.analyze('сыкӀорэп');
      expect(r.source).toBe('verb');
      expect(r.morphemes?.map((m) => m.morpheme)).toEqual(['сы', 'кӀо', 'рэ', 'п']);
    });

    it('кӀощт ve сыкӀощтэп: ADY gelecek -щт ve olumsuz -эп', () => {
      const f = vsd.parse('кӀощт');
      expect(f.stem).toBe('кӀо');
      expect(f.suffixes[0].morpheme).toBe('щт');
      expect(f.suffixes[0].type).toBe('future_tense');

      const fn = realAnalyzer.analyze('сыкӀощтэп');
      expect(fn.source).toBe('verb');
      expect(fn.morphemes?.map((m) => m.morpheme)).toEqual(['сы', 'кӀо', 'щт', 'эп']);
    });

    it('ышӀыгъ, шъукӀуагъ, сыкӀошъугъ, сыкӀуагъот', () => {
      const r1 = realAnalyzer.analyze('ышӀыгъ');
      expect(r1.source).toBe('verb');
      expect(r1.morphemes?.map((m) => m.morpheme)).toEqual(['ы', 'шӀы', 'гъ']);

      const r2 = realAnalyzer.analyze('шъукӀуагъ');
      expect(r2.source).toBe('verb');
      expect(r2.morphemes?.map((m) => m.morpheme)).toEqual(['шъу', 'кӀу', 'агъ']);

      const r3 = realAnalyzer.analyze('сыкӀошъугъ');
      expect(r3.source).toBe('verb');
      expect(r3.morphemes?.map((m) => m.morpheme)).toEqual(['сы', 'кӀо', 'шъу', 'гъ']);

      const r4 = realAnalyzer.analyze('сыкӀуагъот');
      expect(r4.source).toBe('verb');
      expect(r4.morphemes?.map((m) => m.morpheme)).toEqual(['сы', 'кӀуа', 'гъот']);
    });

    it('dinamik şimdiki zaman: KBD сокӀуэ/макӀуэ ve ADY сэкӀо/макӀо', () => {
      for (const w of ['сокӀуэ', 'макӀуэ', 'сэкӀо', 'макӀо']) {
        const r = realAnalyzer.analyze(w);
        expect(r.source, w).toBe('verb');
        expect(r.prefixCount, w).toBe(1);
        expect(r.morphemes?.[0].type, w).toBe('person');
      }
    });

    it('ADY/KBD preverbler: зэдэлэжьэн, зэгуэдэн, чӀэлъэшъон, готын, шӀокӀын, къосын, хэблыхьан', () => {
      expect(vpd.parse('зэдэлэжьэн').prefixes.map((p) => p.morpheme)).toEqual(['зэдэ']);
      expect(vpd.parse('зэгуэдэн').prefixes.map((p) => p.morpheme)).toEqual(['зэгуэ']);
      expect(vpd.parse('чӀэлъэшъон').prefixes.map((p) => p.morpheme)).toEqual(['чӀэ']);
      expect(vpd.parse('готын').prefixes.map((p) => p.morpheme)).toEqual(['го']);
      expect(vpd.parse('шӀокӀын').prefixes.map((p) => p.morpheme)).toEqual(['шӀо']);
      expect(vpd.parse('къосын').prefixes.map((p) => p.morpheme)).toEqual(['къо']);

      const inf = realAnalyzer.analyze('хэблыхьан');
      expect(inf.source).toBe('verb');
      expect(inf.morphemes?.some((m) => m.type === 'infinitive' && m.morpheme === 'н')).toBe(true);
    });

    it('kök sonundaki ф/шъу yanlış yeterlilik eki olarak bölünmez (щылъэфын, щылъэшъун)', () => {
      const kbd = realAnalyzer.analyze('щылъэфын');
      expect(kbd.morphemes?.some((m) => m.type === 'modal' && m.morpheme === 'ф')).toBe(false);

      const ady = realAnalyzer.analyze('щылъэшъун');
      expect(ady.morphemes?.some((m) => m.type === 'modal' && m.morpheme === 'шъу')).toBe(false);
    });
  });

  describe('3) ADY/KBD iyelik, hal ve isim türetme', () => {
    const pp = new PossessiveParser();
    const nd = new NominalDerivationDecompiler();
    const ncp = new NounCaseParser();

    it('iyelik önekleri: диунэ (KBD 1PL), тиунэ (ADY 1PL), шъуиунэ (ADY 2PL), ыгу/ышъхьэ (ADY 3SG)', () => {
      expect(pp.parse('диунэ').possessive?.person).toBe('1PL');
      expect(pp.parse('диунэ').possessive?.dialect).toBe('KBD');
      expect(pp.parse('тиунэ').possessive?.person).toBe('1PL');
      expect(pp.parse('тиунэ').possessive?.dialect).toBe('ADY');
      expect(pp.parse('шъуиунэ').possessive?.person).toBe('2PL');
      expect(pp.parse('шъуиунэ').possessive?.dialect).toBe('ADY');

      // ышъхьэ ("onun başı"): ADY 3SG iyelik öneki ы- + шъхьэ (isim)
      const yshhe = realAnalyzer.analyze('ышъхьэ');
      expect(yshhe.source).toBe('noun');
      expect(yshhe.possessive?.prefix).toBe('ы');
      expect(yshhe.possessive?.person).toBe('3SG');
      expect(yshhe.detectedDialect).toBe('ADY');

      // ыгу kanonik veride ADY fiil ('üzülmek, gücenmek', ADY-110-0756) olduğundan fiil olarak korunur
      const ygu = realAnalyzer.analyze('ыгу');
      expect(ygu.source).toBe('verb');
      expect(ygu.isVerified).toBe(true);
    });

    it('türetim ekleri: -шхо, -жъый, -жьей, -ншэ, -нчъэ, -акӀуэ, -акӀо, -алъэ, -алъ', () => {
      expect(nd.parse('мэхьанэшхо').derivationType).toBe('magnificative');
      expect(nd.parse('бзэгужъый').derivationType).toBe('diminutive');
      expect(nd.parse('цӀыкӀужьей').derivationType).toBe('diminutive');
      expect(nd.parse('акъылыншэ').derivationType).toBe('caritive');
      expect(nd.parse('псэнчъэ').derivationType).toBe('caritive');
      expect(nd.parse('еджакӀуэ').derivationType).toBe('agentive');
      expect(nd.parse('еджакӀо').derivationType).toBe('agentive');
      expect(nd.parse('ахъшалъэ').derivationType).toBe('locative_container');
      expect(nd.parse('ахъщалъ').derivationType).toBe('locative_container');
    });

    it('ADY -хэмчӀэ hal eki ve -гъуай/-гъошӀу / -пӀэ / -гъуэ / -агъ sözlük doğrulamalı kapılar', () => {
      const nc = ncp.parse('унэхэмчӀэ');
      expect(nc.case).toBe('plural_instrumental');
      expect(nc.dialect).toBe('ADY');

      const dekh = realAnalyzer.analyze('дэхагъ');
      expect(dekh.source).toBe('noun');
      expect(dekh.root).toBe('дахэ');
      expect(dekh.morphemes?.some((m) => m.morpheme === 'агъ' && m.type === 'derivation')).toBe(true);

      const kel = realAnalyzer.analyze('кӀэлагъ');
      expect(kel.source).toBe('noun');
      expect(kel.root).toBe('кӀалэ');

      const place = realAnalyzer.analyze('еджапӀэ');
      expect(place.source).toBe('noun');
      expect(place.morphemes?.some((m) => m.morpheme === 'пӀэ' && m.type === 'derivation')).toBe(true);

      const mp = new MorphemeParser([]);
      const parsed = mp.parse('шъуиунэхэмчӀэ', ['унэ']);
      expect(parsed.morphemes.some((m) => m.form === 'шъуи' && m.dialect === 'ADY')).toBe(true);
      expect(parsed.morphemes.some((m) => m.form === 'чӀэ' && m.dialect === 'ADY')).toBe(true);
    });
  });

  describe('4) Belirsizlik, sahte kök engeli ve API kanıt bütünlüğü', () => {
    it('isimler dinamik fiil veya ADY geçmiş zaman olarak yanlış bölünmez', () => {
      for (const noun of ['мазэ', 'мафэ', 'мэз', 'созрэщ', 'ерагъ', 'цӀыхуныгъэ', 'зэнтхъ']) {
        const r = realAnalyzer.analyze(noun);
        expect(r.source, noun).not.toBe('verb');
      }
    });

    it('bilinmeyen / uydurma biçimlerde UNVERIFIED döner ve sahte kök/rootId üretmez', () => {
      for (const unk of ['къхьэмэрыпщтӀыгъэжь', 'xyzabc']) {
        const r = realAnalyzer.analyze(unk);
        expect(r.rootId, unk).toBeNull();
        expect(r.isVerified, unk).toBe(false);
        expect(r.confidenceLevel, unk).toBe('UNVERIFIED');
        expect(r.confidence, unk).toBeLessThan(0.5);
        expect(r.evidence.some((e) => e.category === 'guard'), unk).toBe(true);
      }
    });

    it('/api/morphology/analyze güven düzeyi, lehçe imzası ve akademik kaynak kanıtını döndürür', async () => {
      const req = new Request('http://localhost:3000/api/morphology/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ word: 'сыкӀуагъэ' }),
      });
      const res = await POST(req);
      expect(res.status).toBe(200);
      const data = await res.json();
      expect(data.confidenceLevel).toBe('HIGH');
      expect(data.isVerified).toBe(true);
      expect(data.detectedDialect).toBeDefined();
      expect(Array.isArray(data.evidence)).toBe(true);
      expect(data.evidence.length).toBeGreaterThan(0);
      expect(data.evidence.some((e: any) => String(e.sourceRef).includes('Rogava'))).toBe(true);
    });
  });
});
