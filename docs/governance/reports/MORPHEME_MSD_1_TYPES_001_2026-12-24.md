# MORPHEME-MSD-1-TYPES-001 — UYGULAMA VE KABUL RAPORU

**Tarih:** 2026-12-24
**Mod:** CONTROLLED IMPLEMENTATION (tip tanımları + sözleşme testleri ile sınırlı)
**Aşama:** MSD-1 · **Mimari karar:** MorphemeV2 / Seçenek B
**Commit/push yapılmadı** (yetki verilmemişti).

---

## 1. Başlangıç HEAD ve Git Durumu

| Öğe | Değer |
|---|---|
| Görev başlangıcı HEAD | `968022d2` (`fix(cefr): photo eşlemesini kanonik PICTURE kavramına taşı`) |
| Tarihsel referans `d643c38b` | `968022d2`'nin atası; eski commit'e DÖNÜLMEDİ (emir gereği) |
| `origin/main` | `d643c38b` — yerel HEAD 1 commit ileride (paralel CEFR oturumunun commit'i; push yetkisi bende değil) |
| Başlangıç çalışma ağacı | temiz + bu görevin iki untracked raporu |

**Paralel oturum tespiti:** görev sırasında CEFR envanter oturumu aktif üretimde (`app/admin/yonetim/YonetimDropdown.tsx`, `package.json`, `app/admin/yonetim/cefr-envanteri/`, `app/api/admin/cefr/`, `src/lib/linguistic/cefr*.ts`, `src/tests/admin/CefrInventory001.test.ts`). **Kapsam çakışması YOK** — MSD-1 dosyalarıyla (yalnızca `src/domain/linguistic/MorphemeV2.ts`, `src/domain/linguistic/index.ts`, yeni test) kesişmiyor; NO-GO koşulu tetiklenmedi. Paralel oturum dosyalarına dokunulmadı, geri alınmadı.

## 2. Onaylanan Raporla Uyum (ve fark bildirimi)

`MORPHEME_SCHEMA_DESIGN_001_2026-12-24.md` ile uyumlu; farklar:

1. **Konumlandırma:** görev emri `@/types/dictionary` merkezi tip düzeninin incelenmesini istedi. İncelendi: `src/types/dictionary.ts` uygulama düzeyi **gevşek** tipler içerir (`[key: string]: any` indeks imzalı); katı dilbilimsel veri sözleşmeleri ADR-ROOT-001 gereği `src/domain/linguistic/` katmanındadır (`Root.ts`, `Morpheme.ts`, `Lexeme.ts`). MorphemeV2 onaylanan rapordaki konuma (`src/domain/linguistic/MorphemeV2.ts`) yerleştirildi — tek merkezi dosya, klasörlere dağıtma yok, mevcut mimariyle uyumlu.
2. **`attachment` değer kümesi:** görev emri özetinde `circumfix` yoktu; onaylanan tasarım raporu §3'te vardı. Üst küme (superset) uygulandı: `prefix|suffix|infix|circumfix|free|unspecified` — hem emri hem raporu karşılar.
3. **Kaynak kimliği tipi:** rapor taslağındaki `SourceRegistryId` kapalı birliği, uygulamada `MorphemeSourceId` olarak 6 tohum değer + açık `(string & {})` uzantısıyla modellendi (defter MSD-5'te büyüyebilir; kapalı birlik büyümeyi engellerdi). Kayıt defteri girdisi `MorphemeSourceRegistryEntry` olarak eklendi.

Bu farklar dışında tip hiyerarşisi, alan adları, belirsizlik değerleri ve modeller raporla birebir.

## 3. Eklenen / Değiştirilen Tipler

**Yeni — `src/domain/linguistic/MorphemeV2.ts`:**

| Tip | Açıklama |
|---|---|
| `MorphemeId` | `` `M-${string}` `` şablon tipi — **`R-*` değerleri derleme zamanında reddedilir** (kimlik çakışması tip düzeyinde sessizce çözülmez) |
| `RootId` | `` `R-${string}` `` — yalnız `legacyIds` izlenebilirliğinde |
| `LegacyMorphemeId` | `MorphemeId \| RootId` — geçiş öncesi eski kimlikler |
| `MorphologicalRole` | `inflectional \| derivational \| lexical_root \| lexical_word \| compound_prefix \| unclassified` |
| `MorphemeAutonomy` | `free \| bound \| clitic \| unknown` |
| `MorphemeAttachment` | `prefix \| suffix \| infix \| circumfix \| free \| unspecified` |
| `MorphemeWordClass` | 10 POS değeri — `role` ile karışmaz |
| `MorphemeDialectScope` | `kabardian \| adyghe \| both \| unspecified` (KBD≡kabardian, ADY≡adyghe; mevcut `DialectMark` adlandırmasıyla uyumlu) |
| `MorphemeLegacy` | özgün V1 kaydının tamamını indeks imzasıyla kayıpsız taşır; `legacy` bloğu **zorunlu** |
| `MorphemeAllomorph` | yüzey biçimi + lehçe + koşul + koşul türü + kaynak + kesinlik — **bağımsız kimliği yoktur** |
| `MorphemeSourceRef` | `evidenceType` (kanıt türü) ile `verification` (doğrulama durumu) **ayrı alanlar** |
| `MorphemeSourceRegistryEntry` | defter girdisi; `bibliographicVerification` kayıt iddiasından bağımsız |
| `SourceEvidenceType` / `SourceVerificationStatus` | `claimed` ≠ `verified_*`: doğrulanmamış kaynak doğrulanmış gösterilemez |
| `MorphemeV2` | ana sözleşme — 5 ayrıştırılmış boyut + alomorf/bileşen/provenans/ilişki alanları + zorunlu `legacy` |
| `isMorphemeId` / `isRootId` | ad-uzayı dizgi denetimleri — yapısal veri doğrulaması DEĞİL (MSD-6 validator'ın işi; tipler çalışma zamanı doğrulaması olarak sunulmaz) |

**Değiştirilen — `src/domain/linguistic/index.ts`:** yalnızca type-only export bloğu + iki ad-uzayı fonksiyonu eklendi (izin kapsamında). Mevcut exportlar dokunulmadı.

## 4. Dosya Listesi

| Dosya | Durum | İşlem |
|---|---|---|
| `src/domain/linguistic/MorphemeV2.ts` | yeni | tip sözleşmesi |
| `src/domain/linguistic/index.ts` | değiştirildi | tip exportları (type-only + 2 fonksiyon) |
| `src/tests/domain/linguistic/MorphemeV2.contract.test.ts` | yeni | sözleşme testleri (23 test) |

Başka hiçbir dosya değiştirilmedi. Parser'lara, canlı analiz zincirine, JSON'lara dokunulmadı.

## 5. Geriye Uyumluluk Kanıtı

1. **`Morpheme.ts` kaldırılmadı, değiştirilmedi** — mevcut exportlar (`Morpheme`, `MorphemeType`, `DialectMark`) aynen duruyor; `tsc --noEmit` 0 hata ile tüm mevcut tüketiciler (`MorphemeParser.ts`, `LemmaBuilder.ts`, testler) derleniyor.
2. **Hiçbir V1 tüketicisi V2'ye geçirilmedi** — V2 bağımsız tip katmanı; canlı analiz zincirine bağlanmadı (runtime izolasyonu: `app/` altında MorphemeV2 importu 0).
3. **Eski JSON yeni tipe zorla dönüştirilmedi** — testler V1 verisini yalnızca okuyup `legacy` bloğuna sarmalayarak **gidiş-dönüş kayıpsızlığını** kanıtlar (5 alan ailesinden gerçek kayıt: alan-düzeyinde `toEqual` + 373 kaydın tamamında alan sayısı korunumu).
4. **V1/V1-tip birlikte yaşamı** testle kanıtlı: eski `Morpheme` tipi hâlâ `'free'|'bound'|'clitic'` sözleşmesiyle çalışıyor, V2 ile aynı dosyada yan yana kullanılabiliyor.
5. **Kanıt testi:** `src/tests/domain/linguistic/` + `src/tests/domain/morphology/` tam paketi **33 dosya / 406 test PASS** — mevcut MorphemeParser/InflectionHandler/LemmaBuilder testleri değişikliksiz geçiyor.

## 6. TypeScript Kontrol Sonucu

`npx tsc --noEmit` — **0 hata**. Bu aynı zamanda iki `@ts-expect-error` negatif tip testinin geçerliliğini kanıtlar: `'R-GE'` bir `MorphemeId`'ye atanamıyor ve `legacy`'siz `MorphemeV2` oluşmuyor (aksi hâlde tsc "kullanılmamış directive" hatası verirdi).

## 7. Birim Test Sonuçları

| Paket | Sonuç |
|---|---|
| `MorphemeV2.contract.test.ts` (yeni) | **23/23 PASS** — 8 kabul kriteri madde madde |
| `src/tests/domain/linguistic/` + `src/tests/domain/morphology/` (mevcut) | **33 dosya / 406/406 PASS** |
| `npm run test:cert` | **23 dosya / 103/103 PASS** |

Sözleşme testlerinin kapsadığı kabul maddeleri: boyut temsili (1), legacy kayıpsızlığı — gerçek veriyle gidiş-dönüş (2), açık belirsizlik değerleri (3), KBD/ADY ayrımı (4), R-* tip düzeyi reddi + `isRootId`/`isMorphemeId` + 15 R-* kayıt taraması (5), alomorf (kimliksiz) + birleşik morfem (gerçek envanterde çözümlenen `M-ZE`/`M-KHE`/`M-PY` bileşenleri) (6), iddia/doğrulama ayrımı + defter girdisi (7), V1 birlikte yaşamı (8).

## 8. `validate:data` Sonucu

**TÜM KONTROLLER GEÇTİ** — tüm kapılar PASS (0 kırık referans, 0 senkron sapması; UI-map sapmaları 0).

## 9. Build Sonucu

`npm run build` — **Compiled successfully** (11.5s) · **64/64 statik sayfa** üretildi · **PASS**.

## 10. Kapsam Dışı Dosyaların Değişmediği Kanıtı

- `git diff --stat -- public/data/linguistic/` → **boş**: `morphemes.json`, `roots.json`, `lexemes.json`, aile dosyaları **değişmedi**. `morphemes_v2.json` üretilmedi.
- `git status`'taki tüm diğer değişiklikler (`app/admin/yonetim/*`, `package.json`, `src/lib/linguistic/cefr*.ts`, `app/api/admin/cefr/*`, `src/tests/admin/CefrInventory001.test.ts`) **paralel CEFR oturumuna aittir** — bu görev bunlara hiç dokunmadı (testlerimin ve build'in bu dosyaların o anki haliyle geçtiği not edilir; kapanış doğrulaması commit öncesi taze HEAD'de tekrarlanmalıdır).
- Parser dosyaları (`MorphemeParser.ts`, `LemmaBuilderV2.ts`, `MorphologyAnalyzer.ts`) diff'te yok.
- Sertifikalı etiketlere dokunulmadı; force-push yapılmadı.

## 11. GO/NO-GO Önerisi

**MSD-1 için GO** — 13 kabul kriterinin tamamı karşılandı:

| # | Kriter | Sonuç |
|---|---|---|
| 1 | Beş boyut temsili | ✅ tip + test |
| 2 | Legacy kayıpsız | ✅ gerçek veriyle gidiş-dönüş testi |
| 3 | Belirsizlik açık modellendi | ✅ `unclassified`/`unknown`/`unspecified`/`belirsiz` |
| 4 | KBD/ADY korundu | ✅ `dialectScope` + `dialectEquivalents` |
| 5 | R-* tip düzeyinde sessizce çözülmedi | ✅ `MorphemeId` reddi (`@ts-expect-error` + guard + 15 kayıt taraması) |
| 6 | Alomorf + birleşik morfem | ✅ kimliksiz alomorf, doğrulanabilir `components` |
| 7 | Provenans iddia/doğrulama ayrı | ✅ `evidenceType` ≠ `verification`; `claimed` varsayılan |
| 8 | Mevcut tüketiciler bozulmadı | ✅ 406 mevcut test PASS |
| 9 | `tsc --noEmit` | ✅ 0 hata |
| 10 | Birim testler | ✅ 23/23 yeni + 406 mevcut |
| 11 | `validate:data` | ✅ TÜM KONTROLLER GEÇTİ |
| 12 | Build | ✅ 64/64 |
| 13 | Kanonik JSON değişmedi | ✅ diff boş |

**MSD-2'ye geçilmez** — Baş Mimar onayı bekleniyor. Commit/push yetkisi verilmedi; değişiklikler çalışma ağacında duruyor.

---

**Teslim:** Bu rapor + `MorphemeV2.ts` + barrel export güncellemesi + 23 sözleşme testi. Duruyorum.
