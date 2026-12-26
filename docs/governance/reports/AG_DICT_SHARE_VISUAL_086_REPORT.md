# AG-DICT-SHARE-VISUAL-086 Raporu

**Tarih:** 2026-12-26  
**Görev:** Paylaşım görseli **ÖRNEK KULLANIM** kutusunun buz mavisi (%85) cam görünüme dönüştürülmesi ve içeriğe göre kompakt boyutlandırılması  
**Durum:** **TAMAMLANDI (YEREL COMMIT — PUSH YAPILMADI)**

## 1. Özet Değişiklikler

Mevcut pastel gökyüzü mavisi palet, köşe madalyonları, koçboynuzu spirali, logo, `Kaynak:` alanı ve QR kodu korunarak yalnızca [paylasimGorseli.ts](file:///d:/projeler/Cerkesce/src/lib/paylasimGorseli.ts) içindeki **ÖRNEK KULLANIM** kutusu güncellendi:

- **Renk ve kenarlık:** Düz beyaz dolgu (`rgba(255, 255, 255, 0.96)`) kaldırıldı; `SHARE_PALETTE.exampleBoxFill = 'rgba(232, 244, 252, 0.85)'`, ince yarı saydam beyaz kenarlık `SHARE_PALETTE.exampleBoxBorder = 'rgba(255, 255, 255, 0.72)'` (`lineWidth = 1.5`) ve sol vurgu çizgisi `SHARE_PALETTE.exampleAccentBar = '#2F7FC1'` eklendi.
- **İçeriğe göre dinamik yükseklik (iki geçişli ölçüm):** `wrapTextWithMeasurer` (bölünemeyen uzun sözcükler dahil) ve `measureExampleBoxLayout` eklendi. Kutu yüksekliği yalnızca gerçekten sığan ve çizilen örneklerin toplam yüksekliğine göre hesaplanır; gereksiz alt boşluk kalkar, örnek yoksa kutu çizilmez (`null`), son örnekten sonra ekstra boşluk eklenmez.
- **Kare örnek kapasitesi:** `computeShareCardLayout` içinde `exampleMaxCount` her iki biçimde de `3` yapıldı (`isStory ? 3 : 2` → `3`), böylece Kare (`1:1`) görünümünde 3 örnekli kayıtlarda üç örnek de alan yettiği sürece gösterilir.
- **Korunan dosya:** [PaylasimGorseliModal.tsx](file:///d:/projeler/Cerkesce/src/components/dictionary/PaylasimGorseliModal.tsx) dosyasına dokunulmadı ve commit'e alınmadı. Kullanıcının `paylasimGorseli.ts` üzerindeki önceki pastel mavi düzenlemeleri korundu.

## 2. Görsel Doğrulama (5 Durum + Önce/Sonra)

Ekran görüntüleri `C:\Users\ztuman\.gemini\antigravity\brain\4b42c319-1299-4390-a0b3-072cf90bf3cc\scratch\share_visual_086\` dizininde saklandı:

| Durum | Kayıt | Dosya | Sonuç |
|---|---|---|---|
| ÖNCE — Kare (1:1), 3 örnek | `губзыгъэ` (`L-GUBZHYGE`) | `before_kare.png` | Düz beyaz kutuda 2 örnek, altında büyük boş beyaz alan |
| ÖNCE — Story (9:16), 3 örnek | `губзыгъэ` (`L-GUBZHYGE`) | `before_story.png` | Düz beyaz kutuda 3 örnek, kutunun alt ~%45'i boş beyaz |
| SONRA — Kare (1:1), 3 örnek | `губзыгъэ` (`L-GUBZHYGE`) | `after_kare.png` | **PASS** — Buz mavisi cam kutu, 3 örnek, sıfır gereksiz alt boşluk, `Kaynak:` + QR korunmuş |
| SONRA — Story (9:16), 3 örnek | `губзыгъэ` (`L-GUBZHYGE`) | `after_story.png` | **PASS** — Buz mavisi cam kutu 3. örneğin hemen altında bitiyor, `Kaynak:` + QR korunmuş |
| SONRA — Tek örnek (Kare) | `гущӀэ` (`L-GUSH1E`) | `after_single.png` | **PASS** — Tek satırı tam saran ince buz mavisi kutu, `Kaynak: Wiktionary (2023)` + QR korunmuş |
| SONRA — Uzun/çok satırlı (Kare) | `бзииху` (`L-BZHYXHU`) | `after_long.png` | **PASS** — 3 uzun örnek 2'şer satıra temiz sarılıyor (`…` ile), sıfır taşma/kesilme |
| SONRA — Örneksiz (Kare) | `гуэтыныгъэ` (`L-GUETYNEGHE`) | `after_none.png` | **PASS** — Hiçbir boş `ÖRNEK KULLANIM` kutusu çizilmiyor, QR ve kart dengesi korunmuş |

## 3. Test ve Build Sonuçları (Tam Şeffaf)

| Kontrol | Sonuç | Not |
|---|---|---|
| `npx tsc --noEmit` | **0 hata** | PASS |
| `src/tests/dictionary/shareVisual086.test.ts` | **7/7 PASS** | Palet, Story 3, Kare 3, tek örnek, uzun/çok satırlı, örneksiz, statik kaynak koruması |
| `src/tests/dictionary/shareCopy084.test.ts` | **13/14 PASS (1 FAIL)** | Yalnızca Test 14 FAIL: dokunulmayan [PaylasimGorseliModal.tsx](file:///d:/projeler/Cerkesce/src/components/dictionary/PaylasimGorseliModal.tsx) içinde `max-h-[92vh]` / `min-h-[44px]` yerine `max-h-` / `min-h-` bulunuyor |
| `npm run validate:data` | **57/57 PASS** | Kanonik veri bütünlüğü korundu |
| `npm run test:cert` | **23/23 dosya · 103/103 PASS** | PASS |
| Tam Vitest (`npx vitest run`) | **288/290 dosya · 1.666/1.668 test PASS (2 FAIL)** | `SearchCacheConsistency047.test.ts`: paralel CPU yükünde `126.44ms` vs `<100ms` (tekil koşuda **3/3 PASS**). `shareCopy084.test.ts` Test 14: dokunulmayan `PaylasimGorseliModal.tsx` kaynaklı |
| `npm run build` | **65/65 statik sayfa PASS** | Turbopack üretim derlemesi temiz |

## 4. Commit Haritası ve Push Kararı

| Commit | Parent | Mesaj | Dosyalar |
|---|---|---|---|
| `13804608c442afe776df12154dba0d581db256c5` | `0f1a46aa3db5b70b4e85f3335c7bd0267f189b7b` | `feat(ui): refine share visual example box to compact ice-blue glass (086)` | `src/lib/paylasimGorseli.ts`, `src/tests/dictionary/shareVisual086.test.ts` |
| *(bu rapor commit'i)* | `13804608c442afe776df12154dba0d581db256c5` | `docs(governance): add AG-DICT-SHARE-VISUAL-086 report` | `docs/governance/reports/AG_DICT_SHARE_VISUAL_086_REPORT.md` |

- **Push kararı:** **PUSH YAPILMADI** (`origin/main = 0f1a46aa`). Görev emri gereği herhangi bir test başarısızsa tam PASS iddiasında bulunulmaz ve push yapılmaz; ana depodaki `shareCopy084.test.ts` Test 14, dokunulmayan `PaylasimGorseliModal.tsx` nedeniyle başarısızdır.

## 5. Veri ve Etiket Bütünlüğü

- 6 kanonik JSON dosyasının SHA-256 özeti bayt düzeyinde değişmedi (`lexemes.json`: `CECDA1328AC4FA3E1015EDB5933CE18161313BB59F5ED19C444BEC56E5FFADF8`, `roots.json`: `98890714A80A28BB4BB6B41183C7563D74A4DDB8C6025EDD677E945185C45B74`, `word_families.json`: `800A8E913B8C502D5FFE356BB163A5917F2198C682BB6A9C33DF9D71B0F76BA7`, `concepts.json`: `F70E08BAD7E69E43EF1B26E79016E8FDECDE61DA1E65E15F4B3A667679ADB03C`, `morphemes.json`: `A5F976FDAD550AAC1B31102B2582451C554CEC08FA36696A344F7A094BEB9B3C`, `morphemes_v2.json`: `6199BC1CA2B35E3C2DFC6A82934DAA2EB2B55F2376E1381FEB60737A00DCD277`).
- `v1.0.0-data-certified` → `26757bbe3caf11bd5774400e226c9e9852c3a6ce` (değişmedi).
- Paralel oturuma ait diğer tüm dosyalar ve `PaylasimGorseliModal.tsx` dokunulmadan korundu.
