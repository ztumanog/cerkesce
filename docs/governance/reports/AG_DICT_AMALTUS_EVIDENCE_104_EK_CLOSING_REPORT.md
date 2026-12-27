# AG-DICT-AMALTUS-EVIDENCE-104 | EK TALİMAT — Kapanış Raporu

**Tarih:** 2026-12-27
**Mod:** **STRICT READ-ONLY** (`0` kanonik JSON değişikliği, `0` morfem/kök ekleme veya silme)
**Başlangıç HEAD:** `2db10ccb0d22804fec08791186a0cfeec2c82ee2` (`HEAD == origin/main`)
**M3 Canlı Entegrasyon:** **`NO-GO`** (değiştirilmedi)
**Sertifikalı Etiket:** `v1.0.0-data-certified` → `26757bbe3caf11bd5774400e226c9e9852c3a6ce` (korundu)

---

## Yönetici Özeti

| Eksen | Kayıt | Karar CSV'si | Nihai Sonuç |
|---|---:|---|---|
| **1. `AMALTUS_097_YENIDEN` Uzlaştırması** | `782` | [`AG_DICT_AMALTUS_EVIDENCE_104_EK_097_RECONCILE.csv`](AG_DICT_AMALTUS_EVIDENCE_104_EK_097_RECONCILE.csv) | `252 DIRECT_GUCLU` / `299 SUBSTRING` / `140 LEXICAL` / `91 YOK`; **`57` satırda `хь→хъ` normalizasyon hatası** (`3` gerçek `099` morfemi yanlışlıkla `YOK` sınıfında!), `4` `DIRECT_GUCLU` satırında TOC/ön-sayfa gürültüsü. |
| **2. `53` V2 Önerisi (`34 + 12 + 7`)** | `53` | [`AG_DICT_AMALTUS_EVIDENCE_104_V2_PROPOSALS_53.csv`](AG_DICT_AMALTUS_EVIDENCE_104_V2_PROPOSALS_53.csv) | **Şu an `0` kayıt eklenebilir** (`53/53` MSD-1.1 blokajı, `9/53` geçersiz `dialectScope: "common"`, `19/53` eksik `legacy` bloğu). Şema + basılı sayfa sonrası aday: **`5` ek** (`M-GHEY`, `M-GHYM`, `M-XXE`, `M-VEKH`, `M-ZEGUY`) + gloss düzeltmeli `1` aday (`M-RIZE`). |
| **3. `KOK_GUCLU` Kök Adayları** | `158` | [`AG_DICT_AMALTUS_EVIDENCE_104_KOK_GUCLU_158.csv`](AG_DICT_AMALTUS_EVIDENCE_104_KOK_GUCLU_158.csv) | **`9`'u güncel `435` V2'de zaten var** (palochka/`i` kaçırması!), **`60`'ı `roots.json`'da birebir**, **`45`'i `lexemes.json` üzerinden mevcut köke bağlı**, `2` `OCR_OR_CONFLICT`, yalnızca **`42` `NEW_ROOT_CANDIDATE`**. |
| **4. `37` Mevcut 099 Amaltus Morfemi** | `37` | [`AG_DICT_AMALTUS_EVIDENCE_104_099_37_AUDIT.csv`](AG_DICT_AMALTUS_EVIDENCE_104_099_37_AUDIT.csv) | **`0` kaldırma gereği.** `37/37` çift yönlü senkron `OK`, `36/36` eşlenen korpus sayfası `YES`; `AMALTUS_097_YENIDEN`'deki `4` `YOK` satırının tamamı korpusta doğrulanmıştır. |

---

## 1. `AMALTUS_097_YENIDEN.csv` (`782`) Uzlaştırması

Metoş'un `yeni_sinif` dağılımı: `DIRECT_GUCLU: 252`, `SUBSTRING: 299`, `LEXICAL: 140`, `YOK: 91`.

