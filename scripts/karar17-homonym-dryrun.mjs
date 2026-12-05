import fs from "node:fs";
import path from "node:path";

const CWD = process.cwd();
const APPLY = process.argv.includes("--apply");
const CREATE_ROOTS = process.argv.includes("--create-roots");
const idsArg = process.argv.find((a) => a.startsWith("--ids="));
const SELECTED_IDS = idsArg
  ? new Set(idsArg.slice(6).split(",").map((s) => Number(s.trim())).filter(Boolean))
  : null;

const KARAR_PATH = path.join(CWD, "docs/KARAR-17-Homonim-Ayrim-Kurali.md");
const LEX_PATH = path.join(CWD, "public/data/linguistic/lexemes.json");
const ROOTS_PATH = path.join(CWD, "public/data/linguistic/roots.json");
const FAM_PATH = path.join(CWD, "public/data/linguistic/families.json");
const WF_PATH = path.join(CWD, "public/data/linguistic/word_families.json");
const REPORT_PATH = path.join(CWD, "docs/governance/reports/KARAR-17_DRYRUN_2026-12-05.md");

function detectLexemesFormat(rawText) {
  const hasBom = rawText.charCodeAt(0) === 0xfeff;
  const clean = hasBom ? rawText.slice(1) : rawText;
  const crlf = clean.includes("\r\n");
  const norm = crlf ? clean.replace(/\r\n/g, "\n") : clean;
  const trailingNl = norm.endsWith("\n");
  const body = trailingNl ? norm.slice(0, -1) : norm;
  const parsed = JSON.parse(body);
  if (body === JSON.stringify(parsed)) return { style: "compact", hasBom, crlf, trailingNl };
  if (body === JSON.stringify(parsed, null, 2)) return { style: "indent2", hasBom, crlf, trailingNl };
  const indentMatch = body.match(/^\s*\[\n(\s+)/);
  if (indentMatch) {
    const spaces = indentMatch[1].length;
    if (body === JSON.stringify(parsed, null, spaces)) return { style: "indentN", spaces, hasBom, crlf, trailingNl };
  }
  throw new Error("lexemes.json mevcut bicimi taninamadi — yazim iptal edildi.");
}

function serializeWithDetectedFormat(data, fmt) {
  let out = fmt.style === "compact"
    ? JSON.stringify(data)
    : fmt.style === "indent2"
      ? JSON.stringify(data, null, 2)
      : JSON.stringify(data, null, fmt.spaces);
  if (fmt.trailingNl) out += "\n";
  if (fmt.crlf) out = out.replace(/\n/g, "\r\n");
  if (fmt.hasBom) out = "\uFEFF" + out;
  return out;
}

function writeJsonPreservingStyle(filePath, data, rawText) {
  const crlf = rawText.includes("\r\n");
  const nl = rawText.indexOf("\n");
  const indent = nl < 0 ? undefined : (rawText.slice(nl + 1).match(/^(\s+)/)?.[1].length ?? 2);
  let out = JSON.stringify(data, null, indent);
  if (rawText.endsWith("\n") && !out.endsWith("\n")) out += "\n";
  if (crlf) out = out.replace(/\n/g, "\r\n");
  fs.writeFileSync(filePath, out, "utf8");
}

function parseKarar17Queue(md) {
  const rows = [];
  const lines = md.split(/\r?\n/);
  let inTable = false;
  for (const line of lines) {
    if (line.startsWith("| Form | Homonim |")) { inTable = true; continue; }
    if (inTable) {
      if (!line.startsWith("|")) break;
      if (line.startsWith("|---")) continue;
      const cells = line.split("|").slice(1, -1).map((c) => c.trim());
      if (cells.length >= 5) {
        rows.push({
          index: rows.length + 1,
          form: cells[0],
          homonym: cells[1],
          meaningTr: cells[2],
          rawConcept: cells[3],
          circassianDefinition: cells[4],
          sourceBatch: "KARAR-17 Tablo",
        });
      }
    }
  }
  rows.push(
    {
      index: rows.length + 1,
      form: "дамыгъэ",
      homonym: "III",
      meaningTr: "gümüş / нагъыщэ (tanım 3)",
      rawConcept: "(belirlenecek)",
      circassianDefinition: "",
      sourceBatch: "Batch 34 eki",
    },
    {
      index: rows.length + 2,
      form: "уасэ",
      homonym: "II",
      meaningTr: "калым / başlık (tanım 2, устар.)",
      rawConcept: "(belirlenecek)",
      circassianDefinition: "",
      sourceBatch: "Batch 34 eki",
    }
  );
  return rows;
}

const rawLex = fs.readFileSync(LEX_PATH, "utf8");
const lexFormat = detectLexemesFormat(rawLex);
const lexemes = JSON.parse(rawLex.replace(/^\uFEFF/, ""));
const rawRoots = fs.readFileSync(ROOTS_PATH, "utf8");
const roots = JSON.parse(rawRoots);

const validConcepts = new Set(lexemes.map((l) => l.conceptId).filter(Boolean));
const usedLexIds = new Set(lexemes.map((l) => l.id));
const usedRootIds = new Set(roots.map((r) => r.id));
const existingDefs = new Set(lexemes.map((l) => (l.circassianDefinition || "").trim()).filter(Boolean));

const byForm = new Map();
for (const l of lexemes) {
  const k = (l.form || "").trim();
  if (!byForm.has(k)) byForm.set(k, []);
  byForm.get(k).push(l);
}

const rootsByForm = new Map();
for (const r of roots) {
  const k = (r.form || "").trim();
  if (!rootsByForm.has(k)) rootsByForm.set(k, []);
  rootsByForm.get(k).push(r);
}

function nextHomonymLexId(baseId) {
  const cleanBase = baseId.replace(/-\d+$/, "");
  let n = 2;
  while (usedLexIds.has(`${cleanBase}-${n}`)) n++;
  const candidate = `${cleanBase}-${n}`;
  usedLexIds.add(candidate);
  return candidate;
}

function nextHomonymRootId(baseRootId) {
  const cleanBase = baseRootId.replace(/-\d+$/, "");
  let n = 2;
  while (usedRootIds.has(`${cleanBase}-${n}`)) n++;
  const candidate = `${cleanBase}-${n}`;
  usedRootIds.add(candidate);
  return candidate;
}

const queue = parseKarar17Queue(fs.readFileSync(KARAR_PATH, "utf8"));
const plan = queue.map((item) => {
  const lookupForm = item.form.replace(/-$/, "");
  const matches = byForm.get(item.form) || byForm.get(lookupForm) || [];
  const kbdMatches = matches.filter((m) => m.dialect === "KBD");
  const primary = kbdMatches[0] || matches[0] || null;
  const baseId = primary ? primary.id : `L-KBD-HOM-${item.index}`;
  const proposedId = nextHomonymLexId(baseId);

  const cleanConcept = item.rawConcept.replace(/\?.*$/, "").replace(/\s*\(.*\)$/, "").trim();
  const conceptExists = Boolean(cleanConcept && !cleanConcept.startsWith("(") && validConcepts.has(cleanConcept));
  const alreadyWritten = Boolean(item.circassianDefinition && existingDefs.has(item.circassianDefinition.trim()));

  const formRoots = rootsByForm.get(lookupForm) || [];
  const baseRootId = primary?.rootId || formRoots[0]?.id || `R-HOM-${item.index}`;
  const proposedRootId = nextHomonymRootId(baseRootId);

  let status = "ADAY (CONCEPT VAR, KOK ONAYI)";
  if (alreadyWritten) status = "MEVCUT (ATLA)";
  else if (!item.circassianDefinition) status = "TANIM BEKLER (Batch 34)";
  else if (!conceptExists) status = `CONCEPT BEKLER (${item.rawConcept})`;

  return {
    ...item,
    existingIds: matches.map((m) => `${m.id}[${m.dialect}:${m.conceptId || "-"}]`).join(", ") || "YOK",
    proposedId,
    resolvedConceptId: conceptExists ? cleanConcept : "",
    inheritedPos: primary?.pos || primary?.partOfSpeech || (item.form.endsWith("-") ? "prefix" : "noun"),
    existingRootIds: formRoots.map((r) => r.id),
    proposedRootId,
    status,
  };
});

const conceptReady = plan.filter((p) => p.resolvedConceptId && p.circassianDefinition);
const pendingItems = plan.filter((p) => !p.resolvedConceptId || !p.circassianDefinition);

const mdLines = [
  "# KARAR-17 Homonim Kuyruğu Dry-Run Raporu (30 Girdi)",
  "",
  `- **Tarih:** 2026-12-05`,
  `- **Toplam Kuyruk:** ${plan.length} girdi (28 tablo + 2 Batch 34)`,
  `- **Concept + Tanımı Hazır Adaylar:** ${conceptReady.length} (#${conceptReady.map((x) => x.index).join(", #")})`,
  `- **Concept / Tanım Bekleyenler:** ${pendingItems.length}`,
  `- **lexemes.json Biçimi:** ${rawLex.includes("\n") ? "indent-2" : "COMPACT"} (round-trip korumalı)`,
  "",
  "| # | Form | Hom | Önerilen ID | Mevcut Kayıt | Anlam (TR) | Hedef Concept | Mevcut Kök / Önerilen Homonim Kök | Durum |",
  "|---|---|---|---|---|---|---|---|---|",
  ...plan.map((p) =>
    `| ${p.index} | ${p.form} | ${p.homonym} | ${p.proposedId} | ${p.existingIds} | ${p.meaningTr} | ${p.resolvedConceptId || p.rawConcept} | ${p.existingRootIds.join(",") || "-"} -> ${p.proposedRootId} | ${p.status} |`
  ),
  "",
];

fs.writeFileSync(REPORT_PATH, mdLines.join("\n"), "utf8");
console.log("=== KARAR-17 DRY-RUN OZETI (30 GIRDI) ===");
console.log(`Toplam: ${plan.length} | Concept+Tanim Hazir: ${conceptReady.length} | Bekleyen: ${pendingItems.length}`);
for (const p of plan) {
  console.log(`[${String(p.index).padStart(2, "0")}] ${p.form.padEnd(11)} -> ${p.proposedId.padEnd(16)} | concept:${(p.resolvedConceptId || "-").padEnd(8)} | ${p.status}`);
}
console.log("\nDetay rapor yazildi:", path.relative(CWD, REPORT_PATH));

if (APPLY) {
  const targets = conceptReady.filter((p) => !SELECTED_IDS || SELECTED_IDS.has(p.index));
  if (targets.length === 0) {
    console.log("Uygulanacak secili kayit bulunamadi. Ornek: --apply --ids=1,12,16,17 --create-roots");
    process.exit(0);
  }
  if (!CREATE_ROOTS) {
    console.log("UYARI: validate:data Bos rootId native=0 kurali geregi yeni homonim kayitlari icin --create-roots bayragi ile kok olusturulmalidir.");
    process.exit(1);
  }
  for (const r of targets) {
    const newRoot = {
      id: r.proposedRootId,
      form: r.form.replace(/-$/, ""),
      dialect: "KBD",
      meaning: r.meaningTr,
      lexemeIds: [r.proposedId],
    };
    roots.push(newRoot);

    const newLex = {
      id: r.proposedId,
      form: r.form,
      dialect: "KBD",
      pos: r.inheritedPos,
      partOfSpeech: r.inheritedPos,
      meaning: r.meaningTr,
      translations: { tr: r.meaningTr },
      circassianDefinition: r.circassianDefinition,
      conceptId: r.resolvedConceptId,
      conceptIds: [r.resolvedConceptId],
      rootId: r.proposedRootId,
      rootIds: [r.proposedRootId],
      senses: [{ id: `${r.proposedId}-S1`, meaning: r.meaningTr, translations: { tr: r.meaningTr } }],
      status: "curated",
      source: "Apashev 2008 (KARAR-17)",
    };
    lexemes.push(newLex);
  }

  const outLex = serializeWithDetectedFormat(lexemes, lexFormat);
  fs.writeFileSync(LEX_PATH, outLex, "utf8");
  writeJsonPreservingStyle(ROOTS_PATH, roots, rawRoots);
  console.log(`Uygulandi: +${targets.length} lexeme ve +${targets.length} homonim koku yazildi (lexemes.json formati korundu).`);
}
