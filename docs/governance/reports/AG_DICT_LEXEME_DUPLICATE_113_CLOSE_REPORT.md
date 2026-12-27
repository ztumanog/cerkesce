# AG-DICT-LEXEME-DUPLICATE-113 — Kapanış Raporu

**Tarih:** 2026-12-27
**Durum:** CLOSED
**Veri commit'i:** `c19a827d` — `fix(data): remove 6 true-duplicate lexemes and sync families (AG-DICT-LEXEME-DUPLICATE-113)`
**Test tabanı commit'i:** `ac8a3894` — `test(data): update canonical counts and admin reports after duplicate removal (AG-DICT-113-114-115)`

> Not: `docs/governance/reports/AG_DICT_LEXEME_DUPLICATE_113_CLOSE_REPORT.md` için daha önce `cba0c823` tabanında üretilen `BLOCKED` raporu geçersizdir; bu dosya güncel kapanışı kaydeder.

## Uygulanan Kararlar (`output/DUP113_KARAR.md`)

- **Kaldırılan 6 `TRUE_DUPLICATE` lexeme:** `L-BITKI-00223`, `L-BITKI-00234`, `L-BITKI-00080`, `L-BRATOV-025`, `L-ADY-DRAG-004`, `L-ADY-DRAG-005`.
- **Lehçe düzeltmeleri:** `L-SHEY` → `KBD`, `L-SHCHAY` → `ADY`, `L-VERIFIED-01955` → `KBD`.
- **Yetim kavram:** `LITTLE_BUSTARD` `concepts.json` ve `concept-tr.json`'dan kaldırıldı; `WF-BZU` `conceptIds` listelerinden temizlendi.
- **Referans senkronu:** `roots.json` (`lexemeIds`, `wordFamily.lexemeIds/conceptIds`, `productivity`), `families.json` (`lexemeIds`, `lexemeCount`, `dialects`, `conceptIds`, `rootIds`), `word_families.json` (`lexemeIds`, `conceptIds`, `productivity`) ve `concepts.json`/`concept-tr.json` güncellendi.
- **Dokunulmayanlar:** Claude 110 ADY kayıtları, `families.json`/`word_families.json` dışındaki yapılar, `Footer.tsx`.

## Envanter Değişimi

| Alan | Önce | Sonra |
|---|---:|---:|
| Lexeme | 48.905 | 48.899 |
| ADY | 9.468 | 9.467 |
| KBD | 33.242 | 33.243 |
| COMMON | 6.195 | 6.189 |
| Concept | 17.883 | 17.882 |
| Root | 4.671 | 4.671 |
| Family / WordFamily | 7.949 | 7.949 |

## Doğrulama

| Komut | Sonuç |
|---|---|
| `npm run validate:data` | TÜM KONTROLLER GEÇTİ |
| `npx tsc --noEmit` | 0 hata |
| `npm run test:cert -- --maxWorkers=2` | 23/23 dosya · 103/103 test PASS |
| `npx vitest run --maxWorkers=2` | 308/308 dosya · 1762/1762 test PASS |
| `npm run build` | PASS |
| `git diff --check` | PASS |

## Test Tabanı Güncellemeleri (`ac8a3894`)

- Toplam/lehçe/kavram sayıları: `48.905→48.899`, `9.468→9.467`, `33.242→33.243`, `6.195→6.189`, `17.883→17.882`.
- `DataQuality090`: `L-BITKI-00223` ve `L-BITKI-00234` artık `false`; `formDuplicateGroups` `65→59`; `translations-audit.arEmpty` `1930→1929`.
- `KavramlarDialectLeak`: kaldırılan `L-BRATOV-025` korunanlar listesinden çıkarıldı.
- `public/admin-reports/*.json` (7 dosya) `npm run report:governance` ile yeniden üretildi.
