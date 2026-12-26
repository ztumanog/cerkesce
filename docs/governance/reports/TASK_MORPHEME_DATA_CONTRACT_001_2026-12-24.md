# TASK-MORPHEME-DATA-CONTRACT-001 — Morfem Veri Sözleşmesi Denetimi (Nihai Rapor)

**Tarih:** 2026-12-24
**Mod:** STRICT READ-ONLY — kod/JSON değiştirilmedi, commit/push yapılmadı.
**Kapsam Dışı:** PDF ve kitap incelemeleri tamamen atlandı (önceki oturumda PDF içerik türü API 400 hatasına yol açtı). Bu rapor yalnızca yerel `morphemes.json`, `roots.json`, TypeScript tipleri ve önceki oturumdan devralınan denetim bulgularıyla hazırlanmıştır.

---

## 1. Yürütme Notu ve BELİRSİZ İşaretleme Kuralı

Kaynağı bu oturumda doğrudan doğrulanamayan her bilgi **BELİRSİZ** etiketiyle işaretlenmiştir. Önceki oturumdan korunarak gelen bulgular tek tek yeniden hesaplanmış; veri ile çelişenler ayrıca belirtilmiştir.

---

## 2. Doğrulanan Temel Sayılar

| Ölçüm | Değer | Durum |
|---|---|---|
| Toplam morfem kaydı | **373** (`358` `M-*` + `15` `R-*`) | ✅ doğrulandı |
| Kök kaydı (`roots.json`) | `4.673` | ✅ ölçüldü (AGENTS.md'deki `4.674` ile 1 fark — BELİRSİZ, paralel çalışma olabilir) |
| Farklı alan kümesi (top-level key set) | **16** | ⚠️ korunmuş bulguda `17` yazıyordu — **BELİRSİZ** (önceki oturumun kümeleme yöntemi devralınamadı; bu oturumda 16 kütle ölçüldü) |
| Şema nesli | ~5–6 alan-sözlüğü ailesi | ⚠️ korunmuş bulgudaki kesin `6` sayısı **BELİRSİZ**; bu oturumda türetilen kümeleme bölüm 4'te |
| Kaynak izi taşıyan `notes` | **85** kayıt | ✅ doğrulandı |
| Yapılandırılmış `source` alanı | **38** kayıt (Matasović 2010: 20, Kuipers 1960: 2, `amaltus-morf`: 16) | ✅ doğrulandı |
| `R-*` kimlikli morfem | **15** | ✅ doğrulandı |
| `roots.json` ile aynı-ID çakışması | **5** | ✅ doğrulandı (aşağıda) |
| Amaltus izi taşıyan kayıt | 18 | ✅ doğrulandı |
| Huvaj izi taşıyan kayıt | 3 (`M-TETE`, `M-DADE`, `M-OS`) | ✅ doğrulandı |

---

## 3. Kimlik Şeması

### 3.1 ID biçim kalıpları

373 kayıtta **11 farklı** ID biçim kalıbı tespit edildi (`X-X` 274, `X-X#X` 50, `X-X#` 21, `X-#X` 11, `X-X#X#X` 5, `X-X_#` 4, `X-X#X#` 4, `X-X-X` 2, `X-#X-#` 1, `X-X#X-X` 1). Sıra dışı kalıntı kimlikler:

- Alt çizgili soyulama kalıntıları: `M-PSE_2`, `M-DYG_1`, `M-GU_3`, `M-PSY_1`
- Önceki biçimi işaret eden kalıntı: `M-F1E-PREV`

**Sonuç:** Morfem kimlik uzayı tek bir kurallı biçim tanımına sahip değil; nesiller boyunca biriken kalıplar bir arada yaşıyor.

### 3.2 `R-*` kimlikleri ve `roots.json` ile 5 ID çakışması

15 morfem kaydı `R-` önekli kimlik taşıyor (kök ad alanına ait biçim). Bunların **5'i** `roots.json` içinde **aynı ID ile bir kök kaydına** karşılık geliyor — yani aynı kimlik iki farklı varlık türünü (morfem ↔ kök) gösteriyor; bazılarında biçim bile farklı:

| Morfem ID | Morfem formu | roots.json kök formu | Biçim farkı |
|---|---|---|---|
| `R-GE` | `гъэ` | `гэ` | VAR |
| `R-KHET` | `хэт` | `хъэтӀ` | VAR |
| `R-SER` | `сэры` | `ser` | VAR |
| `R-AUE` | `ауэ` | `ауэ` | yok |
| `R-SHU` | `шу` | `шу` | yok |

Kalan 10 `R-*` kimliği (`R-DZHY`, `R-ARY`, `R-SYD`, `R-ARA`, `R-EZY`, `R-ZYR`, `R-SI`, `R-UI`, `R-ZI`, `R-DI`) `roots.json`'da hiçbir karşılığa sahip değil. Bu, "farklı biçimli 5 ID çakışması" bulgusunun doğrulanmış hâlidir.

**Sonuç:** `M-*` ad alanı ile `R-*` ad alanı arasında ayrım sözleşmesi ihlal edilmiş; kimlik çakışması referans bütünlüğü riski doğuruyor (bir `R-GE` referansı morfemi mi kökü mü gösterdiği bağlama bağımlı kalıyor).

---

## 4. Alan Kümeleri ve Şema Nesilleri

Ölçülen 16 alan kümesi (kayıt sayısına göre):

| # | Alan kümesi | Kayıt |
|---|---|---|
| 1 | `attachment·dialect·equivalent·exampleLexemeIds·form·gloss·id·ipa·notes·type` | 135 |
| 2 | `exampleLexemeIds·form·gloss·id·ipa·notes·type` | 48 |
| 3 | `dialect·exampleLexemeIds·form·gloss·id·ipa·notes·type` | 44 |
| 4 | `attachment·dialect·exampleLexemeIds·form·gloss·id·ipa·notes·type` | 33 |
| 5 | `dialect·equivalent·exampleLexemeIds·form·gloss·id·ipa·notes·type` | 29 |
| 6 | `attachment·dialect·exampleLexemeIds·form·gloss·id·ipa·notes·source·type` | 18 |
| 7 | `category·exampleLexemeIds·form·gloss·id·ipa·meaning·type` | 14 |
| 8 | `exampleLexemeIds·form·function·gloss·id·ipa·meaningEn·meaningTr·type` | 14 |
| 9 | `attachment·dialect·equivalent·exampleLexemeIds·form·gloss·id·ipa·notes·productivity·source·type` | 12 |
| 10 | `dialect·equivalent·exampleLexemeIds·form·function·gloss·id·ipa·meaningEn·meaningTr·notes·type` | 8 |
| 11 | `category·form·gloss·id·ipa·meaning·type` | 6 |
| 12 | `attachment·dialect·form·gloss·id·ipa·notes·source·type` | 4 |
| 13 | `attachment·dialect·equivalent·exampleLexemeIds·form·gloss·id·ipa·notes·source·type` | 4 |
| 14 | `antonymMorphemeId·attachment·dialect·exampleLexemeIds·form·gloss·id·ipa·notes·productivity·semanticShift·type` | 2 |
| 15 | `exampleLexemeIds·form·function·gloss·id·ipa·meaningEn·meaningTr·notes·type` | 1 |
| 16 | `attachment·dialect·equivalent·exampleLexemeIds·form·gloss·id·notes·type` | 1 |

Alan-sözlüğü ailelerine göre kümelendiğinde ~5–6 nesil görünür: (a) temel `notes` ailesi (#1–6, 12, 13, 16), (b) `category·meaning` ailesi (#7, 11), (c) `function·meaningEn·meaningTr` ailesi (#8, 10, 15), (d) `source·productivity` zenginleştirmesi (#9), (e) `antonymMorphemeId·semanticShift` uzantısı (#14). Korunmuş bulgudaki kesin **"6 şema nesli"** sayısı bu oturumda birebir yeniden üretilemediği için **BELİRSİZ** olarak işaretlenir; kümeleme tanımı önceki oturumda belgelenmemiştir.

---

## 5. Tip Sözleşmesi İhlalleri (`src/domain/linguistic/Morpheme.ts` ↔ `morphemes.json`)

| Alan | TS sözleşmesi | Verideki durum | İhlal oranı |
|---|---|---|---|
| `type` | `'free' \| 'bound' \| 'clitic'` (zorunlu) | `lexical` 123, `grammatical` 233, `prefix` 5, `adverb` 1, `pronoun` 5, `particle` 2, `conjunction` 1, `noun` 1, `root` 1, `derivational` 1 | **373/373 (%100)** — tek bir kayıt bile tipteki üç değeri kullanmıyor |
| `dialect` | `'adyghe' \| 'kabardian' \| 'both'` (zorunlu) | 83 kayıtta alan yok, 8 kayıtta tip dışı `'common'` | **91/373 (%24)** |
| `attachment` | `'prefix' \| 'suffix' | 'infix' | 'circumfix'` (isteğe bağlı) | 67 kayıtta tip dışı `'free'` | 67/155 dolu kayıt |
| Anlam alanları | `gloss` (+ isteğe bağlı `notes`) | `meaning` (20), `meaningEn`/`meaningTr` (23), `function` (23) kayıtlarında paralel sözlükler | alan ailesi başına değişken |

**Sonuç:** `morphemes.json`, kendi TS tip sözleşmesine **sıfır uyumla** yaşıyor; tip dosyası ile veri birbirinden bağımsız evrilmiş. `type` alanı iki paradigmanın karışımıdır: 2-değerli `lexical/grammatical` (356 kayıt) ve POS-benzeri değerler (17 kayıt).

---

## 6. Kaynak Provenansı

- **Yapılandırılmamış (notes içi) kaynak izi: 85 kayıt.** Bu kayıtlarda `notes` metni içinde sözlük/yazar adları, yıl veya kaynak göndermeleri geçiyor.
- **Yapılandırılmış `source` alanı: 38 kayıt.** Matasović 2010 (sayfa numaralı atıflarla 20), Kuipers 1960 (2), `amaltus-morf` (16).
- **Huvaj 2007:** `M-TETE`, `M-DADE`, `M-OS` kayıtlarının notlarında atıf (hısımlık terimleri kümesi).
- **Amaltus:** 18 kayıtta iz var (16'sında `source: "amaltus-morf"`, kalanında not içinde). İçindeki alomorf bilgisi taşıyan `M-ZEKHE` ve `M-ZEPY` de bu kaynaktan.
- Matasović/Kuipers atıflarının sayfa düzeyinde doğruluğu bu oturumda PDF'lere erişilmediği için **BELİRSİZ**dir; yalnızca alan içeriği olarak kaydedilmiştir.

### Yapılandırılmamış alomorf bilgisi (korunan bulgu — doğrulandı)

- **`M-ZEKHE`** (`зэхэ`): alomorf bilgisi serbest metin notta: *"Geçişli/ettirgen çekimde зэха- allomorfuyla da görülür."*
- **`M-ZEPY`** (`зэпы`): *"зэпэ- ve зэпа- varyantlarını kapsar."*

Her iki kayıtta da yapılandırılmış bir `allomorphs` alanı yok; varyant bilgisi yalnızca doğal dil notunda yaşıyor.

---

## 7. M3 Canlı Entegrasyonu — NO-GO (Kod Kanıtlarıyla)

**Hüküm: NO-GO.** `morphemes.json`'ın canlı morfoloji zincirine entegrasyonu şu gerekçelerle önerilmez:

1. **Tasarım gereği kapalı:** `src/domain/linguistic/Morpheme.ts:11` açıkça *"Runtime bu tipe DOĞRUDAN erişmez"* diyor.
2. **Canlı zincir veriyi okumuyor:** Üretim morfoloji yolu `LemmaBuilderV2` → (dosya içinde tanımlı ikinci) `MorphemeParser` (`LemmaBuilderV2.ts:401`) → `NounCaseDecompiler` / `VerbSuffixDecompiler` / `VerbPrefixDecompiler` zinciri kod içi sabit tablolarla çalışır; `morphemes.json`'ı hiç yüklemiyor.
3. **Çifte `MorphemeParser`:** Veri odaklı `src/domain/morphology/MorphemeParser.ts` yalnızca testlerde kullanılıyor (`MorphemeParser.*.test.ts`) — ve o da kendi içinde `STRUCTURAL_PREFIXES` / `MULTI_LETTER_SUFFIXES` hardcoded tabloları taşıdığı için "veri odaklı" değildir; kod tabloları ile JSON verisi paralel ikinci bir kaynak oluşturur.
4. **Sözleşme ihlalleri engel:** Bölüm 5'teki `type`/`dialect`/`attachment` ihlalleri giderilmeden veri, tipli bir tüketicinin girdisi olamaz (373/373 kayıt tip dışı `type` değeri taşıyor).
5. **Kimlik riski:** Bölüm 3.2'deki 5'li ID çakışması, canlı referans çözümlemesinde yanlış varlığa yönlendirme riski doğurur.

---

## 8. Öneriler (read-only çerçevesinde, uygulama yapılmadı)

1. **Sözleşme kararı:** Ya `Morpheme.ts` tipi verideki gerçek şemaya güncellenmeli (veri kazanımlı) ya da veri tipe geçirilmeli (tip kazanımlı). Mevcut `free/bound/clitic` paradigması veride hiç kullanılmadığı için tip kazanımlı geçiş pratik değil; alan-sözlüğü ailelerinin (bölüm 4) ayrı tiplere ayrıştırılması araştırılmalı.
2. **Kimlik ayrımı:** `R-*` biçimli 15 morfem `M-*`'a taşınmalı veya kök ad alanıyla ayrımı garanti altına alınmalı; 5 çakışan ID çözümlenmeli.
3. **Allomorph alanı:** `M-ZEKHE`/`M-ZEPY` tipindeki serbest metin alomorf notları için yapılandırılmış bir `allomorphs` alanı tasarlanmalı.
4. **Tek parser:** `LemmaBuilderV2.ts` içindeki ikinci `MorphemeParser` ile `src/domain/morphology/MorphemeParser.ts` tekilleştirilmeli; hardcoded ek tablolarının JSON ile ilişkisi tanımlanmalı.
5. **Provenans standardı:** 85 not-içi kaynak izi, 38 yapılandırılmış `source` alanıyla tek biçime alınmalı.

---

## 9. Doğrulama Durumu Özeti

| Korunan bulgu | Sonuç |
|---|---|
| 373 morfem | ✅ DOĞRULANDI |
| 17 alan kümesi | ⚠️ 16 ölçüldü — **BELİRSİZ** |
| 6 şema nesli | ⚠️ ~5–6 aile türetildi — **BELİRSİZ** |
| 85 kayıtta kaynak notu | ✅ DOĞRULANDI |
| 15 `R-*` kimliği | ✅ DOĞRULANDI |
| `roots.json` ile 5 farklı biçimli ID çakışması | ✅ DOĞRULANDI (5 aynı-ID çakışması; 3'ünde form de farklı) |
| `M-ZEKHE`/`M-ZEPY` yapılandırılmamış alomorf | ✅ DOĞRULANDI |
| Huvaj 2007 ve Amaltus atıfları | ✅ DOĞRULANDI (Huvaj: 3, Amaltus: 18 kayıt; sayfa düzeyi doğrulama BELİRSİZ) |
| M3 canlı entegrasyon NO-GO | ✅ DOĞRULANDI — kod kanıtlarıyla desteklendi (bölüm 7) |

**Rapor modu:** STRICT READ-ONLY — kod/JSON hiç değiştirilmedi, commit/push yapılmadı (üretim olarak yalnızca bu rapor dosyası yazıldı).
