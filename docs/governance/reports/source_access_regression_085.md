# source_access_regression_085 — WP A Regresyon Kontrol Özeti

**Tarih:** 2026-12-26  
**Test Dosyası:** `src/tests/dictionary/sourceAccessAndHygiene085.test.ts`  
**Commit:** `a86558b53a8c633f085c35bf2f22cef39c516f52` (parent: `a469653d78ad153166233e51f290ce86008266f5`)  
**Sonuç:** **10 / 10 PASS**

| # | Senaryo | Sonuç |
|---|---|---|
| 1 | `0.Ady-Ady_AIG.json` (`Batı (ADY)`, `ady→ady`, `2006`, `15.139`) özgün madde olarak açılır | **PASS** |
| 2 | `1.Ady-Ady_AP.json` (`Doğu (KBD)`, `kbd→ru`, `2008`, `27.268`) dosya adına rağmen KBD–RU açılır | **PASS** |
| 3 | 6 kritik sözlükte (`AIG`, `Apaşev`, `Qarden`, `Sherdjes`, `LSD`, `Huvaj`) ADY/KBD lehçe ve dil çifti doğru | **PASS** |
| 4 | Kaynak madde başı ve tanımı doğrudan ham dosyadan gelir (`Sukunov` + `LSD` şemaları dahil) | **PASS** |
| 5 | Kaynak anlamı hedef dile sadıktır; Türkçe sızıntı yok | **PASS** |
| 6 | Path traversal (`../linguistic/lexemes.json` → `404`), eksik parametre (`400`), `ALMATUS_KESHOKOV` (`EXTERNAL_CATALOG_ONLY`), eksik kelime (`ENTRY_NOT_FOUND`) güvenli | **PASS** |
| 7 | İstemci bileşenleri ham `/data/*.json` kaynak sözlüklerini tarayıcıya indirmez | **PASS** |
| 8 | Kaynak sözlük sayısı ile tanıklık sayısı ayrı gösterilir | **PASS** |
| 9 | Geçersiz `0000` yıllar döndürülmez / gösterilmez | **PASS** |
| 10 | Mevcut `/api/search?q=псынэ` araması bozulmadan çalışır | **PASS** |

## Canlı Tarayıcı Regresyon Doğrulaması (`http://127.0.0.1:3099`)

- `Source Viewer 085 Verifier` (`flash`): `/sozluk` → `псынэ` çekmecesinde Apaşev (2008) ve AIG (2006), `/lexeme/L-PSYNE` üzerinde Huvaj (2007) inline açıldı.
- `/api/sozluk/source?...` GET istekleri HTTP `200`; ham `/data/0.*` veya `/data/1.*` indirmesi **0**.
- Konsol hatası **0**, HTTP ≥ 400 **0**.
- Host-doğrulamalı son ekran görüntüsü: `browser_evidence/961240c0-f0b5-4299-921f-e28a351332a1/final_step_40.png`.
