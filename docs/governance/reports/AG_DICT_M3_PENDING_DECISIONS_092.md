# AG-DICT-M3-PENDING-DECISIONS-092 — Bekletilen 4 Morfem Kaydı Karar Tablosu

**Tarih:** 2026-12-27
**Kapsam:** `AG-DICT-M3-EVIDENCE-DECISION-092` kapsamında **değiştirilmeden bekletilen** 4 kayıt (`3 PROPOSED` + `1 HOLD`)
**Durum:** Uzman kararı bekleniyor (`morphemes_v2.json` içinde **0** değişiklik yapıldı)
**M3 Canlı Entegrasyon:** **NO-GO** (korundu)

> **Not:** `roots.json` içindeki hiçbir kök kaydı (`R-SHU`, `R-GE` vb.) silinmez veya otomatik değiştirilmez. `M-GA` (`CONFIRMED`) ve `M-GE` (`CONFIRMED`) kayıtları da değiştirilmemiştir.

---

## Özet Karşılaştırma Tablosu

| Kayıt | Mevcut Durum | Biçim / IPA | Mevcut Gloss & Alanlar | Çakışma / İlişkili Kayıt | 091 Kaynak Kanıtı (Özet) | Öncelikli Risk / Belirsizlik |
|---|---|---|---|---|---|---|
| `R-SYD` (`proposedId: M-SYD`) | `PROPOSED` (`PENDING`) | `сыда` / `/sədaː/` | `niye? / ne?` · `wordClass: pronoun` · `dialectScope: unspecified` · `morphFunction: interrogative` | Yok (`collisionTypes: []`) | `Rogava & Kerasheva (1966)` s. 52 (`DIRECT_EVIDENCE`, HIGH); `GKLJA (1957)` s. 86 (`DIRECT_EVIDENCE`, HIGH) | `сыда` çekimli/vurgu soru biçimidir; temel ADY biçimi `сыд`, KBD biçimi `сыт` |
| `R-ARA` (`proposedId: M-ARA`) | `PROPOSED` (`PENDING`) | `аращ` / `/aːraːɕ/` | `odur` · `wordClass: particle` · `dialectScope: unspecified` · `morphFunction: affirmative` | Yok (`collisionTypes: []`) · ADY karşılığı `M-ARY` (`ары`) ayrı onaylandı | `GKLJA (1957)` s. 100 (`CONTEXTUAL_EVIDENCE`, MEDIUM); `GKLJA (1970)` s. 125 (`CONTEXTUAL_EVIDENCE`, MEDIUM) | Yalnızca bağlamsal tanıklık; bileşik yapı (`ар + а + щ`) analizi netleştirilmeli |
| `R-SHU` (`proposedId: M-SHU`) | `PROPOSED` (`PENDING`) | `шу` / `/ʃwə/` | `atli, suvari` · `wordClass: noun` · `dialectScope: unspecified` · `morphFunction: agent` | `ROOT_ID_COLLISION` (`roots.json R-SHU` ayrı ad uzayı) | `KChYa 2 cilt (2013)` s. 369 (`DIRECT_EVIDENCE`, HIGH); `Shagirov I` s. 136 (`OCR_UNCERTAIN`, MEDIUM: `нуу /тыфы`) | Shagirov etimolojik alıntısında OCR bozukluğu; özgün PDF görsel teyidi önerilir |
| `R-GE` (ilgili: `M-GA`) | `HOLD` (`expertDecision: REQUIRED`) | `гъэ` / `/ɣa/` | `ettirgen öneki` · `attachment: prefix` · `dialectScope: unspecified` · `morphFunction: causative` | `ROOT_ID_COLLISION`, `NAIVE_M_ID_COLLISION` · `M-GA` (`гъэ-`, `CONFIRMED`, `MATASOVIC_2010` `claimed`) · `M-GE` (`гэ`, sıfat soneki — ayrı) · `M-GHE` (`гъэ`, `tut-/iste-` — ayrı) | `Kumakhov (1989)` s. 73 (`verified_page`, `supports`); `GKLJA (1957)` s. 126 (`DIRECT_EVIDENCE`, HIGH); `GKLJA (1970)` s. 149 (`OCR_UNCERTAIN`, MEDIUM: `гЪэ/Къ`) | `гъэ-` çift işlevli (causative + factitive); `M-GA` ile birleştirme yasağı ve `GKLJA (1970)` s. 149 PDF doğrulaması gerekiyor |

