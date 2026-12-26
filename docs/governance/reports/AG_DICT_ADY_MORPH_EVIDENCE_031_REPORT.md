# AG-DICT-ADY-MORPH-EVIDENCE-031 — Nihai Kapanış Raporu
## ADY Morfolojik Kanıtların Doğrulanması ve Kontrollü Kürasyonu

**Durum:** **`CLOSED`** (2026-12-26)
**Dal / Başlangıç HEAD:** `main` · `c004d1c6a0d87abf2f91c706cb1b1801700c5acc`
**Sertifikalı Etiket:** `v1.0.0-data-certified` → `26757bbe3caf11bd5774400e226c9e9852c3a6ce` *(değiştirilmedi)*
**M3 Canlı Entegrasyonu:** **`NO-GO`** *(korundu)*
**V1 Envanter Değişikliği (`morphemes.json`):** **`0`** *(373 kayıt dondurulmuş)*
**İlişkili Commit'ler:**
- **Batch 1 (3 yeni ADY morfemi):** `d9a7f0d673a7d403b3045cd2c93686d759c122af`
- **Batch 2 (6 mevcut kayıtta çok-kaynaklı ADY kapsam/eşdeğer zenginleştirmesi + 5 regresyon testi):** `1db4fec652eb33c58d64832075814979fd50306c`
- **İlk rapor teslimatı:** `92912402a3ecf3828429ca2d23c0a3163abc9a2f`
- **3 akademik PDF değerlendirmesi:** `fc4808eea3e49c05b6e8eb970ee9bdb313a40d93` ([AG_DICT_ADY_MORPH_031_ACADEMIC_SOURCES.md](file:///d:/projeler/Cerkesce/docs/governance/reports/AG_DICT_ADY_MORPH_031_ACADEMIC_SOURCES.md))

---

## 1. Yöntem ve Bağımsız Editoryal Aile Kuralı

Task 030'dan (`c004d1c6`) devralınan iki ayrı havuz kanonik sözlük verilerine ve V1 `morphemes.json` dosyasına dokunulmadan incelenmiş, ayrıca üç yerel akademik PDF ([AG_DICT_ADY_MORPH_031_ACADEMIC_SOURCES.md](file:///d:/projeler/Cerkesce/docs/governance/reports/AG_DICT_ADY_MORPH_031_ACADEMIC_SOURCES.md)) ile bibliyografik, KBD-karşılaştırmalı ve bağlamsal olarak çapraz doğrulanmıştır:

1. **453 morfolojik kanıt adayı** (`ady_morphology_evidence_candidates.csv`): `414 DICT_DERIVATIONAL_ANNOTATION`, `29 ROOT_ANCHORED_ADY_PREFIX`, `10 ROOT_ANCHORED_ADY_SUFFIX`.
2. **104 açık ek madde başı** (Task 030 `run_m3_consumer_and_ady_audit_030.py:290` filtresi birebir yeniden üretildi): `D08_HUVAJ_AT: 47`, `D00_AIG: 20`, `D33_1960: 20`, `D30_THREEVOL: 17`.

**Bağımsız editoryal aileler (çift sayım yok):**
- `AIG_FAM`: `0.Ady-Ady_AIG.json` (`D00_AIG`) + `33.Ady-Rus-1960.json` (`D33_1960`) → **1 aile** *(Circassian Lexicography.pdf p. 6 ile doğrulandı)*
- `THREEVOL_FAM`: `30.Ady-Rus_ThreeVolumes.json` (`D30_THREEVOL`) → **1 aile**
- `HUVAJ_FAM`: `8.Ady-Tur_Huvaj.json` (`D08_HUVAJ_AT`) + `28.Tur-Ady_Huvaj.json` (`D28_HUVAJ_TA`) → **1 aile**
- `KUMAKHOV_1989`: `morpheme_sources.json` (`verified_page`, s. 73) → **1 aile**

> `kabardino_cherkesskiy_yazyk.pdf` (2013, 944 s.) yalnızca Doğu (KBD) karşılaştırma kaynağı olarak kullanılmıştır; **hiçbir KBD morfemi otomatik ADY'ye aktarılmamıştır**. `Circassian Proverbs and Sayings.pdf` (2009, 199 s.) içindeki **55 `[In Adigean: ...]`** paralel atasözü bağlamsal kullanım kanıtı olarak değerlendirilmiştir.

---

## 2. Sınıflandırma Sonuçları ve 453 ↔ 104 Örtüşme Tekilleştirmesi

### 2.1. 453 Aday Havuzu (`ady_morph_candidates_classified.csv`, Δ = 0)

| Sınıf | Adet | Pay | İçerik |
|---|---:|---:|---|
| `CONFIRMED` | **0** | 0,0% | 453 aday içinde M3 V2'de bulunmayan *yeni* çok-kaynaklı morfem yok |
| `DUPLICATE` | **31** | 6,8% | 29 kök-çapalı ADY eki + 2 sözlük önek maddesi (`го`, `зэрэ`) → **10 benzersiz M3 ID** |
| `PROPOSED` | **1** | 0,2% | `L-TE` (`тэ-` 1. çoğul fiil öneki; yalnız `AIG_FAM`) |
| `REVIEW` | **8** | 1,8% | `L-TY` (`M-TY` homonimi), `L-AUTO-00045` (`хэӀэ` opak), 3 kök sınırı (`L-GHESENYGH`, `L-GHEGHUGH`, `L-XETAK-O`), 3 ADY geçmiş/ortaç `-гъэ` (`L-K-ODYGHE`, `L-AUTO-00037`, `L-GISHEV-440`) |
| `HOLD` | **0** | 0,0% | — |
| `NOT_MORPHEME` | **413** | 91,2% | 409 geniş regex eşleşmeli bağımsız sözcük + `L-VERIFIED-01529` marangozluk `гуадзэ` + 3 yanlış bölünme (`L-XETRE` `хэтрэ`, `L-TSYHE` `цыхьэ`, `L-VERIFIED-02370` `зыжэ`) |
| **Toplam** | **453** | **100,0%** | **Δ = 0** |

### 2.2. 104 Açık Ek Madde Başı Havuzu (`ady_explicit_104_affix_headwords.csv`, Δ = 0)

| Sınıf | Ham Satır | 453 ile Örtüşmeyen / Ayrı Homonim | İçerik |
|---|---:|---:|---|
| `CONFIRMED` | **8** | **8** | **3 benzersiz yeni ADY morfemi:** `M-SHWO-2PL-ADY` (`шъо-`/`шъу-`, 4 satır), `M-MA-3SG-ADY` (`ма-`, 1 satır), `M-FE-BEN-ADY` (`фэ-`/`ф-`, 3 satır) |
| `DUPLICATE` | **25** | **22** | 18 satır 6 çok-kaynaklı V2 zenginleştirmesini (`M-DE2`, `M-GUE`, `M-I`, `M-MY-NEG`, `M-SHXUE`, `M-ZHYEY`), 7 satır mevcut/tek-ailelik eşleşmeleri temsil eder → **15 benzersiz M3 ID** |
| `PROPOSED` | **20** | **18** | Tek ailelik gerçek ekler: `-щтгъэ`, `щтыгъэ`, `б-`, `тэ-`, `ы3-`, `ы4-`, `-къым/-эп`, `-гъагъот`, `-ныӀэп`, `-ти`, `-кӀэри`, `-жъгъэй` |
| `REVIEW` | **6** | **5** | Homonim çakışmaları: `ты`, `ды-`, `шӀо`, `-мэ` (şart vs `M-ME`), `-фэ/-шъо` (2 satır) |
| `HOLD` | **0** | **0** | — |
| `NOT_MORPHEME` | **45** | **43** | OCR tireli sözcükler, üstdilbilgisel terimler (`префикс`, `суффикс`, `приставк`), Huvaj bileşik isim kökleri |
| **Toplam** | **104** | **96** | **Δ = 0** |

### 2.3. 104 ↔ 453 Örtüşme Matrisi (Çift Sayım Önleme)

`ady_explicit_104_affix_headwords.csv` dosyası `overlaps_453_candidate_id` ve `overlap_type` sütunlarıyla güncellenmiştir (`finalize_031_consistency.py`):

| Örtüşme Türü | 104 Satırı | Ayrıntı |
|---|---:|---|
| `NONE` | **92** | Yalnızca 104 açık ek havuzunda bulunan satırlar |
| `SAME_MORPHEME` | **6** | `D00_AIG:го-`, `D30_THREEVOL:го-` ↔ `L-ADY-M80-0283` (`M-GUE`); `D00_AIG:зэрэ` ↔ `L-ZERE` (`M-ZERE`); `D00_AIG:ты` ↔ `L-TY` (`M-TY`); `D00_AIG:тэ`, `D33_1960:тэ-` ↔ `L-TE` (`PROPOSED`) |
| `HOMONYM_OR_PARTICLE` | **4** | `D00_AIG:шъо-`, `D30_THREEVOL:шъо`, `D33_1960:шъо-` (`M-SHWO-2PL-ADY` önek) ↔ `L-ADY-M75-009` ("kürk/post", `NOT_MORPHEME`); `D08_HUVAJ_AT:-ныӀэп` (`PROPOSED`) ↔ `L-NY-EP` ("ancak", `NOT_MORPHEME`) — **aynı morfem değildir** |
| `BOTH_NOT_MORPHEME` | **2** | `D33_1960:шъоӀудж` ↔ `L-ADY-COV-267`; `D33_1960:щтапх` ↔ `L-GISHEV-102` |
| **Toplam** | **104** | **Gerçek aynı-morfem örtüşmesi yalnız 6 satır; tekilleştirilmiş toplam M3 eşleşmesi = 21 benzersiz ID** |

---

## 3. Uygulanan M3 V2 Değişiklikleri (`public/data/linguistic/morphemes_v2.json`)

> Yedekler: `storage/backups/ag_dict_ady_morph_evidence_031/morphemes_v2.pre031.json.gz` ve `morphemes_v2.pre031_batch2.json.gz` · Manifest: `ady_morph_v2_change_manifest.csv` (12 satır, **9 kanonik V2 kaydı**).

### Batch 1 — 3 Yeni Çok-Kaynaklı ADY Morfemi (`d9a7f0d6`)

| Morfem ID | Biçim | Allomorf | İşlev | Kapsam | Bağımsız Aileler |
|---|---|---|---|---|---|
| `M-SHWO-2PL-ADY` | `шъо-` | `шъу-` | 2. çoğul şahıs fiil öneki | `adyghe` | `AIG_FAM` + `THREEVOL_FAM` |
| `M-MA-3SG-ADY` | `ма-` | — | 3. tekil dinamik şimdiki zaman öneki | `adyghe` | `AIG_FAM` + `THREEVOL_FAM` |
| `M-FE-BEN-ADY` | `фэ-` | `ф-` | Yarar/versiyon (benefactive) fiil öneki | `adyghe` | `AIG_FAM` + `THREEVOL_FAM` |

### Batch 2 — 6 Mevcut `CONFIRMED` Kayıtta ADY Kapsam / Eşdeğer Zenginleştirmesi (`1db4fec6`)

| Morfem ID | Biçim | Değişiklik | Bağımsız Aileler |
|---|---|---|---|
| `M-DE2` | `дэ` | `dialectScope: kabardian → both`, `attachment: unspecified → prefix`, `dialectEquivalents: {adyghe: "дэ-", kabardian: "дэ-"}` | `AIG_FAM` + `THREEVOL_FAM` |
| `M-GUE` | `гуэ-` | `dialectScope: unspecified → both` *(mevcut `adyghe: "го-"` korundu)* | `AIG_FAM` + `THREEVOL_FAM` |
| `M-I` | `и-` | `dialectScope: unspecified → both`, `dialectEquivalents: {adyghe: "и-", kabardian: "и-"}` | `AIG_FAM` + `THREEVOL_FAM` |
| `M-MY-NEG` | `мы-` | `dialectEquivalents: {adyghe: "мы-", kabardian: "мы-"}` *(`both` korundu)* | `AIG_FAM` + `THREEVOL_FAM` + `HUVAJ_FAM` |
| `M-SHXUE` | `-шхуэ` | `dialectEquivalents: {adyghe: "-шхо", kabardian: "-шхуэ"}` *(`both` ve `KUMAKHOV_1989` s. 73 korundu)* | `KUMAKHOV_1989` + `HUVAJ_FAM` |
| `M-ZHYEY` | `-жьей` | `dialectScope: unspecified → both` *(`adyghe: "-жъый"` ve `KUMAKHOV_1989` s. 73 korundu)* | `KUMAKHOV_1989` + `HUVAJ_FAM` + `AIG_FAM` |

---

## 4. Bölüm 8'deki 10 Zorunlu Sorunun Doğrulanmış Yanıtları

1. **453 adaydan kaçı gerçek morfem?**
   **40 / 453 (%8,8)** (`31 DUPLICATE` + `1 PROPOSED` + `8 REVIEW`; kaynak: `ady_morph_candidates_classified.csv`).
2. **Kaçı mevcut M3 envanterinde bulunuyor?**
   - Satır düzeyinde: 453'te **31**, 104'te **25** (toplam **56 satır**, `ady_morph_duplicate_matches.csv`; 3 `SAME_MORPHEME` örtüşmesi düşülünce **53**).
   - Benzersiz M3 ID düzeyinde: 453'te **10**, 104'te **15**, birleşimde (`453 ∪ 104`) **21 benzersiz mevcut M3 ID**.
3. **Kaçı yeni ve doğrulanmış ADY morfemi?**
   **3 benzersiz yeni ADY morfemi** (`8` açık madde başı satırı, `AIG_FAM + THREEVOL_FAM`): `M-SHWO-2PL-ADY`, `M-MA-3SG-ADY`, `M-FE-BEN-ADY`.
4. **Kaçı `PROPOSED`, `REVIEW` veya `HOLD`?**
   - Ham satır toplamı (`ady_morph_review_hold.csv`): **35 satır** = **`21 PROPOSED`** (`1` 453 + `20` 104), **`14 REVIEW`** (`8` 453 + `6` 104), **`0 HOLD`**.
   - 453 ↔ 104 `SAME_MORPHEME` (3 satır) düşülünce: **`19 PROPOSED` + `13 REVIEW` = `32` satır**.
   - `(class, form, m3_id)` düzeyinde tekilleştirilmiş: **25 benzersiz açık karar anahtarı**. *(Mevcut V2 `HOLD` kaydı `R-GE` değişmeden korundu.)*
5. **Kaçı yanlış pozitif?**
   - 453 havuzunda: **413 / 453 (%91,2)** `NOT_MORPHEME` (409 geniş regex eşleşmeli bağımsız sözcük, `L-VERIFIED-01529` marangozluk `гуадзэ` ve 3 yanlış bölünme: `L-XETRE`, `L-TSYHE`, `L-VERIFIED-02370`).
   - 104 havuzunda: **45 / 104 (%43,3)** `NOT_MORPHEME` (2'si 453 ile örtüşüyor: `шъоӀудж`, `щтапх`).
6. **104 açık ek madde başının sonucu nedir?**
   `8 CONFIRMED` (3 yeni ADY morfemi), `25 DUPLICATE` (18'i 6 çok-kaynaklı V2 zenginleştirmesi), `20 PROPOSED`, `6 REVIEW`, `0 HOLD`, `45 NOT_MORPHEME` (**104/104**, Δ = 0; `6` `SAME_MORPHEME`, `4` `HOMONYM_OR_PARTICLE`, `2` `BOTH_NOT_MORPHEME`, `92` `NONE`).
7. **M3 V2 envanteri başlangıçtaki 384 kayıttan kaça ulaştı?**
   **`384 → 387` (+3)** (`372 CONFIRMED`, `14 PROPOSED`, `1 HOLD`). V1 `morphemes.json` **`373`** olarak dondurulmuş ve **0 değişiklik** ile korunmuştur (`SHA-256: a5f976fdad550aac1b31102b2582451c554cec08fa36696a344f7a094beb9b3c`).
8. **Kaç kanonik kayıt değiştirildi?**
   **9 kanonik M3 V2 kaydı** (**3 `ADD`** Batch 1 `d9a7f0d6` + **6 `ENRICH`** Batch 2 `1db4fec6`, `ady_morph_v2_change_manifest.csv`'de 12 alan satırı). Diğer tüm kanonik dosyalar (`morphemes.json`, `lexemes.json`, `roots.json`, `word_families.json`, `families.json`, `concepts.json`) **0 değişiklik**.
9. **ADY morfolojik kapsamı ne kadar iyileşti?**
   - `CONFIRMED` (`adyghe` + `both`): **`102 → 109` (+%6,9)** (`adyghe: 7 → 10`, `both: 95 → 99`, `kabardian: 191 → 190`, `unspecified: 76 → 73`).
   - Açık `dialectEquivalents.adyghe`: **`51 → 58` (+%13,7)**.
   - Salt-okunur üst-sınır teşhisi (*kanonik bağlantı değil*): `2.513` köklü ADY lexeme içinde `>=2` harfli ADY-uyumlu ek adayı örtüşmesi **`602 → 731` (+129; %24,0 → %29,1)**; yeni öneklerle başlayan toplam ADY lexeme sayısı **519**. Task 029 `HIGH` kanonik bağlantı sayısı (`22`) kapsam dışı bırakıldığı için değişmedi.
10. **Hangi sorunlar çözümsüz kaldı?**
    `25` benzersiz `PROPOSED`/`REVIEW` ADY ek anahtarı (ör. `-щтгъэ`, `щтыгъэ`, `-эп`, `б-`, `тэ-`, `ты-`, `ды-`, `шӀо-` malefaktif, `ы3-`/`ы4-`, `-мэ` şart, ADY geçmiş/ortaç `-гъэ`), kapsam dışı `6.779` köksüz ADY lexeme (`ADR-ROOTS-007`), `1.357` eksik kök `dialectVariants.adyghe`, `en.wiktionary` ADY çekim dökümü eksikliği, `9.451 HIGH` aday bağlama bekleyişi, mevcut V2 `14 PROPOSED + 1 HOLD (R-GE)`, V1/V2 emeklilik kararı ve **M3 canlı entegrasyonu (`NO-GO`)**.

---

## 5. Teslimat Dizini

| # | Dosya | Konum | Satır / Durum |
|---:|---|---|---|
| 1 | `AG_DICT_ADY_MORPH_EVIDENCE_031_REPORT.md` | `docs/governance/reports/` | Final **`CLOSED`** |
| 2 | `ady_morph_031_test_results.md` | `docs/governance/reports/` | 6/6 Kapı **PASS** |
| 3 | `AG_DICT_ADY_MORPH_031_ACADEMIC_SOURCES.md` | `docs/governance/reports/` | `fc4808ee` |
| 4 | `ady_morph_candidates_classified.csv` | `storage/ag_dict_ady_morph_evidence_031/` | 453 satır |
| 5 | `ady_explicit_104_affix_headwords.csv` | `storage/ag_dict_ady_morph_evidence_031/` | 104 satır (örtüşme sütunlu) |
| 6 | `ady_morph_confirmed_candidates.csv` | `storage/ag_dict_ady_morph_evidence_031/` | 26 satır |
| 7 | `ady_morph_duplicate_matches.csv` | `storage/ag_dict_ady_morph_evidence_031/` | 56 satır |
| 8 | `ady_morph_review_hold.csv` | `storage/ag_dict_ady_morph_evidence_031/` | 35 satır |
| 9 | `ady_morph_v2_change_manifest.csv` | `storage/ag_dict_ady_morph_evidence_031/` | 12 satır (9 V2 kaydı) |
| 10 | `academic_pdf_evidence_031.json` | `storage/ag_dict_ady_morph_evidence_031/` | 210.279 bayt |
