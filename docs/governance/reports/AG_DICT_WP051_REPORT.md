# AG-DICT-MASTER-COMPLETION-050-060 — WP 051: M3 Referans ve Derivation Bütünlüğü

**Tarih:** 2026-12-26
**Mod:** CONTROLLED VERIFICATION + REGRESSION GUARD (Kanonik JSON Değişikliği: YOK)
**Başlangıç HEAD:** `484ebc21493bea999b1824e1101eee65cc00b24f`
**M3 Canlı Entegrasyon Durumu:** `NO-GO` (korundu)

## 1. Özet

Canlı kanonik `public/data/linguistic/lexemes.json` (`48.729` kayıt), `roots.json` (`4.673`), `morphemes.json` (V1, `373` — dondurulmuş) ve `morphemes_v2.json` (V2, `387` — korumalı) üzerinde tüm `derivation.morphemeIds` ve `derivation.rootIds` referansları denetlenmiştir.

| Gösterge | Değer | Durum |
|---|---:|---|
| V1 `morphemes.json` toplam / benzersiz / mükerrer | `373 / 373 / 0` | PASS |
| V2 `morphemes_v2.json` toplam | `387` (`372 CONFIRMED · 14 PROPOSED · 1 HOLD`) | PASS |
| V2 `CONFIRMED` benzersiz / mükerrer | `372 / 0` | PASS |
| `derivation.morphemeIds` bağlı lexeme / referans | `16 / 16` (`15 ADY · 1 KBD`) | PASS |
| V1+V2 `CONFIRMED` uyumlu / V2-only | `16 / 0` | PASS |
| Kırık `derivation.morphemeIds` | `0` | PASS |
| `PROPOSED` veya `HOLD` (`R-GE`) referansı | `0` | PASS |
| KBD↔ADY lehçe uyumsuzluğu | `0` | PASS |
| `InflectionHandler.withV2ReadOnlyAdapter` ihlali | `0` (`unresolved: 0`, `contractIssues: 0`) | PASS |
| `derivation.rootIds` bağlı lexeme / referans / kırık | `6.795 / 7.141 / 0` | PASS |
| Boş `rootId` + dolu `derivation.rootIds` (miras yer tutucu) | `24` (`22 × R-BZE`, `1 × R-SHY`, `1 × R-SHHYE`) | `REVIEW` (değiştirilmedi) |

## 2. Dondurulmuş / Korumalı Envanter SHA-256 Değerleri

- `public/data/linguistic/morphemes.json` (V1, `176.300` bayt): `A5F976FDAD550AAC1B31102B2582451C554CEC08FA36696A344F7A094BEB9B3C`
- `public/data/linguistic/morphemes_v2.json` (V2, `448.583` bayt): `6199BC1CA2B35E3C2DFC6A82934DAA2EB2B55F2376E1381FEB60737A00DCD277`
- `public/data/linguistic/lexemes.json` (`81.855.906` bayt): `02228BDBE8F8AECD7ED5CE6E510ACE36B5189993D83101951471C65F3287BE48`
- `public/data/linguistic/roots.json` (`3.263.666` bayt): `98890714A80A28BB4BB6B41183C7563D74A4DDB8C6025EDD677E945185C45B74`

## 3. V1 ↔ V2 Fark Özeti

- **Yalnız V2 `CONFIRMED` içinde (14 kayıt, V1'de yok):** `M-A-PERF`, `M-FE-BEN-ADY`, `M-GHA-PAST`, `M-GHEN-MOOD`, `M-KE-QNEG`, `M-MA-3SG-ADY`, `M-MY-NEG`, `M-PY-PREV`, `M-RET-OPT`, `M-SH1E-PREV`, `M-SHWO-2PL-ADY`, `M-T-IMPF`, `M-TEMI-CONC`, `M-YE-DAT`.
- **Yalnız V1'de (15 kayıt, V2'de `PROPOSED` / `HOLD` olarak ayrılmış):**
  - `14 PROPOSED`: `R-DZHY→M-DZHY`, `R-KHET→M-KHET`, `R-ARY→M-ARY`, `R-SYD→M-SYD`, `R-ARA→M-ARA`, `R-EZY→M-EZY`, `R-SER→M-SER`, `R-ZYR→M-ZYR`, `R-AUE→M-AUE`, `R-SI→M-SI`, `R-UI→M-UI`, `R-ZI→M-ZI`, `R-DI→M-DI`, `R-SHU→M-SHU`.
  - `1 HOLD`: `R-GE` (`proposedId: null`).

## 4. Canlı `derivation.morphemeIds` Bağlantılı 16 Kayıt

