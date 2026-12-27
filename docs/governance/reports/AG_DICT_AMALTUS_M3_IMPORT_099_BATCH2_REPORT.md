# AG-DICT-AMALTUS-M3-IMPORT-099 — Parti 2 Raporu (+12 Serbest İşlevsel Sözcük)

**Tarih:** 2026-12-27
**Başlangıç HEAD (Parti 1):** `648e871638a2d4784d71ef9352535e694142d26a`
**Yedek:** `storage/backups/ag_dict_amaltus_m3_import_099/post_batch1/` (commit dışı)
**M3 Canlı Entegrasyon:** **NO-GO** (korundu)

## Özet
- `morphemes_v2.json`: **`412 → 424`** (`CONFIRMED: 410 → 422`, `PROPOSED: 1` [`R-SHU`], `HOLD: 1` [`R-GE`])
- `morpheme_sources.json`: `12` kaynak (çift yönlü `pageEvidence` %100 doğrulandı)
- Eklenen 12 KBD serbest işlevsel sözcük: `M-NEKH` (`нэхъ`), `M-SYME` (`сымэ`), `M-KUDEY` (`къудей`), `M-MYGHUE` (`мыгъуэ`), `M-GUSHCHE` (`гущэ`), `M-A1E` (`аӀэ`), `M-APSHCHIY` (`апщий`), `M-GUER` (`гуэр`), `M-1EDZHE` (`Ӏэджэ`), `M-1AGH` (`Ӏагъ`), `M-1AGHU` (`Ӏагъу`), `M-1EU` (`Ӏэу`).
- `morphemes.json` V1 (`373`) ve diğer 5 kanonik JSON değiştirilmedi.
- Doğrulama: hedefli M3 testleri (**10/10 dosya**), `npx tsc --noEmit`, `npm run validate:data` (**57/57 PASS**).
