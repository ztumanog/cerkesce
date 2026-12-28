# AG-DICT-ADY-MORPHEME-100 — Taov (1967) ve ADY Morfemlerinin M3 V2 Karşılaştırması

**Tarih:** 2026-12-27
**Çalışma Türü:** STRICT READ-ONLY (sıfır kanonik veri değişikliği, sıfır Git commit/push)
**Doğrulanan Güncel HEAD:** `8581fd733bd90f0e75861c9c1cd2d14a6b9d1ad1` (`HEAD == origin/main`)
**Kanonik M3 V2 Envanteri:** `424` kayıt (`422 CONFIRMED`, `1 PROPOSED` = `R-SHU`, `1 HOLD` = `R-GE`)
**Kaynak Kataloğu (`morpheme_sources.json`):** `13` kaynak (`GUNCHOKOVA_TERCHUKOVA_2010` mevcut; `TAOV_1967` henüz kayıtlı değil — gelecekteki parti için kaynak kaydı adayı)
**M3 Canlı Entegrasyon:** **`NO-GO`** (korundu)

---

## 1. Kapsam ve Kullanılan Akademik Kaynaklar

1. **Х. Т. Таов (Taov, 1967)** — *Склонение в адыгских языках в сравнительном аспекте*, Нальчик (`taov_kht_sklonenie_v_adygskikh_iazykakh_v_sravnitelnom_aspek.txt`, `51` sayfa, `PDF p ≈ basılı s. p + 1`, salt-okunur).
2. **М. А. Гунчокова, Л. П. Терчукова (Gunchokova & Terchukova, 2010)** — *Изучаем адыгейский язык*, Майкоп (`1. 27.08.11г. Изучаем адыгейский язык М.А.Гунчокова, Л.П. Терчукова.txt`, `220` sayfa, `PDF p = basılı s. p`, salt-okunur).

Tam karşılaştırma tablosu: [`AG_DICT_ADY_MORPHEME_100_MATRIX.csv`](AG_DICT_ADY_MORPHEME_100_MATRIX.csv) (`17` satır: `5` öncelikli biçim + `12` ADY adayı).

---

## 2. Önemli Ön-Değerlendirme Düzeltmeleri

Doğrudan metin ve `424` kayıtlık V2 denetimi üç kritik bulguyu ortaya çıkarmıştır:

1. **V2 Çakışma Düzeltmesi (`12` adaydan `2`'si V2'de zaten mevcut):**
   - **`чӀэ-` (`M-CH1E`):** V2'de `altinda` gloss'u ile zaten kayıtlıdır; ancak hatalı biçimde **`dialectScope="kabardian"`** ve `attachment="unspecified"` etiketlidir (KBD karşılığı `M-SH1E-PREV` `щӀэ-` şeklindedir). Yeni ID açmak yerine **`M-CH1E`** düzeltilmelidir.
   - **`зэдэ-` (`M-ZEDE`):** `099` Parti 1'de KBD (`KCHYA_2VOL s. 193`) olarak zaten eklenmiştir. GT (2010) s. 25, 40, 54, 55 aynı biçimi ADY'de de bağımsız kanıtladığı için yeni ID açılmamalı; sonraki kürasyonda `dialectScope: "kabardian" → "both"` güncellenmelidir.
   - Ön notta belirtilen **`Ӏу-`** (`M-1U`, GT s. 23–25) V2'de zaten `KEEP` durumundadır.
2. **Örnek Eksikliği Endişesi Giderildi:**
   - Ön değerlendirmede örnek doğrulaması beklenen **`-гъуай`** (`Мы хатэр тӀы-гъуай`, GT s. 22), **`-шъу`** (`О дахэу одэ-шъу`, `Мурат къушъхьэм дэкӀое-шъу`, GT s. 22) ve **`-Ӏо`** (`ины-Ӏо`, `чыжьа-Ӏо`, `стыры-Ӏо`, GT s. 22–23) biçimlerinin tamamı basılı sayfalarda hem açık tanımla hem somut cümle örnekleriyle doğrulanmıştır.
3. **Homograf Koruması:**
   - Mevcut `M-SHCH`/`M-SHCH2` (türetim), `M-BY` (kök *oyuk*), `M-K1UE` (meslek türetimi), `M-1UE`/`M-1UE-2` (*söylemek* / *ağız*) ve `M-SHWO-2PL-ADY` (`шъо-` 2PL) kayıtları yeni adaylarla **karıştırılmamıştır**.

---

## 3. Öncelikli 5 Biçim ve Özel Kural Değerlendirmesi

