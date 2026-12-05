// scripts/fix-loan-roots-bulk.mjs -- kelime-basi sync koklerini donor-dil grup kokune tasir
// etymology = duz METIN (Turkce) VEYA nesne olabilir; ikisini de okur.
// Varsayilan DRY-RUN + CSV. Uygulamak icin: node scripts/fix-loan-roots-bulk.mjs --apply
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const APPLY = process.argv.includes('--apply');
const DIR = path.join('public', 'data', 'linguistic');
const CSV = path.join('curation', 'loan_root_candidates.csv');

// oncelik sirasi onemlidir: "Arapca/Farsca" -> ilk eslesen kazanir (ARB)
const GROUPS = [
  [/r[üu]s/i,           'R-LOAN-RUS', 'Rusca alinti (grup kok)'],
  [/arap/i,             'R-LOAN-ARB', 'Arapca alinti (grup kok)'],
  [/fars|farça|pers|acem/i, 'R-LOAN-PER', 'Farsca alinti (grup kok)'],
  [/t[üu]rk|osmanl/i,   'R-LOAN-TUR', 'Turkce alinti (grup kok)'],
  [/i̇?bran|hebr/i,      'R-LOAN-HEB', 'Ibranice alinti (grup kok)'],
  [/abhaz/i,            'R-LOAN-ABK', 'Abhazca alinti (grup kok)'],
  [/ingliz/i,           'R-LOAN-ENG', 'Ingilizce alinti (grup kok)'],
  [/frans/i,            'R-LOAN-FRA', 'Fransizca alinti (grup kok)'],
  [/latin/i,            'R-LOAN-LAT', 'Latince alinti (grup kok)'],
  [/yunan/i,            'R-LOAN-GRK', 'Yunanca alinti (grup kok)'],
  [/mo[ğg]ol/i,         'R-LOAN-MOG', 'Mogolca alinti (grup kok)'],
];

const etyText = (x) => {
  const e = x.etymology;
  if (e == null) return '';
  if (typeof e === 'object') return String(e.sourceLanguage ?? e.language ?? e.origin ?? e.from ?? '');
  return String(e);
};

const files = new Map();
const load = (name) => {
  const p = path.join(DIR, name);
  if (!fs.existsSync(p)) return false;
  const raw = fs.readFileSync(p, 'utf8');
  const nl = raw.indexOf('\n');
  files.set(name, { p, raw, crlf: raw.includes('\r\n'),
    indent: nl < 0 ? undefined : (raw.slice(nl + 1).match(/^(\s+)/)?.[1].length ?? 2),
    data: JSON.parse(raw) });
  return true;
};
const rows = (name) => {
  const d = files.get(name)?.data;
  return Array.isArray(d) ? d : (d?.families ?? d?.roots ?? d?.lexemes ?? []);
};

if (!load('lexemes.json') || !load('roots.json')) throw new Error('lexemes/roots okunamadi');
const fam = load('families.json');

const members = new Map();
for (const x of rows('lexemes.json')) {
  if (!x.rootId) continue;
  if (!members.has(x.rootId)) members.set(x.rootId, []);
  members.get(x.rootId).push(x);
}

const plan = new Map();
const unmapped = [];
let mixed = 0, multi = 0;

for (const r of rows('roots.json')) {
  if (r.id.startsWith('R-LOAN-')) continue;
  if (!/lexemes-sync/.test(String(r._source ?? r.source ?? ''))) continue;
  const ms = members.get(r.id) || [];
  if (ms.length === 0 || ms.length > 2) continue;
  const loans = ms.filter((x) => x.etymologyType === 'loanword');
  if (loans.length === 0) continue;
  if (loans.length < ms.length) mixed += 1;

  let target = null;
  for (const x of loans) {
    const t = etyText(x);
    const hits = GROUPS.filter((g) => g[0].test(t));
    if (hits.length > 1) multi += 1;
    if (hits.length) { target = hits[0][1]; break; }
  }
  if (!target) { unmapped.push({ r, ms, ety: loans.map(etyText).find(Boolean) || '' }); continue; }
  plan.set(r.id, target);
}

const perTarget = new Map();
for (const t of plan.values()) perTarget.set(t, (perTarget.get(t) ?? 0) + 1);

