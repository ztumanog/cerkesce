# AG-DICT-ROOT-MORPHEME-098 — Kök–Morfem Karşılaştırması ve 1.500 Temel Kök Hipotezi

**Tarih:** 2026-12-27
**Çalışma Türü:** Salt-okunur nicel analiz, karşılaştırma ve hipotez testi (sıfır kanonik veri değişikliği)
**Başlangıç HEAD:** `461dd828f3cc91d2475ea5ce58c7b6593a91bb57` (`HEAD == origin/main`)
**Önceki Rapor Tabanı:** `738650ff` (`424` M3 V2 morfem) → **Güncel Taban:** `461dd828` (**`435` M3 V2 morfem**: `433 CONFIRMED`, `1 PROPOSED` = `R-SHU`, `1 HOLD` = `R-GE`; `14` kaynak)
**Sertifikalı Veri Etiketi:** `v1.0.0-data-certified` → `26757bbe3caf11bd5774400e226c9e9852c3a6ce` (dokunulmadı)
**M3 Canlı Entegrasyon:** **`NO-GO`** (korundu)

> [!NOTE]
> Bu sürüm, `AG-DICT-ADY-MORPHEME-101` (`461dd828`) sonrasında **`435` M3 V2 morfemi** (`+10` ADY, `+1` KBD `-бы`; `M-CH1E`/`M-ZEDE`/`M-RE` metadata güncellemeleri) ve `AG_DICT_ADY_MORPHEME_101_DECISIONS.csv` kanıtlarıyla deterministik (`sorted(lexemeIds)`) olarak yenilenmiştir.

---

## 1. Yönetici Özeti

- **İncelenen kanonik kök sayısı:** **`4.671`** (`roots.json`; `0` kullanılmayan kök, `0` kırık `lexeme → root`, `word_family → root` veya `family → root` referansı).
- **İncelenen lexeme sayısı:** **`48.729`** (`KBD: 33.242`, `ADY: 9.292`, `COMMON: 6.195`).
- **Dış referans kapsamı:** `amaltus_morf.json` (`1.018` ham anahtar / `AMALTUS_MORF_095_UNITS.csv` `1.863` birim; **Kabardeyce temel kaynak**) ve `morphemes_v2.json` (**`435`** kayıt; `22` `adyghe`, `109` `both`, `230` `kabardian`, `72` `unspecified`, `2` `PROPOSED/HOLD`).
- **Eşleşme sonuçları:** `4.671` kökün **`474`**'ü (`%10,15`) Amaltus (`415`) ve/veya M3 V2 (`262`) ile biçim/kimlik düzeyinde kesişmiş (her ikisinde birden `203`); **`4.197`**'si (`%89,85`) `NOT_FOUND` olarak kalmıştır (`214`'ü `ADY_ONLY` olup KBD tabanlı Amaltus'ta bulunmaması **hata değildir**).
- **`424 → 435` (`101` Etkisi):** `101` kapsamında eklenen/güncellenen kayıtlardan **`4` kök** doğrudan etkilendi: `R-BY` (`бы`, `M-BY;M-BY-ERG-KBD`, `101:CONFIRMED_ADDED`), `R-P` (`п`, `101:CONFIRMED_ADDED` `-п` allomorfu), `R-RE` (`-рэ`, `ADY_ONLY`, `101:METADATA_UPDATED` `TAOV_1967;GUNCHOKOVA_TERCHUKOVA_2010`), `R-ME` (`мэ`, `101:HELD_REVIEW`).
- **1.500 temel kök kapsama sonucu (tekrarsız lexeme birleşimi):**
  - **Genel (`rootIds` sırasıyla İlk 1.500):** **`38.274 / 48.729` (`%78,54`)** toplam söz varlığı; **`%91,35`** köklü söz varlığı (`41.899`).
  - **Açgözlü küme örtme (Greedy Set-Cover) üst sınırı (İlk 1.500):** **`38.660 / 48.729` (`%79,34`)** toplam; **`%92,27`** köklü söz varlığı.
  - **`94` `R-LOAN-*` / `R-BORROWED-*` grup-havuzu kökü dışlandığında (`4.577` kök):** **`35.931 / 48.729` (`%73,74`)**.
  - **Ödünç sözcükler ve özel adlar dışlandığında (`43.733` yerli lexeme):** **`34.797 / 43.733` (`%79,57`)** tüm yerli; **`34.797 / 36.973` (`%94,11`)** köklü yerli söz varlığı.
  - **Kritik ayrım (Kök bağlantısı vs. doğrulanmış türetim):** İlk 1.500 kökün kapsadığı `38.274` lexeme'nin yalnızca **`2.593`'ünde (`%6,77`)** `derivation.components` ve yalnızca **`13`'ünde (`%0,03`)** `derivation.morphemeIds` doludur!
