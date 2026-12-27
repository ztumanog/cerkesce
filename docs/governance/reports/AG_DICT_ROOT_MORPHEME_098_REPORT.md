# AG-DICT-ROOT-MORPHEME-098 — Kök–Morfem Karşılaştırması ve 1.500 Temel Kök Hipotezi

**Tarih:** 2026-12-27
**Çalışma Türü:** Salt-okunur nicel analiz, karşılaştırma ve hipotez testi (sıfır kanonik veri değişikliği)
**Görev Emri Başlangıç Referansı:** `8c8cb990`
**Gerçek Çalışma Başlangıç HEAD:** `5541e61e617781155aacf8ccab59434aa42691df` (`HEAD == origin/main`, 099 sonrası güncel V2 = `424` kayıt)
**Sertifikalı Veri Etiketi:** `v1.0.0-data-certified` → `26757bbe3caf11bd5774400e226c9e9852c3a6ce` (dokunulmadı)
**M3 Canlı Entegrasyon:** **`NO-GO`** (korundu)

> [!NOTE]
> Bu görev emri `8c8cb990` sonrası hazırlanmış, ancak yürütme öncesinde `AG-DICT-AMALTUS-M3-IMPORT-099` (`5541e61e`) tamamlanarak M3 V2 envanteri `387 → 424` kayda yükselmiştir. Analiz güncel `HEAD` (`5541e61e`) ve güncel `morphemes_v2.json` (`424` kayıt: `422 CONFIRMED`, `1 PROPOSED`, `1 HOLD`) üzerinde yürütülmüştür.

---

## 1. Yönetici Özeti

- **İncelenen kanonik kök sayısı:** **`4.671`** (`roots.json`; `0` kullanılmayan kök, `0` kırık `lexeme → root`, `word_family → root` veya `family → root` referansı).
- **İncelenen lexeme sayısı:** **`48.729`** (`KBD: 33.242`, `ADY: 9.292`, `COMMON: 6.195`).
- **Dış referans kapsamı:** `amaltus_morf.json` (`1.018` ham anahtar / `AMALTUS_MORF_095_UNITS.csv` `1.863` birim; **Kabardeyce temel kaynak**) ve `morphemes_v2.json` (`424` kayıt).
- **Eşleşme sonuçları:** `4.671` kökün **`474`**'ü (`%10,15`) Amaltus (`415`) ve/veya M3 V2 (`262`) ile biçim/kimlik düzeyinde kesişmiş (her ikisinde birden `203`); **`4.197`**'si (`%89,85`) `NOT_FOUND` olarak kalmıştır (`214`'ü `ADY_ONLY` olup KBD tabanlı Amaltus'ta bulunmaması **hata değildir**).
- **1.500 temel kök kapsama sonucu (tekrarsız lexeme birleşimi):**
  - **Genel (`rootIds` sırasıyla İlk 1.500):** **`38.274 / 48.729` (`%78,54`)** toplam söz varlığı; **`%91,35`** köklü söz varlığı (`41.899`).
  - **Açgözlü küme örtme (Greedy Set-Cover) üst sınırı (İlk 1.500):** **`38.660 / 48.729` (`%79,34`)** toplam; **`%92,27`** köklü söz varlığı.
  - **94 `R-LOAN-*` / `R-BORROWED-*` grup-havuzu kökü dışlandığında (gerçek/aday kökler, `4.577` adet):** **`35.931 / 48.729` (`%73,74`)**.
  - **Ödünç sözcükler ve özel adlar dışlandığında (yerli ve özel ad dışı `43.733` lexeme):** **`34.797 / 43.733` (`%79,57`)** tüm yerli söz varlığı; **`34.797 / 36.973` (`%94,11`)** köklü yerli söz varlığı.
  - **Kritik ayrım (Kök bağlantısı vs. doğrulanmış türetim):** İlk 1.500 kökün kapsadığı `38.274` lexeme'nin yalnızca **`2.593`'ünde (`%6,77`)** `derivation.components` ve yalnızca **`13`'ünde (`%0,03`)** `derivation.morphemeIds` doludur!
- **Bilimsel Hüküm:** *“~1.500 temel kök”* hipotezi, **istatistiksel verimlilik (Zipf benzeri uzun kuyruk)** açısından KBD ve yerli köklü söz varlığında **güçlü biçimde desteklenmekte** (`%91–94` köklü kapsama), ancak **tüm sözlük ve ADY lehçesi ile tarihsel/dilbilimsel kök birliği ve doğrulanmış türetim kuralları** açısından **henüz tam olarak kanıtlanmamıştır / koşullu (kısmi) olarak desteklenmektedir**. Mevcut kanıtlarla `4.671` kök sayısının topluca ~`1.500`'e indirilmesi **bilimsel olarak erken ve güvensizdir**.

---

## 2. Başlangıç ve Referans Bütünlüğü Doğrulaması

