# AG-DICT-MASTER-061-072 — WP 061: ADG Kategorisi Kaldırma Doğrulaması

**Tarih:** 2026-12-26
**Mod:** Kapanış / Doğrulama Raporu (kod değişikliği zaten `e267f30c` commit'inde tamamlandı ve gönderildi)
**Uygulama Commit SHA:** `e267f30cc7ed9cf228d74e410cd7de5863b4c0f3` (`fix(governance): remove unintended ADG category`)
**Parent SHA:** `b7519124e78299e85f4e21e9ea0f0437a0d614ba`
**İlişkili Ayrıntılı Rapor:** [AG_DICT_DATA_HEALTH_ADG_REMOVAL_REPORT.md](file:///d:/projeler/Cerkesce/docs/governance/reports/AG_DICT_DATA_HEALTH_ADG_REMOVAL_REPORT.md)

## 1. Doğrulanan Kabul Kriterleri

- Veri Sağlığı ekranında (`/admin/yonetim/veri-sagligi`) **ADG** sekmesi, özet kartı, uyarı kutusu ve `isAliasOfAdy: false` özel gösterim mantığı tamamen kaldırılmıştır.
- Lehçe filtreleri: **`ALL / ADY / KBD / COMMON`**.
- Kanonik toplam: **`ALL = 9.292 (ADY) + 33.242 (KBD) + 6.195 (COMMON) = 48.729`** (`otherOrInvalidDialectCount = 0`).
- `public/admin-reports/data-health.json`, `scripts/report-governance.mjs` ve `src/components/governance/VeriSagligiClient.tsx` içinde `0` ADG geçişi; `src/infra/governance/govReports.ts` içinde yalnız negatif regresyon kalkanı (`if ('ADG' in byDialect) return false;`).
- Kanonik JSON değişikliği: **`0`**.
- Doğrulama (`e267f30c`): `report:governance` **PASS** · `validate:data` **57/57** · `tsc` **0 hata** · `test:cert` **103/103** · tam `vitest` **276/276 (1.590/1.590)** · `npm run build` **64/64**.
