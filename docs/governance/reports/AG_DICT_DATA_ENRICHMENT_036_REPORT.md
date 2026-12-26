# AG-DICT-DATA-ENRICHMENT-036 — Arapça Çeviri ve Otantik Kullanım Örneği Zenginleştirme Raporu

**Tarih:** 2026-12-26
**Görev:** `AG-DICT-DATA-ENRICHMENT-036` (`AG-DICT-SEQUENTIAL-WORK-032-036` kapsamında 5. görev)
**Durum:** **CLOSED**
**Kanonik Veri:** `public/data/linguistic/lexemes.json` (`48.729` kayıt; `roots.json`, `word_families.json`, `families.json`, `morphemes.json` V1 ve `morphemes_v2.json` V2 değiştirilmedi)
**M3 Canlı Entegrasyonu:** **NO-GO** (değiştirilmedi)

---

## 1. Önce → Sonra Metrikleri (`data-health.json` kanonik ölçümü)

| Alan / Lehçe | Önce (Pre-036) | Sonra (Post-036) | Delta | Doluluk % (Önce → Sonra) |
|---|---:|---:|---:|---:|
| `translations.ar` dolu (**ALL**) | 44.955 | **45.148** | +193 | %92,26 → **%92,65** |
| `translations.ar` eksik (**ALL**) | 3.774 | **3.581** | −193 | — |
| `translations.ar` dolu (**ADY**) | 5.524 | **5.717** | +193 | %59,45 → **%61,53** |
| `translations.ar` eksik (**ADY**) | 3.768 | **3.575** | −193 | — |
| `translations.ar` dolu (**KBD**) | 33.238 | 33.238 | 0 | %99,99 (4 eksik) |
| `translations.ar` dolu (**COMMON**) | 6.193 | 6.193 | 0 | %99,97 (2 eksik) |
| `examples` dolu (**ALL**) | 33.304 | **35.246** | +1.942 (+2.494 cümle) | %68,35 → **%72,33** |
| `examples` eksik (**ALL**) | 15.425 | **13.483** | −1.942 | — |
| `examples` dolu (**ADY**) | 1.794 | **3.736** | +1.942 (+2.494 cümle) | %19,31 → **%40,21** |
| `examples` eksik (**ADY**) | 7.498 | **5.556** | −1.942 | — |
| `examples` dolu (**KBD**) | 25.736 | 25.736 | 0 | %77,42 (7.506 eksik) |
| `examples` dolu (**COMMON**) | 5.774 | 5.774 | 0 | %93,20 (421 eksik) |
| Yapısal hata toplamı | 0 | **0** | 0 | — |

> **Not:** Uygulanan 193 ADY kaydının tamamı `translations.ar` boş olan kayıtlardır; bunların 146'sında hem `translations.ar` hem üst-düzey `ar` boşken, 47'sinde üst-düzey `ar` önceden doluydu ve `translations.ar` senkronize edilerek tamamlandı.

---

## 2. Doğrulama Politikası ve Kaynak İzlenebilirliği

- **Arapça çeviriler (`2.Ady-Ara.json`):**
  - Uygulama koşulu: `EXACT_HEADWORD+CONCEPT_AR_CORROBORATED_CLAUSE` — tam madde başı eşleşmesi **ve** aynı `conceptId` üzerinde mevcut kanonik bir Arapça çeviriyle doğrudan doğrulanan tekil anlam bölümü (`/` çok-anlam ayıracı varsa yalnızca doğrulanan alt-bölüm seçildi).
  - Kayıt edilen provenance alanları: `translations.ar`, üst-düzey `ar`, `translationSource: "2.Ady-Ara.json"` (önceden yoksa).
  - Uygulanan **193** kayıtta Latin/Kiril sızıntısı: **0**; sıra dışı uzunluk (`<2` veya `>50` karakter): **0**.
