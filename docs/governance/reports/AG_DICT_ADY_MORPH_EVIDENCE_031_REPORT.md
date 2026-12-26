# AG-DICT-ADY-MORPH-EVIDENCE-031 — Final Raporu
## ADY Morfolojik Kanıtların Doğrulanması ve Kontrollü Kürasyonu

**Tarih:** 2026-12-26
**Dal / Başlangıç HEAD:** `main` · `c004d1c6a0d87abf2f91c706cb1b1801700c5acc`
**Sertifikalı Etiket:** `v1.0.0-data-certified` → `26757bbe3caf11bd5774400e226c9e9852c3a6ce` *(değiştirilmedi)*
**M3 Canlı Entegrasyonu:** **`NO-GO`** *(korundu)*
**V1 Envanter Değişikliği (`morphemes.json`):** **`0`** *(373 kayıt dondurulmuş)*
**Teslimat Commit'leri:**
- **Batch 1 (3 yeni ADY morfemi):** `d9a7f0d673a7d403b3045cd2c93686d759c122af`
- **Batch 2 (6 mevcut kayıtta çok-kaynaklı ADY kapsam/eşdeğer zenginleştirmesi + 5 regresyon testi):** `1db4fec652eb33c58d64832075814979fd50306c`

---

## 1. Yöntem ve Bağımsız Editoryal Aile Kuralı

Task 030'dan (`c004d1c6`) devralınan iki ayrı havuz, kanonik sözlük verilerine ve V1 `morphemes.json` dosyasına dokunulmadan uçtan uca incelendi:

1. **453 morfolojik kanıt adayı** (`storage/ag_dict_m3_consumer_contract_030/ady_morphology_evidence_candidates.csv`):
   - `414` `DICT_DERIVATIONAL_ANNOTATION`
   - `29` `ROOT_ANCHORED_ADY_PREFIX`
   - `10` `ROOT_ANCHORED_ADY_SUFFIX`
2. **104 açık ek madde başı** (Task 030 `run_m3_consumer_and_ady_audit_030.py:290` filtresi birebir yeniden üretildi):
   - `D08_HUVAJ_AT`: `47` · `D00_AIG`: `20` · `D33_1960`: `20` · `D30_THREEVOL`: `17` → **104**

**Çift sayımı önleyen bağımsız editoryal aileler:**
- `AIG_FAM`: `0.Ady-Ady_AIG.json` (`D00_AIG`) + `33.Ady-Rus-1960.json` (`D33_1960`) → **1 aile**
- `THREEVOL_FAM`: `30.Ady-Rus_ThreeVolumes.json` (`D30_THREEVOL`) → **1 aile**
- `HUVAJ_FAM`: `8.Ady-Tur_Huvaj.json` (`D08_HUVAJ_AT`) + `28.Tur-Ady_Huvaj.json` (`D28_HUVAJ_TA`) → **1 aile**
- `KUMAKHOV_1989`: `public/data/linguistic/morpheme_sources.json` (`verified_page`, s. 73) → **1 aile**

> **Kural:** KBD morfemi otomatik ADY morfemi sayılmaz; `CONFIRMED` kararı için aynı dilbilgisel işlevi destekleyen **en az 2 bağımsız editoryal aile** zorunlu tutuldu. Homonim çakışmaları (`M-FE` sonek vs `фэ-` önek; `M-ME` `мэ-` olumsuzluk vs `-мэ` şart kipi ve `ма-` 3sg; `M-TY` `"ver-"` vs `ты-` 1pl; `M-DY` `1PL` vs `ды-` birliktelik; `M-SH1O` `"iyi"` vs `шӀо-` malefaktif) tek tek ayrıştırıldı.

---

## 2. Sınıflandırma Sonuçları (Kayıp Yok: Δ = 0)

### 2.1. 453 Aday Havuzu (`ady_morph_candidates_classified.csv`)

