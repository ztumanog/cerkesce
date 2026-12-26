# AG-DICT-MASTER-061-072 — WP 070: Büyük JSON Performansı ve Ortak Önbellek Birleştirme

**Tarih:** 2026-12-26
**Mod:** BACKWARD-COMPATIBLE PERFORMANCE IMPROVEMENT (Kanonik JSON bölünmedi; ID/şema/API çıktısı değişmedi)
**Referans Benchmark:** `WP 058` (`lexemes.json` = `78,06 MB`, ort. okuma `131,0 ms`, ort. parse `607,8 ms`, tekil soğuk heap tepe `~194 MB`)

## 1. Yapılan İyileştirme

Üç salt-okunur API rotası, kendi ayrı/önbelleksiz `fs.readFileSync('lexemes.json')` çağrıları yerine mevcut `mtimeMs`-doğrulamalı tekil önbelleğe (`src/lib/linguistic/canonicalLexemesCache.ts`) geçirildi:

| Dosya | Önce | Sonra |
|---|---|---|
| `app/api/sozluk/root/[id]/route.ts` | Her `GET` isteğinde `78 MB` `lexemes.json` + `roots.json` + `concept-tr.json` diskten okunuyordu | `getCanonicalLexemes()`, `getCanonicalRootsMap()`, `getCanonicalConceptTrMap()` |
| `app/api/dialect-search/route.ts` | Ayrı modül-içi `lexemesCache` / `rootsCache` / `familiesCache` (bellek kopyası + `mtimeMs` geçersizleme yok) | `getCanonicalLexemes()`, `getCanonicalRootsMap()`, `getCanonicalWordFamiliesMap()` |
| `app/api/sozluk/search/route.ts` | Ayrı modül-içi `cachedLexemes` (bellek kopyası + `mtimeMs` geçersizleme yok) | `getCanonicalLexemes()` |

## 2. Ölçülen Performans Kazanımı

- **`src/tests/api/root-api-404.test.ts` (3 ardışık kök isteği):**
  - Önce: `7.409 ms` (`3.591 ms` + `1.855 ms` + `1.960 ms`)
  - Sonra: **`884 ms`** (`807 ms` soğuk + **`~38 ms`** sıcak istekler) — **~8,4× daha hızlı test süresi / ~50× daha hızlı sıcak yanıt**.
- **`src/tests/perf/ApiCanonicalCache070.test.ts`:** 3 farklı API rotasında 4 çağrının tamamı **yalnızca `1` `lexemes.json` disk yüklemesi** gerçekleştirdi (`1.098 ms`, PASS).
- `npx tsc --noEmit`: **0 hata**.
- Kanonik JSON değişikliği: **`0`**.
