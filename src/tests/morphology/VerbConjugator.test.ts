import { describe, it, expect } from "vitest"
import { buildFromSlots, CHAIN_TEST } from "../../domain/morphology/VerbConjugator"
import { convertAdyToKbd } from "../../lib/dialectConverter"

describe("VerbConjugator v2", () => {
  it("zincir", () => {
    expect(buildFromSlots(CHAIN_TEST.slots)).toBe("къэмыкӀуэжыфынутэмэ")
  })
  it("ady->kbd onek", () => {
    expect(convertAdyToKbd("фэ-")).toBe("хуэ-")
    expect(convertAdyToKbd("шӀо-")).toBe("фӀэ-")
  })
})
