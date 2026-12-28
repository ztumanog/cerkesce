/**
 * AG-DICT-135 — 5.341 köksüz ADY lexeme için aday üretimi (salt-okunur).
 * Girdi: output/AG_DICT_135/snapshot_4c5eea68/*.json
 * Çıktı: output/AG_DICT_135/candidates_all.json
 *
 * Çalıştırma: npx tsx scripts/ag_dict_135/generate_candidates.ts
 */
import fs from 'node:fs';
import path from 'node:path';
import { DictionaryProvider } from '../../src/domain/morphology/DictionaryProvider';
import { MorphologyAnalyzer } from '../../src/domain/morphology/MorphologyAnalyzer';
import {
  buildCandidateIndexes,
  generateCandidates,
  isBlockedRoot,
  isShortRoot,
  lexemeMeaningText,
  normalizeMatchForm,
  type MatchLexeme,
  type MatchRoot,
  type MatchWordFamily,
} from '../../src/lib/linguistic/adyKbdRootMatcher';

const SNAP = path.join('output', 'AG_DICT_135', 'snapshot_4c5eea68');
const OUT_DIR = path.join('output', 'AG_DICT_135');

interface Lexeme extends MatchLexeme {
  meaning?: string;
  notes?: string;
  corroboratingSources?: string[];
  ipa?: string;
}

function readJson<T>(file: string): T {
  return JSON.parse(fs.readFileSync(path.join(SNAP, file), 'utf8')) as T;
}

const lexemes = readJson<Lexeme[]>('lexemes.json');
const roots = readJson<MatchRoot[]>('roots.json');
const families = readJson<MatchWordFamily[]>('word_families.json');

const indexes = buildCandidateIndexes(lexemes, roots, families);

const dp = new DictionaryProvider();
(dp as unknown as { loadLexemes: (l: unknown[]) => void }).loadLexemes(lexemes);
const analyzer = new MorphologyAnalyzer(dp as never, roots as never, lexemes as never);

const rootless = lexemes
  .filter(
    (l) =>
      l.dialect === 'ADY' &&
      !l.rootId &&
      (!l.rootIds || l.rootIds.length === 0),
  )
  .sort((a, b) => a.id.localeCompare(b.id));

const records = [];
const stats = {
  rootlessAdy: rootless.length,
  withCandidates: 0,
  totalCandidates: 0,
  bySignal: {} as Record<string, number>,
  blockedCandidateRows: 0,
  shortRootCandidateRows: 0,
};

for (const ady of rootless) {
  const candidates = generateCandidates(ady, indexes);
  let morphRoot: string | null = null;
  let morphRootId: string | null = null;
  let morphParse = '';
  try {
    const a = analyzer.analyze(ady.form) as unknown as {
      root?: string;
      rootId?: string | null;
      morphemes?: Array<{ morpheme?: string }>;
    };
    morphRoot = a.root || null;
    morphRootId = a.rootId || null;
    morphParse = (a.morphemes || []).map((m) => m.morpheme || '').filter(Boolean).join('+');
  } catch {
    /* analyzer başarısız olursa aday yine de korunur */
  }
  for (const c of candidates) {
    c.morphParse = morphParse;
    for (const s of c.signals) stats.bySignal[s] = (stats.bySignal[s] || 0) + 1;
    if (c.blockedRoot) stats.blockedCandidateRows += 1;
    if (c.shortRoot) stats.shortRootCandidateRows += 1;
  }
  if (candidates.length) stats.withCandidates += 1;
  stats.totalCandidates += candidates.length;
  records.push({
    adyId: ady.id,
    adyForm: ady.form,
    normalizedAdyForm: normalizeMatchForm(ady.form),
    adyPos: ady.pos || ady.partOfSpeech || '',
    adyTr: lexemeMeaningText(ady, 'tr'),
    adyEn: lexemeMeaningText(ady, 'en'),
    adyRu: lexemeMeaningText(ady, 'ru'),
    adyConceptId: ady.conceptId || null,
    adySources: ady.sources || [],
    adyNotes: ady.notes || '',
    adyHasKabardianDv: Boolean(ady.dialectVariants?.kabardian),
    morphRoot,
    morphRootId,
    morphParse,
    candidates,
  });
}

// Kelime kökü adayları için ek kök tarafı bilgisi zaten RootCandidate içinde.
function summarize() {
  const conv = records.filter((r) => r.candidates.some((c) => c.signals.includes('CONVERSION_EXACT')));
  const formal = conv.filter((r) =>
    r.candidates.some(
      (c) =>
        c.signals.includes('CONVERSION_EXACT') &&
        !c.blockedRoot &&
        !c.shortRoot &&
        c.rootInConverted &&
        c.meaningFields.length > 0 &&
        c.homonymRootIds.length === 0,
    ),
  );
  const nearClose = records.filter((r) =>
    r.candidates.some((c) => c.signals.includes('MEANING_SIMILARITY') && c.similarityScore >= 0.75),
  );
  const dvOnly = records.filter((r) =>
    r.candidates.some((c) => c.signals.includes('DIALECT_VARIANT') && !c.signals.includes('CONVERSION_EXACT')),
  );
  return {
    convExactLexemes: conv.length,
    formalEligibleLexemes: formal.length,
    nearCognateLexemes: nearClose.length,
    dvOnlyLexemes: dvOnly.length,
  };
}

const output = {
  meta: {
    task: 'AG-DICT-135',
    snapshot: 'snapshot_4c5eea68',
    generatedAt: new Date().toISOString(),
    rules: {
      blockedRoots: ['R-GU'],
      minRootGraphemes: 3,
      meaningSimilarityMin: 0.6,
      nearCognateSimilarityMin: 0.75,
    },
    stats,
    summary: summarize(),
  },
  records,
};

fs.mkdirSync(OUT_DIR, { recursive: true });
const outPath = path.join(OUT_DIR, 'candidates_all.json');
fs.writeFileSync(outPath, JSON.stringify(output));
console.log(JSON.stringify({ outPath, stats, summary: output.meta.summary, bytes: fs.statSync(outPath).size }));
console.log('rootless sample', rootless.length, rootless[0]?.id, 'roots', roots.length, 'families', families.length);
void isBlockedRoot;
void isShortRoot;
