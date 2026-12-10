import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";

type AnyRec = Record<string, any>;

let lexemesCache: AnyRec[] | null = null;
let conceptWordsCache: Record<string, any> | null = null;
let conceptTrCache: Record<string, string> | null = null;

function readJson(rel: string, fallback: any): any {
  try {
    const p = path.join(process.cwd(), "public", "data", "linguistic", rel);
    if (!fs.existsSync(p)) return fallback;
    return JSON.parse(fs.readFileSync(p, "utf-8").replace(/^\uFEFF/, ""));
  } catch {
    return fallback;
  }
}

function getLexemes(): AnyRec[] {
  if (!lexemesCache) {
    const raw = readJson("lexemes.json", []);
    const arr = Array.isArray(raw) ? raw : (raw.lexemes || []);
    lexemesCache = arr.filter((l: any) => l?.status !== "uncertain");
  }
  return lexemesCache;
}
function getConceptWords(): Record<string, any> {
  if (!conceptWordsCache) conceptWordsCache = readJson("concept-words.json", {});
  return conceptWordsCache;
}
function getConceptTr(): Record<string, string> {
  if (!conceptTrCache) conceptTrCache = readJson("concept-tr.json", {});
  return conceptTrCache;
}

function norm(s: string): string {
  return String(s || "").toLowerCase().trim().replace(/[\u04C0\u04CF\u0131]/g, "\u04C0");
}
function fmt(val: any): string {
  if (!val) return "";
  if (Array.isArray(val)) return val.filter(Boolean).join(", ");
  return String(val).trim();
}

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ concept: string }> }
) {
  const { concept } = await params;
  const decoded = decodeURIComponent(concept).trim();
  const key = decoded.toUpperCase();
  const lexemes = getLexemes();
  const conceptWords = getConceptWords();
  const conceptTr = getConceptTr();
  const meta = conceptWords[key] || conceptWords[decoded] || null;
  const seedWords: string[] = Array.isArray(meta?.words) ? meta.words : [];
  const normSeeds = new Set(seedWords.map((w) => norm(w)));
  const normQuery = norm(decoded);
  const isCirc = /[\u0400-\u04FF]/.test(decoded);

  const matched = lexemes.filter((l) => {
    const lc = String(l.conceptId || "").toUpperCase();
    const formNorm = norm(l.form);
    if (lc && lc === key) return true;
    if ((!lc || lc === "UNCLASSIFIED") && normSeeds.has(formNorm)) return true;
    if (isCirc && formNorm === normQuery) return true;
    return false;
  });

  const trLabel = meta?.tr || conceptTr[key] || conceptTr[decoded] || fmt(matched.find((l) => fmt(l.translations?.tr))?.translations?.tr) || "";
  const enLabel = meta?.en || (isCirc ? fmt(matched.find((l) => fmt(l.translations?.en))?.translations?.en) : decoded) || "";
  const ruLabel = meta?.ru || fmt(matched.find((l) => fmt(l.translations?.ru))?.translations?.ru) || "";
  const arLabel = meta?.ar || fmt(matched.find((l) => fmt(l.translations?.ar))?.translations?.ar) || "";

  const familyIds = new Set(matched.map((l) => l.wordFamilyId).filter(Boolean));
  const rootIds = new Set(matched.flatMap((l) => l.rootIds || []).filter(Boolean));
  const itemIds = new Set(matched.map((l) => l.id));
  const related = (familyIds.size > 0 || rootIds.size > 0)
    ? lexemes.filter((l) => {
        if (itemIds.has(l.id)) return false;
        const sameFam = l.wordFamilyId && familyIds.has(l.wordFamilyId);
        const sameRoot = (l.rootIds || []).some((r: string) => rootIds.has(r));
        return Boolean(sameFam || sameRoot);
      }).slice(0, 12).map((l) => ({
        id: l.id,
        form: l.form,
        tr: fmt(l.translations?.tr),
      }))
    : [];

  const kbdCount = matched.filter((l) => String(l.dialect || "").toUpperCase().startsWith("KBD")).length;
  const adyCount = matched.filter((l) => String(l.dialect || "").toUpperCase().startsWith("ADY")).length;
  const commonCount = matched.filter((l) => String(l.dialect || "").toUpperCase() === "COMMON").length;

  const dto = {
    conceptId: key,
    labels: { tr: trLabel, en: enLabel, ru: ruLabel, ar: arLabel },
    stats: {
      totalLexemes: matched.length,
      relatedCount: related.length,
      dialectCounts: { kbd: kbdCount, ady: adyCount, common: commonCount },
      hasBothDialects: kbdCount > 0 && adyCount > 0,
    },
    lexemes: matched.slice(0, 100).map((l) => ({
      id: l.id,
      form: l.form,
      ipa: l.ipa || null,
      dialect: l.dialect || null,
      partOfSpeech: l.partOfSpeech || null,
      literalMeaning: l.literalMeaning || null,
      wordFamilyId: l.wordFamilyId || null,
      rootIds: l.rootIds || [],
      tr: fmt(l.translations?.tr),
      en: fmt(l.translations?.en),
      ru: fmt(l.translations?.ru),
      ar: fmt(l.translations?.ar),
      dialectVariants: l.dialectVariants || null,
    })),
    relatedLexemes: related,
  };
  return NextResponse.json(dto);
}