| Gösterge | Sayı | Durum |
|---|---:|---|
| `roots.json` (kanonik kök) | `4.671` | PASS |
| `lexemes.json` (kanonik sözcük) | `48.729` | PASS |
| `word_families.json` (sözcük ailesi) | `7.949` (`5.413` `rootId` dolu, `2.536` `rootId` boş) | PASS |
| `families.json` (kök ailesi) | `7.949` | PASS |
| `morphemes_v2.json` (M3 V2) | `424` (`422 CONFIRMED`, `1 PROPOSED`, `1 HOLD`) | PASS |
| `amaltus_morf.json` / `095 UNITS` | `1.018` ham anahtar / `1.863` birim (KBD temel) | PASS |
| `dangling_lex_root_refs` | `0` | PASS |
| `dangling_wf_root_refs` | `0` | PASS |
| `dangling_fam_root_refs` | `0` | PASS |
| `dangling_root_lex_refs` | `0` | PASS |
| `unused_roots_count` (0 lexeme) | `0` | PASS |
| `root.lexemeIds` vs ters `rootIds` farkı | `1.444` kök (`1.444` altküme, `0` üstküme) | **BİLGİ / NOT** |

> **Önemli Şema Bulgusu (`root.lexemeIds` vs `lexeme.rootIds`):** `roots.json` içindeki `lexemeIds` dizisi, `1.444` kökün tamamında `lexemes.json`'daki ters `rootIds` kümesinin **kesin bir altkümesidir** ve `rootId` (birincil kök) sayısına birebir eşittir (ör. `R-GU`: kayıtlı `1.225` = birincil `1.225`, tüm `rootIds` = `1.581`; `R-SHHYE`: kayıtlı `429`, tüm `rootIds` = `968`). Bu nedenle tüm kapsama hesapları `lexemes.json`'dan türetilen **tekrarsız ters indeks (`rootIds`)** üzerinden yapılmış, ayrıca karşılaştırma için birincil kök (`rootId`) eğrisi de verilmiştir.

> **Kök-WF İlişkisi:** `4.671` kökün **`3.854`'ü** 1 WordFamily'ye, **`474`'ü** 2+ WordFamily'ye bağlıdır; **`343`** kökün ise `word_families.json` içinde `rootId` eşleşmesi yoktur (`0_wf`). Buna karşılık `7.949` WordFamily kaydının `2.536`'sında `rootId` alanı boştur.

---

## 3. 4.671 Kök–Morfem Karşılaştırması

Tüm `4.671` kökün tekil satır matrisi: [`AG_DICT_ROOT_MORPHEME_098_MATRIX.csv`](file:///d:/projeler/Cerkesce/docs/governance/reports/AG_DICT_ROOT_MORPHEME_098_MATRIX.csv) (`4.671` satır, `19` sütun; `Root ID`, Kiril biçim, normalize biçim, lehçe kapsamı, KBD/ADY/COMMON/toplam benzersiz lexeme sayısı, WF sayısı, Amaltus anahtarı/türü, V2 ID/rolü/eki/durumu, morfolojik işlev, anlam uyumu, akademik kaynak kanıtı, 6-sınıf etiketi, kısa anlam ve notlar).

### 3.1 Altı Sınıflı Eşleşme Dağılımı

*Kritik ilke: Yalnızca aynı yazılışa sahip olmak iki kaydın aynı kök olduğunu kanıtlamaz; otomatik sözlüksel anlam örtüşmesi veya doğrudan V2 kök kimliği bulunmayan eşyazımlı kayıtlar `EXACT_FORM_AND_FUNCTION` olarak etiketlenmemiştir.*

| Sınıf | Kök Sayısı | Oran | Açıklama |
|---|---:|---:|---|
| `NOT_FOUND` | `4.197` | `%89,85` | Amaltus ve M3 V2'de eşleşme yok (`214`'ü `ADY_ONLY` — KBD kaynaklı eksiklik **hata değildir**; `93`'ü boş `form`'lu grup-havuzu/özel kayıt) |
| `ROOT_AFFIX_CONFLICT` | `168` | `%3,60` | Kök kaydı, Amaltus/V2'de önek/sonek/preverb/ek olarak veya aynı biçimde hem kök hem ek olarak kayıtlı ya da 093/096 öncelikli çelişkili |
| `EXACT_FORM_AND_FUNCTION` | `128` | `%2,74` | Biçim ve kök işlevi eşleşiyor; anlamsal örtüşme veya doğrudan V2 kök kimliği doğrulandı |
| `HOMOGRAPH_DIFFERENT_FUNCTION` | `87` | `%1,86` | Aynı biçim, ancak farklı işlev (ör. serbest işlev sözcüğü/bağlaç/edat) veya iki tarafta da Rusça gloss olup sıfır örtüşme |
| `ORTHOGRAPHIC_VARIANT` | `56` | `%1,20` | Paloçka (`I`/`1`/`ӏ`↔`Ӏ`), `гь`↔`гъ`, `уы`↔`у` veya lehçe varyantı üzerinden eşleşme (büyük çoğunluğu Amaltus ham paloçka farkı) |
| `UNVERIFIED` | `35` | `%0,75` | Biçim eşleşiyor fakat çapraz-dilli (TR↔RU) otomatik kanıt yetersiz; insan/akademik inceleme gerekli |
| **Toplam** | **`4.671`** | **`%100,00`** | Amaltus eşleşen: **`415`** · V2 eşleşen: **`262`** · Her ikisi: **`203`** · En az biri: **`474`** · Akademik kaynak izi bulunan: **`405`** |

