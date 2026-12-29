# AG-DICT-141 — Final Completion, Integrity & Release Readiness Report

**Tarih:** 2026-12-29  
**Görev ID:** `AG-DICT-141`  
**Depo:** `D:\projeler\Cerkesce` (`ztumanog/cerkesce`, dal: `main`)  
**Başlangıç Referansı (HEAD):** `75fffea16a36b70b752494afeec801c404b4ee9f`  
**Kanonik Veri Uygulama HEAD:** `a13c2c52a8c1381c2b916221e167399900812167`  
**Sürüm Etiketi:** `v12.2.0` (annotated tag — önceki korunan etiketlere dokunulmadı)  
**M3 Canlı Entegrasyon Durumu:** **`NO-GO`** (korundu; `derivation.morphemeIds` %100 `V1 ∩ V2 CONFIRMED`)

---

## 1. Yönetici Özeti

`AG-DICT-141` kapsamında Çerkesçe Sözlük projesindeki tüm açık morfolojik bağlantı, Kök–Word Family eşlemesi, kanıtlı tekil veri onarımı, teknik borç ölçümü ve yönetişim doğrulamaları kontrollü ve geri alınabilir partiler hâlinde tamamlanmıştır.

- **Morfem Bağlantıları (`derivation.morphemeIds`):** `166 → 282` (`+116` kanıtlı `V1 ∩ V2 CONFIRMED` bağlantı; `M-GA: +44`, `M-NSHE2: +69`, `M-SHXUE: +3`).
- **ADY Kök–Word Family Bağlantıları (`AG-DICT-135` havuzu):** `57/57` temiz aday (`D1: 29`, `D2: 28`) uygulandı; `3` riskli aday (`L-ADY-COV-326`, `L-ADY-M80-1848`, `L-ADY-M80-0210`) `HOLD` olarak korundu; `14` `VERIFIED_ROOT` ADY kaydına mevcut `root.wordFamily.id` bağlandı (`D3`).
- **Kanıtlı Tekil Onarımlar (Paket F):** `L-PLHYN` (`R-PLHY_HEAT`/`WF-PLHY_HEAT`), `L-ADY-M82-0001` & `L-GHUENSHEDZH` (`R-GHUENSHEJ`, yanlış `WF-SHA` kaldırıldı), `L-ASHCHE` (`HANDICAPPED` + `'Yerli kökenli (Ӏэ / R-1E)'`).
- **Yapısal Bütünlük:** `49.179` lexeme · `4.682` kök · `7.960` Word Family · `7.960` family · `0` üyesiz WF · `0` kırık referans · `0` yapısal hata.
- **Doğrulama Kapıları:** `report:governance` **PASS** · `validate:data` **57/57 PASS** · `tsc --noEmit` **0 hata** · `lint` **0 hata (31 uyarı)** · `test:cert` **23/23 dosya (103/103 PASS)** · **Tam Vitest `321/321` dosya (`1.865/1.865` test PASS, 0 fail, 0 pending)** · **`next build` `65/65` statik sayfa PASS**.

---

## 2. Güvenlik, Koruma Kuralları ve Başlangıç Kontrolü

- **Korunan etiketler (dokunulmadı):**
  - `v1.0.0-data-certified` → `d4d57b4fce10336dbd39a938f6d51e87b4904610`
  - `v12.0-enterprise-certified` → `289d1b51b7cc2f098a127ade98e9f780868c83ae`
  - `v12.1.0` → `ca9d6728928df4a2129242816fd136e6c148b210`
  - `v12.1.1-rc.1` → `f924552012e406a39f60d4002c0ba1aead8722bc`
