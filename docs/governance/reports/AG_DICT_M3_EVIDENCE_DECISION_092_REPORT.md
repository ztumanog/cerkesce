# AG-DICT-M3-EVIDENCE-DECISION-092 — Nihai Teslimat Raporu

**Tarih:** 2026-12-27
**Mod:** CONTROLLED IMPLEMENTATION (MSD-7 onaylı V2 veri katmanı)
**Geri Dönüş Çapası (Başlangıç HEAD):** `d405a5c112f63339d6dcd682aa5b443ac3c0a611`
**Veri/Test/Rapor Commit 1:** `e7b3ecc6f875b5133e78b440f0c27142d94d6a21`
**Sertifikalı Etiket:** `v1.0.0-data-certified` → `26757bbe3caf11bd5774400e226c9e9852c3a6ce` (tag nesnesi: `d4d57b4fce10336dbd39a938f6d51e87b4904610`, değiştirilmedi)
**M3 Canlı Entegrasyon:** **NO-GO** (kesin olarak korundu)

---

## 1. Yönetici Özeti

`AG-DICT-OCR-EVIDENCE-091` raporunda yüksek güvenle doğrulanan **11 morfem adayı** (`M-DZHY`, `M-KHET`, `M-ARY`, `M-EZY`, `M-SER`, `M-ZYR`, `M-AUE`, `M-SI`, `M-UI`, `M-ZI`, `M-DI`), MSD-7 `ConfirmedMorphemeV2` veri sözleşmesine uygun biçimde `public/data/linguistic/morphemes_v2.json` dosyasında `PROPOSED` → `CONFIRMED` durumuna yükseltildi.

Belirsiz veya çakışmalı **4 kayıt** (`R-SYD`/`M-SYD`, `R-ARA`/`M-ARA`, `R-SHU`/`M-SHU`, `R-GE`/`M-GA`) **hiç değiştirilmeden** bekletildi ve uzman kararı için [AG_DICT_M3_PENDING_DECISIONS_092.md](AG_DICT_M3_PENDING_DECISIONS_092.md) dosyasında karar seçenekleri (A/B/C) ile belgelendi.

---

## 2. Öncesi / Sonrası Envanter Sayaçları

| Gösterge | Öncesi (`d405a5c1`) | Sonrası (`e7b3ecc6`) | Fark |
|---|---:|---:|---:|
| `morphemes.json` (V1, dondurulmuş) | `373` | `373` | `0` |
| `morphemes_v2.json` Toplam | `387` | `387` | `0` |
| V2 `CONFIRMED` | `372` | `383` | `+11` |
| V2 `PROPOSED` | `14` | `3` | `-11` |
| V2 `HOLD` | `1` | `1` | `0` |
| `v2AdygheScope` | `10` | `11` | `+1` |
| `v2BothScope` | `99` | `106` | `+7` |
| `v2KabardianScope` | `190` | `193` | `+3` |
| `v2UnspecifiedScope` | `73` | `73` | `0` |
| `v2AdygheEquivalents` | `58` | `67` | `+9` |
| `morpheme_sources.json` kaynak sayısı | `1` | `9` | `+8` |
| M3 canlı entegrasyon | `NO-GO` | `NO-GO` | korundu |

---

## 3. Yükseltilen 11 Onaylı Morfem (`PROPOSED` → `CONFIRMED`)

