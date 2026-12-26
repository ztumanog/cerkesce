# AG-DICT-MASTER-075-080 — WP 075: Kullanıcı Deneyimi Doğrulaması ve Düzeltmeleri

**Tarih:** 2026-12-26
**Mod:** TARGETED UX FIX & E2E CONTRACT VERIFICATION (`073` bileşenleri yeniden yazılmadı; kanonik JSON: **0 değişiklik**)

## 1. Doğrulanan 8 UX Boyutu

| # | Kontrol Alanı | `/sozluk` | `/sozluk/morphology` | `/sozluk/converter` | Sonuç |
|---:|---|---|---|---|---|
| 1 | Arama / analiz / dönüşüm | `/api/search` ADY/KBD/Latin/boş PASS | `/api/morphology/analyze` + `/inflect` PASS | `convertDialectTextDetailed` W2E/E2W/boş PASS | PASS |
| 2 | Akıllı klavye | Satır-içi `SmartKeyboard` (imleç koruma) | Satır-içi `SmartKeyboard` (arama + fiil çekim) | Kaynak `<textarea>` altı varsayılan kapalı `SmartKeyboard` | PASS |
| 3 | Latin–Kiril dönüşümü | `ScriptConverterBar` (KARAR-15 uyumlu) | `ScriptConverterBar` (lehçeyle senkron) | `ScriptConverterBar` (yönle senkron) | PASS |
| 4 | ADY / KBD ayrımı | `ADY`/`KBD` radyo seçici | `ADY`/`KBD` ↔ `adyghe`/`kabardian` | `ADY`/`KBD` ↔ `W2E`/`E2W` | PASS |
| 5 | Mobil görünüm | `overflow-x-hidden` + `flex-wrap` | `overflow-x-hidden` + duyarlı ızgara | `overflow-x-hidden` + 1→2 sütun | PASS |
| 6 | Klavye erişilebilirliği | `Escape` önerileri ve klavyeyi kapatır | `Escape` ana & fiil klavyesini kapatır | `Escape` klavyeyi kapatır | **DÜZELTİLDİ** |
| 7 | Hata / boş sonuç davranışı | `aramaHatasi` (`role="alert"`) + boş sonuç ayrımı | `analyzeError` (`role="alert"`) + boş analiz uyarısı | Boş metin / yön uyarısı | **DÜZELTİLDİ** |
| 8 | Sayfalar arası görsel uyum | `SozlukWorkspaceShell` (kullanılmayan `Container` silindi) | `SozlukWorkspaceShell` + açık/koyu tema | `SozlukWorkspaceShell` + açık/koyu tema | PASS |

## 2. Uygulanan Minimal Düzeltmeler

- `app/sozluk/morphology/page.tsx`: `analyzeError` (`role="alert"`), `res.ok` kontrolü, boş morfem/kök ayrışım uyarısı (`role="status"`), fiil alanında `Escape` ile klavye kapatma.
- `src/components/dictionary/UnifiedSearchField.tsx`: `<input>` ve `<textarea>` için `Escape` ile açık klavyeyi kapatma.
- `src/components/dictionary/SearchBox.tsx`: `Escape` tuşunda açık klavyeyi kapatma.
- `src/components/dictionary/SozlukEkrani.tsx`: kullanılmayan `Container` importu temizlendi; `aramaHatasi` (`role="alert"`) eklendi (`res.ok` ve `catch`).
- `src/components/dictionary/DialectConverter.tsx`: kaynak `<textarea>` alanında `Escape` ile açık klavyeyi kapatma.
- `src/tests/dictionary/uxVerification075.test.ts`: 4 kalıcı uçtan uca / erişilebilirlik regresyon testi.