- **Bilimsel Hüküm:** *“~1.500 temel kök”* hipotezi, **istatistiksel kapsama** açısından KBD ve yerli köklü söz varlığında **güçlü biçimde desteklenmekte** (`%91–94`), ancak **tüm sözlük, ADY lehçesi, doğrulanmış morfolojik türetim kuralları ve tarihsel/dilbilimsel kök birliği** açısından **kısmi / koşullu olarak desteklenmektedir**. Mevcut kanıtlarla `4.671` kökün topluca ~`1.500`'e indirilmesi **bilimsel olarak erken ve güvensizdir**.

---

## 2. Başlangıç ve Referans Bütünlüğü Doğrulaması

| Gösterge | Sayı | Durum |
|---|---:|---|
| `roots.json` (kanonik kök) | `4.671` | PASS |
| `lexemes.json` (kanonik sözcük) | `48.729` | PASS |
| `word_families.json` (sözcük ailesi) | `7.949` (`5.413` `rootId` dolu, `2.536` `rootId` boş) | PASS |
| `families.json` (kök ailesi) | `7.949` | PASS |
| `morphemes_v2.json` (M3 V2) | **`435`** (`433 CONFIRMED`, `1 PROPOSED`, `1 HOLD`) | PASS |
| `morpheme_sources.json` | **`14`** (dahil `AMALTUS_MORF`, `KUMAKHOV_VAMLING_1995`, `TAOV_1967`, `GUNCHOKOVA_TERCHUKOVA_2010`) | PASS |
| `amaltus_morf.json` / `095 UNITS` | `1.018` ham anahtar / `1.863` birim (KBD temel) | PASS |
| `dangling_lex_root_refs` | `0` | PASS |
| `dangling_wf_root_refs` | `0` | PASS |
| `dangling_fam_root_refs` | `0` | PASS |
| `dangling_root_lex_refs` | `0` | PASS |
| `unused_roots_count` (`0` lexeme) | `0` | PASS |
| `root.lexemeIds` vs ters `rootIds` farkı | `1.444` kök (`1.444` altküme = birincil `rootId`, `0` üstküme) | **BİLGİ / NOT** |

> **Kök-WF İlişkisi:** `4.671` kökün `3.854`'ü `1` WordFamily'ye, `474`'ü `2+` WordFamily'ye bağlıdır; `343` kökün `word_families.json` içinde `rootId` eşleşmesi yoktur (`0_wf`). Buna karşılık `7.949` WordFamily kaydının `2.536`'sında `rootId` alanı boştur.

---

## 3. `4.671` Kök–Morfem Karşılaştırması (`435` M3 V2 ile Deterministik)

Tüm `4.671` kökün tekil satır matrisi: [`AG_DICT_ROOT_MORPHEME_098_MATRIX.csv`](AG_DICT_ROOT_MORPHEME_098_MATRIX.csv) (`4.671` satır, `19` sütun; `sorted(lexemeIds)` ile deterministik).

### 3.1 Altı Sınıflı Eşleşme Dağılımı