| # | Eski ID (`legacyIds`) | Yeni ID | Biçim | Rol / Bağımsızlık / Bağlanma | `wordClass` | Lehçe Kapsamı | Lehçe Denkliği | Doğrulanan Kaynak ve Sayfa (`verified_page`) |
|---:|---|---|---|---|---|---|---|---|
| 1 | `R-DZHY` | `M-DZHY` | `джы` | `lexical_word` / `free` / `free` | `adverb` | `both` | ADY `джы` / KBD `иджы` | `KUMAKHOV_1989` s. 67; `ROGAVA_KERASHEVA_1966` s. 181; `GKLJA_1970` s. 195; `KCHYA_2VOL` s. 274 |
| 2 | `R-KHET` | `M-KHET` | `хэт` | `lexical_word` / `free` / `free` | `pronoun` | `both` | ADY `хэт` / KBD `хэт` | `ROGAVA_KERASHEVA_1966` s. 51; `GKLJA_1957` s. 86 |
| 3 | `R-ARY` | `M-ARY` | `ары` | `lexical_word` / `free` / `free` | `particle` | `adyghe` | ADY `ары` / KBD `аращ` | `GUNCHOKOVA_TERCHUKOVA_2010` s. 31; `ROGAVA_KERASHEVA_1966` s. 43 |
| 4 | `R-EZY` | `M-EZY` | `езы` | `lexical_word` / `free` / `free` | `pronoun` | `kabardian` | — | `GKLJA_1970` s. 113; `KCHYA_2VOL` s. 104 |
| 5 | `R-SER` | `M-SER` | `сэры` | `lexical_word` / `free` / `free` | `pronoun` | `both` | ADY `сэры` / KBD `сэры` | `KUMAKHOV_1971` s. 23, 48; `ROGAVA_KERASHEVA_1966` s. 49 |
| 6 | `R-ZYR` | `M-ZYR` | `зыри` | `lexical_word` / `free` / `free` | `pronoun` | `kabardian` | — | `KCHYA_2VOL` s. 192, 199 |
| 7 | `R-AUE` | `M-AUE` | `ауэ` | `lexical_word` / `free` / `free` | `conjunction` | `both` | ADY `ау` / KBD `ауэ` | `YAKOVLEV_1948` s. 120; `KUMAKHOV_1989` gl. 7, s. 4; `KCHYA_2VOL` s. 280 |
| 8 | `R-SI` | `M-SI` | `си-` | `inflectional` / `bound` / `prefix` | *(yok)* | `both` | ADY `си-` / KBD `си-` | `GKLJA_1970` s. 110; `KUMAKHOV_1971` s. 28 |
| 9 | `R-UI` | `M-UI` | `уи-` | `inflectional` / `bound` / `prefix` | *(yok)* | `both` | ADY `уи-` / KBD `уи-` | `GKLJA_1970` s. 110; `ROGAVA_KERASHEVA_1966` s. 205 |
| 10 | `R-ZI` | `M-ZI` | `зи-` | `inflectional` / `bound` / `prefix` | *(yok)* | `both` | ADY `зи-` / KBD `зи-` | `KUMAKHOV_1989` s. 40; `KCHYA_2VOL` s. 92; `KUMAKHOV_1971` s. 27 |
| 11 | `R-DI` | `M-DI` | `ди-` | `inflectional` / `bound` / `prefix` | *(yok)* | `kabardian` | KBD `ди-` / ADY `ти-` | `KCHYA_2VOL` s. 92; `URUSOV_1980` s. 145 |

### Sözleşme ve Çakışma Kontrolleri
- Her kayıtta `legacyIds: ["R-..."]` ve özgün `legacy` nesnesi kayıpsız korundu; `PROPOSED`/`HOLD` alanları (`legacyId`, `proposedId`, `holdReason`, `collisionTypes`, `expertApproval`) kaldırıldı.
- Mevcut `372` `CONFIRMED` kayıt içinde aynı kimlik veya aynı iyelik/zamir/bağlaç işleviyle çakışma **0** (`M-SI`/`M-UI`/`M-ZI`/`M-DI` ile `M-I` ve `M-ZY` ayrıdır).
- `roots.json` içindeki `R-KHET`, `R-SER`, `R-AUE`, `R-SHU` kök kayıtlarına **dokunulmadı** (`M-*` ve `R-*` ad uzayları ayrıdır).
- `morpheme_sources.json` içinde `KUMAKHOV_1989` (`R-DZHY → M-DZHY`, `R-ZI → M-ZI`, `+M-AUE gl. 7, s. 4`) güncellendi ve 8 akademik gramer eseri başlık sayfasından doğrulanarak eklendi (`pageEvidence` çift yönlü doğrulaması **%100 PASS**).
- `src/components/layout/Kaynaklar.tsx` dosyasında `proposedId?: string` arayüz tipi eklendi (arayüz düzeni ve davranışı değiştirilmedi).

---

## 4. Kanonik Dosya SHA-256 Bütünlük Tablosu

