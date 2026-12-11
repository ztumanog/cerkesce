# Mimar Durum Raporu — Kirli Kavram Kümeleri (Dalga 1–7) ve 4 Akademik Kaynak OCR Kürasyonu (Batch 56–71)

**Tarih:** 2026-12-11 04:50  
**Kapsam:** `2026-12-10` – `2026-12-11` (**Batch 56 – Batch 71**; 7 dalga kök-yayılımlı kavram temizliği + 4 akademik PDF kaynağı OCR & karşılaştırmalı kürasyonu)  
**Durum:** Tüm hedeflenen dalgalar ve 4 kaynak paketi **CLOSED / COMPLETED**; `validate:data` **29/29 PASS**, `report:governance` **0 hata**, `test:cert` **92/92 PASS**, tam `vitest` **1.126/1.126 PASS** (**1.218/1.218 PASS**), `origin/main` ile tam senkron.

---

## 1. Kanonik Envanter ve Kapsama Özeti (`2026-12-08` → `2026-12-11`)

| Ölçüt | Önceki Rapor (`2026-12-08`) | Güncel (`2026-12-11`) | Değişim / Not |
|---|---:|---:|---|
| `lexemes.json` | `41.246` | **`41.384`** | **`+138`** (`+108` Gişev `ADY` + `+28` Bratov `KBD` kuş türü + ara eklemeler; `KBD: 31.814 · COMMON: 7.542 · ADY: 2.028`) |
| `roots.json` | `4.669` | **`4.670`** | **`+1`** (`R-NUM-9` *dokuz* Urusov homonim ayrımı); `Boş rootId: 0` · `Üyesiz root: 0` · `0` sapma |
| `word_families` / `families` | `7.941` | **`7.941`** | `WF-NUM-9` eklendi, `WF-KEEFEREY` budandı; `Boş WF: 0` · `Üyesiz WF: 0` · `ADR-GOV-018: 0` |
| `concepts.json` | — | **`18.028`** | `18.025` aktif + `3` whitelist (`ABDZAKH`, `ABZ`, `VERNACULAR`); EN/RU/AR alanları korundu (`0` yetim, `0` kırık) |
| `concept-tr.json` | — | **`19.071`** | `missing_concept_tr: 0` |
| `morphemes.json` | `215` | **`223`** | **`+8`** Urusov Bölüm 4 temel önek/preverb/sonek (`зэрэ-`, `зэры-`, `зы-`, `гуэ-`, `зэбгыры-`, `щы-`, `-жьей`, `-пхъэ`) |
| `validate:data` | `22/22 PASS` | **`29/29 PASS`** | EN/RU/AR eksik etiket eşikleri & `concepts.json` coverage dahil tüm 29 kontrol PASS |
| Test Baseline | `1212/1212 PASS` | **`1218/1218 PASS`** | Ana `200` dosya (`1.126` test) + Cert `22` dosya (`92` test) · **`0 FAIL`** |

---

## 2. İş Hattı A — Kök-Yayılımlı Kirli Kavram Kümeleri Temizliği (Dalga 1–7 / Batch 56–63)

Denetim dışı kalan `37.349` kayıt içinde kök-yayılımı nedeniyle yanlış şemsiye/kirli kavramlara (`CONE`, `DECAY`, `DEER`, `SEA`, `FOR`, `ACTION`, `BODY_PART`, `MOVE`, `PLANT`, `BIRD`, `CAUSATIVE_FOR`, `BOT`, `FOOD`, `SEW`, `CH_*`, `AUTO_*` vb.) yığılan kayıtlar 7 dalgada paralel alt-ajan dilimleriyle taranıp atomik protokolle temizlendi:

