/**
 * AG-DICT-M3-CURATION-027 / AG-DICT-M3-UNBLOCK-028
 * 6 kalıcı M3 regresyon testi (sabit 373 / 12 sayaçları KULLANILMAZ).
 */
import fs from 'node:fs';
import path from 'node:path';
import { describe, it, expect } from 'vitest';
import morphemesV1 from '../../../../public/data/linguistic/morphemes.json';
import morphemesV2 from '../../../../public/data/linguistic/morphemes_v2.json';
import wordFamiliesData from '../../../../public/data/linguistic/word_families.json';

type AnyRec = Record<string, unknown>;
const v1 = morphemesV1 as unknown as AnyRec[];
const v2 = morphemesV2 as unknown as AnyRec[];
const lexemes = JSON.parse(
  fs.readFileSync(path.join(process.cwd(), 'public', 'data', 'linguistic', 'lexemes.json'), 'utf-8'),
) as AnyRec[];
const wordFamilies = (
  Array.isArray(wordFamiliesData)
    ? wordFamiliesData
    : Object.values(wordFamiliesData as Record<string, unknown>)
) as AnyRec[];

const VALID_ROLES = new Set([
  'inflectional',
  'derivational',
  'lexical_root',
  'lexical_word',
  'compound_prefix',
  'unclassified',
]);
const VALID_ATTACHMENTS = new Set([
  'prefix',
  'suffix',
  'infix',
  'circumfix',
  'free',
  'unspecified',
]);

function normPalochkaLowerFirst(s: string): string {
  return s
    .trim()
    .toLowerCase()
    .replace(/\u04cf/g, '\u04c0')
    .replace(/\u0456/g, '\u04c0')
    .replace(/\u0406/g, '\u04c0')
    .replace(/^[- ]+|[- ]+$/g, '');
}

