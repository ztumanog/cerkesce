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

---

## 7. Kumakhov & Vamling (1995) Akademik Kanıtları

**Kaynak:** Mukhadin Kumakhov & Karina Vamling, *On root and subordinate clause structure in Kabardian*, Lund University, Department of Linguistics, Working Papers 44 (1995), s. 91–110 (`sourceId: KUMAKHOV_VAMLING_1995`, yerel metin dosyası: `On_root_and_subordinate_clause_structure.txt`, `21` sayfa, salt-okunur; sayfa eşlemesi `PDF p = dergi s. p + 89`).

*Makale bir morfem sözlüğü değildir; yalnızca gloss'lu cümle örnekleri ve açık dilbilgisel açıklamalar kanıt olarak kullanılmıştır. 115 adayın dışına kapsam genişletilmemiş, Parti 1 ve Parti 2 yeniden başlatılmamıştır.*

### 7.1 Doğrulanmış Transkripsiyon Sistemi

Metinde Latin tabanlı (Kumakhov 1981 uyarlamalı) transkripsiyon ve bazı PDF font glif dönüşümleri yer almaktadır. **Bütün metne körlemesine dönüşüm uygulanmamış**, özgün Latin biçim ile doğrulanmış Kiril karşılık ayrı sütunlarda korunmuştur:

| Özgün Latin / Glif | Doğrulanmış Kiril | Örnek (`Özgün` → `Kiril`) |
|---|---|---|
| `E` | `ы` | `mE-` → `мы-`, `wEne` → `унэ` |
| `e` | `э` | `wEne-Xe-r` → `унэ-хэ-р` |
| `X` / `X˚` | `х` / `ху` | `-Xe` → `-хэ`, `X˚-` → `ху-` |
| `V` / `V˚` | `гъ` / `гъу` | `Ve-` → `гъэ-`, `mEV˚e` → `мыгъуэ` |
| `s'` / `s'’` | `щ` / `щӀ` | `-s'eret` → `-щэрэт`, `s'’e` → `щӀэ` |
| `ã’` | `кӀ` | `-ã’e` → `-кӀэ` |
| `k’˚` / `q’` / `q’˚` | `кӀу` / `къ` / `къу` | `ma-k’˚e` → `ма-кӀуэ`, `-q’Em` → `-къым` |
| `Z#` / `z'` | `дж` / `жь` | `j-o-Z#e` → `й-о-джэ`, `laz'e` → `лажьэ` |
| `Ò` / `Ò’` | `лъ` / `лӀ` | `tXEÒE` → `тхылъы`, `Ò’E-m` → `лӀы-м` |
| `Ï` / `‰` | `ж` / `ш` | `-Ï/-ÏE` → `-ж/-жы`, `‰-a-s'` → `ш-а-щ` |
| `/` / `/˚` | `Ӏ` / `Ӏу` | `/˚e-n` → `Ӏуэ-н` |
| `w` / `j` / `º` | `у` / `й` / `∅` | `j-o-Z#e` → `й-о-джэ`, `-w/we` → `-у/-уэ` |

### 7.2 Öncelikli 7 Morfem ve `M-ME` / `мы-` Ayrımı

