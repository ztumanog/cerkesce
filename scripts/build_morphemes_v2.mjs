/**
 * MORPHEME-MSD-5-V2-GENERATION-REOPEN-001 — Tek yazıcı, deterministik üretici
 *
 * Girdi (salt-okunur):
 *   public/data/linguistic/morphemes.json                                   (V1, 373 kayıt)
 *   docs/governance/reports/MORPHEME_MSD_4_ALIAS_REGISTRY_001.csv           (15 alias kaydı)
 * Çıktı (YALNIZCA bu dosya):
 *   public/data/linguistic/morphemes_v2.json                                (MorphemeV2Record[], 373 kayıt)
 *
 * Üretim ilkeleri (görev emri §4-§6):
 *  - Beş boyut YALNIZCA KESİN (kayıtın kendi verisinden birebir/deterministik) olduğunda yazılır.
 *    ÖNERİ ve BELİRSİZ alanlar açık belirsizlik değeriyle korunur
 *    (role: 'unclassified', autonomy: 'unknown', attachment: 'unspecified',
 *     dialectScope: 'unspecified'). MSD-3 kürasyon matrisi/REVIEW çözümü uzman onayı
 *    yerine geçmez; onaylanmış öneriler sonraki turda ayrıca uygulanır.
 *  - Hiçbir kimlik onaylanmaz: 14 PROPOSED -> id:null, expertApproval:'PENDING';
 *    R-GE -> HOLD (kalıcı kimlik yok, M-GA/M-GE ile birleştirme yok).
 *  - V1 kaydı `legacy` bloğunda alan-düzeyinde kayıpsız taşınır.
 *  - Kaynak atıfları `claimed` kalır; doğrulanmış gösterilmez.
 *  - Çıktı: V1 sırası, sabit alan sırası, 2 boşluk girinti, LF, sonda yeni satır.
 *  - Kanonik V1 JSON dosyalarına YAZMAZ.
 */
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const ROOT = path.resolve(import.meta.dirname, '..');
const V1_PATH = path.join(ROOT, 'public', 'data', 'linguistic', 'morphemes.json');
const ALIAS_PATH = path.join(ROOT, 'docs', 'governance', 'reports', 'MORPHEME_MSD_4_ALIAS_REGISTRY_001.csv');
const DEFAULT_OUT_PATH = path.join(ROOT, 'public', 'data', 'linguistic', 'morphemes_v2.json');

// ---------- CLI güvenli çalışma kipi (varsayılan: salt-okunur DRY-RUN) ----------
const args = process.argv.slice(2);
const WRITE_MODE = args.includes('--write');
const ALLOW_OVERWRITE = args.includes('--allow-overwrite-curated');
const outArg = args.find((a) => a.startsWith('--out='));
const expectedShaArg = args.find((a) => a.startsWith('--expected-existing-sha256='));
const OUT_PATH = outArg ? path.resolve(outArg.slice('--out='.length)) : DEFAULT_OUT_PATH;
const EXPECTED_EXISTING_SHA = expectedShaArg
  ? expectedShaArg.slice('--expected-existing-sha256='.length).trim().toUpperCase()
  : null;

const WORD_CLASS_TYPES = new Set(['noun', 'adverb', 'pronoun', 'particle', 'conjunction']);

function fail(msg) {
  console.error(`[build_morphemes_v2] HATA: ${msg}`);
  process.exit(1);
}
const sha256 = (buf) => crypto.createHash('sha256').update(buf).digest('hex').toUpperCase();

function parseCsv(text) {
  const t = text.replace(/^\uFEFF/, '');
  const rows = [];
  let r = [];
  let f = '';
  let q = false;
  for (let i = 0; i < t.length; i++) {
    const c = t[i];
    if (q) {
      if (c === '"') {
        if (t[i + 1] === '"') { f += '"'; i++; } else q = false;
      } else f += c;
    } else if (c === '"') q = true;
    else if (c === ',') { r.push(f); f = ''; }
    else if (c === '\n' || c === '\r') {
      if (c === '\r' && t[i + 1] === '\n') i++;
      r.push(f); f = '';
      if (r.length > 1 || r[0] !== '') rows.push(r);
      r = [];
    } else f += c;
  }
  if (f !== '' || r.length) { r.push(f); rows.push(r); }
  return rows;
}