- **Kullanım örnekleri (`0.Ady-Ady_AIG.json`):**
  - Uygulama koşulu: AIG HTML içindeki 2. ve sonraki `<div style='margin-left:3em'>` bloklarından katı düzyazı ve kök/biçim filtresini geçen **otantik Adığece** cümleler (hiçbir sentetik/uydurma örnek üretilmedi).
  - Kayıt edilen provenance alanı: `examplesSource: "0.Ady-Ady_AIG.json"` (önceden yoksa).
  - Uygulanan **1.942** ADY kaydı (`1.390` × 1 cümle, `552` × 2 cümle = **2.494** cümle); HTML etiketi / entity / soft-hyphen (`\u00ad`) sızıntısı: **0**; Latin sızıntısı: **0**; boş cümle: **0**.

---

## 3. Örnek Eklemeler

### Arapça (`+AR`, 193 kayıttan seçki)

| Lexeme ID | Biçim | `conceptId` | TR | Eklenen AR | Doğrulama |
|---|---|---|---|---|---|
| `L-ADY-COV-123` | `ешъон` | `DRINK` | içmek, içki içmek; tütün içmek | `يشرب` | `EXACT_HEADWORD+CONCEPT_AR_CORROBORATED_CLAUSE` |
| `L-ADY-COV-210` | `жъагъэ` | `FRIED` | kızarmış, kızartılmış | `مَشوي، مُحمّر` | `EXACT_HEADWORD+CONCEPT_AR_CORROBORATED_CLAUSE` |
| `L-ADY-COV-211` | `жъот` | `JOY` | sevinç, neşe, şenlik, coşku | `فَرَح، سرور` | `EXACT_HEADWORD+CONCEPT_AR_CORROBORATED_CLAUSE` |
| `L-ADY-COV-248` | `тхьамыкӀэгъошху` | `CATASTROPHE` | büyük felaket, afet | `عذاب، فاجعة` | `EXACT_HEADWORD+CONCEPT_AR_CORROBORATED_CLAUSE` |
| `L-ADY-COV-263` | `цӀыкӀужъый` | `TINY` | küçücük, minicik | `صغير جداً` | `EXACT_HEADWORD+CONCEPT_AR_CORROBORATED_CLAUSE` |
| `L-ADY-M75-108` | `зэхэлъхьан` | `ASSEMBLE` | birleştirmek | `ينضد، يجمع، يُرَكِّب` | `EXACT_HEADWORD+CONCEPT_AR_CORROBORATED_CLAUSE` |
| `L-ADY-M75-115` | `мэзыцу` | `BISON` | bizon | `البيزون` | `EXACT_HEADWORD+CONCEPT_AR_CORROBORATED_CLAUSE` |
| `L-ADY-M75-131` | `шъэфэгъу` | `CONFIDANT` | sırdaş | `كاتم الأسرار` | `EXACT_HEADWORD+CONCEPT_AR_CORROBORATED_CLAUSE` |
| `L-ADY-M75-166` | `еон` | `HIT` | vurmak | `يضرب` | `EXACT_HEADWORD+CONCEPT_AR_CORROBORATED_CLAUSE` |
| `L-ADY-B76-057` | `хытӀуал` | `BAY` | körfez | `خليج` | `EXACT_HEADWORD+CONCEPT_AR_CORROBORATED_CLAUSE` |
| `L-ADY-NW63-22` | `бгъо` | `WIDE` | geniş, enli, ferah | `عريض` | `EXACT_HEADWORD+CONCEPT_AR_CORROBORATED_CLAUSE` |

### Kullanım Örnekleri (`+EX`, 1.942 kayıttan seçki)

