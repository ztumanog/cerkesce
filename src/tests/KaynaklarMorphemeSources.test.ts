import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import Kaynaklar from "@/components/layout/Kaynaklar";
import sourceRegistry from "../../public/data/linguistic/morpheme_sources.json";
import morphemes from "../../public/data/linguistic/morphemes_v2.json";

describe("Kaynaklar morpheme bibliography", () => {
  it("renders one Kumakhov entry with linked page evidence", () => {
    const source = sourceRegistry.sources.find(
      (item) => item.sourceId === "KUMAKHOV_1989"
    );

    expect(source).toBeDefined();
    expect(
      sourceRegistry.sources.filter(
        (item) => item.sourceId === "KUMAKHOV_1989"
      )
    ).toHaveLength(1);

    source?.pageEvidence.forEach((evidence) => {
      const record = morphemes.find(
        (item) =>
          item.id === evidence.recordId ||
          item.legacyId === evidence.recordId
      );

      expect(record).toBeDefined();
      expect(
        record?.sources?.some(
          (reference) =>
            reference.sourceId === source.sourceId &&
            reference.locator === evidence.locator
        )
      ).toBe(true);
    });

    const markup = renderToStaticMarkup(React.createElement(Kaynaklar));
    expect(
      markup.match(/data-source-id="KUMAKHOV_1989"/g) ?? []
    ).toHaveLength(1);
    expect(markup).toContain(
      "Сравнительно-историческая грамматика адыгских (черкесских) языков"
    );
    expect(markup).toContain("M-ZHYEY");
    expect(markup).toContain("s. 73");
  });
});
