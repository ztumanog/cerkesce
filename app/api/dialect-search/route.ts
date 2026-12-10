import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";

type AnyRec = Record<string, any>;

let lexemesCache: AnyRec[] | null = null;
let rootsCache: AnyRec[] | null = null;
let familiesCache: AnyRec[] | null = null;

function loadJson(rel: string): AnyRec[] {
  const p = path.join(process.cwd(), "public", "data", "linguistic", rel);
  const raw = fs.readFileSync(p, "utf-8");
  const data = JSON.parse(raw);
  return Array.isArray(data) ? data : (data.lexemes || data.roots || data.families || []);
}

function getLexemes(): AnyRec[] {
  if (!lexemesCache) lexemesCache = loadJson("lexemes.json");
  return lexemesCache;
}
function getRoots(): AnyRec[] {
  if (!rootsCache) rootsCache = loadJson("roots.json");
  return rootsCache;
}
function getFamilies(): AnyRec[] {
  if (!familiesCache) {
    try {
      familiesCache = loadJson("word_families.json");
    } catch {
      familiesCache = loadJson("families.json");
    }
  }
  return familiesCache;
}

function norm(s: string): string {
  return String(s || "").toLowerCase().trim().replace(/[\u04C0\u04CF\u0131]/g, "\u04C0");
}

function asArray(v: any): any[] {
  if (Array.isArray(v)) return v;
  if (v == null) return [];
  return [v];
}

function matchesQuery(l: AnyRec, nq: string): boolean {
  if (norm(l.form) === nq) return true;
  const dvs: any[] = asArray(l.dialectVariants);
  for (const dv of dvs) {
    if (typeof dv === "string") {
      if (norm(dv) === nq) return true;
    } else if (dv && typeof dv === "object") {
      if (norm(dv.adyghe) === nq) return true;
      if (norm(dv.kabardian) === nq) return true;
      if (norm(dv.form) === nq) return true;
    }
  }
  const syns: any[] = asArray(l.synonyms);
  for (const s of syns) {
    const sf = typeof s === "string" ? s : (s && s.form) || "";
    if (norm(sf) === nq) return true;
  }
  return false;
}

export async function GET(req: NextRequest) {
  const q = req.nextUrl.searchParams.get("q") || "";
  const nq = norm(q);
  if (!nq) {
    return NextResponse.json({ error: "q gerekli" }, { status: 400 });
  }
  const lexemes = getLexemes();
  const roots = getRoots();
  const families = getFamilies();
  const rootById = new Map(roots.map((r: AnyRec) => [r.id, r]));
  const famById = new Map(families.map((f: AnyRec) => [f.id, f]));
  const hits = lexemes.filter((l) => matchesQuery(l, nq)).slice(0, 20);
  const results = hits.map((l: AnyRec) => {
    const dvs: any[] = asArray(l.dialectVariants);
    let ady = "";
    let kbd = "";
    for (const dv of dvs) {
      if (dv && typeof dv === "object") {
        if (dv.adyghe) ady = dv.adyghe;
        if (dv.kabardian) kbd = dv.kabardian;
      }
    }
    const root = rootById.get(l.rootId) || null;
    const fam = famById.get(l.wordFamilyId) || null;
    const senses = (asArray(l.senses)).map((s: AnyRec) => ({
      tr: s.tr || "",
      en: s.en || "",
      ru: s.ru || "",
    }));
    return {
      id: l.id,
      form: l.form,
      conceptId: l.conceptId || "",
      dialect: { adyghe: ady, kabardian: kbd },
      root: root ? { id: root.id, form: root.form || "" } : null,
      family: fam ? { id: fam.id } : null,
      synonyms: asArray(l.synonyms).map((s: any) => (typeof s === "string" ? s : s.form || "")),
      senses,
    };
  });
  return NextResponse.json({ query: q, count: results.length, results });
}