*Kritik kural: Yalnızca aynı yazılışa sahip olmak iki kaydın aynı kök olduğunu kanıtlamaz.*

| Sınıf | Kök Sayısı | Oran | Açıklama |
|---|---:|---:|---|
| `NOT_FOUND` | `4.197` | `%89,85` | Amaltus ve M3 V2'de eşleşme yok (`214`'ü `ADY_ONLY` — KBD kaynaklı eksiklik **hata değildir**; `93`'ü boş `form`'lu kayıt) |
| `ROOT_AFFIX_CONFLICT` | `168` | `%3,60` | Kök kaydı, Amaltus/V2'de ek/preverb olarak veya hem kök hem ek olarak kayıtlı ya da öncelikli çelişkili |
| `EXACT_FORM_AND_FUNCTION` | `123` | `%2,63` | Biçim ve kök işlevi eşleşiyor; anlamsal örtüşme veya doğrudan V2 kök kimliği doğrulandı |
| `HOMOGRAPH_DIFFERENT_FUNCTION` | `91` | `%1,95` | Aynı biçim, ancak farklı işlev (ör. serbest işlev sözcüğü) veya iki tarafta da Rusça gloss olup sıfır örtüşme |
| `ORTHOGRAPHIC_VARIANT` | `56` | `%1,20` | Paloçka (`I`/`1`/`ӏ`↔`Ӏ`), `гь`↔`гъ`, `уы`↔`у` veya lehçe varyantı üzerinden eşleşme |
| `UNVERIFIED` | `36` | `%0,77` | Biçim eşleşiyor fakat çapraz-dilli (TR↔RU) otomatik kanıt yetersiz; uzman incelemesi gerekir |
| **Toplam** | **`4.671`** | **`%100,00`** | Amaltus: **`415`** · V2: **`262`** · Her ikisi: **`203`** · En az biri: **`474`** · Akademik kaynak izi: **`405`** |

### 3.2 Lehçe Kapsamına Göre Kırılım

| Lehçe Kapsamı | Toplam | `EXACT` | `ORTH_VAR` | `HOMOGRAPH` | `ROOT_AFFIX` | `UNVERIFIED` | `NOT_FOUND` |
|---|---:|---:|---:|---:|---:|---:|---:|
| `KBD_ONLY` | `2.558` | `27` | `26` | `17` | `14` | `6` | `2.468` |
| `MIXED_WITH_COMMON` | `1.370` | `88` | `22` | `68` | `139` | `28` | `1.025` |
| `COMMON_ONLY` | `417` | `5` | `4` | `4` | `6` | `0` | `398` |
| `ADY_ONLY` | `219` | `0` | `0` | `1` | `4` | `0` | **`214`** (`ADY_ONLY_NOT_ERROR_IN_KBD_AMALTUS`) |
| `MIXED_KBD_ADY` | `107` | `3` | `4` | `1` | `5` | `2` | `92` |
| **Toplam** | **`4.671`** | **`123`** | **`56`** | **`91`** | **`168`** | **`36`** | **`4.197`** |

> **Determinizm Düzeltmesi Notu:** İlk `098` sürümünde (`738650ff`), `lex_by_root` Python kümesi (`set`) sırasız okunduğu için `EXACT_FORM_AND_FUNCTION` (`128`) ↔ `HOMOGRAPH_DIFFERENT_FUNCTION` (`87`) ↔ `UNVERIFIED` (`35`) sınırında küçük sözlük-sırası dalgalanması vardı. Bu sürümde `sorted(lids)` kullanılarak sonuçlar tamamen deterministik hâle getirilmiştir (`123` / `91` / `36`).

### 3.3 `424 → 435` (`101`) Kök–Morfem Etkisi

