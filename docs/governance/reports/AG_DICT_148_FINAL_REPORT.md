# AG-DICT-148 — Mevcut OCR ve SQLite Altyapısıyla Doğrulama ve Kanonik Düzeltme Raporu

**Tarih:** 2026-12-30  
**Görev ID:** `AG-DICT-148`  
**Depo:** `D:\projeler\Cerkesce` (`ztumanog/cerkesce`, dal: `main`)  
**Başlangıç Commit (HEAD):** `4d2904fb32e6e01d269f9d5f78b8ca9dde667493`  
**M3 Canlı Entegrasyon Durumu:** **`NO-GO`** (`derivation.morphemeIds` `282` olarak korundu)

---

## 1. Kullanılan Mevcut Salt-Okunur OCR ve SQLite Altyapısı

Hiçbir PDF yeniden OCR edilmedi, hiçbir SQLite veritabanı veya FTS5 indeksi yeniden oluşturulmadı ve `D:\Belgeler\Adıgece` altındaki hiçbir kaynak dosyası değiştirilmedi. Tüm bağlantılar **`file:...?mode=ro`** URI ile salt-okunur açıldı.

| Bileşen | Dosya Yolu | Boyut | Tablo / Kayıt Özeti |
|---|---|---:|---|
| **OCR Korpus & FTS5** | `D:\Belgeler\Adıgece\_ocr_norm\circassian_corpus.db` | 230,7 MB | `documents` (**351**: `Adigece: 303`, `Downloads_sozluk: 27`, `Downloads_root: 15`, `Downloads_Shagirov_II: 6`) · `pages` (**28.116**, `text_raw` + `text_norm` birlikte) · `pages_fts` (FTS5) |
| **Yerel Sözlük DB** | `D:\Belgeler\Adıgece\dictionary.db` | 253,9 MB | `dictionaries` (**35**) · `words` (**199.844**) |
| **Ham / Norm Arşiv** | `D:\Belgeler\Adıgece\_ocr_txt` · `D:\Belgeler\Adıgece\_ocr_norm` | — | Mevcut arşiv ve manifestler korundu |

---

## 2. 3 Riskli ADY Bağlantısı Karar Özeti

