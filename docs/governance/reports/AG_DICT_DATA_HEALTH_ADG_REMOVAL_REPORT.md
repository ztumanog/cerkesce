# AG-DICT-DATA-HEALTH-ADG-REMOVAL — Veri Sağlığı ADG Kaldırma Düzeltmesi

**Tarih:** 2026-12-26
**Üst Commit (Parent SHA):** `b7519124e78299e85f4e21e9ea0f0437a0d614ba`
**Commit Mesajı:** `fix(governance): remove unintended ADG category`
**Kanonik Veri Değişikliği:** **`0`** (`public/data/linguistic/*.json` dosyalarına dokunulmadı)
**M3 Canlı Entegrasyon:** **`NO-GO`** (korundu)

## 1. Karar ve Kapsam

Kullanıcı kararı doğrultusunda yanlışlıkla eklenen **ADG** kategorisi `/admin/yonetim/veri-sagligi` arayüzünden, rapor üreticisinden, TypeScript sözleşmesinden, canlı `data-health.json` çıktısından ve regresyon testlerinden tamamen kaldırılmıştır.

| Dosya | Yapılan Değişiklik |
|---|---|
| `scripts/report-governance.mjs` | `isDialectCompatForMorpheme` içindeki `adg`/`ADG` dalları, `v2AdgScope`, `adgMorphemeLinkedLexemes`, `buckets.ADG`, `dKey === 'ADG'`, `dialectModelMetadata` (`isAliasOfAdy: false`), `byDialect.ADG` ve `evidence.adgEvidence` tamamen kaldırıldı. |
| `src/infra/governance/govReports.ts` | `DialectFilterKey` → `'ALL' | 'ADY' | 'KBD' | 'COMMON'`; `AdgDialectModelMeta`, `AdgEvidenceHealth`, `v2AdgScope?`, `adgEvidence?`, `dialectModelMetadata?` kaldırıldı; `isValidDataHealthV2Report` artık `byDialect` içinde `'ADG'` anahtarını görürse reddeder. |
| `src/components/governance/VeriSagligiClient.tsx` | `ADG` sekmesi, `ADG` özet kartı, `sm:grid-cols-5 → sm:grid-cols-4` ızgara, `ADG` açıklama metni/uyarı kutusu ve Bölüm 4'teki 2 `ADG` satırı kaldırıldı. |
| `src/tests/governance/DataHealth032.test.ts` | Test `1)`, `2)` → `ALL / ADY / KBD / COMMON` olarak güncellendi; Test `11)` ADG'nin bağımsız kategori olarak raporlanmadığını ve şemada reddedildiğini doğrulayacak şekilde yeniden yazıldı. |
| `public/admin-reports/data-health.json` | `npm run report:governance` ile yeniden üretildi (`0` ADG/adg geçişi). |

*(Not: Eski 6 `public/admin-reports/*.json` dosyası paralel oturum mülkiyeti nedeniyle stage edilmemiştir.)*

## 2. Doğrulanan Lehçe Dağılımı ve Kabul Kriterleri

- **`byDialect` anahtarları:** `['ALL', 'ADY', 'KBD', 'COMMON']`
- **`ALL = ADY + KBD + COMMON`:** **`48.729 = 9.292 + 33.242 + 6.195`** (`otherOrInvalidDialectCount = 0`)
- **`ADG` / `adg` geçişi:**
  - `public/admin-reports/data-health.json`: **`0`**
  - `scripts/report-governance.mjs`: **`0`**
  - `src/components/governance/VeriSagligiClient.tsx`: **`0`**
  - `src/infra/governance/govReports.ts`: yalnızca negatif regresyon kalkanı (`if ('ADG' in byDialect) return false;`)
- **Kanonik JSON değişikliği:** **`0`**

## 3. Doğrulama Kapıları

| Kapı | Sonuç |
|---|---|
| `npm run report:governance` | **PASS** |
| `rtk npm run validate:data` | **57/57 PASS** (`48.729` lexeme, `4.673` root, `6.257 ADR-ROOTS-007`) |
| `npx tsc --noEmit` | **0 hata** |
| `rtk npm run test:cert` | **23/23 dosya · 103/103 PASS** (`10.05s`) |
| `rtk npx vitest run` | **276/276 dosya · 1.590/1.590 PASS** (`110.38s`) |
| `npm run build` | **PASS** (`Compiled successfully in 18.0s`, `64/64` statik sayfa) |