| Root ID | Biçim | Kapsam | Lexeme | V2 Eşleşmeleri | Sınıf | Kanıt İzi |
|---|---|---|---:|---|---|---|
| `R-BY` | `бы` | `MIXED_WITH_COMMON` | `5` | **`M-BY;M-BY-ERG-KBD`** | `ROOT_AFFIX_CONFLICT` | `TAOV_1967;096:UNCERTAIN_170;101:CONFIRMED_ADDED` |
| `R-P` | `п` | `MIXED_WITH_COMMON` | `351` | — | `ROOT_AFFIX_CONFLICT` | `096:CONFLICT_19;101:CONFIRMED_ADDED` *(`-п` allomorf)* |
| `R-RE` | `-рэ` | `ADY_ONLY` | `1` | `M-RE` | `ROOT_AFFIX_CONFLICT` | `TAOV_1967;GUNCHOKOVA_TERCHUKOVA_2010;096:UNCERTAIN_170;101:METADATA_UPDATED` |
| `R-ME` | `мэ` | `KBD_ONLY` | `2` | `M-ME` | `ROOT_AFFIX_CONFLICT` | `MATASOVIC_2010;096:CONFLICT_19;101:HELD_REVIEW` |

---

## 4. Kök Kapsama Analizi (`48.729` Lexeme)

Tam nicel tablo: [`AG_DICT_ROOT_MORPHEME_098_COVERAGE.csv`](AG_DICT_ROOT_MORPHEME_098_COVERAGE.csv) (`164` satır).

### 4.1 Genel ve Lehçe Bazlı Temel Envanter

| Kapsam | Toplam Lexeme | Köklü (`rootIds`) | Köksüz | Tek-köklü (`=1`) | Çok-köklü (`≥2`) | WF Bağlı |
|---|---:|---:|---:|---:|---:|---:|
| **`ALL`** | **`48.729`** | **`41.899` (`%85,98`)** | **`6.830` (`%14,02`)** | `28.880` (`%59,27`) | **`13.019` (`%26,72`)** | `41.897` |
| `KBD` | `33.242` | `33.200` (`%99,87`) | `42` (`%0,13`) | `22.864` | `10.336` | `33.200` |
| `ADY` | `9.292` | `2.514` (`%27,06`) | **`6.778` (`%72,94`)** | `2.388` | `126` | `2.513` |
| `COMMON` | `6.195` | `6.185` (`%99,84`) | `10` (`%0,16`) | `3.628` | `2.557` | `6.184` |

*(Çok-köklü kırılım: `2` kök `8.900`, `3` kök `3.301`, `4+` kök `818`. Köksüz ADY: `6.335` `native`, `258` açık `ADR-ROOTS-007` notlu, `142` `inherited`, `23` `loanword`, `20` `borrowed`.)*

### 4.2 Tekrarsız Kök Kapsama Eğrisi (`ALL = 48.729`, Köklü `= 41.899`)

| Kök Sayısı (`Top N`) | `rootIds` Birleşimi | `%` Toplam | `%` Köklü | Birincil Kök (`rootId`) | Greedy Üst Sınır | `%` Toplam (Greedy) |
|---:|---:|---:|---:|---:|---:|---:|
| Top `100` | `25.041` | `%51,39` | `%59,77` | — | — | — |
| Top `250` | `29.859` | `%61,28` | `%71,26` | — | — | — |
| **Top `500`** | **`33.432`** | **`%68,61`** | **`%79,79`** | `32.800` (`%67,31`) | `34.165` | `%70,11` |
| **Top `1.000`** | **`36.763`** | **`%75,44`** | **`%87,74`** | `36.591` (`%75,09`) | `37.263` | `%76,47` |
| **Top `1.500`** | **`38.274`** | **`%78,54`** | **`%91,35`** | `38.335` (`%78,67`) | **`38.660`** | **`%79,34`** |
| Top `2.000` | `39.193` | `%80,43` | `%93,54` | `39.336` (`%80,72`) | — | — |
| Top `3.000` | `40.330` | `%82,76` | `%96,26` | `40.404` (`%82,92`) | — | — |
| Tümü (`4.671`) | `41.899` | `%85,98` | `%100,00` | `41.899` (`%85,98`) | — | — |