// ---------- Girdiler ----------
const v1Raw = fs.readFileSync(V1_PATH);
const v1 = JSON.parse(v1Raw.toString('utf8').replace(/^\uFEFF/, ''));
if (!Array.isArray(v1) || v1.length !== 373) fail(`V1 kayıt sayısı 373 olmalı, bulundu: ${v1?.length}`);

const aliasRaw = fs.readFileSync(ALIAS_PATH);
const aliasRows = parseCsv(aliasRaw.toString('utf8'));
const aliasHeader = aliasRows[0];
const col = (name) => {
  const i = aliasHeader.indexOf(name);
  if (i < 0) fail(`Alias defterinde '${name}' sütunu yok`);
  return i;
};
const C = {
  legacyId: col('legacyId'), proposedV2Id: col('proposedV2Id'), aliasStatus: col('aliasStatus'),
  collisionType: col('collisionType'), relatedMorphemeId: col('relatedMorphemeId'),
  equivalenceStatus: col('equivalenceStatus'), notes: col('notes'),
};
const alias = new Map();
for (const row of aliasRows.slice(1)) alias.set(row[C.legacyId], row);
if (alias.size !== 15) fail(`Alias kaydı 15 olmalı, bulundu: ${alias.size}`);

// ---------- Boyut kuralları (yalnızca KESİN) ----------
function dimRole(x) {
  if (x.type === 'root') return 'lexical_root';
  if (x.type === 'derivational') return 'derivational';
  return 'unclassified';
}
function dimAttachment(x) {
  if (['prefix', 'suffix', 'infix', 'free'].includes(x.attachment)) return x.attachment;
  if (x.type === 'prefix') return 'prefix'; // type değeri bağlanma konumudur
  const form = String(x.form ?? '');
  if (form.startsWith('-')) return 'suffix'; // biçim gösterimi -X
  if (form.endsWith('-')) return 'prefix';   // biçim gösterimi X-
  return 'unspecified';
}
function dimAutonomy(x) {
  return x.attachment === 'free' ? 'free' : 'unknown';
}
function dimDialect(x) {
  return ['kabardian', 'adyghe', 'both'].includes(x.dialect) ? x.dialect : 'unspecified';
}
function sourceRefs(x) {
  if (typeof x.source !== 'string') return undefined;
  const s = x.source.trim();
  let m;
  if ((m = /^Matasović 2010: (.+)$/.exec(s))) {
    return [{ sourceId: 'MATASOVIC_2010', locator: `s. ${m[1]}`, evidenceType: 'bibliographic', verification: 'claimed' }];
  }
  if ((m = /^Kuipers 1960: (.+)$/.exec(s))) {
    return [{ sourceId: 'KUIPERS_1960', locator: `s. ${m[1]}`, evidenceType: 'bibliographic', verification: 'claimed' }];
  }
  if (s === 'amaltus-morf') {
    return [{ sourceId: 'AMALTUS_MORF', evidenceType: 'bibliographic', verification: 'claimed' }];
  }
  fail(`Bilinmeyen kaynak biçimi: '${s}' (sessiz yorumlama yok)`);
}

// Alomorf önerileri (doğrulanmış sayılmaz: certainty 'belirsiz', koşul tipi 'unknown')
const AMALTUS = [{ sourceId: 'AMALTUS_MORF', evidenceType: 'bibliographic', verification: 'claimed' }];
const ALLOMORPHS = {
  'M-ZEKHE': [{ surfaceForm: 'зэха-', condition: 'geçişli/ettirgen çekimde', conditionType: 'unknown', sources: AMALTUS, certainty: 'belirsiz' }],
  'M-ZEPY': [
    { surfaceForm: 'зэпэ-', conditionType: 'unknown', sources: AMALTUS, certainty: 'belirsiz' },
    { surfaceForm: 'зэпа-', conditionType: 'unknown', sources: AMALTUS, certainty: 'belirsiz' },
  ],
};

