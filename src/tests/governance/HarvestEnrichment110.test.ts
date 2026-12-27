import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

const REPO_ROOT = process.cwd();
const LEXEMES_PATH = path.join(REPO_ROOT, 'public/data/linguistic/lexemes.json');
const CONCEPTS_PATH = path.join(REPO_ROOT, 'public/data/linguistic/concepts.json');
const DECISIONS_PATH = path.join(
  REPO_ROOT,
  'docs/governance/reports/AG_DICT_ADY_HARVEST_110_DECISIONS.csv',
);

interface LexemeShape {
  id: string;
  form: string;
  dialect: string;
  pos: string;
  partOfSpeech: string;
  ipa?: string;
  ipaSource?: string;
  conceptId: string;
  meaning?: string;
  tr?: string;
  en?: string;
  ru?: string;
  ar?: string;
  translations?: Record<string, string>;
  senses?: Array<Record<string, unknown>>;
  sources?: string[];
  notes?: string;
  rootId?: string;
  rootIds?: string[];
  wordFamilyId?: string;
}

interface ConceptShape {
  id: string;
  tr?: string;
  en?: string;
  ru?: string;
  ar?: string;
  status?: string;
}

function parseCsvLine(line: string): string[] {
  const out: string[] = [];
  let cur = '';
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (inQuotes) {
      if (ch === '"' && line[i + 1] === '"') {
        cur += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        cur += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ',') {
      out.push(cur);
      cur = '';
    } else {
      cur += ch;
    }
  }
  out.push(cur);
  return out;
}

function parseDecisions(): Array<Record<string, string>> {
  const raw = fs.readFileSync(DECISIONS_PATH, 'utf-8').replace(/^\uFEFF/, '');
  const lines = raw.split(/\r?\n/).filter(Boolean);
  const header = parseCsvLine(lines[0]);
  return lines.slice(1).map((line) => {
    const cols = parseCsvLine(line);
    return Object.fromEntries(header.map((h, i) => [h, cols[i] ?? '']));
  });
}

const NEW_CONCEPTS = [
  'SUSPECT',
  'ARROGANTLY',
  'TO_LOVE',
  'GO_ROUND_ABOUT',
  'ON_UPON_PREFIX',
  'HINDRANCE',
  'CLEAR_WEATHER_ADJ',
  'WRETCHED',
  'NAIVE',
  'LOVING',
  'BECAUSE_OF_THAT',
  'MAKE_TROUBLE',
  'FLESHY',
  'BLUE_EYED',
  'SUFFER',
  'ANIMAL_FAT',
];

const HOLD_IDS = [
  'L-HARVEST-ADY-00568',
  'L-HARVEST-ADY-00584',
  'L-HARVEST-ADY-00602',
  'L-HARVEST-ADY-00743',
  'L-HARVEST-ADY-00751',
  'L-HARVEST-ADY-01363',
  'L-HARVEST-ADY-01434',
];

