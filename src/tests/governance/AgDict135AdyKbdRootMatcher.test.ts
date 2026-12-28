import { describe, expect, it } from 'vitest';
import {
  buildCandidateIndexes,
  containsAtGraphemeBoundary,
  decideLexeme,
  evaluateCandidate,
  generateCandidates,
  isBlockedRoot,
  isShortRoot,
  meaningFieldsOverlap,
  normalizeMatchForm,
  type MatchLexeme,
  type MatchRoot,
  type MatchWordFamily,
} from '@/lib/linguistic/adyKbdRootMatcher';

const ROOTS: MatchRoot[] = [
  { id: 'R-UDZ', form: 'удз', primaryMeaning: 'ot' },
  { id: 'R-ZAU', form: 'зауэ', primaryMeaning: 'savaş' },
  { id: 'R-KA', form: 'къару', primaryMeaning: 'güç' },
  { id: 'R-GU', form: 'гу', primaryMeaning: 'kalp' },
  { id: 'R-TKH', form: 'тх', primaryMeaning: 'yazmak' },
  { id: 'R-HOM1', form: 'бажэ', primaryMeaning: 'tilki' },
  { id: 'R-HOM2', form: 'бажэ', primaryMeaning: 'eğilme' },
];

const FAMILIES: MatchWordFamily[] = [
  { id: 'WF-UDZ', rootId: 'R-UDZ', rootForm: 'удз', conceptIds: ['C-OT'], lexemeIds: [] },
  { id: 'WF-ZAU', rootId: 'R-ZAU', rootForm: 'зауэ', conceptIds: ['C-WAR'], lexemeIds: [] },
  { id: 'WF-KA', rootId: 'R-KA', rootForm: 'къару', conceptIds: ['C-STRENGTH'], lexemeIds: [] },
  { id: 'WF-TKH', rootId: 'R-TKH', rootForm: 'тх', conceptIds: ['C-WRITE'], lexemeIds: [] },
  { id: 'WF-HOM1', rootId: 'R-HOM1', rootForm: 'бажэ', conceptIds: ['C-FOX'], lexemeIds: [] },
  { id: 'WF-HOM2', rootId: 'R-HOM2', rootForm: 'бажэ', conceptIds: ['C-BEND'], lexemeIds: [] },
];

function ady(over: Partial<MatchLexeme> & { id: string; form: string }): MatchLexeme {
  return { dialect: 'ADY', translations: { tr: '' }, sources: [], ...over };
}
function kbd(over: Partial<MatchLexeme> & { id: string; form: string }): MatchLexeme {
  return { dialect: 'KBD', translations: { tr: '' }, sources: [], ...over };
}

const ATTESTED = {
  adyAttested: true,
  adySourceNames: ['Huvaj'],
  kbdAttested: true,
  kbdSourceNames: ['KBD Sozluk'],
  rootMorphemeAttested: false,
  rootMorphemeEvidence: null,
};