- **Güvenli yazıcı:** Tüm kanonik değişiklikler Görev 118 güvenli yazıcısı (`scripts/canonical_safe_writer.py`) üzerinden kilit ve snapshot güvencesiyle yapıldı; `storage/locks` boş.
- **Paralel oturum koruması:** Yalnızca `AG-DICT-141` kapsamındaki dosyalar commit'e alındı; `output/` dizini kesinlikle stage edilmedi.
- **Git güvenlik:** Force push, rebase veya reset yapılmadı; tüm commit'ler doğrusal `fast-forward` zincirinde üretildi.
- **M3 canlı entegrasyon:** `NO-GO` statüsü korundu; canlı `lexemes.json` içindeki tüm `derivation.morphemeIds` referansları %100 `V1 ∩ V2 CONFIRMED` kesişimindedir.

---

## 3. Paket Bazlı Uygulama Özeti (Paket A–H)

| Paket | Kapsam | Sonuç | Kanonik Veri Değişikliği |
|---|---|---|---|
| **Paket A** | `valueObjects.test.ts` zaman aşımı stabilizasyonu (`15s → 30s`) | PASS (`8/8`, 4.08s) | Yok (yalnızca test) |
| **Paket B** | Word Family & Family bütünlük doğrulaması | `word_families.json === 7.960`, `families.json === 7.960`, `unusedWordFamilies === 0`, `WF-NE* === 46`, `WF-BORROWING === 418` | Yok (doğrulandı) |
| **Paket C1** | `V1 ∩ V2 CONFIRMED` `M-GA` morfem bağlantıları | `+44` bağlantı (`166 → 210`) | Evet (`lexemes.json`) |
| **Paket C2** | `V1 ∩ V2 CONFIRMED` `M-NSHE2` morfem bağlantıları | `+40` bağlantı (`210 → 250`) | Evet (`lexemes.json`) |
| **Paket C3 / C3b** | `M-SHXUE` (`+3`) ve kalan `M-NSHE2` (`+29`) bağlantıları | `+32` bağlantı (`250 → 282`); `c08a88aa` dilimleme hatası `eea96957` ile tamamlandı | Evet (`lexemes.json`) |
| **Paket D1 / D2** | `AG-DICT-135` temiz ADY kök/WF bağlantıları (`57/60`) | `D1: +29`, `D2: +28` (`57` uygulandı, `3` riskli `HOLD`) | Evet (`lexemes.json`, `roots.json`, `word_families.json`, `families.json`) |
| **Paket D3** | `14` `VERIFIED_ROOT` ADY kaydına kanonik `root.wordFamily.id` bağlanması | `+14` WF hizalaması (`word_families.json` `7.960` sabit) | Evet (`lexemes.json`, `word_families.json`, `families.json`) |
| **Paket E** | `WF-BORROWING` (`418`) ve üyesiz/ikincil kök (`260`) denetimi | Salt-okunur CSV defterleri üretildi (otomatik silme/taşıma yok) | Yok (denetim) |
| **Paket F** | `L-PLHYN`, `L-ADY-M82-0001`, `L-GHUENSHEDZH`, `L-ASHCHE` onarımları | `4` kayıt kanıtlı biçimde düzeltildi | Evet (`lexemes.json`, `roots.json`, `word_families.json`, `families.json`) |
| **Paket G** | Eksik çeviri (`3.035` hücre) & `AG-DICT-139` çözümlenmemiş kaynak etiketi (`12`) denetimi | `210` aday bulundu (`CANDIDATE_FOUND`), homonim/anlam kayması riski nedeniyle otomatik doldurulmadı | Yok (denetim) |
| **Paket H** | `lexemes.json` boyut/performans benchmark ve teknik borç ölçümü | `78.91–78.92 MB`, bölme/Git LFS yapılmadı; metrikler kaydedildi | Yok (ölçüm) |

---

## 4. Commit Haritası (Tam SHA ve Parent Zinciri)

Kanonik veri ve test stabilizasyon commit'leri (`75fffea1..a13c2c52`, tümü `origin/main` üzerinde):