| Sınıf | Adet | Pay | Öne Çıkan Bulgular |
|---|---:|---:|---|
| `CONFIRMED` | **0** | 0,0% | 453 aday içinde M3 V2'de bulunmayan *yeni* çok-kaynaklı morfem yok |
| `DUPLICATE` | **31** | 6,8% | 29 kök-çapalı ADY eki (`гъэ-`, `дэ-`, `хэ-`, `къэ-`, `те-`, `-кӀэ`, `-пӀэ`, `-жъый`) + 2 sözlük önek maddesi (`го`, `зэрэ`) |
| `PROPOSED` | **1** | 0,2% | `L-TE` (`тэ-` 1. çoğul fiil öneki; yalnız `AIG_FAM`) |
| `REVIEW` | **8** | 1,8% | `L-TY` (`M-TY` homonimi), `L-AUTO-00045` (`хэӀэ` opak), 3 kök sınırı (`L-GHESENYGH`, `L-GHEGHUGH`, `L-XETAK-O`), 3 ADY geçmiş zaman/ortaç `-гъэ` (`L-K-ODYGHE`, `L-AUTO-00037`, `L-GISHEV-440`) |
| `HOLD` | **0** | 0,0% | — |
| `NOT_MORPHEME` | **413** | 91,2% | 409 geniş regex eşleşmeli bağımsız sözcük + `L-VERIFIED-01529` marangozluk `гуадзэ` + 3 yanlış bölünme (`L-XETRE` `хэтрэ`, `L-TSYHE` `цыхьэ`, `L-VERIFIED-02370` `зыжэ`) |
| **Toplam** | **453** | **100,0%** | **Δ = 0** |

### 2.2. 104 Açık Ek Madde Başı Havuzu (`ady_explicit_104_affix_headwords.csv`)

| Sınıf | Adet | Pay | Öne Çıkan Bulgular |
|---|---:|---:|---|
| `CONFIRMED` | **8** | 7,7% | **3 yeni benzersiz ADY morfemi:** `M-SHWO-2PL-ADY` (`шъо-` + `шъу-`, 4 satır), `M-MA-3SG-ADY` (`ма-`, 1 satır), `M-FE-BEN-ADY` (`фэ-` + `ф-`, 3 satır) |
| `DUPLICATE` | **25** | 24,0% | 18 satır 6 çok-kaynaklı V2 zenginleştirmesini (`M-DE2`, `M-GUE`, `M-I`, `M-MY-NEG`, `M-SHXUE`, `M-ZHYEY`), 7 satır mevcut/tek-ailelik eşleşmeleri temsil eder |
| `PROPOSED` | **20** | 19,2% | Tek ailelik gerçek ekler: `-щтгъэ`, `щтыгъэ`, `б-`, `тэ-`, `ы3-`, `ы4-`, `-къым/-эп`, `-гъагъот`, `-ныӀэп`, `-ти`, `-кӀэри`, `-жъгъэй` |
| `REVIEW` | **6** | 5,8% | Homonim çakışmaları: `ты`, `ды-`, `шӀо`, `-мэ` (şart vs `M-ME` olumsuzluk), `-фэ/-шъо` (2 satır) |
| `HOLD` | **0** | 0,0% | — |
| `NOT_MORPHEME` | **45** | 43,3% | OCR satır sonu tireli sözcükler (`чэтэщ-`, `машинэ-тракторнэстан-`), üstdilbilgisel terimler (`префикс`, `суффикс`, `приставк`), Huvaj bileşik isim kökleri (`-пэс`, `-щэф`, `-тебзэ`, `-гъо`) |
| **Toplam** | **104** | **100,0%** | **Δ = 0** |

---

## 3. Uygulanan M3 V2 Değişiklikleri (`public/data/linguistic/morphemes_v2.json`)

> Yedekler: `storage/backups/ag_dict_ady_morph_evidence_031/morphemes_v2.pre031.json.gz` ve `morphemes_v2.pre031_batch2.json.gz` · Tam önce/sonra manifest: `storage/ag_dict_ady_morph_evidence_031/ady_morph_v2_change_manifest.csv` (12 satır).

### Batch 1 — 3 Yeni Çok-Kaynaklı ADY Morfemi (`d9a7f0d6`)

| Morfem ID | Biçim | Allomorf | İşlev | Kapsam | Bağımsız Aileler & Kaynaklar |
|---|---|---|---|---|---|
| `M-SHWO-2PL-ADY` | `шъо-` | `шъу-` | 2. çoğul şahıs fiil öneki | `adyghe` | `AIG_FAM` (`0.Ady-Ady_AIG.json#шъо-`, `#шъу`; `33.Ady-Rus-1960.json#шъо-`) + `THREEVOL_FAM` (`30.Ady-Rus_ThreeVolumes.json#шъо`, `ШЪО1`) |
| `M-MA-3SG-ADY` | `ма-` | — | 3. tekil dinamik şimdiki zaman öneki | `adyghe` | `AIG_FAM` (`0.Ady-Ady_AIG.json#ма-`) + `THREEVOL_FAM` (`30.Ady-Rus_ThreeVolumes.json#ма`, `МА2`) |
| `M-FE-BEN-ADY` | `фэ-` | `ф-` | Yarar/versiyon (benefactive) fiil öneki | `adyghe` | `AIG_FAM` (`0.Ady-Ady_AIG.json#ф`; `33.Ady-Rus-1960.json#ф-`) + `THREEVOL_FAM` (`30.Ady-Rus_ThreeVolumes.json#фэ`, `ФЭ1`) |

