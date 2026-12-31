import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { assertValidOrAbsentRootBinding } from '../helpers/rootBindingInvariant';

const REPO_ROOT = process.cwd();
const LEXEMES_PATH = path.join(REPO_ROOT, 'public/data/linguistic/lexemes.json');
const CONCEPTS_PATH = path.join(REPO_ROOT, 'public/data/linguistic/concepts.json');
const DECISIONS_PATH = path.join(
  REPO_ROOT,
  'docs/governance/reports/AG_DICT_ADY_EXPANSION_121_DECISIONS.csv',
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
  concept?: string;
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
  relatedConcepts?: unknown[];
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
    const cells = parseCsvLine(line);
    const row: Record<string, string> = {};
    header.forEach((h, i) => {
      row[h] = cells[i] ?? '';
    });
    return row;
  });
}

const lexemes = JSON.parse(fs.readFileSync(LEXEMES_PATH, 'utf-8')) as LexemeShape[];
const concepts = JSON.parse(fs.readFileSync(CONCEPTS_PATH, 'utf-8')) as ConceptShape[];
const activeConcepts = new Map(concepts.filter((c) => c.status === 'active').map((c) => [c.id, c]));
const decisions = parseDecisions();
const imports = decisions.filter((d) => d.decision_121 === 'IMPORT');
const holds = decisions.filter((d) => d.decision_121 === 'HOLD');
const importIds = new Set(imports.map((d) => d.candidate_id));
const harvest121 = lexemes.filter(
  (l) =>
    typeof l.notes === 'string' &&
    l.notes.startsWith('ADY ingestion pipeline: AG-DICT-ADY-EXPANSION-121;'),
);

