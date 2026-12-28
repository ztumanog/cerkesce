/**
 * AG-DICT-135 — Metoş'a teslim paketleri (salt-okunur; canonical dosya yazmaz).
 * Girdi: output/AG_DICT_135/decisions_all.json + güncel public/data/linguistic/lexemes.json (delta)
 * Çıktı: docs/governance/reports/AG_DICT_135_*.{json,csv}
 */
import fs from 'node:fs';
import path from 'node:path';

const OUT_DIR = path.join('output', 'AG_DICT_135');
const REPORTS = path.join('docs', 'governance', 'reports');
const CURRENT_LEX = path.join('public', 'data', 'linguistic', 'lexemes.json');

interface Selected {
  kbdLexemeId: string;
  kbdForm: string;
  kbdDialect: string;
  rootId: string | null;
  rootForm: string | null;
  wordFamilyId: string | null;
  convertedForm: string;
  similarityScore: number;
  signals: string[];
  familyCompatible: boolean;
  familyReasons: string[];
  meaningFields: string[];
  attestation: {
    adyAttested: boolean;
    adySourceNames: string[];
    kbdAttested: boolean;
    kbdSourceNames: string[];
    rootMorphemeAttested: boolean;
    rootMorphemeEvidence: string | null;
  };
  evidence: Record<string, unknown>;
}
interface DecisionRow {
  adyId: string;
  adyForm: string;
  adyPos: string;
  adyTr: string;
  decision: string;
  reasonCodes: string[];
  candidateCount: number;
  selected: Selected | null;
  candidates: Array<{ kbdLexemeId: string; kbdForm: string; rootId: string | null; rootForm: string | null; decision: string; reasonCodes: string[]; signals: string[]; similarityScore: number }>;
}

const dec = JSON.parse(fs.readFileSync(path.join(OUT_DIR, 'decisions_all.json'), 'utf8')) as {
  meta: Record<string, unknown>;
  decisions: DecisionRow[];
};
const current = JSON.parse(fs.readFileSync(CURRENT_LEX, 'utf8')) as Array<{ id: string; rootId?: string | null; rootIds?: string[]; wordFamilyId?: string | null; form?: string; dialect?: string }>;
const currentById = new Map(current.map((l) => [l.id, l]));
const currentRootlessAdy = current.filter((l) => l.dialect === 'ADY' && !l.rootId && (!l.rootIds || l.rootIds.length === 0));
const currentRootlessIds = new Set(currentRootlessAdy.map((l) => l.id));

function toPackageRow(d: DecisionRow) {
  const s = d.selected!;
  const cur = currentById.get(d.adyId);
  return {
    id: d.adyId,
    ady_form: d.adyForm,
    ady_pos: d.adyPos,
    tr: d.adyTr,
    decision: d.decision,
    rootId: s.rootId,
    rootIds: s.rootId ? [s.rootId] : [],
    wordFamilyId: d.decision === 'VERIFIED_FAMILY' ? s.wordFamilyId : null,
    wordFamilyIdObservedOnKbd: s.wordFamilyId,
    rootForm: s.rootForm,
    kbdLexemeId: s.kbdLexemeId,
    kbdForm: s.kbdForm,
    kbdDialect: s.kbdDialect,
    convertedForm: s.convertedForm,
    signals: s.signals,
    similarityScore: s.similarityScore,
    familyReasons: s.familyReasons,
    meaningFields: s.meaningFields,
    adySources: s.attestation.adySourceNames,
    kbdSources: s.attestation.kbdSourceNames,
    rootMorphemeEvidence: s.attestation.rootMorphemeEvidence,
    reasonCodes: d.reasonCodes,
    alreadyBoundAtHead: Boolean(cur?.rootId),
    currentHeadRootId: cur?.rootId || null,
    currentHeadRootless: currentRootlessIds.has(d.adyId),
    applyMode: d.decision === 'VERIFIED_FAMILY' ? 'rootId+rootIds+wordFamilyId' : 'rootId+rootIds',
    applyInstruction: 'Yalnızca rootId boşsa yaz; rootIds=[rootId]; wordFamilyId sadece applyMode root+family ise; başka alana dokunma.',
  };
}

const verifiedFamily = dec.decisions.filter((d) => d.decision === 'VERIFIED_FAMILY').map(toPackageRow);
const verifiedRoot = dec.decisions.filter((d) => d.decision === 'VERIFIED_ROOT').map(toPackageRow);
const review = dec.decisions.filter((d) => d.decision === 'REVIEW');
const candidates = dec.decisions.filter((d) => d.decision === 'CANDIDATE');