| Paket | Dalga / Kapsam | Kavram Düz. | TR Düz. | EN Düz. | Yeni `concept-tr` | Öne Çıkan Temizlik |
|---|---|---:|---:|---:|---:|---|
| **Batch 56** | İlk hijyen (`CH_`/`AUTO_`/`PH_` + gürültü) | `205` | `225` | `135` | — | `53` ölü gürültü anahtarı budandı |
| **Batch 57** | Dalga 1 (`11` en kirli küme) | `776` | `174` | `70` | `+234` | `CONE`, `DECAY`, `SEA`, `DEER`, `GREEN`, `NOT`, `SOLE` |
| **Batch 58** | Dalga 2 (`10` küme) | `1.201` | `209` | `62` | `+503` | `FOR`, `ACTION`, `BODY_PART`, `CRAFT`, `MILK`, `KNOW` |
| **Batch 59** | Dalga 3 (`13` küme) | `1.426` | `261` | `245` | `+759` | `MOVE`, `PLANT`, `BIRD`, `HAND`, `MIND`, `ANIMAL`, `GO` |
| **Batch 60** | Dalga 4 (`24` küme · `95fbeab5`) | `1.315` | `140` | `242` | `+656` | `CAUSATIVE_FOR*`, `BOT`, `RUN`, `MAN`, `LIE`, `SKIN` |
| **Batch 61** | Dalga 5 (`57` küme · `b9c03d7c`) | `908` | `110` | `94` | `+303` | `FOOD`, `EAT`, `YELLOW`, `RED`, `SEW`, `PUT`, `MOUTH` |
| **Batch 62** | Dalga 6 (`158` küme, tüm `zero>=5` · `f1c3f01b`) | `898` | `131` | `127` | `+260` | `BEEHIVE`, `FIT`, `DIG`, `WORM`, `NATURE`, `YARIM` |
| **Batch 63** | Dalga 7 / Final Kuyruk (`1.322` küme, tüm `zero>=1` · `e57899b1`) | `1.129` | `167` | `259` | `+253` | `71` ölü/kirli kavram budandı; `concepts.json` tam senkron |
| **TOPLAM (B56–B63)** | **7 Dalga Tamamlandı** | **`7.858`** | **`1.417`** | **`1.234`** | **`+2.968`** | **Kök-yayılımlı kirli kavram kuyruğu sıfırlandı** |

---

## 3. İş Hattı B — 4 Akademik Kaynak PDF OCR & Karşılaştırmalı Kürasyon (Batch 64–71)

Yerel `Tesseract v5.5.3` (`D:\Program Files\Tesseract-OCR\tesseract.exe`) üzerinde **`script/Cyrillic`** modelinin Çerkesçe palochka (`Ӏ`/`ӏ`) karakterini `І` (`U+0406`) olarak neredeyse sıfır hatayla okuduğu tespit edildi; bu keşifle 3 taranmış PDF + 1 OCR'lı PDF paralel işçiyle tarandı ve veritabanıyla karşılaştırıldı.

