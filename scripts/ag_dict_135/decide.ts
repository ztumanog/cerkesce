/**
 * AG-DICT-135 — Karar üretimi (salt-okunur; canonical dosya yazmaz).
 * Girdi: output/AG_DICT_135/candidates_all.json + attestations.json
 * Çıktı:
 *   output/AG_DICT_135/decisions_all.json
 *   docs/governance/reports/AG_DICT_135_DECISIONS.csv
 *
 * Çalıştırma: npx tsx scripts/ag_dict_135/decide.ts
 */
import fs from 'node:fs';
import path from 'node:path';
import {
  decideLexeme,
  evaluateCandidate,
  lexemeMeaningText,
  normalizeMatchForm,
  type CandidateVerdict,
  type DecisionClass,
  type MatchAttestation,
  type RootCandidate,
} from '../../src/lib/linguistic/adyKbdRootMatcher';

const OUT_DIR = path.join('output', 'AG_DICT_135');
const REPORTS = path.join('docs', 'governance', 'reports');

interface RecordRow {
  adyId: string;
  adyForm: string;
  normalizedAdyForm: string;
  adyPos: string;
  adyTr: string;
  adyEn: string;
  adyRu: string;
  adyConceptId: string | null;
  adySources: string[];
  adyNotes: string;
  adyHasKabardianDv: boolean;
  morphRoot: string | null;
  morphRootId: string | null;
  morphParse: string;
  candidates: RootCandidate[];
}

interface AttestForm {
  disk: { total: number; tier2Sources: string[]; tier3Sources: string[]; dialects: string[]; forms: string[] } | null;
  amaltus: { evidenceClass: string; page: string; evidenceText: string } | null;
  corpus: { hits: number; samples: Array<{ doc: string; page: number }> } | null;
}

const candsFile = JSON.parse(fs.readFileSync(path.join(OUT_DIR, 'candidates_all.json'), 'utf8')) as {
  meta: unknown;
  records: RecordRow[];
};
const att = JSON.parse(fs.readFileSync(path.join(OUT_DIR, 'attestations.json'), 'utf8')) as {
  forms: Record<string, AttestForm>;
  lexemeSources: Record<string, string[]>;
};

const AUTO_GEN_RE = /auto-generated|P3 auto/i;

function isRealSourceName(name: string): boolean {
  return Boolean(name) && !AUTO_GEN_RE.test(name);
}

function formEvidence(form: string): { names: string[]; corpusHits: number; corpusSamples: Array<{ doc: string; page: number }>; disk: AttestForm['disk']; amaltus: AttestForm['amaltus'] } {
  const key = normalizeMatchForm(form);
  const f = att.forms[key];
  const names: string[] = [];
  if (f?.disk) {
    for (const n of [...f.disk.tier2Sources, ...f.disk.tier3Sources]) if (isRealSourceName(n)) names.push(n);
  }
  return {
    names: [...new Set(names)],
    corpusHits: f?.corpus?.hits || 0,
    corpusSamples: f?.corpus?.samples || [],
    disk: f?.disk || null,
    amaltus: f?.amaltus || null,
  };
}

function buildAttestation(rec: RecordRow, c: RootCandidate): MatchAttestation & { evidence: Record<string, unknown> } {
  const adyEv = formEvidence(rec.adyForm);
  const kbdEv = formEvidence(c.kbdForm);
  const rootEv = c.rootForm ? formEvidence(c.rootForm) : null;
  const adyLexNames = (rec.adySources || []).filter(isRealSourceName);
  const kbdLexNames = (att.lexemeSources[c.kbdLexemeId] || []).filter(isRealSourceName);
  const adyNames = [...new Set([...adyLexNames, ...adyEv.names.slice(0, 4), ...adyEv.corpusSamples.slice(0, 2).map((s) => `corpus:${s.doc}:p${s.page}`)])];
  const kbdNames = [...new Set([...kbdLexNames, ...kbdEv.names.slice(0, 4), ...kbdEv.corpusSamples.slice(0, 2).map((s) => `corpus:${s.doc}:p${s.page}`)])];
  const amaltus = rootEv?.amaltus || null;
  return {
    adyAttested: adyNames.length > 0,
    adySourceNames: adyNames,
    kbdAttested: kbdNames.length > 0,
    kbdSourceNames: kbdNames,
    rootMorphemeAttested: Boolean(amaltus),
    rootMorphemeEvidence: amaltus ? `AMALTUS_KUMAHOV:${amaltus.evidenceClass}:p${amaltus.page}` : null,
    evidence: {
      adySources: adyLexNames,
      kbdSources: kbdLexNames,
      adyDiskTier2: adyEv.disk?.tier2Sources.length || 0,
      adyCorpusHits: adyEv.corpusHits,
      kbdDiskTier2: kbdEv.disk?.tier2Sources.length || 0,
      kbdCorpusHits: kbdEv.corpusHits,
      rootAmaltus: amaltus ? `${amaltus.evidenceClass}:p${amaltus.page}` : null,
    },
  };
}

const decisions = [];
const decisionCounts: Record<string, number> = {};
const candidateVerdictCounts: Record<string, number> = {};