function build(x) {
  const out = {};
  const put = (k, v) => { if (v !== undefined) out[k] = v; };
  const id = x.id;
  const isM = typeof id === 'string' && id.startsWith('M-') && id.length > 2;

  // Kimlik katmanı
  if (isM) {
    out.idStatus = 'CONFIRMED';
    out.id = id;
  } else {
    const a = alias.get(id);
    if (!a) fail(`R-* kaydı alias defterinde yok: ${id}`);
    const collisions = a[C.collisionType] === 'NONE' ? [] : a[C.collisionType].split(' + ').map((s) => s.trim());
    if (a[C.aliasStatus] === 'PROPOSED') {
      out.idStatus = 'PROPOSED';
      out.id = null;
      out.legacyId = id;
      out.legacyIds = [id];
      out.proposedId = a[C.proposedV2Id];
      out.collisionTypes = collisions;
      out.expertApproval = 'PENDING';
    } else if (a[C.aliasStatus] === 'TEMPORARY_ALIAS' && id === 'R-GE') {
      out.idStatus = 'HOLD';
      out.id = null;
      out.legacyId = id;
      out.legacyIds = [id];
      out.proposedId = null;
      out.collisionTypes = collisions;
      out.holdReason = a[C.notes];
      out.relatedMorphemeId = a[C.relatedMorphemeId];
      out.equivalenceStatus = a[C.equivalenceStatus];
      out.expertDecision = 'REQUIRED';
    } else {
      fail(`Beklenmeyen alias durumu: ${id} -> ${a[C.aliasStatus]}`);
    }
  }

  // Ortak taban (sabit alan sırası)
  put('form', x.form);
  put('ipa', x.ipa);
  put('gloss', x.gloss ?? x.meaning);
  put('role', dimRole(x));
  put('autonomy', dimAutonomy(x));
  put('attachment', dimAttachment(x));
  put('wordClass', WORD_CLASS_TYPES.has(x.type) ? x.type : undefined);
  put('dialectScope', dimDialect(x));
  if (x.meaningTr !== undefined || x.meaningEn !== undefined) {
    const t = {};
    if (x.meaningTr !== undefined) t.tr = x.meaningTr;
    if (x.meaningEn !== undefined) t.en = x.meaningEn;
    put('translations', t);
  }
  put('morphFunction', x.function);
  put('functionCategory', x.category);
  put('dialectEquivalents', x.equivalent);
  put('allomorphs', ALLOMORPHS[id]);
  put('antonymMorphemeId', x.antonymMorphemeId);
  put('semanticShift', x.semanticShift);
  put('exampleLexemeIds', x.exampleLexemeIds);
  put('sources', sourceRefs(x));
  put('productivity', x.productivity);
  put('notes', x.notes);
  out.legacy = structuredClone(x);
  return out;
}

// ---------- Üretim ----------
const records = v1.map(build);

