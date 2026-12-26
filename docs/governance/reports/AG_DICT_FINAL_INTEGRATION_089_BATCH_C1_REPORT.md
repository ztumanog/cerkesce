# AG-DICT-FINAL-INTEGRATION-089 — Batch C1 Raporu (`audit_log.jsonl`)

**Tarih:** 2026-12-27  
**Commit SHA:** `6a219d040b02cbf777e8f146b56728d0e3cdefa5`  
**Parent SHA:** `c9711cfa7a2bf315d42c2c23739b93d0d9b57243`  
**Dosya:** `public/data/linguistic/audit_log.jsonl` (`+1` satır)

## Provenance Kanıtı
- Eklenen satır (`2026-12-26T09:20:18.215Z`): `CURATION_LEXEME_UPDATE` — `L-AUTO-00569` (`едапщанэ`), `meaning` / `translations.tr`: `"kaçıncı?, sırası kaç?"` → `"kaçıncı"`.
- Git geçmişi doğrulaması:
  - `5210a3a7`: `"meaning": "kaçıncı?, sırası kaç?"`
  - `c7d682cf` (2026-12-26 12:21:10 +0300, log kaydından ~52 sn sonra): `"meaning": "kaçıncı"` (zaten commitli).
  - Mevcut canlı `lexemes.json` (DuckDB sorgusu): `meaning: "kaçıncı"`, `translations.tr: "kaçıncı"`.
- 6 çekirdek kanonik JSON dosyasında (`lexemes.json`, `roots.json`, `word_families.json`, `concepts.json`, `morphemes.json`, `morphemes_v2.json`) **0 byte değişiklik** (SHA-256 doğrulandı).
- Doğrulama: `npm run validate:data` → **57/57 PASS**.
