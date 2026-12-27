# AG-DICT-AMALTUS-EVIDENCE-104 — Nihai 90 Adaylık Havuz Uzlaştırması ve V2 Karar Listesi

**Tarih:** 2026-12-27
**Mod:** **STRICT READ-ONLY** (`0` kanonik JSON değişikliği, `0` morfem/kök ekleme veya silme)
**Başlangıç HEAD:** `5cd8ddb67d26c92afbaed6ab88b8dac8332dc7a6` (`HEAD == origin/main`)
**M3 Canlı Entegrasyon:** **`NO-GO`** (değiştirilmedi)
**Sertifikalı Etiket:** `v1.0.0-data-certified` → `26757bbe3caf11bd5774400e226c9e9852c3a6ce` (korundu)
**Paralel Görevler:** `105` kapalı; Claude'un `106` görevi bağımsızdır (dokunulmadı).

---

## 1. Yönetici Özeti

Metoş'un `4` paket hâlindeki **`90` adaylık havuzu** (`V2_ONERI_34` + `V2_ONERI_EK12` + `V2_ONERI_EK7` + `V2_ONERI_BAGLI37`) tek bir karar tablosunda uzlaştırılmıştır:
- Tam karar tablosu: [`AG_DICT_AMALTUS_EVIDENCE_104_POOL_90_DECISIONS.csv`](AG_DICT_AMALTUS_EVIDENCE_104_POOL_90_DECISIONS.csv) (`90` satır, `18` sütun, `bad=0`)
- Kesin V2 uygulama kısa listesi: [`AG_DICT_AMALTUS_EVIDENCE_104_V2_SHORTLIST.csv`](AG_DICT_AMALTUS_EVIDENCE_104_V2_SHORTLIST.csv) (`6` satır, `13` sütun, `bad=0`)

- **Dahili mükerrer ID / biçim (`90` havuz):** `0` / `0`.
- **Ham JSON hâliyle V2'ye eklenebilir kayıt:** **`0/90`** (`90/90` `PROPOSED` + non-null `id`, `90/90` eksik `sources[]`, `56/90` eksik `legacy` bloğu, `34/90` eksik `legacy.type`, `46/90` geçersiz `dialectScope: "common"`, `34/90` `dialectScope: "unspecified"`).
- **Şema + kanıt tamamlandıktan sonra V2'ye aday nihai kısa liste:** **`6` ek** (`5` şema + sayfa sonrası + `1` gloss + şema düzeltmesi sonrası).
- **V2 için reddedilen toplam:** **`84/90`** (`52` kök katmanı, `28` çatışma/belirsiz, `4` varyant/alomorf).

---

## 2. Kaynak Paketi × Nihai V2 Kararı Matrisi (`90` Aday)

| Kaynak Paketi | `CANDIDATE_V2_AFTER_SCHEMA_AND_PROOF` | `CANDIDATE_V2_AFTER_GLOSS_AND_SCHEMA_FIX` | `REJECT_V2_ROOT_LAYER_ONLY` | `REJECT_V2_CONFLICT_OR_UNRESOLVED` | `REJECT_V2_VARIANT_OR_ALLOMORPH` | Toplam |
|---|---:|---:|---:|---:|---:|---:|
| `V2_ONERI_34` | **`3`** | `0` | `16` | `14` | `1` | **`34`** |
| `V2_ONERI_EK12` | `0` | `0` | `4` | `8` | `0` | **`12`** |
| `V2_ONERI_EK7` | **`2`** | **`1`** | `0` | `1` | `3` | **`7`** |
| `V2_ONERI_BAGLI37` | `0` | `0` | `32` | `5` | `0` | **`37`** |
| **Toplam** | **`5`** | **`1`** | **`52`** | **`28`** | **`4`** | **`90`** |

---

## 3. Kesin V2 Uygulama Karar Listesi (`6` Ek Adayı)

Tüm `6` kayıt için **`ipa`** kanıtlanana kadar boş (`""`) bırakılacaktır ve `M3` canlı entegrasyonu **`NO-GO`** kalacaktır.

