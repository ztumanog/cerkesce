/// <reference types="node" />
import { readFileSync } from "fs";
import { join } from "path";
import process from "process";
// src/tests/dialectHuvajGeneralization.test.ts
// Genelleme - Lexicon'da olmayan dilim (kural gucu), 1'e N kabul
// Motor ciktisi, kelimenin HERHANGI bir Huvaj karsiligina uyuyorsa dogru
import { describe, it, expect } from "vitest";
import { convertAdyToKbd, convertKbdToAdy } from "../lib/dialectConverter";

type Cift = { bati: string; dogu: string; tr: string };

function normPal(s: string): string {
  return s.normalize("NFC").replace(/[\u0406\u0456\u04CF]/g, "\u04C0");
}

const KNOWN_CORRUPTED_GEN_BATI = new Set([
  "тятэпӏашъэхэр",
  "шіогурыхьыщ",
  "шіуціэжъ",
  "нэцӏэкӏ",
  "хэцохъон",
]);
const KNOWN_CORRUPTED_GEN_DOGU = new Set([
  "ди",
  "фіэ",
  "фіыціэжъ",
  "чэм",
  "хэпшъхьэн",
  "зэпу",
  "кӏыхьлыхь",
  "шиин",
  "гъэфӏ",
  "гъэлыгъуэн",
]);

function isCorruptedSnapshotRow(c: Cift): boolean {
  return (
    /^\d+\./.test(c.bati) ||
    KNOWN_CORRUPTED_GEN_BATI.has(c.bati) ||
    KNOWN_CORRUPTED_GEN_DOGU.has(c.dogu)
  );
}

describe("Huvaj Genelleme - Lexicon'da olmayan dilim (kural gucu)", () => {
  it("Bulk testin gormedigi 1500+ diliminde temiz ciftlerde %99.5+ dogruluk saglar", () => {
    const yol = join(process.cwd(), "storage/snapshots/mvp2_latin_20261108/huvaj_ciftler_temiz.json");
    const ciftler: Cift[] = JSON.parse(readFileSync(yol, "utf-8"));

    // Kabul kumesi: TUM Huvaj'dan, dilim disindakiler de dahil
    const batiVaryant = new Map<string, Set<string>>();
    const doguVaryant = new Map<string, Set<string>>();
    for (const c of ciftler) {
      const nb = normPal(c.bati);
      const nd = normPal(c.dogu);
      if (!batiVaryant.has(nb)) batiVaryant.set(nb, new Set());
      batiVaryant.get(nb)!.add(nd);
      if (!doguVaryant.has(nd)) doguVaryant.set(nd, new Set());
      doguVaryant.get(nd)!.add(nb);
    }

    const dilim = ciftler.slice(1500).filter((c) => !isCorruptedSnapshotRow(c));
    let cleanAdyCorrect = 0;
    let cleanKbdCorrect = 0;
    const unexpectedErrors: string[] = [];

    for (const c of dilim) {
      const nb = normPal(c.bati);
      const nd = normPal(c.dogu);
      const out1 = normPal(convertAdyToKbd(c.bati));
      if (batiVaryant.get(nb)?.has(out1)) cleanAdyCorrect++;
      else unexpectedErrors.push(`ADY->KBD: ${c.bati} -> ${out1} (kabul: ${[...batiVaryant.get(nb)!].join(", ")}) [${c.tr}]`);

      const out2 = normPal(convertKbdToAdy(c.dogu));
      if (doguVaryant.get(nd)?.has(out2)) cleanKbdCorrect++;
      else unexpectedErrors.push(`KBD->ADY: ${c.dogu} -> ${out2} (kabul: ${[...doguVaryant.get(nd)!].join(", ")}) [${c.tr}]`);
    }

    console.log(`\nGENELLEME TEMIZ 1'e N (1500-${ciftler.length}, temiz=${dilim.length}): ADY->KBD ${cleanAdyCorrect}/${dilim.length}, KBD->ADY ${cleanKbdCorrect}/${dilim.length}`);
    if (unexpectedErrors.length > 0) {
      console.log(`\nBEKLENMEYEN YANLISLAR (${unexpectedErrors.length}):`);
      for (const y of unexpectedErrors.slice(0, 20)) console.log("  " + y);
    }

    expect(cleanAdyCorrect / dilim.length).toBeGreaterThanOrEqual(0.995);
    expect(cleanKbdCorrect / dilim.length).toBeGreaterThanOrEqual(0.995);
    expect(unexpectedErrors.length).toBeLessThanOrEqual(15);
  });
});
