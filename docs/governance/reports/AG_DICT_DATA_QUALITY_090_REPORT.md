# AG-DICT-DATA-QUALITY-090 — Nihai Veri Kalitesi Raporu

**Tarih:** 2026-12-27
**Dal:** `main`
**Başlangıç HEAD:** `5c3ce5a3f48009d48ca9af169c933226355bd25b`
**Son Uygulama/Rapor Commit'i (bu rapor öncesi):** `5e283380` (`AG-DICT-DATA-QUALITY-090 Batch 4 report`)
**Sertifikalı Etiket:** `v1.0.0-data-certified` → `26757bbe3caf11bd5774400e226c9e9852c3a6ce` (değiştirilmedi)

---

## 1. Başlangıç → Bitiş Sayıları (7 Denetim Alanı)

| Alan | Başlangıç (`5c3ce5a3`) | Bitiş | Delta | Durum |
|---|---:|---:|---:|---|
| Concept alan uyuşmazlığı (`conceptFieldMismatch`) | 215 | **0** | −215 | **Batch 1** (`LEGACY_FIELD`) |
| Kullanılmayan kök (`unusedRoots`) | 2 | **0** | −2 | **Batch 2** (`CONFIRMED_ERROR`) |
| Kullanılmayan kelime ailesi (`unusedWordFamilies`) | 1 | **0** | −1 | **Batch 2** (`CONFIRMED_ERROR`) |
| Mükerrer biçim grubu (`formDuplicateGroups`, exact-case) | 65 (139 kayıt) | **65** (139 kayıt) | 0 | `VALID_VARIANT` / silme onayı bekleyen 2 botanik kayıt |
| Eksik İngilizce karşılık (`enEmpty`, ADY) | 102 | **102** | 0 | 3 yerel eşleşme eşsesli/çelişkili olduğu için reddedildi |
| Eksik Rusça karşılık (`ruEmpty`) | 630 | **615** | −15 | **Batch 3** (`MISSING_TRANSLATION` → dolduruldu) |
| Eksik Arapça karşılık (`arEmpty`) | 1.880 | **1.842** | −38 | **Batch 4** (`MISSING_TRANSLATION` → dolduruldu) |

**Toplam kanonik düzeltme:** `215 + 3 + 15 + 38` = **271** kayıt (silinen lexeme: **0**, `48.729` korundu).
**Kanonik sayımlar:** `lexemes: 48.729` (`KBD: 33.242 · ADY: 9.292 · COMMON: 6.195`) · `roots: 4.671` · `word_families: 7.949` · `families: 7.949`.

---

## 2. 6-Sınıflı Dağılım Özeti