`104` uzlaştırma durumları (`reconcile_status_104_ek`):
- `NON_DIRECT_BOTH`: **`341`**
- `MT_GUCLU_AG_NON_DIRECT`: **`110`**
- `AGREED_DIRECT_GUCLU`: **`94`**
- `YOK_IN_MT_YENIDEN`: **`82`**
- `AG_DIRECT_MT_DOWNGRADED`: **`63`**
- `ALREADY_IN_V2_ALT_SPELLING`: **`51`**
- `ALREADY_IN_V2_099_37`: **`34`**
- **`DIRECT_GUCLU_TOC_NOISE`:** **`4`** (ön-sayfa/içindekiler gürültüsü)
- **`FALSE_YOK_NORM_BUG_IN_099_V2`:** **`3`** (`щхьэдэ`, `щхьэпыры`, `щхьэщы` — `хь→хъ` katlaması nedeniyle yanlışlıkla `YOK`!)

Ek bayraklar: `IN_CURRENT_V2_435: 87`, `NORM_BUG_SOFT_SIGN_X_FOLD: 57`, `ADY_COMPARATIVE_ONLY: 57`, `ALT_SPELLING_IN_V2: 51`, `TOC_OR_FRONTMATTER_NOISE: 8`, `OCR_GH_TYPO: 7`.

---

## 2. `53` V2 Önerisi (`34 + 12 + 7`) Birleşik Denetimi

Dahili mükerrer `id` veya `form`: **`0/53`**. Ancak **`ready_for_v2_now = NO`** (tüm `53` kayıt için):
- `PROPOSED_WITH_NON_NULL_ID`: **`53/53`** (`id: null` ve `proposedId` kullanılmalı)
- `MISSING_LEGACY_BLOCK`: **`19/53`** (`12` `EK12` + `7` `EK7`)
- `INVALID_DIALECT_SCOPE:common`: **`9/53`** (`2` `EK12`: `M-ZHY2`, `M-HYY`; **`7/7` `EK7`**)

### 2.1 `V2_ONERI_EK7.json` (`7` Yeni Ek Adayı) Kararı

| Önerilen ID | Biçim | Karar (`104-EK`) | Eşleşme / Gerekçe |
|---|---|---|---|
| `M-VEKH` | `-вэх` | **`NEW_M3_AFFIX_CANDIDATE`** | Yüksek derece sıfat soneki (`дыгъэ-вэх`, `хуэбэ-вэх`); V2'de yok. Şema + `dialectScope="kabardian"` + `URUSOV_1980 s.267` sayfa teyidi şart. |
| `M-ZEGUY` | `зэгуы-` | **`NEW_M3_AFFIX_CANDIDATE`** | Bileşik preverb (`зэгуэ-пын`); V2'de `зэгуэ-`/`зэгуы-` yok. `role="compound_prefix"`, `components`, `dialectScope="kabardian"` ve yazım uyumu şart. |
| `M-ZEKH` | `зэх-` | `VARIANT` | V2 **`M-ZEKHE`** (`зэхэ`, `compound_prefix`) alomorfu/kısaltması; ayrı ID verilmez. |
| `M-YY` | `йы-` | `VARIANT` | V2 **`M-I`** (`и-`, 3SG/iyelik) sesbilimsel/yazım varyantı; ayrı ID verilmez. |
| `M-ND` | `-нд` | `UNRESOLVED` | Amaltus tekil üretkensiz `фэнд` (*tulum*) örneği; `"-(н)д/-(н)т"` genellemesi kanıtsız. |
| `M-RIZE` | `-ризэ` | `FUNCTION_CONFLICT` | **Gloss hatası:** Öneri `"eğilim sıfatı"` diyor; Amaltus `"yalnızca"` zarf/zamir soneki (`дыгъуасэ-ризэ`) diyor. Gloss + şema düzeltilirse aday. |
| `M-RILE` | `-рилэ` | `VARIANT` | Doğrudan V2 **`M-RINE`** (`-ринэ`, `KCHYA_2VOL s.98 §5.6.1.3 -рилэ/-ринэ`) alomorfudur. |

### 2.2 Birleşik `53` Karar Dağılımı
- **`NEW_M3_AFFIX_CANDIDATE`: `5`** (`M-GHEY`, `M-GHYM`, `M-XXE`, `M-VEKH`, `M-ZEGUY`)
- `NEW_ROOT_CANDIDATE` (`roots.json`): **`2`** (`M-GHASE`, `M-NAGH`)
- `EXISTING_ROOT`: **`17`**
- `EXISTING_ROOT_REMAP_R_PQH`: **`1`** (`M-PKY`)
- `VARIANT`: **`4`** (`M-K1U2`, `M-ZEKH`, `M-YY`, `M-RILE`)
- `FUNCTION_CONFLICT`: **`20`** (`19` önceki + `M-RIZE`)
- `UNRESOLVED`: **`4`** (`M-BASH`, `M-LY2`, `M-HYY`, `M-ND`)
- **Toplam:** `5 + 2 + 17 + 1 + 4 + 20 + 4 = 53`