| Biçim | Kaynak / Basılı Sayfa | V2 ID / Mevcut İşlev | Kaynak İşlevi | Lehçe | Karar |
|---|---|---|---|---|---|
| **`-ы`** | Taov (1967) s. 21 | `YOK` | ADY ünsüz sonlu isimlerde (özellikle özel adlarda) belirliliksiz ergatif soneki (`Биболэты`) | `ADY` | **`NEW_CANDIDATE`** |
| **`-щ`** | Taov (1967) s. 22 (dn.49), 23, 24, 25, 48; GT s. 14, 15 | `YOK` *(homograf: `M-SHCH`, `M-SHCH2`)* | ADY işaret zamirlerinde ergatif (`а-щ`, `мы-щ`, `мо-щ`) | `ADY` | **`NEW_CANDIDATE`** |
| **`-бы`** | Taov (1967) s. 22, 23, 24, 31, 32, 48 | `YOK` *(homograf: `M-BY`)* | KBD işaret zamirlerinde ergatif (`а-бы`, `мы-бы`, `мо-бы`; çoğul `а-бы-хэ-м`) | `KBD` | **`NEW_CANDIDATE`** |
| **`-мэ`** | Taov (1967) s. 18, 19, 20, 21, 25, 48; GT s. 21 | `M-M` (`-м`) ilişkili *(homograf: `M-ME`)* | ADY ergatif varyantı (çoğulda sık, tekilde de görülür: `бын-мэ` s. 19; tarihsel `мэ → м` s. 20); eşyazımlı koşul `-мэ` (GT s. 21) | `ADY` | **`REVIEW`** |
| **`-рэ`** | Taov (1967) s. 14, 26; GT s. 19, 30 | `M-RE` (`COORD`, `unspecified`) | (1) Bağlayıcı (`Taov s. 26; GT s. 30`); (2) bileşik/sıra/20+ katlama sayıları (`тӀокӀы-рэ`, `GT s. 19`); (3) zarf (`куэд-рэ`, `Taov s. 14`) | `COMMON (both)` | **`REVIEW`** |

### Özel Kuralların Doğrulaması
- **`-мэ` otomatik çoğul ergatif sayılmadı:** Taov (1967, s. 19–20) Şapsuğ diyalektinde ve halk edebiyatında tekil kullanımını (`бын-мэ`) belgeler ve `мэ → м` tarihsel gelişimini gösterir. Ayrıca GT (2010, s. 21) eşyazımlı fiil koşul kipi **`-мэ`** sonekini belgeler (`сы-чъые-мэ`).
- **`-щ` ile `-бы` birleştirilmedi:** Taov (1967, s. 22–24, 48) işlevsel paralelliğe rağmen iki ayrı tarihsel sınıf göstergesi kökenli bağımsız lehçe biçimi (`ADY -щ` vs `KBD -бы`) olarak ayrı değerlendirir.
- **`-рэ` çok-işlev ayrımı:** Bağlayıcı (`COORD`) işlevi `M-RE` içinde mevcut (`KEEP`); ancak `dialectScope="unspecified"` düzeltilmeli, 20+ katlama/kez sayı soneki (`тӀокӀы-рэ` *20 kez*) ve zarf işlevi (`куэд-рэ`) bağlayıcıyla otomatik birleştirilmeden ayrı incelenmelidir.

---

## 4. Gunchokova–Terchukova (2010) Kaynaklı 12 ADY Adayı

| Biçim | Basılı Sayfa | V2 ID / KBD Karşılığı | Kaynak İşlevi ve Örnekler | Lehçe | Karar |
|---|---|---|---|---|---|
| **`ы-`** | GT s. 14 | `YOK` *(`M-I и-` mülkiyet ayrıdır)* | 3SG organik/ayrılamaz iyelik öneki (`пшъашъэм ы-нэхэр`, `сабыим ыӀэ`, `ащ ы-нэ`) | `ADY` | **`NEW_CANDIDATE`** |
| **`кӀу`** | GT s. 18 | `YOK` *(homograf: `M-K1UE`)* | 11–19 arası bileşik sayılarda bağlayıcı parçacık (`пшӀы-кӀу-зы`, `пшӀы-кӀу-тфы`) | `ADY` | **`REVIEW`** |
| **`-гъот`** | GT s. 21 | `YOK` *(KBD: `M-RET-OPT -рэт`)* | ADY istek/dilek kipi soneki (`ты-кӀуа-гъот`, `у-шха-гъот`, `шъу-джэгу-гъот`) | `ADY` | **`NEW_CANDIDATE`** |
| **`-эп / -п`** | GT s. 21, 22, 53, 72 | `YOK` *(KBD: `M-QEM`, `M-K1YM`)* | Bildirme kipi ve statik fiil olumsuzluk soneki (`сы-кӀо-щт-эп`, `ис-эп`, `сыфае-п`) | `ADY` | **`NEW_CANDIDATE`** |
| **`-гъуай`** | GT s. 22, 183 | `YOK` *(KBD: `M-GUEY`)* | Zorluk bildiren fiil/sıfat parçacığı (`Мы хатэр тӀы-гъуай`, `щэчыгъуай`) | `ADY` | **`NEW_CANDIDATE`** |
| **`-гъошӀу`** | GT s. 22 | `YOK` *(KBD: `M-GHUAF1E`)* | Kolaylık bildiren fiil/sıfat parçacığı (`КӀэрэщэ Тембот ироманхэр еджэ-гъошӀу-х`) | `ADY` | **`NEW_CANDIDATE`** |
| **`-шъу`** | GT s. 22 | `YOK` *(`M-SHWO-2PL-ADY` önektir)* | İmkân/yeterlilik parçacığı (`О дахэу одэ-шъу`, `Мурат къушъхьэм дэкӀое-шъу`) | `ADY` | **`NEW_CANDIDATE`** |
| **`-Ӏо`** | GT s. 22, 23 | `YOK` *(homograf: `M-1UE`, `M-1UE-2`)* | Ölçü/derece parçacığı *biraz fazla* (`ины-Ӏо`, `чыжьа-Ӏо`, `стыры-Ӏо`; `-щэ` zıddı) | `ADY` | **`NEW_CANDIDATE`** |
| **`чӀэ-`** | GT s. 9, 23, 24, 50, 71 | **`M-CH1E`** *(hatalı `kabardian`!)* | Yer preverbi: altında / bina içinde / kurumda (`чӀэт`, `чӀэс`, `чӀэлъ`, `чӀэхьэ`) | `ADY` | **`REVIEW`** |
| **`-эу`** | GT s. 11–13, 15, 27–29; Taov s. 42, 48 | `M-WE` (`-уэ`, `both`) ilişkili | **(A)** Dönüşüm/zarf hâli (`цӀыфэу`, `дахэу`, s. 12–13, 27); **(B)** Zarf-fiil/ulaç (`еджэу`, `щысэу`, s. 28–29) | `ADY` | **`REVIEW`** |
| **`ыкӀи`** | GT s. 30, 34, 54, 58, 108, 109 | `YOK` *(`M-RI` sonektir)* | Bağımsız sıralama bağlacı *ve* (`самостоятельный союз ыкӀи`) | `ADY` | **`NEW_CANDIDATE`** |
| **`зэдэ-`** | GT s. 25, 40, 54, 55 | **`M-ZEDE`** *(`kabardian` etiketli)* | Birliktelik bileşik öneki (`зэдэкӀох`, `зэдэтхэх`, `зэдэджэгух`, `къызэдэтэӀо`) | `COMMON (both)` | **`REVIEW`** |

