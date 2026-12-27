# Paket 119 — Çeviri Uyuşmazlıkları Kısa Raporu (`AG-DICT-TRANSLATION-CONCEPT-119-120`)

- **İncelenen kapsam:** `5.072` bekleyen P2-A çakışması (`AG_DICT_DATA_QUALITY_P2_117_DECISIONS.csv`).
- **Uygulanan düzeltme (`VERIFIED_FIX`):** **`40` kanonik alan** (`27` `translations.en` + `13` `translations.ru`).
  - `27` EN kaydı: `nepereh`, `pereh`, `perrin`, `prostorechie` gibi Rusça dilbilgisi kısaltma sızıntıları temizlenip yerel sözlüklerle doğrulanan temiz eski `en` karşılıkları kanonik `translations.en` alanına alındı (`L-ZEPYMYGEUN` 0 kaynak eşleşmesi nedeniyle `SOURCE_UNVERIFIED` bırakıldı).
  - `13` RU kaydı: `*: см.` çapraz referans güdükleri yerine en az 2 yerel Rusça sözlükle doğrulanan eski `ru` karşılıkları kanonik `translations.ru` alanına alındı.
- **Eski üst düzey alanlara dokunulmadı; toplu senkronizasyon veya silme yapılmadı.**
- **Karar dağılımı (`5.072`):** `VERIFIED_FIX: 40` · `CANONICAL_CORRECT: 290` · `LEGACY_STALE: 16` · `SENSE_CONFLICT: 29` · `SOURCE_UNVERIFIED: 1.085` · `HOLD: 3.612`.
- **Kanıt düzeyi dağılımı:** `DIRECT_SOURCE: 47` · `CROSS_SOURCE: 16` · `SENSE_MATCH: 267` · `LEXICAL_ONLY: 1.279` · `CONFLICT: 45` · `NOT_FOUND: 3.418`.
- **Güvenli yazma:** `scripts/canonical-safety.ts apply-batch` (118 kilit + SHA-256 + atomik `renameSync`), `lexemes.json` SHA-256: `FD433356456E897FFEBC0A9DECB3FC68B154F85B91D9A42A5A3B0B5782857D68` → `5A9673C02484C32A8BEAEEF47F938B0C703BFD6E44F2DC8961A46292AEAF3D07`.
- **Doğrulama:** `npm run validate:data` PASS (`57/57`) · `DataQualityP2117`, `TranslationContract108`, `DataIntegrity111` (`3/3` dosya · `21/21 PASS`).
- **Commit / Push:** `173baec72bbeeb81a9083811a3c01b8d92fce456` (`origin/main` normal fast-forward).