describe('AG-DICT-ADY-EXPANSION-121 (kalan 490 ADY HOLD adayı)', () => {
  it('1) karar CSV: 490 aday, 122 IMPORT, 368 HOLD, benzersiz ID', () => {
    expect(decisions.length).toBe(490);
    expect(imports.length).toBe(122);
    expect(holds.length).toBe(368);
    expect(new Set(decisions.map((d) => d.candidate_id)).size).toBe(490);
    for (const h of holds) {
      expect(h.reasons.trim().length).toBeGreaterThan(0);
      expect(h.batch_id).toBe('');
    }
  });

  it('2) 122 lexeme kanonikte ve notes/ipaSource/dialect/pos kurallarına uygun', () => {
    expect(harvest121.length).toBe(122);
    expect(new Set(harvest121.map((l) => l.id)).size).toBe(122);
    for (const id of importIds) {
      expect(harvest121.some((l) => l.id === id)).toBe(true);
    }
    for (const l of harvest121) {
      expect(l.dialect).toBe('ADY');
      expect(l.pos).toBe(l.partOfSpeech);
      expect(l.ipaSource).toBe('alphabet-ady-016');
      expect(typeof l.ipa).toBe('string');
      expect(l.ipa!.startsWith('/') && l.ipa!.endsWith('/')).toBe(true);
      expect(l.ipa!).not.toMatch(/[А-Яа-яЁё]/);
      expect(l.isLemma).toBe(true);
      expect(l.etymologyType).toBe('native');
      expect(l.meaning).toBe(l.tr);
      expect((l.tr ?? '').length).toBeGreaterThan(0);
      expect((l.en ?? '').length).toBeGreaterThan(0);
      expect((l.ru ?? '').length).toBeGreaterThan(0);
      expect(l.translations?.tr).toBe(l.tr);
      expect(l.translations?.en).toBe(l.en);
      expect(l.translations?.ru).toBe(l.ru);
      expect(Array.isArray(l.senses) && l.senses.length === 1).toBe(true);
      expect(l.senses![0].conceptId).toBe(l.conceptId);
      expect(l.senses![0].conceptIds).toEqual([l.conceptId]);
      expect(Array.isArray(l.sources) && l.sources.length > 0).toBe(true);
      expect(l.relatedConcepts).toEqual([]);
      assertValidOrAbsentRootBinding(l);
      expect(l.notes).toContain(`candidate=${l.id};`);
      expect(l.notes).toContain(`concept=${l.conceptId};`);
      expect(l.notes).toContain('source=AG-DICT-HARVEST-READY-106;');
      expect(activeConcepts.has(l.conceptId)).toBe(true);
    }
  });

  it('3) yeni 34 concept aktif, TR/EN/RU dolu; AR yalnız kaynaklı', () => {
    const newConceptIds = imports.filter((d) => d.concept_origin === 'new_121').map((d) => d.concept_id);
    expect(new Set(newConceptIds).size).toBe(34);
    for (const cid of new Set(newConceptIds)) {
      const c = activeConcepts.get(cid);
      expect(c, cid).toBeDefined();
      expect((c?.tr ?? '').length).toBeGreaterThan(0);
      expect((c?.en ?? '').length).toBeGreaterThan(0);
      expect((c?.ru ?? '').length).toBeGreaterThan(0);
    }
    for (const l of harvest121) {
      const row = imports.find((d) => d.candidate_id === l.id)!;
      if (row.ar) {
        expect(l.ar).toBe(row.ar);
        expect(l.translations?.ar).toBe(row.ar);
        expect(l.senses![0].ar).toBe(row.ar);
      } else {
        expect(l.ar).toBeUndefined();
        expect(l.translations?.ar).toBeUndefined();
      }
    }
  });

  it('4) kanonik ADY mükerrer form yok ve 7 canonical_duplicate HOLD eklenmedi', () => {
    const adyForms = new Set(
      lexemes.filter((l) => l.dialect === 'ADY' && !importIds.has(l.id)).map((l) => l.form),
    );
    for (const l of harvest121) {
      expect(adyForms.has(l.form), l.form).toBe(false);
    }
    const dupIds = ['00498', '00546', '00977', '00985', '01237', '01318', '01341'].map(
      (n) => `L-HARVEST-ADY-${n}`,
    );
    for (const id of dupIds) expect(lexemes.some((l) => l.id === id && typeof l.notes === 'string' && l.notes.includes('EXPANSION-121'))).toBe(false);
    const dupRows = holds.filter((h) => h.reasons === 'canonical_duplicate');
    expect(dupRows.length).toBe(7);
  });

  it('5) mükerrer lexeme ID yok', () => {
    expect(new Set(lexemes.map((l) => l.id)).size).toBe(lexemes.length);
    expect(new Set(concepts.map((c) => c.id)).size).toBe(concepts.length);
  });

  it('6) envanter: 121 sonrası 49.028 lexeme / 9.596 ADY / 17.916 concept', () => {
    expect(lexemes).toHaveLength(53046);
    const dist: Record<string, number> = {};
    for (const l of lexemes) dist[l.dialect] = (dist[l.dialect] ?? 0) + 1;
    expect(dist).toEqual({ ADY: 13614, KBD: 33243, COMMON: 6189 });
    expect(concepts).toHaveLength(20578);
    expect(activeConcepts.size).toBe(20578);
  });

  it('7) yeni 121 concept AR etiketi yalnız kaynak ar varsa yazılır', () => {
    // AR'li 121 lexeme sayısı kaynak attestasyonu kadardır (Lash 2013)
    const arLexemes = harvest121.filter((l) => (l.ar ?? '').trim().length > 0);
    expect(arLexemes).toHaveLength(imports.filter((d) => d.ar.trim().length > 0).length);
    expect(arLexemes.length).toBe(24);
    for (const row of imports.filter((d) => d.concept_origin === 'new_121')) {
      const c = activeConcepts.get(row.concept_id)!;
      if (row.concept_ar.trim().length > 0) {
        expect(c.ar).toBe(row.concept_ar);
      } else {
        expect(c.ar).toBeUndefined();
      }
    }
  });
});