### 4.3 Lehçe Bazlı İlk `500 / 1.000 / 1.500` Kök Kapsaması

| Lehçe (Aktif Kök) | `Top N` | Küresel İlk N → `%` Toplam | Küresel İlk N → `%` Köklü | Lehçe-İçi İlk N → `%` Toplam | Lehçe-İçi İlk N → `%` Köklü |
|---|---:|---:|---:|---:|---:|
| **`KBD`** (`4.012`) | `500` | `26.529` (`%79,81`) | `%79,91` | `26.625` (`%80,09`) | `%80,20` |
| **`KBD`** (`4.012`) | `1.000` | `29.231` (`%87,93`) | `%88,05` | `29.379` (`%88,38`) | `%88,49` |
| **`KBD`** (`4.012`) | **`1.500`** | **`30.444` (`%91,58`)** | **`%91,70`** | **`30.591` (`%92,03`)** | **`%92,14`** |
| **`ADY`** (`818`) | `500` | `1.924` (`%20,71`) | `%76,53` | `2.234` (`%24,04`) | `%88,86` |
| **`ADY`** (`818`) | `1.000` | `2.111` (`%22,72`) | `%83,97` | `2.514` (`%27,06` — `818` kök) | `%100,00` |
| **`ADY`** (`818`) | **`1.500`** | **`2.207` (`%23,75`)** | **`%87,79`** | **`2.514` (`%27,06` — `818` kök)** | **`%100,00`** |
| **`COMMON`** (`1.787`) | `500` | `4.979` (`%80,37`) | `%80,50` | `5.209` (`%84,08`) | `%84,22` |
| **`COMMON`** (`1.787`) | `1.000` | `5.421` (`%87,51`) | `%87,65` | `5.641` (`%91,06`) | `%91,20` |
| **`COMMON`** (`1.787`) | **`1.500`** | **`5.623` (`%90,77`)** | **`%90,91`** | **`5.978` (`%96,50`)** | **`%96,65`** |

### 4.4 Kök Bağlantısı ile Doğrulanmış Morfolojik Türetimin Ayrımı

| Kapsam | `derivation` Boş Değil | `derivation.components` Dolu | `derivation.morphemeIds` Dolu |
|---|---:|---:|---:|
| `ALL` (`48.729`) | `10.234` (`%21,00`) | **`2.633` (`%5,40`)** | **`16` (`%0,03`)** |
| `KBD` (`33.242`) | `5.071` (`%15,25`) | `785` (`%2,36`) | `1` (`%0,00`) |
| `ADY` (`9.292`) | `1.380` (`%14,85`) | `422` (`%4,54`) | `15` (`%0,16`) |
| `COMMON` (`6.195`) | `3.783` (`%61,07`) | `1.426` (`%23,02`) | `0` (`%0,00`) |
| **İlk `500` kapsam içi** (`33.432`) | — | `2.470` (`%7,39`) | `10` (`%0,03`) |
| **İlk `1.000` kapsam içi** (`36.763`) | — | `2.566` (`%6,98`) | `12` (`%0,03`) |
| **İlk `1.500` kapsam içi** (`38.274`) | — | **`2.593` (`%6,77`)** | **`13` (`%0,03`)** |

---

## 5. “1.500 Temel Kök Hipotezi” — 6 Sorunun Bilimsel Yanıtı

### 1. İlk 1.500 kök, toplam lexeme'lerin yüzde kaçını kapsıyor?
- Ham `rootIds` sıralamasında **`%78,54`** (`38.274 / 48.729`), köklü söz varlığının **`%91,35`**'i (`38.274 / 41.899`), Greedy üst sınırda **`%79,34`** (`38.660 / 48.729`).
- `94` yapay grup-havuzu kökü (`R-LOAN-RUS = 2.102`, `R-BORROWED-AR = 80`, `R-BORROWED-TUR = 75`, `R-LOAN-ENG = 72` vb.) dışlandığında **`%73,74`** (`35.931 / 48.729`).

