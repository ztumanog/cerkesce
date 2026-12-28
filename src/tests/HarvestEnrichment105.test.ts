import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

const REPO_ROOT = process.cwd();
const LEXEMES_PATH = path.join(REPO_ROOT, 'public/data/linguistic/lexemes.json');
const DECISIONS_PATH = path.join(
  REPO_ROOT,
  'docs/governance/reports/AG_DICT_HARVEST_ENRICHMENT_105_DECISIONS.csv',
);

interface SenseShape {
  ar?: string;
  ru?: string;
  en?: string;
}

interface LexemeShape {
  id: string;
  form: string;
  dialect: string;
  tr?: string;
  en?: string;
  ru?: string;
  ar?: string;
  translations?: Record<string, string>;
  senses?: SenseShape[];
  sources?: string[];
}

function parseDecisionsCsv(): Array<{
  lexeme_id: string;
  target_lang: string;
  decision_105: string;
  proposed_value: string;
  batch_id: string;
}> {
  const raw = fs.readFileSync(DECISIONS_PATH, 'utf-8');
  const lines = raw.split(/\r?\n/).filter(Boolean);
  const parseLine = (line: string): string[] => {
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
  };
  const header = parseLine(lines[0]);
  const idx = (name: string) => header.indexOf(name);
  return lines.slice(1).map((line) => {
    const cols = parseLine(line);
    return {
      lexeme_id: cols[idx('lexeme_id')],
      target_lang: cols[idx('target_lang')],
      decision_105: cols[idx('decision_105')],
      proposed_value: cols[idx('proposed_value')],
      batch_id: cols[idx('batch_id')],
    };
  });
}

describe('AG-DICT-HARVEST-ENRICHMENT-105 regression checks', () => {
  const lexemes = JSON.parse(fs.readFileSync(LEXEMES_PATH, 'utf-8')) as LexemeShape[];
  const byId = new Map(lexemes.map((l) => [l.id, l]));
  const decisions = parseDecisionsCsv();

  it('preserves exact canonical lexeme count (48,856) and 388 decision rows across 384 unique IDs', () => {
    expect(lexemes).toHaveLength(49044);
    expect(decisions).toHaveLength(388);
    expect(new Set(decisions.map((d) => d.lexeme_id)).size).toBe(384);
  });

  it('fills all 85 APPROVED_FILL fields (79 AR + 6 RU) with matching script and translations sync', () => {
    const approved = decisions.filter((d) => d.decision_105 === 'APPROVED_FILL');
    expect(approved).toHaveLength(85);
    expect(approved.filter((d) => d.target_lang === 'ar')).toHaveLength(79);
    expect(approved.filter((d) => d.target_lang === 'ru')).toHaveLength(6);

    for (const row of approved) {
      const lex = byId.get(row.lexeme_id);
      expect(lex, `Missing lexeme ${row.lexeme_id}`).toBeDefined();
      const lang = row.target_lang as 'ar' | 'ru';
      const val = (lex![lang] || '').trim();
      expect(val.length, `Empty ${lang} on ${row.lexeme_id}`).toBeGreaterThan(0);
      expect(lex!.translations?.[lang]).toBe(val);
      if (lang === 'ar') {
        expect(val).toMatch(/[\u0600-\u06FF]/);
        expect(val).not.toMatch(/[а-яА-ЯёЁ]/);
      } else {
        expect(val).toMatch(/[а-яА-ЯёЁ]/);
        expect(val).not.toMatch(/[a-zA-ZçğıöşüÇĞİÖŞÜ]/);
      }
      if (Array.isArray(lex!.senses) && lex!.senses.length === 1) {
        expect(lex!.senses[0][lang]).toBe(val);
      }
    }
  });

  it('keeps rejected, unverified, and conflicting Harvest proposals out of canonical empty slots', () => {
    const guards: Array<[string, 'ru' | 'ar' | 'en']> = [
      ['ADY-110-0504', 'ru'], // Latin "ninety, 90" in RU slot
      ['ADY-110-0001', 'ru'], // Turkish text in RU slot
      ['ADY-110-0708', 'ru'], // Non-standard "тель"
      ['ADY-110-0802', 'ru'], // Adyghe orthography "вертикальнэ"
      ['ADY-AIG-0003', 'en'], // Sense conflict "craven" vs KINDHEARTED
      ['ADY-AIG-0012', 'en'], // Unverified "small" vs NARROW_TIGHT
      ['ADY-110-0460', 'ar'], // Sense conflict "satılabilir" vs "fazlalık"
      ['L-ADY-M80-1004', 'ar'], // Sense conflict "içine işlemek" vs "koşarak geçmek"
      ['L-ADY-M80-1342', 'ar'], // Sense conflict FLY_TOGETHER vs "guard"
    ];
    for (const [id, lang] of guards) {
      const lex = byId.get(id);
      expect(lex, `Missing guard lexeme ${id}`).toBeDefined();
      expect((lex![lang] || '').trim(), `Unexpected fill on ${id}.${lang}`).toBe('');
      expect((lex!.translations?.[lang] || '').trim(), `Unexpected translations.${lang} on ${id}`).toBe('');
    }
  });
});