| Lexeme ID | Biçim | Cümle Sayısı | Örnek Cümle (`0.Ady-Ady_AIG.json`) |
|---|---|---:|---|
| `L-GISHEV-005` | `быгъу` | 2 | `Быгъур Ӏэхъогъум хэт` |
| `L-GISHEV-008` | `гыкӀакӀо` | 2 | `ГыкӀакӀом щыгъынхэр егыкӀых` |
| `L-GISHEV-012` | `гъэблакӀо` | 1 | `Ар цӀыф гъэблакӀу` |
| `L-GISHEV-028` | `игъэхъуалъ` | 1 | `ИгъэхъуалъэмкӀэ фэтагынэр остыгъэм ригъэхъуагъ` |
| `L-GISHEV-034` | `къашыкъ` | 1 | `КъашыкъымкӀэ лэпсыр лагъэм ригъэхъуагъ` |
| `L-GISHEV-035` | `къоепсы` | 1 | `Къоепс хафэм къундысыу хашӀыкӀы` |

---

## 4. REVIEW / HOLD Kuyruğu ve Çıktı Dosyaları

- Uygulanan AR kayıtları: `storage/ag_dict_enrichment_036/enrichment_036_ar_applied.csv` (**193**)
- Uygulanan EX kayıtları: `storage/ag_dict_enrichment_036/enrichment_036_ex_applied.csv` (**1.942** lexeme / **2.494** cümle)
- AR REVIEW / HOLD: `storage/ag_dict_enrichment_036/ar_036_review_hold.csv` (**493**)
  - `no_concept_ar_corroboration`: **489**
  - `non_ar_script;no_concept_ar_corroboration`: **3**
  - `polysemous_or_pos_conflict;no_concept_ar_corroboration`: **1**
- EX REVIEW: `storage/ag_dict_enrichment_036/ex_036_review_hold.csv` (**549**)
  - Katı düzyazı/biçim filtresini geçemeyen aday `div` blokları (1–7 blok/kayıt dağılımı: `340 + 162 + 32 + 8 + 3 + 2 + 2 = 549`).
- Uygulama betiği: `storage/ag_dict_enrichment_036/run_enrichment_036.py`

---

## 5. Sızıntı Denetimi (`translations-audit.json`) ve Doğrulama Kapıları

| Kontrol | Sonuç |
|---|---|
| `TR'de Kiril` / `TR'de Arapça` | **0** / **0** |
| `TR İngilizce A (tam)` / `B (karma)` | **0** / **0** |
| `EN'de Kiril` / `EN'de Arapça` | **0** / **0** |
| `RU'da Latin kelime` | **0** |
| `npm run report:governance` | **PASS** (exit 0) |
| `npm run validate:data` | **57/57 PASS** (`SONUC: TUM KONTROLLER GECTI`) |
| `npx tsc --noEmit` | **0 hata** |
| `npm run test:cert` | **23/23 dosya, 103/103 PASS** |
| Hedefli Vitest (`DataHealth032`, `reportGovernance`, `GovernanceIntegrity017`) | **3/3 dosya, 40/40 PASS** |
| `morphemes.json` (V1, 373) SHA-256 | `a5f976fdad550aac1b31102b2582451c554cec08fa36696a344f7a094beb9b3c` (değişmedi) |
| `morphemes_v2.json` (V2, 387) SHA-256 | `6199bc1ca2b35e3c2dfc6a82934daa2eb2b55f2376e1381feb60737a00dcd277` (değişmedi) |
| Sertifikalı etiket `v1.0.0-data-certified` | `26757bbe3caf11bd5774400e226c9e9852c3a6ce` (değişmedi) |

---

## 6. Yedek ve Geri Alma (Rollback)

- **Pre-036 Yedek:** `storage/backups/ag_dict_seq_033_036/pre_036/lexemes.json.gz`
- **Pre-036 `lexemes.json` SHA-256:** `59f1c62ea2a8831a1691ea9944fdb5f547d1f0c97761a5f0c2fc6d0aac9fe446`
- **Post-036 `lexemes.json` SHA-256:** `b83c75948cca78cb6ae619365f98f68ba636a8021dde599d724771d963143f38`
- **Geri alma:** İlgili commit `git revert <commit_036>` ile veya yedek dosyadan `lexemes.json` geri açılarak yapılabilir.
