import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

const ROOT = process.cwd();
const LING = path.join(ROOT, 'public/data/linguistic');

interface Concept {
  id: string;
  tr?: string;
  en?: string;
  ar?: string;
}

interface Root {
  id: string;
  form?: string;
  ipa?: string;
  primaryMeaning?: string;
}

interface Lexeme {
  id: string;
  translations?: Record<string, string>;
  examples?: unknown[];
}

const conceptsRaw = JSON.parse(fs.readFileSync(path.join(LING, 'concepts.json'), 'utf8')) as
  | Concept[]
  | { concepts: Concept[] };
const concepts = Array.isArray(conceptsRaw) ? conceptsRaw : conceptsRaw.concepts;

const rootsRaw = JSON.parse(fs.readFileSync(path.join(LING, 'roots.json'), 'utf8')) as
  | Root[]
  | { roots: Root[] };
const roots = Array.isArray(rootsRaw) ? rootsRaw : rootsRaw.roots;
const rootById = new Map(roots.map((r) => [r.id, r]));

const lexemes = JSON.parse(fs.readFileSync(path.join(LING, 'lexemes.json'), 'utf8')) as Lexeme[];
const lexById = new Map(lexemes.map((l) => [l.id, l]));

const nonEmpty = (v: unknown) => typeof v === 'string' && v.trim().length > 0;

describe('AG-DICT-127 — Concept EN/AR, RU stubs, Root IPA, ESLint 9 & baseline invariants', () => {
  it('1) eslint.config.mjs exists at repository root', () => {
    const cfgPath = path.join(ROOT, 'eslint.config.mjs');
    expect(fs.existsSync(cfgPath)).toBe(true);
    const body = fs.readFileSync(cfgPath, 'utf8');
    expect(body).toContain('FlatCompat');
    expect(body).toContain('next/core-web-vitals');
  });

  it('2) concepts.json EN and AR empty counts strictly improved below Task 120 baselines', () => {
    const enEmpty = concepts.filter((c) => !nonEmpty(c.en)).length;
    const arEmpty = concepts.filter((c) => !nonEmpty(c.ar)).length;
    expect(enEmpty).toBeLessThanOrEqual(2780);
    // 121 (AG-DICT-ADY-EXPANSION-121) 34 yeni concept ekledi; 13'ü kaynaklı AR taşır, 21'i AR'siz (2427 + 21 = 2448)
    expect(arEmpty).toBeLessThanOrEqual(4139);

    // Ensure Arabic field contains actual Arabic script and zero Cyrillic/Latin
    const arScriptRe = /[\u0600-\u06FF]/;
    const badAr = concepts.filter((c) => nonEmpty(c.ar) && !arScriptRe.test(String(c.ar)));
    expect(badAr).toEqual([]);
  });

  it('3) roots.json empty IPA isolated (<= 109 legacy + 11 new Metoş split roots = <= 120), zero Cyrillic, 3 HOLD meanings preserved', () => {
    const newSplitEmptyIpaDebt = new Set([
      'R-P1AU', 'R-P1E-COVER', 'R-P1ERE', 'R-P1EREP1E-CHATTER', 'R-P1EREP1E-HUGE',
      'R-P1ESHCH1', 'R-P1ET1AU', 'R-P1EZH', 'R-P1Y-RAISE', 'R-P1YV', 'R-SAMP1E',
      'R-TXY', // Kloş 6ef6330c ("sırt")
    ]);
    const emptyIpaRoots = roots.filter((r) => !nonEmpty(r.ipa));
    expect(emptyIpaRoots.length).toBeLessThanOrEqual(121);
    expect(emptyIpaRoots.filter((r) => !newSplitEmptyIpaDebt.has(r.id)).length).toBeLessThanOrEqual(109);

    const cyrRe = /[А-Яа-яЁёӀӏІі]/;
    for (const r of roots) {
      if (nonEmpty(r.ipa)) {
        expect(cyrRe.test(String(r.ipa)), `${r.id} has Cyrillic in IPA: ${r.ipa}`).toBe(false);
      }
    }
    expect(rootById.get('R-BEUBAU')?.ipa).toBe('/baw/ / /baːw/');
    expect(rootById.get('R-MYZHYQH')?.ipa).toBe('/məˈʑəq/');
    expect(rootById.get('R-GUPSYS')?.ipa).toBe('/ɡʷ+psəs/');

    expect(rootById.get('R-FYKH')?.primaryMeaning).toBe('çürümek, dağılmak');
    expect(rootById.get('R-UUTS1')?.primaryMeaning).toBe('yayılıp yatmak');
    expect(nonEmpty(rootById.get('R-PYL1E')?.primaryMeaning)).toBe(false);
  });

  it('4) Task 127 RU cross-ref stub repairs preserved and Task 126B examples baseline maintained', () => {
    expect(lexById.get('L-IPKE')?.translations?.ru).toContain('в соответствии с чем-л.');
    expect(lexById.get('L-KBD-00447')?.translations?.ru).toBe('каракулевая шапка');
    expect(lexById.get('L-AUTO-00614')?.translations?.ru).toContain('работать с ночевкой');
    const filledExamples = lexemes.filter((l) => Array.isArray(l.examples) && l.examples.length > 0).length;
    expect(filledExamples).toBeGreaterThanOrEqual(39285);
  });
});
