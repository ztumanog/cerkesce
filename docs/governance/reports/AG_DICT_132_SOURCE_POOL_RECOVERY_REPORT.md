# AG-DICT-132 — Kaynak Havuzu Kurtarma, ADY Genişletme ve Morfoloji Entegrasyonu Raporu

**Tarih:** 2026-12-28
**Durum:** **`READY_TO_HANDOFF` (`PAUSED_SAFE`)** — `HEAD 7c7c997d` canonical durumuna göre salt-okunur yeniden denetlendi; kanonik yazım yasağına eksiksiz uyuldu ve Metoş devir paketi hazırlandı.
**M3 Canlı Entegrasyon:** **`NO-GO`** (korundu)
**Sertifikalı Veri Etiketi:** `v1.0.0-data-certified` → `26757bbe3caf11bd5774400e226c9e9852c3a6ce` (dokunulmadı)
**Önceki Kapanış Commit'leri:** `9868b3ea`, `5ee47b11`, `e7283bec`, `6eef190f`, `acd86c64`, `6e7d94b9` (43 Root/WF bağlantısı) · `15cc7002` (`AG-DICT-133` kapanış raporu) · `7939db48` (ilk `PAUSED_SAFE` teslimatı)
**Metoş Devir Paketi:** [AG_DICT_132_METOS_HANDOFF_PACKAGE.md](AG_DICT_132_METOS_HANDOFF_PACKAGE.md)

---

## 1. Güncel Canonical Referans (`HEAD 7c7c997d`) ve Yazma Yasağı Uyumu

Metoş'un `7c7c997d` commit'i (`fix(data): bind 1355 rootless ADY lexemes via dialect variant match`) güncel canonical referans olarak kabul edildi. **`lexemes.json`, `roots.json`, `word_families.json` ve `families.json` dosyalarına hiçbir şekilde dokunulmadı** (SHA-256 değerleri birebir korundu):

| Metrik | Önceki (`49.044` / `501b8a82` öncesi) | Güncel (`7c7c997d`) |
|---|---:|---:|
| Toplam Lexeme | `49.044` (`KBD: 33.243 · ADY: 9.612 · COMMON: 6.189`) | **`49.044`** (`KBD: 33.243 · ADY: 9.612 · COMMON: 6.189`) |
| Root / WordFamily / Family | `4.682` / `7.969` / `7.969` | **`4.682` / `7.970` / `7.970`** |
| Aktif Concept | `17.916` | **`17.916`** |
| Köksüz Lexeme (`rootId` boş) | `7.108` (`ADY: 7.062`) | **`5.753`** (`ADY: 5.708 · KBD: 37 · COMMON: 8`) |
| Ailesiz Lexeme (`wordFamilyId` boş) | `7.109` (`ADY: 7.063`) | **`5.754`** (`ADY: 5.709 · KBD: 37 · COMMON: 8`) |
| Root–Family farkı (`lexeme.rootId !== wf.rootId`) | — | `73` (bilinçli farklara dokunulmadı) |

---

## 2. Aşama A — Kaynak Havuzu Envanteri (Yeniden Tarama Yok)

Önceki `Circassian Disk Scan and Dictionary` çıktısı (`output/adigabze_harvest_20261226/deliverables/disk_adigabze_dictionary.sqlite` ve `comparison_metrics.json`) salt-okunur olarak yeniden kullanıldı:

| Metrik | Değer |
|---|---:|
| Ham taranan satır | `2.147.042` |
| Dışlanan KBD ham satır | `942.789` |
| Dışlanan benzersiz KBD anahtarı | `176.978` |
| `disk_adigabze_dictionary.sqlite` ADY/COMMON benzersiz kayıt | `275.842` (`ADY: 257.720`, `COMMON: 18.122`) |
| Toplam benzersiz disk anahtarı (ADY/COMMON + KBD) | `452.820` |
| Kaynak katmanı: `tier2_ref_dict` | `147.182` |
| Kaynak katmanı: `tier3_external_structured` | `117.538` |
| Kaynak katmanı: `tier3_candidate_list` | `1` |
| Kaynak katmanı: `tier4_extracted_doc` | `11.121` |

---

## 3. Aşama B–C — 6 Sınıflı Çift Yönlü Eşleştirme (`lexemes.json` = `49.044`)