---

## Kayıt Bazlı Çözümleme, Alternatif Yorumlar ve Karar Seçenekleri

### 1. `R-SYD` / `M-SYD` (`сыда`)

- **Mevcut Çözümleme (`morphemes_v2.json`):** `idStatus: "PROPOSED"`, `legacyId: "R-SYD"`, `proposedId: "M-SYD"`, `form: "сыда"`, `ipa: "/sədaː/"`, `gloss: "niye? / ne?"`, `role: "unclassified"`, `autonomy: "unknown"`, `attachment: "unspecified"`, `wordClass: "pronoun"`, `dialectScope: "unspecified"`, `exampleLexemeIds: ["L-SYDA"]`.
- **Kaynak Kanıtı:**
  - `Rogava & Kerasheva (1966)`, s. 52 (`DIRECT_EVIDENCE`, HIGH): Soru zamiri **`сыд?`** («что?»).
  - `GKLJA (1957)`, s. 86 (`DIRECT_EVIDENCE`, HIGH): Kabardeyce nesne sınıfı soru zamiri **`сыт?`**.
- **Alternatif Yorumlar:**
  1. `сыда` = çekimli / soru ekli vurgulu biçim (`сыд + -а` ADY); temel madde başı `сыд` (ADY) / `сыт` (KBD) olmalıdır.
  2. `сыда` ayrı bir soru zarfı/zamiri maddesi olarak tutulabilir ancak `сыд`/`сыт` ile ilişkisi açıkça modellenmelidir.
- **Karar Seçenekleri:**
  - **Seçenek A (Önerilen):** Temel biçimi `сыд` (`adyghe`, `dialectEquivalents: { adyghe: "сыд", kabardian: "сыт" }`) olarak revize edip `M-SYD` (`lexical_word / free / pronoun`) şeklinde onayla; `сыда` biçimini `notes` / varyant alanında belgele.
  - **Seçenek B:** Mevcut `form: "сыда"` değerini koruyarak `dialectScope: "adyghe"` ile onayla ve `сыд`/`сыт` denkliğini not düş.
  - **Seçenek C:** `PROPOSED` durumunda bekletmeye devam et; `L-SYDA` örneği ve soru eki `-а` analizi ile birlikte yeniden değerlendir.

### 2. `R-ARA` / `M-ARA` (`аращ`)

- **Mevcut Çözümleme (`morphemes_v2.json`):** `idStatus: "PROPOSED"`, `legacyId: "R-ARA"`, `proposedId: "M-ARA"`, `form: "аращ"`, `ipa: "/aːraːɕ/"`, `gloss: "odur"`, `role: "unclassified"`, `autonomy: "unknown"`, `attachment: "unspecified"`, `wordClass: "particle"`, `dialectScope: "unspecified"`, `exampleLexemeIds: ["L-ARASHCH"]`.
- **Kaynak Kanıtı:**
  - `GKLJA (1957)`, s. 100 (`CONTEXTUAL_EVIDENCE`, MEDIUM): Bağlamsal `аращ` kullanımı.
  - `GKLJA (1970)`, s. 125 (`CONTEXTUAL_EVIDENCE`, MEDIUM): İkinci baskıda aynı bağlamsal kullanım.
