# AG-DICT-POLYSEMY-115 — Kapanış Raporu

**Tarih:** 2026-12-27
**Durum:** CLOSED
**Veri commit'i:** `c45b4aea` — `fix(data): polysemy translation fixes for lhepqu/uase/keedzhen/zetehuean (AG-DICT-POLYSEMY-115)`
**Test tabanı commit'i:** `ac8a3894`

## Uygulanan Alan Düzeltmeleri (`output/POLYSEMY115_UYGULAMA.json`)

| Lexeme | Alan | Yeni değer |
|---|---|---|
| `L-UASE` | `ar` | `الثمن، السعر، القيمة` (mehir/DOWRY anlamı çıkarıldı) |
| `L-KEEDZHEN` | `ar` | `ينادي، يستدعي` (okumak/READ anlamı çıkarıldı) |
| `L-KEEDZHEN-2` | `ar` | `يقرأ` |
| `L-WIKT-KBD-34621` | `senses[0].tr` | `aynı zamana denk getirmek; uyumlu hale getirmek` |

- Hiçbir lexeme silinmedi veya birleştirilmedi; `ЛЪЭПКЪ`/`лъэпкъ` için yeni kayıt üretilmedi.
- Claude 110 ADY kayıtları korundu.

## Doğrulama

| Komut | Sonuç |
|---|---|
| `npm run validate:data` | TÜM KONTROLLER GEÇTİ |
| `npx tsc --noEmit` | 0 hata |
| `npm run test:cert -- --maxWorkers=2` | 23/23 dosya · 103/103 test PASS |
| `npx vitest run --maxWorkers=2` | 308/308 dosya · 1762/1762 test PASS |
| `npm run build` | PASS |
| `git diff --check` | PASS |
