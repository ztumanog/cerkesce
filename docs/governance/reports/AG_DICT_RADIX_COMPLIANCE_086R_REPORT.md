# AG-DICT-RADIX-COMPLIANCE-086R Raporu

**Tarih:** 2026-12-26  
**Görev:** `PaylasimGorseliModal` Radix Dialog uyumu, bozulmuş Tailwind sınıflarının onarımı ve biriken doğrulanmış commit'lerin güvenli teslimatı  
**Durum:** **CLOSED / VERIFIED / PUSHED**

## 1. Yapılan Değişiklikler

- [radix.tsx](file:///d:/projeler/Cerkesce/src/components/ui/radix.tsx): Yeni bağımlılık eklemeden kurulu `@radix-ui/react-dialog` üzerinden `RadixDialog` (`DialogPrimitive as RadixDialog`) dışa aktarıldı.
- [PaylasimGorseliModal.tsx](file:///d:/projeler/Cerkesce/src/components/dictionary/PaylasimGorseliModal.tsx):
  - Kullanıcının pastel gökyüzü mavisi tasarımı (`from-sky-200 via-blue-100 to-indigo-100`), iş mantığı ve QR hedef metni **aynen korundu**; `paylasimGorseli.ts` algoritmasına dokunulmadı.
  - Manuel overlay + `window` Escape dinleyicisi yerine `RadixDialog.Root`, `RadixDialog.Portal`, `RadixDialog.Overlay`, `RadixDialog.Content`, `RadixDialog.Title`, `RadixDialog.Description` ve `RadixDialog.Close` kullanıldı (`role="dialog"`, `aria-modal="true"`, odak tuzağı ve Escape desteği).
  - Kesilmiş/bozulmuş Tailwind sınıfları onarıldı: `max-h-[92vh]`, `min-h-[44px]`, `min-w-[44px]`, `Kare` önizleme (`aspect-square w-full max-w-[360px] max-h-[46vh]`), `Story` önizleme (`aspect-[9/16] max-h-[52vh] w-auto max-w-[260px]`).
- [shareModalRadix086R.test.ts](file:///d:/projeler/Cerkesce/src/tests/dictionary/shareModalRadix086R.test.ts): Statik Radix/Tailwind korumaları ve canlı `jsdom` etkileşim testi (`Kare`/`Story`, `Kapat`, `Escape`) eklendi.

## 2. Önceki Görevlerin Durumu

- **085A (`RadixAccordionSection`):** CLOSED / PUSHED (`6d484340`, `0f1a46aa`), yeniden açılmadı. Canlı kontrolde `aria-expanded` kapalı→açık→kapalı doğrulandı.
- **086 (`paylasimGorseli.ts` buz mavisi cam kutu):** `13804608`, `74487e92` — değiştirilmedi, bu push ile `origin/main`'e teslim edildi.
- **087 (`public/data` & `src/data` `dictionaries.json`):** `cb2d69db`, `7f955119` — JSON yapısına Radix bağımlılığı eklenmedi; bu push ile `origin/main`'e teslim edildi.

## 3. Doğrulama Sonuçları

| Kontrol | Sonuç |
|---|---|
| `npx tsc --noEmit` | **0 hata** |
| 5 hedefli test dosyası (`shareModalRadix086R`, `shareCopy084`, `shareVisual086`, `sourceAccordion085A`, `dictionaryCatalogClassification087`) | **5/5 dosya · 33/33 PASS** (`shareCopy084` Test 14 dahil **14/14**) |
| `npm run validate:data` | **57/57 PASS** |
| `npm run test:cert` (`--maxWorkers=2`) | **23/23 dosya · 103/103 PASS** |
| Tam Vitest (`--maxWorkers=4`) | **292/292 dosya · 1.674/1.674 test PASS (0 hata)** |
| `npm run build` (Turbopack) | **65/65 statik sayfa PASS** |
| Canlı standalone tarayıcı (`http://127.0.0.1:3099/sozluk`, `губзыгъэ`, `1280×800`) | **PASS** — `RadixDialog` drawer üzerinde (`z-[10001]`), Kare (`y=61..739`) ve Story (`y=33..767`) kırpılmadan sığıyor, tüm butonlar `44px`, `Escape` modalı kapatıyor, `RadixAccordionSection` çalışıyor, `0` konsol hatası, `0` HTTP ≥ `400` |

## 4. Commit Haritası (`origin/main`: `0f1a46aa..HEAD`)

| Commit | Parent | Açıklama |
|---|---|---|
| `13804608c442afe776df12154dba0d581db256c5` | `0f1a46aa3db5b70b4e85f3335c7bd0267f189b7b` | `feat(ui): refine share visual example box to compact ice-blue glass (086)` |
| `74487e92c2da0b5b43eedb49ff898e2da09fc1c8` | `13804608c442afe776df12154dba0d581db256c5` | `docs(governance): add AG-DICT-SHARE-VISUAL-086 report` |
| `cb2d69db2adb315581e7afeb08d65520543a3a82` | `74487e92c2da0b5b43eedb49ff898e2da09fc1c8` | `fix(catalog): classify public/data dictionaries by true ADY/KBD/COMMON content` |
| `7f95511942171f43eddfec10e146a1033624f031` | `cb2d69db2adb315581e7afeb08d65520543a3a82` | `docs(governance): add public/data dictionary classification report` |
| `602cf6c770a307c4cc182309f67263dc889ac18a` | `7f95511942171f43eddfec10e146a1033624f031` | `fix(ui): align PaylasimGorseliModal with Radix Dialog and restore Tailwind classes (086R)` |
| *(bu rapor commit'i)* | `602cf6c770a307c4cc182309f67263dc889ac18a` | `docs(governance): add AG-DICT-RADIX-COMPLIANCE-086R report` |

## 5. Veri ve Etiket Bütünlüğü

- 6 kanonik JSON SHA-256 özeti bayt düzeyinde değişmedi.
- `v1.0.0-data-certified` → `26757bbe3caf11bd5774400e226c9e9852c3a6ce` değişmedi.
- Paralel oturuma ait diğer tüm dosyalar dokunulmadan korundu.