console.log((APPLY ? 'UYGULANIYOR' : 'DRY-RUN'));
console.log('  aday kok (kelime-basi + loanword) : ' + (plan.size + unmapped.length));
console.log('  hedefi bilinen (tasinabilir)     : ' + plan.size);
for (const [t, n] of [...perTarget].sort((a, b) => b[1] - a[1])) console.log('    ' + t + ' : ' + n);
console.log('  hedefi BILINMIYEN (kuyruk)        : ' + unmapped.length);
console.log('  karisik kok (native+loanword)     : ' + mixed + '   cok-donorlu eslesme: ' + multi);

const etyFreq = new Map();
for (const u of unmapped) { const s = u.ety || '(bos/ety yok)'; etyFreq.set(s, (etyFreq.get(s) ?? 0) + 1); }
console.log('  kuyruk etimoloji ornekleri (frekans):');
for (const [s, n] of [...etyFreq].sort((a, b) => b[1] - a[1]).slice(0, 12)) console.log('    ' + n + 'x  ' + s.slice(0, 60));

const q = (s) => '"' + String(s ?? '').replace(/"/g, '""') + '"';
const lines = ['rootId,rootForm,action,lexemeIds,lexemeForms,etymologyTypes,etymologyText'];
for (const [oldId, t] of plan) {
  const ms = members.get(oldId) || [];
  lines.push([q(oldId), q((rows('roots.json').find((r) => r.id === oldId) || {}).form), q(t),
    q(ms.map((m) => m.id)), q(ms.map((m) => m.form)), q(ms.map((m) => m.etymologyType)),
    q(ms.map((m) => etyText(m)).join(' | '))].join(','));
}
for (const u of unmapped) {
  lines.push([q(u.r.id), q(u.r.form), 'UNMAPPED',
    q(u.ms.map((m) => m.id)), q(u.ms.map((m) => m.form)), q(u.ms.map((m) => m.etymologyType)),
    q(u.ms.map((m) => etyText(m)).join(' | '))].join(','));
}
fs.writeFileSync(CSV, lines.join('\r\n') + '\r\n', 'utf8');
console.log('  CSV: ' + CSV + ' (' + lines.length + ' satir)');

if (!APPLY) { console.log('\nyazmak icin: node scripts/fix-loan-roots-bulk.mjs --apply'); process.exit(0); }

const roots = rows('roots.json');
const ensure = (id, meaning) => {
  let g = roots.find((r) => r.id === id);
  if (!g) {
    g = { id, form: '', ipa: '', primaryMeaning: meaning, secondaryMeanings: [],
      semanticDomains: [], source: 'loan-group-roots', wordFamily: null, lexemeIds: [] };
    roots.push(g);
  }
  g.lexemeIds ??= [];
  return g;
};

let moved = 0;
for (const [oldId, target] of plan) {
  const old = roots.find((r) => r.id === oldId);
  if (!old) continue;
  const g = ensure(target, (GROUPS.find((x) => x[1] === target) || [])[2]);
  for (const x of members.get(oldId) || []) {
    x.rootId = target; x.rootIds = [target];
    if (!g.lexemeIds.includes(x.id)) g.lexemeIds.push(x.id);
    moved += 1;
  }
  roots.splice(roots.indexOf(old), 1);
  if (fam) for (const f of rows('families.json')) {
    if (f.rootId === oldId) f.rootId = target;
    if (Array.isArray(f.rootIds) && f.rootIds.includes(oldId)) {
      f.rootIds = [...new Set(f.rootIds.map((r) => (r === oldId ? target : r)))];
    }
  }
}
console.log('  tasunan lexeme: ' + moved);
for (const [name, f] of files) {
  let out = JSON.stringify(f.data, null, f.indent);
  if (f.crlf) out = out.replace(/\n/g, '\r\n');
  if (f.raw.endsWith('\n') && !out.endsWith('\n')) out += f.crlf ? '\r\n' : '\n';
  console.log('  ' + name + ': ' + f.raw.length + ' -> ' + out.length + ' bayt' + (out === f.raw ? ' (degismedi)' : ''));
  if (out !== f.raw) fs.writeFileSync(f.p, out, 'utf8');
}
console.log('\nvalidator:');
execFileSync('node', [path.join('scripts', 'validate-linguistic.mjs')], { stdio: 'inherit' });
