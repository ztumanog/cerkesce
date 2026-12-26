# AG-DICT-DATA-QUALITY-090 — Batch 3 Raporu (`ruEmpty: 630 → 615`)

**Tarih:** 2026-12-27
**Commit SHA:** `8dea5fbdadc5e34547e78554e8abda0008278fcd`
**Parent SHA:** `db69d8c2775a62401c2b50340f529c61ccd8d299`
**Sınıf:** `MISSING_TRANSLATION` (+15 kaynak ve anlam doğrulamalı ADY→RU)

## Özet
- Yerel doğrulanmış Batı (ADY) sözlüklerinden (`7.Ady-Rus_Tharkaho.json`, `30.Ady-Rus_ThreeVolumes.json`, `33.Ady-Rus-1960.json`) tek tek anlam uyumu doğrulanmış **15** saf Kiril Rusça karşılık eklendi; mevcut dolu çeviriler değiştirilmedi.
- Eklenen ID'ler: `ADY-110-0055`, `ADY-110-0092`, `ADY-110-0191`, `ADY-110-0211`, `ADY-110-0221`, `ADY-110-0294`, `ADY-110-0457`, `ADY-110-0503`, `ADY-110-0532`, `ADY-110-0711`, `ADY-110-0725`, `ADY-110-0731`, `ADY-110-0772`, `ADY-110-0810`, `ADY-110-0839`.
- Kaynak dökümü: `storage/ag_dict_data_quality_090/batch3_ady_ru_15.json`.
- `lexemes.json` SHA-256:
  - Önce: `4A0791182D37ACB96F60466A43F4BBEB4C1E15B1278074E2134D7DA86AE857B2`
  - Sonra: `9F1A2CBF7476F32DCF7A06F9EAFD807F23463CA12B938E4E848190AD08C03EEB`

## Doğrulama
- `npm run report:governance` → `ruEmpty: 615`, `ruLatinWords: 0`, tüm sızıntı sayaçları `0`
- `npm run validate:data` → **57/57 PASS**
- Hedefli Vitest (`DataQuality090`, `GovernanceIntegrity017`, `DataHealth032`, `DataHealthV3_057`) → **4/4 dosya · 35/35 test PASS**
- `npx tsc --noEmit` → **0 hata**