| Lexeme ID | Lehçe | Biçim | `morphemeIds` | V2 `dialectScope` | V1 | Kaynak |
|---|---|---|---|---|---|---|
| `L-GHEPSHTEN` | ADY | `гъэпщтэн` | `['M-GA']` | `both` | Evet | `AG-DICT-ADY-MORPH-COVERAGE-038` |
| `L-MEHANESHXO` | ADY | `мэхьанэшхо` | `['M-SHXUE']` | `both` | Evet | `AG-DICT-ADY-MORPH-COVERAGE-038` |
| `L-BZAGUE` | KBD | `бзагуэ` | `['M-BZE']` | `both` | Evet | *(legacy, kaynaksız)* |
| `L-GHEPYTEN` | ADY | `гъэпытэн` | `['M-GA']` | `both` | Evet | `AG-DICT-ADY-MORPH-COVERAGE-038` |
| `L-K-ELETS-YK-U` | ADY | `кӀэлэцӀыкӀу` | `['M-C1YQ1U']` | `both` | Evet | `AG-DICT-ADY-MORPH-COVERAGE-038` |
| `L-VERIFIED-01388` | ADY | `гъэунэзэн` | `['M-GA']` | `both` | Evet | `AG-DICT-ADY-MORPH-COVERAGE-038` |
| `L-VERIFIED-01409` | ADY | `гъэфэбэжьын` | `['M-GA']` | `both` | Evet | `AG-DICT-ADY-MORPH-COVERAGE-038` |
| `L-BZYUTS-YK-U` | ADY | `бзыуцӀыкӀу` | `['M-C1YQ1U']` | `both` | Evet | `AG-DICT-ADY-MORPH-COVERAGE-038` |
| `L-AUTO-00039` | ADY | `гъунджэшху` | `['M-SHXUE']` | `both` | Evet | `AG-DICT-ADY-MORPH-COVERAGE-038` |
| `L-MEZTS1YK1U` | ADY | `мэзцӀыкӀу` | `['M-C1YQ1U']` | `both` | Evet | `AG-DICT-ADY-MORPH-COVERAGE-038` |
| `L-GISHEV-014` | ADY | `гъэлъыхъожьын` | `['M-GA']` | `both` | Evet | `AG-DICT-ADY-MORPH-COVERAGE-038` |
| `L-ADY-COV-031` | ADY | `бзэгужъый` | `['M-ZHYEY']` | `both` | Evet | `AG-DICT-ADY-MORPH-COVERAGE-038` |
| `L-ADY-COV-090` | ADY | `гъэгумэкӀын` | `['M-GA']` | `both` | Evet | `AG-DICT-ADY-MORPH-COVERAGE-038` |
| `L-ADY-M80-1210` | ADY | `пэшхо` | `['M-SHXUE']` | `both` | Evet | `AG-DICT-ADY-MORPH-COVERAGE-038` |
| `L-ADY-S81-0349` | ADY | `инышхо` | `['M-SHXUE']` | `both` | Evet | `AG-DICT-ADY-MORPH-COVERAGE-038` |
| `L-ADY-T87-024` | ADY | `нэшхо` | `['M-SHXUE']` | `both` | Evet | `AG-DICT-ADY-MORPH-COVERAGE-038` |

## 5. Boş `rootId` + Dolu `derivation.rootIds` Defteri (`24` Kayıt — `REVIEW_LEGACY_DERIVATION_ROOT_PLACEHOLDER`)

Bu `24` kaydın `derivation.rootIds` değeri `roots.json` içinde yapısal olarak geçerli olmakla birlikte `22` adedi `['R-BZE']` miras yer tutucusunu taşımaktadır (`source: null`, `wordFamilyId: null`). Kanıtsız otomatik `rootId` doldurma veya kör silme **yapılmamıştır**.