| Dosya | Öncesi SHA-256 | Sonrası SHA-256 | Durum |
|---|---|---|---|
| `public/data/linguistic/morphemes_v2.json` | `6199BC1CA2B35E3C2DFC6A82934DAA2EB2B55F2376E1381FEB60737A00DCD277` | `3B467165F722BDF72BAACB4852C188B4FACCD81229A03B87CAA1EDC184CEA953` | **GÜNCELLENDİ (092)** |
| `public/data/linguistic/morpheme_sources.json` | `E73887457808AB3CC01DD0FC7FD468726590BD7D94E8F2AB4BAD56DB89F831F1` | `9C9460112B5E196D18722B4D0F52C6309421905D698AA0E5078CB64694A155CF` | **GÜNCELLENDİ (092)** |
| `public/data/linguistic/lexemes.json` | `BFF8BFA5F79CA6D5684B914785698F4EB9EC15003AF4BFEFFD81C70F979A6E45` | `BFF8BFA5F79CA6D5684B914785698F4EB9EC15003AF4BFEFFD81C70F979A6E45` | DEĞİŞMEDİ |
| `public/data/linguistic/roots.json` | `4A19F755A617994B7AC7F6260C5F7A60AD93F2795B8E3329FF3474ECD1B41023` | `4A19F755A617994B7AC7F6260C5F7A60AD93F2795B8E3329FF3474ECD1B41023` | DEĞİŞMEDİ |
| `public/data/linguistic/word_families.json` | `E168D057547B88F7895908C150A0ED811585C96691BB805622318E5E8622ABFC` | `E168D057547B88F7895908C150A0ED811585C96691BB805622318E5E8622ABFC` | DEĞİŞMEDİ |
| `public/data/linguistic/families.json` | `F050922AB1FBFBFA819193B950E370D37C6456CCD3CEB81A7B476A609B8DBC90` | `F050922AB1FBFBFA819193B950E370D37C6456CCD3CEB81A7B476A609B8DBC90` | DEĞİŞMEDİ |
| `public/data/linguistic/concepts.json` | `F70E08BAD7E69E43EF1B26E79016E8FDECDE61DA1E65E15F4B3A667679ADB03C` | `F70E08BAD7E69E43EF1B26E79016E8FDECDE61DA1E65E15F4B3A667679ADB03C` | DEĞİŞMEDİ |
| `public/data/linguistic/morphemes.json` | `A5F976FDAD550AAC1B31102B2582451C554CEC08FA36696A344F7A094BEB9B3C` | `A5F976FDAD550AAC1B31102B2582451C554CEC08FA36696A344F7A094BEB9B3C` | DEĞİŞMEDİ (V1 dondurulmuş) |

---

## 5. Doğrulama Kapıları

| Kapı | Sonuç |
|---|---|
| Hedefli M3 Testleri (`MorphemeV2.decision092`, `MorphemeReferenceContract030`, `MorphemeV2.adyEvidence031`, `MorphemeV2.curation027`, `MorphemeV2.idContract`, `M3ConsumerSafety050`, `M3DerivationIntegrity051`, `KaynaklarMorphemeSources`) | **8/8 dosya · 47/47 PASS** |
| `npx tsc --noEmit` | **0 hata** |
| `npm run validate:data` | **57/57 PASS** |
| `npm run test:cert -- --maxWorkers=2` | **23/23 dosya · 103/103 PASS** |
| Tek koşu tam Vitest (`npx vitest run --maxWorkers=2`) | **297/297 dosya · 1.691/1.691 PASS** (`243.67s`, `0` hata) |
| `npm run build` | **65/65 sayfa PASS** (`Compiled in 70s`, `TS 15.4s`, `Static 7.9s`) |
| `npm run report:governance` | Güncellendi (`data-health.json`: `v2Confirmed: 383`, `v2Proposed: 3`, `v2Hold: 1`, `NO-GO`) |

---

## 6. Test Güncellemeleri

- `src/tests/domain/linguistic/MorphemeReferenceContract030.test.ts`: Test 4 artık kalan tüm `HOLD` + `PROPOSED` kayıtları (`R-GE`, `R-SYD`, `M-SYD`, `R-ARA`, `M-ARA`, `R-SHU`, `M-SHU`) üzerinde otomatik bağlama engellemesini doğrular.
- `src/tests/domain/linguistic/MorphemeV2.adyEvidence031.test.ts`: `PROPOSED` sayısı `14 → 3` olarak güncellendi; V1 `373`, `R-GE` `HOLD` ve `NO-GO` çalışma zamanı izolasyonu korundu.
- `src/tests/domain/linguistic/MorphemeV2.decision092.test.ts`: **Yeni regresyon testi** (`5` test: `387/383/3/1` sayaçları, 11 onaylı kaydın sözleşme + kaynak çift yönlü doğrulaması, 4 bekletilen kaydın değişmemiş olması, V1 dondurulması, `roots.json` çakışan kimliklerin korunması ve `MorphologyAnalyzer`/`VerbPrefixDecompiler`/`VerbSuffixDecompiler` `NO-GO` izolasyonu).

---

## 7. Korunan Paralel Çalışma Öğeleri ve Bekleyen Kararlar

- **Değiştirilmeyen çalışma ağacı öğeleri:** `src/components/Footer.tsx`, `docs/MSD7_Review5_Karar_Eki.docx`, `output/`, `scripts/ocr_all_circassian_pdfs.py`, `scripts/build_circassian_corpus_index.py`, `scripts/search_circassian_corpus.py`.
- **Bekletilen 4 kayıt:** `R-SYD` / `M-SYD`, `R-ARA` / `M-ARA`, `R-SHU` / `M-SHU`, `R-GE` / `M-GA` karar seçenekleri için bkz. [AG_DICT_M3_PENDING_DECISIONS_092.md](AG_DICT_M3_PENDING_DECISIONS_092.md).
- **Yedek konumu (commit dışı):** `storage/backups/ag_dict_m3_decision_092/`.
- **M3 Canlı Entegrasyon:** **`NO-GO`** devam etmektedir.
