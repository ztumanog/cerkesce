import { afterEach, describe, expect, it } from "vitest";
import { clearConceptExplorerCache, getConceptExplorer } from "../domain/concept/ConceptExplorerService";
import { getConceptDisplayNameTr } from "../domain/concept/ConceptRegistry";

describe("ConceptExplorerService", () => {
  afterEach(() => clearConceptExplorerCache());

  it("kayitli conceptId icin stats ve RelatedRoot/RelatedFamily nesneleri doner", () => {
    const dto = getConceptExplorer("APPLE");
    expect(dto.conceptId).toBe("APPLE");
    expect(dto.title).toBe(getConceptDisplayNameTr("APPLE"));
    expect(dto.status).toBe("active");
    expect(dto.stats.lexemeCount).toBe(dto.lexemes.length);
    expect(dto.stats.rootCount).toBe(dto.roots.length);
    expect(dto.stats.familyCount).toBe(dto.families.length);
    expect(dto.stats.exampleCount).toBe(dto.examples.length);
    expect(dto.stats.synonymCount).toBe(dto.synonyms.length);
    expect(dto.stats.explanationCoverage).toBeGreaterThanOrEqual(0);
    expect(dto.stats.explanationCoverage).toBeLessThanOrEqual(1);
  });

  it("bilinmeyen conceptId icin fallback davranisini korur", () => {
    const unknown = "__NON_EXISTENT_CONCEPT_ID_TEST__";
    const dto = getConceptExplorer(unknown);
    expect(dto.status).toBe("fallback");
    expect(dto.title).toBe(unknown);
    expect(dto.stats.lexemeCount).toBe(0);
    expect(dto.stats.explanationCoverage).toBe(0);
  });
});
