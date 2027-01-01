import { describe, it, expect } from "vitest";
import {
  convertAdyToKbd,
  convertDialectTextDetailed,
  convertKbdToAdy,
} from "../lib/dialectConverter";

describe("Saf Kural Motoru - ADY -> KBD", () => {
  const cases: [string, string][] = [
    ["Ӏуфын", "Ӏухун"],
    ["фабэ", "хуабэ"],
    ["мафэ", "махуэ"],
    ["шӀуэ", "фӀы"],
    ["машӀуэ", "мафӀэ"],
    ["шъхьэ", "щхьэ"],
    ["жъы", "жьы"],
    ["шӀэн", "щӀэн"],
    ["нэшъу", "нэф"],
    ["нэшӀу", "нэфӀ"],
    ["тыкӀуэщт", "дыкӀуэнщ"],
    ["фэщхъуныгъэ", "фӀэщхъуныгъэ"],
    ["нэшӀущыфэныгъэ", "нэфӀыщыхуэныгъэ"],
  ];
  for (const [input, expected] of cases) {
    it(`${input} -> ${expected}`, () => {
      expect(convertAdyToKbd(input)).toBe(expected);
    });
  }
});

describe("Saf Kural Motoru - KBD -> ADY", () => {
  const cases: [string, string][] = [
    ["хуабэ", "фабэ"],
    ["махуэ", "мафэ"],
    ["Ӏухун", "Ӏуфын"],
    ["щхьэ", "шъхьэ"],
    ["жьы", "жъы"],
    ["фы", "шы"],
  ];
  for (const [input, expected] of cases) {
    it(`${input} -> ${expected}`, () => {
      expect(convertKbdToAdy(input)).toBe(expected);
    });
  }
});

describe("Istisna Sozlugu", () => {
  it("о -> уэ", () => expect(convertAdyToKbd("о")).toBe("уэ"));
  it("тэ -> дэ", () => expect(convertAdyToKbd("тэ")).toBe("дэ"));
  it("цу -> вы", () => expect(convertAdyToKbd("цу")).toBe("вы"));
});

describe("Fiil Cekimleri", () => {
  it("кӀуэщт -> кӀуэнщ", () => expect(convertAdyToKbd("кӀуэщт")).toBe("кӀуэнщ"));
  it("тыкӀуэщт -> дыкӀуэнщ", () => expect(convertAdyToKbd("тыкӀуэщт")).toBe("дыкӀуэнщ"));
  it("тыкӀуагъ -> дыкӀуащ", () => expect(convertAdyToKbd("тыкӀуагъ")).toBe("дыкӀуащ"));
});

describe("Kok Ici о -> уэ", () => {
  it("офы -> уэху", () => expect(convertAdyToKbd("офы")).toBe("уэху"));
  it("он -> уэн", () => expect(convertAdyToKbd("он")).toBe("уэн"));
});

describe("Ters Yon Riskliler", () => {
  it("вагъуэ -> жъуагъуэ", () => expect(convertKbdToAdy("вагъуэ")).toBe("жъуагъуэ"));
  it("махуэ -> мафэ", () => expect(convertKbdToAdy("махуэ")).toBe("мафэ"));
});

describe("Cumle Seviyesi - kelime kelime", () => {
  it("Тэ тыкӀуэщт -> Дэ дыкӀуэнщ", () => {
    const cumle = "Тэ тыкӀуэщт";
    const cevrilmis = cumle.split(" ").map(w => convertAdyToKbd(w)).join(" ");
    expect(cevrilmis).toBe("Дэ дыкӀуэнщ");
  });
  it("Тэ тыкӀуэщт мафэм -> Дэ дыкӀуэнщ махуэм", () => {
    const cumle = "Тэ тыкӀуэщт мафэм";
    const cevrilmis = cumle.split(" ").map(w => convertAdyToKbd(w)).join(" ");
    expect(cevrilmis).toBe("Дэ дыкӀуэнщ махуэм");
  });
});

