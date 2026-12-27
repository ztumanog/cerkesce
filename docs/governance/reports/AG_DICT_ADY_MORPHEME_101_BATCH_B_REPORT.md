# AG-DICT-ADY-MORPHEME-101 — Parti B Raporu

**Tarih:** 2026-12-27
**Başlangıç HEAD:** `8e9d9f4a1b6115de57568855dffbc27981497aeb`
**Yedek Dizini (commit dışı):** `storage/backups/ag_dict_ady_morpheme_101/pre_batchB/`
**M3 Canlı Entegrasyon:** **`NO-GO`**

## Güncellenen Mevcut Kayıtlar (`3`)
1. **`M-CH1E` (`чӀэ`):** `dialectScope: "kabardian" → "adyghe"`, `role: "unclassified" → "inflectional"`, `autonomy: "unknown" → "bound"`, `attachment: "unspecified" → "prefix"`, `GUNCHOKOVA_TERCHUKOVA_2010` (`s. 9, 23, 24`) eklendi; `legacy` ve `M-SH1E-PREV` korundu.
2. **`M-ZEDE` (`зэдэ-`):** `dialectScope: "kabardian" → "both"`, `GUNCHOKOVA_TERCHUKOVA_2010` (`s. 25, 40, 54, 55`) eklendi; mevcut `AMALTUS_MORF` ve `KCHYA_2VOL` (`s. 193`) korundu.
3. **`M-RE` (`-рэ`):** `dialectScope: "unspecified" → "both"`, `role: "unclassified" → "inflectional"`, `autonomy: "unknown" → "bound"`, `TAOV_1967` (`s. 26`) ve `GUNCHOKOVA_TERCHUKOVA_2010` (`s. 30`) eklendi; katlama sayı ve zarf işlevleri karıştırılmadı.

## Korunan / Bekletilen Kayıtlar
- `-мэ` (otomatik çoğul ergatif yapılmadı), `кӀу` (sayı bağlayıcı homografisi), `-эу` / `M-WE` (zarf hâli vs zarf-fiil ayrımı korundu), `M-SHU` (`PROPOSED`), `R-GE` (`HOLD`), `M-ME` (`CONFIRMED`) ve diğer `432` V2 kaydı değiştirilmedi.
- `MorphemeV2.amaltusImport099.test.ts` içinde yalnızca `M-ZEDE` için `dialectScope === 'both'` beklentisi güncellendi (diğer `24` Parti 1 kaydı `'kabardian'`).
