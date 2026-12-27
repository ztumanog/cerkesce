# AG-DICT-AMALTUS-EVIDENCE-104 — Nihai Salt-Okunur Kanıt ve Öneri Denetim Raporu

**Tarih:** 2026-12-27
**Mod:** **STRICT READ-ONLY** (`0` kanonik JSON değişikliği, `0` morfem ekleme/silme)
**Taban Commit:** `c57e65e9ece166bc98b7d0bb0d8dad084c0bdecf` (`101` ve `102` CLOSED, yeniden açılmadı; `103` başlatılmadı)
**M3 Canlı Entegrasyon:** **`NO-GO`** (değiştirilmedi)

---

## Yönetici Özeti

| Denetim Ekseni | Kapsam | Kayıt Bazlı CSV | Nihai Hüküm |
|---|---:|---|---|
| **1. 097 `230 / 548` `DIRECT` Farkı & `41` Şüpheli** | `782` | [`AG_DICT_AMALTUS_EVIDENCE_104_097_AUDIT.csv`](AG_DICT_AMALTUS_EVIDENCE_104_097_AUDIT.csv) | `MT_097` (`548` `DIRECT`) **şişirilmiş ve güvenilmezdir** (`+327` fazla `DIRECT`, `61` normalize / `26` tüm-anahtar eksik, `8` TOC/dizin). `AG_097` (`230` `DIRECT`) çok daha sıkıdır ancak `хь→хъ` normalizasyon hatası ve `5` TOC/ön sayfa eşleşmesi nedeniyle **insan doğrulaması gerektirir**. |
| **2. Metoş `34 + 12 = 46` V2 Önerisi vs `435` V2** | `46` | [`AG_DICT_AMALTUS_EVIDENCE_104_V2_PROPOSALS_46.csv`](AG_DICT_AMALTUS_EVIDENCE_104_V2_PROPOSALS_46.csv) | **Şu an `0` kayıt eklenebilir.** `46/46` MSD-1.1 şema blokajı, `5` taban-ID fonemik çakışması (`M-ZHE2`, `M-K1U2`, `M-LY2`, `M-BZHY2`, `M-ZHY2`), `2` geçersiz `dialectScope: "common"` ve `EK12`'de `0` güvenli M3 eki. Şema + basılı sayfa sonrası aday yalnızca **`3` sonek** (`M-GHEY`, `M-GHYM`, `M-XXE`). |
| **3. 099'da Eklenen `37` Amaltus Morfemi** | `37` | [`AG_DICT_AMALTUS_EVIDENCE_104_099_37_AUDIT.csv`](AG_DICT_AMALTUS_EVIDENCE_104_099_37_AUDIT.csv) | **`37/37` çift yönlü provenans senkronu `OK`**, **`36/36` eşlenen korpus sayfası `YES`**, `0` kaynak/sayfa kırığı. Tek açık şema borcu: **`18` `compound_prefix` kaydında eksik `components` dizisi**. |

---

## 1. 097 `230 / 548` `DIRECT` Farkı ve Şüpheli Eşleşmeler (`782` Satır)

### 1.1 `AG_097` × `MT_097` Çapraz Tablo (`782` Ortak Biçim)

