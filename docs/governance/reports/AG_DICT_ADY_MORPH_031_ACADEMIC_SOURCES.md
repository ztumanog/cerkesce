# AG-DICT-ADY-MORPH-031 — Üç Akademik Kaynağın Değerlendirilmesi

**Tarih:** 2026-12-26
**Bağlı Görev:** `AG-DICT-ADY-MORPH-EVIDENCE-031` (ana teslimat: `92912402a3ecf3828429ca2d23c0a3163abc9a2f`)
**Mod:** STRICT READ-ONLY (PDF'ler ve kanonik JSON dosyaları değiştirilmemiştir)
**Kanonik Değişiklik:** **0** (`morphemes.json` V1 ve `morphemes_v2.json` V2 SHA-256 düzeyinde `92912402` ile birebir aynı)
**M3 Canlı Entegrasyonu:** **`NO-GO`** *(değiştirilmedi)*

---

## 1. Kaynak Envanteri ve Metodoloji

| # | Yerel Dosya | Eser / Yazar / Yayın | Sayfa (Metin Katmanı) | 031 Kapsamındaki Rolü |
|---:|---|---|---:|---|
| 1 | `D:\Users\ztuman\Downloads\Circassian Lexicography.pdf` | Amjad Jaimoukha, *АДЫГЭ ПСАЛЪАЛЪЭХЭР / Circassian Lexicography* (153.872 bayt) | 10 s. (10/10 metin) | Doğu/Batı Çerkesçesi sözlüklerin bibliyografik doğrulaması ve kaynak önceliklendirmesi |
| 2 | `D:\Users\ztuman\Downloads\kabardino_cherkesskiy_yazyk.pdf` | ИГИ КБР и КБНЦ РАН, *Кабардино-черкесский язык*, Том I–II, 2013 (7.827.514 bayt) | 944 s. (941/944 metin, 508 TOC) | Doğu (KBD) kök, morfem, önek, sonek, türetim ve fiil morfolojisi **karşılaştırma** kaynağı |
| 3 | `D:\Users\ztuman\Downloads\Circassian Proverbs and Sayings.pdf` | Z. Qardenghwsch’ & A. Jaimoukha, *Circassian Proverbs & Sayings*, 2009 (1.282.617 bayt) | 199 s. (198/199 metin) | Bağlamsal kullanım, deyim, anlam ve `[In Adigean: ...]` karşılaştırmalı tanıklıkları |

**Çalışma kuralları ve yapılandırılmış kanıt dosyası:**
- Tüm metin çıkarımı `pymupdf` ile salt okunur yapıldı; ayrıntılı sayfa-alıntılı JSON çıktısı [academic_pdf_evidence_031.json](file:///d:/projeler/Cerkesce/storage/ag_dict_ady_morph_evidence_031/academic_pdf_evidence_031.json) (210.279 bayt) dosyasına kaydedildi.
- **Bağlayıcı ayrım:** *Кабардино-черкесский язык* **Doğu (KBD)** odaklıdır; bulguları **hiçbir zaman otomatik ADY morfolojisine aktarılmamıştır**. Her bulgu `KBD_COMPARATIVE_CORROBORATION`, `ADY_DIRECT_ATTESTATION`, `BIBLIOGRAPHIC_VERIFICATION`, `CONTEXTUAL_USAGE` veya `CONFLICT -> REVIEW/HOLD` olarak etiketlenmiştir.
- PDF sayfa numarası (`p.`) ile basılı kitap sayfa numarası (`b.`) birlikte kaydedilmiştir.

---

## 2. Kaynak 1 — *Circassian Lexicography* (Jaimoukha, 10 s.)

### 2.1. İncelenen Bölümler
- **Doğu Çerkesçesi (`EASTERN CIRCASSIAN`), p. 2–5:** Kabardey ve Çerkes sözlükleri (Kardanov 1957/1968, Bagov, Jaimoukha 1997).
- **Batı Çerkesçesi (`WESTERN CIRCASSIAN`), p. 6–9:** Adığece açıklayıcı ve iki dilli sözlükler (*Adigabzem Yizexef Gwshi'alh*, Vodozdokov 1960 *Wiris-Adige Gwshi'alh*).
- **Genel ve Etimolojik Eserler (`GENERAL WORKS`), p. 10:** Shagirov (1977) *Ètimologicheskiy slovar' adigskikh (cherkesskikh) yazikov* (1–2), Kuipers (1975) *A Dictionary of Proto-Circassian Roots*.

### 2.2. Depodaki Sözlüklerin Bibliyografik Doğrulaması ve Aile Ayrımı

| PDF Sayfası | Bibliyografik Kayıt | Depo Karşılığı | Editoryal Aile / Öncelik |
|---:|---|---|---|
| p. 2 | B. M. Kardanov, *Kabardinsko-russkiy slovar'* (1957; gözden geçirilmiş baskı) | `5.Ady-Rus_Qarden.json` (gerçekte KBD) | Doğu (KBD) birincil referans; ADY kanıtı **değil** |
| p. 2 | P. M. Bagov, *Ètimologiya nekotorikh slov* | KBD/Apazhev-Bagov çizgisi | Doğu (KBD) akademik destek |
| p. 3 | B. M. Kardanov, *Kabardinsko-russki frazeologicheski slovar'* (1968) | KBD deyim referansı | Doğu (KBD) deyim/anlam |
| p. 3 | A. M. Jaimoukha, *Kabardian-English Dictionary* (Amman, 1997) | Dış KBD-EN referans | Doğu (KBD) ikincil referans |
| p. 6 | *Adigabzem Yizexef Gwshi'alh* (Adığe Bilimsel Araştırma Enstitüsü) | `0.Ady-Ady_AIG.json` / `33.Ady-Rus-1960.json` | **`AIG_FAM` (tek aile olarak sayıldı — çift sayım önlendi)** |
| p. 9 | H. D. Vodozdokov (ed.), *Wiris-Adige Gwshi'alh* (Rusça-Adığece) | Batı Çerkesçesi karşılaştırma çizgisi | **`WESTERN` kaynak önceliği** |
| p. 10 | A. K. Shagirov, *Ètimologicheskiy slovar' adigskikh yazikov* (1977) | Etimolojik / ortak-Adığe referans | `GENERAL` karşılaştırmalı kaynak |
| p. 10 | A. H. Kuipers, *A Dictionary of Proto-Circassian Roots* (1975) | `KUIPERS_1960` / kök envanteri çizgisi | `GENERAL` proto-kök karşılaştırma |

**Sonuç:** `Circassian Lexicography.pdf`, 031'de uyguladığımız **Doğu (KBD) / Batı (ADY) kaynak ayrımını** ve `0.Ady-Ady_AIG.json` ile `33.Ady-Rus-1960.json` dosyalarının **tek editoryal aile (`AIG_FAM`)** olarak sayılması kuralını bibliyografik olarak doğrulamaktadır.

---

## 3. Kaynak 2 — *Кабардино-черкесский язык* (Tom I–II, 2013, 944 s.)

### 3.1. İncelenen TOC Bölümleri
- **Tom I, Ch. 2 (§6–7, p. 55–56):** Kök ve ek sesbilimsel yapısı.
- **Tom I, Ch. 3 МОРФОЛОГИЯ (p. 68–299):**
  - Gövde yapısı ve türetim (`p. 71–78` / `b. 53–60`)
  - İsim türetimi ve durum ekleri (`p. 79–100` / `b. 61–82`)
  - Sıfatlar ve ablavt (`p. 105–129` / `b. 87–111`)
  - Fiil morfolojisi, preverb, şahıs, versiyon, zaman, olumsuzluk (`p. 130–239` / `b. 112–221`)
  - Fiilimsi ve masdarlar (`p. 240–265` / `b. 222–247`)
  - Yardımcı sözcükler ve bağlaç ekleri (`p. 280–296` / `b. 262–278`)
- **Tom II, Ch. 1 III (*Лексикография*, p. 522–528 / b. 504–510):** KBD sözlükbilim tarihi.
- **Tom II, Ch. 3 (*Диалектология*, p. 605–628 / b. 587–610):** KBD lehçeleri ve Batı Adığece etkileşimi (`p. 606 / b. 588`).

### 3.2. Karşılaştırmalı Morfoloji Matrisi (KBD ≠ ADY)

| 031 Hedef / Grup | Sayfa (PDF / Kitap) | KBD Tanıklığı (Doğrudan Alıntı Özeti) | Etiket | 031 Kararı Üzerindeki Etki |
|---|---|---|---|---|
| `M-SHWO-2PL-ADY` (`шъо-`/`шъу-`) | `p.133 (b.115)`, `p.141 (b.123)` | KBD 2. çoğul **`фы-` / `фэ-`** (`фы-къ-о-кIуэ(р)`, `ды-къы-в-дэ-кIу-а-щ`) | `KBD_COMPARATIVE_CORROBORATION` | Batch 1 kararını destekler; KBD `фы-` ≠ ADY `шъо-` ayrımını pekiştirir |
| `M-MA-3SG-ADY` (`ма-`) | `p.133 (b.115)` §8.3 | KBD dinamik şimdiki zaman öneki **`о- (уэ-)`**; statik/dinamik ayrımı yapısaldır | `KBD_COMPARATIVE_CORROBORATION` | Batch 1 `M-MA-3SG-ADY` kararını destekler; `M-ME` (`мэ-`) ve `-мэ` ile ayrı tutulur |
| `M-FE-BEN-ADY` (`фэ-`/`ф-`) | `p.130 (b.112)`, `p.146 (b.128)` | KBD benefaktif/versiyon preverbü **`хуэ-`** (`хуэ-кIуэ-н` "biri için gitmek") | `KBD_COMPARATIVE_CORROBORATION` | Batch 1 kararını destekler; `KBD хуэ-` ↔ `ADY фэ-` eşdeğerliği doğrulanır (`M-FE` sonekiyle ayrı) |
| `M-DE2` (`дэ-`) | `p.130 (b.112)`, `p.146–147 (b.128–129)` | Birliktelik/yönelim preverbü **`дэ-`** (`дэ-кIуэ-н`, `бгъэ-дэ-сы-н`) | `KBD_COMPARATIVE_CORROBORATION` | Batch 2 `kabardian → both` zenginleştirmesini güçlendirir |
| `M-GUE` (`гуэ-`/`го-`) | `p.146–147 (b.128–129)` | Yan/yakın preverbü **`гуэ-`** (`гуэ-сы-н` "yanında oturmak") | `KBD_COMPARATIVE_CORROBORATION` | Batch 2 `unspecified → both` zenginleştirmesini güçlendirir |
| `M-I` (`и-`) | `p.88 (b.70)` | 3. tekil iyelik (`хьэкIэкхъуэкIэм я хьэл` karşıtlığı / tekil `и-`) | `KBD_COMPARATIVE_CORROBORATION` | Batch 2 `unspecified → both` zenginleştirmesini güçlendirir |
| `M-MY-NEG` (`мы-`) | `p.191–192 (b.173–174)` §8.9 | `у-мы-кIуэ` "gitme"; olumsuzluk `мы-` öneki + `-къым` soneki | `KBD_COMPARATIVE_CORROBORATION` | Batch 2 `M-MY-NEG` zenginleştirmesini doğrular; `-къым` ADY `-эп`'ten ayrı |
| `M-SHXUE` (`-шхуэ`/`-шхо`) | `p.87 (b.69)` | Büyütme soneki (`егъэмахуэшхуэ`) | `KBD_COMPARATIVE_CORROBORATION` | Batch 2 `M-SHXUE` (`KUMAKHOV_1989` s. 73) kararını destekler |
| `M-ZHYEY` (`-жьей`/`-жъый`) | `p.77 (b.59)` | Küçültme öğesi (`бдзэжьей`) | `KBD_COMPARATIVE_CORROBORATION` | Batch 2 `M-ZHYEY` (`unspecified → both`) kararını destekler |
| `гъэ-` (causative) | `p.130 (b.112)` | Каузативный префикс **`гъэ-`** | `KBD_COMPARATIVE_CORROBORATION` | 453 içindeki 14 `гъэ-` `DUPLICATE` (`M-GA`) kararını destekler (`R-GE` `HOLD` korundu) |
| `зэры-` (reciprocal) | `p.133 (b.115)` | Взаимность **`зэры-`** (`зэрошэхэ` "evleniyorlar") | `KBD_COMPARATIVE_CORROBORATION` | `M-ZERY` `DUPLICATE` kararını destekler |
| `те-` (superessive) | `p.147 (b.129)` | Lokatif preverb **`те-`** (`те-сы-н`) | `KBD_COMPARATIVE_CORROBORATION` | `M-TE` `DUPLICATE` kararını destekler |
| `-кӀэ` (instrumental) | `p.83 (b.65)` | Орудийный/послеложный падеж **`-кIэ`** (`джыдэ-кIэ`, `башкIэ`, `къамэ-кIэ`) | `KBD_COMPARATIVE_CORROBORATION` | 453 içindeki 3 `-кӀэ` `DUPLICATE` (`M-K1E`) kararını destekler |
| `-пӀэ` (locative) | `p.74 (b.56)` | **`-пIэ`** fiil/yer eki (`те-пIэ-н`, `Iу-пIэн`) | `KBD_COMPARATIVE_CORROBORATION` | 453 içindeki 2 `-пӀэ` `DUPLICATE` (`M-P1E`) kararını destekler |
| `-гъэ` (abstract noun vs past) | `p.72 (b.54)` | Türetim **`лIы-гъэ`** ("cesaret") = kök + soyut isim `-гъэ` | `CONFLICT -> REVIEW` | 3 ADY geçmiş/ortaç `-гъэ` kaydının (`L-K-ODYGHE`, `L-AUTO-00037`, `L-GISHEV-440`) `M-GHE2` ile birleştirilmeyip **`REVIEW`** kalmasını kesinleştirir |
| `-къым` (KBD) vs `-эп` (ADY) | `p.186 (b.168)`, `p.192 (b.174)` | KBD'de bildirme olumsuzluk soneki yalnız **`-къым`** (`кIуэр-къым`, `кIуа-къым`) | `CONFLICT -> PROPOSED/REVIEW` | Huvaj `-къым / -эп` adayının otomatik birleştirilmeden **`PROPOSED`** kalmasını doğrular |
| `-мэ` (şart) vs `M-ME` (`мэ-`) | `p.188 (b.170)`, `p.193 (b.175)` | **`-мэ`** şart soneki *общеадыгскому единству* (ortak-Adığe) aittir | `CONFLICT -> REVIEW` | Huvaj `-мэ` şart ekinin `M-ME` (`мэ-` olumsuzluk öneki) ile birleştirilmeyip **`REVIEW`** kalmasını kesinleştirir |
| `-рэ` / `-ри` | `p.288 (b.270)` | Союзные суффиксы **`-рэ...-рэ`**, **`-ри...-ри(кI)`** | `KBD_COMPARATIVE_CORROBORATION` | `M-RE` ve `M-RI` `DUPLICATE` kararlarını destekler |
| `фIэ-` (KBD) vs `шӀо-` (ADY) | `p.132 (b.114)` | KBD malefaktif/istenmeyen eylem preverbü (`IэщIэ-` / `фIэ-` dizisi) | `CONFLICT -> REVIEW` | `D30_THREEVOL` `шӀо` (malefaktif) kaydının `M-SH1O` ("iyi") ile karıştırılmayıp **`REVIEW`** kalmasını doğrular |

> **Çelişki / ayrım notu:** KBD ↔ ADY ses/biçim ayrılıkları (`фы-/фэ- ↔ шъо-/шъу-`, `хуэ- ↔ фэ-`, `фӀэ- ↔ шӀо-`, `-къым ↔ -эп`, soyut `-гъэ ↔ geçmiş/ortaç -гъэ`, `M-ME` öneki ↔ `-мэ` şart soneki) nedeniyle hiçbir KBD bulgusu ADY kanonik envanterine otomatik aktarılmamıştır.

---

## 4. Kaynak 3 — *Circassian Proverbs and Sayings* (Jaimoukha, 2009, 199 s.)

- **Yapı ve dil:** Temelde KBD (Kiril + Latin transliterasyon + İngilizce çeviri) derlemi; ayrıca **55 açık `[In Adigean: ...]` paralel atasözü** içerir (ör. `p. 85–97`).
- **Kanıt düzeyi:** `CONTEXTUAL_USAGE` (bağlamsal sözcük/deyim ve anlam tanıklığı) — tek başına bağımsız morfem kanıtı **değildir**.

| Sayfa (PDF / Kitap) | 453 / 031 Kaydı | Özgün Atasözü / İfade (Özet) | Sağlanan Kanıt |
|---:|---|---|---|
| `p. 11 (b. 10)`, `p. 16 (b. 15)` | `L-TSYHE` (`цыхьэ`, `NOT_MORPHEME`) | KBD kognatı `Дзыхь` / `ДзыхьмыщIыр` ("güven / güvensiz kişi") | `цыхьэ` bağımsız isimdir; `цы + -хьэ` yanlış bölünmesinin **`NOT_MORPHEME`** dışlamasını güçlendirir |
| `p. 86 (b. 85)` | `L-LYE` (`лые`, `NOT_MORPHEME`) & ADY `-эп` | `[In Adigean: ХьэкIэ лые щыIэп]` | `лые` ("fazla, artık") bağımsız sözcük kullanımını ve ADY olumsuzluk **`-эп`** biçimini bağlamsal olarak belgeler |
| `p. 86 (b. 85)` | `къэ-` + `-мэ` (`DUPLICATE` / `REVIEW`) | `[In Adigean: ХьакIэ къакIомэ, насып къыдэкIо]` | ADY `къэ-` yönelme + `-мэ` şart soneki + `дэ-` birliktelik kullanımını paralel KBD biçimiyle (`къыдокIуэ`) karşılaştırır |
| `p. 86 (b. 85)` | `M-FE-BEN-ADY` (`фэ-` / `ф-`) | `[In Adigean: ХьакIэ къыпфакIомэ, уиджэгъогъури ныбджэгъу]` | Batch 1'de eklenen ADY benefaktif **`ф-` (`къы-п-ф-а-кIо-мэ`)** kullanımının bağlamsal tanıklığıdır |
| `p. 88 (b. 87)` | `M-I` (`и-`) & ADY `-гъ` | `[In Adigean: ХьэкIэшIу ибысымыпчъэ зэIухыгъ]` | ADY `и-` 3. tekil iyelik ve `-гъ` geçmiş/ortaç kullanımını gösterir |
| `p. 91 (b. 90)` | `L-GHESENYGH` (`гъэсэныгъ`, `REVIEW`) | `Ghesenigher hach’e... (Гъэсэныгъэр хьакIэ...) [Adigean]` | Sözcüğün anlamını ("terbiye, görgü") doğrular; `гъэ- + сэныгъ` kök sınırı sorununun **`REVIEW`** kalmasını destekler |
| `p. 97 (b. 96)` | `L-APE` (`апэ`, `NOT_MORPHEME`) & `M-ZERY` | `[In Adigean: Апэ узэрихьылIэрэр — шхынышIу]` | `апэ` ("önce, ilk") bağımsız zarf ve `зэры-` önekinin ADY kullanım tanıklığıdır |
| `p. 29 (b. 28)` | `L-KEESHCHEN` (`къэщэн`, `DUPLICATE`) | `ХьэщIэ къашэ щыIэщи, хьэщIэ ишыж щыIэкъым` | `къэ-` + `шэ`/`щэ` fiil kökü + KBD `-къым` bağlamsal örneği |
| `p. 123 (b. 122)` | `L-K-ODYGHE` (`кӀодыгъэ`, `REVIEW`) | `МыкIуэдыну зы мылъку...` | `кIуэд`/`кIод` kök ailesi tanıklığı (olumsuz gelecek; ADY geçmiş `-гъэ` ayrımını etkilemez) |

> **Yanlış pozitif filtresi:** Otomatik taramada eşleşen `къинэжынщ` (kök `къэ-нэ-`, `къин` "zorluk" değil), `пэкIэцIыну` (`пэ + -кӀэ` değil) ve `мыгъуэ` (olumsuzluk `мы-` değil) gibi tesadüfi alt-dize eşleşmeleri kanıt sayılmamıştır.

---

## 5. 453 Aday ve 031 Sınıflandırması Üzerindeki Net Etki

| Etki Kategorisi | Sayı / Kapsam | Açıklama |
|---|---|---|
| **Geri alınan / değişen 031 Batch 1–2 kararı** | **0** | 3 yeni ADY morfemi (`M-SHWO-2PL-ADY`, `M-MA-3SG-ADY`, `M-FE-BEN-ADY`) ve 6 zenginleştirme (`M-DE2`, `M-GUE`, `M-I`, `M-MY-NEG`, `M-SHXUE`, `M-ZHYEY`) ile çelişen akademik bulgu **yoktur** |
| **Kanonik JSON'a otomatik aktarım** | **0** | Bu ek inceleme salt okunurdur; `morphemes.json`, `morphemes_v2.json` ve `lexemes.json` değiştirilmemiştir |
| **Karşılaştırmalı destek kazanan 453 / 104 kümeleri** | `31 DUPLICATE` (kök-çapalı + `го`, `зэрэ`), `3` Batch 1 yeni, `6` Batch 2 zenginleştirme, `L-TSYHE`/`L-LYE`/`L-APE` (`NOT_MORPHEME`) | `Circassian Lexicography` aile ayrımını; *KBD Yazyk* Doğu yapısal yuvalarını; *Proverbs* bağlamsal anlam ve `[In Adigean:]` kullanımını destekledi |
| **Bilerek `REVIEW` / `PROPOSED` olarak korunanlar** | **`21 PROPOSED` + `14 REVIEW` (değişmedi)** | `-гъэ` (soyut vs geçmiş/ortaç), `-мэ` (şart vs `M-ME`), `-эп` (ADY vs KBD `-къым`), `шӀо-` (malefaktif vs `M-SH1O`), `L-GHESENYGH` (kök sınırı) ve tek-ailelik ADY ekler 2. bağımsız *doğrudan ADY* kaynak beklemeye devam eder |

**Önemli not:** *Circassian Proverbs and Sayings* içindeki **55 `[In Adigean: ...]`** paralel atasözü, özellikle ADY **`-эп`**, **`-мэ`**, **`ф-`** ve **`и-`** için gelecekteki uzman değerlendirmesinde değerli ikincil/bağlamsal tanıklık sağlayabilir; ancak tek başına ikinci bir *dilbilgisi/sözlük* ailesi yerine geçmez.

---

## 6. Doğrulama ve Git Bütünlüğü

- **`public/data/linguistic/morphemes.json` (V1) SHA-256:** `a5f976fdad550aac1b31102b2582451c554cec08fa36696a344f7a094beb9b3c` *(92912402 ile birebir aynı — 0 değişiklik)*
- **`public/data/linguistic/morphemes_v2.json` (V2) SHA-256:** `6199bc1ca2b35e3c2dfc6a82934daa2eb2b55f2376e1381feb60737a00dcd277` *(92912402 ile birebir aynı — 0 değişiklik)*
- **Sertifikalı etiket `v1.0.0-data-certified`:** `26757bbe3caf11bd5774400e226c9e9852c3a6ce` *(değişmedi)*
- **M3 canlı entegrasyonu:** **`NO-GO`**
- **Paralel oturum dosyaları:** Dokunulmadı, stage edilmedi, commit'e alınmadı.