for (const rec of candsFile.records) {
  const verdicts: Array<{ candidate: RootCandidate; verdict: CandidateVerdict; attestation: MatchAttestation; evidence: Record<string, unknown> }> = [];
  for (const c of rec.candidates) {
    const a = buildAttestation(rec, c);
    const verdict = evaluateCandidate(c, a);
    candidateVerdictCounts[verdict.decision] = (candidateVerdictCounts[verdict.decision] || 0) + 1;
    verdicts.push({ candidate: c, verdict, attestation: a, evidence: a.evidence });
  }
  const d = decideLexeme(
    rec.adyId,
    verdicts.map((v) => ({ candidate: v.candidate, verdict: v.verdict })),
  );
  decisionCounts[d.decision] = (decisionCounts[d.decision] || 0) + 1;
  const selectedVerdict = d.selectedCandidate
    ? verdicts.find((v) => v.candidate.kbdLexemeId === d.selectedCandidate!.kbdLexemeId)
    : undefined;
  decisions.push({
    adyId: rec.adyId,
    adyForm: rec.adyForm,
    adyPos: rec.adyPos,
    adyTr: rec.adyTr,
    adyEn: rec.adyEn,
    adyRu: rec.adyRu,
    adyConceptId: rec.adyConceptId,
    adySources: rec.adySources,
    morphRoot: rec.morphRoot,
    morphParse: rec.morphParse,
    decision: d.decision,
    reasonCodes: d.reasonCodes,
    candidateCount: d.candidateCount,
    selected: d.selectedCandidate
      ? {
          kbdLexemeId: d.selectedCandidate.kbdLexemeId,
          kbdForm: d.selectedCandidate.kbdForm,
          kbdDialect: d.selectedCandidate.kbdDialect,
          rootId: d.selectedCandidate.kbdRootId,
          rootForm: d.selectedCandidate.rootForm,
          wordFamilyId: d.selectedCandidate.kbdWordFamilyId,
          convertedForm: d.selectedCandidate.convertedForm,
          similarityScore: d.selectedCandidate.similarityScore,
          signals: d.selectedCandidate.signals,
          familyCompatible: d.selectedCandidate.familyCompatible,
          familyReasons: d.selectedCandidate.familyReasons,
          meaningFields: d.selectedCandidate.meaningFields,
          attestation: selectedVerdict?.attestation,
          evidence: selectedVerdict?.evidence,
        }
      : null,
    candidates: verdicts.map((v) => ({
      kbdLexemeId: v.candidate.kbdLexemeId,
      kbdForm: v.candidate.kbdForm,
      rootId: v.candidate.kbdRootId,
      rootForm: v.candidate.rootForm,
      wordFamilyId: v.candidate.kbdWordFamilyId,
      signals: v.candidate.signals,
      similarityScore: v.candidate.similarityScore,
      decision: v.verdict.decision,
      reasonCodes: v.verdict.reasonCodes,
      evidence: v.evidence,
    })),
  });
}

fs.writeFileSync(
  path.join(OUT_DIR, 'decisions_all.json'),
  JSON.stringify({ meta: { task: 'AG-DICT-135', snapshot: '4c5eea68', rootlessAdy: decisions.length, decisionCounts, candidateVerdictCounts }, decisions }),
);

// CSV (tüm köksüz ADY)
function csvCell(v: unknown): string {
  const s = String(v ?? '');
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}
const header = [
  'adyId', 'adyForm', 'adyPos', 'adyTr', 'decision', 'reasonCodes', 'candidateCount',
  'kbdLexemeId', 'kbdForm', 'kbdRootId', 'rootForm', 'kbdWordFamilyId', 'convertedForm',
  'similarityScore', 'signals', 'familyCompatible', 'meaningFields',
  'adyEvidenceSources', 'kbdEvidenceSources', 'rootMorphemeEvidence',
];
const lines = [header.join(',')];
for (const d of decisions) {
  const s = d.selected;
  lines.push([
    d.adyId, d.adyForm, d.adyPos, d.adyTr, d.decision, d.reasonCodes.join('|'), d.candidateCount,
    s?.kbdLexemeId || '', s?.kbdForm || '', s?.rootId || '', s?.rootForm || '', s?.wordFamilyId || '',
    s?.convertedForm || '', s?.similarityScore ?? '', (s?.signals || []).join('|'),
    s ? String(s.familyCompatible) : '', (s?.meaningFields || []).join('|'),
    (s?.attestation?.adySourceNames || []).join('; '), (s?.attestation?.kbdSourceNames || []).join('; '),
    s?.attestation?.rootMorphemeEvidence || '',
  ].map(csvCell).join(','));
}
fs.mkdirSync(REPORTS, { recursive: true });
fs.writeFileSync(path.join(REPORTS, 'AG_DICT_135_DECISIONS.csv'), lines.join('\n') + '\n', 'utf8');

console.log(JSON.stringify({ decisionCounts, candidateVerdictCounts }));
const verified = decisions.filter((d) => d.decision.startsWith('VERIFIED'));
console.log('verified:', verified.length);
for (const d of verified) console.log(d.decision, d.adyId, d.adyForm, '->', d.selected?.kbdForm, d.selected?.rootId, d.selected?.rootForm, d.selected?.wordFamilyId, d.selected?.signals.join('+'), JSON.stringify(d.selected?.attestation?.adySourceNames?.slice(0, 2)), JSON.stringify(d.selected?.attestation?.kbdSourceNames?.slice(0, 2)));
void lexemeMeaningText;
void (null as unknown as DecisionClass);
