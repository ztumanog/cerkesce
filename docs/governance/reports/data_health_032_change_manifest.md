# AG-DICT-DATA-HEALTH-032 — Değişiklik Manifesti

**Tarih:** 2026-12-26
**Başlangıç HEAD:** `0f61f8cf5dd838aabd687757540799e4da817aad`

---

## 1. Commit Bazlı Değişiklikler

### Commit 1 — `4dacbfc87b5a03acf135eecff569329da2b4c88e`
`feat(governance): add data-health-v2 report generator and TypeScript contract (032)`

| Dosya | İşlem | Açıklama |
|---|---|---|
| `scripts/report-governance.mjs` | Güncellendi | Mevcut 6 rapor ve `computeHealth` korunarak `computeDataHealthV2(...)`, CSV okuyucu ve `data-health.json` yazımı eklendi |
| `src/infra/governance/govReports.ts` | Güncellendi | Mevcut tipler korunarak `DataHealthV2Report`, `isValidDataHealthV2Report`, `loadDataHealthV2Report`, `isDataHealthStale` eklendi |
| `public/admin-reports/data-health.json` | Oluşturuldu | `schemaVersion: "data-health-v2"` canlı üretim raporu |

### Commit 2 — `2d7b28ab059133fc867e66604e7a0089c7eee8c4`
`feat(admin): upgrade Veri Sagligi into evidence-based governance center (032)`

| Dosya | İşlem | Açıklama |
|---|---|---|
| `src/components/governance/VeriSagligiClient.tsx` | Oluşturuldu | 4 bölümlü (Yapısal Bütünlük, Alan Doluluğu, Lehçe Bazlı Veri Sağlığı, Kanıt ve Doğrulama) klavye erişilebilir, açık/koyu tema uyumlu istemci bileşeni |
| `app/admin/yonetim/veri-sagligi/page.tsx` | Güncellendi | Sunucu bileşeni; `data-health.json` öncelikli, eksik/geçersizse `health.json` geri dönüşlü |
| `src/tests/governance/DataHealth032.test.ts` | Oluşturuldu | 10 zorunlu regresyon testi (sabit üretim sayısı içermez) |

### Commit 3 — Kapanış Raporları
`docs(governance): add AG-DICT-DATA-HEALTH-032 closure reports and metrics contract`

| Dosya | İşlem |
|---|---|
| `docs/governance/reports/AG_DICT_DATA_HEALTH_032_REPORT.md` | Oluşturuldu |
| `docs/governance/reports/data_health_032_metrics_contract.md` | Oluşturuldu |
| `docs/governance/reports/data_health_032_test_results.md` | Oluşturuldu |
| `docs/governance/reports/data_health_032_change_manifest.md` | Oluşturuldu |
| `public/admin-reports/data-health.json` | Güncellendi *(Gate 1 sonrası güncel zaman damgası / `gitCommit: 2d7b28ab`)* |

---

## 2. Geriye Dönük Uyumluluk ve Dokunulmayan Dosyalar

- **6 kanonik JSON dosyası:** 0 değişiklik (SHA-256 doğrulamalı).
- **Mevcut 6 rapor (`health.json`, `roots-audit.json`, `concepts-audit.json`, `translations-audit.json`, `pos-audit.json`, `dialect-audit.json`):** Şema ve işlevleri korunmuş; paralel oturum durumu bozulmadan **stage edilmemiştir**.
- **Paralel oturum dosyaları:** `.gitignore`, `app/admin/curation/{CurationShell,layout}.tsx`, `app/admin/{AdminShell,layout}.tsx`, `public/data/linguistic/audit_log.jsonl`, `src/components/layout/UnifiedHeader.tsx`, `docs/MSD7_Review5_Karar_Eki.docx`, `docs/governance/reports/{GRAPH_001F_*,MORPHEME_*,TASK_MORPHEME_*}` dosyalarına dokunulmamıştır.
- **Navigasyon ve rotalar:** `/admin/yonetim/veri-sagligi` yolu ve `← Yönetim` bağlantısı korunmuştur.