| # | Paket | `proposedId` | Biçim | Hedef Rol / Konum | Lehçe | Karar | Ön Koşul Kapısı |
|---:|---|---|---|---|---|---|---|
| 1 | `V2_ONERI_34` | `M-GHEY` | `-гъей` | `derivational` / `suffix` | `kabardian` | **`CANDIDATE_V2_AFTER_SCHEMA_AND_PROOF`** | `id=null`+`proposedId`, `legacy.type`, `sources[]`, `URUSOV_1980` sayfa teyidi, `L-GHEY` *kıtlık* ayrımı |
| 2 | `V2_ONERI_34` | `M-GHYM` | `-гъым` | `derivational` / `suffix` | `kabardian` | **`CANDIDATE_V2_AFTER_SCHEMA_AND_PROOF`** | `id=null`+`proposedId`, `legacy.type`, `sources[]`, `GKLJA_1957` ortaç ayrımı, sayfa teyidi |
| 3 | `V2_ONERI_34` | `M-XXE` | `-ххэ` | `inflectional` / `suffix` | `kabardian` | **`CANDIDATE_V2_AFTER_SCHEMA_AND_PROOF`** | `id=null`+`proposedId`, `legacy.type`, `sources[]`, `YAKOVLEV_1948` basılı sayfa teyidi |
| 4 | `V2_ONERI_EK7` | `M-VEKH` | `-вэх` | `derivational` / `suffix` | `kabardian` | **`CANDIDATE_V2_AFTER_SCHEMA_AND_PROOF`** | `id=null`+`proposedId`, `legacy` bloğu, `sources[]`, `URUSOV_1980 s.267` sayfa teyidi |
| 5 | `V2_ONERI_EK7` | `M-ZEGUY` | `зэгуы- / зэгуэ-` | `compound_prefix` / `prefix` | `kabardian` | **`CANDIDATE_V2_AFTER_SCHEMA_AND_PROOF`** | `id=null`+`proposedId`, `legacy` bloğu, `sources[]`, `components[]`, `зэгуэ-/зэгуы-` yazım uyumu, basılı sayfa |
| 6 | `V2_ONERI_EK7` | `M-RIZE` | `-ризэ` | `derivational` / `suffix` | `kabardian` | **`CANDIDATE_V2_AFTER_GLOSS_AND_SCHEMA_FIX`** | **Gloss düzeltmesi** (*"eğilim sıfatı"* → *"yalnızca"* zarf/zamir soneki) + MSD-1.1 şema + basılı sayfa |

---

## 4. `V2_ONERI_BAGLI37` (`37` Bağlı Kök) Özeti

- `37/37` kayıt sözcüksel veya bağlı köktür (`0` ek); `R-*` / `M-*` mimari sınırı gereği **`morphemes_v2.json` içine alınmamalıdır**.
- `37/37` kayıt geçersiz `dialectScope: "common"`, eksik `legacy` bloğu, `PROPOSED` + non-null `id` ve boş `sources[]` taşımaktadır.
- İçerik sınıflaması: `EXISTING_ROOT: 11` (`roots.json` doğrudan: `R-EF`, `R-DYRGH`, `R-TKU`, `R-UXU`, `R-FEREK`, `R-CHYSET` + `lexemes.json` bağı mevcutlar), `NEW_ROOT_CANDIDATE: 21` (`roots.json` inceleme katmanı), `FUNCTION_CONFLICT: 5` (`M-SHE3` `шьэ/шъэ`, `M-GHUPSHCHE`, `M-PY1E`, `M-PTS1Y`, `M-SHY1E`).

---

## 5. Ek Bilgi Notu: `V2_ONERI_KOK5.json` (`+5` Kök Önerisi)

`90` havuz dışında ek olarak bulunan `output/amaltus_morf_097/V2_ONERI_KOK5.json` (`5` kayıt) salt-okunur denetlenmiştir:
- `M-BEG` (`бэг`) → `roots.json` **`R-BEG_2`** zaten mevcut.
- `M-GUSHCH` (`гущ`) → `roots.json` **`R-GUSHCH`** zaten mevcut.
- `M-SH2E` (`шъэ`) → `V2_ONERI_34`'teki **`M-SHE`** (`шъэ`) ile biçim mükerreri.
- `M-PCHY` (`пчы`) ve `M-PCHE` (`пчэ`) → `roots.json` katmanında incelenmeli (`M3` eki değil).
- `5/5` kayıtta `7`'şer MSD-1.1 şema ihlali mevcuttur; V2'ye önerilmez.

---

## 6. Değişmezlik ve Doğrulama Kanıtı

- **`10/10` korumalı dosya SHA-256** (`8` kanonik JSON + `2` sözlük kataloğu): **`5cd8ddb6` tabanıyla birebir aynı**.
- **`validate:data`:** **`57/57 PASS`** (`48.729` lexeme, `4.671` kök).
- **Hijyen:** `bad=0`, `REAL_PRIVACY_LEAKS=0`, `TRAILING_WS=0`.
- **M3 canlı entegrasyon:** **`NO-GO`**.