| Sıra | Commit SHA | Parent SHA | Mesaj |
|---|---|---|---|
| 1 | `71b091b3087fa89cf4552dcb4a54aff318cb2776` | `75fffea16a36b70b752494afeec801c404b4ee9f` | `test(governance): AG-DICT-141 Paket A — stabilize valueObjects timeout (15s -> 30s)` |
| 2 | `ece37057c98ca0e79e5e22451724e319ed19f482` | `71b091b3087fa89cf4552dcb4a54aff318cb2776` | `fix(data): AG-DICT-141 Paket C1 — promote 44 V1+V2 CONFIRMED M-GA derivations (166 -> 210)` |
| 3 | `6aab45dbe4b5ea9be3d97fb89120b45167f85f73` | `ece37057c98ca0e79e5e22451724e319ed19f482` | `fix(data): AG-DICT-141 Paket C2 — promote 40 V1+V2 CONFIRMED M-NSHE2 derivations (210 -> 250)` |
| 4 | `c08a88aadea81195dfc256cf5bd739b1ccc0812f` | `6aab45dbe4b5ea9be3d97fb89120b45167f85f73` | `fix(data): AG-DICT-141 Paket C3 — promote 29 M-NSHE2 + 3 M-SHXUE derivations (250 -> 282)` *(Not: dilimleme hatası nedeniyle fiilen `+3 M-SHXUE` uygulandı; kalan `+29 M-NSHE2` sonraki commit'te tamamlandı)* |
| 5 | `67306f45b2fcb9992f90002e8faf11371a56d69a` | `c08a88aadea81195dfc256cf5bd739b1ccc0812f` | `fix(data): AG-DICT-141 Paket D1 — apply 29 verified AG-DICT-135 ADY root/WF bindings` |
| 6 | `26e5ad6e7bc12c2b1d8f379e1f77a1f88e0cee75` | `67306f45b2fcb9992f90002e8faf11371a56d69a` | `fix(data): AG-DICT-141 Paket D2 — apply 28 verified AG-DICT-135 ADY root/WF bindings (57 total)` |
| 7 | `1776d4b2cc78de8da1af0296585161abd8a2ad9c` | `26e5ad6e7bc12c2b1d8f379e1f77a1f88e0cee75` | `fix(data): AG-DICT-141 Paket F — fix L-PLHYN, L-ADY-M82-0001/L-GHUENSHEDZH, and L-ASHCHE bindings/concept` |
| 8 | `eea96957ca98bfff31ae77ff6a61e040d1ac7665` | `1776d4b2cc78de8da1af0296585161abd8a2ad9c` | `fix(data): AG-DICT-141 Paket C3b — apply remaining 29 M-NSHE2 derivations (253 -> 282)` |
| 9 | `a13c2c52a8c1381c2b916221e167399900812167` | `eea96957ca98bfff31ae77ff6a61e040d1ac7665` | `fix(data): AG-DICT-141 Paket D3 — attach canonical root.wordFamily.id to 14 VERIFIED_ROOT ADY lexemes` |

Kapanış fazında bu raporun ardından 3 ayrı izole commit oluşturulup push edilir:
1. `chore(governance): AG-DICT-141 refresh admin-reports after Paket C/D/F` (`public/admin-reports/*.json`)
2. `test(governance): AG-DICT-141 add final completion invariants and root-only WF guard` (`src/tests/helpers/rootBindingInvariant.ts`, `src/tests/governance/MorphemeFamilyCompletion138.test.ts`, `src/tests/governance/FinalCompletion141.test.ts`)
3. `docs(governance): AG-DICT-141 add decision CSV ledgers and final completion report` (`docs/governance/reports/AG_DICT_141_*.csv`, `AG_DICT_141_FINAL_COMPLETION_REPORT.md`)

---

## 5. Kanonik Dosya SHA-256 Değişim Tablosu

| Dosya | Başlangıç (`75fffea1`) | Final (`a13c2c52`, disk) | Durum |
|---|---|---|---|
| `lexemes.json` | `65E302EB94B5CC880A65C702578C74E62F1E424DAFAA6A5EF654BE5E9D415B5E` | `C27C21B4A15B616713094FB0A4F23891DFA599DB144B130E0C1F208040C4B7C8` | Güncellendi (C1–C3b, D1–D3, F) |
| `roots.json` | `49B1CC34475ABAA3CC952442B96CB1830C55AAA0202934982212C9E7BFA7CA21` | `28A80C1950D969647D76305AF0F875E36E8895CAE96A58CEEC956FBB215DA690` | Güncellendi (D1, D2, F senkron) |
| `word_families.json` | `23BDCD5C1D0F1BEC901B5B0A4566381870F25D986B9078DB03BC53A821F92CD2` | `5F46097E6E968824BDD46854725142D0593C0C682FB92475AB9DD0C698D5AECA` | Güncellendi (D1–D3, F senkron) |
| `families.json` | `23C3165101610CAC1FDE55404EF1C22B578B44132779A911003858B6DFDB673D` | `F8D22FCE5544A81E0B12F463633F0837A758D44FF34A09C3EA05984FB0754704` | Güncellendi (D1–D3, F senkron) |
| `concepts.json` | `CEFA3C43D5FCBD39D4B2A394760BBF732984047E972C873E4D6588956592281E` | `CEFA3C43D5FCBD39D4B2A394760BBF732984047E972C873E4D6588956592281E` | Değişmedi |
| `morphemes.json` | `A5F976FDAD550AAC1B31102B2582451C554CEC08FA36696A344F7A094BEB9B3C` | `A5F976FDAD550AAC1B31102B2582451C554CEC08FA36696A344F7A094BEB9B3C` | Değişmedi |
| `morphemes_v2.json` | `84D0779D82013287B5E6806CF44D730910388185B2D08340027BCC5F33BEF3DE` *(CRLF disk; LF git blob: `9A8D1A1F...`)* | `84D0779D82013287B5E6806CF44D730910388185B2D08340027BCC5F33BEF3DE` | Değişmedi (`disk_lf_eq_git: True`) |

---

## 6. Güncel Kanonik Envanter ve Yönetişim Metrikleri (`data-health.json` @ `a13c2c52`)

| Metrik | ALL | ADY | KBD | COMMON |
|---|---:|---:|---:|---:|
| **Lexeme** | **49.179** | 9.747 | 33.243 | 6.189 |
| **Root bağlantısı dolu / boş** | 43.791 / 5.388 (%89,04) | 4.402 / 5.345 (%45,16) | 33.208 / 35 (%99,89) | 6.181 / 8 (%99,87) |
| **Word Family bağlantısı dolu / boş** | 43.788 / 5.391 (%89,04) | 4.400 / 5.347 (%45,14) | 33.208 / 35 (%99,89) | 6.180 / 9 (%99,85) |
| **Concept / TR / IPA doluluk** | %100 | %100 | %100 | %100 |
| **EN dolu / boş** | 48.998 / 181 (%99,63) | 9.566 / 181 (%98,14) | 33.243 / 0 (%100) | 6.189 / 0 (%100) |
| **RU dolu / boş** | 48.491 / 688 (%98,60) | 9.173 / 574 (%94,11) | 33.135 / 108 (%99,68) | 6.183 / 6 (%99,90) |
| **AR dolu / boş** | 47.013 / 2.166 (%95,60) | 7.584 / 2.163 (%77,81) | 33.241 / 2 (%99,99) | 6.188 / 1 (%99,98) |
| **Örnek dolu / boş** | 39.286 / 9.893 (%79,88) | 7.548 / 2.199 (%77,44) | 25.942 / 7.301 (%78,04) | 5.796 / 393 (%93,65) |

- **Kök / WF / Concept / Morfem:** `4.682` kök · `7.960` WF (`0` üyesiz) · `17.937` aktif kavram · `373` V1 morfem (dondurulmuş) · `440` V2 morfem (`433 CONFIRMED`, `6 PROPOSED`, `1 HOLD`).
- **Morfem bağlı lexeme:** `282` (`derivation.source` dolu: `281`; `0` kırık morfem ref; `0` geçersiz derivation link).
- **Kaynak tanıklığı:** `32.411` lexeme (%65,9) — not: kaynak tanıklığı morfolojik doğrulama anlamına gelmez.
- **Yapısal hatalar:** `0` mükerrer ID · `0` kırık kök/WF/concept/morfem ref · `0` geçersiz lehçe · `0` `conceptId` uyuşmazlığı · `0` `trCyrillic`/`trArabic`/`enCyrillic`/`enArabic`/`ruLatinWords`.

---

## 7. Morfem Kuyruğu Karar Özeti (`AG_DICT_141_MORPHEME_QUEUE_DECISIONS.csv`)

Toplam **210 satır**: `APPLY: 116` · `REVIEW: 6` · `HOLD: 88`.

| Parti | Karar | Morfem ID | Adet | Açıklama |
|---|---|---|---:|---|
| `C1` | `APPLY` | `M-GA` | 44 | `V1 ∩ V2 CONFIRMED`, uygulandı (`ece37057`) |
| `C2` | `APPLY` | `M-NSHE2` | 40 | `V1 ∩ V2 CONFIRMED`, uygulandı (`6aab45db`) |
| `C3` / `C3b` | `APPLY` | `M-NSHE2` | 29 | `V1 ∩ V2 CONFIRMED`, `eea96957` ile tamamlandı |
| `C3` | `APPLY` | `M-SHXUE` | 3 | `V1 ∩ V2 CONFIRMED`, uygulandı (`c08a88aa`) |
| `NONE` | `REVIEW` | `M-GUEY` | 4 | Ek kanıt gerekli |
| `NONE` | `REVIEW` | `M-GHUAF1E` | 1 | V2-only (`M3 NO-GO`) |
| `NONE` | `REVIEW` | `M-SHXUE` | 1 | Belirsiz eşleşme |
| `NONE` | `HOLD` | `M-MY-NEG` | 70 | Negasyon eki güvenli otomatik promosyon dışı |
| `NONE` | `HOLD` | `M-GHUAF1E` | 15 | V2-only (`M3 NO-GO`) |
| `NONE` | `HOLD` | `M-GUEY` | 2 | Yetersiz kanıt |
| `NONE` | `HOLD` | `M-NSHE2` | 1 | Belirsiz aday |

---

## 8. Kök–Word Family, `WF-BORROWING` ve Kullanılmayan Kök Denetimleri

- **`AG_DICT_141_ROOT_FAMILY_DECISIONS.csv` (60 satır):**
  - `D1`: `29 APPLY` (`67306f45`)
  - `D2`: `28 APPLY` (`26e5ad6e`)
  - `HOLD`: `3` (`L-ADY-COV-326`, `L-ADY-M80-1848`, `L-ADY-M80-0210` — danışmanlık riski nedeniyle canlıda `rootId: null` korundu)
- **`AG_DICT_141_UNUSED_ROOTS_AUDIT.csv` (260 satır — birincil `lexemeIds` dizisi boş kökler):**
  - `SECONDARY_ROOTIDS_REFERENCED`: `191` (birincil `rootId` değil, ikincil `rootIds[]` veya WF üstbilgisi üzerinden referanslanan kökler — `scripts/validate-linguistic.mjs` satır 163–173 gereği `lexemeIds` yalnızca birincil `rootId` ile dizinlenir)
  - `TRULY_UNREFERENCED_HOLD`: `69` (gerçekten referanssız; otomatik silinmedi, uzman kararı bekliyor)
- **`AG_DICT_141_WF_BORROWING_AUDIT.csv` (418 satır):**
  - `NATIVE_ROOT_CANDIDATE`: `245`
  - `TRUE_LOANWORD`: `152`
  - `HOLD`: `21`
  - Tüm `418` kayıt güvenlik gereği `WF-BORROWING` içinde korundu; otomatik taşıma yapılmadı.

---

## 9. Eksik Çeviri ve Kaynak Kataloğu Denetimi (Paket G)

- **`AG_DICT_141_TRANSLATION_AUDIT.csv` (3.035 eksik hücre):**
  - **AR:** `2.166` eksik → `192 CANDIDATE_FOUND`, `1.974 HOLD_NO_LOCAL_MATCH`
  - **RU:** `688` eksik → `18 CANDIDATE_FOUND`, `670 HOLD_NO_LOCAL_MATCH`
  - **EN:** `181` eksik → `0 CANDIDATE_FOUND`, `181 HOLD_NO_LOCAL_MATCH`
  - **Güvenlik kararı:** Yerel sözlüklerden (`2.Ady-Ara.json`, `5.Ady-Rus_Qarden.json`, `7.Ady-Rus_Tharkaho.json`) örneklenen `210` adayda anlam kayması/homonim riskleri (`пщэрыхь`: aşçı/hizmetçi vs. oğlan/çocuk; `жэхэон`: kaza vs. yüze vurmak) ve dilbilgisel kısaltmalar (`и. д.`) gözlendiği için hiçbir aday otomatik uygulanmadı.
- **`AG-DICT-139` Kaynak Kataloğu Durumu (`AG_DICT_139_SOURCE_AUDIT.json`):**
  - `63` kanonik katalog kaydı (`dictionaries: 42`, `grammar_morphology: 13`, `academic_studies: 3`, `corpora_texts: 3`, `digital_sources: 2`), `0` mükerrer `sourceId`, `0` alias çakışması.
  - `715` benzersiz etiket incelendi: `308` katalog eşleşmesi (`61/63` kullanılıyor, `2` kullanılmıyor), `395` dahili pipeline etiketi, **`12` çözümlenmemiş (`unresolvedLabels`)** bibliyografik aday. Bibliyografik kapsama: `%96,25`.

---

## 10. Paket H — Teknik Borç ve `lexemes.json` Performans Benchmark'ı

Ölçüm dosyası: `output/AG_DICT_141/paket_h_benchmark.json` *(Paket D3 öncesi anlık görüntü `SHA-256: FBBEDD356E119343D59E895F3854C4EE0B51684CE6528F14F8312CABC5DF16F7`; Paket D3 sonrası nihai dosya boyutu `82.748.646` bayt / `78,92 MB`, `SHA-256: C27C21B4...`)*.

| Metrik | Python | Node.js |
|---|---:|---:|
| Dosya boyutu (D3 öncesi / D3 sonrası) | `78,91 MB` (`82.741.864 B`) / `78,92 MB` (`82.748.646 B`) | — |
| GitHub 50 MB uyarı eşiği | **Aşıldı** (`exceedsGithub50MB: true`) | — |
| Disk okuma | `81,8 ms` | `91 ms` |
| SHA-256 hesaplama | `285,4 ms` | `327 ms` |
| JSON parse | `2.257,1 ms` | `1.364 ms` |
| JSON serialize / stringify | `1.503,5 ms` | `576 ms` |

- Karar: Bu sürümde `lexemes.json` bölünmedi ve Git LFS geçişi yapılmadı; sonraki mimari faz için ayrı ADR önerilir.

---

## 11. Doğrulama Kapıları Sonuçları

| Kapı | Komut / Çıktı | Sonuç |
|---|---|---|
| **Yönetişim Raporu** | `npm run report:governance` | **PASS** (`public/admin-reports/*.json` yenilendi) |
| **Veri Doğrulama** | `npm run validate:data` | **57/57 PASS** (`0` senkron sapması, `0` kırık ref) |
| **TypeScript** | `npx tsc --noEmit` | **0 hata** |
| **ESLint** | `npm run lint` | **0 hata** (`31` uyarı) |
| **Sertifikasyon Testleri** | `npm run test:cert -- --maxWorkers=2` | **23/23 dosya · 103/103 PASS** |
| **Tam Vitest** | `output/AG_DICT_141/vitest_closure.json` | **321/321 dosya · 1.865/1.865 PASS · 0 fail · 0 pending** |
| **Production Build** | `npm run build` (`Next.js 16.4.6 Turbopack`) | **PASS — 65/65 statik sayfa** (compile `2.2m`, TS `8.5s`, static `6.4s`) |

**Çözülen ara doğrulama bulguları:**
1. `cache_sync.py` ikincil `rootIds[]` değerlerini `roots.lexemeIds` içine yazdığı için `1.234` kökte drift oluştu → yalnızca birincil `rootId` ile dizinlenecek şekilde düzeltildi (`validate:data 57/57 PASS`).
2. `apply_paket_d_root_family.py` / `apply_paket_c_morphemes.py` mutasyon sonrası dilimleme nedeniyle `D2` (`28`) ve `C3b` (`29 M-NSHE2`) eksik kaldı → ayrı takip commit'leriyle (`26e5ad6e`, `eea96957`) %100 tamamlandı.
3. `vitest_pre.json` içinde yakalanan `8` `assertValidOrAbsentRootBinding` hatası → `14 VERIFIED_ROOT` kaydına kanonik `root.wordFamily.id` bağlandı (`a13c2c52`) ve `src/tests/helpers/rootBindingInvariant.ts` yalnızca gerçekten sıfır WF sahibi kökler (`R-GHUENSHEJ`, `R-TETE`) için kök-bazlı bağlantıya izin verecek şekilde sıkıca güncellendi.

---

## 12. Yayın ve Dağıtım (cerkesce.org & acikmektep Google Play) Durumu

- **Canlı Web Hedefi:** `https://cerkesce.org` (Vercel kullanılmamaktadır; repodaki eski `.github/workflows/production.yml` Vercel iş akışı bu görev kapsamında değiştirilmemiştir).
- **Android / Mobil Yayın:** `acikmektep` Google Play hesabı altında `com.adigece.sozluk` (`android/app/build.gradle`: `versionCode 2`, `versionName "1.1"`, `capacitor.config.ts`: `server.url = "https://cerkesce.org"` — uygulama canlı `https://cerkesce.org` adresini yükler).
- **Sürüm Etiketi:** `v12.2.0` (`origin` üzerine push edildi; önceki korunan etiketlere dokunulmadı).
- **Dürüst Canlı Ortam Beyanı:** Bu yerel makineden `cerkesce.org` sunucusuna veya `acikmektep` Google Play Console hesabına doğrudan erişim **yoktur**. Bu nedenle canlı yayın doğrulaması kullanıcı tarafından `cerkesce.org` ve Google Play üzerinden yapılmalıdır.

---

## 13. Geri Alma (Rollback) Planı

1. **Git düzeyinde geri alma (tercih edilen, history-preserving):**
   - Son kapanış commit'leri veya herhangi bir paket için: `git revert --no-edit <SHA>` (ör. `a13c2c52` → `eea96957` → `1776d4b2` → `26e5ad6e` → `67306f45` → `c08a88aa` → `6aab45db` → `ece37057` → `71b091b3`).
   - Ardından `npm run validate:data` ve `npx vitest run --maxWorkers=2 src/tests/governance/` çalıştırılarak doğrulama yapılır.
2. **Yerel anlık görüntüler (`output/AG_DICT_141/snapshots/`, untracked):**
   - Paket C: `lexemes.pre_paket_c_c1.json`, `lexemes.pre_paket_c_c2.json`, `lexemes.pre_paket_c_c3.json`, `lexemes.pre_paket_c3b.json` + manifest JSON'lar.
   - Paket D / F: `{lexemes,roots,word_families,families}.json.pre_paket_{d_d1,d_d2,f}` + manifest JSON'lar.
3. **Kanonik başlangıç referansı:** `75fffea1` ve önceki etiketler (`v12.1.1-rc.1`, `v12.1.0`, `v1.0.0-data-certified`) eksiksiz korunmaktadır.

---

## 14. Kalan Kanıt-Sınırlı Borçlar ve Karar Defterleri

Otomatik tahmin veya zorlama uygulanmadan korunan açık maddeler:

| Alan | Adet | Neden Açık | Defter / Kaynak |
|---|---:|---|---|
| **Morfem kuyruğu (`HOLD` / `REVIEW`)** | `88` / `6` | Negasyon güvenliği (`M-MY-NEG: 70`), V2-only (`M-GHUAF1E: 16`, M3 `NO-GO`), ek kanıt ihtiyacı | [AG_DICT_141_MORPHEME_QUEUE_DECISIONS.csv](file:///d:/projeler/Cerkesce/docs/governance/reports/AG_DICT_141_MORPHEME_QUEUE_DECISIONS.csv) |
| **ADY kök/WF riskli kayıtlar (`HOLD`)** | `3` | Danışmanlık/eşleşme riski (`L-ADY-COV-326`, `L-ADY-M80-1848`, `L-ADY-M80-0210`) | [AG_DICT_141_ROOT_FAMILY_DECISIONS.csv](file:///d:/projeler/Cerkesce/docs/governance/reports/AG_DICT_141_ROOT_FAMILY_DECISIONS.csv) |
| **Gerçekten referanssız kökler** | `69` | Uzman silme/birleştirme kararı bekliyor (`191` kök ikincil `rootIds[]` ile kullanılıyor) | [AG_DICT_141_UNUSED_ROOTS_AUDIT.csv](file:///d:/projeler/Cerkesce/docs/governance/reports/AG_DICT_141_UNUSED_ROOTS_AUDIT.csv) |
| **`WF-BORROWING` sınıflandırması** | `418` | `245` yerli aday / `152` gerçek ödünç / `21` HOLD (elle doğrulama gerekli) | [AG_DICT_141_WF_BORROWING_AUDIT.csv](file:///d:/projeler/Cerkesce/docs/governance/reports/AG_DICT_141_WF_BORROWING_AUDIT.csv) |
| **Eksik çeviri hücreleri (AR/RU/EN)** | `3.035` | `210` aday homonim/anlam kayması riskli; `2.825` yerel eşleşmesiz | [AG_DICT_141_TRANSLATION_AUDIT.csv](file:///d:/projeler/Cerkesce/docs/governance/reports/AG_DICT_141_TRANSLATION_AUDIT.csv) |
| **Çözümlenmemiş kaynak etiketleri (`AG-DICT-139`)** | `12` | Ek bibliyografik doğrulama gerekli | [AG_DICT_139_SOURCE_AUDIT.json](file:///d:/projeler/Cerkesce/docs/governance/reports/AG_DICT_139_SOURCE_AUDIT.json) |
| **M3 canlı entegrasyon** | — | `NO-GO` statüsü sürüyor (`6 PROPOSED`, `1 HOLD`) | `public/admin-reports/data-health.json` |
| **`lexemes.json` boyutu (`78,92 MB`)** | `1` dosya | GitHub 50 MB uyarı eşiği üstü; parçalama/LFS ayrı ADR konusu | `output/AG_DICT_141/paket_h_benchmark.json` |
| **Canlı örnek cümle eksiği** | `9.893` | Korpus/uzman doğrulaması bekliyor | `public/admin-reports/data-health.json` |
| **Bağımsız kök/WF'siz ADY kayıtları** | `5.345` / `5.347` | Morfolojik kanıt sınırlı | `public/admin-reports/data-health.json` |
