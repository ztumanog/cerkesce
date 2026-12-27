# AG-DICT-AMALTUS-M3-IMPORT-099 — Parti 1 Raporu (+25 Bağlı Ek ve Bileşik Önek)

**Tarih:** 2026-12-27
**Başlangıç HEAD:** `8c8cb990510eb475cbd6ffaaa1568f5c9dd3cd72`
**Yedek:** `storage/backups/ag_dict_amaltus_m3_import_099/` (commit dışı)
**M3 Canlı Entegrasyon:** **NO-GO** (korundu)

## Özet
- `morphemes_v2.json`: **`387 → 412`** (`CONFIRMED: 385 → 410`, `PROPOSED: 1` [`R-SHU`], `HOLD: 1` [`R-GE`])
- `morpheme_sources.json`: `11 → 12` (`AMALTUS_MORF` eklendi, çift yönlü `pageEvidence` %100 doğrulandı)
- Eklenen 25 KBD bağlı morfem: `M-1EPY`, `M-1ESHCH1E`, `M-ZHHEKHE`, `M-ZE1Y`, `M-ZEDE` (allomorph `зэды-`), `M-ZELHY`, `M-ZEPKYRY`, `M-ZEPE`, `M-ZEF1E`, `M-ZEKHUE`, `M-ZESHCH1E`, `M-LHYKUE`, `M-LHESHCH1Y`, `M-PESHCH1E`, `M-KHYF1E`, `M-SHCHHEDE`, `M-SHCHHEPYRY`, `M-SHCHHESHCHY`, `M-O-PRES` (allomorph `уэ-`), `M-GHUAF1E`, `M-NED`, `M-PKE`, `M-PKHY-SFX`, `M-RINE`, `M-SHCHXU-SFX`.
- `morphemes.json` V1 (`373`) ve diğer 5 kanonik JSON değiştirilmedi.
- Doğrulama: hedefli M3 testleri, `npx tsc --noEmit`, `npm run validate:data` (**57/57 PASS**).
