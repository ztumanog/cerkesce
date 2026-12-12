import fs from 'node:fs';
import path from 'node:path';

const APPLY = process.argv.includes('--apply');
const dir = 'public/data/linguistic';
const P = (f) => path.join(dir, f);
const read = (f) => fs.readFileSync(P(f), 'utf8');
const BACKUP = 'D:/projeler/_backups_cerkesce';

function backup(f) {
  const ts = new Date().toISOString().replace(/[-:]/g, '').slice(0, 15);
  fs.mkdirSync(BACKUP, { recursive: true });
  const dst = path.join(BACKUP, f + '.' + ts + '.bak');
  fs.writeFileSync(dst, read(f));
  console.log('yedek ->', dst);
}
const indentOf = (raw) => (raw.match(/^\{\r?\n( +)"/) || [0, '  '])[1].length;
function writeJson(f, obj, raw) {
  const crlf = raw.includes('\r\n');
  let out = JSON.stringify(obj, null, indentOf(raw));
  if (crlf) out = out.replace(/\n/g, '\r\n');
  if (APPLY) { backup(f); fs.writeFileSync(P(f), out); }
}

const trRaw = read('concept-tr.json');
const tr = JSON.parse(trRaw);
const plan = [];
if (tr.ABADZEKH !== 'Abzeh, Abadzehler') plan.push(['ABADZEKH', tr.ABADZEKH, 'Abzeh, Abadzehler']);
if (tr.ABAZIN === 'ABAZA') plan.push(['ABAZIN', 'ABAZA', 'Abaza']);
if (tr.ABADZEKHI !== undefined) plan.push(['ABADZEKHI', tr.ABADZEKHI, '(silinir)']);
if (tr.ABDZAKH !== undefined && tr.ABDZAKH !== 'Abzeh, Abadzehler')
  plan.push(['ABDZAKH', tr.ABDZAKH, 'Abzeh, Abadzehler']);
tr.ABADZEKH = 'Abzeh, Abadzehler';
if (tr.ABAZIN === 'ABAZA') tr.ABAZIN = 'Abaza';
delete tr.ABADZEKHI;
if (tr.ABDZAKH !== undefined) tr.ABDZAKH = 'Abzeh, Abadzehler';
writeJson('concept-tr.json', tr, trRaw);

const mRaw = read('concept_mapping.json');
const map = JSON.parse(mRaw);
const mPlan = [['ABADZEKHI', 'ABADZEKH'], ['ABZ', 'ABAZIN'], ['ABDZAKH', 'ABADZEKH']]
  .filter(([k, v]) => map[k] !== undefined && map[k] !== v);
mPlan.forEach(([k, v]) => { map[k] = v; });
writeJson('concept_mapping.json', map, mRaw);

const lxRaw = read('lexemes.json');
const at = lxRaw.indexOf('L-VERIFIED-02166');
let lxNote = 'kayit bulunamadi';
if (at !== -1) {
  const a = Math.max(0, at - 400), b = Math.min(lxRaw.length, at + 700);
  const before = lxRaw.slice(a, b);
  const slice = before
    .replace(/"conceptId"\s*:\s*"ABADZEKH"/, '"conceptId": "ABAZIN"')
    .replace(/"tr"\s*:\s*"abazintsy"/, '"tr": "Abazinler"');
  lxNote = slice === before ? 'ALAN ADI ESLESMEDI - elle bak' : 'hazir';
  if (APPLY && slice !== before) {
    backup('lexemes.json');
    fs.writeFileSync(P('lexemes.json'), lxRaw.slice(0, a) + slice + lxRaw.slice(b));
  }
}

console.log('');
console.log('concept-tr:', plan);
console.log('mapping   :', mPlan);
console.log('lexemes   :', lxNote);
console.log(APPLY ? 'UYGULANDI' : 'DRY-RUN - uygulamak icin --apply ekle');