| `AG_097` Sınıfı | `MT_097` Sınıfı | Adet | Yorum |
|---|---|---:|---|
| `DIRECT_MORPHOLOGICAL_EVIDENCE` | `DIRECT_MORPHOLOGICAL_EVIDENCE` | **`221`** | Ortak `DIRECT` (alttaki alıntı/TOC kontrolüne tabi) |
| `MORPHOLOGICAL_EXAMPLE` | `DIRECT_MORPHOLOGICAL_EVIDENCE` | **`309`** | `MT_097` şişirmesi (örnek geçişi `DIRECT` sayılmış) |
| `LEXICAL_OCCURRENCE` | `DIRECT_MORPHOLOGICAL_EVIDENCE` | **`10`** | `MT_097` şişirmesi (sözcüksel geçiş `DIRECT` sayılmış) |
| `CONFLICTING` | `DIRECT_MORPHOLOGICAL_EVIDENCE` | **`8`** | `MT_097` şişirmesi (`AG_097`'de `гь→гъ` / ADY çelişkisi) |
| `DIRECT_MORPHOLOGICAL_EVIDENCE` | `MORPHOLOGICAL_EXAMPLE` | `9` | `AG_097`-only `DIRECT` |
| `MORPHOLOGICAL_EXAMPLE` | `MORPHOLOGICAL_EXAMPLE` | `178` | Ortak örnek sınıfı |
| `MORPHOLOGICAL_EXAMPLE` | `NOT_FOUND` | `30` | `MT_097` taramasında kaçmış |
| `LEXICAL_OCCURRENCE` | `MORPHOLOGICAL_EXAMPLE` | `11` | `MT_097` yükseltmesi |
| `MORPHOLOGICAL_EXAMPLE` | `LEXICAL_OCCURRENCE` | `4` | Düşük kanıt |
| `MORPHOLOGICAL_EXAMPLE` | `CONFLICTING` | `1` | Çelişki |
| `CONFLICTING` | `MORPHOLOGICAL_EXAMPLE` | `1` | Çelişki |
| **Toplam** | | **`782`** | `AG DIRECT = 230` · `MT DIRECT = 548` (**fark: `+318`**) |

### 1.2 Alıntıda Biçim Eksikliği (`41` Şüpheli Eşleşme Denetimi) ve `хь → хъ` Hatası

| Ölçüt | `MT_097` (`548` `DIRECT`) | `AG_097` (`230` `DIRECT`) |
|---|---:|---:|
| `normalized_form` alıntıda yok (palochka normalize) | **`61`** | **`9`** |
| `amaltus_keys_original` içindeki *hiçbir* varyant alıntıda yok | **`26`** | **`1`** |
| TOC / içindekiler / ön sayfa şüphesi (`......` veya `PDF 1–9`) | **`8`** | **`5`** |

- **Kritik bulgu — `хь → хъ` normalizasyon hatası:** Her iki `097` CSV'sinde de ortak `normalized_form` anahtarında yumuşak `ь` yer yer `ъ`'ye katlanmıştır (`Iыхьэ → iыхъэ`, `хьэлъэ → хъэлъэ`, `щхьэдэ → щхъэдэ`, `щхьэпыры → щхъэпыры`, `щхьэщы → щхъэщы`, `хъы;хьы → хъы`). Bu nedenle `normalized_form` ölçümünde `MT_097`'de `61`, `AG_097`'de `9` satır eksik görünürken; özgün `amaltus_keys_original` varyantları korunduğunda **`MT_097`'de `26` kayıt alıntıda gerçekten bulunamamaktadır** (Metoş'un raporladığı `41` sayısı bu iki eşik arasında kalan alıntı-eksik/OCR gürültüsünü işaret etmektedir).
- **`104` Hüküm Dağılımı (`782`):** `BOTH_DIRECT_QUOTE_VERIFIED: 164`, `MT_ONLY_DIRECT_INFLATED: 243`, `EXAMPLE_OR_LEXICAL_ONLY: 167`, `ADY_ONLY: 54`, `ALREADY_IN_V2_ALT: 51`, `SUSPICIOUS_DIRECT_FORM_ABSENT: 47`, `NOT_FOUND_IN_MT: 25`, `BOTH_DIRECT_NEEDS_MANUAL_CHECK: 13`, `AG_ONLY_DIRECT_CHECK: 9`, `CONFLICT_OR_TYPO: 9`.

**Karar:** `MT_097` `548` `DIRECT` ve `156` güvenli aday sayıları **geçersizdir**. `AG_097`'deki `164` ortak doğrulanmış `DIRECT` satır dahi `M3` eklemesinden önce tekil sayfa ve `хь/хъ` denetiminden geçmelidir.

---

## 2. Metoş `34 + 12 = 46` V2 Önerisi vs `435` Mevcut Morfem

İncelenen dosyalar: `output/amaltus_48_inceleme/V2_ONERI_34.json` (`34`) ve `output/amaltus_48_inceleme/V2_ONERI_EK12.json` (`12`).
- Dahili mükerrer ID / biçim: **`0`**.
- `435` V2 ile birebir `id` veya `form` çakışması: **`0/46`**.

### 2.1 Kritik MSD-1.1 Şema Blokajları (`46/46`)