---

## 3. `158` `KOK_GUCLU` Kaydının Karşılaştırması

| Sınıf (`classification_104_ek`) | Adet | Açıklama |
|---|---:|---|
| **`EXISTING_ROOT_EXACT`** | **`60`** | `roots.json` (`4.671`) içinde birebir form eşleşmesi mevcut |
| **`EXISTING_ROOT_VIA_LEXEME`** | **`45`** | `roots.json`'da birebir form yok ancak `lexemes.json` üzerinden mevcut `rootId`'ye bağlı |
| **`NEW_ROOT_CANDIDATE`** | **`42`** | Ne `roots.json` ne `435` V2 içinde mevcut (ayrı kök incelemesine aday) |
| **`ALREADY_IN_V2_435`** | **`9`** | Güncel `435` V2'de zaten kayıtlı (`аIэ→M-A1E`, `кIи→M-K1I`, `кхъыIэ→M-KKHY1E`, `пIалъэ→M-P1ALE`, `плIы→M-PL1Y`, `тIу→M-T1U`, `тIы→M-T1Y`, `фIей→M-F1EY`, `цIу→M-TS1U`) |
| `OCR_OR_CONFLICT` | `2` | `AG_097` çelişkili / `гь→гъ` yazım hatası |
| **Toplam** | **`158`** | Kanonik veriye dokunulmadı |

---

## 4. `37` Mevcut 099 Amaltus Morfemi — Nihai Kaynak Güvenilirliği Hükmü

`AMALTUS_097_YENIDEN.csv` içindeki `37` eşleşmenin dağılımı: `DIRECT_GUCLU: 16`, `SUBSTRING: 12`, `LEXICAL: 5`, **`YOK: 4`**.
`YOK: 4` satırının tamamı `104` korpus denetiminde **kaynak sayfalarında `YES` olarak doğrulanmıştır**:

| V2 ID | Biçim | `097` `normalized_form` | Akademik Kaynak / Sayfa | Korpus Doğrulama | `YOK` Nedeni |
|---|---|---|---|---|---|
| `M-PKHY-SFX` | `-пхъы` | `пхъы` | `GKLJA_1970` `s. 183` | **`YES`** | `MT_097` taramasında eksik dosya/sorgu |
| `M-SHCHHEDE` | `щхьэдэ-` | `щхъэдэ` | `KCHYA_2VOL` `s. 186` | **`YES`** | **`хь → хъ` normalizasyon hatası** |
| `M-SHCHHEPYRY` | `щхьэпыры-` | `щхъэпыры` | `KCHYA_2VOL` `s. 206` | **`YES`** | **`хь → хъ` normalizasyon hatası** |
| `M-SHCHHESHCHY` | `щхьэщы-` | `щхъэщы` | `KCHYA_2VOL` `s. 200` | **`YES`** | **`хь → хъ` normalizasyon hatası** |

**Hüküm:** `099`'da eklenen `37` Amaltus morfeminin tamamı kaynaklı ve güvenilirdir (`0` kaldırma önerisi). Bilinen tek şema borcu `18` `compound_prefix` kaydındaki eksik `components` dizisidir.

---

## 5. Değişmezlik ve Bütünlük Kanıtı

- **`8/8` kanonik JSON SHA-256:** `2db10ccb` tabanıyla **birebir aynı** (`lexemes.json` = `12C7867518FB83A30260D16A93B8AFB859C9E5F41F386C49DF9C5B1DC5087D6A`, `morphemes_v2.json` = `AE8B8C3C2E35620E22BBF86806C4A0F0126537E109D1D516AFAC93BACB9C218B`).
- **`validate:data`:** **`57/57 PASS`** (`48.729` lexeme, `4.671` kök).
- **Hijyen:** Tüm `4` yeni dosyada `bad=0`, `REAL_PRIVACY_LEAKS=0`, `TRAILING_WS=0`.
- **M3 canlı entegrasyon:** **`NO-GO`**.
