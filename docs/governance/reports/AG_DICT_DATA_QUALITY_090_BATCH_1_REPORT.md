# AG-DICT-DATA-QUALITY-090 — Batch 1 Raporu (`conceptFieldMismatch: 215 → 0`)

**Tarih:** 2026-12-27
**Commit SHA:** `4e505aeb74144caf3f1032b2b52f24f7a7bee92d`
**Parent SHA:** `5c3ce5a3f48009d48ca9af169c933226355bd25b`
**Sınıf:** `LEGACY_FIELD` (215/215; gerçek anlamsal `conceptId` hatası: `0`)

## Özet
- `public/data/linguistic/lexemes.json` içindeki `concept != conceptId` olan 215 kaydın tamamında eski `concept` alanı kanonik `conceptId` değerine eşitlendi (`conceptId`, `senses`, `rootId`, `wordFamilyId` ve çeviriler değiştirilmedi).
- Tek satır minified biçim korundu; 215 kaydın tam dökümü: `storage/ag_dict_data_quality_090/batch1_concept_legacy_215.json`.
- `lexemes.json` SHA-256:
  - Önce: `CECDA1328AC4FA3E1015EDB5933CE18161313BB59F5ED19C444BEC56E5FFADF8`
  - Sonra: `4A0791182D37ACB96F60466A43F4BBEB4C1E15B1278074E2134D7DA86AE857B2`

## Doğrulama
- `npm run report:governance` → `conceptFieldMismatch: 0`
- `npm run validate:data` → **57/57 PASS**
- Hedefli Vitest (`DataQuality090`, `GovernanceIntegrity017`, `DataHealth032`, `DataHealthV3_057`) → **4/4 dosya · 33/33 test PASS**
- `npx tsc --noEmit` → **0 hata**