### 3.1. Bratov — *Мир птиц: этноорнитонимия* (265 sf.)
- **Analiz:** Part 1 (`492` benzersiz kuş maddesi) + Part 4 (`711` Rusça→Çerkesçe indeks) + Amaltus KR-40k & `kaborfo` çapraz doğrulaması.
- **Batch 64 (`3d6a2bbc`, [bratov_bird_fixes_b64.py](file:///d:/projeler/Cerkesce/_inceleme/bratov_bird_fixes_b64.py)):** **7 kuş kavram/çeviri düzeltmesi** (`бгъэпщэху`: `SWALLOW→GRIFFON_VULTURE`, `уэсбзу`: `BRAMBLING→SNOWFINCH`, `къуалэ`: `ROOK→JACKDAW`, `хьэндрэфий`, `адэжынэ`, `вынд`, `жьынду`).
- **Batch 70 (`fc1ae0a1`, [bratov_add_birds_b70.py](file:///d:/projeler/Cerkesce/_inceleme/bratov_add_birds_b70.py)):** **+28 yeni `KBD` kuş türü** (`адэжынэшхуэ` *turaç*, `къуршджэд` *kınalı keklik*, `пэхьэнцэбзу` *kaşıkçı kuşu*, `псыкъуаргъ` *yalıçapkını*, `бгъащхъуэкӏэху` *ak kuyruklu kartal*, `кӏупхъ` *mezgeldek*, `мысырбзу` *kutsal ibis* vb.) ve **+23 yeni 4-dilli (TR/EN/RU/AR) kuş kavramı**.

### 3.2. Gişev (2004) — *Сравнительный анализ адыгских языков* (65 sf. ADY–KBD–Rusça Sözlük)
- **Analiz:** 65 sayfa (`idx 203–267`) 39 sn'de OCR edildi (`102.082` karakter, **2.093 madde**). `143` kavram kopukluğu ve `1.147` eksik ADY karşılığı tespit edildi.
- **Batch 65 (`da8bf34c`, [gishev_fixes_b65.py](file:///d:/projeler/Cerkesce/_inceleme/gishev_fixes_b65.py)):** **25 kesin kavram & çeviri hatası düzeltildi** (`чэнджэщэгъу` `MILK→ADVISOR`, `дзасэ` `EYEBROW→SKEWER`, `щыбз` `THREE_COLORS→SIEVE`, `гъэбырысырын` `YEAR→WORRY`, `къэхъужын` `DEAD→REVIVE`, `къунажын` `THREE→THREE_YEAR_OLD_FOAL`, `егъэтын` `READ→LOCK`, `онджэкъ`/`уэнжакъ` → `CHIMNEY`, `мыжурэ` `SURFACE→BAYONET`, `тарихъ` `'arkali'→'tarih'`, `дыкъын` `'Gırtlak çıkıntısı'→'donmak'`, vb.); **5 kirli/Türkçe kavram budandı** (`BEE_SMOKER`, `CH_CROP`, `DOUBT_MOMENT`, `TERZI`, `THREE_COLORS`).
- **Batch 67 (`80616ddc`, [gishev_pairs_b67.py](file:///d:/projeler/Cerkesce/_inceleme/gishev_pairs_b67.py)):** **24 kopuk ADY↔KBD çifti** ortak kanonik kavramlarda birleştirildi (`гъэхъагъэ↔ехъулӏэныгъэ`, `мамун↔номин`, `щылыч↔жыр`, `псалъ↔псалъэ`, `ӏэзэгъу↔хущхъуэ`, `сэхъ↔сытхъу`, `мары↔мис` vb.); **11 Türkçe/duplike kavram budandı** (`ACHIEVEMENT`, `APE`, `CELIK`, `CLOTHE`, `EGLENDIRMEK`, `ISARET`, `KATI`, `KONUSMA`, `MIKYAS`, `OZELLIKLE`, `POSTPOSITION`).
- **Batch 69 (`3f3931bd`, [gishev_add_ady_b69.py](file:///d:/projeler/Cerkesce/_inceleme/gishev_add_ady_b69.py)):** KBD-only kavram boşluklarını dolduran, sıkı Rusça anlam örtüşmesi ve temiz Kiril filtresinden geçen **+108 yeni `ADY` lexeme** (`L-GISHEV-001`..`L-GISHEV-108`) eklendi (`ADY: 1.920 → 2.028`).

### 3.3. Şagirov (1989) — *Заимствованная лексика абхазо-адыгских языков* (Bölüm 2–4)
- **Analiz:** 48 çift sayfa (96 sf., `240.289` karakter) OCR edilerek Türkik, Arapça/Farsça, Kartvelce ve Hint-İran alıntıları `roots.json` ile karşılaştırıldı.
- **Batch 66 (`216c3472`, [shagirov_roots_b66.py](file:///d:/projeler/Cerkesce/_inceleme/shagirov_roots_b66.py)):** Yanlış yerli köklere (`R-GU`, `R-1E`, `R-LHE`, `R-SHE2`, `R-PE`, `R-FE`, `R-NE`, `R-DZ`, `R-KHUMEN`, `R-F`, `R-IN`, `R-BZE`, `R-DZA`, `R-PKHU`, `R-SH1E` vb.) bağlanmış **45 kesin alıntı kelime** doğru alıntı köklerine taşındı (`3` Rusça → `R-LOAN-RUS`, `16` Arapça → `R-BORROWED-AR`, `7` Farsça → `R-BORROWED-PER`, `19` Türkik → `R-BORROWED-TUR` + `R-KHYRSHYN`).

### 3.4. Urusov (1980) — *Морфемика адыгских языков* (Allomorflar, Homonim Kökler & Bölüm 4 Ekler)
- **Analiz:** Allomorflar (16 sf.), s. 201 Ortak Adıgece Homonim Kökler (10 sf.) ve Bölüm 4 Önek/Preverb/Sonekler (40 sf., `77.846` karakter) OCR edilip `roots.json` ve `morphemes.json` ile karşılaştırıldı.
- **Batch 68 (`89080c1a`, [urusov_homonyms_b68.py](file:///d:/projeler/Cerkesce/_inceleme/urusov_homonyms_b68.py)):** **32 homonim kök türevi** ayrıştırıldı: `12` *dokuz (9)* türevi `R-BGHW → R-NUM-9` (yeni kök + `WF-NUM-9`), `10` *içmek* türevi `R-FE → R-FEN`, `8` *dans etmek* türevi `R-FE → R-QAFE`, `2` *fındık* türevi `R-DE → R-DESHXWE`.
- **Batch 71 (`22d43a3b`, [urusov_morphemes_b71.py](file:///d:/projeler/Cerkesce/_inceleme/urusov_morphemes_b71.py)):** `morphemes.json` (`215 → 223`) içine **8 eksik temel önek/preverb/sonek** eklendi (`M-ZERE` `зэрэ-`, `M-ZERY` `зэры-`, `M-ZY` `зы-`, `M-GUE` `гуэ-`, `M-ZEBGYRY` `зэбгыры-`, `M-SHCHY` `щы-`, `M-ZHYEY` `-жьей`, `M-PKHE` `-пхъэ`).

---

## 4. Doğrulama & Yönetişim Matrisi (`2026-12-11`)

| Kontrol | Sonuç | Kanıt |
|---|---|---|
| `npm run report:governance` | **0 hata** | `Mükerrer ID: 0`, `Kırık kök/WF ref: 0`, `Üyesiz root/WF: 0`, `TR/EN Kiril: 0`, `RU Latin: 0`, `AR/TR/EN/RU boş: 0` |
| `npm run validate:data` | **29/29 PASS** | `41.384` lexeme, `4.670` kök, `0` sapma, `ADR-GOV-018: 0`, EN/RU/AR baseline altında |
| `npm run test:cert` | **92/92 PASS** | `22/22` sertifika test dosyası |
| `npx vitest run` | **1.126/1.126 PASS** | `200/200` ana test dosyası (`conceptRegistryCoverage.test.ts` `18.025/18.028` dahil) |
| Git & Uzak Depo | **Senkron (`7ff63020`)** | Batch 64–71 + paralel `TASK-ZL-03A`/`TASK-ZL-04` commitleri `origin/main`'de |

---

## 5. İleriye Dönük Hazır Havuzlar (Sonraki Faz Önerileri)

1. **Urusov Kalan Homonim Kök Ayrımı:** `R-BLE` (`n=168`) + `R-BL` (`n=31`, *yılan / yanmak / örmek / kol*) ve `R-KHY` (`n=478`, *deniz / biçmek / bitirmek*) köklerinin homonim alt-ayrımı.
2. **Şagirov Bölüm 1 & Kartvelce/Hint-İran Kökleri:** `R-BORROWED-KAT` (`балий` *kiraz*) ve `R-BORROWED-IRN` (`джатэ` *kılıç*, `хьэрэ` *manda*, `чыржын` *mısır ekmeği*) havuzlarının açılması + Bölüm 1 (Abhaz–Adıge içi alıntılar) taraması.
3. **Gişev Kalan ADY Havuzu:** `1.147` eksik ADY listesindeki çok kelimeli veya ikincil anlamlı ADY karşılıklarının manuel/yarı-otomatik kürasyonu.
4. **Paralel `TASK-ZL-04` (Global Duplicate Label Audit):** `927` tekrarlı kavram etiketi grubunun paralel yönetişim hattıyla kapatılması.
