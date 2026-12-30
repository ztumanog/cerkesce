import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

const LING = path.join(process.cwd(), 'public/data/linguistic');

const VALID_ETYMOLOGY_TYPES = new Set([
  'native',
  'inherited',
  'loanword',
  'borrowed',
  'loan_compound',
  'compound',
  'derived',
  'affix',
  'variant',
]);

interface RawLexeme {
  id: string;
  dialect: string;
  form: string;
  ipa?: string;
  etymologyType?: string;
  rootId?: string;
  rootIds?: string[];
  wordFamilyId?: string;
  conceptId?: string;
}

describe('ADY-127 — ADY-111..126 Büyütme Serisi Teknik Kapanış Değişmezleri', () => {
  const lexemes = JSON.parse(fs.readFileSync(path.join(LING, 'lexemes.json'), 'utf8')) as RawLexeme[];
  const concepts = JSON.parse(fs.readFileSync(path.join(LING, 'concepts.json'), 'utf8')) as Array<{ id: string }>;
  const roots = JSON.parse(fs.readFileSync(path.join(LING, 'roots.json'), 'utf8')) as Array<{ id: string }>;
  const wordFamilies = JSON.parse(fs.readFileSync(path.join(LING, 'word_families.json'), 'utf8')) as Array<{ id: string; lexemeIds?: string[] }>;
  const families = JSON.parse(fs.readFileSync(path.join(LING, 'families.json'), 'utf8')) as Array<{ id: string }>;

  it('1) preserves exact canonical inventory after ADY-111..126 closure', () => {
    expect(lexemes).toHaveLength(52048);
    expect(concepts).toHaveLength(20152);
    expect(roots).toHaveLength(4643);
    expect(wordFamilies).toHaveLength(7960);
    expect(families).toHaveLength(7960);

    const byDialect = { ADY: 0, KBD: 0, COMMON: 0 } as Record<string, number>;
    for (const lx of lexemes) {
      byDialect[lx.dialect] = (byDialect[lx.dialect] ?? 0) + 1;
    }
    expect(byDialect).toEqual({ ADY: 12616, KBD: 33243, COMMON: 6189 });
  });

  it('2) guarantees zero duplicate IDs, zero invalid/empty etymologyType, zero broken references, zero empty WFs, and zero Cyrillic IPA', () => {
    const rootIds = new Set(roots.map((r) => r.id));
    const wfIds = new Set(wordFamilies.map((w) => w.id));
    const conceptIds = new Set(concepts.map((c) => c.id));
    const seenIds = new Set<string>();
    const cyrRe = /[А-Яа-яЁёӀӏІі]/;

    let duplicateIds = 0;
    let invalidEtym = 0;
    let brokenRoots = 0;
    let brokenWfs = 0;
    let brokenConcepts = 0;
    let cyrillicIpa = 0;

    for (const lx of lexemes) {
      if (seenIds.has(lx.id)) duplicateIds += 1;
      seenIds.add(lx.id);

      const et = String(lx.etymologyType ?? '').trim().toLowerCase();
      if (!VALID_ETYMOLOGY_TYPES.has(et)) invalidEtym += 1;

      if (lx.rootId && !rootIds.has(lx.rootId)) brokenRoots += 1;
      if (lx.wordFamilyId && !wfIds.has(lx.wordFamilyId)) brokenWfs += 1;
      if (!lx.conceptId || !conceptIds.has(lx.conceptId)) brokenConcepts += 1;
      if (lx.ipa && cyrRe.test(lx.ipa)) cyrillicIpa += 1;
    }

    const emptyWfs = wordFamilies.filter((w) => !Array.isArray(w.lexemeIds) || w.lexemeIds.length === 0).length;

    expect(duplicateIds).toBe(0);
    expect(invalidEtym).toBe(0);
    expect(brokenRoots).toBe(0);
    expect(brokenWfs).toBe(0);
    expect(brokenConcepts).toBe(0);
    expect(emptyWfs).toBe(0);
    expect(cyrillicIpa).toBe(0);
  });
});