- **Alternatif Yorumlar:**
  1. `аращ` Kabardeyce'de sözlükselleşmiş onay/kopula parçacığıdır (`M-ARY` ADY `ары`'nın doğrudan KBD karşılığı).
  2. Bileşik biçimdir (`ар` işaret zamiri + `-а` + `-щ` bildirme/kopula soneki); tekil morfem değil, çok morfemli bir sözcük/yapıdır.
- **Karar Seçenekleri:**
  - **Seçenek A (Önerilen):** `M-ARA` olarak `lexical_word / free / particle / kabardian` şeklinde onayla ve `notes` alanında `ар + а + щ` bileşik yapısını ile `M-ARY` (`ары`) denkliğini açıkça belirt.
  - **Seçenek B:** `GKLJA` veya `KChYa 2 cilt` içinde doğrudan sözlüksel/morfolojik bölüm tanıklığı bulunana kadar `PROPOSED` durumunda beklet.
  - **Seçenek C:** Bileşik yapı kabul edip atomik morfem envanterinden (`M-*`) ayrı tut; yalnızca sözlük (`L-ARASHCH`) katmanında referansla.

### 3. `R-SHU` / `M-SHU` (`шу`)

- **Mevcut Çözümleme (`morphemes_v2.json`):** `idStatus: "PROPOSED"`, `legacyId: "R-SHU"`, `proposedId: "M-SHU"`, `collisionTypes: ["ROOT_ID_COLLISION"]`, `form: "шу"`, `ipa: "/ʃwə/"`, `gloss: "atli, suvari"`, `role: "unclassified"`, `autonomy: "unknown"`, `attachment: "unspecified"`, `wordClass: "noun"`, `dialectScope: "unspecified"`, `exampleLexemeIds: ["L-SHU", "L-SHU-2", "L-SHU-3"]`.
- **Kaynak Kanıtı:**
  - `KChYa 2 cilt (2013)`, s. 369 (`DIRECT_EVIDENCE`, HIGH): `шу` «всадник» (`лӀыхъужь` ile karşılaştırmalı doğrudan kullanım).
  - `Shagirov Etym. Dict. I`, s. 136 (`OCR_UNCERTAIN`, MEDIUM): `шу / шыу` maddesinde OCR çıktısı bozuk (`нуу /тыфы`).
- **Alternatif Yorumlar:**
  1. KBD `шу` / ADY `шыу` serbest bir sözcük (`noun`, "atlı/süvari") olup `roots.json R-SHU` kaydından ad uzayıyla güvenle ayrılır (`M-SHU` vs `R-SHU`).
  2. Shagirov etimolojik kaydının özgün PDF sayfası görsel olarak doğrulanmadan onaylanmamalıdır; ayrıca `шу` sözcüğünün morfolojik parçalanabilirliği (`шы` "at" + `-у`?) ayrıca incelenebilir.
- **Karar Seçenekleri:**
  - **Seçenek A (Önerilen):** Shagirov s. 136 PDF görsel teyidini tamamla; doğrulandıysa `M-SHU` (`lexical_word / free / noun / kabardian`, `dialectEquivalents: { kabardian: "шу", adyghe: "шыу" }`) olarak onayla ve `roots.json R-SHU` kaydına dokunma.
  - **Seçenek B:** Yalnızca `KChYa 2 cilt` s. 369 doğrudan kanıtına dayanarak `M-SHU` şeklinde onayla ve Shagirov OCR notunu düşük güven uyarısıyla sakla.
  - **Seçenek C:** `шы + -у` tarihsel türetim/kök ayrımı ve PDF doğrulaması tamamlanana kadar `PROPOSED` durumunda beklet.

### 4. `R-GE` / `M-GA` (`гъэ-` ettirgen / faktitif önek)