describe('AG-DICT-135 ADY-KBD root matcher', () => {
  it('1) satir sirasi degistiginde ayni Lexeme ID eslesmesi uretilir', () => {
    const lexemes: MatchLexeme[] = [
      ady({ id: 'L-ADY-A', form: 'уцы', translations: { tr: 'bitki' }, conceptId: 'C-OT' }),
      kbd({ id: 'L-KBD-Z', form: 'удз', rootId: 'R-UDZ', wordFamilyId: 'WF-UDZ', translations: { tr: 'bitki' }, conceptId: 'C-OT' }),
      kbd({ id: 'L-KBD-B', form: 'удз', rootId: 'R-UDZ', wordFamilyId: 'WF-UDZ', translations: { tr: 'bitki' }, conceptId: 'C-OT' }),
    ];
    const idx1 = buildCandidateIndexes(lexemes, ROOTS, FAMILIES);
    const idx2 = buildCandidateIndexes([...lexemes].reverse(), ROOTS, FAMILIES);
    const convert = () => 'удз';
    const c1 = generateCandidates(lexemes[0], idx1, convert);
    const c2 = generateCandidates(lexemes[0], idx2, convert);
    expect(c1.map((c) => c.kbdLexemeId)).toEqual(['L-KBD-B', 'L-KBD-Z']);
    expect(c2.map((c) => c.kbdLexemeId)).toEqual(c1.map((c) => c.kbdLexemeId));
    expect(c2.map((c) => c.kbdRootId)).toEqual(c1.map((c) => c.kbdRootId));
  });

  it('2) Ӏ/ӏ/1 normalizasyonu karsilastirmada esitler, canonical formu degistirmez', () => {
    expect(normalizeMatchForm('тхьэкӏумэ')).toBe(normalizeMatchForm('тхьэкӀумэ'));
    expect(normalizeMatchForm('тхьэк1умэ')).toBe(normalizeMatchForm('ТХЬЭКӀУМЭ'));
    const raw = 'тхьэкӀумэ';
    expect(normalizeMatchForm(raw)).toBe(normalizeMatchForm(raw));
    expect(raw).toBe('тхьэкӀумэ');
  });

  it('3) yanlis pozitif reddedilir: anlam uyusmazligi formal eslesmeyi REVIEW yapar, anlamsiz yaklasma REJECTED olur', () => {
    const adyLex = ady({ id: 'L-ADY-X', form: 'пщыгъо', translations: { tr: 'ikindi vakti' } });
    const kbdLex = kbd({
      id: 'L-KBD-X', form: 'пщыгъуэ', rootId: 'R-PSH', wordFamilyId: 'WF-PSH',
      translations: { tr: 'beylik' },
    });
    const idx = buildCandidateIndexes([adyLex, kbdLex], [...ROOTS, { id: 'R-PSH', form: 'пщы' }], [
      ...FAMILIES, { id: 'WF-PSH', rootId: 'R-PSH', rootForm: 'пщы', conceptIds: ['C-BEY'], lexemeIds: [] },
    ]);
    const cands = generateCandidates(adyLex, idx, () => 'пщыгъуэ');
    expect(cands.length).toBe(1);
    const v = evaluateCandidate(cands[0], ATTESTED);
    expect(v.decision).toBe('REVIEW');
    expect(v.reasonCodes).toContain('FORM_IDENTITY_MEANING_CONFLICT');

    const far = ady({ id: 'L-ADY-Y', form: 'къарыу', translations: { tr: 'güç' } });
    const near = kbd({ id: 'L-KBD-Y', form: 'къару', rootId: 'R-KA', wordFamilyId: 'WF-KA', translations: { tr: 'güç' }, conceptId: 'C-STRENGTH' });
    const idx2 = buildCandidateIndexes([far, near], ROOTS, FAMILIES);
    const c2 = generateCandidates(far, idx2, () => 'къарыу');
    expect(c2[0].signals).toContain('MEANING_SIMILARITY');
    expect(evaluateCandidate(c2[0], ATTESTED).decision).not.toBe('VERIFIED_ROOT');
  });

  it('4) esseli Root ayrimi: ayni formlu iki Root REVIEW uretir', () => {
    const adyLex = ady({ id: 'L-ADY-H', form: 'бадзэ', translations: { tr: 'tilki' } });
    const kbdLex = kbd({ id: 'L-KBD-H', form: 'бажэ', rootId: 'R-HOM1', wordFamilyId: 'WF-HOM1', translations: { tr: 'tilki' } });
    const idx = buildCandidateIndexes([adyLex, kbdLex], ROOTS, FAMILIES);
    const cands = generateCandidates(adyLex, idx, () => 'бажэ');
    expect(cands[0].homonymRootIds).toEqual(['R-HOM1', 'R-HOM2']);
    const v = evaluateCandidate(cands[0], ATTESTED);
    expect(v.decision).toBe('REVIEW');
    expect(v.reasonCodes).toContain('HOMONYM_ROOT_FORM');
  });

  it('5) ADY/KBD lehce kimlikleri korunur: ADY hedef lexeme aday olmaz, aday kbdDialect KBD kalir', () => {
    const adyLex = ady({ id: 'L-ADY-D', form: 'уцы', translations: { tr: 'bitki' }, conceptId: 'C-OT' });
    const otherAdy = ady({ id: 'L-ADY-D2', form: 'удз', rootId: 'R-UDZ', wordFamilyId: 'WF-UDZ', translations: { tr: 'bitki' } });
    const kbdLex = kbd({ id: 'L-KBD-D', form: 'удз', rootId: 'R-UDZ', wordFamilyId: 'WF-UDZ', translations: { tr: 'bitki' }, conceptId: 'C-OT' });
    const idx = buildCandidateIndexes([adyLex, otherAdy, kbdLex], ROOTS, FAMILIES);
    const cands = generateCandidates(adyLex, idx, () => 'удз');
    expect(cands.map((c) => c.kbdLexemeId)).toEqual(['L-KBD-D']);
    expect(cands[0].kbdDialect).toBe('KBD');
    expect(adyLex.dialect).toBe('ADY');
  });

  it('6) coklu KBD adaylari korunur ve sirali degerlendirilir', () => {
    const adyLex = ady({ id: 'L-ADY-M', form: 'уцы', translations: { tr: 'bitki' }, conceptId: 'C-OT' });
    const k1 = kbd({ id: 'L-KBD-M1', form: 'удз', rootId: 'R-UDZ', wordFamilyId: 'WF-UDZ', translations: { tr: 'bitki' }, conceptId: 'C-OT' });
    const k2 = kbd({ id: 'L-KBD-M2', form: 'удз', rootId: 'R-UDZ', wordFamilyId: 'WF-UDZ', translations: { tr: 'bitki' } });
    const idx = buildCandidateIndexes([adyLex, k1, k2], ROOTS, FAMILIES);
    const cands = generateCandidates(adyLex, idx, () => 'удз');
    expect(cands.length).toBe(2);
    const decided = decideLexeme(
      adyLex.id,
      cands.map((candidate) => ({ candidate, verdict: evaluateCandidate(candidate, ATTESTED) })),
    );
    expect(decided.candidateCount).toBe(2);
    expect(decided.decision).toBe('VERIFIED_FAMILY');
    expect(decided.selectedCandidate?.kbdLexemeId).toBe('L-KBD-M1');
  });

  it('7) R-GU / gu etimoloji sablonu engeli: aday REJECTED olur', () => {
    expect(isBlockedRoot('R-GU')).toBe(true);
    expect(isBlockedRoot('R-UDZ')).toBe(false);
    const adyLex = ady({ id: 'L-ADY-G', form: 'гу', translations: { tr: 'kalp' } });
    const kbdLex = kbd({ id: 'L-KBD-G', form: 'гу', rootId: 'R-GU', wordFamilyId: 'WF-GU', translations: { tr: 'kalp' } });
    const idx = buildCandidateIndexes([adyLex, kbdLex], ROOTS, [...FAMILIES, { id: 'WF-GU', rootId: 'R-GU', rootForm: 'гу', conceptIds: ['C-HEART'], lexemeIds: [] }]);
    const cands = generateCandidates(adyLex, idx, () => 'гу');
    expect(cands.length).toBeGreaterThan(0);
    const v = evaluateCandidate(cands[0], ATTESTED);
    expect(v.decision).toBe('REJECTED');
    expect(v.reasonCodes).toContain('BLOCKED_ROOT_R_GU');
  });

  it('8) Word Family anlam ayrimi: kavram/anlam uyusmazsa VERIFIED_ROOT, uyusursa VERIFIED_FAMILY', () => {
    const adyLex = ady({ id: 'L-ADY-F', form: 'уцы', translations: { tr: 'bitki' }, conceptId: 'C-OT' });
    const kbdGood = kbd({ id: 'L-KBD-F1', form: 'удз', rootId: 'R-UDZ', wordFamilyId: 'WF-UDZ', translations: { tr: 'bitki' }, conceptId: 'C-OT' });
    const idxGood = buildCandidateIndexes([adyLex, kbdGood], ROOTS, FAMILIES);
    const cGood = generateCandidates(adyLex, idxGood, () => 'удз');
    expect(cGood[0].familyCompatible).toBe(true);
    expect(evaluateCandidate(cGood[0], ATTESTED).decision).toBe('VERIFIED_FAMILY');

    const adyIce = ady({ id: 'L-ADY-ICE', form: 'мылэ', translations: { tr: 'buz' }, conceptId: 'C-ICE' });
    const kbdBad = kbd({ id: 'L-KBD-F2', form: 'шылэ', rootId: 'R-SHY', wordFamilyId: 'WF-SHY', translations: { tr: 'buz' }, conceptId: 'C-ICE' });
    const rootsBad: MatchRoot[] = [...ROOTS, { id: 'R-SHY', form: 'шыл', primaryMeaning: 'at' }];
    const famsBad: MatchWordFamily[] = [...FAMILIES, { id: 'WF-SHY', rootId: 'R-SHY', rootForm: 'шыл', conceptIds: ['C-HORSE'], lexemeIds: [] }];
    const idxBad = buildCandidateIndexes([adyIce, kbdBad], rootsBad, famsBad);
    const cBad = generateCandidates(adyIce, idxBad, () => 'шылэ');
    expect(cBad[0].familyCompatible).toBe(false);
    const vBad = evaluateCandidate(cBad[0], ATTESTED);
    expect(vBad.decision).toBe('VERIFIED_ROOT');
    expect(vBad.reasonCodes).toContain('ROOT_VERIFIED_FAMILY_UNCONFIRMED');
  });

  it('9) kaynak tanikligi olmadan VERIFIED verilmez; kisa kok kanit sayilmaz', () => {
    const adyLex = ady({ id: 'L-ADY-S', form: 'уцы', translations: { tr: 'bitki' }, conceptId: 'C-OT' });
    const kbdLex = kbd({ id: 'L-KBD-S', form: 'удз', rootId: 'R-UDZ', wordFamilyId: 'WF-UDZ', translations: { tr: 'bitki' }, conceptId: 'C-OT' });
    const idx = buildCandidateIndexes([adyLex, kbdLex], ROOTS, FAMILIES);
    const cand = generateCandidates(adyLex, idx, () => 'удз')[0];
    const noAdy = evaluateCandidate(cand, { ...ATTESTED, adyAttested: false });
    expect(noAdy.decision).toBe('CANDIDATE');
    expect(noAdy.reasonCodes).toContain('ADY_SOURCE_ATTESTATION_MISSING');
    const noKbd = evaluateCandidate(cand, { ...ATTESTED, kbdAttested: false });
    expect(noKbd.decision).toBe('CANDIDATE');
    expect(evaluateCandidate(cand).decision).toBe('CANDIDATE');
    expect(isShortRoot('гу')).toBe(true);
    expect(isShortRoot('удз')).toBe(false);
  });

  it('10) grafem siniri ve anlam alani karsilastirmasi', () => {
    expect(containsAtGraphemeBoundary('удзышхуэ', 'удз')).toBe(true);
    expect(containsAtGraphemeBoundary('тӀу', 'т')).toBe(false);
    expect(containsAtGraphemeBoundary('тӀу', 'Ӏ')).toBe(false);
    const a = ady({ id: 'a', form: 'a', translations: { tr: 'savaş, çarpışma', en: 'war' } });
    const b = kbd({ id: 'b', form: 'b', translations: { tr: 'savaş', en: 'battle' } });
    expect(meaningFieldsOverlap(a, b)).toEqual(['tr']);
  });

  it('11) conceptId esitligi tek basina root kaniti degildir; coklu farkli root VERIFIED adaylari REVIEW olur', () => {
    const adyLex = ady({ id: 'L-ADY-C', form: 'синоп', translations: { tr: 'zafer' }, conceptId: 'C-OT' });
    const kbdLex = kbd({ id: 'L-KBD-C', form: 'синоп', rootId: 'R-UDZ', wordFamilyId: 'WF-UDZ', translations: { tr: 'zafer' }, conceptId: 'C-OT' });
    const idx = buildCandidateIndexes([adyLex, kbdLex], ROOTS, FAMILIES);
    const cand = generateCandidates(adyLex, idx, () => 'синоп')[0];
    expect(cand.conceptMatch).toBe(true);
    expect(cand.meaningFields).toEqual(['tr']);
    const v = evaluateCandidate(cand, ATTESTED);
    expect(v.decision).not.toBe('VERIFIED_ROOT');
    expect(v.decision).not.toBe('VERIFIED_FAMILY');

    const d1 = { kbdRootId: 'R-A', similarityScore: 1 } as never;
    const d2 = { kbdRootId: 'R-B', similarityScore: 1 } as never;
    const decided = decideLexeme('L-X', [
      { candidate: d1, verdict: { decision: 'VERIFIED_ROOT', reasonCodes: [] } },
      { candidate: d2, verdict: { decision: 'VERIFIED_ROOT', reasonCodes: [] } },
    ]);
    expect(decided.decision).toBe('REVIEW');
    expect(decided.reasonCodes).toContain('MULTIPLE_VERIFIED_ROOTS');
  });
});
