# AG-DICT-MASTER-061-072 — WP 071: Graph Karantina Geri Dönüş Testi (İzole Geçici Kopya)

**Tarih:** 2026-12-26
**Mod:** ISOLATED ROLLBACK VERIFICATION (Üretim `lexemes.json` dosyasına **yazılmadı**)
**Arşiv:** `storage/_archive/graph_001f_option_a_2_karantina_050.json`

## 1. Test Sonucu

Kalıcı regresyon testi `src/tests/domain/concept/GraphQuarantineRollback071.test.ts` eklendi ve **PASS** (`2.967 ms`) verdi:

| Kontrol | Sonuç | Durum |
|---|---|---|
| Arşiv kenar sayısı (`morfolojik / anatomik`) | `657` (`601 / 56`) | PASS |
| `missingRootOrWfSkipped` | `0` | PASS |
| Canlı `relatedConcepts` kenar sayısı | `1.532` | PASS |
| 657 kenarın canlı `lexemes`, `concepts`, `roots`, `word_families` referans geçerliliği | `657 / 657` | PASS |
| Self-link / mükerrer anahtar | `0 / 0` | PASS |
| İzole `os.tmpdir()` kopyasında geri yükleme | `1.532 → 2.189` (`+657`) | PASS |
| İzole kopyada yeniden karantina gidiş-dönüşü | `2.189 → 1.532` | PASS |
| Üretim `lexemes.json` SHA-256 önce == sonra | **Bayt-düzeyinde özdeş** | PASS |