### Batch 2 — 6 Mevcut `CONFIRMED` Kayıtta ADY Kapsam / Eşdeğer Zenginleştirmesi (`1db4fec6`)

| Morfem ID | Biçim | Önce → Sonra | Bağımsız Aileler |
|---|---|---|---|
| `M-DE2` | `дэ` | `dialectScope: kabardian → both`, `attachment: unspecified → prefix`, `dialectEquivalents: {adyghe: "дэ-", kabardian: "дэ-"}` | `AIG_FAM` + `THREEVOL_FAM` |
| `M-GUE` | `гуэ-` | `dialectScope: unspecified → both` *(mevcut `adyghe: "го-"` korundu)* | `AIG_FAM` + `THREEVOL_FAM` |
| `M-I` | `и-` | `dialectScope: unspecified → both`, `dialectEquivalents: {adyghe: "и-", kabardian: "и-"}` | `AIG_FAM` + `THREEVOL_FAM` |
| `M-MY-NEG` | `мы-` | `dialectEquivalents: {adyghe: "мы-", kabardian: "мы-"}` *(`both` korundu)* | `AIG_FAM` + `THREEVOL_FAM` + `HUVAJ_FAM` |
| `M-SHXUE` | `-шхуэ` | `dialectEquivalents: {adyghe: "-шхо", kabardian: "-шхуэ"}` *(`both` ve `KUMAKHOV_1989` s. 73 korundu)* | `KUMAKHOV_1989` + `HUVAJ_FAM` |
| `M-ZHYEY` | `-жьей` | `dialectScope: unspecified → both` *(`adyghe: "-жъый"` ve `KUMAKHOV_1989` s. 73 korundu)* | `KUMAKHOV_1989` + `HUVAJ_FAM` + `AIG_FAM` (`ADY-AIG-0010`) |

---

## 4. M3 V2 Önce / Sonra Özeti

| Metrik | Başlangıç (`c004d1c6`) | Sonuç (`1db4fec6`) | Fark |
|---|---:|---:|---:|
| M3 V2 Toplam | 384 | **387** | **+3** |
| `CONFIRMED` | 369 | **372** | **+3** |
| `PROPOSED` / `HOLD` | 14 / 1 | **14 / 1** | 0 |
| `dialectScope: adyghe` | 7 | **10** | **+3** |
| `dialectScope: both` | 95 | **99** | **+4** |
| `dialectScope: kabardian` | 191 | **190** | −1 |
| `dialectScope: unspecified` | 76 | **73** | −3 |
| `CONFIRMED` (`adyghe` + `both`) | 102 | **109** | **+7 (+6,9%)** |
| `dialectEquivalents.adyghe` dolu | 51 | **58** | **+7 (+13,7%)** |
| M3 V1 (`morphemes.json`) | 373 | **373** | **0 (dondurulmuş)** |
| Kırık `derivation.morphemeIds` | 0 | **0** | 0 |
| Mükerrer V2 `CONFIRMED` ID | 0 | **0** | 0 |

---

## 5. Bölüm 11'deki 7 Zorunlu Sorunun Doğrudan Yanıtları

1. **453 adaydan kaçı gerçekten morfem?**
   **40 / 453 (%8,8)** gerçek morfem kanıtıdır (`31 DUPLICATE` + `1 PROPOSED` + `8 REVIEW`). Kalan **413 / 453 (%91,2)** `NOT_MORPHEME` (409 geniş regex eşleşmeli bağımsız sözcük, 1 marangozluk `гуадзэ`, 3 yanlış bölünme). *(Ayrıca 104 açık ek madde başından **59 / 104 (%56,7)** gerçek ektir: `8 CONFIRMED` + `25 DUPLICATE` + `20 PROPOSED` + `6 REVIEW`; `45 NOT_MORPHEME`.)*
2. **Kaçı mevcut M3'te zaten bulunuyor?**
   453 adayda **31** (`DUPLICATE`), 104 açık ek madde başında **25** (`DUPLICATE`) olmak üzere toplam **56 satır** mevcut M3 V2 kayıtlarıyla eşleşti.
