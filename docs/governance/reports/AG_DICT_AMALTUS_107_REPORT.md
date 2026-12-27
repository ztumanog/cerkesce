# AG-DICT-AMALTUS-FINAL-107 — V2 Altı Aday, EK17, KEEP14 ve Bütünlük Uzlaştırma Raporu

**Tarih:** 2026-12-27
**Mod:** **STRICT READ-ONLY** (`0` kanonik JSON değişikliği, `0` morfem/kök/lexeme ekleme veya silme)
**Başlangıç HEAD:** `1ef781e46a3eab30bc4b9ba20b7bbe1d1df40550` (`HEAD == origin/main`)
**M3 Canlı Entegrasyon:** **`NO-GO`** (kesinlikle korundu)
**Sertifikalı Etiket:** `v1.0.0-data-certified` → `26757bbe3caf11bd5774400e226c9e9852c3a6ce` (korundu)
**Kapsam Notu:** `095–105` ve `104` `90`-aday havuzu yeniden açılmamıştır; paralel oturum dosyalarına dokunulmamıştır.

---

## 1. Teslimat Dosyaları

| Dosya | İçerik |
|---|---|
| [`AG_DICT_AMALTUS_107_V2_SIX_DECISIONS.csv`](AG_DICT_AMALTUS_107_V2_SIX_DECISIONS.csv) | `6` satır, `16` sütun — 6 V2 adayının kaynak/sayfa doğrulamalı nihai kararları |
| [`AG_DICT_AMALTUS_107_EK17_DECISIONS.csv`](AG_DICT_AMALTUS_107_EK17_DECISIONS.csv) | `17` satır, `12` sütun — EK17 önerilerinin 7 izinli sınıfa göre uzlaştırması |
| [`AG_DICT_AMALTUS_107_KEEP14_ROOT_DECISIONS.csv`](AG_DICT_AMALTUS_107_KEEP14_ROOT_DECISIONS.csv) | `14` satır, `11` sütun — 8 kaynak destekli kök katmanı sınıflaması + 6 `KEEP_REVIEW` |
| [`AG_DICT_AMALTUS_107_V2_READY.json`](AG_DICT_AMALTUS_107_V2_READY.json) | `5` adet MSD-1.1 uyumlu `ProposedMorphemeV2` taslağı (kanonik veriye uygulanmadı) |
| [`AG_DICT_AMALTUS_107_REPORT.md`](AG_DICT_AMALTUS_107_REPORT.md) | Bu kapanış raporu |

---

## 2. Altı V2 Adayı — Sayfa Kanıtı ve Nihai Kararlar

Tüm `6` kayıt için **`ipa`** doğrulanana kadar boş (`""`) bırakılmış, **`dialectScope: "kabardian"`** atanmış ve **`M3` canlı entegrasyonu `NO-GO`** tutulmuştur.

