# AG-DICT-FINAL-INTEGRATION-089 — Batch B1 Raporu (`public/admin-reports/*.json`)

**Tarih:** 2026-12-27  
**Commit SHA:** `3d07797b500f16dbd961e6a2f25e81c725a07f61`  
**Parent SHA:** `b64c6da67f04448e9f02ae5bb19e090cdacbc51c`  
**Dosyalar (6):**
- `public/admin-reports/concepts-audit.json`
- `public/admin-reports/dialect-audit.json`
- `public/admin-reports/health.json`
- `public/admin-reports/pos-audit.json`
- `public/admin-reports/roots-audit.json`
- `public/admin-reports/translations-audit.json`

## Özet
- Önceden commitlenmiş `data-health.json` ile aynı `2026-12-26T17:24:54Z` `report:governance` koşusunda üretilen 6 yönetişim denetim JSON anlık görüntüsü **48.729 lexeme** (`ADY: 9.292 · KBD: 33.242 · COMMON: 6.195`) bazına eşitlendi.
- Önemli metrikler: `duplicateIds: 0`, `brokenRootRefs: 0`, `brokenWordFamilyRefs: 0`, `posEmpty: 0`, `invalidPos: 0`, `posMismatch: 0`, `invalidDialect: 0`, `apazhevAdy: 0`, `trEqualsEn: 0`, `trCyrillic: 0`, `trArabic: 0`, `enEmpty: 102`, `ruEmpty: 630`, `arEmpty: 1.880`.
- Doğrulama:
  - `GovernanceIntegrity017.test.ts` + `DataHealth032.test.ts` + `DataHealthV3_057.test.ts` → **3/3 dosya · 32/32 test PASS** (`6.98s`).