| Sınıf | Satır | Benzersiz Biçim |
|---|---:|---:|
| `EXACT` | `22.454` | `22.454` |
| `NORMALIZED` | `12.608` | `12.394` |
| `MORPHOLOGICAL` | `10.501` | `10.479` |
| `DIALECT_CANDIDATE` | `1.451` | `1.411` |
| `NEW_LEXEME_CANDIDATE` (katı doğrulamalı, `7c7c997d` çakışmasız) | `55` | `55` |
| `HOLD` | `228.816` | `227.784` |

---

## 4. `7c7c997d` Yeniden Denetim & Devir Özeti

- **Mükerrerlik / Çakışma:** `55` `IMPORT` kaydında **`0` ID**, **`0` form** ve **`0` pasif Concept** çakışması doğrulandı. `14` `HOLD` kaydı hâlâ canonical'da yok ve `HOLD` olarak korundu.
- **Morfoloji Ön Kontrolü (`morphology_check.ts`):** `Checked 55 forms; non-verb with affixes=0; with canonicalRootCandidates=6`.
- **`COMMON` Eşdeğer Güncellemesi:** Önceki `KBD`-yalnız taramada eşdeğeri boş kalan `7` kayıt `COMMON` eşdeğerleriyle (`арымэ↔арамэ`, `гъунджэ↔гъуджэ`, `гъэбэгъон↔гъэбэгъуэн`, `гые↔гие`, `псыӀушъу↔псыӀуфэ`, `шӀугъэ↔фӀыгъэ` kognat; `шъыпкъэмкӀэ↔пэжу` non-kognat engelli) güncellendi; `шъыпкъэныгъ` ise yalnızca kognat `L-SHCHYPKQENYGHE: щыпкъэныгъэ` ile eşlendi.
- **Metoş Devir Sınıflandırması (`AG_DICT_132_SOURCE_POOL_DECISIONS.csv`):**
  - `COGNATE_ROOT_CANDIDATE_FOR_METOS`: **`20`** (Batch 2 fonolojik kognat adayları)
  - `MORPH_ROOT_CANDIDATE_FOR_METOS`: **`1`** (`L-ADY-132-0007 къэсысын → R-SYS_2`)
  - `BLOCKED_RULE7_R_GU`: **`1`** (`L-ADY-132-0033 кушъхьаӀыгъ` — `R-GU` engelli)
  - `BLOCKED_RULE6_NON_COGNATE`: **`3`** (`кӀосагъэ`, `лъымыӀэс`, `шъыпкъэмкӀэ`)
  - `HOLD_ROOT_FOR_METOS_REVIEW`: **`9`** (`къуаджэ`, `къоджэдэс`, `гъэшӀожьын`, `къэгубжын`, `мыӀупкӀ`, `ныожъы`, `осэнчъ`, `Ӏущэ`, `зэхэшӀыкӀыныгъэ`)
  - `UNLINKED_INDEPENDENT_ADY`: **`21`** (Batch 1 kalan; `L-ADY-132-0008 къэущыжьын` için `R-ZH` yanlış bölünme notu düşüldü)
  - `HOLD_NOT_IMPORTED`: **`14`**

Tam kanonik devir tablosu ve uygulama etkisi için bkz. [AG_DICT_132_METOS_HANDOFF_PACKAGE.md](AG_DICT_132_METOS_HANDOFF_PACKAGE.md).

---

## 5. Uygulamaya Hazır Partiler (Değişmeyen Kapsam)

| Parti | Dosya | Kayıt | Kaynaklı `ar` | `ar` Yok | Beklenen Toplam |
|---|---|---:|---:|---:|---:|
| Batch 1 (`STRICT_NEW`) | `output/AG_DICT_132_RECOVERY/batch1_strict_new.json` | `22` (`L-ADY-132-0001..0022`) | `6` | `16` | `49.044 → 49.066` (`ADY: 9.634`) |
| Batch 2 (`DV_COMPANION`) | `output/AG_DICT_132_RECOVERY/batch2_dv_companion.json` | `33` (`L-ADY-132-0023..0055`) | `7` | `26` | `49.066 → 49.099` (`ADY: 9.667`) |
| **Toplam `IMPORT`** | `AG_DICT_132_SOURCE_POOL_DECISIONS.csv` | **`55`** | **`13`** | **`42`** | **`49.099` (`ADY: 9.667`)** |
| **Açık `HOLD`** | `AG_DICT_132_SOURCE_POOL_DECISIONS.csv` | **`14`** | — | — | Değişmez |
