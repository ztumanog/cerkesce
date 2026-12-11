import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

interface LexemeEntry {
  conceptId?: unknown;
}

interface ConceptEntry {
  id?: unknown;
  tr?: unknown;
  status?: unknown;
}

const PROJECT_ROOT = process.cwd();
const LEXEMES_PATH = path.join(PROJECT_ROOT, "public/data/linguistic/lexemes.json");
const CONCEPTS_PATH = path.join(PROJECT_ROOT, "public/data/linguistic/concepts.json");

const APPROVED_CONCEPT_WHITELIST: Record<string, string> = {
  ABDZAKH: "Etnonim / topluluk kavrami (0-lexeme whitelist)",
  ABZ: "Etnonim / topluluk kavrami (0-lexeme whitelist)",
  VERNACULAR: "Yerel / halk dili kavrami (0-lexeme whitelist)",
};

function readUtf8WithoutBom(filePath: string): string {
  const rawBuffer = fs.readFileSync(filePath);
  const hasUtf8Bom =
    rawBuffer.length >= 3 &&
    rawBuffer[0] === 0xef &&
    rawBuffer[1] === 0xbb &&
    rawBuffer[2] === 0xbf;

  expect(hasUtf8Bom, `${path.basename(filePath)} UTF-8 BOM icermemeli`).toBe(false);
  return rawBuffer.toString("utf8");
}

function normalizeId(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

describe("concepts.json v1 Registry Coverage", () => {
  const lexemes = JSON.parse(readUtf8WithoutBom(LEXEMES_PATH)) as LexemeEntry[];
  const concepts = JSON.parse(readUtf8WithoutBom(CONCEPTS_PATH)) as ConceptEntry[];

  const activeLexemeConceptIds = new Set<string>(
    lexemes
      .map((item) => normalizeId(item?.conceptId))
      .filter((id) => id.length > 0),
  );

  const conceptMap = new Map<string, ConceptEntry>();
  const duplicateConceptIds: string[] = [];

  for (const concept of concepts) {
    const id = normalizeId(concept?.id);
    if (!id) continue;
    if (conceptMap.has(id)) {
      duplicateConceptIds.push(id);
    } else {
      conceptMap.set(id, concept);
    }
  }

  const whitelistIds = new Set<string>(Object.keys(APPROVED_CONCEPT_WHITELIST));
  const allowedConceptIds = new Set<string>([
    ...activeLexemeConceptIds,
    ...whitelistIds,
  ]);

  it("lexemes.json icindeki tum aktif conceptId degerlerinin concepts.json ile eslestigini dogrular", () => {
    expect(activeLexemeConceptIds.size).toBe(18002);

    const missingInConcepts = [...activeLexemeConceptIds].filter(
      (id) => !conceptMap.has(id),
    );

    expect(missingInConcepts).toEqual([]);
    expect(conceptMap.size).toBe(18005);
  });

  it("concepts.json icinde whitelist disinda kalan kullanilmayan veya yetim kayit olmadigini dogrular", () => {
    const unapprovedOrUnused = [...conceptMap.keys()].filter(
      (id) => !allowedConceptIds.has(id),
    );

    expect(unapprovedOrUnused).toEqual([]);

    for (const whitelistId of whitelistIds) {
      expect(conceptMap.has(whitelistId), `Whitelist kaydi eksik: ${whitelistId}`).toBe(true);
    }
  });

  it("concepts.json kayitlarinda tekrarlayan ID, bos TR veya aktif olmayan durum bulunmadigini dogrular", () => {
    expect(duplicateConceptIds).toEqual([]);

    const invalidEntries: string[] = [];
    for (const [id, entry] of conceptMap.entries()) {
      const tr = typeof entry.tr === "string" ? entry.tr.trim() : "";
      const status = typeof entry.status === "string" ? entry.status.trim() : "";
      if (!tr || status !== "active") {
        invalidEntries.push(`${id} (tr=${Boolean(tr)}, status=${status || "missing"})`);
      }
    }

    expect(invalidEntries).toEqual([]);
  });
});