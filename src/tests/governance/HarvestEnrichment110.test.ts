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
const FINAL_DECISIONS_PATH = path.join(
  REPO_ROOT,
  'docs/governance/reports/AG_DICT_ADY_HARVEST_110_FINAL_DECISIONS.csv',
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

function parseDecisions(filePath: string = DECISIONS_PATH): Array<Record<string, string>> {
  const raw = fs.readFileSync(filePath, 'utf-8').replace(/^\uFEFF/, '');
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

const NEW_CONCEPTS_PHASE2 = [
  'CLOSED',
  'FURTHER',
  'HIDEOUT',
  'IMPECCABLY',
  'INCONSTANT',
  'INDECENT',
  'SHIPWRIGHT',
  'SIMPLE_MINDED',
  'TALENTLESS',
  'TO_PLAN',
  'WELL_WISHER',
  'WINEMAKER',
];

const PHASE2_APPROVED_IDS = [
  'L-HARVEST-ADY-00109', 'L-HARVEST-ADY-00244', 'L-HARVEST-ADY-00288', 'L-HARVEST-ADY-00365',
  'L-HARVEST-ADY-00540', 'L-HARVEST-ADY-00589', 'L-HARVEST-ADY-00613', 'L-HARVEST-ADY-00647',
  'L-HARVEST-ADY-00654', 'L-HARVEST-ADY-00656', 'L-HARVEST-ADY-00669', 'L-HARVEST-ADY-00674',
  'L-HARVEST-ADY-00676', 'L-HARVEST-ADY-00749', 'L-HARVEST-ADY-00773', 'L-HARVEST-ADY-00774',
  'L-HARVEST-ADY-00809', 'L-HARVEST-ADY-00842', 'L-HARVEST-ADY-00856', 'L-HARVEST-ADY-00913',
  'L-HARVEST-ADY-00942', 'L-HARVEST-ADY-00944', 'L-HARVEST-ADY-01091', 'L-HARVEST-ADY-01111',
  'L-HARVEST-ADY-01120', 'L-HARVEST-ADY-01136', 'L-HARVEST-ADY-01149', 'L-HARVEST-ADY-01164',
  'L-HARVEST-ADY-01185', 'L-HARVEST-ADY-01189', 'L-HARVEST-ADY-01192', 'L-HARVEST-ADY-01199',
  'L-HARVEST-ADY-01202', 'L-HARVEST-ADY-01207', 'L-HARVEST-ADY-01210', 'L-HARVEST-ADY-01219',
  'L-HARVEST-ADY-01230', 'L-HARVEST-ADY-01233', 'L-HARVEST-ADY-01273', 'L-HARVEST-ADY-01278',
  'L-HARVEST-ADY-01281', 'L-HARVEST-ADY-01285', 'L-HARVEST-ADY-01298', 'L-HARVEST-ADY-01309',
  'L-HARVEST-ADY-01328', 'L-HARVEST-ADY-01370', 'L-HARVEST-ADY-01371', 'L-HARVEST-ADY-01400',
  'L-HARVEST-ADY-01418',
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
  // 121 expansion batch'leri ayrı test dosyasında kapsanır (AdyExpansion121.test.ts)
  const harvest = lexemes.filter((l) => l.id.startsWith('L-HARVEST-ADY-') && !(l.notes ?? '').includes('AG-DICT-ADY-EXPANSION-121') && !(l.notes ?? '').includes('AG-DICT-130-B'));
  const phase2Harvest = harvest.filter((l) => (l.notes ?? '').includes('phase=2_sense_review'));
  const IMPORTED_116 = new Set(['L-HARVEST-ADY-00498','L-HARVEST-ADY-00546','L-HARVEST-ADY-00977','L-HARVEST-ADY-00985','L-HARVEST-ADY-01237','L-HARVEST-ADY-01318','L-HARVEST-ADY-01341']);
  const phase1Harvest = harvest.filter((l) => !(l.notes ?? '').includes('phase=2_sense_review') && !IMPORTED_116.has(l.id));
  // 121 expansion batch'leri 110'un SENSE_REVIEW HOLD havuzundan kalan 490 adaydan 122'sini ekledi
  const IMPORTED_121 = new Set(
    lexemes
      .filter((l) => (l.notes ?? '').includes('AG-DICT-ADY-EXPANSION-121'))
      .map((l) => l.id),
  );
  // 130-B (AG-DICT-130-B) 110'un HOLD havuzundan 16 adayı lehçe kanıtıyla ekledi
  const IMPORTED_130B = new Set(
    lexemes
      .filter((l) => (l.notes ?? '').includes('AG-DICT-130-B'))
      .map((l) => l.id),
  );
  const finalDecisions = parseDecisions(FINAL_DECISIONS_PATH);

  it('1) preserves exact canonical inventory after phase 2 (+ 121 & 130-B expansion; 49,044 lexemes / 9,612 ADY / 17,916 concepts)', () => {
    expect(lexemes).toHaveLength(49044);
    const dist = { ADY: 0, KBD: 0, COMMON: 0 } as Record<string, number>;
    for (const l of lexemes) dist[l.dialect] = (dist[l.dialect] ?? 0) + 1;
    expect(dist).toEqual({ ADY: 9612, KBD: 33243, COMMON: 6189 });
    expect(concepts).toHaveLength(17916);
    expect(phase1Harvest).toHaveLength(127);
    expect(phase2Harvest).toHaveLength(49);
    expect(harvest).toHaveLength(183); // 176 (110) + 7 (116 P1-C)
  });

  it('2) decisions CSV has 134 rows: 127 APPROVED_IMPORT and 7 HOLD matching canonical records', () => {
    expect(decisions).toHaveLength(134);
    const approved = decisions.filter((d) => d.decision_110 === 'APPROVED_IMPORT');
    const held = decisions.filter((d) => d.decision_110 === 'HOLD');
    expect(approved).toHaveLength(127);
    expect(held).toHaveLength(7);
    expect(held.map((d) => d.candidate_id).sort()).toEqual([...HOLD_IDS].sort());
    expect(new Set(decisions.map((d) => d.candidate_id)).size).toBe(134);
    expect(approved.map((d) => d.candidate_id).sort()).toEqual(phase1Harvest.map((h) => h.id).sort());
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
      expect(['alphabet-ady-016','user-116','ipa-klavye-ady'], lex.id).toContain(lex.ipaSource);
      expect(lex.ipa ?? '', lex.id).toMatch(/^\/.+\/$/);
      expect(lex.ipa ?? '', lex.id).not.toMatch(/[а-яА-ЯёЁ]/);
      expect(Array.isArray(lex.senses) && lex.senses.length, lex.id).toBe(1);
      expect(lex.senses?.[0]?.conceptId, lex.id).toBe(lex.conceptId);
      expect((lex.senses?.[0]?.conceptIds as string[])?.[0], lex.id).toBe(lex.conceptId);
      expect(conceptById.has(lex.conceptId), lex.id).toBe(true);
      expect((lex.notes ?? '').startsWith('ADY ingestion pipeline: AG-DICT-ADY-HARVEST-ENRICHMENT-110') || (lex.notes ?? '').startsWith('ADY HOLD import: AG-DICT-116'), lex.id).toBe(true);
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

  it('4) 28 new concepts (16 phase 1 + 12 phase 2) are active, registered, and carry TR/EN/RU labels', () => {
    for (const id of [...NEW_CONCEPTS, ...NEW_CONCEPTS_PHASE2]) {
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
      'L-HARVEST-ADY-00109',
      'L-HARVEST-ADY-00244',
    ].sort());
    for (const lex of withAr) {
      expect(lex.ar).toBe(lex.translations?.ar);
      expect(lex.senses?.[0]?.ar).toBe(lex.ar);
    }
  });

  it('7) final decisions CSV has 673 rows: 176 APPROVED_IMPORT (127 phase 1 + 49 phase 2) and 497 HOLD', () => {
    expect(finalDecisions).toHaveLength(673);
    const p1 = finalDecisions.filter((d) => d.phase === '1');
    const p2 = finalDecisions.filter((d) => d.phase === '2');
    expect(p1).toHaveLength(134);
    expect(p2).toHaveLength(539);
    const p2Approved = p2.filter((d) => d.decision_110 === 'APPROVED_IMPORT');
    const p2Hold = p2.filter((d) => d.decision_110 === 'HOLD');
    expect(p2Approved).toHaveLength(49);
    expect(p2Hold).toHaveLength(490);
    expect(p2Approved.map((d) => d.candidate_id).sort()).toEqual([...PHASE2_APPROVED_IDS].sort());
    expect(p2Approved.map((d) => d.candidate_id).sort()).toEqual(phase2Harvest.map((h) => h.id).sort());
    for (const row of p2Hold) {
      expect(row.reasons.trim().length, row.candidate_id).toBeGreaterThan(0);
      expect(byId.has(row.candidate_id), `${row.candidate_id} must stay HOLD`).toBe(IMPORTED_116.has(row.candidate_id) || IMPORTED_121.has(row.candidate_id) || IMPORTED_130B.has(row.candidate_id));
    }
    expect(p2Approved.filter((d) => d.batch_id === 'phase2_batch1')).toHaveLength(25);
    expect(p2Approved.filter((d) => d.batch_id === 'phase2_batch2')).toHaveLength(24);
    for (const row of p2Approved) {
      expect(row.commit_sha, row.candidate_id).toMatch(/^[0-9a-f]{7,40}$/);
      expect(row.concept_origin, row.candidate_id).toMatch(/^(EXISTING|NEW)$/);
    }
  });

  it('8) phase 2 lexemes carry phase-2 notes, attested Arabic only, and batch tagging', () => {
    for (const lex of phase2Harvest) {
      expect(lex.notes ?? '').toContain('phase=2_sense_review');
      expect(lex.notes ?? '').toContain('source=AG-DICT-HARVEST-READY-106');
    }
    expect(phase2Harvest.filter((l) => (l.ar ?? '').trim().length > 0).map((l) => l.id).sort()).toEqual([
      'L-HARVEST-ADY-00109',
      'L-HARVEST-ADY-00244',
    ]);
  });

  it('6) keeps 111-AR fix and existing canonical records intact', () => {
    const khy = byId.get('L-KHY');
    expect(khy?.ar).toBe('بحر');
    expect(khy?.conceptId).toBe('SEA');
  });
});
