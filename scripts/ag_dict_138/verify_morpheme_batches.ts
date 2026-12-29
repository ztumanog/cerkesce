/**
 * AG-DICT-138 Package B: Verify every candidate in candidate_pool_raw.json
 * against the real TypeScript MorphologyAnalyzer (with real lexemes & roots).
 * Writes output/AG_DICT_138/candidate_pool_verified.json
 */

import fs from 'node:fs';
import path from 'node:path';
import { MorphologyAnalyzer } from '../../src/domain/morphology/MorphologyAnalyzer';
import { DictionaryProvider } from '../../src/domain/morphology/DictionaryProvider';

const REPO_ROOT = path.resolve('D:/projeler/Cerkesce');
const LING_DIR = path.join(REPO_ROOT, 'public', 'data', 'linguistic');
const OUT_DIR = path.join(REPO_ROOT, 'output', 'AG_DICT_138');

interface Candidate {
  lexemeId: string;
  form: string;
  dialect: string;
  pos: string;
  rootId: string;
  wordFamilyId: string;
  meaningTr: string;
  morphemeId: string;
  rule: string;
  affixForm: string;
  structure: string;
  baseLexemeId: string;
  baseForm: string;
  basePos: string;
  baseDialect: string;
  baseMeaningTr: string;
  expectedEngineToken: string;
}

function normPal(s: string): string {
  return (s || '').trim().toLowerCase().replace(/[ӀӏІ]/g, 'Ӏ');
}

function main() {
  const lexemes = JSON.parse(fs.readFileSync(path.join(LING_DIR, 'lexemes.json'), 'utf-8'));
  const roots = JSON.parse(fs.readFileSync(path.join(LING_DIR, 'roots.json'), 'utf-8'));
  const pools: Record<string, Candidate[]> = JSON.parse(
    fs.readFileSync(path.join(OUT_DIR, 'candidate_pool_raw.json'), 'utf-8'),
  );

  const provider = new DictionaryProvider();
  provider.loadLexemes(lexemes);
  const analyzer = new MorphologyAnalyzer(provider, roots, lexemes);

  const results: Record<string, any[]> = {};
  console.log('MorphologyAnalyzer verification summary:');

  for (const [mid, list] of Object.entries(pools)) {
    const out: any[] = [];
    let agreed = 0;
    for (const c of list) {
      const r = analyzer.analyze(c.form);
      const token = normPal(c.expectedEngineToken);
      const tokensFound: string[] = [];

      for (const m of r.morphemes || []) {
        tokensFound.push(normPal(m.morpheme));
      }
      if (r.derivation?.suffix) tokensFound.push(normPal(r.derivation.suffix));
      for (const p of r.verbPrefixes?.prefixes || []) {
        tokensFound.push(normPal((p as any).prefix || (p as any).morpheme || ''));
      }
      if (r.verbPrefixes?.negation) tokensFound.push('мы');

      // Check prefix/suffix match explicitly
      let engineMatched = false;
      if (c.rule === 'prefix_causative') {
        engineMatched =
          tokensFound.includes('гъэ') ||
          Boolean(r.verbPrefixes?.prefixes?.some((p: any) => p.type === 'causative' || normPal(p.prefix || p.morpheme || '') === 'гъэ'));
      } else if (c.rule === 'prefix_negative') {
        engineMatched =
          tokensFound.includes('мы') ||
          Boolean(r.verbPrefixes?.negation) ||
          Boolean(r.verbPrefixes?.prefixes?.some((p: any) => p.type === 'negation' || normPal(p.prefix || p.morpheme || '') === 'мы'));
      } else {
        engineMatched =
          tokensFound.includes(token) ||
          (c.morphemeId === 'M-NSHE2' && (tokensFound.includes('ншэ') || tokensFound.includes('нчъэ') || tokensFound.includes('нчъ'))) ||
          (c.morphemeId === 'M-SHXUE' && (tokensFound.includes('шхуэ') || tokensFound.includes('ышхуэ') || tokensFound.includes('шхо') || tokensFound.includes('ышхо')));
      }

      if (engineMatched) agreed++;
      out.push({
        ...c,
        engineMatched,
        engineSource: r.source,
        engineRoot: r.root,
        engineRootId: r.rootId || null,
        engineConfidence: r.confidence,
        engineConfidenceLevel: r.confidenceLevel,
        engineIsVerified: r.isVerified,
        engineTokens: [...new Set(tokensFound.filter(Boolean))],
      });
    }
    results[mid] = out;
    console.log(`  ${mid.padEnd(15)}: ${agreed}/${list.length} engine-corroborated`);
  }

  const outPath = path.join(OUT_DIR, 'candidate_pool_verified.json');
  fs.writeFileSync(outPath, JSON.stringify(results, null, 2) + '\n', 'utf-8');
  console.log(`Saved: ${outPath}`);
}

main();