| Sınıf | Adet / Grup | Kapsam |
|---|---|---|
| `LEGACY_FIELD` | **215** kayıt | `concept != conceptId` olan 215 kaydın tamamı (Batch 1'de hizalandı; gerçek anlamsal `conceptId` hatası: `0`) |
| `CONFIRMED_ERROR` | **3** silinen + **2** hold | `R-PSHCHTE`, `R-KOMANDIROVK`, `WF-PSHCHTE` (Batch 2'de temizlendi) + 2 botanik mükerrer adayı (`L-BITKI-00223`, `L-BITKI-00234` — silme onayı bekliyor) |
| `MISSING_TRANSLATION` | **53** çözüldü / **2.559** açık | +15 ADY→RU (Batch 3), +38 ADY→AR (Batch 4); kalan: `102 EN`, `615 RU`, `1.842 AR` |
| `VALID_VARIANT` | **60** grup | 32 aynı-lehçe farklı kavram + 28+ farklı-lehçe farklı kavram gerçek eşsesli/varyant grupları (korundu) |
| `UNRESOLVED` | **3** çapraz-lehçe grup + **2** botanik grup + kalan eksikler | `ӏудэ` (`L-UDE` / `L-ADY-UDE`), `жэхампхъэ` (`L-BITKI-00076` / `L-HAKUNOV-PLANT-023`), `жэхампхъэфо` (`L-BITKI-00077` / `L-HAKUNOV-PLANT-024`), `шей` (`L-SHEY` / `L-BITKI-00223`), `щай` (`L-SHCHAY` / `L-BITKI-00234`) |
| `ALREADY_FIXED` | **0** | Önceden kapatılan `085A–089` görevleri yeniden açılmadı |

---

## 3. Düzeltilen Kayıtlar ve ID'leri

- **Batch 1 (`4e505aeb` — 215 kayıt, `LEGACY_FIELD`):** Tam liste `storage/ag_dict_data_quality_090/batch1_concept_legacy_215.json` dosyasında kayıtlıdır. Örnekler: `L-UN` → `HOUSE`, `L-ESEP` → `CALCULATION`, `ADY-109-0100` → `SUITABLE`, `L-ZHEUAPETYN` → `ANSWER`.
- **Batch 2 (`468c8a29` — 3 kayıt, `CONFIRMED_ERROR`):** `R-PSHCHTE`, `R-KOMANDIROVK` (`roots.json`), `WF-PSHCHTE` (`word_families.json` ve `families.json`). Ayrıca 20 sabit sayaçlı regresyon testi `4673/7950` → `4671/7949` olarak eşitlendi.
- **Batch 3 (`8dea5fbd` — 15 kayıt, ADY→RU):** `ADY-110-0055`, `ADY-110-0092`, `ADY-110-0191`, `ADY-110-0211`, `ADY-110-0221`, `ADY-110-0294`, `ADY-110-0457`, `ADY-110-0503`, `ADY-110-0532`, `ADY-110-0711`, `ADY-110-0725`, `ADY-110-0731`, `ADY-110-0772`, `ADY-110-0810`, `ADY-110-0839` (`7.Ady-Rus_Tharkaho.json`, `30.Ady-Rus_ThreeVolumes.json`, `33.Ady-Rus-1960.json`).
- **Batch 4 (`f5e44752` — 38 kayıt, ADY→AR):** `L-ADY-COV-278`, `L-ADY-COV-279`, `L-ADY-COV-288`, `L-ADY-COV-290`, `L-ADY-COV-297`, `L-ADY-COV-304`, `L-ADY-COV-309`, `L-ADY-COV-327`, `L-ADY-COV-360`, `L-ADY-M75-005` (anlam II: `مائة`), `L-ADY-M75-028`, `L-ADY-M75-070`, `L-ADY-M75-085`, `L-ADY-M75-161`, `L-ADY-M75-176`, `L-ADY-M75-214`, `L-ADY-M75-262`, `L-ADY-M75-270`, `L-ADY-M75-286`, `L-ADY-M75-327`, `L-ADY-B76-027`, `L-ADY-B76-051`, `L-ADY-B76-072`, `L-ADY-M77-002`, `L-ADY-M77-026`, `L-ADY-M77-027`, `L-ADY-M77-091`, `L-ADY-M77-128`, `L-ADY-M79-021`, `L-ADY-M79-022`, `L-ADY-M79-033`, `L-ADY-M79-148`, `L-ADY-M80-0040`, `L-ADY-M80-0047`, `L-ADY-M80-0053`, `L-ADY-M80-0067`, `L-ADY-M80-0073`, `L-ADY-M80-0112` (`2.Ady-Ara.json`, Lash 2013).

---

## 4. Değiştirilmeyen Geçerli Varyantlar ve Reddedilen Adaylar

- **Mükerrer biçim grupları (`65` exact-case / `67` case-insensitive):** Gerçek eşsesliler ve çapraz lehçe varyantları korundu (`0` birleştirme, `0` silme).
  - İki botanik çift (`шей`: `L-SHEY` / `L-BITKI-00223`, `щай`: `L-SHCHAY` / `L-BITKI-00234`) aynı lehçe/POS/kavrama (`COMMON/noun/TEA`) sahip olup `L-BITKI-*` kayıtları şüpheli `R-GU`/`WF-BORROWING` bağı taşımaktadır; açık silme onayı verilmediğinden `UNRESOLVED_DELETION_HOLD` olarak korundu.
  - Üç çapraz-lehçe çift (`ӏудэ`, `жэхампхъэ`, `жэхампхъэфо`) lehçe ayrımı nedeniyle korundu.
- **Reddedilen ADY→EN yerel sözlük eşleşmeleri (3/3):**
  - `ADY-109-0155` (`Ӏиманцыз`, TR `imansız, ahlaksız`) → `3.Ady-En.json` `"crafty"` (anlam uyuşmazlığı).
  - `ADY-110-0033` (`баӀо`, TR `fazla`) → `4.Ady-En_Adam.json` `"chatty, talkative"` (eşsesli / anlam uyuşmazlığı).
  - `ADY-AIG-0003` (`гумах`, TR `yufka yürekli, yumuşak kalpli`) → `3.Ady-En.json` `"craven"` (anlam uyuşmazlığı).
- **Reddedilen KBD→RU yerel sözlük eşleşmeleri (2/2):**
  - `L-ZEKHESHCH1ENYGE` (`зэхэщӀэныгъэ`) → `5.Ady-Rus_Qarden.json` `"и. д. разведение"` (anlam uyuşmazlığı).
  - `L-K1ERYGEPSHCH1A` (`кӀэрыгъэпщӀа`) → `5.Ady-Rus_Qarden.json` `"прич. приклеенный"` (anlam uyuşmazlığı).
- **Çeviri kanıt izlenebilirliği:** Tüm uygulanan CSV/JSON dökümleri `storage/ag_dict_data_quality_090/` altında; yedekler `storage/backups/ag_dict_data_quality_090/` altında saklanmıştır.

---

## 5. Kanonik JSON SHA-256 (Önce → Sonra)

| Dosya | Önce (`5c3ce5a3`) | Sonra | Durum |
|---|---|---|---|
| `lexemes.json` | `CECDA1328AC4FA3E1015EDB5933CE18161313BB59F5ED19C444BEC56E5FFADF8` | `BFF8BFA5F79CA6D5684B914785698F4EB9EC15003AF4BFEFFD81C70F979A6E45` | Güncellendi (B1/B3/B4) |
| `roots.json` | `98890714A80A28BB4BB6B41183C7563D74A4DDB8C6025EDD677E945185C45B74` | `4A19F755A617994B7AC7F6260C5F7A60AD93F2795B8E3329FF3474ECD1B41023` | Güncellendi (B2) |
| `word_families.json` | `800A8E913B8C502D5FFE356BB163A5917F2198C682BB6A9C33DF9D71B0F76BA7` | `E168D057547B88F7895908C150A0ED811585C96691BB805622318E5E8622ABFC` | Güncellendi (B2) |
| `families.json` | `0D9E4C149A50F32B7913B1ED7DF50C69E6E361E895237AE6BF8BF0582C486060` | `F050922AB1FBFBFA819193B950E370D37C6456CCD3CEB81A7B476A609B8DBC90` | Güncellendi (B2) |
| `concepts.json` | `F70E08BAD7E69E43EF1B26E79016E8FDECDE61DA1E65E15F4B3A667679ADB03C` | `F70E08BAD7E69E43EF1B26E79016E8FDECDE61DA1E65E15F4B3A667679ADB03C` | Değişmedi |
| `morphemes.json` | `A5F976FDAD550AAC1B31102B2582451C554CEC08FA36696A344F7A094BEB9B3C` | `A5F976FDAD550AAC1B31102B2582451C554CEC08FA36696A344F7A094BEB9B3C` | Değişmedi |
| `morphemes_v2.json` | `6199BC1CA2B35E3C2DFC6A82934DAA2EB2B55F2376E1381FEB60737A00DCD277` | `6199BC1CA2B35E3C2DFC6A82934DAA2EB2B55F2376E1381FEB60737A00DCD277` | Değişmedi |

---

## 6. Doğrulama ve Test Sonuçları

| Kontrol | Sonuç |
|---|---|
| `git diff --check 5c3ce5a3..HEAD` | **CLEAN** (0 hata) |
| `npx tsc --noEmit` | **0 hata** |
| `npm run validate:data` | **57/57 PASS** |
| `npm run test:cert -- --maxWorkers=2` | **23/23 dosya · 103/103 test PASS** (`47.97s`) |
| Tam Vitest tek koşu (`npx vitest run --maxWorkers=2`) | **296/296 dosya · 1.686/1.686 test PASS** (`568.06s`, 0 hata) |
| `npm run build` | **65/65 rota PASS** (`3m42s`) |

---

## 7. Commit SHA Listesi (`5c3ce5a3` → `5e283380` + nihai rapor)

| Sıra | Commit SHA | Parent SHA | Açıklama |
|---|---|---|---|
| 1 | `4e505aeb` | `5c3ce5a3` | Batch 1: 215 legacy `concept` → `conceptId` hizalaması + `DataQuality090.test.ts` |
| 2 | `5c3528bc` | `4e505aeb` | Batch 1 raporu |
| 3 | `468c8a29` | `5c3528bc` | Batch 2: `R-PSHCHTE`, `R-KOMANDIROVK`, `WF-PSHCHTE` temizliği + 20 baz sayaç testi |
| 4 | `db69d8c2` | `468c8a29` | Batch 2 raporu |
| 5 | `8dea5fbd` | `db69d8c2` | Batch 3: 15 kaynak doğrulamalı ADY→RU çeviri |
| 6 | `7717719d` | `8dea5fbd` | Batch 3 raporu |
| 7 | `f5e44752` | `7717719d` | Batch 4: 38 kaynak doğrulamalı ADY→AR çeviri |
| 8 | `5e283380` | `f5e44752` | Batch 4 raporu |
| 9 | *(bu rapor commit'i)* | `5e283380` | `AG_DICT_DATA_QUALITY_090_REPORT.md` |

---

## 8. Push Durumu

- Tüm zorunlu kapılar (`tsc`, `validate:data`, `test:cert`, tek koşu tam Vitest `296/296`, `npm run build`, `git diff --check`) **PASS** verdiği için `origin/main` dalına normal fast-forward push gerçekleştirilir. Force push veya rebase yapılmamıştır.

---

## 9. Açık Kalan Gerçek Sorunlar

1. **2 botanik mükerrer adayı (`UNRESOLVED_DELETION_HOLD`):** `L-BITKI-00223` (`шей`) ve `L-BITKI-00234` (`щай`) şüpheli `R-GU`/`WF-BORROWING` köküyle `COMMON/noun/TEA` altında duruyor; açık silme onayı bekliyor.
2. **Kalan eksik çeviriler:** `102 EN` (ADY), `615 RU` (`ADY/KBD/COMMON`), `1.842 AR` (ağırlıklı ADY). Mevcut yerel sözlüklerde anlam doğrulamalı başka yüksek güvenli tekil aday kalmadı; harici kaynak / uzman incelemesi gerekir.
3. **Diğer açık mimari kararlar (değiştirilmedi):** M3 canlı entegrasyon **`NO-GO`** (MSD-7 `14 PROPOSED` + `1 HOLD R-GE`), GRAPH-001F karantina kenarları ve çalışma ağacındaki 4 dokunulmamış yerel öğe (`src/components/Footer.tsx`, `docs/MSD7_Review5_Karar_Eki.docx`, `output/`, `scripts/ocr_all_circassian_pdfs.py`).