### 3.2 Lehçe Kapsamına Göre Kırılım

| Lehçe Kapsamı | Toplam | `EXACT` | `ORTH_VAR` | `HOMOGRAPH` | `ROOT_AFFIX` | `UNVERIFIED` | `NOT_FOUND` |
|---|---:|---:|---:|---:|---:|---:|---:|
| `KBD_ONLY` | `2.558` | `26` | `26` | `18` | `14` | `6` | `2.468` |
| `MIXED_WITH_COMMON` | `1.370` | `94` | `22` | `63` | `139` | `27` | `1.025` |
| `COMMON_ONLY` | `417` | `5` | `4` | `4` | `6` | `0` | `398` |
| `ADY_ONLY` | `219` | `0` | `0` | `1` | `4` | `0` | **`214`** (`ADY_ONLY_NOT_ERROR_IN_KBD_AMALTUS`) |
| `MIXED_KBD_ADY` | `107` | `3` | `4` | `1` | `5` | `2` | `92` |
| **Toplam** | **`4.671`** | **`128`** | **`56`** | **`87`** | **`168`** | **`35`** | **`4.197`** |

> **Önemli Gözlem:** Yüksek üretkenlikli `EXACT_FORM_AND_FUNCTION` örnekleri: `R-SHCHH` (`щхьэ`, `466`), `R-PS` (`псэ`, `407`), `R-HAE` (`хьэ`, `343`), `R-PSY` (`псы`, `319`), `R-PSHCH` (`пщэ`, `305`), `R-IN` (`ин`, `275`), `R-UNE` (`унэ`, `156`). Çoğu yüksek üretkenlikli tek-heceli kök (`R-GU` `1.581`, `R-1E` `1.520`, `R-LHE` `1.423`, `R-SH1Y` `1.019`, `R-NE` `901`, `R-K` `782`, `R-PE` `634`), Çerkesçe'nin polisentez doğası gereği aynı anda hem isim/fiil kökü hem de uzamsal/somatik preverb/ek olarak işlev gördüğü için **`ROOT_AFFIX_CONFLICT`** sınıfına düşmüştür.

---

## 4. Kök Kapsama Analizi (`48.729` Lexeme)