| # | Lexeme ID | Lehçe | Biçim | TR Anlam | `derivation.rootIds` | Karar |
|---:|---|---|---|---|---|---|
| 1 | `L-URYS` | COMMON | `урыс` | Rus | `['R-BZE']` | `REVIEW_LEGACY_DERIVATION_ROOT_PLACEHOLDER` |
| 2 | `L-ESHCHH` | COMMON | `ещхь` | benzer, andıran, gibi | `['R-BZE']` | `REVIEW_LEGACY_DERIVATION_ROOT_PLACEHOLDER` |
| 3 | `L-ESHCHHU` | COMMON | `ещхьу` | benzer biçimde, aynı şekilde, yaraşır tarzda | `['R-BZE']` | `REVIEW_LEGACY_DERIVATION_ROOT_PLACEHOLDER` |
| 4 | `L-URYSXEM` | KBD | `урысхэм` | Ruslar, Rus halkı | `['R-BZE']` | `REVIEW_LEGACY_DERIVATION_ROOT_PLACEHOLDER` |
| 5 | `L-ESHCHHSHCH` | COMMON | `ещхьщ` | benziyor, tıpkısıdır (yüklem) | `['R-BZE']` | `REVIEW_LEGACY_DERIVATION_ROOT_PLACEHOLDER` |
| 6 | `L-ADYRE` | ADY | `адырэ` | öteki, diğer, başka; o, karşıdaki | `['R-BZE']` | `REVIEW_LEGACY_DERIVATION_ROOT_PLACEHOLDER` |
| 7 | `L-ADYRER` | ADY | `адырэр` | öbürü | `['R-BZE']` | `REVIEW_LEGACY_DERIVATION_ROOT_PLACEHOLDER` |
| 8 | `L-URYSEY` | COMMON | `урысей` | rusya | `['R-BZE']` | `REVIEW_LEGACY_DERIVATION_ROOT_PLACEHOLDER` |
| 9 | `L-XEBLYHAN` | ADY | `хэблыхьан` | içine örmek, dokumak (Batı) | `['R-BZE']` | `REVIEW_LEGACY_DERIVATION_ROOT_PLACEHOLDER` |
| 10 | `L-SYBYR` | COMMON | `сыбыр` | Sibirya | `['R-BZE']` | `REVIEW_LEGACY_DERIVATION_ROOT_PLACEHOLDER` |
| 11 | `L-MYK-ODYZH` | ADY | `мыкӀодыжь` | kalıcı, ebedî | `['R-BZE']` | `REVIEW_LEGACY_DERIVATION_ROOT_PLACEHOLDER` |
| 12 | `L-VERIFIED-00350` | COMMON | `тебэ` | tava (saplı) | `['R-BZE']` | `REVIEW_LEGACY_DERIVATION_ROOT_PLACEHOLDER` |
| 13 | `L-VERIFIED-01340` | ADY | `урым` | Rum, Yunan (Adıgece) | `['R-BZE']` | `REVIEW_LEGACY_DERIVATION_ROOT_PLACEHOLDER` |
| 14 | `L-VERIFIED-01374` | ADY | `хьантхъупс` | çorba, darı çorbası | `['R-SHY']` | `REVIEW_LEGACY_DERIVATION_ROOT_PLACEHOLDER` |
| 15 | `L-VERIFIED-02394` | ADY | `къытехьан` | dünyaya gelmek, doğmak; ortaya çıkmak; üzerine çökmek | `['R-SHHYE']` | `REVIEW_LEGACY_DERIVATION_ROOT_PLACEHOLDER` |
| 16 | `L-KBD-00006` | KBD | `Ӏубыгъуэ` | bir yudumluk miktar | `['R-BZE']` | `REVIEW_LEGACY_DERIVATION_ROOT_PLACEHOLDER` |
| 17 | `L-KBD-00071` | KBD | `Ӏуричын` | dalıp uyumak, uykuya geçmek | `['R-BZE']` | `REVIEW_LEGACY_DERIVATION_ROOT_PLACEHOLDER` |
| 18 | `L-KBD-03542` | KBD | `мыкъут` | Mıkut (Nart destanında geçen çok sert ağaç türü) | `['R-BZE']` | `REVIEW_LEGACY_DERIVATION_ROOT_PLACEHOLDER` |
| 19 | `L-KBD-04019` | KBD | `пыбгъыкӀ` | eve yapılan ek bina | `['R-BZE']` | `REVIEW_LEGACY_DERIVATION_ROOT_PLACEHOLDER` |
| 20 | `L-KBD-04148` | KBD | `сагъындакъ` | sağdak, ok ve yay kabı (tarihî) | `['R-BZE']` | `REVIEW_LEGACY_DERIVATION_ROOT_PLACEHOLDER` |
| 21 | `L-KBD-04249` | KBD | `тебгъэн` | damı veya çatıyı saz ya da samanla örtmek | `['R-BZE']` | `REVIEW_LEGACY_DERIVATION_ROOT_PLACEHOLDER` |
| 22 | `L-KBD-04253` | KBD | `тебэкъукӀын` | kenara çekilmek, yol veya yüzeyden yana adım atmak | `['R-BZE']` | `REVIEW_LEGACY_DERIVATION_ROOT_PLACEHOLDER` |
| 23 | `L-KBD-04254` | KBD | `тебэтэн` | üzerinde kalabalık veya yoğun halde belirmek | `['R-BZE']` | `REVIEW_LEGACY_DERIVATION_ROOT_PLACEHOLDER` |
| 24 | `L-KBD-05010` | KBD | `шабий` | çayır yulafı, yumuşak çayır otu | `['R-BZE']` | `REVIEW_LEGACY_DERIVATION_ROOT_PLACEHOLDER` |

## 6. Eklenen Kalıcı Regresyon Testi ve Doğrulama

- Dosya: `src/tests/domain/linguistic/M3DerivationIntegrity051.test.ts` (6 kalıcı test; `lexemes.json` V8 statik import sınırına takılmaması için `fs.readFileSync` + `JSON.parse` ile okunur).
- Hedefli testler: `M3ConsumerSafety050.test.ts` (8/8) + `M3DerivationIntegrity051.test.ts` (6/6) = **14/14 PASS** (`1.31s`).
- `npx tsc --noEmit`: **0 hata**.