| İhlal | `V2_ONERI_34` (`34`) | `V2_ONERI_EK12` (`12`) | Toplam (`46`) |
|---|---:|---:|---:|
| `PROPOSED` + non-null `id` (`id: null` olmalı) | `34` | `12` | **`46`** |
| Eksik `proposedId` / `legacyId` / `legacyIds` / `expertApproval` | `34` | `12` | **`46`** |
| Eksik `sources: MorphemeSourceRef[]` | `34` | `12` | **`46`** |
| Boş `ipa` (tahmin edilmedi) | `34` | `12` | **`46`** |
| Eksik `legacy.type` / eksik tüm `legacy` bloğu | `34` (`legacy.type`) | **`12` (blok yok)** | **`46`** |
| Geçersiz `dialectScope: "common"` | `0` | **`2`** (`M-ZHY2`, `M-HYY`) | **`2`** |
| Belirsiz `dialectScope: "unspecified"` | `34` | `0` | **`34`** |
| `compound_prefix` eksik `components` | `1` (`M-ZHEXE`) | `0` | **`1`** |

### 2.2 Kritik Taban-ID / Fonemik Çakışmalar (`5/46`)

| Önerilen ID | Biçim | Çakıştığı V2 Kaydı | Fonemik / Mimari Sorun |
|---|---|---|---|
| `M-ZHE2` | `жэ` | `M-ZHE` (`-жь`, büyütme/eski eki) | `ж ≠ жь`; ayrıca `R-ZHE` (`458L`) zaten mevcut |
| `M-K1U2` | `кӀу` | `M-K1U` (`-къу`, oğul/küçültme eki) | `къ ≠ кӀ`; `R-KWA` varyantı |
| `M-LY2` | `лъы` (*kan*) | `M-LY` (`лы`, *et*) | `л ≠ лъ` (`LHY` kullanılmalı); isim kökü (`R-LHY`) |
| **`M-BZHY2`** | `бжы` (*mızrak*) | `M-BZHY` (`бжьы`, *kenar, çevre, bel*) | `ж ≠ жь`; isim kökü (`R-BZHY`/`R-BZHE`) |
| **`M-ZHY2`** | `жы` | `M-ZHY` (`-жь`, büyütme/eski eki) | `ж ≠ жь`; ayrıca `dialectScope: "common"` geçersiz |

Ek kritik içerik hataları (`EK12`):
- **`M-SHTE` (`щтэ`):** `щтэ` (*korkmak*, `R-SHCHTE`) ile `щӀэ` (*bit* / *almak* / önek `щӀэ-`) farklı ünsüzlere (`т ≠ Ӏ`) sahiptir; tek kayıtta birleştirilemez.
- **`M-EBZ` (`ебз`):** `roots.json` `R-EBZ` (*gübre*) mevcuttur; öneri `dialectScope: "adyghe"` iken kaynakta `KCHYA` yazılmıştır.
- **`M-SHTY` (`щты`):** `R-SHCHT` (*DONMAK*) fiil köküdür; `-щт/-щты` gelecek soneki V2'de ayrı incelenmelidir.
- **`M-BASH` (`баш`):** Anlam belirsiz (*baş* vs `R-BASH` *değnek*) → **`UNRESOLVED`**.

### 2.3 Birleşik `46` Karar Dağılımı (`ready_for_v2_now = NO` tümü için)

| `decision_104` | `V2_ONERI_34` | `V2_ONERI_EK12` | Toplam (`46`) |
|---|---:|---:|---:|
| **`NEW_M3_AFFIX_CANDIDATE`** | **`3`** (`M-GHEY`, `M-GHYM`, `M-XXE`) | **`0`** | **`3`** |
| `NEW_ROOT_CANDIDATE` (`roots.json` katmanı) | `2` (`M-GHASE`, `M-NAGH`) | `0` | `2` |
| `EXISTING_ROOT` | `13` | `4` (`M-AFE`, `M-EBZ`, `M-KUNTKH`, `M-SHTY`) | **`17`** |
| `EXISTING_ROOT_REMAP_R_PQH` | `1` (`M-PKY` → mevcut `R-PQH`) | `0` | **`1`** |
| `VARIANT` | `1` (`M-K1U2`) | `0` | `1` |
| `FUNCTION_CONFLICT` | `12` | `7` (`M-BZHY2`, `M-1YHYE`, `M-1UEN`, `M-PSH1Y`, `M-SHTE`, `M-ZHY2`, `M-YE`) | **`19`** |
| `UNRESOLVED` | `2` (`M-BASH`, `M-LY2`) | `1` (`M-HYY`) | **`3`** |
| **Toplam** | **`34`** | **`12`** | **`46`** |