const meta = {
  task: 'AG-DICT-135',
  snapshot: '4c5eea68',
  snapshotMeta: dec.meta,
  currentHeadRootlessAdy: currentRootlessAdy.length,
  note: 'Bu paket canonical veriye yazmaz; Metoş uygular.',
  counts: {
    VERIFIED_FAMILY: verifiedFamily.length,
    VERIFIED_ROOT: verifiedRoot.length,
    CANDIDATE: candidates.length,
    REVIEW: review.length,
  },
};

function writeJson(name: string, payload: unknown) {
  fs.writeFileSync(path.join(REPORTS, name), JSON.stringify(payload, null, 1));
}
function csvCell(v: unknown): string {
  const s = String(v ?? '');
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

writeJson('AG_DICT_135_HANDOFF_PACKAGE.json', {
  meta,
  verifiedFamily,
  verifiedRoot,
});
writeJson('AG_DICT_135_VERIFIED_PACKAGE.json', [...verifiedFamily, ...verifiedRoot]);

const header = [
  'id', 'ady_form', 'tr', 'decision', 'rootId', 'wordFamilyId', 'rootForm', 'kbdLexemeId', 'kbdForm',
  'convertedForm', 'signals', 'similarityScore', 'familyReasons', 'meaningFields',
  'adySources', 'kbdSources', 'rootMorphemeEvidence', 'reasonCodes',
  'alreadyBoundAtHead', 'currentHeadRootId', 'currentHeadRootless', 'applyMode',
];
function writeCsv(name: string, rows: ReturnType<typeof toPackageRow>[]) {
  const lines = [header.join(',')];
  for (const r of rows) {
    const rec = r as unknown as Record<string, unknown>;
    lines.push(
      header
        .map((h) => {
          const v = rec[h];
          if (Array.isArray(v)) return csvCell(v.join('|'));
          if (v === null || v === undefined) return '';
          return csvCell(v);
        })
        .join(','),
    );
  }
  fs.writeFileSync(path.join(REPORTS, name), lines.join('\n') + '\n', 'utf8');
}
writeCsv('AG_DICT_135_VERIFIED_FAMILY_PACKAGE.csv', verifiedFamily);
writeCsv('AG_DICT_135_VERIFIED_ROOT_PACKAGE.csv', verifiedRoot);

// REVIEW + CANDIDATE listesi (Metoş/insan incelemesi için)
const reviewHeader = ['id', 'ady_form', 'tr', 'decision', 'reasonCodes', 'candidateCount', 'kbdLexemeId', 'kbdForm', 'rootId', 'rootForm', 'wordFamilyId', 'signals', 'similarityScore', 'familyCompatible', 'meaningFields', 'adySources', 'kbdSources'];
const reviewLines = [reviewHeader.join(',')];
for (const d of [...decisionsOrder(review), ...decisionsOrder(candidates)]) {
  const s = d.selected;
  const top = d.candidates[0];
  reviewLines.push(
    [
      d.adyId, d.adyForm, d.adyTr, d.decision, d.reasonCodes.join('|'), d.candidateCount,
      s?.kbdLexemeId || top?.kbdLexemeId || '', s?.kbdForm || top?.kbdForm || '',
      s?.rootId || top?.rootId || '', s?.rootForm || top?.rootForm || '',
      (s as Selected | null)?.wordFamilyId || '', (s?.signals || top?.signals || []).join('|'),
      s?.similarityScore ?? top?.similarityScore ?? '', s ? String(s.familyCompatible) : '',
      (s?.meaningFields || []).join('|'),
      (s?.attestation?.adySourceNames || []).slice(0, 4).join('; '),
      (s?.attestation?.kbdSourceNames || []).slice(0, 4).join('; '),
    ]
      .map(csvCell)
      .join(','),
  );
}
fs.writeFileSync(path.join(REPORTS, 'AG_DICT_135_REVIEW_AND_CANDIDATES.csv'), reviewLines.join('\n') + '\n', 'utf8');
function decisionsOrder(rows: DecisionRow[]): DecisionRow[] {
  return rows;
}

console.log(
  JSON.stringify({
    verifiedFamily: verifiedFamily.length,
    verifiedRoot: verifiedRoot.length,
    alreadyBoundAtHead: [...verifiedFamily, ...verifiedRoot].filter((r) => r.alreadyBoundAtHead).map((r) => r.id),
    currentHeadRootlessAdy: currentRootlessAdy.length,
    snapshotRootlessNotInHead: dec.decisions.filter((d) => !currentRootlessIds.has(d.adyId)).length,
  }),
);
