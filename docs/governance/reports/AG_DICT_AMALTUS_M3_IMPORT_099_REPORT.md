# AG-DICT-AMALTUS-M3-IMPORT-099 — Nihai Teslimat Raporu

**Tarih:** 2026-12-27
**Mod:** CONTROLLED IMPLEMENTATION (2 parti, ayrı commit'ler, sıfır V1 değişikliği)
**Geri Dönüş Çapası (Başlangıç HEAD):** `8c8cb990510eb475cbd6ffaaa1568f5c9dd3cd72`
**Parti 1 Commit:** `648e871638a2d4784d71ef9352535e694142d26a`
**Parti 2 Commit:** `bdc0722c609d772aa5dfc974deed827c46db4f67`
**Sertifikalı Etiket:** `v1.0.0-data-certified` → `26757bbe3caf11bd5774400e226c9e9852c3a6ce` (değiştirilmedi)
**M3 Canlı Entegrasyon:** **NO-GO** (kesin olarak korundu)

---

## 1. 115 Aday Karar Özeti (`AG_DICT_AMALTUS_M3_IMPORT_099_DECISIONS.csv`)

097 raporundaki `safe_m3_expansion_candidate=YES` **`115`** adayın tamamı tek tek değerlendirilmiştir:

| Karar Sınıfı | Sayı | Açıklama |
|---|---:|---|
| **`APPROVED_NEW`** | **`37`** | Parti 1: **`25`** bağlı ek/bileşik preverb · Parti 2: **`12`** serbest işlevsel sözcük |
| `VARIANT_OF_EXISTING` | `27` | Mevcut V2 kayıtlarının allomorf/yazım varyantı (`зэды` → `M-ZEDE.allomorphs`, `пхыр` → `M-PKHYRY`, `кӀуэцӀ` → `M-K1UETS1Y`, `щэрэт` → `M-RET-OPT` vb.) |
| `INSUFFICIENT_EVIDENCE` | `26` | `25` sözcüksel kök (`098 Root–Morpheme` sınır denetimine ertelendi) + `ххэ` (bağımsız basılı sayfa teyidi gerekli) |
| `FUNCTION_CONFLICT` | `22` | İşlev/eşseslilik/OCR çelişkisi (`блы`, `гъей`, `гъым`, `джэд`, `дыжь`, `плӀэ`, `пыжь`, `щты`, `щтэ`, `щым` vb.) |
| `REJECTED` | `3` | `был` (Rusça fiil yanlış eşleşmesi), `гур` (yalın hal ismi `гу + -р`), `нд` (Yakovlev OCR `СМ. -НД-`) |
| `ALREADY_EXISTS` | `0` | 097 aşamasında zaten ayrılan `51` `already_in_v2_alt_spelling` kaydı bu 115 aday dışında tutulmuştur |
| **Toplam** | **`115`** | **%100 sınıflandırıldı** |

---

## 2. Öncesi / Sonrası M3 V2 Envanteri

| Gösterge | Öncesi (`8c8cb990`) | Parti 1 (`648e8716`) | Parti 2 (`bdc0722c`) | Fark |
|---|---:|---:|---:|---:|
| `morphemes.json` (V1, dondurulmuş) | `373` | `373` | `373` | `0` |
| `morphemes_v2.json` Toplam | `387` | `412` | `424` | **`+37`** |
| V2 `CONFIRMED` | `385` | `410` | `422` | **`+37`** |
| V2 `PROPOSED` | `1` (`R-SHU`) | `1` (`R-SHU`) | `1` (`R-SHU`) | `0` |
| V2 `HOLD` | `1` (`R-GE`) | `1` (`R-GE`) | `1` (`R-GE`) | `0` |
| `morpheme_sources.json` | `11` | `12` (`+AMALTUS_MORF`) | `12` | `+1` |
| M3 canlı entegrasyon | `NO-GO` | `NO-GO` | `NO-GO` | korundu |

---

## 3. Eklenen 37 Yeni KBD Morfemi

### Parti 1 — 25 Bağlı Ek ve Bileşik Önek (`648e8716`, [Parti 1 Raporu](AG_DICT_AMALTUS_M3_IMPORT_099_BATCH1_REPORT.md))

| ID | Biçim | Rol / Bağlanma | Akademik Kaynak / Sayfa |
|---|---|---|---|
| `M-1EPY` | `Ӏэпы-` | `compound_prefix` / `prefix` | `KCHYA_2VOL s. 200` |
| `M-1ESHCH1E` | `ӀэщӀэ-` | `compound_prefix` / `prefix` | `KCHYA_2VOL s. 114` |
| `M-ZHHEKHE` | `жьэхэ-` | `compound_prefix` / `prefix` | `KCHYA_2VOL s. 206` |
| `M-ZE1Y` | `зэӀы-` | `compound_prefix` / `prefix` | `KCHYA_2VOL s. 207` |
| `M-ZEDE` | `зэдэ-` *(allomorf: `зэды-`)* | `compound_prefix` / `prefix` | `KCHYA_2VOL s. 193` |
| `M-ZELHY` | `зэлъы-` | `compound_prefix` / `prefix` | `KCHYA_2VOL s. 189` |
| `M-ZEPKYRY` | `зэпкъыры-` | `compound_prefix` / `prefix` | `KCHYA_2VOL s. 207` |
| `M-ZEPE` | `зэпэ-` | `compound_prefix` / `prefix` | `GKLJA_1957 s. 74` |
| `M-ZEF1E` | `зэфӀэ-` | `compound_prefix` / `prefix` | `KCHYA_2VOL s. 208` |
| `M-ZEKHUE` | `зэхуэ-` | `compound_prefix` / `prefix` | `KCHYA_2VOL s. 186` |
| `M-ZESHCH1E` | `зэщӀэ-` | `compound_prefix` / `prefix` | `KCHYA_2VOL s. 207` |
| `M-LHYKUE` | `лъыкъуэ-` | `compound_prefix` / `prefix` | `KUMAKHOV_1989 s. 226` |
| `M-LHESHCH1Y` | `лъэщӀы-` | `compound_prefix` / `prefix` | `KCHYA_2VOL s. 218` |
| `M-PESHCH1E` | `пэщӀэ-` | `compound_prefix` / `prefix` | `KCHYA_2VOL s. 204` |
| `M-KHYF1E` | `хыфӀэ-` | `compound_prefix` / `prefix` | `KCHYA_2VOL s. 187` |
| `M-SHCHHEDE` | `щхьэдэ-` | `compound_prefix` / `prefix` | `KCHYA_2VOL s. 186` |
| `M-SHCHHEPYRY` | `щхьэпыры-` | `compound_prefix` / `prefix` | `KCHYA_2VOL s. 206` |
| `M-SHCHHESHCHY` | `щхьэщы-` | `compound_prefix` / `prefix` | `KCHYA_2VOL s. 200` |
| `M-O-PRES` | `о-` *(allomorf: `уэ-`)* | `inflectional` / `prefix` | `KCHYA_2VOL s. 115` |
| `M-GHUAF1E` | `-гъуафӀэ` | `derivational` / `suffix` | `KCHYA_2VOL s. 98` |
| `M-NED` | `-нэд` | `derivational` / `suffix` | `KCHYA_2VOL s. 98` |
| `M-PKE` | `-пкъэ` | `derivational` / `suffix` | `KCHYA_2VOL s. 83` |
| `M-PKHY-SFX` | `-пхъы` | `derivational` / `suffix` | `GKLJA_1970 s. 183` |
| `M-RINE` | `-ринэ` | `derivational` / `suffix` | `KCHYA_2VOL s. 98` |
| `M-SHCHXU-SFX` | `-щхъу` | `derivational` / `suffix` | `GKLJA_1970 s. 183` |

### Parti 2 — 12 Serbest İşlevsel Sözcük (`bdc0722c`, [Parti 2 Raporu](AG_DICT_AMALTUS_M3_IMPORT_099_BATCH2_REPORT.md))

| ID | Biçim | `wordClass` | Akademik Kaynak / Sayfa |
|---|---|---|---|
| `M-NEKH` | `нэхъ` | `particle` | `KCHYA_2VOL s. 67` |
| `M-SYME` | `сымэ` | `particle` | `KCHYA_2VOL s. 274` |
| `M-KUDEY` | `къудей` | `particle` | `KCHYA_2VOL s. 263` |
| `M-MYGHUE` | `мыгъуэ` | `particle` | `KCHYA_2VOL s. 274` |
| `M-GUSHCHE` | `гущэ` | `particle` | `KCHYA_2VOL s. 53` |
| `M-A1E` | `аӀэ` | `particle` | `KCHYA_2VOL s. 182` |
| `M-APSHCHIY` | `апщий` | `particle` | `KCHYA_2VOL s. 534` |
| `M-GUER` | `гуэр` | `pronoun` | `KCHYA_2VOL s. 65` |
| `M-1EDZHE` | `Ӏэджэ` | `pronoun` | `KCHYA_2VOL s. 253` |
| `M-1AGH` | `Ӏагъ` | `interjection` | `KCHYA_2VOL s. 281` |
| `M-1AGHU` | `Ӏагъу` | `interjection` | `KCHYA_2VOL s. 281` |
| `M-1EU` | `Ӏэу` | `interjection` | `KCHYA_2VOL s. 300` |

*(Her 37 kayıtta hem `AMALTUS_MORF` `verified_entry` hem de ilgili akademik kaynak `verified_page` çift yönlü olarak bağlıdır.)*

---

## 4. SHA-256 Bütünlük Tablosu

| Dosya | Öncesi (`8c8cb990`) | Sonrası (`bdc0722c`) | Durum |
|---|---|---|---|
| `public/data/linguistic/morphemes_v2.json` | `8B1CC31F48638838E9F5BE117B6A615A3B3B94FEA42BCB8D46C0901E38877F66` | `2DC97F157F511E7DA7375567289B991C2997D4D9F20153489A3E36CFF79B03A8` | **GÜNCELLENDİ (`+37`)** |
| `public/data/linguistic/morpheme_sources.json` | `B1A4E4EE6E23703E59A114571E8724C91112E38A79FC406EF60E7F62FAC63027` | `94311D62055C0067FA3483815A3B4F1F39CF16A3380CA8F9FF53D6D786BBAB71` | **GÜNCELLENDİ (`+AMALTUS_MORF`)** |
| `public/data/linguistic/lexemes.json` | `BFF8BFA5F79CA6D5684B914785698F4EB9EC15003AF4BFEFFD81C70F979A6E45` | `BFF8BFA5F79CA6D5684B914785698F4EB9EC15003AF4BFEFFD81C70F979A6E45` | DEĞİŞMEDİ |
| `public/data/linguistic/roots.json` | `4A19F755A617994B7AC7F6260C5F7A60AD93F2795B8E3329FF3474ECD1B41023` | `4A19F755A617994B7AC7F6260C5F7A60AD93F2795B8E3329FF3474ECD1B41023` | DEĞİŞMEDİ |
| `public/data/linguistic/word_families.json` | `E168D057547B88F7895908C150A0ED811585C96691BB805622318E5E8622ABFC` | `E168D057547B88F7895908C150A0ED811585C96691BB805622318E5E8622ABFC` | DEĞİŞMEDİ |
| `public/data/linguistic/families.json` | `F050922AB1FBFBFA819193B950E370D37C6456CCD3CEB81A7B476A609B8DBC90` | `F050922AB1FBFBFA819193B950E370D37C6456CCD3CEB81A7B476A609B8DBC90` | DEĞİŞMEDİ |
| `public/data/linguistic/concepts.json` | `F70E08BAD7E69E43EF1B26E79016E8FDECDE61DA1E65E15F4B3A667679ADB03C` | `F70E08BAD7E69E43EF1B26E79016E8FDECDE61DA1E65E15F4B3A667679ADB03C` | DEĞİŞMEDİ |
| `public/data/linguistic/morphemes.json` | `A5F976FDAD550AAC1B31102B2582451C554CEC08FA36696A344F7A094BEB9B3C` | `A5F976FDAD550AAC1B31102B2582451C554CEC08FA36696A344F7A094BEB9B3C` | DEĞİŞMEDİ (V1 dondurulmuş) |

---

## 5. Tam Doğrulama Sonuçları

| Kapı | Sonuç |
|---|---|
| Hedefli M3 Testleri (`MorphemeV2.amaltusImport099` dahil) | **10/10 dosya · 56/56 PASS** |
| `npx tsc --noEmit` | **0 hata** |
| `npm run validate:data` | **57/57 PASS** |
| `npm run test:cert -- --maxWorkers=2` | **23/23 dosya · 103/103 PASS** |
| Tek koşu tam Vitest (`npx vitest run --maxWorkers=2`) | **299/299 dosya · 1.700/1.700 PASS** (`231.29s`) |
| `npm run build` | **65/65 sayfa PASS** (`Compiled 59s`, `TS 14.5s`, `Static 7.5s`) |
| `npm run report:governance` | Güncellendi (`v2Total: 424`, `v2Confirmed: 422`, `v2Proposed: 1`, `v2Hold: 1`, `NO-GO`) |

---

## 6. Açık Kalan Kararlar ve Korunan Öğeler

- **Korunan önceki kararlar:** `385 CONFIRMED` (dahil `M-SYD`, `M-ARA`, `M-GA`, `M-GHE`, `M-ME`, `M-LE`, `M-L1E`), `R-SHU` (`PROPOSED`), `R-GE` (`HOLD`).
- **Açık kararlar:** `R-SHU` (`шу I`/`шу II` + `roots.json R-SHU`), `R-GE` / `M-GA` (`HOLD`), `M-ME` (`olumsuzluk` vs `3SG`), `098 Root–Morpheme` sınır denetimine ertelenen `25` sözcüksel kök, `22` `FUNCTION_CONFLICT` kaydı ve `ххэ`.
- **Yedekler (commit dışı):** `storage/backups/ag_dict_amaltus_m3_import_099/` ve `post_batch1/`.
- **M3 Canlı Entegrasyon:** **`NO-GO`** devam etmektedir.
- **GRAPH-001F karantinası, `v1.0.0-data-certified` ve 6 paralel çalışma ağacı öğesi:** dokunulmadan korundu.
