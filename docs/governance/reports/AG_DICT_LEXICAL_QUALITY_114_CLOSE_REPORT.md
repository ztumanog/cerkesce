# AG-DICT-LEXICAL-QUALITY-114 — Kapanış Raporu

**Tarih:** 2026-12-27
**Durum:** CLOSED
**Veri commit'i:** `7f366712` — `fix(data): correct Arabic translations for ghue/gho records (AG-DICT-LEXICAL-QUALITY-114)`
**Test tabanı commit'i:** `ac8a3894`

## Uygulanan Kararlar (`output/KALITE114_KARAR.md`)

| Lexeme | Değişiklik |
|---|---|
| `L-KBD-GHUE-BLEATING` | Yanlış BURROW kopyası `جحر، وكر، حفرة` → `ثغاء` (`translations.ar` ve `senses[0].ar` senkron) |
| `L-KBD-GHUE-PROSPERITY` | Yanlış BURROW kopyası → `رخاء، رفاهية` |
| `L-KBD-GHUE-RED` | Yanlış BURROW kopyası → `أصهب / أحمر الشعر / كستنائي` |
| `L-ADY-GHO-GOAL` | RED_HAIRED anlam kopyaları (`tr/en/ru`) → `kale (spor, top kalesi)` / `goal (sport)` / `ворота (спорт)`; yanlış `ar` kaldırıldı; `senses[0].ar = null`, `translations = {}` |

- `SPORTS_GOAL` concept kararı ve kaydı değiştirilmedi.
- Kaynaksız yeni anlam veya IPA üretilmedi.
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

`translations-audit.json` `arEmpty` değeri 115 sonrası `1929` olarak güncellendi (114'te `L-ADY-GHO-GOAL.ar` boşaldı, 115'te `L-KEEDZHEN-2.ar` dolduruldu; `ac8a3894`).