| # | Paket | `proposedId` | Biçim | Rol / Konum | Karar (`107`) | `V2_READY.json` | Doğrulanan Kaynak & Basılı/PDF Sayfa Kanıtı |
|---:|---|---|---|---|---|---|---|
| 1 | `V2_ONERI_34` | `M-GHEY` | `-гъей` | `derivational` / `suffix` | **`READY_FOR_V2`** | Evet | `AMALTUS_MORF` (`гъей`, `verified_entry`); `KUMAKHOV_1989` `gl1` basılı **s. 71** / PDF s. 62 (`verified_page`: *черк. гуыбжъыгъей «очень сердитый, гневный»*); `URUSOV_1980` dizin **s. 245** (`-гъей/-гъайэ`, `verified_entry`). `L-GHEY` (*kıtlık*) homonim ayrımı not edildi; `GKLJA_1957` s. 59 / `1970` s. 84 *уэздыгъей* dışlandı. |
| 2 | `V2_ONERI_34` | `M-GHYM` | `-гъым` | `derivational` / `suffix` | **`HOLD_NEEDS_MANUAL_PAGE_VERIFICATION`** | Hayır | `AMALTUS_MORF` (`гъым`, madde `656`) kaydı hem üretken olmayan sıfat kökü hem ek olarak listeler. `URUSOV_1980` basılı **s. 130**, madde `(656)` / PDF s. 66 yalnızca tek örnek *пэ-гъым* verir; dizin **s. 242** (`-гъым/ныкъ`) gövde OCR satırı eksiktir. `KCHYA_2VOL` basılı **s. 327** / PDF s. 345 *пэгъым къуагуэ* özel ad/yer adıdır, ek kanıtı değildir. |
| 3 | `V2_ONERI_34` | `M-XXE` | `-ххэ` | `inflectional` / `suffix` | **`READY_FOR_V2`** | Evet | `AMALTUS_MORF` (`ххэ`, `verified_entry`); `URUSOV_1980` basılı **s. 270–271** / PDF s. 136 (`verified_page`: *«-ххэ, -хх каб. Вносит усилительное значение. Соединяется с разделительными числительными»*); `YAKOVLEV_1948` basılı **s. 301** (`verified_page`: fiil kullanımı *«сначала, сперва; совсем»*). İki işlev (`URUSOV_1980` s. 256 fiil vs s. 270–271 sayı/zarf pekiştirme) açıkça ayrıldı. |
| 4 | `V2_ONERI_EK7` | `M-VEKH` | `-вэх` | `derivational` / `suffix` | **`READY_FOR_V2`** | Evet | `AMALTUS_MORF` (`вэх`, `verified_entry`: *дыгъэ-вэх, хуэбэ-вэх*); `URUSOV_1980` dizin **s. 267** (`-вэх/-жъуэркъ`) ve gövde basılı **s. 266–269** / PDF s. 134–135 (`verified_entry`: OCR kısmi *дыгъэ-вз* + *«жарища»* nedeniyle `verified_page` yerine dürüstçe `verified_entry`). |
| 5 | `V2_ONERI_EK7` | `M-ZEGUY` | `зэгуэ-` | `compound_prefix` / `prefix` | **`READY_FOR_V2`** | Evet | `AMALTUS_MORF` (`зэгуы`, `verified_entry`: *зэгуэ-пын*); `URUSOV_1980` basılı **s. 216–217** / PDF s. 109 (`verified_page`: tam gövde maddesi *зэгуэ-, зэгуы-, зэгу-*); `KCHYA_2VOL` basılı **s. 258** / PDF s. 276 (`verified_page`: *иризэгуэпу* edebî tanıklık). **`components: ["M-ZA", "M-GUE"]`** (ikisi de mevcut `435` V2 içinde doğrulandı). `зэгуы-` ve `зэгу-` alomorf olarak kaydedildi. |
| 6 | `V2_ONERI_EK7` | `M-RIZE` | `-ризэ` | `derivational` / `suffix` | **`READY_FOR_V2`** | Evet | **Gloss düzeltmesi:** *"eğilim sıfatı"* → *"yalnızca, sadece (zaman zarflarına eklenen teklik/sınırlama soneki)"*. `AMALTUS_MORF` (`ризэ`, `verified_entry`: *дыгъуасэ-ризэ, нобэ-риза*); `URUSOV_1980` basılı **s. 308–309** / PDF s. 155 (`verified_page`: *-рей, -ризэ, -рилэ; дыгъуэтшыхь-ризэм*); `KCHYA_2VOL` basılı **s. 251** / PDF s. 269 (`verified_page`: *ризэм, неповторяемость, Ныжэбэризэм*). `KCHYA_2VOL` s. 856 *Иризэ* özel addır, dışlandı. |

**Özet:** **`5/6`** `READY_FOR_V2` (`AG_DICT_AMALTUS_107_V2_READY.json` içinde) · **`1/6`** `HOLD_NEEDS_MANUAL_PAGE_VERIFICATION` (`M-GHYM`).

---

## 3. MSD-1.1 (`ProposedMorphemeV2`) Şema Uygunluğu