describe('AG-DICT-ADY-HARVEST-ENRICHMENT-110 regression checks', () => {
  const lexemes = JSON.parse(fs.readFileSync(LEXEMES_PATH, 'utf-8')) as LexemeShape[];
  const byId = new Map(lexemes.map((l) => [l.id, l]));
  const concepts = JSON.parse(fs.readFileSync(CONCEPTS_PATH, 'utf-8')) as ConceptShape[];
  const conceptById = new Map(concepts.map((c) => [c.id, c]));
  const decisions = parseDecisions();
  const harvest = lexemes.filter((l) => l.id.startsWith('L-HARVEST-ADY-'));

  it('1) preserves exact canonical inventory after phase 1 (48,856 lexemes / 9,419 ADY / 17,871 concepts)', () => {
    expect(lexemes).toHaveLength(48856);
    const dist = { ADY: 0, KBD: 0, COMMON: 0 } as Record<string, number>;
    for (const l of lexemes) dist[l.dialect] = (dist[l.dialect] ?? 0) + 1;
    expect(dist).toEqual({ ADY: 9419, KBD: 33242, COMMON: 6195 });
    expect(concepts).toHaveLength(17871);
    expect(harvest).toHaveLength(127);
  });

  it('2) decisions CSV has 134 rows: 127 APPROVED_IMPORT and 7 HOLD matching canonical records', () => {
    expect(decisions).toHaveLength(134);
    const approved = decisions.filter((d) => d.decision_110 === 'APPROVED_IMPORT');
    const held = decisions.filter((d) => d.decision_110 === 'HOLD');
    expect(approved).toHaveLength(127);
    expect(held).toHaveLength(7);
    expect(held.map((d) => d.candidate_id).sort()).toEqual([...HOLD_IDS].sort());
    expect(new Set(decisions.map((d) => d.candidate_id)).size).toBe(134);
    expect(approved.map((d) => d.candidate_id).sort()).toEqual(harvest.map((h) => h.id).sort());
    for (const row of held) {
      expect(byId.has(row.candidate_id), `${row.candidate_id} must stay HOLD`).toBe(false);
    }
  });

  it('3) every added harvest lexeme satisfies the ADY ingestion pipeline contract', () => {
    for (const lex of harvest) {
      expect(lex.dialect, lex.id).toBe('ADY');
      expect(lex.pos, lex.id).toBe(lex.partOfSpeech);
      expect(lex.rootId, lex.id).toBeUndefined();
      expect(lex.rootIds, lex.id).toBeUndefined();
      expect(lex.wordFamilyId, lex.id).toBeUndefined();
      expect(lex.ipaSource, lex.id).toBe('alphabet-ady-016');
      expect(lex.ipa ?? '', lex.id).toMatch(/^\/.+\/$/);
      expect(lex.ipa ?? '', lex.id).not.toMatch(/[а-яА-ЯёЁ]/);
      expect(Array.isArray(lex.senses) && lex.senses.length, lex.id).toBe(1);
      expect(lex.senses?.[0]?.conceptId, lex.id).toBe(lex.conceptId);
      expect((lex.senses?.[0]?.conceptIds as string[])?.[0], lex.id).toBe(lex.conceptId);
      expect(conceptById.has(lex.conceptId), lex.id).toBe(true);
      expect((lex.notes ?? '').startsWith('ADY ingestion pipeline: AG-DICT-ADY-HARVEST-ENRICHMENT-110'), lex.id).toBe(
        true,
      );
      expect(Array.isArray(lex.sources) && lex.sources.length > 0, lex.id).toBe(true);
      expect(lex.meaning, lex.id).toBe(lex.tr);
      expect(lex.translations?.tr, lex.id).toBe(lex.tr);
      expect(lex.translations?.en, lex.id).toBe(lex.en);
      expect(lex.translations?.ru, lex.id).toBe(lex.ru);
      expect(lex.senses?.[0]?.tr, lex.id).toBe(lex.tr);
      expect(lex.senses?.[0]?.en, lex.id).toBe(lex.en);
      expect(lex.senses?.[0]?.ru, lex.id).toBe(lex.ru);
      expect((lex.tr ?? '').trim().length, lex.id).toBeGreaterThan(0);
      expect((lex.en ?? '').trim().length, lex.id).toBeGreaterThan(0);
      expect((lex.ru ?? '').trim().length, lex.id).toBeGreaterThan(0);
    }
  });

  it('4) 16 new concepts are active, registered, and carry TR/EN/RU labels', () => {
    for (const id of NEW_CONCEPTS) {
      const c = conceptById.get(id);
      expect(c, `Missing concept ${id}`).toBeDefined();
      expect(c!.status, id).toBe('active');
      expect((c!.tr ?? '').trim().length, id).toBeGreaterThan(0);
      expect((c!.en ?? '').trim().length, id).toBeGreaterThan(0);
      expect((c!.ru ?? '').trim().length, id).toBeGreaterThan(0);
    }
  });

  it('5) Arabic fields on harvest lexemes only exist where Lash (2013) was a candidate source', () => {
    const withAr = harvest.filter((h) => (h.ar ?? '').trim().length > 0);
    expect(withAr.map((h) => h.id).sort()).toEqual([
      'L-HARVEST-ADY-00120',
      'L-HARVEST-ADY-00166',
      'L-HARVEST-ADY-00200',
      'L-HARVEST-ADY-00225',
      'L-HARVEST-ADY-00243',
      'L-HARVEST-ADY-00279',
      'L-HARVEST-ADY-00289',
    ]);
    for (const lex of withAr) {
      expect(lex.ar).toBe(lex.translations?.ar);
      expect(lex.senses?.[0]?.ar).toBe(lex.ar);
    }
  });

  it('6) keeps 111-AR fix and existing canonical records intact', () => {
    const khy = byId.get('L-KHY');
    expect(khy?.ar).toBe('بحر');
    expect(khy?.conceptId).toBe('SEA');
  });
});