Karar defteri: [AG_DICT_148_RISKY_ADY_DECISIONS.csv](file:///d:/projeler/Cerkesce/docs/governance/reports/AG_DICT_148_RISKY_ADY_DECISIONS.csv)

| Lexeme ID | ADY Form | Önerilen Kök | Karar | Uygulanan Bağlantı | Doğrulanan Kaynak & Sayfa | Gerekçe |
|---|---|---|---|---|---|---|
| `L-ADY-COV-326` | `пщыгъо` | `R-PSHCHY_1` | **`VERIFIED`** | **`R-PSHCHY` / `WF-PSHCHY`** | Urusov (`doc 351`, s. 56 #360), KChY (`doc 322`, s. 81 & 100), Huvaj (`doc 59`, s. 98), `dictionary.db` | `пшъы/пшьы` ("prens, bey") + üretken soyut sonek `-гъуэ` doğrulandı; yapay `R-PSHCHY_1` yerine gerçek kök `R-PSHCHY` bağlandı |
| `L-ADY-M80-0210` | `лъэпшъ` | `R-LHE` | **`HOLD`** | Bağlanmadı (`null`) | Huvaj (`doc 59`, s. 448), East Circassian Grammar (`doc 8`, s. 18/113) | Demirciler tanrısı Tlepsh (`лъэпшъ`, `demir/iron`) ile `R-LHE` (`ayak/foot`) arasında Urusov/Shagirov/Gishev'de morfolojik kanıt yok; Şagirov I #828 yerel DB'de bulunmuyor |
| `L-ADY-M80-1848` | `епхъон` | `R-PKHU` | **`HOLD`** | Bağlanmadı (`null`) | Shagirov II (`doc 307`, s. 19 #1051 & s. 72), Urusov (`doc 351`, s. 75 #873 vs s. 55 #351) | **Homonim çakışması:** fiil `пхъуэн` ("yakalamak/хватать") ile isim `пхъуы` ("kız/дочь/kuzen") farklı köklerdir; `R-PKHU` bunları karıştırdığı için bağlanmadı |

---

## 3. 69 Kullanılmayan Kök OCR/SQLite Denetimi

Karar defteri: [AG_DICT_148_UNUSED_ROOTS_OCR_AUDIT.csv](file:///d:/projeler/Cerkesce/docs/governance/reports/AG_DICT_148_UNUSED_ROOTS_OCR_AUDIT.csv)

| Sınıf | Adet | Eylem | Açıklama |
|---|---:|---|---|
| `REDUNDANT_OF_EXISTING_ROOT_REVIEW` | **43** | `PRESERVE_PENDING_ROOT_PRUNE_ADR` | Aktif kanonik köklerin türevi/varyantı veya birebir lexeme'i zaten doğru köke bağlı mükerrer kökler (`R-CHYZHE`→`R-ZHYZH`, `R-TYD`→`R-TYDE`, `R-BALI`→`R-BALIY`, `R-KODY`→`R-KUED`, `R-TUTYNYLHE`→`R-TUTYN`, `R-UBALHE`→`R-UBE`, `R-SHCHAYUTS`→`R-SHCHAY` vb.) |
| `UNBOUND_ISOLATED_HOLD` | **14** | `PRESERVE_IN_ROOTS_JSON_HOLD` | Sözcük eşleşmesi bulunan ancak morfolojik kök kanıtı yetersiz izole/alıntı kayıtlar (sözcük eşleşmesi kök kanıtı sayılmadı) |
| `MALFORMED_OR_COMPOUND_ARTIFACT_REVIEW` | **12** | `PRESERVE_PENDING_ROOT_PRUNE_ADR` | Bozuk, `+`/boşluklu bileşik veya kesik artefaktlar (`R-1USHE`, `R-GU-DIGER`, `R-BEDZU`, `R-ZHELH`, `R-ZHEPLH`, `R-ZHESHX`, `R-MEQHYSHCHIHE`, `R-KUPR`, `R-ER`, `R-EYTY`, `R-OMI`, `R-BEMP`) |
| **Toplam** | **69** | `roots.length === 4682` korundu | 27 yönetişim testi `4682` sabitini doğruladığı için otomatik silme yapılmadı |

*Not:* `эр` gibi kısa biçimlerin alt-dize FTS eşleşmeleri (`Нартхэр` vb.) kök kanıtı olarak kabul edilmemiştir.

---

## 4. Uygulanan 10 Kanonik Lexeme Düzeltmesi

Tüm yazımlar **`scripts/canonical_safe_writer.py`** (AG-DICT-118 kilit + SHA-256 + atomik yazım) ve **`output/AG_DICT_141/cache_sync.py`** üzerinden yapıldı (`storage/locks` boş).

| # | Lexeme ID | Form | Önceki Bağlantı | Yeni Bağlantı |
|---:|---|---|---|---|
| 1 | `L-ADY-COV-326` | `пщыгъо` | `null` | `R-PSHCHY` / `WF-PSHCHY` |
| 2 | `L-CHYZHE` | `чыжьэ` | `R-ZHE` / `WF-ZHA` *(hatalı)* | `R-ZHYZH` / `WF-ZHYZH` |
| 3 | `L-ADY-S81-0017` | `чыжьагъ` | `null` | `R-ZHYZH` / `WF-ZHYZH` |
| 4 | `ADY-110-0492` | `чыжьэмылъэгъу` | `null` | `R-ZHYZH` / `WF-ZHYZH` |
| 5 | `L-ADY-M80-1440` | `чыжьэрыу` | `null` | `R-ZHYZH` / `WF-ZHYZH` |
| 6 | `L-ADY-M82-0362` | `тыдэкӀэ` | `null` | `R-TYDE` / `WF-R-DEN` |
| 7 | `L-ADY-M82-0363` | `тыдэми` | `null` | `R-TYDE` / `WF-R-DEN` |
| 8 | `L-ADY-M75-125` | `тутынылъ` | `null` | `R-TUTYN` / `WF-TUTYN` |
| 9 | `L-ADY-M80-1504` | `убалъ` | `null` | `R-UBE` / `WF-UBE` |
| 10 | `L-ADY-M80-0258` | `щайуцылъ` | `null` | `R-SHCHAY` / `WF-SHCHAY` |

### SHA-256 Değişim Tablosu

| Dosya | Öncesi (`4d2904fb`) | Sonrası (`AG-DICT-148`) |
|---|---|---|
| `lexemes.json` | `C27C21B4A15B616713094FB0A4F23891DFA599DB144B130E0C1F208040C4B7C8` | `8F83AAD9525E6987CFE1A5C10BD557BA87EBBF49316AAB12AF5A74C19D1340C5` |
| `roots.json` | `28A80C1950D969647D76305AF0F875E36E8895CAE96A58CEEC956FBB215DA690` | `373B7E25485301CE62AC4BD1155A7F455328108C81C7DE5ACEB2908290C4CAFC` |
| `word_families.json` | `5F46097E6E968824BDD46854725142D0593C0C682FB92475AB9DD0C698D5AECA` | `348D98FD54EB967F7F8881E2B5A77FDBDC1B4E81EDDC29C28D17E2DCDE70D0BE` |
| `families.json` | `F8D22FCE5544A81E0B12F463633F0837A758D44FF34A09C3EA05984FB0754704` | `A6986F3180A58EE6258D3EE43325E6A2F769FE951A69BBCFCFF8CCA68E8B7073` |

---

## 5. Kanonik Metrik Değişimi (`report:governance` & `validate:data`)

- **Lexeme / Kök / WF / Family:** `49.179` / `4.682` / `7.960` / `7.960` (sabit)
- **`rootId` boş lexeme:** `5.388 → 5.379` (`-9`)
- **`wordFamilyId` boş lexeme:** `5.391 → 5.382` (`-9`)
- **`validate:data`:** **57/57 PASS** (`0` senkron sapması, `0` kırık ref, `0` üyesiz WF)
- **Morfem bağlı lexeme (`derivation.morphemeIds`):** `282` (`M3 NO-GO` korundu)

---

## 6. Doğrulama Kapıları ve Geri Alma Planı

| Kapı | Sonuç |
|---|---|
| `npm run report:governance` | **PASS** |
| `npm run validate:data` | **57/57 PASS** |
| `npx tsc --noEmit` | **0 hata** |
| `npm run lint` | **0 hata** (`31` uyarı) |
| Hedefli Governance Testleri (`141`, `148`, `135`) | **PASS** (`AgDict135`: `11/11`, `FinalCompletion141`: `5/5`, `OcrSqliteVerification148`: `4/4`) |
| `npm run test:cert -- --maxWorkers=1 --testTimeout=15000` | **23/23 dosya · 103/103 PASS** |
| Tam Vitest (`--maxWorkers=2`) | **326/327 dosya · 1.898/1.899 PASS** *(tek fail: `CanonicalIntegrityGuard046` #9 — commit öncesi kirli kanonik ağaç nedeniyle `REVIEW`; commit sonrası yeniden doğrulanır)* |
| `npm run build` (`Next.js 16.4.6 Turbopack`) | **PASS — 67/67 statik sayfa** (`2.8min` compile, `17.0s` TS, `11.5s` static) |

**Geri Alma (Rollback):**
- Git düzeyinde: `git revert --no-edit <AG-DICT-148-data-SHA>` ve ardından `npm run report:governance && npm run validate:data`.
- Yerel yedekler: `output/AG_DICT_148/snapshots/` (izlenmeyen dizin; `ag148_manifest.json` dahil).
