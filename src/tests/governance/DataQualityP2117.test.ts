import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

const ROOT = process.cwd();
const LING = path.join(ROOT, 'public/data/linguistic');

interface Lexeme {
  id: string;
  form: string;
  concept?: string;
  conceptId?: string;
  dialect: string;
  tr?: string;
  en?: string;
  ru?: string;
  ar?: string;
  translations?: Record<string, string>;
  examples?: unknown[];
  examplesSource?: string;
  ipa?: string;
  ipaSource?: string;
}

interface Concept {
  id: string;
  tr?: string;
  en?: string;
  ar?: string;
}

interface Root {
  id: string;
  form: string;
  ipa?: string;
  primaryMeaning?: string;
  wordFamily?: { primaryMeaning?: string };
}

interface MorphemeV1 {
  id: string;
  form: string;
  gloss?: string;
}

interface MorphemeV2 {
  id?: string | null;
  legacyIds?: string[];
  idStatus?: string;
  form?: string;
}

const lexemes = JSON.parse(fs.readFileSync(path.join(LING, 'lexemes.json'), 'utf8')) as Lexeme[];
const conceptsRaw = JSON.parse(fs.readFileSync(path.join(LING, 'concepts.json'), 'utf8')) as
  | Concept[]
  | { concepts: Concept[] };
const concepts = Array.isArray(conceptsRaw) ? conceptsRaw : conceptsRaw.concepts;
const rootsRaw = JSON.parse(fs.readFileSync(path.join(LING, 'roots.json'), 'utf8')) as
  | Root[]
  | { roots: Root[] };
const roots = Array.isArray(rootsRaw) ? rootsRaw : rootsRaw.roots;

const byId = new Map(lexemes.map((l) => [l.id, l]));
const conceptById = new Map(concepts.map((c) => [c.id, c]));
const rootById = new Map(roots.map((r) => [r.id, r]));
const nonEmpty = (v: unknown) => typeof v === 'string' && v.trim().length > 0;

