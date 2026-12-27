# AG-DICT-ROOT-INTEGRITY-112 — Kök Bütünlüğü ve Kontrollü 4 Dosya Onarım Raporu

**Tarih:** 2026-12-27
**Başlangıç HEAD:** `9583c97d39b43bdb1fed01fdfbf36528c8d5a55b` (`HEAD == origin/main`)
**Mod:** Paralel yazım korumalı, doğrulanmış kök kusurları (`5` lexeme + `1` kök etiketi + 4 dosya senkronu)
**M3 Canlı Entegrasyon:** **`NO-GO`** (korundu)
**Sertifikalı Etiket:** `v1.0.0-data-certified` → `26757bbe3caf11bd5774400e226c9e9852c3a6ce` (korundu)

---

## 1. Paralel Yazım Koruması (Claude Eşzamanlı Çalışma Güvencesi)

- `git status --short` başlangıçta `public/data/linguistic/` altında eşzamanlı değişiklik göstermedi (yalnızca başka oturumlara ait `src/components/Footer.tsx`, `output/`, `scripts/*` ve izlenmeyen `100/102/MSD7` belgeleri; hiçbirine dokunulmadı).
- Uygulama betiği dört kanonik dosyanın (`lexemes.json`, `roots.json`, `word_families.json`, `families.json`) SHA-256 özetlerini **hem okuma öncesinde hem yazma öncesinde** tekrar doğruladı; eşzamanlı değişiklik tespit edilmedi.
- Dört dosya kompakt UTF-8 gidiş-dönüş kontrolünden geçirildi ve `<dosya>.tmp.112` üzerinden `os.replace` ile atomik olarak güncellendi. Yedekler yalnızca yerel oturum klasöründe tutuldu.

---

## 2. Uygulanan Doğrulanmış Düzeltmeler ve Korunan `REVIEW` Kayıtları

Tam karar tablosu: [`AG_DICT_ROOT_INTEGRITY_112_DECISIONS.csv`](AG_DICT_ROOT_INTEGRITY_112_DECISIONS.csv) (`11` karar satırı).

| Hedef | Tür | Karar | Önce | Sonra | Not / Kaynak |
|---|---|---|---|---|---|
| **`R-EB`** (`Ӏэб`) | Kök etiketi | **`VERIFIED_FIX`** | `primaryMeaning = "kemik"` | `"el uzatmak, dokunmak"` | `59/59` üye `Ӏэбэ/Ӏэбэн` (*el uzatmak*) ailesinde; `0` kemik kaydı (`AP`, `18.Kbd-Ru&En`, `17.Kbd-En_Amjad`, `Huvaj`) |
| **`L-SHTEN`** (`щтэн`) | Lexeme | **`VERIFIED_FIX`** | `R-BLE` / `WF-BLE` (*yılan*) | `R-SHCHT` / `WF-SHCHT` | Sahte yılan kökü kaldırıldı; *almak/korkmak* eşsesli ayrımı `ROOT_SENSE_REVIEW` olarak açık |
| **`L-SHTENYGHE`** (`щтэныгъэ`) | Lexeme | **`VERIFIED_FIX`** | `R-BLE` / `WF-BLE` | `R-SHCHTE` / `WF-SHCHTE` | Mevcut korku köküne (`щтэ`) taşındı |
| **`L-SHCHTEGHUE`** (`щтэгъуэ`) | Lexeme | **`VERIFIED_FIX`** | `R-BLE` / `WF-BLE` | `R-SHCHTE` / `WF-SHCHTE` | Mevcut korku köküne (`щтэ`) taşındı |
| **`L-SHCHTEGHUEU`** (`щтэгъуэу`) | Lexeme | **`VERIFIED_FIX`** | `R-BLE` / `WF-BLE` | `R-SHCHTE` / `WF-SHCHTE` | `щтэгъуэ` türevi olarak `R-SHCHTE` köküne taşındı |
| **`L-DENE`** (`дэнэ`) | Lexeme | **`VERIFIED_FIX`** | `R-DEN` / `R-NE` / `WF-NE-DIGER` | Bağlantılar kaldırıldı | Sahte *dikmek* (`R-DEN`) ve *göz* (`R-NE`) bağlantıları temizlendi; `pos=adv` ve `conceptId=WHERE` korundu |
| `L-EBEN` (`ебэн`) | Lexeme | `ROOT_LINK_UNVERIFIED` | `R-B` / `WF-EBEN` | Değişmedi | `R-EB`'ye bağlanmadı; `[еб]` hipotezi doğrulanmadı |
| `L-WIKT-KBD-34310` (`зэпэӀэбэн`) | Lexeme | `VERIFIED_FIX` (kök etiketi) | `R-EB` / `WF-EB` | Değişmedi | `R-EB` anlam etiketi düzeltildi |
| `L-WIKT-KBD-37264` (`къыӀущӀэн`) | Lexeme | `ROOT_SENSE_REVIEW` | `R-1USHCH1` / `WF-1USHCH1` | Değişmedi | `[щӀ]` / `ӀущӀ` anlam ayrımı (*karşılaşmak* vs *yontmak*) incelemeye bırakıldı |
| `L-KHEZYKH` (`хэзых`) | Lexeme | `PEEL_MATCH_UNVERIFIED` | `R-X` / `WF-KHEKH` | Değişmedi | `R-ZYX`'ye bağlanmadı (`зы-` göreli özne öneki) |
| `L-KBD-05397` (`щтэращтэ`) | Lexeme | `ROOT_SENSE_REVIEW` | `R-BLE` / `WF-BLE` | Değişmedi | Ayrı etimolojik incelemeye bırakıldı |