[`AG_DICT_AMALTUS_107_V2_READY.json`](AG_DICT_AMALTUS_107_V2_READY.json) dosyasındaki `5/5` taslak, [`src/domain/linguistic/MorphemeV2.ts`](../../../src/domain/linguistic/MorphemeV2.ts) `ProposedMorphemeV2` sözleşmesine göre doğrulanmıştır:
- `idStatus: "PROPOSED"`, `id: null`, `proposedId: "M-..."` (`435` V2 içinde çakışma `0`).
- `legacyId === proposedId`, `legacyIds` dolu dizi (`len >= 1`), `expertApproval: "PENDING"`.
- `ipa: ""` (tahmini IPA doldurulmadı), `dialectScope: "kabardian"` (geçersiz `"common"` yok).
- `legacy: { type, origin, sourceBatch, amaltusKey }` eksiksiz.
- `sources[]` içindeki tüm `sourceId` değerleri `morpheme_sources.json` defterinde kayıtlı (`AMALTUS_MORF`, `KUMAKHOV_1989`, `URUSOV_1980`, `YAKOVLEV_1948`, `KCHYA_2VOL`).
- `compound_prefix` (`M-ZEGUY`) için `components: ["M-ZA", "M-GUE"]` — her iki bileşen de mevcut `435` V2 envanterinde mevcut.

---

## 4. `EK17` (`17` Öneri) Uzlaştırma Dağılımı

Ham `V2_ONERI_EK17.json` kayıtlarının tamamı geçersiz `dialectScope: "common"`, non-null `id`, eksik `legacy` ve eksik `sources[]` taşımaktadır. Yalnızca izinli `7` sınıfa göre dağılım:

| Sınıf | Sayı | Kayıtlar |
|---|---:|---|
| `ALREADY_EXISTS` | **`7`** | `M-1UY` (`M-1U`), `M-1EP` (`M-1EPY`), `M-GUR` (`M-GURY`), `M-ZEHUY` (`M-ZEKHUE`), `M-K1UETS1` (`M-K1UETS1Y`), `M-LHE3` (`M-LHE2`/`M-L`), `M-H` (`M-KHE`) |
| `INSUFFICIENT_EVIDENCE` | **`6`** | `M-Y` (`M-I` 3SG / `R-Y` ayrımı), `M-B` (tek örnek `щӀыб`, `R-B`), `M-BZH`, `M-NANE` (tek kök, `L-NANE`), `M-NYN` (ADY tek örnek `пэ-нын`), `M-EN` (mastar `-н` ayrımı) |
| `NEW_CONFIRMED_CANDIDATE` | **`2`** | `M-1ER` (`Ӏэры-/Ӏэр-`, `KUMAKHOV_1989` `gl4` **s. 225** / PDF s. 104), `M-ZE3` (`зе-`, `URUSOV_1980` **s. 214–215** / PDF s. 108) — gelecek MSD-1.1 partisi için aday (`V2_READY.json` dışı) |
| `DUPLICATE_PROPOSAL` | **`1`** | `M-GHY` (`V2_ONERI_34` / `POOL_90` içinde zaten `REJECT_V2_CONFLICT_OR_UNRESOLVED`) |
| `REJECTED` | **`1`** | `M-PEGHUE` (`AMALTUS_MORF` anahtarı yok; `KUMAKHOV_1989` `gl4` **s. 221** / PDF s. 100 bağımsız preverb saymaz) |
| `ROOT_ONLY` | `0` | — |
| `LEXEME_ONLY` | `0` | — |
| **Toplam** | **`17`** | |

---

## 5. `KEEP14` Bağlı Kök Uzlaştırması

