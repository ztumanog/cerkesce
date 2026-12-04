// scripts/fix-loan-root.mjs  --  kelime-basi alinti kokunu grup kokune tasir
// Varsayilan DRY-RUN. Uygulamak icin: node scripts/fix-loan-root.mjs --apply
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const APPLY = process.argv.includes('--apply');
const OLD_ROOT = 'R-TRAGYEDIY';
const NEW_ROOT = 'R-LOAN-RUS';
const DIR = path.join('public', 'data', 'linguistic');

const files = new Map();
const load = (name) => {
  const p = path.join(DIR, name);
  if (!fs.existsSync(p)) return false;
  const raw = fs.readFileSync(p, 'utf8');
  const nl = raw.indexOf('\n');
  files.set(name, {
    p,
    raw,
    indent: nl < 0 ? undefined : (raw.slice(nl + 1).match(/^(\s+)/)?.[1].length ?? 2),
    data: JSON.parse(raw),
  });
  return true;
};
const rows = (name) => {
  const d = files.get(name)?.data;
  return Array.isArray(d) ? d : (d?.families ?? d?.roots ?? d?.lexemes ?? []);
};

if (!load('lexemes.json') || !load('roots.json')) throw new Error('lexemes/roots okunamadi');
const fam = load('families.json');

const touched = [];
for (const x of rows('lexemes.json')) {
  if (x.rootId === OLD_ROOT || (Array.isArray(x.rootIds) && x.rootIds.includes(OLD_ROOT))) {
    x.rootId = NEW_ROOT;
    x.rootIds = [NEW_ROOT];
    touched.push(x.id);
  }
}

const roots = rows('roots.json');
let nr = roots.find((r) => r.id === NEW_ROOT);
if (!nr) {
  nr = {
    id: NEW_ROOT, form: '', ipa: '',
    primaryMeaning: 'Rusca / uluslararasi alinti (grup kok)',
    secondaryMeanings: [], semanticDomains: [],
    source: 'loan-group-roots', wordFamily: null,
  };
  roots.push(nr);
}
nr.lexemeIds ??= [];

const old = roots.find((r) => r.id === OLD_ROOT);
if (!old) throw new Error(OLD_ROOT + ' roots.json icinde yok');
for (const id of old.lexemeIds ?? []) if (!nr.lexemeIds.includes(id)) nr.lexemeIds.push(id);
roots.splice(roots.indexOf(old), 1);

if (fam) {
  for (const f of rows('families.json')) {
    if (f.rootId === OLD_ROOT) f.rootId = NEW_ROOT;
    if (Array.isArray(f.rootIds)) {
      f.rootIds = [...new Set(f.rootIds.map((r) => (r === OLD_ROOT ? NEW_ROOT : r)))];
    }
  }
}

console.log((APPLY ? 'UYGULANIYOR' : 'DRY-RUN') + ' - ' + touched.length + ' lexeme: ' + touched.join(', '));
if (touched.length === 0) console.log('UYARI: hic lexeme dokunulmadi, eski kok yine de silinecek');
for (const [name, f] of files) {
  const out = JSON.stringify(f.data, null, f.indent);
  console.log('  ' + name + ': ' + f.raw.length + ' -> ' + out.length + ' bayt' + (out === f.raw ? ' (degismedi)' : ''));
  if (APPLY && out !== f.raw) fs.writeFileSync(f.p, out, 'utf8');
}

if (APPLY) {
  console.log('\nvalidator:');
  execFileSync('node', [path.join('scripts', 'validate-linguistic.mjs')], { stdio: 'inherit' });
} else {
  console.log('\nyazmak icin: node scripts/fix-loan-root.mjs --apply');
}
