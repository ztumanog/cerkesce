#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';

const argv = process.argv.slice(2);
const flag = n => {
  const hit = argv.find(a => a.startsWith(`--${n}=`));
  return hit ? hit.split('=').slice(1).join('=') : null;
};
const STRICT = argv.includes('--strict');
const JSON_OUT = argv.includes('--json');
const TARGETS = (flag('root') || '').split(',').map(s => s.trim()).filter(Boolean);

const DATA_DIRS = ['public/data/linguistic'];
const locate = file => DATA_DIRS.map(d => path.join(d, file)).find(p => fs.existsSync(p));
const load = file => {
  const p = locate(file);
  if (!p) { console.error(`[bulunamadi] ${file} | denenen: ${DATA_DIRS.join(' | ')}`); process.exit(2); }
  return JSON.parse(fs.readFileSync(p, 'utf8'));
};
const asList = (raw, key) => {
  if (Array.isArray(raw)) return raw;
  if (raw && typeof raw === 'object') {
    if (Array.isArray(raw[key])) return raw[key];
    return Object.entries(raw).map(([id, v]) => (v && typeof v === 'object' ? { id, ...v } : { id }));
  }
  return [];
};

const roots = asList(load('roots.json'), 'roots');
const lexemes = asList(load('lexemes.json'), 'lexemes');

const rid = r => r.id ?? r.rootId ?? null;
const lid = l => l.id ?? l.lexemeId ?? '?';
const donorOf = r => r.donorLanguage ?? r.donor ?? null;
const etymOf = x => x.etymologyType ?? x.etymology ?? null;
const rootRef = l => l.rootId ?? (Array.isArray(l.rootIds) ? l.rootIds[0] : null);
const GROUP = /^R-(?:LOAN|BORROWED)-[A-Z][A-Z0-9-]*$/;
const isGroup = r => GROUP.test(rid(r) ?? '');
const LOAN = new Set(['loanword', 'borrowed']);
const NATIVE = new Set(['native', 'inherited']);

const byId = new Map(roots.map(r => [rid(r), r]));
const groupRoots = roots.filter(isGroup);
const linked = new Set(lexemes.map(rootRef).filter(Boolean));
const errors = [];
const warns = [];
const W = m => (STRICT ? errors : warns).push(m);
const inTarget = id => !TARGETS.length || TARGETS.includes(id);

for (const r of groupRoots) {
  const id = rid(r);
  if (!inTarget(id)) continue;
  const want = (id.match(GROUP) || [])[1];
  if ((r.form ?? '') !== '') errors.push(`G1 ${id}: form bos olmali, bulunan "${r.form}"`);
  if (!LOAN.has(etymOf(r))) errors.push(`G1 ${id}: etymologyType borrowed/loanword olmali, bulunan "${etymOf(r)}"`);
  const d = donorOf(r);
  if (d && want && d.toLowerCase() !== want.toLowerCase()) errors.push(`G1 ${id}: donorLanguage "${d}" != id "${want}"`);
  if (!d) W(`G1 ${id}: donorLanguage bos/eksik`);
  if (!r.source) W(`G1 ${id}: source bos`);
}

for (const l of lexemes) {
  const rc = rootRef(l);
  const et = etymOf(l);
  if (Array.isArray(l.rootIds) && l.rootIds.length && rc && rc !== l.rootIds[0])
    errors.push(`G4 ${lid(l)}: rootId (${rc}) != rootIds[0] (${l.rootIds[0]})`);
  if (!inTarget(rc)) continue;
  if (LOAN.has(et)) {
    const r = byId.get(rc);
    if (!rc) errors.push(`G2 ${lid(l)}: alinti ama rootId yok`);
    else if (!r) errors.push(`G2 ${lid(l)}: cozulemeyen rootId ${rc}`);
    else if (!isGroup(r)) W(`G2 ${lid(l)}: "${et}" ama kelime-basi kokte ${rc}`);
    else if (l.donorLanguage && donorOf(r) && String(l.donorLanguage).toLowerCase() !== String(donorOf(r)).toLowerCase())
      errors.push(`G2 ${lid(l)}: lexeme.donor ${l.donorLanguage} != ${rc}.donor ${donorOf(r)}`);
  }
  if (NATIVE.has(et) && rc && byId.has(rc) && isGroup(byId.get(rc)))
    errors.push(`G3 ${lid(l)}: native ama grup kokune bagli (${rc})`);
}

for (const r of groupRoots) {
  if (!inTarget(rid(r))) continue;
  if (!linked.has(rid(r))) W(`G5 ${rid(r)}: hic lexeme bagli degil`);
}

const fam = new Map();
for (const l of lexemes) {
  const fid = l.wordFamilyId;
  if (!fid || !inTarget(rootRef(l))) continue;
  if (!fam.has(fid)) fam.set(fid, []);
  fam.get(fid).push(l);
}
for (const [fid, ms] of fam) {
  const g = new Set(ms.map(rootRef).filter(x => x && byId.has(x) && isGroup(byId.get(x))));
  const n = new Set(ms.map(rootRef).filter(x => x && byId.has(x) && !isGroup(byId.get(x))));
  if (g.size && n.size) W(`G6 ${fid}: aile bolunmus - grup [${[...g]}] / diger [${[...n]}]`);
}

const stats = {
  roots: roots.length, groupRoots: groupRoots.length, lexemes: lexemes.length,
  scannedTargets: TARGETS.length ? TARGETS.join(',') : 'TUMU',
  errors: errors.length, warnings: warns.length,
};

if (JSON_OUT) console.log(JSON.stringify({ stats, errors, warnings: warns }, null, 2));
else {
  console.log('\n=== loan-group-roots ===');
  console.log(`kok: ${stats.roots} (grup ${stats.groupRoots}) | lexeme: ${stats.lexemes} | hedef: ${stats.scannedTargets}`);
  console.log(`HATA: ${stats.errors}   UYARI: ${stats.warnings}${STRICT ? '  (--strict)' : ''}\n`);
  errors.forEach(e => console.log('  x ' + e));
  warns.slice(0, 25).forEach(w => console.log('  ! ' + w));
  if (warns.length > 25) console.log(`  ... +${warns.length - 25} uyari, hepsi icin --json`);
  if (!errors.length && !warns.length) console.log('  temiz.');
  console.log('');
}
process.exit(errors.length ? 1 : 0);