> **`-эу` Özel Notu:** GT (2010), `-эу` biçimini iki farklı dilbilgisel bölümde işlemektedir: (A) isim/sıfatlarda **dönüşüm/zarf hâli** (s. 11–13, 15, 27: `цӀыфэу < цӀыфы-эу`, `дахэу`), (B) fiillerde **zarf-fiil/ulaç** (s. 28–29: `еджэу`, `щысэу`). Sonraki kürasyon aşamasında bu iki işlev ve `M-WE` (`-уэ`, `both`) ilişkisi ayrı ayrı karara bağlanmalıdır.

---

## 5. Karar Özeti ve Sonraki Kontrollü Parti Önerisi (Uygulanmadı)

| Karar | Sayı | Biçimler |
|---|---:|---|
| **`NEW_CANDIDATE`** | **`11`** | **ADY (`10`):** `-ы`, `-щ`, `ы-`, `-гъот`, `-эп / -п`, `-гъуай`, `-гъошӀу`, `-шъу`, `-Ӏо`, `ыкӀи` · **KBD (`1`):** `-бы` |
| **`REVIEW`** | **`6`** | `-мэ`, `-рэ`, `кӀу`, `чӀэ-` (`M-CH1E`), `-эу` (`M-WE`), `зэдэ-` (`M-ZEDE`) |
| `KEEP` | `0` | *(Kapsam dışı ön-teyit: `Ӏу-` = `M-1U`)* |
| `VARIANT_OF_EXISTING` | `0` | — |
| **Toplam** | **`17`** | **`%100` karşılaştırıldı** |

**Önerilen sonraki adım (bu görevde uygulanmadı):** Onay verilirse `TAOV_1967` kaynağı `morpheme_sources.json`'a eklenerek `11` güçlü `NEW_CANDIDATE` kaydı (`10` ADY + `1` KBD `-бы`) ayrı, kontrollü ve KBD karşılıklarıyla otomatik birleştirme yapmayan bir `AG-DICT-ADY-MORPHEME-101` partisinde V2'ye alınabilir; ardından `6` `REVIEW` kaydı (`M-CH1E`, `M-ZEDE`, `M-RE`, `-мэ`, `кӀу`, `-эу`) uzman incelemesiyle karara bağlanabilir.

---

## 6. Güvenlik ve Bütünlük Doğrulaması

| Kontrol | Sonuç |
|---|---|
| `8` kanonik JSON SHA-256 değişikliği | **0** (tümü `8581fd73` taban çizgisiyle birebir aynı) |
| M3 V2 yeni kayıt / kök / lexeme / kaynak PDF değişikliği | **0** (STRICT READ-ONLY) |
| Git `add` / `commit` / `push` | **0** (yapılmadı) |
| `AG_DICT_ADY_MORPHEME_100_MATRIX.csv` | `17` veri satırı, `9` sütun, `bad=0` |
| Gizlilik ve boşluk hijyeni | `PRIVACY_LEAKS=0`, `TRAILING_WS=0` |
| M3 canlı entegrasyon / GRAPH-001F karantinası | **`NO-GO`** / korundu |
