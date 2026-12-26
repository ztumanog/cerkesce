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

### Commit 4 (Ek Talimat — ADG Desteği) — `800e52628f91fb0bc7f3d0075886b7db3202fdb8`
`feat(governance): add independent ADG dialect filter support to Data Health (032)`

| Dosya | İşlem | Açıklama |
|---|---|---|
| `scripts/report-governance.mjs` | Güncellendi | `computeDataHealthV2` içine bağımsız `ADG` dilimi, `dialectModelMetadata.adg`, `v2AdgScope`, `adgEvidence` ve `isDialectCompatForMorpheme` ADG izolasyonu eklendi |
| `src/infra/governance/govReports.ts` | Güncellendi | `DialectFilterKey` → `'ALL' \| 'ADY' \| 'ADG' \| 'KBD' \| 'COMMON'`; `AdgDialectModelMeta`, `AdgEvidenceHealth` ve `isValidDataHealthV2Report` ADG kontrolü eklendi |
| `src/components/governance/VeriSagligiClient.tsx` | Güncellendi | 5'li sekme sırası (`ALL`, `ADY`, `ADG`, `KBD`, `COMMON`), 0-kayıt ADG bilgi bandı ve Section 4 ADG ayrımı eklendi |
| `src/tests/governance/DataHealth032.test.ts` | Güncellendi | Senaryo 1–2 ADG dahil edildi ve Senaryo 11 (ADG izolasyon + çift sayım yok) eklendi |
| `public/admin-reports/data-health.json` | Güncellendi | `byDialect.ADG` (`0` kayıt) ve `dialectModelMetadata.adg` ile yeniden üretildi |

### Commit 5 (Final Cilalama — `uniqueOpenDecisionKeys` & M3 V1/V2 Testi)
`feat(governance): expose dynamic uniqueOpenDecisionKeys and M3 V1/V2 test in Data Health (032)`

| Dosya | İşlem | Açıklama |
|---|---|---|
| `scripts/report-governance.mjs` | Güncellendi | `loadAdyEvidence031Summary` içine dinamik `uniqueOpenDecisionKeys` (`25`) eklendi |
| `src/infra/governance/govReports.ts` | Güncellendi | `AdyEvidence031Health.uniqueOpenDecisionKeys?: number \| null` eklendi |
| `src/components/governance/VeriSagligiClient.tsx` | Güncellendi | Bölüm 4 içinde `Açık ADY morfem karar anahtarı (tekil)` satırı eklendi |
| `src/tests/governance/DataHealth032.test.ts` | Güncellendi | Senaryo 12 (`M3 V1/V2` ayrımı ve dinamik `uniqueOpenDecisionKeys`) eklendi |
| `public/admin-reports/data-health.json` | Güncellendi | `uniqueOpenDecisionKeys: 25` ile yeniden üretildi |
| 4 × `docs/governance/reports/*032*.md` | Güncellendi | `@/types/dictionary`, `uniqueOpenDecisionKeys`, Senaryo 12 ve `1.570/1.570` test sonuçları eklendi |

---

## 2. Geriye Dönük Uyumluluk ve Dokunulmayan Dosyalar

- **6 kanonik JSON dosyası:** 0 değişiklik (SHA-256 doğrulamalı).
- **Mevcut 6 rapor (`health.json`, `roots-audit.json`, `concepts-audit.json`, `translations-audit.json`, `pos-audit.json`, `dialect-audit.json`):** Şema ve işlevleri korunmuş; paralel oturum durumu bozulmadan **stage edilmemiştir**.
- **Paralel oturum dosyaları:** `.gitignore`, `app/admin/curation/{CurationShell,layout}.tsx`, `app/admin/{AdminShell,layout}.tsx`, `public/data/linguistic/audit_log.jsonl`, `src/components/layout/UnifiedHeader.tsx`, `docs/MSD7_Review5_Karar_Eki.docx`, `docs/governance/reports/{GRAPH_001F_*,MORPHEME_*,TASK_MORPHEME_*}` dosyalarına dokunulmamıştır.
- **Navigasyon ve rotalar:** `/admin/yonetim/veri-sagligi` yolu ve `← Yönetim` bağlantısı korunmuştur.