| Grup | Karar (`107`) | Sayı | Kayıtlar |
|---|---|---:|---|
| Doğrulanan `8` | `EXISTING_ROOT` | **`2`** | `бэндж` (`R-BENJ`), `къыру` (`R-QHYRU`) |
| Doğrulanan `8` | `ROOT_CANDIDATE` | **`3`** | `ланчъэ` (Amaltus'ta hatalı *interjection* etiketi), `тэкъуэ`, `лъанэ` (`L-THELHANE` bağı) |
| Doğrulanan `8` | `LEXEME_ONLY` | **`3`** | `махъэ` (`2` lexeme), `шопс` (`3` lexeme), `шэджэладжэ` |
| `KEEP_REVIEW` `6` | `KEEP_REVIEW` | **`6`** | `бишо`, `джэлыгъуэ`, `куэрыбэ`, `эштрам`, `зджынт` (`3` türev lexeme mevcut), `къуалъэ` (`2` türev lexeme mevcut) |
| **Toplam** | | **`14`** | Kökler V2'ye (`morphemes_v2.json`) alınmaz (`R-*` / `M-*` sınırı korunur). |

---

## 6. Açık `104` Bütünlük Maddelerinin Kapatılması

### 6.1 `099` `37` Amaltus Morfeminin Tamamlanma Durumu (`37/37`)
- `AG_DICT_AMALTUS_EVIDENCE_104_099_37_AUDIT.csv` dağılımı: `19` `VERIFIED_SOURCE_AND_PAGE` + `17` `VERIFIED_WITH_SCHEMA_TODO_COMPONENTS` + `1` `VERIFIED_REGISTRY_MANUAL_DOC` (`M-LHYKUE`) = **`37/37`**.
- **`M-LHYKUE` (`лъыкъуэ-`)** için dış/eşlenmemiş görünen `KUMAKHOV_1989: s. 226` atfı OCR korpusunda **birebir doğrulanmıştır**:
  - `KUMAKHOV_1989` `gl4` basılı **s. 226** / PDF s. 105: *«Общеадыг. лъыкъуэ- <= лъэ ‘нога’ + преверб къуэ»*.
  - `URUSOV_1980` basılı **s. 224–225** / PDF s. 113: *«лъыкъӀуэ-/лъыкъуэ-»*.
- **Sonuç:** **`37/37` tamamlandı, `0` silme önerisi.**
- **Kalan şema TODO (ayrı teknik görev):** `099` kapsamındaki **`18`** (ve tüm `435` V2 envanterindeki **`39`**) `compound_prefix` kaydında `components[]` alanı henüz boş; bu kayıtlar silinmez, ayrı şema tamamlama görevinde doldurulmalıdır.

### 6.2 Kök Sayısı Farkı (`4.673 → 4.671`)
Git commit **`468c8a29`** (*`fix(data): remove 2 orphan roots and 1 orphan word family and sync 4671/7949 baseline (090-B2)`*, 2026-12-27) ile `0` üyeli yetim kayıtlar temizlenmiş ve temel çizgi senkronize edilmiştir:
- `public/data/linguistic/roots.json`: `4.673 → 4.671` — kaldırılan **`2`** yetim kök: **`R-KOMANDIROVK`** (`командировк`) ve **`R-PSHCHTE`** (`пщтэ`).
- `public/data/linguistic/word_families.json` & `families.json`: `7.950 → 7.949` — kaldırılan **`1`** yetim kelime ailesi: **`WF-PSHCHTE`**.

---

## 7. Nihai Kanonik Uygulama Aday Listesi (Uygulanmadı — Gelecek Onay Bekler)

| Katman | Aday | Sayı | Durum |
|---|---|---:|---|
| `morphemes_v2.json` (hemen sıradaki parti) | `M-GHEY`, `M-XXE`, `M-VEKH`, `M-ZEGUY`, `M-RIZE` | **`5`** | MSD-1.1 taslakları [`AG_DICT_AMALTUS_107_V2_READY.json`](AG_DICT_AMALTUS_107_V2_READY.json) içinde hazır |
| `morphemes_v2.json` (EK17 gelecek parti) | `M-1ER` (`Ӏэры-/Ӏэр-`), `M-ZE3` (`зе-`) | **`2`** | MSD-1.1 taslak + bileşen hazırlanmalı |
| `morphemes_v2.json` (bekletilen) | `M-GHYM` (`-гъым`) | **`1`** | İnsan gözüyle `URUSOV_1980` s. 242 kontrolü gerekir |
| `roots.json` (kök katmanı inceleme) | `ланчъэ`, `тэкъуэ`, `лъанэ` | **`3`** | `103` kök partisiyle birlikte değerlendirilmeli (`R-BENJ`, `R-QHYRU` zaten mevcut) |

---

## 8. Değişmezlik ve Doğrulama Kanıtı

- **`10/10` korumalı dosya SHA-256** (`8` kanonik JSON + `2` sözlük kataloğu): `1ef781e4` tabanıyla **birebir aynı** (`0` değişiklik).
- **`validate:data`:** **`57/57 PASS`** (`48.729` lexeme, `4.671` kök, `7.949` word family, `435` V2 morfem).
- **Hijyen:** Tüm CSV satır/sütun bütünlüğü `bad=0`, `REAL_PRIVACY_LEAKS=0`, `TRAILING_WS=0`, `git diff --check` temiz.
- **M3 canlı entegrasyon:** **`NO-GO`**.