3. **Kaçı yeni ve doğrulanmış ADY morfemi?**
   **3 benzersiz yeni ADY morfemi** (`8` açık ek madde başı satırı): `M-SHWO-2PL-ADY` (`шъо-` / `шъу-`), `M-MA-3SG-ADY` (`ма-`), `M-FE-BEN-ADY` (`фэ-` / `ф-`). Ayrıca **6 mevcut `CONFIRMED` kayıt** (`18` satır) çok-kaynaklı ADY kapsam/eşdeğer verisiyle zenginleştirildi.
4. **Kaçı REVIEW/HOLD?**
   İki havuz toplamında **35 satır** açık karar kuyruğundadır (`ady_morph_review_hold.csv`): **`21 PROPOSED`** (`1` 453'ten + `20` 104'ten) ve **`14 REVIEW`** (`8` 453'ten + `6` 104'ten); **`0 HOLD`** *(mevcut `R-GE` `HOLD` olarak korundu)*.
5. **M3 V2 envanteri kaç kayda ulaştı?**
   **384 → 387** (`372 CONFIRMED`, `14 PROPOSED`, `1 HOLD`). V1 `morphemes.json` **373** olarak değişmeden kaldı.
6. **ADY morfolojik kapsamı ne ölçüde iyileşti?**
   Envanter düzeyinde `adyghe`/`both` kapsamlı `CONFIRMED` kayıt sayısı **102 → 109 (+6,9%)**, açık `dialectEquivalents.adyghe` sayısı **51 → 58 (+13,7%)** yükseldi. Salt-okunur teşhis ölçümünde (yüzey eki üst-sınır taraması, *kanonik bağlantı değildir*): `2.513` köklü ADY lexeme içinde `>=2` harfli ADY-uyumlu ek adayı örtüşmesi **602 → 731 (+129; %24,0 → %29,1; önek 270 → 413, sonek 385 → 394)**; tüm `9.292` ADY lexeme içinde yeni eklenen öneklerle başlayan kayıt sayısı **519**. *(Kapsam dışı toplu bağlama çalıştırılmadığından Task 029 `HIGH` kanonik bağlantı sayısı 22 olarak kaldı.)*
7. **Hangi sorunlar hâlâ çözümsüz?**
   - **`21 PROPOSED` + `14 REVIEW`** tek ailelik/homonimli ADY ekleri (en önemlileri: `-щтгъэ`, `щтыгъэ`, `-эп`, `б-`, `тэ-`, `ты-`, `ды-`, `шӀо-` malefaktif, `ы3-`/`ы4-`, `-мэ` şart eki, ADY geçmiş zaman/ortaç `-гъэ`).
   - **Kapsam dışı yapısal tavanlar:** `6.779` köksüz ADY lexeme (`ADR-ROOTS-007`), `1.357` eksik kök `dialectVariants.adyghe` alanı, `en.wiktionary` ADY fiil çekim dökümü eksikliği, `9.451 HIGH` aday bağlama bekleyişi, **14 `PROPOSED` + 1 `HOLD` (`R-GE`)** V2 kaydı ve V1/V2 uzun vadeli emeklilik kararı.
   - **M3 canlı entegrasyonu:** **`NO-GO`**.

---

## 6. Teslimat Dizini

| # | Dosya | Konum |
|---|---|---|
| 1 | `AG_DICT_ADY_MORPH_EVIDENCE_031_REPORT.md` | `docs/governance/reports/` |
| 2 | `ady_morph_031_test_results.md` | `docs/governance/reports/` |
| 3 | `ady_morph_candidates_classified.csv` (453 satır) | `storage/ag_dict_ady_morph_evidence_031/` |
| 4 | `ady_explicit_104_affix_headwords.csv` (104 satır) | `storage/ag_dict_ady_morph_evidence_031/` |
| 5 | `ady_morph_confirmed_candidates.csv` (26 satır: 8 yeni + 18 zenginleştirme) | `storage/ag_dict_ady_morph_evidence_031/` |
| 6 | `ady_morph_duplicate_matches.csv` (56 satır) | `storage/ag_dict_ady_morph_evidence_031/` |
| 7 | `ady_morph_review_hold.csv` (35 satır: 21 `PROPOSED` + 14 `REVIEW`) | `storage/ag_dict_ady_morph_evidence_031/` |
| 8 | `ady_morph_v2_change_manifest.csv` (12 satır) | `storage/ag_dict_ady_morph_evidence_031/` |