### 2. Aynı kökün varyantları ayrı Root ID olarak sayılmış mı?
**Evet.** `93` boş-biçimli kök dışında `4.578` kök **`4.530`** benzersiz normalize Kiril biçime denk gelir; **`37`** biçim kümesinde **`49`** fazladan Root ID vardır:
- **Gerçek mükerrer/bölünmüş adaylar:** `R-SHHYE`/`R-SHCHH` (`щхьэ`, `968`/`466`), `R-PS`/`R-PSE` (`псэ`, `407`/`132`), `R-BZE`/`R-BZ` (`бзэ`, `166`/`150`), `R-BLE`/`R-BL` (`блэ`, `123`/`80`), `R-SHCH`/`R-SHCHY` (`щы`, `527`/`2`), `R-TSYKHU`/`R-TSYXU` (`цӀыху`, `50`/`44`), `R-KUE`/`R-QUE-2` (`къуэ`, `116`/`1`).
- **Gerçek eşsesliler (birleştirilmemeli):** `дзэ` (*ordu* ≠ *diş*), `бгъу` (*yan* ≠ *9*), `хы` (*deniz* ≠ *6* ≠ *-хы çıkarmak*), `шу` (*şölen* ≠ *iplik* ≠ *kuş sesi*).

### 3. Birleşik sözcükler kapsama hesabını nasıl etkiliyor?
- `13.019` çok-köklü lexeme (`len(rootIds) ≥ 2`) vardır. İlk `1.500` kök:
  - En az `1` kurucu kök: **`13.000 / 13.019` (`%99,85`)**
  - **Tüm** kurucu kökler: **`12.406 / 13.019` (`%95,29`)**
  - Hiçbir kök yok: **`19 / 13.019` (`%0,15`)**
- Bu güçlü bir birleşim yoğunlaşmasıdır; ancak `derivation.morphemeIds` yalnız `%0,03` olduğundan her bileşenin gerçekten `root + root` mü yoksa `preverb + root` mü olduğu henüz mekanik olarak doğrulanmamıştır.

### 4. Ödünç sözcükler ve özel adlar çıkarıldığında sonuç değişiyor mu?
- Münhasıran ödünç kökü: **`1.137 / 4.671` (`%24,34`)** · `propn`: `194` lexeme (`24` münhasır özel-ad kökü).
- Ödünç ve özel adlar çıkarıldığında (`43.733` yerli lexeme, `3.513` aktif kök):
  - Top `500`: `30.452` (`%69,63` yerli toplam / `%82,36` köklü yerli)
  - Top `1.000`: `33.499` (`%76,60` yerli toplam / `%90,60` köklü yerli)
  - **Top `1.500`: `34.797` (`%79,57` yerli toplam / `%94,11` köklü yerli)**

### 5. ADY ve KBD için ayrı kapsama oranları nedir?
- **`KBD`:** Küresel İlk `1.500` = **`%91,58`** (`%91,70` köklü); KBD-içi İlk `1.500` = **`%92,03`** (`%92,14` köklü).
- **`COMMON`:** Küresel İlk `1.500` = **`%90,77`**; COMMON-içi İlk `1.500` = **`%96,50`**.
- **`ADY`:** Küresel İlk `1.500` = **`%23,75`** (`2.207 / 9.292`; `%87,79` köklü — `818` aktif kök, `6.778` köksüz ADY). ADY'de kök çözümlemesi tamamlanmadan hipotez ADY için ne doğrulanabilir ne çürütülebilir.

