// CEFR-UIMAP-CONSISTENCY-FIX-001 regresyon testi (v2 - taxonomyStatus duyarli)
import { readFileSync, existsSync } from "node:fs";
import { join } from "node:path";
import { describe, it, expect } from "vitest";

const ROOT = process.cwd();
const P_MASTER = "storage/cefr_a1_c2_master.json";
const P_UIMAP = "public/data/linguistic/cefr_uimap.json";
const P_CONC = "public/data/linguistic/concepts.json";
const LEGACY_IDS = ["CIZIM"];
const ADY_SURET = "\u0441\u0443\u0440\u044d\u0442";
const LINKED = "LINKED";

// taxonomyStatus != LINKED olan girdiler kavram dugumu olmayan islev/ozdeyis
// kayitlaridir; canonicalConceptId sanal olabilir. Bunlar hata DEGILDIR.
// Asagidaki liste yalnizca gercek acik hatalari tutar ve SADECE daralabilir.
// A_CAFE: COZULDU — kayit CAFE kavramina baglandi (CEFR-UNLESS-REGRESSION-FIX-001)
const KNOWN_BUGS = new Set<string>([]);

function readJson(p: string): any {
  const txt = readFileSync(join(ROOT, p), "utf-8").replace(/^\uFEFF/, "");
  return JSON.parse(txt);
}

function records(doc: any): any[] {
  if (Array.isArray(doc)) return doc;
  if (Array.isArray(doc.items)) return doc.items;
  return [];
}

const hasMaster = existsSync(join(ROOT, P_MASTER));
const master = records(readJson(P_MASTER));
const concepts = records(readJson(P_CONC));
const canonIds = new Set(concepts.map((c: any) => String(c.id ?? "").toUpperCase()).filter(Boolean));
const map: Record<string, any> = readJson(P_UIMAP).concepts ?? {};

const usedIds = (): string[] =>
  Array.from(new Set(master.map((r: any) => String(r.canonicalConceptId ?? "").toUpperCase())));

const exempt = new Set(
  master
    .filter((r: any) => String(r.taxonomyStatus ?? "") !== LINKED)
    .map((r: any) => String(r.canonicalConceptId ?? "").toUpperCase())
);

const violations = (ids: string[]): string[] =>
  ids.filter((x) => x.length > 0 && !canonIds.has(x) && !exempt.has(x) && !KNOWN_BUGS.has(x));

it("CEFR master envanteri depoda izlenmeli (P1)", () => {
  expect(hasMaster, "storage/cefr_a1_c2_master.json .gitignore:186 storage/ kuraliyla dislanmis; CEFR UI-map temiz clone'da uretilemez").toBe(true);
});

it("LINKED master kayitlari kanonik kavrama baglanmali", () => {
  expect(violations(usedIds())).toEqual([]);
});

it("uimap kavram anahtarlari kanonik olmali", () => {
  expect(violations(Object.keys(map).map((k) => k.toUpperCase()))).toEqual([]);
});

it("acik hatalar cogalmemeli", () => {
  const live = usedIds().filter((x) => x.length > 0 && !canonIds.has(x) && !exempt.has(x));
  expect(live.length).toBeLessThanOrEqual(KNOWN_BUGS.size);
  for (const x of live) expect(KNOWN_BUGS.has(x)).toBe(true);
});

it("sanal kimlikler hata sayilmamali, LINKED muaf tutulmamali", () => {
  // UNLESS kaydi CONJ_UNLESS kanonik kavramina baglandi (CEFR-UNLESS-REGRESSION-FIX-001)
  expect(exempt.has("CONJ_UNLESS")).toBe(true);
  expect(exempt.has("ALREADY_READY_SOME_TIME")).toBe(true);
  expect(exempt.has("A_CAFE")).toBe(false);
});

describe("photo -> PICTURE", () => {
  const rec: any = master.find((r: any) => r.cefrId === "photo") ?? {};

  it("kanonik kavrama bagli", () => expect(rec.canonicalConceptId).toBe("PICTURE"));

  it("korunan alanlar yerinde", () => {
    expect(rec.cefrLevel).toBe("A2");
    expect(rec.taxonomyStatus).toBe("LINKED");
    expect(JSON.stringify(rec.hypernymsV2 ?? "")).toContain("ART");
    expect(JSON.stringify(rec.ancestorsV2 ?? "")).toContain("THING");
    expect(JSON.stringify(rec.adyForms ?? "")).toContain(ADY_SURET);
    expect(JSON.stringify(rec.commonForms ?? "")).toContain(ADY_SURET);
  });

  it("noun kavram icin tr mastar, en bos olamaz", () => {
    expect(String(rec.tr ?? "")).not.toMatch(/(mak|mek)$/);
    expect(String(rec.en ?? "").length).toBeGreaterThan(0);
  });

  it("uimap PICTURE altinda A2 photo kaydi var", () => {
    const hit: any = (map.PICTURE ?? []).find((e: any) => e.cefrId === "photo");
    expect(hit).toBeTruthy();
    expect(hit.level).toBe("A2");
  });
});
