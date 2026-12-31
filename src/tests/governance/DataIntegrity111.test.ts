import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { searchMultilingualCrossDialect } from '@/lib/search/multilingualSearchEngine';
import { resolveCanonicalTranslation } from '@/lib/search/translationFieldResolver';

const ROOT = process.cwd();
const LEXEMES_PATH = path.join(ROOT, 'public/data/linguistic/lexemes.json');
const CONCEPTS_PATH = path.join(ROOT, 'public/data/linguistic/concepts.json');

interface Lx {
  id: string;
  form: string;
  dialect: string;
  pos: string;
  partOfSpeech: string;
  conceptId: string;
  tr?: string;
  en?: string;
  ru?: string;
  ar?: string;
  translations?: Record<string, string>;
  senses?: Array<Record<string, unknown>>;
}

describe('AG-DICT-DATA-INTEGRITY-111 — targeted POS, Concept-translation and orthography fixes', () => {
  const lexemes = JSON.parse(fs.readFileSync(LEXEMES_PATH, 'utf8')) as Lx[];
  const byId = new Map(lexemes.map((l) => [l.id, l]));
  const conceptsRaw = JSON.parse(fs.readFileSync(CONCEPTS_PATH, 'utf8')) as
    | Array<{ id: string }>
    | { concepts: Array<{ id: string }> };
  const conceptIds = new Set(
    (Array.isArray(conceptsRaw) ? conceptsRaw : conceptsRaw.concepts).map((c) => c.id),
  );

  it('1) preserves lexeme count, dialect distribution, and all target IDs', () => {
    expect(lexemes).toHaveLength(52394);
    const dist = { ADY: 0, KBD: 0, COMMON: 0 } as Record<string, number>;
    for (const l of lexemes) dist[l.dialect] = (dist[l.dialect] ?? 0) + 1;
    expect(dist).toEqual({ ADY: 12962, KBD: 33243, COMMON: 6189 });
    for (const id of [
      'L-KHY',
      'L-NUM-6',
      'L-GHUE',
      'L-KBD-GHUE-BLEATING',
      'L-KBD-GHUE-PROSPERITY',
      'L-KBD-GHUE-RED',
      'L-BITKI-00054',
      'L-ADY-GHO-RED',
      'L-ADY-GHO-GOAL',
      'L-AUTO-00516',
    ]) {
      expect(byId.has(id), id).toBe(true);
    }
  });

  it('2) хы (L-KHY, SEA) is a noun while the numeral homonym L-NUM-6 (SIX) stays num', () => {
    const khy = byId.get('L-KHY')!;
    expect(khy.conceptId).toBe('SEA');
    expect(khy.pos).toBe('noun');
    expect(khy.partOfSpeech).toBe('noun');
    expect(khy.translations?.tr).toBe('deniz, okyanus');

    const six = byId.get('L-NUM-6')!;
    expect(six.form).toBe('хы');
    expect(six.conceptId).toBe('SIX');
    expect(six.pos).toBe('num');
    expect(six.partOfSpeech).toBe('num');
  });

  it('3) гъуэ KBD homonyms carry Concept-consistent canonical translations (no BURROW clone)', () => {
    const expected: Record<string, { cid: string; tr: string; en: string; ru: string }> = {
      'L-KBD-GHUE-BLEATING': { cid: 'BLEATING', tr: 'meleme (koyun)', en: 'bleating (of sheep)', ru: 'блеяние (овец)' },
      'L-KBD-GHUE-PROSPERITY': {
        cid: 'PROSPERITY',
        tr: 'refah, geçim bolluğu (esk.)',
        en: 'prosperity, material security (archaic)',
        ru: 'достаток, материальная обеспеченность (устар.)',
      },
      'L-KBD-GHUE-RED': {
        cid: 'RED_HAIRED',
        tr: 'açık kızıl; kula (at donu)',
        en: 'light-red; dun (coat)',
        ru: 'светло-рыжий; буланый (о масти)',
      },
    };
    for (const [id, exp] of Object.entries(expected)) {
      const l = byId.get(id)!;
      expect(l.conceptId).toBe(exp.cid);
      expect(conceptIds.has(l.conceptId)).toBe(true);
      expect(resolveCanonicalTranslation(l, 'tr')).toBe(exp.tr);
      expect(resolveCanonicalTranslation(l, 'en')).toBe(exp.en);
      expect(resolveCanonicalTranslation(l, 'ru')).toBe(exp.ru);
      expect(l.translations?.tr).not.toContain('yuvası');
      // Sense-level and legacy top-level values untouched and consistent
      expect(l.senses?.[0]?.tr).toBe(exp.tr);
      expect(l.tr).toBe(exp.tr);
    }
    // The genuine BURROW homonym is preserved
    const burrow = byId.get('L-GHUE')!;
    expect(burrow.conceptId).toBe('BURROW');
    expect(burrow.translations?.ru).toBe('нора, логово');
  });

  it('4) search for "meleme" resolves BLEATING without a BURROW translation leak', () => {
    const res = searchMultilingualCrossDialect('meleme', { mode: 'iceren', limit: 50 });
    expect(res.lexemeMatches.some((l) => l.id === 'L-KBD-GHUE-BLEATING')).toBe(true);
    const nora = searchMultilingualCrossDialect('нора', { mode: 'tam', limit: 50 });
    expect(nora.lexemeMatches.some((l) => l.id === 'L-KBD-GHUE-BLEATING')).toBe(false);
    expect(nora.lexemeMatches.some((l) => l.id === 'L-KBD-GHUE-PROSPERITY')).toBe(false);
  });

  it('5) гъо ADY records keep their Concept assignments (SPORTS_GOAL left for review, not changed)', () => {
    expect(byId.get('L-BITKI-00054')!.conceptId).toBe('BURROW');
    expect(byId.get('L-ADY-GHO-RED')!.conceptId).toBe('RED_HAIRED');
    const goal = byId.get('L-ADY-GHO-GOAL')!;
    expect(goal.conceptId).toBe('SPORTS_GOAL');
    expect(conceptIds.has('SPORTS_GOAL')).toBe(true);
  });

  it('6) L-AUTO-00516 RU value uses Cyrillic "шерсть" with no Latin "c" in any copy', () => {
    const auto = byId.get('L-AUTO-00516')!;
    const latinTypo = 'шер' + '\u0063' + 'ть';
    for (const val of [auto.translations?.ru, auto.ru, auto.senses?.[0]?.ru as string]) {
      expect(val).toContain('положенную шерсть.');
      expect(val).not.toContain(latinTypo);
      expect(/[\u0400-\u04FF][A-Za-z]|[A-Za-z][\u0400-\u04FF]/.test(String(val))).toBe(false);
    }
    expect(auto.conceptId).toBe('FELT_MAKING');
  });

  it('7) хы homonyms separate Arabic translations (L-KHY -> بحر, L-NUM-6 -> ستة)', () => {
    const khy = byId.get('L-KHY')!;
    expect(khy.translations?.ar).toBe('بحر');
    expect(khy.ar).toBe('بحر');
    expect(khy.senses?.[0]?.ar).toBe('بحر');
    expect((khy.senses?.[0]?.translations as Record<string, string> | undefined)?.ar).toBe('بحر');
    expect(resolveCanonicalTranslation(khy, 'ar')).toBe('بحر');

    const six = byId.get('L-NUM-6')!;
    expect(six.pos).toBe('num');
    expect(six.conceptId).toBe('SIX');
    expect(six.translations?.ar).toBe('ستة');
    expect(six.ar).toBe('ستة');
    expect(six.senses?.[0]?.ar).toBe('ستة');
    expect(resolveCanonicalTranslation(six, 'ar')).toBe('ستة');
  });
});