### 6. Mevcut Root ID sayısı gerçek bağımsız kök sayısını olduğundan fazla gösteriyor olabilir mi?
**Kısmen evet — ancak bu, toplu `4.671 → 1.500` indirgeme için bilimsel kanıt değildir.** Şişme kaynakları somut olarak şunlardır:
- **`1.137`** münhasıran ödünç kökü (`%24,34`) ve **`94`** yapay `R-LOAN-*`/`R-BORROWED-*` grup-havuzu kimliği,
- **`24`** münhasıran özel-ad (`propn`) kökü,
- **`37`** biçim kümesindeki **`49`** fazladan ID'nin gerçek mükerrer alt kümesi (`R-SHHYE/R-SHCHH`, `R-PS/R-PSE`, `R-BZE/R-BZ`, `R-BLE/R-BL` vb.),
- **`2.358`** singleton (`lexeme=1`) kök (medyan = `1`, ortalama = `13,42`).

*Bununla birlikte `4.197` kök Amaltus/V2 dışında kaldığı, gerçek eşsesliler birleştirilemeyeceği ve `derivation.morphemeIds` yalnız `%0,03` olduğu için **istatistiksel kapsama** ile **tarihsel/dilbilimsel kök birliği** kesinlikle karıştırılmamalıdır.*

| Destekleyen Kanıtlar | Çürüten / Sınırlayan Kanıtlar |
|---|---|
| İlk `1.500` kök köklü lexeme'lerin `%91,35`'ini (greedy `%92,27`), köklü yerlilerin **`%94,11`'ini** kapsar. | Toplam `48.729`'da `%78,54`; `94` grup-havuzu kökü çıkınca **`%73,74`**. |
| `13.019` çok-köklü maddenin `%95,29`'unun tüm kurucu kökleri İlk `1.500`'dedir. | `derivation.components` **`%5,40`**, `derivation.morphemeIds` **`%0,03`** (morfolojik kural kanıtı eksik). |
| `KBD` (`%91,58–92,03`) ve `COMMON` (`%90,77–96,50`) güçlü Pareto yoğunlaşması gösterir. | `ADY`'de toplam kapsama yalnızca **`%23,75`** (`6.778` köksüz ADY). |
| `37` çoklu-ID kümesinde gerçek bölünmüş mükerrerler mevcut. | `1.137` ödünç kök, `2.358` singleton, `4.197` eşleşmeyen kök ve gerçek eşsesliler (`дзэ`, `бгъу`, `хы`, `шу`) var. |

---

## 6. Öncelikli İnceleme (Önceki Kararlar Yeniden Açılmadan)

1. **`099`'dan ertelenen `25` kök adayı:** `13`'ü `roots.json`'da mevcut (`R-AFE`, `R-BASH`, `R-GYN`, `R-DZHE_1`, `R-EBZ`, `R-ZHE`, `R-KUNTKH`, `R-LAZHE`, `R-NUM-10`, `R-PSHCHY`, `R-KHAD`, `R-KHEK`, `R-SHED`), `12`'si yoktur (`Ӏуэн`, `Ӏыхъэ`/`Iыхьэ` `хь≠хъ`, `адыгэ`, `бжы`, `гъасэ`, `дахэ`, `жыжьэ`, `лъы`, `пкъы`, `пщты`, `уанэ`, `хъы/хьы`).
2. **`M-ME` işlev çelişkisi (`096` + `KV1995`):** `M-ME` (`мэ-`, `CONFIRMED`, *"olumsuzluk oneki"*) korunmuş olup `KV1995` (`s. 96 Table 1`) çekimsiz olumsuzluk önekinin `mE-` (`мы-`) olduğunu gösterir; `101`'de otomatik değiştirilmedi (`101:HELD_REVIEW`).
3. **`R-SHU` çoklu anlam (`PROPOSED`):** V2'de `proposedId: M-SHU` (*atli, suvari*), `roots.json`'da `3` ayrı kök (`R-SHU` *şölen* `17`, `R-SHU-2` *iplik* `1`, `R-SHU-3` *kuş sesi* `1`).
4. **`R-GE` faktitif / ettirgen ayrımı (`HOLD`):** `M-GA` (`гъэ-`, `CONFIRMED`) ile `legacyId: R-GE` (`HOLD`) ayrıdır; Amaltus'un `гъэ` / `гьэ` / `гьа` / `уы` ayrımı korunur (Kumahov 2013, s. 69).
5. **`-лэ` yanlış eşleşmesi (`096`):** `AM-01227..01231` KBD birimleri ADY örneklerinden hareketle `COMMON` yapılmaz.
6. **Paloçka varyantları (`ORTHOGRAPHIC_VARIANT: 56`):** `R-LIY` (`лӀы`/`лIы`), `R-TIY` (`тӀы`/`тIы`), `R-PKE` (`пкӀэ`/`пкIэ`), `R-TKU` (`ткӀу`/`ткIу`), `R-TEP` (`тӀэпӀ`/`тIэпI`), `R-SHCHYH` (`щӀыхь`/`щIыхь`). `Ӏ` asla soyulmaz.
7. **Kök / önek / sonek karışıklıkları (`ROOT_AFFIX_CONFLICT: 168`):** Yüksek üretkenlikli somatik/uzamsal tek-heceli kökler (`R-GU` `1.581`, `R-1E` `1.520`, `R-LHE` `1.423`, `R-SH1Y` `1.019`, `R-NE` `901`, `R-K` `782`, `R-PE` `634`) ikili `R-*` / `M-*` ad uzayında korunmalıdır.