Tam nicel tablo: [`AG_DICT_ROOT_MORPHEME_098_COVERAGE.csv`](file:///d:/projeler/Cerkesce/docs/governance/reports/AG_DICT_ROOT_MORPHEME_098_COVERAGE.csv) (`164` satır).

### 4.1 Genel ve Lehçe Bazlı Temel Envanter

| Kapsam | Toplam Lexeme | Köklü (`rootIds`) | Köksüz | Tek-köklü (`=1`) | Çok-köklü (`≥2`) | WF Bağlı |
|---|---:|---:|---:|---:|---:|---:|
| **`ALL`** | **`48.729`** | **`41.899` (`%85,98`)** | **`6.830` (`%14,02`)** | `28.880` (`%59,27`) | **`13.019` (`%26,72`)** | `41.897` |
| `KBD` | `33.242` | `33.200` (`%99,87`) | `42` (`%0,13`) | `22.864` | `10.336` | `33.200` |
| `ADY` | `9.292` | `2.514` (`%27,06`) | **`6.778` (`%72,94`)** | `2.388` | `126` | `2.513` |
| `COMMON` | `6.195` | `6.185` (`%99,84`) | `10` (`%0,16`) | `3.628` | `2.557` | `6.184` |

> **Çok-köklü kırılım (`13.019`):** `2` köklü **`8.900`** (`%68,36`), `3` köklü **`3.301`** (`%25,36`), `4+` köklü **`818`** (`%6,28`).
> **Köksüz `ADY` kırılımı (`6.778`):** `6.335` `native`, `258` açık `ADR-ROOTS-007`/bağımsız notlu, `142` `inherited`, `23` `loanword`, `20` `borrowed`. Bu durum `ADR-ROOTS-007` kapsamında bilinçli olarak korunmuş bağımsız ADY maddelerini (referans: `6.257`) ve henüz kök çözümlemesi yapılmamış ADY sözcüklerini yansıtır.

### 4.2 Tekrarsız Kök Kapsama Eğrisi (`ALL = 48.729`, Köklü `= 41.899`)

Hiçbir lexeme iki kez sayılmamıştır:

| Kök Sayısı (`Top N`) | `rootIds` Birleşimi | `%` Toplam (`48.729`) | `%` Köklü (`41.899`) | Birincil Kök (`rootId`) | Greedy Üst Sınır | `%` Toplam (Greedy) |
|---:|---:|---:|---:|---:|---:|---:|
| Top `100` | `25.041` | `%51,39` | `%59,77` | — | — | — |
| Top `250` | `29.859` | `%61,28` | `%71,26` | — | — | — |
| **Top `500`** | **`33.432`** | **`%68,61`** | **`%79,79`** | `32.800` (`%67,31`) | `34.165` | `%70,11` |
| **Top `1.000`** | **`36.763`** | **`%75,44`** | **`%87,74`** | `36.591` (`%75,09`) | `37.263` | `%76,47` |
| **Top `1.500`** | **`38.274`** | **`%78,54`** | **`%91,35`** | `38.335` (`%78,67`) | **`38.660`** | **`%79,34`** |
| Top `2.000` | `39.193` | `%80,43` | `%93,54` | `39.336` (`%80,72`) | — | — |
| Top `3.000` | `40.330` | `%82,76` | `%96,26` | `40.404` (`%82,92`) | — | — |
| Tümü (`4.671`) | `41.899` | `%85,98` | `%100,00` | `41.899` (`%85,98`) | — | — |

> **Not:** `Top 1.500` ve sonrasında `rootId` (birincil kök) sıralamasının birleşimi `rootIds` (tüm kökler) sıralamasından çok az (`38.335` vs `38.274`, `+61` lexeme) yüksektir; çünkü sık kullanılan ikincil köklerin yer aldığı sıralamada bazı nadir tek-köklü maddeler daha erken sıraya girmektedir. Açgözlü küme örtme (`38.660`) bu etkinin matematiksel üst sınırını verir.

### 4.3 Lehçe Bazlı İlk `500 / 1.000 / 1.500` Kök Kapsaması

| Lehçe (Aktif Kök) | `Top N` | Küresel İlk N → `%` Toplam | Küresel İlk N → `%` Köklü | Lehçe-İçi İlk N → `%` Toplam | Lehçe-İçi İlk N → `%` Köklü |
|---|---:|---:|---:|---:|---:|
| **`KBD`** (`4.012` kök) | `500` | `26.529` (`%79,81`) | `%79,91` | `26.625` (`%80,09`) | `%80,20` |
| **`KBD`** (`4.012` kök) | `1.000` | `29.231` (`%87,93`) | `%88,05` | `29.379` (`%88,38`) | `%88,49` |
| **`KBD`** (`4.012` kök) | **`1.500`** | **`30.444` (`%91,58`)** | **`%91,70`** | **`30.591` (`%92,03`)** | **`%92,14`** |
| **`ADY`** (`818` kök) | `500` | `1.924` (`%20,71`) | `%76,53` | `2.234` (`%24,04`) | `%88,86` |
| **`ADY`** (`818` kök) | `1.000` | `2.111` (`%22,72`) | `%83,97` | `2.514` (`%27,06` — `818` kök) | `%100,00` |
| **`ADY`** (`818` kök) | **`1.500`** | **`2.207` (`%23,75`)** | **`%87,79`** | **`2.514` (`%27,06` — `818` kök)** | **`%100,00`** |
| **`COMMON`** (`1.787` kök) | `500` | `4.979` (`%80,37`) | `%80,50` | `5.209` (`%84,08`) | `%84,22` |
| **`COMMON`** (`1.787` kök) | `1.000` | `5.421` (`%87,51`) | `%87,65` | `5.641` (`%91,06`) | `%91,20` |
| **`COMMON`** (`1.787` kök) | **`1.500`** | **`5.623` (`%90,77`)** | **`%90,91`** | **`5.978` (`%96,50`)** | **`%96,65`** |

### 4.4 Kök Bağlantısı ile Doğrulanmış Türetim İlişkisinin Ayrımı

*Bu ayrım hipotezin “ve üretken morfolojik kurallarla açıklanabilir” kısmı için belirleyicidir.*

| Kapsam | `derivation` Boş Değil | `derivation.components` Dolu | `derivation.morphemeIds` Dolu |
|---|---:|---:|---:|
| `ALL` (`48.729`) | `10.234` (`%21,00`) | **`2.633` (`%5,40`)** | **`16` (`%0,03`)** |
| `KBD` (`33.242`) | `5.071` (`%15,25`) | `785` (`%2,36`) | `1` (`%0,00`) |
| `ADY` (`9.292`) | `1.380` (`%14,85`) | `422` (`%4,54`) | `15` (`%0,16`) |
| `COMMON` (`6.195`) | `3.783` (`%61,07`) | `1.426` (`%23,02`) | `0` (`%0,00`) |
| **İlk `500` kapsam içi** (`33.432`) | — | `2.470` (`%7,39`) | `10` (`%0,03`) |
| **İlk `1.000` kapsam içi** (`36.763`) | — | `2.566` (`%6,98`) | `12` (`%0,03`) |
| **İlk `1.500` kapsam içi** (`38.274`) | — | **`2.593` (`%6,77`)** | **`13` (`%0,03`)** |

**Sonuç:** `rootIds` bağlantısı bir lexeme'nin hangi kökle ilişkilendirildiğini gösterir; **morfolojik kural/ek zinciri kanıtı değildir.** `38.274` İlk-1.500 maddesinin `%93,23`'ünde yapılandırılmış türetim bileşeni, `%99,97`'sinde ise `morphemeIds` referansı **mevcut değildir**.

---

## 5. “1.500 Temel Kök Hipotezi” — 6 Sorunun Bilimsel Değerlendirmesi

### Soru 1: İlk 1.500 kök, toplam söz varlığının yüzde kaçını kapsıyor?
- Ham sıralamada **`%78,54`** (`38.274 / 48.729`), köklü söz varlığının **`%91,35`**'i (`38.274 / 41.899`), Greedy üst sınırda **`%79,34`** (`38.660 / 48.729`).
- **Kritik düzeltme:** `roots.json`'daki en büyük 1. madde olan **`R-LOAN-RUS`** (`2.102` lexeme) gerçek bir kök değil, Rusça/uluslararası ödünçlemeleri toplayan **grup-havuzu kimliğidir**. `94` adet `R-LOAN-*`/`R-BORROWED-*` grup-havuzu kökü dışlandığında (`4.577` kök), İlk 1.500'ün toplam söz varlığı kapsaması **`35.931 / 48.729` (`%73,74`)** düzeyine iner.

### Soru 2: Aynı kökün farklı biçimleri ayrı Root ID olarak sayılmış olabilir mi?
**Evet — nicel kanıt doğrulamaktadır.**
- `4.671` kök içinde `93`'ünün `form` alanı boştur (`92` `R-LOAN-*`/`R-BORROWED-*` + `1` `R-ГЪУЭГУРЫКӀУЭ`).
- Geri kalan `4.578` kök **`4.530`** benzersiz normalize Kiril biçime karşılık gelir; **`37`** biçim kümesinde birden fazla Root ID vardır (toplam **`49`** fazladan ID).
- **Gerçek mükerrer/bölünmüş kök adayları (inceleme gerekir, birleştirilmedi):**
  - `блэ`: `R-BLE` (`123`, *yılan*) ve `R-BL` (`80`, *YILAN*) — aynı kümede ayrıca 4 gerçek ayrı kök (`R-BLE-BURN`, `R-BLE-ARM`, `R-BLE-BRAID`, `R-BLE-PASS`) var.
  - `бзэ`: `R-BZE` (`166`, *dil, lisan*) ve `R-BZ` (`150`, *DİL / LİSAN*).
  - `псэ`: `R-PSE` (`132`, *ruh, can*) ve `R-PS` (`407`, *CAN / RUH*).
  - `щхьэ`: `R-SHHYE` (`968`, *baş, kafa*) ve `R-SHCHH` (`466`, *BAŞ*).
  - `щы`: `R-SHCH` (`527`, *uc*) ve `R-SHCHY` (`2`, *uc (3)*).
  - `цӀыху`: `R-TSYKHU` (`50`, *insan, kişi*) ve `R-TSYXU` (`44`, *bilinmeyen*).
  - `къуэ`: `R-KUE` (`116`, *vadi, dere*) ve `R-QUE-2` (`1`, *yar, derin çukur, vadi*).
- **Gerçek eşsesli kökler (kesinlikle BİRLEŞTİRİLMEMELİ):**
  - `дзэ`: `R-DZE` (`111`, *ordu*) ≠ `R-DZ` (`533`, *DİŞ*).
  - `бгъу`: `R-BGHW` (`173`, *yan, taraf*) ≠ `R-NUM-9` (`14`, *dokuz*).
  - `хы`: `R-KHY` (`282`, *deniz*) ≠ `R-NUM-6` (`10`, *altı*) ≠ `R-KHY-VERB` (`172`, *-хы çıkarmak*).
  - `шу`: `R-SHU` (`17`, *şölen*) ≠ `R-SHU-2` (`1`, *dokuma ipliği*) ≠ `R-SHU-3` (`1`, *kuş sesi*).
- **Üretkenlik dağılımı (uzun kuyruk):** Ortalama `13,42`, **medyan yalnızca `1` lexeme/kök**! `2.358` kök (`%50,48`) yalnızca `1` lexeme'ye bağlıdır (*singleton*), `1.146` kök `2–5`, `709` kök `6–20`, `349` kök `21–100` ve yalnızca **`109` kök `101+`** lexeme'ye bağlıdır. Bu tekil köklerin bir kısmı gerçek nadir kök, bir kısmı ise parçalanmış/ödünç/özel-ad kökü olabilir.

### Soru 3: Birleşik sözcüklerde birden fazla kökün katkısı nasıl temsil ediliyor?
- `13.019` çok-köklü lexeme (`len(rootIds) ≥ 2`), `lexemes.json` içinde `rootIds` dizisiyle temsil edilmektedir (`2` kök: `8.900`, `3` kök: `3.301`, `4+` kök: `818`). `rootId` ise birincil kökü tutar.
- **İlk 1.500 kökün birleşik sözcükleri tam çözme oranı oldukça yüksektir:**
  - En az 1 kurucu kökü İlk 1.500'de olan: **`13.000 / 13.019` (`%99,85`)**
  - **TÜM kurucu kökleri** İlk 1.500'de olan: **`12.406 / 13.019` (`%95,29`)**
  - Hiçbir kökü İlk 1.500'de olmayan: yalnızca **`19 / 13.019` (`%0,15`)**
- Bu veri, birleşik sözcük üretiminin büyük ölçüde aynı çekirdek kök havuzunun kombinasyonlarına dayandığını güçlü biçimde destekler. (Ancak bu bağlantıların hangilerinin gerçekten `root + root` birleşik, hangilerinin `preverb + root` olduğu `derivation.morphemeIds` eksikliği nedeniyle henüz tam doğrulanmış değildir.)

### Soru 4: Ödünç sözcükler ve özel adlar sonucu nasıl etkiliyor?
- **`etymologyType` dağılımı (`48.729` lexeme):** `native: 43.389` (`36.773` köklü / `6.616` köksüz), `loanword: 3.582` (`3.543` köklü), `borrowed: 783` (`753` köklü), `loan_compound: 469` (`468` köklü), `compound: 260` (`258` köklü), `inherited: 142` (`0` köklü), `derived: 97` (`97` köklü), `affix: 7` (`7` köklü).
- **`propn` (özel adlar):** `194` lexeme (`193` köklü, `1` köksüz); **`24`** kök münhasıran özel adlara (`propn`) bağlıdır.
- **Münhasıran ödünç kökü sayısı:** **`1.137` / `4.671` (`%24,34`)** kök yalnızca `{loanword, borrowed, loan_compound}` maddelerine bağlıdır!
- **Ödünç + özel ad temizlenmiş yerli çekirdek etkisi (`43.733` lexeme, `3.513` aktif kök):**
  - Top `500`: `30.452` (`%69,63` yerli toplam / `%82,36` köklü yerli)
  - Top `1.000`: `33.499` (`%76,60` yerli toplam / `%90,60` köklü yerli)
  - **Top `1.500`: `34.797` (`%79,57` yerli toplam / `%94,11` köklü yerli)**
- **Yorum:** Ödünç sözcükler toplam kök envanterini ciddi biçimde şişirmektedir (`1.137` münhasıran ödünç kökü = neredeyse tüm köklerin dörtte biri!), buna karşılık `R-LOAN-RUS` gibi tek bir yapay grup kökü de `Top 1.500` kapsamasına `+2.102` lexeme şişirmesi eklemektedir. Ödünçler dışarıda bırakıldığında **yerli köklü söz varlığında** İlk 1.500 oranı `%91,35`'ten **`%94,11`**'e yükselmektedir.

### Soru 5: 1.500 kök hipotezi ADY ve KBD için ayrı ayrı ne ölçüde destekleniyor?
- **`KBD` (`33.242` lexeme, `%99,87` köklü, `4.012` aktif kök):** Hipotez **istatistiksel olarak güçlü biçimde desteklenir.** İlk 1.500 küresel kök `%91,58` (`%91,70` köklü); KBD-içi ilk 1.500 kök **`%92,03`** (`%92,14` köklü) kapsama sağlar.
- **`COMMON` (`6.195` lexeme, `%99,84` köklü, `1.787` aktif kök):** İlk 1.500 küresel kök `%90,77`, COMMON-içi ilk 1.500 kök **`%96,50`** kapsama sağlar.
- **`ADY` (`9.292` lexeme, yalnızca `%27,06` köklü, `818` aktif kök):** **Hipotez ADY için şu an test edilebilir ve doğrulanmış DEĞİLDİR.** Toplam ADY söz varlığında İlk 1.500 küresel kök yalnızca **`%23,75`** (`2.207 / 9.292`) kapsar; ADY'de zaten toplam `818` aktif kök vardır (`%27,06`). Sadece köklü `2.514` ADY maddesine bakıldığında ise küresel İlk 1.500 **`%87,79`** kapsama verir. Yani ADY verisi kök çözümlemesi tamamlanmadığı için hipotezi ne doğrulayabilir ne de çürütebilir.

### Soru 6: Kök sayısını azaltmak için yeterli bilimsel kanıt var mı?
**Hayır.** İstatistiksel kapsama (ör. ilk 1.500 kökün köklü maddelerin `%91–94`'ünü kapsaması) ile **tarihsel/dilbilimsel kök birliği** birbirinden tamamen farklı kavramlardır:
1. Geriye kalan `3.171` kökün içinde **`1.137` ödünç kök** ve **`2.358` singleton** bulunmaktadır; bunlar otomatik olarak birleştirilemez.
2. Yalnızca **`37`** biçim kümesinde (`49` fazladan ID) olası bölünmüş/mükerrer kök vardır ve bunların bile önemli bir kısmı **gerçek eşsesli köklerdir** (`дзэ`, `бгъу`, `хы`, `шу`).
3. `4.671` kökün yalnızca **`128`'i** (`%2,74`) Amaltus/V2 ile biçim+işlev düzeyinde tam doğrulanmış, **`4.197`'si** (`%89,85`) ise Amaltus/V2 dışında kalmıştır.
4. `derivation.morphemeIds` doluluğu **`%0,03`** (`16 / 48.729`) düzeyindedir; yani “üretken morfolojik kurallarla açıklanabilir” iddiası bu veritabanında henüz mekanik olarak kanıtlanmamıştır.

### Destekleyen ve Sınırlayan/Çürüten Kanıtlar Özeti

| Hipotezi Destekleyen Kanıtlar | Hipotezi Sınırlayan / Çürüten Kanıtlar |
|---|---|
| İlk `1.500` kök, köklü tüm lexeme'lerin `%91,35`'ini (greedy `%92,27`), köklü yerli lexeme'lerin **`%94,11`'ini** tekil olarak kapsıyor. | Toplam `48.729` içinde kapsam `%78,54`; `94` `R-LOAN-*`/`R-BORROWED-*` grup-havuzu kökü dışlanınca **`%73,74`**. |
| `13.019` çok-köklü birleşiğin **`%95,29`'unun TÜM** kurucu kökleri İlk 1.500 içinde (`%99,85`'inin en az 1 kökü). | **`derivation.components` yalnız `%5,40` (`2.633`), `derivation.morphemeIds` yalnız `%0,03` (`16`)** — morfolojik kural kanıtı henüz yok. |
| `KBD` (`%91,58`–`%92,03`) ve `COMMON` (`%90,77`–`%96,50`) lehçelerinde keskin bir Pareto/Zipf yoğunlaşması var (`109` kök `101+` madde taşıyor). | **`ADY`'de** toplam kapsama yalnızca **`%23,75`** (`6.778` köksüz ADY, `818` aktif kök); hipotez Batı Çerkesçesi'nde henüz doğrulanamıyor. |
| `roots.json`'da `37` çoklu-ID kümesinde gerçek bölünmüş mükerrerler (`R-BLE/R-BL`, `R-BZE/R-BZ`, `R-PSE/R-PS`, `R-SHHYE/R-SHCHH`, `R-SHCH/R-SHCHY`) mevcut — hedefli kürasyonla gerçekçi azalma mümkün. | **`1.137` ödünç kök** ve **`2.358` singleton** var; `4.197` kök Amaltus/V2'de eşleşmiyor; gerçek eşsesliler (`дзэ`, `бгъу`, `хы`, `шу`) birleştirilemez. |

---

## 6. Öncelikli Çelişkiler (096 / 097 / 099 Sentezi — Kapanmış Kararlar Açılmadan)

1. **Kök / Önek / Sonek Karışıklıkları (`ROOT_AFFIX_CONFLICT: 168` kök):** En yüksek üretkenlikli somatik/uzamsal tek heceli kökler (`R-GU` `1.581`, `R-1E` `1.520`, `R-LHE` `1.423`, `R-SH1Y` `1.019`, `R-NE` `901`, `R-K` `782`, `R-PE` `634`, `R-SH` `614`, `R-H` `604`, `R-F` `573`, `R-U` `532`, `R-SHCH` `527`) hem sözcüksel kök hem de preverb/ek olarak kullanılmaktadır. Bu kayıtlar için `root` vs `bound_affix/preverb` **ikili ad uzayı** (`R-*` vs `M-*`) korunmalıdır.
2. **Eşsesli Kökler (`HOMOGRAPH_DIFFERENT_FUNCTION: 87` + çoklu-ID kümeleri):** `дзэ` (*ordu* / *diş*), `бгъу` (*yan* / *9*), `хы` (*deniz* / *6* / *-хы çıkarmak*), `шу` (*şölen* / *iplik* / *kuş sesi*) ve `M-KHET` (*хэт = kim?*, 092 `CONFIRMED`) ↔ `R-KHET` (*хъэтӀ*), `M-SER` (*сэры*) ↔ `R-SER`, `M-AUE` (*ауэ = ama*) ↔ `R-AUE` örneklerinde ayrı ad uzayı kesinlikle korunmalıdır.
3. **Paloçka ve Yazım Farklılıkları (`ORTHOGRAPHIC_VARIANT: 56`):** Amaltus ham anahtarlarında `I`/`1` kullanımları (ör. `R-LIY` `лӀы` ↔ `лIы`, `R-TIY` `тӀы` ↔ `тIы`, `R-PKE` `пкӀэ` ↔ `пкIэ`, `R-TKU` `ткӀу` ↔ `ткIу`, `R-TEP` `тӀэпӀ` ↔ `тIэпI`, `R-SHCHYH` `щӀыхь` ↔ `щIыхь`) sistematik paloçka farklılıklarıdır. `Ӏ` asla soyulmamalıdır (`лӀэ ≠ лэ`, `пӀ ≠ п`).
4. **`M-ME` İşlev Çelişkisi (096):** `morphemes_v2.json` kaydı `M-ME` (`мэ-`, `attachment=prefix`, `idStatus=CONFIRMED`, gloss: *“olumsuzluk oneki (non-finite)”*). 096 Çelişki Listesi #11 (`REVIEW_V2_M_ME_GLOSS_VS_MY_NEGATION`) uyarınca `мы-` olumsuzluk öneki ile `мэ-` şimdiki zaman/statik önek gloss ayrımı **açık uzman inceleme** olarak kayıtlıdır; bu görevde değiştirilmedi.
5. **`-лэ` (`AM-01234` / `AM-01227..01231`) Yanlış Eşleşmesi (096):** `amaltus_morf.json` altında `лэ` birden fazla ayrı KBD birimine (`AM-01227` *повод*, `AM-01228` *заноза*, `AM-01229` *красить*, `AM-01230/01231` fiil kök morfları) ayrılır. 096 kapsam düzeltmesi gereği karşılaştırmalı ADY örneklerinden hareketle `COMMON` yapılmaması kararı korunmuştur.
6. **`R-SHU` Çoklu Anlam Sorunu (093 `PROPOSED`):** V2'de `id: null`, `proposedId: "M-SHU"`, `legacyId: "R-SHU"`, `idStatus: "PROPOSED"`, `gloss: "atli, suvari"`; buna karşılık `roots.json`'da `шу` üç ayrı köke ayrılmıştır: `R-SHU` (*şölen*, `17`), `R-SHU-2` (*dokuma ipliği*, `1`), `R-SHU-3` (*kuş sesi*, `1`). Dört anlamlı homonim ayrımı uzman onayı beklemektedir.
7. **`гъэ-` Ettirgen / Faktitif Ayrımı (093 & Amaltus 4-anahtar):** Amaltus'ta `гъэ` (isim kökü *урожай*), `гьэ` (hatalı anahtar — ettirgen `гъэ-`), `гьа` (`гъа-`) ve `уы` (faktitif `уы-` + ettirgen `гъэ-`) ayrı tutulur (Kumahov 2013, s. 69). V2'de `M-GA` (`гъэ-`, `CONFIRMED`, ettirgen öneki) ile `legacyId: R-GE` (`id: null`, `form: гъэ`, `idStatus: HOLD`) kesinlikle otomatik birleştirilmez.

### 6.1 `099`'dan Ertelenen `25` Sözcüksel Kökün `roots.json` Çapraz Kontrolü

`AG_DICT_AMALTUS_M3_IMPORT_099_DECISIONS.csv` içinde `098`'e ertelenen `25` sözcüksel birimden **`13`'ü `roots.json`'da hâlihazırda mevcuttur**, **`12`'si yoktur**:

- **Mevcut (`13`):** `афэ`→`R-AFE` (`5`), `баш`→`R-BASH` (`15`), `гын`→`R-GYN` (`31`), `джэгу`→`R-DZHE_1` (`53`), `ебз`→`R-EBZ` (`4`), `жэ`→`R-ZHE` (`458`), `къунтх`→`R-KUNTKH` (`1`), `лажьэ`→`R-LAZHE` (`6`), `пщӀы`→`R-NUM-10` (`3`), `пщы`→`R-PSHCHY` (`126`), `хадэ`→`R-KHAD` (`16`), `хэку`→`R-KHEK` (`24`), `шэд`→`R-SHED` (`4`).
- **Mevcut olmayan (`12`):** `Ӏуэн`, `Ӏыхъэ` (`Iыхьэ` yazım/OCR varyantı kontrol edilmeli: `хь ≠ хъ`!), `адыгэ`, `бжы`, `гъасэ`, `дахэ`, `жыжьэ`, `лъы`, `пкъы`, `пщты`, `уанэ`, `хъы/хьы`.

---

## 7. İnceleme Gerektiren Kökler (Sonraki Bağımsız Kürasyon Kuyruğu)

Bu görev salt-okunur olduğundan aşağıdaki kümeler **değiştirilmemiş**, gelecekteki uzman kürasyon görevleri için önceliklendirilmiştir:

1. **P1 — Olası mükerrer/bölünmüş yüksek üretkenlikli kökler (5 çift):** `R-SHHYE` / `R-SHCHH` (`щхьэ`, `968`/`466`), `R-PS` / `R-PSE` (`псэ`, `407`/`132`), `R-BZE` / `R-BZ` (`бзэ`, `166`/`150`), `R-BLE` / `R-BL` (`блэ`, `123`/`80`), `R-SHCH` / `R-SHCHY` (`щы`, `527`/`2`), ayrıca `R-TSYKHU` / `R-TSYXU` (`цӀыху`, `50`/`44`).
2. **P1 — Boş `form` alanlı `R-ГЪУЭГУРЫКӀУЭ`** (*yolcu* — `92` ödünç grup-havuzundan ayrı tek boş-biçimli kök).
3. **P2 — `R-LOAN-*` / `R-BORROWED-*` (`94` grup-havuzu kökü):** İleride *“kavram/köken grubu”* ile *“gerçek morfolojik kök”* şema düzeyinde ayrıştırılmalıdır.
4. **P2 — `M-ME` gloss incelemesi, `R-SHU` 4 anlam ayrımı (`PROPOSED`), `R-GE` (`HOLD`) ve `099`'dan ertelenen `12` eksik sözcüksel kök (`Ӏыхьэ`/`Ӏыхъэ` `хь/хъ` kontrolü dahil).**
5. **P3 — `ADY` kök bağlantısı & `derivation.morphemeIds` (`16 / 48.729`):** Batı Çerkesçesi için bağımsız kaynak temelli kök çözümleme planı (`ADR-ROOTS-007` kapsamı korunarak).

---

## 8. Güvenlik Sınırları ve Doğrulama

| Kontrol | Sonuç |
|---|---|
| `8` kanonik JSON SHA-256 değişikliği | **0** (tümü `5541e61e` taban çizgisiyle birebir aynı) |
| `roots.json` / `lexemes.json` / `morphemes_v2.json` yazımı | **0** (strictly read-only) |
| Root ID birleştirme / silme / yeni kök-morfem | **0** |
| GRAPH-001F karantinası & `v1.0.0-data-certified` | **Dokunulmadı** |
| M3 canlı entegrasyon | **`NO-GO`** |
| Yeni OCR / disk taraması | **0** (yalnızca mevcut doğrulanmış raporlar ve JSON'lar) |
| `AG_DICT_ROOT_MORPHEME_098_MATRIX.csv` | `4.671` veri satırı, `bad=0` |
| `AG_DICT_ROOT_MORPHEME_098_COVERAGE.csv` | `164` veri satırı, `bad=0` |
| `validate:data` | `57/57 PASS` (commit öncesi doğrulama) |
