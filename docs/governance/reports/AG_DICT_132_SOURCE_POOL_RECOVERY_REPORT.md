# AG-DICT-132 — Kaynak Havuzu Kurtarma, ADY Genişletme ve Morfoloji Entegrasyonu Raporu

**Tarih:** 2026-12-28
**Durum:** **`PAUSED_SAFE` (`READY_TO_APPLY`)** — Aşama A–D ve uygulama paketleri tamamlandı; kanonik yazım Metoş'un aktif commit'lenmemiş değişiklikleri nedeniyle güvenli biçimde bekletildi.
**M3 Canlı Entegrasyon:** **`NO-GO`** (korundu)
**Sertifikalı Veri Etiketi:** `v1.0.0-data-certified` → `26757bbe3caf11bd5774400e226c9e9852c3a6ce` (dokunulmadı)
**Önceki Kapanış Commit'leri:** `9868b3ea`, `5ee47b11`, `e7283bec`, `6eef190f`, `acd86c64`, `6e7d94b9` (43 Root/WF bağlantısı) · `15cc7002` (`AG-DICT-133` kapanış raporu)

---

## 1. `PAUSED_SAFE` Gerekçesi (Paralel Oturum Sahipliği)

Adım 2 kanonik yazım kapısı sırasında `public/data/linguistic/` altında Metoş'a ait commit'lenmemiş aktif değişiklikler tespit edildi (`501b8a82` sonrası `22:30–22:34` zaman damgalı):

- `M public/data/linguistic/families.json`
- `M public/data/linguistic/lexemes.json`
- `M public/data/linguistic/roots.json`
- `M public/data/linguistic/word_families.json`

`AG-DICT-118` paralel oturum güvenliği kuralları gereğince kanonik dosyalara ve `public/admin-reports/*.json` çıktısına dokunulmadı. Metoş ilgili commit'i tamamlayıp çalışma ağacı temizlendiğinde aşağıdaki 2 tersine çevrilebilir parti doğrudan uygulanmaya hazırdır.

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

Normalizasyon yalnızca eşleştirme katmanında uygulandı (`Ӏ`/`ӏ`/`і`/`1` palochka birleştirme, küçük harf, kenar noktalama temizliği); kanonik biçimler değiştirilmedi ve ADY/KBD birleştirilmedi.

| Sınıf | Satır | Benzersiz Biçim |
|---|---:|---:|
| `EXACT` | `22.454` | `22.454` |
| `NORMALIZED` | `12.608` | `12.394` |
| `MORPHOLOGICAL` | `10.501` | `10.479` |
| `DIALECT_CANDIDATE` | `1.451` | `1.411` |
| `NEW_LEXEME_CANDIDATE` (katı doğrulamalı, uygulamaya hazır) | `55` | `55` |
| `HOLD` | `228.816` | `227.784` |

---

## 4. Aşama D — Morfoloji Motoru Ön Kontrolü & Root/WF Durumu

- Gerçek TypeScript `MorphologyAnalyzer` (`output/AG_DICT_132_RECOVERY/morphology_check.ts`) hazır **55** ADY adayın tamamı üzerinde çalıştırıldı:
  - Çekimli fiil dışı ek sızıntısı: **`0`** (`non-verb with affixes=0`)
  - Kanonik kök adayı bulunan kayıt: **`6`** (`R-SYS_2`, `R-ZH`, `R-LHEGHU`, `R-GHU`, `R-SHKH`, `R-SHE` — `R-ZH` ve `R-SHE` ek/kök yanlış bölünme riski taşıdığı için **otomatik bağlanmadı**, `ADR-ROOTS-007` uyarınca bağımsız ADY olarak korundu).