---

## 7. Güvenlik Sınırları ve Doğrulama (`461dd828` SHA-256)

| Kanonik Dosya | SHA-256 (`461dd828`) | Durum |
|---|---|---|
| `public/data/linguistic/morphemes_v2.json` | `AE8B8C3C2E35620E22BBF86806C4A0F0126537E109D1D516AFAC93BACB9C218B` | DEĞİŞMEDİ |
| `public/data/linguistic/morpheme_sources.json` | `70B8CBC5EBF3CEAFE8853C51B6679082CC74D4C616AE71AA3D14875A7F2DC322` | DEĞİŞMEDİ |
| `public/data/linguistic/morphemes.json` (V1) | `A5F976FDAD550AAC1B31102B2582451C554CEC08FA36696A344F7A094BEB9B3C` | DEĞİŞMEDİ |
| `public/data/linguistic/lexemes.json` | `BFF8BFA5F79CA6D5684B914785698F4EB9EC15003AF4BFEFFD81C70F979A6E45` | DEĞİŞMEDİ |
| `public/data/linguistic/roots.json` | `4A19F755A617994B7AC7F6260C5F7A60AD93F2795B8E3329FF3474ECD1B41023` | DEĞİŞMEDİ |
| `public/data/linguistic/word_families.json` | `E168D057547B88F7895908C150A0ED811585C96691BB805622318E5E8622ABFC` | DEĞİŞMEDİ |
| `public/data/linguistic/families.json` | `F050922AB1FBFBFA819193B950E370D37C6456CCD3CEB81A7B476A609B8DBC90` | DEĞİŞMEDİ |
| `public/data/linguistic/concepts.json` | `F70E08BAD7E69E43EF1B26E79016E8FDECDE61DA1E65E15F4B3A667679ADB03C` | DEĞİŞMEDİ |

- `AG_DICT_ROOT_MORPHEME_098_MATRIX.csv`: `4.671` veri satırı, `bad=0` · `AG_DICT_ROOT_MORPHEME_098_COVERAGE.csv`: `164` veri satırı, `bad=0`
- `validate:data`: **`57/57 PASS`** · `PRIVACY_LEAKS=0` · `TRAILING_WS=0`
- GRAPH-001F karantinası, `v1.0.0-data-certified`, paralel `6` dosya ve `AG_DICT_ADY_MORPHEME_100_*`: **dokunulmadı**
- **M3 canlı entegrasyon: `NO-GO`**
