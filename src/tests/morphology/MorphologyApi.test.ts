import { describe, it, expect } from 'vitest';
import { POST } from '../../../app/api/morphology/analyze/route';

describe('API Route /api/morphology/analyze E2E Test', () => {

  it('Tekil kelime analizi için doğru JSON yanıtı dönmelidir', async () => {
    const req = new Request('http://localhost:3000/api/morphology/analyze', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ word: 'цӀыхуныгъэ' }),
    });

    const response = await POST(req);
    expect(response.status).toBe(200);

    const data = await response.json();
    expect(data.word).toBe('цӀыхуныгъэ');
    expect(data.isMultiWord).toBe(false);
    expect(data.root).toBe('цӀыху');
  });

  it('Çoklu kelime/cümle sentaks analizi için ağaç ve dizilim verisi dönmelidir', async () => {
    const req = new Request('http://localhost:3000/api/morphology/analyze', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ word: 'щӀалэм унэшхуэр ищӀащ' }),
    });

    const response = await POST(req);
    expect(response.status).toBe(200);

    const data = await response.json();
    expect(data.isMultiWord).toBe(true);
    expect(data.syntax).toBeDefined();
    expect(data.syntax.structurePattern).toBe('ERG_SUBJ + OBJ + VERB');
    expect(data.syntax.tokens).toHaveLength(3);
  });

  it('Geçersiz veya boş isteklerde 400 hatası dönmelidir', async () => {
    const req = new Request('http://localhost:3000/api/morphology/analyze', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ word: '' }),
    });

    const response = await POST(req);
    expect(response.status).toBe(400);
  });

  it('Arkadiev inverse ve Wiki -12..+7 fiil çekimlerini (/api/morphology/analyze) ayrıştırmalıdır', async () => {
    const req = new Request('http://localhost:3000/api/morphology/analyze', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ word: 'къыбдэщӀын' }),
    });

    const response = await POST(req);
    expect(response.status).toBe(200);

    const data = await response.json();
    expect(data.lemmaPos).toBe('VERB');
    expect(data.prefixCount).toBe(3);
    expect(data.root).toBe('щӀы');

    const req2 = new Request('http://localhost:3000/api/morphology/analyze', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ word: 'сыхущӀыхьэркъым' }),
    });
    const data2 = await (await POST(req2)).json();
    expect(data2.lemmaPos).toBe('VERB');
    expect(data2.prefixCount).toBe(3);
    expect(data2.suffixCount).toBeGreaterThanOrEqual(2);
    expect(data2.root).toBe('хьэ');
  });

  it('M1A düzeltmelerini gerçek lexemes.json üzerinde (/api/morphology/analyze) doğrular', async () => {
    const analyzeWord = async (word: string) => {
      const req = new Request('http://localhost:3000/api/morphology/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ word }),
      });
      const res = await POST(req);
      expect(res.status).toBe(200);
      return res.json();
    };

    const ire = await analyzeWord('ирехъу');
    expect(ire.root).toBe('хъу');
    expect(ire.morphemes.map((m: any) => m.morpheme)).toEqual(['ире', 'хъу']);
    expect(ire.prefixCount).toBe(1);

    const iri = await analyzeWord('ирикӀуэн');
    expect(iri.root).toBe('кӀуэ');
    expect(iri.morphemes.map((m: any) => m.morpheme)).toEqual(['и', 'ри', 'кӀу', 'э', 'н']);
    expect(iri.morphemes[0].type).toBe('directional');
    expect(iri.morphemes[1].type).toBe('applicative');

    const zepq = await analyzeWord('зэпкъырыкӀын');
    expect(zepq.morphemes[0].morpheme).toBe('зэпкъыры');
    expect(zepq.morphemes[0].type).toBe('locative');
    expect(zepq.prefixCount).toBe(1);
    expect(zepq.suffixCount).toBe(2);

    const zentkh = await analyzeWord('зэнтхъ');
    expect(zentkh.lemmaPos).toBe('NOUN');
    expect(zentkh.prefixCount).toBe(0);
    expect(zentkh.suffixCount).toBe(0);
    expect(zentkh.morphemes.map((m: any) => m.morpheme)).toEqual(['зэнтхъ']);
  });

  // M2-F1 (MORPHOLOGY-M2-FIX-001): kanonik rootIds baglami olmayan heuristik
  // rootId atamalari (R-NUM 'и'/'sekiz', R-RY 'ры'/'evet', R-BZHYE gibi)
  // kesilmeli; kanonik kanit varsa rootId korunmali.
  it('M2-F1: yanlis pozitif rootId atamalarini kesmeli, kanonik baglantilari korumali', async () => {
    const analyzeWord = async (word: string) => {
      const req = new Request('http://localhost:3000/api/morphology/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ word }),
      });
      const res = await POST(req);
      expect(res.status).toBe(200);
      return res.json();
    };

    // ирикӀуэн: 'и' oneki yanlislikla R-NUM ('sekiz') bagliyordu; kelimenin
    // kendi lexeme kaydi (L-WIKT-KBD-31863) R-KWA'ya bagli — kanonik korunur.
    const iri = await analyzeWord('ирикӀуэн');
    expect(iri.rootId).toBe('R-KWA');
    expect(iri.root).toBe('кӀуэ');

    // пырыплъын: 'ры' oneki yanlislikla R-RY ('evet') bagliyordu; ancak
    // 7c7c997d/501b8a82 sonrasinda kanonik L-PLHYN ('плъын') R-LA_1 tasidigi icin
    // analizor bu kanonik koku dondurur. R-RY yanlis pozitif kesimi korunur.
    const pyry = await analyzeWord('пырыплъын');
    expect(pyry.rootId).not.toBe('R-RY');

    // Kanonik karsiligi olmayan 'пыры-' + 'ры' orneginde rootId uretilmez.
    const pyryUnattested = await analyzeWord('пырытхъын');
    expect(pyryUnattested.rootId).toBeNull();

    // зэнтхъ: heuristik R-BZHYE ('бжьэ') baglantisina karsi kanonik kanit yok.
    const zentkh2 = await analyzeWord('зэнтхъ');
    expect(zentkh2.rootId).toBeNull();
  });

  // M2-F2: sahte 'цӀыху' kok fallback'i kaldirildi — bilinmeyen sozcuklerde
  // uydurma kok degeri uretilmez.
  it('M2-F2: bilinmeyen sozcuk icin uydurma kok uretmemeli', async () => {
    const req = new Request('http://localhost:3000/api/morphology/analyze', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ word: 'къхьэмэрыпщтӀыгъэжь' }),
    });
    const data = await (await POST(req)).json();
    expect(data.root).not.toBe('цӀыху');
    expect(data.rootId).toBeNull();
  });

  // M2-F3: sozluk POS'u (dictionaryPos) ile analiz POS'u (analysisPos)
  // ayri alanlarda donmeli; lemmaPos geriye uyumluluk icin korunmali.
  it('M2-F3: dictionaryPos ile analysisPos ayimini ve lemmaPos uyumlulugunu saglamali', async () => {
    const req = new Request('http://localhost:3000/api/morphology/analyze', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ word: 'ирехъу' }),
    });
    const data = await (await POST(req)).json();
    // Sozlukte 'хъу' isim (noun), morfolojik analiz fiil (verb) diyor.
    expect(data.analysisPos).toBe('verb');
    expect(data.dictionaryPos).toBe('noun');
    // Geriye uyumluluk: lemmaPos analiz POS'unu buyuk harfle tasimaya devam eder.
    expect(data.lemmaPos).toBe('VERB');
  });

});