- **Mevcut Çözümleme (`morphemes_v2.json`):**
  - **`R-GE`:** `idStatus: "HOLD"`, `id: null`, `legacyId: "R-GE"`, `relatedMorphemeId: "M-GA"`, `equivalenceStatus: "UNVERIFIED"`, `expertDecision: "REQUIRED"`, `collisionTypes: ["ROOT_ID_COLLISION", "NAIVE_M_ID_COLLISION"]`, `form: "гъэ"`, `ipa: "/ɣa/"`, `gloss: "ettirgen öneki"`, `attachment: "prefix"`, `morphFunction: "causative"`, `exampleLexemeIds: ["L-GHE"]`, `sources: [KUMAKHOV_1989 s. 73 verified_page]`.
  - **`M-GA` (karşılaştırma):** `idStatus: "CONFIRMED"`, `form: "гъэ-"`, `ipa: "/ɣa/"`, `gloss: "ettirgen (causative) oneki"`, `role: "unclassified"`, `autonomy: "unknown"`, `attachment: "prefix"`, `dialectScope: "both"`, `sources: [MATASOVIC_2010 s. 46 claimed]`.
  - **`M-GE` (ayrı):** `CONFIRMED`, `form: "гэ"`, `ipa: "/ɡa/"`, sıfat soneki — **`R-GE` ile eşdeğer değildir.**
  - **`M-GHE` (ayrı):** `CONFIRMED`, `form: "гъэ"`, `attachment: "suffix"`, `tut-, iste-, arzu et-` — **`KUMAKHOV_1989` s. 73 ile çelişki notu taşır.**
- **Kaynak Kanıtı:**
  - `Kumakhov (1989)`, s. 73 (`verified_page`): `гъэ-` ettirgen önek kullanımı belgelenir ancak `M-GA` birleşimini tek başına çözmez.
  - `GKLJA (1957)`, s. 126 (`DIRECT_EVIDENCE`, HIGH): Ettirgen (causative) `гъэ- | гъа-` önekinin kök önündeki sabit konumu.
  - `GKLJA (1970)`, s. 149 (`OCR_UNCERTAIN`, MEDIUM): `гЪэ/Къ` OCR bozulması ile birlikte **çift işlev** — ettirgen (*causative*) ve eylemselleştirici (*factitive*, örn. `къабзэ` → `гъэ-къэбза-н`).
- **Alternatif Yorumlar:**
  1. `R-GE` ve `M-GA` aynı ettirgen önekin (`гъэ-`) mükerrer girişleridir; `legacyIds: ["R-GE"]` olarak `M-GA` altında birleştirilebilir ve `M-GA`'nın `verified_page` kaynakları güçlendirilebilir.
  2. `causative` (`гъэ-` ettirgen) ve `factitive` (`гъэ-` eylemselleştirici) iki ayrı işlevsel morfem/alt-rol olarak modellenmelidir.
  3. `GKLJA (1970)` s. 149 özgün PDF'ten doğrulanana kadar `R-GE` `HOLD` durumunda tutulmalıdır.
- **Karar Seçenekleri:**
  - **Seçenek A (Birleştirme + Kaynak Güçlendirme):** Uzman onayı ile `R-GE`'yi `M-GA`'ya alias/legacyId olarak birleştir, `M-GA`'yı `role: "inflectional"` (veya `derivational`?), `autonomy: "bound"`, `attachment: "prefix"` olarak yükselt ve `GKLJA (1957)` s. 126 + `Kumakhov (1989)` s. 73 `verified_page` kanıtlarını ekle (`M-GE`'ye dokunma).
  - **Seçenek B (Çift İşlevli Ayrım):** `GKLJA (1970)` s. 149 PDF görsel teyidi sonrası *causative* (`M-GA`) ve *factitive* (`M-GA-FACT` vb.) için ayrı kimlik kararını ver.
  - **Seçenek C (Mevcut Korumayı Sürdür):** `R-GE`'yi `HOLD` durumunda tutmaya devam et; `M-GA`'nın `MATASOVIC_2010` `claimed` kaydını ayrı bir doğrulama görevinde incele.