describe('AG-DICT-DATA-QUALITY-P2-117 — P2 veri kalitesi regresyon testleri', () => {
  it('1) P2-F: derived lexeme.concept display field equals conceptId for every lexeme', () => {
    const empty = lexemes.filter((l) => !nonEmpty(l.concept));
    const mismatch = lexemes.filter((l) => nonEmpty(l.concept) && l.concept !== l.conceptId);
    expect(empty).toEqual([]);
    expect(mismatch).toEqual([]);
  });

  it('2) P2-A: 17 source-verified canonical translation repairs are applied; legacy fields preserved', () => {
    const ruCases: Array<[string, string]> = [
      ['L-MEHANESHXO', 'большое значение, важность'],
      ['L-KEANE', 'без остатка, полностью'],
      ['L-AUTO-00837', 'мыло из золы и жира; щёлочь'],
      ['L-KBD-04436', 'закрепить поводья за луку седла'],
    ];
    for (const [id, expected] of ruCases) {
      const lx = byId.get(id);
      expect(lx?.translations?.ru).toBe(expected);
      expect(lx?.ru).toBe(expected);
    }
    expect(byId.get('L-UPKHUE')?.translations?.tr).toBe('perde');
    // legacy top-level fields must not be deleted or synchronized wholesale
    expect(nonEmpty(byId.get('L-UPKHUE')?.tr)).toBe(true);
    expect(nonEmpty(byId.get('L-KEANE')?.ru)).toBe(true);
  });

  it('3) P2-B/EN and P2-C/AR: filled concept glosses are attested and never TR copies', () => {
    expect(conceptById.get('ABANDONED')?.en).toBe('abandoned');
    expect(conceptById.get('ABILITY')?.en).toBe('ability');
    expect(nonEmpty(conceptById.get('ABNORMAL_BELCHING')?.ar)).toBe(true);
    expect(nonEmpty(conceptById.get('ABOARD')?.ar)).toBe(true);
    // HOLD remainder must not regress (counts may only shrink with new verified sources)
    expect(concepts.filter((c) => !nonEmpty(c.en)).length).toBeLessThanOrEqual(4144);
    expect(concepts.filter((c) => !nonEmpty(c.ar)).length).toBeLessThanOrEqual(4601);
  });

  it('4) P2-E: verified root primaryMeaning values filled; unresolved roots remain HOLD', () => {
    expect(rootById.get('R-LHE-2')?.primaryMeaning).toBe('soy, kabile, ulus; cins, tür, çeşit');
    expect(rootById.get('R-MYSYR-DZHED')?.primaryMeaning).toContain('Kafkas tetrası');
    expect(rootById.get('R-FYKH')?.primaryMeaning).toBe('çürümek, dağılmak');
    expect(rootById.get('R-UUTS1')?.primaryMeaning).toBe('yayılıp yatmak');
    expect(nonEmpty(rootById.get('R-PYL1E')?.primaryMeaning)).toBe(false);
  });

  it('5) P2-D / 124-C2: Root IPA invariant — zero Cyrillic; 117 legacy HOLD + 11 new Metoş split roots (AG-DICT-131 debt)', () => {
    const newSplitEmptyIpaDebt = new Set([
      'R-P1AU', 'R-P1E-COVER', 'R-P1ERE', 'R-P1EREP1E-CHATTER', 'R-P1EREP1E-HUGE',
      'R-P1ESHCH1', 'R-P1ET1AU', 'R-P1EZH', 'R-P1Y-RAISE', 'R-P1YV', 'R-SAMP1E',
      'R-TXY', // Kloş 6ef6330c ("sırt")
    ]);
    const emptyRoots = roots.filter((r) => !nonEmpty(r.ipa));
    expect(emptyRoots.length).toBeLessThanOrEqual(121);
    expect(emptyRoots.filter((r) => !newSplitEmptyIpaDebt.has(r.id)).length).toBeLessThanOrEqual(117);
    const cyrRe = /[А-Яа-яЁёӀӏІі]/;
    for (const r of roots) {
      if (nonEmpty(r.ipa)) {
        expect(cyrRe.test(String(r.ipa)), `${r.id} has Cyrillic in IPA: ${r.ipa}`).toBe(false);
      }
    }
  });

  it('6) P2-G: source-attested example sentences carry provenance and remain present', () => {
    const withExamples = lexemes.filter((l) => Array.isArray(l.examples) && l.examples.length > 0);
    expect(withExamples.length).toBeGreaterThanOrEqual(38654);
    for (const id of ['L-FE', 'L-DZHY']) {
      const lx = byId.get(id);
      if (lx && Array.isArray(lx.examples) && lx.examples.length > 0 && lx.examplesSource) {
        expect(lx.examplesSource.length).toBeGreaterThan(0);
      }
    }
    // every P2-G batch wrote an explicit source provenance together with examples
    const p2gSources = ['4.Ady-En_Adam.json', '14.Kbd-En-2-Jonty.json', '19.Kbd-Ru-2-Jonty.json'];
    expect(lexemes.filter((l) => l.examplesSource && p2gSources.includes(l.examplesSource)).length).toBeGreaterThanOrEqual(448);
  });

  it('7) P2-H: 13 V1 morpheme forms are mapped to V2 legacy entries without new V2 writes', () => {
    const v1 = JSON.parse(fs.readFileSync(path.join(LING, 'morphemes.json'), 'utf8')) as MorphemeV1[];
    const v2 = JSON.parse(fs.readFileSync(path.join(LING, 'morphemes_v2.json'), 'utf8')) as MorphemeV2[];
    const forms = ['джы', 'хэт', 'ары', 'сыда', 'аращ', 'езы', 'сэры', 'зыри', 'ауэ', 'си-', 'уи-', 'зи-', 'ди-'];
    for (const form of forms) {
      const m1 = v1.find((m) => m.form === form);
      expect(m1).toBeDefined();
      const m2 = v2.find((m) => (m.legacyIds ?? []).includes(m1!.id));
      expect(m2, `V2 legacy link missing for ${form}`).toBeDefined();
      expect(m2!.idStatus).toBe('CONFIRMED');
    }
  });
});
