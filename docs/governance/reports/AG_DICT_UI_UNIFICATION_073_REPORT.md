# AG-DICT-UI-UNIFICATION-073 — Ortak Tasarım Sistemi, Akıllı Klavye ve Latin–Kiril Altyapısı

**Tarih:** 2026-12-26
**Mod:** UI & SHARED INPUT ONLY (Kanonik JSON: **0 değişiklik**, `src/lib/latinNormalize.ts`: **0 değişiklik**, M3 V1/V2: **0 değişiklik**, `UnifiedHeader.tsx`: **dokunulmadı**)
**Başlangıç HEAD / Parent SHA:** `4b7d9c9cc86c57d247270cb66d264dd3a2ff20aa`

## 1. Birleştirilen Özellik Matrisi

| Özellik | `/sozluk` | `/sozluk/morphology` | `/sozluk/converter` |
|---|---|---|---|
| Ortak tema & renkler (açık + koyu) | `SozlukWorkspaceShell` | `SozlukWorkspaceShell` (`bg-[#070b14]` kaldırıldı) + `SyntaxTree` açık/koyu uyumu | `SozlukWorkspaceShell` |
| Ortak ekosistem navigasyonu (`aria-current="page"`) | ✓ | ✓ | ✓ |
| Ortak giriş/arama alanı & sağda küçük klavye düğmesi | `SearchBox` | `UnifiedSearchField` + fiil çekim alanı | Kaynak `<textarea>` alanı |
| Satır-içi (inline) açılır/kapanır `SmartKeyboard` | ✓ (başlangıçta kapalı) | ✓ (başlangıçta kapalı) | ✓ (varsayılan `true → false`) |
| İmleç konumu koruma (`<input>` & `<textarea>`) | `smartKeyboardUtils` | `smartKeyboardUtils` | `smartKeyboardUtils` |
| ADY/KBD ayrımlı Latin ↔ Kiril + Otomatik | `ScriptConverterBar` | `ScriptConverterBar` (fiil lehçesiyle senkron) | `ScriptConverterBar` (yönle senkron) |
| Mobil taşma koruması (`overflow-x-hidden` + `flex-wrap`) | ✓ | ✓ | ✓ |

## 2. Oluşturulan ve Güncellenen Dosyalar

**Yeni ortak modüller ve testler:**
- `src/lib/scriptConverter.ts` — doğrulanmış `normalizeLatinToKiril` (KARAR-15) işlevini yeniden kullanan, ADY (`шъ/жъ/чъ`) ile KBD (`щ/ж/ч`) ortografisini ayrı tutan `detectScript`, `latinToCyrillic`, `cyrillicToLatin`, `autoConvertScript`.
- `src/lib/smartKeyboardUtils.ts` — `<input>` ve `<textarea>` için imleç konumu koruyan `insertTextAtRange`, `deleteTextAtRange`, `applyNativeElementValue`.
- `src/components/dictionary/SmartKeyboard.tsx` — satır-içi açılır/kapanır ortak klavye sarmalayıcısı.
- `src/components/dictionary/ScriptConverterBar.tsx` — ortak `ADY/KBD`, `Latin → Kiril`, `Kiril → Latin`, `Otomatik` çubuğu.
- `src/components/dictionary/SozlukWorkspaceShell.tsx` — üç sayfa için ortak başlık ve ekosistem navigasyon kabuğu.
- `src/components/dictionary/UnifiedSearchField.tsx` — ortak arama/giriş kabuğu (sağda küçük klavye düğmesi, altta satır-içi klavye + dönüştürme çubuğu).
- `src/tests/dictionary/scriptConverter073.test.ts` (`5` test)
- `src/tests/dictionary/uiUnification073.test.ts` (`3` test)

**Güncellenen mevcut bileşenler ve sayfalar:**
- `src/components/features/AkilliKlavye.tsx` — `smartKeyboardUtils` (`<textarea>` desteği + imleç koruma), `onMouseDown={keepFocus}` (blur önleme), mobil `overflow-x-hidden`, isteğe bağlı `showSubmit` / `submitLabel`.
- `src/components/dictionary/SearchBox.tsx` — sağda küçük klavye düğmesi, `ScriptConverterBar`, imleç koruyan `SmartKeyboard`.
- `src/components/dictionary/SozlukEkrani.tsx` — `SozlukWorkspaceShell` (`activeTab="sozluk"`).
- `src/components/morphology/SyntaxTree.tsx` — tam açık + koyu tema desteği.
- `app/sozluk/morphology/page.tsx` — `SozlukWorkspaceShell`, `UnifiedSearchField`, fiil çekim alanı için satır-içi klavye + `ScriptConverterBar`, açık + koyu tema.
- `src/components/dictionary/DialectConverter.tsx` — `SozlukWorkspaceShell`, varsayılan kapalı açılır/kapanır `SmartKeyboard` (kaynak `<textarea>` hemen altında), `ScriptConverterBar`.

## 3. Doğrulama Sonuçları

| Kapı | Sonuç |
|---|---|
| Kanonik JSON & `latinNormalize.ts` farkı | **`0`** |
| `rtk npm run validate:data` | **57/57 PASS** |
| `npx tsc --noEmit` | **0 hata** |
| `rtk npm run test:cert` | **23/23 · 103/103 PASS** (`7.92s`) |
| `rtk npx vitest run` | **280/280 · 1.600/1.600 PASS** (`109.44s`, **+2 dosya / +8 test**) |
| `npm run build` | **PASS** (`Compiled 29.5s`, `64/64` statik sayfa) |