---

## 3. Senkronize Edilen Fark Özeti (`4` dosya, beklenmeyen fark `0`)

- `lexemes.json`: `5/48.729` kayıt (`L-DENE`, `L-SHCHTEGHUE`, `L-SHCHTEGHUEU`, `L-SHTEN`, `L-SHTENYGHE`).
- `roots.json`: `5/4.671` kayıt (`R-BLE` `117→113`, `R-SHCHT` `104→105`, `R-SHCHTE` `11→14`, `R-DEN` `35→34`, `R-EB` etiket). `R-NE` değişmedi (`532`).
- `word_families.json` & `families.json`: `4/7.949` kayıt (`WF-BLE` `115→111`, `rootCount 50→49`; `WF-SHCHT` `89→90`; `WF-SHCHTE` `5→8`; `WF-NE-DIGER` `464→463`).

| Dosya | Önce SHA-256 | Sonra SHA-256 |
|---|---|---|
| `public/data/linguistic/lexemes.json` | `9394DE985CBDC3B316B9CEB5E9A0DF954E178BDB9421D50F376F0AA3E156782C` | `D22827FE8B0BDBEB670FAB81ADD1B394EA655BC61E023CDBD3912E5D8BA323E4` |
| `public/data/linguistic/roots.json` | `4A19F755A617994B7AC7F6260C5F7A60AD93F2795B8E3329FF3474ECD1B41023` | `B0FC46C2F43DF9CE5F00D0F884B54C04080D6B99BA3EC5A71B85FF5EFA15387E` |
| `public/data/linguistic/word_families.json` | `E168D057547B88F7895908C150A0ED811585C96691BB805622318E5E8622ABFC` | `064253B4D7D7789FEE8FBC357F00B1D72A5D9755E2BB432F00391F13E6118BB9` |
| `public/data/linguistic/families.json` | `F050922AB1FBFBFA819193B950E370D37C6456CCD3CEB81A7B476A609B8DBC90` | `CD6C2A2C4FA427564C021237928853AE6E6070070372D5B3DED0656AE6F3AD7B` |
| Diğer `6/6` korunan dosya (`concepts.json`, `morphemes.json`, `morphemes_v2.json`, `morpheme_sources.json`, `public/data/dictionaries.json`, `src/data/dictionaries.json`) | — | **Değişmedi (`6/6 UNCHANGED`)** |

---

## 4. Doğrulama ve Test Özeti

- Yeni regresyon testi: [`src/tests/governance/RootIntegrity112.test.ts`](../../../src/tests/governance/RootIntegrity112.test.ts) (`5/5 PASS`).
- `npm run report:governance` yenilemesi: `rootIdMissing` `6.830 → 6.831`, `wfEmpty` `6.832 → 6.833` (yalnızca `L-DENE` bağlantılarının temizlenmesinden `+1`), `brokenRootRef = 0`, `orphanRoots = 0`, `orphanWordFamilies = 0`.
- Doğrulama kapıları (`validate:data`, `tsc`, `test:cert`, `build`, commit sonrası tam Vitest) teslim özetinde raporlanır.