| Morfem ID / Aday Biçim | Özgün Transkripsiyon | Doğrulanmış Kiril Biçim | Dilbilgisel İşlev | Makale Sayfası | Kanıt Düzeyi | 099 Kararına Etkisi |
|---|---|---|---|---|---|---|
| `M-XA` / `-хэ` (`#96 ха`) | `-Xe`, `wEne-Xe-r`, `wEne-z'-Xe-r` | `-хэ` | Çoğul eki (hâl ekinden önce gelir) | s. 91, 92, 93 | `DIRECT` | 115 dışı ana kayıt (`M-XA`) korundu; `#96 ха` allomorf kararı pekişti |
| `M-R` / `-р` | `-r`, `-(r)`, `Ps'as'e-r` | `-р` | Absolutif / belirlilik eki | s. 91, 92, 93, 96–108 | `DIRECT` | Mevcut `M-R` korundu; `#22 гур` ret kararını dolaylı destekler |
| `M-M` / `-м` | `-m`, `-(m)`, `Ps'as'e-m` | `-м` | Ergatif / dolaylı-oblik / belirlilik eki | s. 91, 92, 93, 96–108 | `DIRECT` | Mevcut `M-M` korundu (yeni kayıt açılmadı) |
| `M-K1E` / `-кӀэ` | `-ã’e` (`instrumental`) | `-кӀэ` | Araç hâli (Instrumental) | s. 91 | `DIRECT` | Mevcut `M-K1E` korundu (yeni kayıt açılmadı) |
| `M-WE` / `-у / -уэ` | `-w/we`, `-w(e)`, `-we`, `psEns'’ew` | `-у / -уэ` | Zarf / ulaç (GER) hâli | s. 91, 97, 99, 100, 102, 103, 104 | `DIRECT` | Mevcut `M-WE` korundu (yeni kayıt açılmadı) |
| `M-O-PRES` / `#76 о` | `-o-`, `j-o-Z#e`, `w-o-k’˚a-pe`, `s-o-s'’e`, `DYN` | `о- / уэ-` (`й-о-джэ`, `у-о-кӀуа-пэ`, `с-о-щӀэ`) | Dinamiklik öneki (`DYN = Dynamic`, s. 109) | s. 92, 97, 99, 101, 103, 104, 106, 109 | `GLOSSED_EXAMPLE` | **Kanıt düzeyi yükseldi:** `KUMAKHOV_VAMLING_1995` `M-O-PRES.sources` ve `morpheme_sources.json`'a çift yönlü eklendi |
| `ма-` (115 dışı) | `ma-k’˚e`, `ma-ve`, `ma-tXe` | `ма-кӀуэ`, `ма-вэ`, `ма-тхэ` | 3. tekil şahıs geçişsiz şimdiki zaman yapısı (`S3SG.PRS`) | s. 92, 98, 99 | `GLOSSED_EXAMPLE` | 115 aday dışı; kapsam genişletilmedi, yeni V2 kaydı açılmadı |
| `M-ME` / `мэ-` *(korunan uyarı)* | `mE-` (`NEG`) vs `ma-` (`S3SG.PRS`) | `мы-` (olumsuzluk) vs `ма-` (3SG şimdiki zaman) | Çekimsiz olumsuzluk öneki **`mE-` (`мы-`)** — `Table 1` (`s. 96`) | s. 96, 97, 101, 103, 107, 108 | `CONFLICTING` *(mevcut `M-ME` gloss'u ile)* | **Koruma kuralı gereği `M-ME` otomatik değiştirilmedi**; kişi/zaman (`ма-`) ve olumsuzluk (`мы-`) ayrımı açık uzman notu olarak korundu |

### 7.3 115 Adayla Bütünleştirme Özeti (`AG_DICT_AMALTUS_M3_IMPORT_099_DECISIONS.csv`)

115 adayın tamamı yeni `kv1995_evidence_level` ve `kv1995_pages_and_effect` sütunlarıyla bağlanmıştır:

| Kanıt Düzeyi (`kv1995_evidence_level`) | Aday Sayısı | Açıklama |
|---|---:|---|
| **`DIRECT`** | **`4`** | `#32 д`, `#52 зэр`, `#96 ха`, `#98 хуа` |
| **`GLOSSED_EXAMPLE`** | **`9`** | `#14 б`, `#19 в`, `#25 гъагъ`, `#44 з`, `#56 й`, `#58 йы`, `#76 о`, `#90 с`, `#115 щэрэт` |
| **`LEXICAL_ONLY`** | **`5`** | `#3 Ӏуэн`, `#33 дахэ`, `#42 жэ`, `#60 кӀу`, `#65 лажьэ` |
| **`CONFLICTING`** | **`3`** | `#29 гъы`, `#39 жы`, `#59 йэ` |
| **`NOT_APPLICABLE`** | **`94`** | Makalede doğrudan kanıt yok (`#22 гур` dahil; mevcut 099 kararları korundu) |
| **Toplam** | **`115`** | **%100 eşlendi** |

#### Kanıtı Bulunan `21` 099 Adayının Tam Dökümü

| Morfem ID / Aday Biçim | Özgün Transkripsiyon | Doğrulanmış Kiril Biçim | Dilbilgisel İşlev | Makale Sayfası | Kanıt Düzeyi | 099 Kararına Etkisi |
|---|---|---|---|---|---|---|
| `M-O-PRES` / `#76 о` | `-o-`, `j-o-Z#e`, `w-o-k’˚a-pe`, `s-o-s'’e` | `о- / уэ-` (`й-о-джэ`) | Dinamiklik öneki (`DYN`) | s. 92, 97, 99, 101, 103, 104, 106, 109 | `GLOSSED_EXAMPLE` | **Kanıt düzeyi yükseldi**; `KUMAKHOV_VAMLING_1995` `M-O-PRES.sources` eklendi |
| `#32 д` (`VARIANT_OF_EXISTING`) | `d-`, `dE-` | `д- / дэ-` | Birliktelik (`CO`) / `S1PL` | s. 95, 103, 106 | `DIRECT` | Mevcut allomorf kararı pekişti |
| `#52 зэр` (`VARIANT_OF_EXISTING`) | `zerE-`, `zer-` | `зэрэ- / зэр-` | Göreli / nasıl ortaçaç öneki (`PCP`) | s. 96, 97, 99, 101, 103, 104, 107, 108 | `DIRECT` | Mevcut allomorf kararı pekişti |
| `#96 ха` (`VARIANT_OF_EXISTING`) | `-Xe`, `wEne-Xe-r` | `-хэ` (`ха` varyant) | Çoğul eki (`PL`) | s. 91, 92, 93 | `DIRECT` | `M-XA` ana biçim, `ха` allomorf kararı korundu |
| `#98 хуа` (`VARIANT_OF_EXISTING`) | `X˚-`, `-X˚e-` | `ху- / хуэ-` (`хуа` varyant) | Sürüm (`V`) ve yeterlilik (`POT`) | s. 93, 95, 97, 106 | `DIRECT` | `M-XWE`/`M-XWA` allomorf kararı korundu |
| `#14 б` (`VARIANT_OF_EXISTING`) | `b-`, `-b-` | `б-` | `S2SG` / `O2SG` şahıs öneki | s. 95, 100, 101, 106 | `GLOSSED_EXAMPLE` | Mevcut allomorf kararı pekişti |
| `#19 в` (`VARIANT_OF_EXISTING`) | `-ve-` *(kök `-v-` hariç)* | `вэ- / в-` | `O2PL` şahıs öneki | s. 94, 100 | `GLOSSED_EXAMPLE` | Mevcut allomorf kararı pekişti (s. 105 `-v-` *boil* kökü hariç) |
| `#25 гъагъ` (`VARIANT_OF_EXISTING`) | `-Va`, `-Vat`, `-Ve-Ve-` | `-гъа`, `-гъат`, `-гъэ-гъэ-` | `PLUP` ve ikilenmiş `CAUS-CAUS` | s. 96, 97, 101, 105 | `GLOSSED_EXAMPLE` | Mevcut allomorf kararı korundu |
| `#44 з` (`VARIANT_OF_EXISTING`) | `z-`, `-z-` | `з-` | `S1SG` / `O1SG` şahıs öneki | s. 93, 95, 97, 104, 105, 106 | `GLOSSED_EXAMPLE` | Mevcut allomorf kararı pekişti |
| `#56 й` (`VARIANT_OF_EXISTING`) | `j-` | `й-` | `O3SG` şahıs öneki | s. 92, 99 | `GLOSSED_EXAMPLE` | Mevcut allomorf kararı pekişti |
| `#58 йы` (`VARIANT_OF_EXISTING`) | `jE-` | `и- / йы-` | `POSS3SG` / `S3SG` öneki | s. 93, 97, 98, 100, 101, 103, 105, 106, 107 | `GLOSSED_EXAMPLE` | Mevcut allomorf kararı pekişti |
| `#90 с` (`VARIANT_OF_EXISTING`) | `s-`, `-s-`, `sE-` | `с- / сы-` | `S1SG` / `DO1SG` / `O1SG` öneki | s. 95, 96, 99–107 | `GLOSSED_EXAMPLE` | Mevcut allomorf kararı pekişti |
| `#115 щэрэт` (`VARIANT_OF_EXISTING`) | `-s'eret` (`wE-k’˚-a-s'eret`) | `-щэрэт` (`уы-кӀу-а-щэрэт`) | İstek kipi (`OPT`) soneki | s. 97 | `GLOSSED_EXAMPLE` | **Kanıt düzeyi yükseldi** (`M-RET-OPT` varyantı olarak korundu) |
| `#29 гъы` (`FUNCTION_CONFLICT`) | `Ve-` | `гъэ-` (`гъы` homonimi) | `CAUS` vs kök/sonek homonimi | s. 105 | `CONFLICTING` | Çelişkili olarak bekletildi |
| `#39 жы` (`FUNCTION_CONFLICT`) | `-Ï`, `-ÏE` | `-ж`, `-жы` | Geri dönüş (`RA: Reversed action`) vs homograflar | s. 100, 106, 107 | `CONFLICTING` | Çelişkili olarak bekletildi |
| `#59 йэ` (`FUNCTION_CONFLICT`) | `je-`, `-je-` | `е- / йэ-` | Çok işlevli `S3SG`/`O3SG`/`IO3SG` | s. 92, 95, 97–100, 105 | `CONFLICTING` | Çelişkili olarak bekletildi |
| `#60 кӀу` (`FUNCTION_CONFLICT`) | `k’˚e-` | `кӀуэ-` | Fiil kökü (*go*) | s. 92–108 | `LEXICAL_ONLY` | Ek/kök çelişkisi teyit edildi, bekletildi |
| `#3 Ӏуэн` (`INSUFFICIENT_EVIDENCE`) | `/˚e-n` | `Ӏуэ-н` | Fiil kökü (*grind*) | s. 94 | `LEXICAL_ONLY` | 098 kök sınırı kararı korundu |
| `#33 дахэ` (`INSUFFICIENT_EVIDENCE`) | `daXe` | `дахэ` | Sıfat kökü (*beautiful*) | s. 93, 99 | `LEXICAL_ONLY` | 098 kök sınırı kararı korundu |
| `#42 жэ` (`INSUFFICIENT_EVIDENCE`) | `Ïe-n`, `-Ïe` | `жэ-н`, `-жэ` | Fiil kökü (*run*) | s. 97, 101, 105 | `LEXICAL_ONLY` | 098 kök sınırı kararı korundu |
| `#65 лажьэ` (`INSUFFICIENT_EVIDENCE`) | `laz'e` | `лажьэ` | Fiil kökü (*work*) | s. 100 | `LEXICAL_ONLY` | 098 kök sınırı kararı korundu |

### 7.4 Ek Kaynak Bütünlük Tablosu (SHA-256)

| Dosya | Önceki (`bdc0722c`) | Güncel (KV1995 Eki) | Durum |
|---|---|---|---|
| `public/data/linguistic/morphemes_v2.json` | `2DC97F157F511E7DA7375567289B991C2997D4D9F20153489A3E36CFF79B03A8` | `ACFB02517E000E56D20371EAEEE4EFDB38CFEBDE285036CF61E711BFD20631C3` | **GÜNCELLENDİ** (yalnızca `M-O-PRES.sources` + `notes`; `424` kayıt değişmedi) |
| `public/data/linguistic/morpheme_sources.json` | `94311D62055C0067FA3483815A3B4F1F39CF16A3380CA8F9FF53D6D786BBAB71` | `FEBB912FE5771048975AAA57722DA6E894A24A8FDB813FC5688DF43AE8723E95` | **GÜNCELLENDİ** (`12 → 13`, `+KUMAKHOV_VAMLING_1995`) |
| `morphemes.json` (V1), `lexemes.json`, `roots.json`, `word_families.json`, `families.json`, `concepts.json` | Önceki SHA-256 | Değişmedi | **KORUNDU (`6/6`)** |
| `M-SHU` (`PROPOSED`), `R-GE` (`HOLD`), `M-ME` (`CONFIRMED`) | Değişmedi | Değişmedi | **KORUNDU** |
| M3 Canlı Entegrasyon | `NO-GO` | `NO-GO` | **KORUNDU** |