// ---------- Yerleşik bütünlük kapıları (başarısızsa YAZMAZ) ----------
const count = { CONFIRMED: 0, PROPOSED: 0, HOLD: 0 };
const keys = new Set();
const confirmedIds = new Set();
const proposedIds = [];
let exampleRefs = 0;
for (let i = 0; i < records.length; i++) {
  const r = records[i];
  count[r.idStatus]++;
  const key = r.idStatus === 'CONFIRMED' ? r.id : `PROVISIONAL:${r.legacyId}`;
  if (keys.has(key)) fail(`Yinelenen kayıt anahtarı: ${key}`);
  keys.add(key);
  if (r.idStatus === 'CONFIRMED') confirmedIds.add(r.id);
  if (r.idStatus === 'PROPOSED') proposedIds.push(r.proposedId);
  if (JSON.stringify(r.legacy) !== JSON.stringify(v1[i])) fail(`legacy gidiş-dönüş kaybı: ${v1[i].id}`);
  exampleRefs += r.exampleLexemeIds?.length ?? 0;
}
if (records.length !== 373) fail(`Toplam 373 olmalı: ${records.length}`);
if (count.CONFIRMED !== 358 || count.PROPOSED !== 14 || count.HOLD !== 1) fail(`Dağılım 358/14/1 olmalı: ${JSON.stringify(count)}`);
if (keys.size !== 373) fail('373 benzersiz kayıt anahtarı gerekir');
if (new Set(proposedIds).size !== 14) fail('14 benzersiz proposedId gerekir');
for (const p of proposedIds) if (confirmedIds.has(p)) fail(`proposedId mevcut CONFIRMED ile çakışıyor: ${p}`);
if (exampleRefs !== 1435) fail(`exampleLexemeIds 1435 olmalı: ${exampleRefs}`);
const hold = records.find((r) => r.idStatus === 'HOLD');
if (!hold || hold.legacyId !== 'R-GE' || hold.id !== null || hold.proposedId !== null) fail('R-GE HOLD durumunda olmalı');

// ---------- Güvenli çıkış: varsayılan DRY-RUN; mevcut dosya için çift kilitli --write ----------
const body = Buffer.from(`${JSON.stringify(records, null, 2)}\n`, 'utf8');
const generatedSha = sha256(body);
const existingExists = fs.existsSync(OUT_PATH);
let existingSha = null;
let existingRecords = null;
if (existingExists) {
  const existingRaw = fs.readFileSync(OUT_PATH);
  existingSha = sha256(existingRaw);
  try {
    const parsed = JSON.parse(existingRaw.toString('utf8').replace(/^\uFEFF/, ''));
    existingRecords = Array.isArray(parsed) ? parsed.length : (Array.isArray(parsed?.morphemes) ? parsed.morphemes.length : null);
  } catch {
    existingRecords = null;
  }
}

const report = {
  mode: WRITE_MODE ? 'WRITE' : 'DRY_RUN',
  output: path.relative(ROOT, OUT_PATH).replace(/\\/g, '/'),
  generatedRecords: records.length,
  distribution: count,
  uniqueKeys: keys.size,
  proposedIds: new Set(proposedIds).size,
  exampleLexemeIds: exampleRefs,
  bytes: body.length,
  generatedSha256: generatedSha,
  existingExists,
  existingRecords,
  existingSha256: existingSha,
  wouldOverwriteExisting: existingExists && existingSha !== generatedSha,
  overwriteBlocked: false,
  inputs: {
    'morphemes.json': sha256(v1Raw),
    'MSD_4_ALIAS_REGISTRY_001.csv': sha256(aliasRaw),
  },
};

if (!WRITE_MODE) {
  console.log(JSON.stringify(report, null, 2));
  process.exit(0);
}

if (existingExists) {
  if (!ALLOW_OVERWRITE) {
    fail(
      `Mevcut '${report.output}' dosyasının (${existingRecords ?? '?'} kayıt, SHA-256 ${existingSha}) üzerine yazma engellendi. ` +
      `Açık yetki için --allow-overwrite-curated ve --expected-existing-sha256=<64-hex> gereklidir.`
    );
  }
  if (!EXPECTED_EXISTING_SHA || !/^[0-9A-F]{64}$/.test(EXPECTED_EXISTING_SHA)) {
    fail(
      `Mevcut dosyanın üzerine yazmak için geçerli --expected-existing-sha256=<64-hex> kilidi zorunludur (mevcut: ${existingSha}).`
    );
  }
  if (EXPECTED_EXISTING_SHA !== existingSha) {
    fail(
      `SHA-256 kilidi uyuşmuyor! Beklenen=${EXPECTED_EXISTING_SHA}, Mevcut=${existingSha}. Yazma iptal edildi.`
    );
  }
}

const tmp = `${OUT_PATH}.tmp`;
fs.writeFileSync(tmp, body);
fs.renameSync(tmp, OUT_PATH);

console.log(JSON.stringify({ ...report, written: true }, null, 2));