---

## 3. 099'da Eklenen `37` Amaltus Morfeminin Kaynak Denetimi

Tam tablo: [`AG_DICT_AMALTUS_EVIDENCE_104_099_37_AUDIT.csv`](AG_DICT_AMALTUS_EVIDENCE_104_099_37_AUDIT.csv) (`37` satır = `25` Batch 1 + `12` Batch 2).

| Denetim Kriteri | Sonuç |
|---|---:|
| `morphemes_v2.json` içinde mevcut (`CONFIRMED`) | **`37/37`** |
| `amaltus_morf.json` anahtarı mevcut | **`37/37`** |
| `sources.length >= 2` (`AMALTUS_MORF` + en az `1` akademik kaynak) | **`37/37`** (`35` × 2 kaynak, `2` × 3 kaynak) |
| `morpheme_sources.json` `pageEvidence` çift yönlü senkron (`bidirectional_sync_ok`) | **`37/37`** |
| FTS5 korpus veritabanında (`±1` sayfa penceresinde) biçim tanıklığı | **`36/36 YES`** (`KCHYA_2VOL: 33/33`, `GKLJA_1970: 2/2`, `GKLJA_1957: 1/1`) |
| DB dışı manuel eşlenen kayıt (`KUMAKHOV_1989 s. 226`) | **`1`** (`M-LHYKUE`, `morpheme_sources.json` `pageEvidence` mevcut) |
| `DEFECT_SOURCE_OR_SYNC` / `NEEDS_PAGE_RECHECK` | **`0` / `0`** |
| `compound_prefix` kayıtlarında eksik `components` dizisi (şema borcu) | **`18`** (`M-1EPY`, `M-1ESHCH1E`, `M-ZHHEKHE`, `M-ZE1Y`, `M-ZEDE`, `M-ZELHY`, `M-ZEPKYRY`, `M-ZEPE`, `M-ZEF1E`, `M-ZEKHUE`, `M-ZESHCH1E`, `M-LHYKUE`, `M-LHESHCH1Y`, `M-PESHCH1E`, `M-KHYF1E`, `M-SHCHHEDE`, `M-SHCHHEPYRY`, `M-SHCHHESHCHY`) |

- `audit_verdict_104` dağılımı: `VERIFIED_SOURCE_AND_PAGE: 19`, `VERIFIED_WITH_SCHEMA_TODO_COMPONENTS: 17`, `VERIFIED_REGISTRY_MANUAL_DOC: 1` (not: `M-LHYKUE` de eksik `components` listesinde yer alır; `17 + 1 = 18`).

---

## 4. Nihai Yönetişim Kararları ve Bütünlük Kanıtı

1. **097:** `MT_097`'nin `548` `DIRECT` sayısını ve `156` aday listesini kapat/geçersiz say; `AG_097`'deki `хь → хъ` normalizasyon hatasını gelecekteki betiklerde düzelt (eski kapalı dosyaları yeniden açma).
2. **46 V2 Önerisi:** `V2_ONERI_EK12.json` doğrudan reddedilmeli (`0` güvenli M3 eki); `V2_ONERI_34.json`'dan yalnızca **`M-GHEY`, `M-GHYM`, `M-XXE`** şema ve basılı sayfa teyidi sonrası ayrı görevle değerlendirilmeli.
3. **099'un `37` Morfemi:** Kaynak ve sayfa bütünlüğü sağlamdır (`0` kaldırma önerisi). İleride ayrı bir şema hijyeni görevinde `18` `compound_prefix` kaydına `components` dizisi doldurulabilir.
4. **Kanonik JSON Değişmezliği:** `8/8` kanonik JSON SHA-256 özeti `c57e65e9` tabanıyla **birebir aynıdır**.
5. **`validate:data`:** **`57/57 PASS`** (`48.729` lexeme, `4.671` kök).
6. **Gizlilik / Biçim Hijyeni:** `REAL_PRIVACY_LEAKS=0`, `TRAILING_WS=0`.
7. **M3 Canlı Entegrasyon:** **`NO-GO`** (değiştirilmedi).
