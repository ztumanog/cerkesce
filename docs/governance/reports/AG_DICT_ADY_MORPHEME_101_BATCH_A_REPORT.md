# AG-DICT-ADY-MORPHEME-101 — Parti A Raporu

**Tarih:** 2026-12-27
**Başlangıç HEAD:** `8581fd733bd90f0e75861c9c1cd2d14a6b9d1ad1`
**Yedek Dizini (commit dışı):** `storage/backups/ag_dict_ady_morpheme_101/pre_batchA/`
**M3 Canlı Entegrasyon:** **`NO-GO`**

## Uygulanan Değişiklikler
- **`morpheme_sources.json` (`13 → 14`):** `TAOV_1967` kaynağı (`verified_entry`) eklendi; `GUNCHOKOVA_TERCHUKOVA_2010` altına `9` yeni `pageEvidence` satırı eklendi.
  - Pre SHA-256: `FEBB912FE5771048975AAA57722DA6E894A24A8FDB813FC5688DF43AE8723E95`
  - Post SHA-256: `B40D410729C652ABCF22271367BEA9A1D62972C3A1C0EF59E77B0F6223F87B28`
- **`morphemes_v2.json` (`424 → 435`, `CONFIRMED: 422 → 433`):** `10` ADY + `1` KBD (`-бы`) yeni doğrulanmış morfem eklendi; önceki `424` kayıt bayt düzeyinde korundu.
  - Pre SHA-256: `ACFB02517E000E56D20371EAEEE4EFDB38CFEBDE285036CF61E711BFD20631C3`
  - Post SHA-256: `03592386025A54798BCF14F727B46E99D95A8F662654EE56DB9DCF88D8C0E5E6`
- **Eklenen ID'ler (`11`):** `M-Y-ERG-ADY`, `M-SHCH-ERG-ADY`, `M-BY-ERG-KBD`, `M-Y-POSS3-ADY`, `M-GHOT-OPT-ADY`, `M-EP-NEG-ADY` *(allomorf: `-п`)*, `M-GHUAY-ADY`, `M-GHOSH1U-ADY`, `M-SHWU-POT-ADY`, `M-1O-DEG-ADY`, `M-YK1I-CONJ-ADY`.
- **Sayaç Eşitlemesi (kapsam gevşetilmeden `424 → 435`, `422 → 433`):** `M3ConsumerSafety050.test.ts`, `MorphemeV2.amaltusImport099.test.ts`, `MorphemeV2.decision092.test.ts`, `MorphemeV2.decision093.test.ts`.
