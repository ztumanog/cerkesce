import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';

const CWD = process.cwd();
const DIR = path.join(CWD, 'public/data/linguistic');
const FILE = path.join(DIR, 'lexemes.json');
const raw = fs.readFileSync(FILE, 'utf8');

// Format tespiti - Co-pilot'un mantigi, aynen koru
const hasBom = raw.charCodeAt(0) === 0xfeff;
const clean0 = hasBom ? raw.slice(1) : raw;
const crlf = clean0.includes('\r\n');
const clean = crlf ? clean0.replace(/\r\n/g, '\n') : clean0;
const trailingNl = clean.endsWith('\n');
const body = trailingNl ? clean.slice(0, -1) : clean;
const lex = JSON.parse(body);
const style = body === JSON.stringify(lex) ? 'compact'
  : body === JSON.stringify(lex, null, 2) ? 'indent2'
  : body === JSON.stringify(lex, null, 4) ? 'indent4'
  : null;
if (!style) throw new Error('Format taninamadi, yazma durduruldu.');

const fixes = {
  'L-AUTO-01573': 'tur',
  'L-XOBBI': 'eng',
  'L-BLOG': 'eng',
  'L-BLOGER': 'eng',
  'L-BOKS': 'eng',
  'L-BREND': 'eng',
};

console.log('=== DONOR DUZELTME 6 KAYIT | APPLY ===');
for (const l of lex) {
  const hedef = fixes[l.id];
  if (!hedef) continue;
  const eskiTop = l.donorLanguage ?? l.donor ?? '(yok)';
  const et = l.etymology;
  const eskiEt = (et && typeof et === 'object') ? (et.donorLanguage ?? et.donor ?? '(yok)') : '(etymology yok)';
  console.log(`  ${l.id} (${l.form}): top:${eskiTop} / ety:${eskiEt} -> ${hedef}`);
  // Ust alan varsa yaz, yoksa acma - varsa guncelle
  if ('donorLanguage' in l) l.donorLanguage = hedef;
  else if ('donor' in l) l.donor = hedef;
  else l.donorLanguage = hedef; // hic yoksa uste ac, yoksa kontrol yine uyusmazlik verir
  // Etymology icinde varsa orayi da senkronla, yoksa dokunma
  if (et && typeof et === 'object') {
    if ('donorLanguage' in et) et.donorLanguage = hedef;
    if ('donor' in et) et.donor = hedef;
  }
}

// Snapshot - sadece lexemes.json, sadece ona dokunuyoruz
const ts = new Date().toISOString().replace(/[:.]/g, '-');
const snap = path.join(CWD, 'storage/snapshots', `fix-donor-6-${ts}`);
fs.mkdirSync(snap, { recursive: true });
fs.writeFileSync(path.join(snap, 'lexemes.json'), raw, 'utf8');
console.log('Snapshot:', path.relative(CWD, snap));

let out = style === 'compact' ? JSON.stringify(lex)
  : style === 'indent2' ? JSON.stringify(lex, null, 2)
  : JSON.stringify(lex, null, 4);
if (trailingNl) out += '\n';
if (crlf) out = out.replace(/\n/g, '\r\n');
if (hasBom) out = '\uFEFF' + out;
fs.writeFileSync(FILE, out, 'utf8');
console.log('Yazildi: 6 kayit donor duzeltildi, format korundu:', style);

console.log('\n=== validate:data ===');
console.log(execSync('npm run validate:data', { encoding: 'utf8' }));