describe("щ/ш Ayrimi, Palochka (Ӏ/ӏ/I) ve Latin Korumasi", () => {
  it("щ vs ш birlesmez, dogru donusur", () => {
    expect(convertAdyToKbd("гупшыс")).toBe("гупсысэ");
    expect(convertAdyToKbd("шъхьацы")).toBe("щхьэц");
    expect(convertKbdToAdy("щхьэ")).toBe("шъхьэ");
    expect(convertKbdToAdy("шэ")).toBe("щэ");
    expect(convertKbdToAdy("щэ")).toBe("шъэ");
  });

  it("Palochka varyantlari (Ӏ U+04C0, ӏ U+04CF, Latin I, Ukraynaca І) tutarli donusur", () => {
    expect(convertAdyToKbd("пкӀэ")).toBe("пщӀэ");
    expect(convertAdyToKbd("пк\u04CFэ")).toBe("пщӏэ");
    expect(convertAdyToKbd("пкIэ")).toBe("пщӀэ");
    expect(convertAdyToKbd("пк\u0406э")).toBe("пщӀэ");
    expect(convertKbdToAdy("щӀэтхэщ")).toBe("кӀэтых");
    expect(convertKbdToAdy("щIэтхэщ")).toBe("кӀэтых");
    expect(convertKbdToAdy("щ\u04CFэтхэщ")).toBe("кӏэтых");
    expect(convertAdyToKbd("кIуэщт")).toBe("кӀуэнщ");
  });

  it("Saf Latin girdi Kiril palochka/harf kuralina takilmaz", () => {
    expect(convertAdyToKbd("shhe")).toBe("shhe");
    expect(convertKbdToAdy("shhe")).toBe("shhe");
    expect(convertAdyToKbd("Ighe")).toBe("Ighe");
  });
});

describe("ADY-128-0038 / Ӏоф-Ӏуэху ve маф$-махуэ donusum korumasi", () => {
  it("Ӏоф ve bilesik Ӏоф- formlari KBD'de Ӏуэху olur (Ӏоху hibriti uretmez)", () => {
    expect(convertAdyToKbd("Ӏоф")).toBe("Ӏуэху");
    expect(convertAdyToKbd("ӀофшӀэгъумаф")).toBe("ӀуэхущӀэгъумахуэ");
    expect(convertAdyToKbd("ӀофшӀэгъумаф")).not.toBe("ӀохущӀэгъумаху");
    expect(convertDialectTextDetailed("ӀофшӀэгъу маф", "W2E").output).toBe("ӀуэхущӀэгъу махуэ");
    expect(convertAdyToKbd("Ӏофтхьабз")).toBe("Ӏуэхутхьабз");
    expect(convertDialectTextDetailed("Ӏофыбэ зиӀ", "W2E").output).toBe("Ӏуэхубэ зиӀ");
    expect(convertAdyToKbd("Ӏофзехь")).toBe("Ӏуэхузехь");
    expect(convertAdyToKbd("маф")).toBe("махуэ");
  });

  it("KBD bilesik Ӏуэху- ters yonde Ӏоф- olur (Ӏуэф hibriti uretmez)", () => {
    const out = convertKbdToAdy("ӀуэхущӀэгъумахуэ");
    expect(out.startsWith("Ӏоф")).toBe(true);
    expect(out.startsWith("Ӏуэф")).toBe(false);
  });

  it("Digraf sonrasi korunur (гъэшӀофэт / кӀуэхукӀэ)", () => {
    expect(convertAdyToKbd("гъэшӀофэт")).toBe("гъафӀэхуэт");
    expect(convertKbdToAdy("кӀуэхукӀэ")).toBe("кӀокъэс");
  });
});

describe("ADY tanik pilotu duzeltmeleri — гущыӀэ ve tekil пщы", () => {
  it("huvajLexicon псалъэ <-> гущыӀэ palochka yazim hatasi duzeltildi", () => {
    expect(convertKbdToAdy("псалъэ")).toBe("гущыӀэ");
    expect(convertKbdToAdy("псалъэ")).not.toBe("гущ\u04CFы\u04CFэ");
    expect(convertAdyToKbd("гущыӀэ")).toBe("псалъэ");
    expect(convertAdyToKbd("гущы\u04CFэ")).toBe("псалъэ");
  });

  it("RULE katmani tekil KBD пщы (bey) sozcugunu пщы olarak korur; turev/fiil kurallari bozulmaz", () => {
    expect(convertKbdToAdy("пщы")).toBe("пщы");
    expect(convertKbdToAdy("пщы")).not.toBe("пшы");
    expect(convertKbdToAdy("пщын")).toBe("пшын");
    expect(convertKbdToAdy("гупщысэн")).toBe("гупшысэн");
    expect(convertDialectTextDetailed("пщы псалъэ", "E2W").output).toBe("пщы гущыӀэ");
  });
});