- Güncel kanonik Root / WordFamily eksikliği (önceki `AG-DICT-132` partilerindeki `43` bağlantının ardından: `9868b3ea..6eef190f`):
  - `lexemes.json`: **`49.044`** (`KBD: 33.243 · ADY: 9.612 · COMMON: 6.189`)
  - `roots.json`: **`4.682`** · `word_families.json`: **`7.969`** · aktif kavram: **`17.916`**
  - Eksik `rootId`: `7.150 → 7.108` (`ADY: 7.062 · KBD: 37 · COMMON: 9`)
  - Eksik `wordFamilyId`: `7.152 → 7.109` (`ADY: 7.063 · KBD: 37 · COMMON: 9`)

---

## 5. Uygulamaya Hazır Partiler ve Karar Tablosu (`AG_DICT_132_SOURCE_POOL_DECISIONS.csv`)

Her kayıt `>=2` gerçek yayımlanmış saf-ADY sözlükten doğrulandı (`TUM`, `corpus:`, `cefr-`, `Kitaplar/`, `wordlist` iç ayna etiketleri `sources` alanından temizlendi); KBD kaynakları/ortografisi (`кхъ`, `щӀ`, `фӀ`, `кӀуэ`, `гъуэ`, `къуэ`, `хъуэ`, `тӀуэ`, `пӀуэ`, `Ӏуэ`) sıfır; `tr`/`en`/`ru` temiz; `ar` yalnızca kanıtlı ve temiz Arap alfabesi varsa eklendi; IPA deterministik `convert_ady_ipa` (`alphabet-ady-016`) ile üretildi.

| Parti | Dosya | Kayıt | Kaynaklı `ar` | `ar` Yok (uydurulmadı) | Beklenen Toplam |
|---|---|---:|---:|---:|---:|
| Batch 1 (`STRICT_NEW`, sıfır örtüşme) | `output/AG_DICT_132_RECOVERY/batch1_strict_new.json` | `22` (`L-ADY-132-0001..0022`) | `6` | `16` | `49.044 → 49.066` (`ADY: 9.634`) |
| Batch 2 (`DV_COMPANION`, KBD `dialectVariants.adyghe` eşdeğeri) | `output/AG_DICT_132_RECOVERY/batch2_dv_companion.json` | `33` (`L-ADY-132-0023..0055`) | `7` | `26` | `49.066 → 49.099` (`ADY: 9.667`) |
| **Toplam `IMPORT`** | `AG_DICT_132_SOURCE_POOL_DECISIONS.csv` | **`55`** | **`13`** | **`42`** | **`49.099` (`ADY: 9.667`)** |
| **Açık `HOLD`** | `AG_DICT_132_SOURCE_POOL_DECISIONS.csv` | **`14`** | — | — | Değişmez |

> `къыхэгъэшъхьэфыкӀын`, yalnızca tek gerçek sözlük (`Одэжьдэкъо (1960)` + `cefr-envanter` CSV) ile desteklendiği için Batch 2'den `HOLD` listesine alındı (`56/13 → 55/14`).

---

## 6. Çalışma Ağacı Temizlendiğinde Tek Komutluk Devam Adımları

1. `git fetch origin main --quiet && git pull --ff-only origin main`
2. `git status --short public/data/linguistic` boş ve `storage/locks` boş olduğunu doğrula.
3. `python output/AG_DICT_132_RECOVERY/apply_batch.py --batch output/AG_DICT_132_RECOVERY/batch1_strict_new.json --task-id AG-DICT-132` → `npm run validate:data` → commit & push.
4. `python output/AG_DICT_132_RECOVERY/apply_batch.py --batch output/AG_DICT_132_RECOVERY/batch2_dv_companion.json --task-id AG-DICT-132` → `npm run validate:data` → commit & push.
5. `npm run report:governance`, 37 test dosyasında `49044 → 49099` / `9612 → 9667` ve `DataQuality090.test.ts` `arEmpty` (`2044 → 2086`, diğer commit'ler değişmediyse) güncellemeleri, `src/tests/governance/AdyDiskPoolRecovery132.test.ts` eklenmesi ve sıralı kapılar (`validate:data`, `tsc --noEmit`, `lint`, `test:cert -- --maxWorkers=2`, `npx vitest run --maxWorkers=2`, `npm run build`).