describe('AG-DICT-M3-CURATION-027: Kalıcı M3 regresyon testleri', () => {
  it('1) Morfem ID benzersizliği ve referans bütünlüğü (V1, V2, lexemes.derivation, word_families, exampleLexemeIds)', () => {
    const v1Ids = v1.map((r) => String(r.id));
    expect(new Set(v1Ids).size).toBe(v1Ids.length);
    const v1IdSet = new Set(v1Ids);

    const v2Keys = v2.map((r) => String(r.id ?? `NULL:${r.legacyId}`));
    expect(new Set(v2Keys).size).toBe(v2Keys.length);

    const lexIdSet = new Set(lexemes.map((l) => String(l.id)));

    const brokenDerivation: Array<{ lex: string; mid: string }> = [];
    for (const l of lexemes) {
      const deriv = l.derivation as { morphemeIds?: string[] } | undefined;
      for (const mid of deriv?.morphemeIds ?? []) {
        if (!v1IdSet.has(mid)) {
          brokenDerivation.push({ lex: String(l.id), mid });
        }
      }
    }
    expect(brokenDerivation).toEqual([]);

    const brokenWf: Array<{ wf: string; mid: string }> = [];
    for (const w of wordFamilies) {
      for (const mid of (w.morphemeIds as string[] | undefined) ?? []) {
        if (!v1IdSet.has(mid)) {
          brokenWf.push({ wf: String(w.id), mid });
        }
      }
    }
    expect(brokenWf).toEqual([]);

    const brokenExamples: Array<{ m: string; eid: string }> = [];
    for (const m of v1) {
      for (const eid of (m.exampleLexemeIds as string[] | undefined) ?? []) {
        if (!lexIdSet.has(eid)) {
          brokenExamples.push({ m: String(m.id), eid });
        }
      }
    }
    expect(brokenExamples).toEqual([]);
  });

  it('2) attachment / role şema geçerliliği (ters önek/sonek ve serbest isim sınıflandırma regresyonları)', () => {
    for (const rec of v2) {
      if (rec.role !== undefined) {
        expect(VALID_ROLES.has(String(rec.role))).toBe(true);
      }
      if (rec.attachment !== undefined) {
        expect(VALID_ATTACHMENTS.has(String(rec.attachment))).toBe(true);
      }
      const gloss = String(rec.gloss ?? '').toLowerCase();
      if (gloss.includes('birleşik yön öneki')) {
        expect(rec.attachment).toBe('prefix');
      }
    }

    const byKey = new Map<string, AnyRec>(
      v2.map((r) => [String(r.id ?? r.legacyId), r]),
    );

    for (const id of ['M-KYDE', 'M-KHERY', 'M-1URY']) {
      const rec = byKey.get(id);
      expect(rec?.attachment).toBe('prefix');
      expect(rec?.role).toBe('compound_prefix');
    }

    for (const id of ['M-SE', 'M-MY']) {
      const rec = byKey.get(id);
      expect(rec?.role).toBe('lexical_word');
      expect(rec?.attachment).toBe('free');
      expect(rec?.autonomy).toBe('free');
    }

    for (const id of [
      'M-TKHALE', 'M-KKHU', 'M-TY', 'M-BU', 'M-VU', 'M-GUAL',
      'M-KKHE', 'M-L1E', 'M-P1UE', 'M-KHUSHYSHE', 'M-NY', 'M-PY',
      'M-KEY', 'M-TSUAKHUE',
    ]) {
      expect(byKey.get(id)?.role).toBe('lexical_root');
    }
  });

  it('3) Atomik morfem / birleşik önek ayrımı (21 bileşik preverb compound_prefix kalır)', () => {
    const byKey = new Map<string, AnyRec>(
      v2.map((r) => [String(r.id ?? r.legacyId), r]),
    );
    const composites = [
      'M-KYDE', 'M-KHERY', 'M-1URY',
      'M-K1ERY', 'M-BGHEDE', 'M-ZHEDE', 'M-ZERY', 'M-ZEBGYRY', 'M-ZYDE',
      'M-K1ELY', 'M-PKHYRY', 'M-SHCH1ERY', 'M-GURY', 'M-PERY', 'M-BGHURY',
      'M-SHCHHERY', 'M-PKYRY', 'M-KUETS1YRY', 'M-ZEKHE', 'M-ZEPY', 'M-KYE',
    ];
    for (const id of composites) {
      const rec = byKey.get(id);
      expect(rec).toBeDefined();
      expect(rec?.role).toBe('compound_prefix');
      expect(rec?.autonomy).toBe('bound');
    }

    const atomicTier1 = [
      'M-GHEN-MOOD', 'M-RET-OPT', 'M-TEMI-CONC', 'M-GHA-PAST',
      'M-YE-DAT', 'M-MY-NEG', 'M-PY-PREV', 'M-SH1E-PREV',
      'M-A-PERF', 'M-KE-QNEG', 'M-T-IMPF',
    ];
    for (const id of atomicTier1) {
      const rec = byKey.get(id);
      expect(rec).toBeDefined();
      expect(rec?.idStatus).toBe('CONFIRMED');
      expect(rec?.role).toBe('inflectional');
      expect(rec?.autonomy).toBe('bound');
    }
  });

  it('4) Allomorf tekilliği ve Unicode palochka normalizasyon sırası (.toLowerCase() -> U+04CF→U+04C0)', () => {
    for (const rec of v2) {
      const alloms = (rec.allomorphs as Array<{ surfaceForm?: string }> | undefined) ?? [];
      const forms = alloms.map((a) => String(a.surfaceForm ?? ''));
      expect(new Set(forms).size).toBe(forms.length);
    }

    // Regresyon: Python/JS'te 'Ӏ'.toLowerCase() === 'ӏ' (U+04CF) olduğundan
    // .toLowerCase() sonrası U+04CF -> U+04C0 dönüşümü eşdeğerliği korumalıdır.
    expect(normPalochkaLowerFirst('кӀуэ')).toBe(normPalochkaLowerFirst('кӏуэ'));
    expect(normPalochkaLowerFirst('щӀэ-')).toBe(normPalochkaLowerFirst('щӏэ'));
  });

  it('5) Root / Morpheme eşseslilik ve R-GE HOLD izolasyonu', () => {
    const byKey = new Map<string, AnyRec>(
      v2.map((r) => [String(r.id ?? r.legacyId), r]),
    );
    const rGe = byKey.get('R-GE');
    expect(rGe).toBeDefined();
    expect(rGe?.idStatus).toBe('HOLD');
    expect(rGe?.id).toBeNull();
    expect(rGe?.proposedId).toBeNull();
    expect(rGe?.equivalenceStatus).toBe('UNVERIFIED');

    // Eşsesli çiftler pozisyon veya rol bakımından ayrık olmalıdır
    const pairs: Array<[string, string]> = [
      ['M-MY', 'M-MY-NEG'],
      ['M-PY', 'M-PY-PREV'],
      ['M-SH1E', 'M-SH1E-PREV'],
      ['M-KE', 'M-KE-QNEG'],
    ];
    for (const [aId, bId] of pairs) {
      const a = byKey.get(aId)!;
      const b = byKey.get(bId)!;
      expect(a).toBeDefined();
      expect(b).toBeDefined();
      const disjoint = a.attachment !== b.attachment || a.role !== b.role;
      expect(disjoint).toBe(true);
    }
  });

  it('6) M3 canlı entegrasyonu NO-GO kilidi (çalışma zamanı analizörleri morphemes_v2.json import etmez)', () => {
    const root = path.resolve(__dirname, '../../../../');
    const runtimeFiles = [
      'src/domain/morphology/MorphologyAnalyzer.ts',
      'src/domain/morphology/VerbPrefixDecompiler.ts',
      'src/domain/morphology/VerbSuffixDecompiler.ts',
    ];
    for (const rel of runtimeFiles) {
      const content = fs.readFileSync(path.join(root, rel), 'utf-8');
      expect(content).not.toContain('morphemes_v2');
    }
  });
});
