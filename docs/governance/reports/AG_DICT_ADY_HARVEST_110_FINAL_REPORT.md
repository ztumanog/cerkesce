# AG-DICT-ADY-HARVEST-110 — Nihai Rapor (Birinci ve İkinci Aşama)

**Tarih:** 2026-12-27
**Görev:** `AG-DICT-ADY-HARVEST-ENRICHMENT-110`
**Kaynak:** `output/adigabze_harvest_20261226/deliverables/lexemes_import_candidates.json` (`AG_DICT_HARVEST_READY_106_DECISIONS.csv`)
**M3 Canlı Entegrasyon:** `NO-GO` (değiştirilmedi)

## 1. Nihai Sonuç

| Aşama | Kapsam | İncelenen | Eklenen lexeme | Yeni concept | HOLD |
|---|---|---:|---:|---:|---:|
| Birinci aşama | `IMPORT_READY` adayları | 134 | 127 | 16 | 7 |
| İkinci aşama | `SENSE_REVIEW` adayları | 539 | 49 | 12 | 490 |
| **Toplam** | 106 karar dosyasının 110 kapsamı | **673** | **176** | **28** | **497** |

- **Toplam ADY artışı:** `176` lexeme (`9.292 → 9.468`).
- **Envanter:** lexemes `48.729 → 48.905`, ADY `9.292 → 9.468`, concepts `17.855 → 17.883`.
- **Bağımsız ADY (kök/WF bilinçli boş, ADR-ROOTS-007):** `6.433`.
- **Karar kaydı:** `AG_DICT_ADY_HARVEST_110_FINAL_DECISIONS.csv` — `673` satır (`134` birinci aşama + `539` ikinci aşama; `176` `APPROVED_IMPORT`, `497` `HOLD`).
- **Değişen kanonik dosyalar (veri commit'leri):** yalnızca `lexemes.json` ve `concepts.json`. `families.json`, `roots.json`, `word_families.json`, `concept-tr.json` ve morfem verisi değiştirilmedi; KBD kayıtları ADY'ye dönüştürülmedi; 111-AR düzeltmesi (`L-KHY`, `ar="بحر"`) ve birinci aşamanın 127 ADY kaydı korundu.

## 2. Birinci Aşama Özeti (`IMPORT_READY`, 134 aday)

- **127 `APPROVED_IMPORT`**, **7 `HOLD`**, **16 yeni concept** (`SUSPECT`, `ARROGANTLY`, `TO_LOVE`, `GO_ROUND_ABOUT`, `ON_UPON_PREFIX`, `HINDRANCE`, `CLEAR_WEATHER_ADJ`, `WRETCHED`, `NAIVE`, `LOVING`, `BECAUSE_OF_THAT`, `MAKE_TROUBLE`, `FLESHY`, `BLUE_EYED`, `SUFFER`, `ANIMAL_FAT`).
- **AR durumu:** 16 yeni concept'in hiçbirinde yerel AR sözlük başlığı doğrulanmadı; 127 lexeme'nin 7'sinde AR alanı vardır (`00120, 00166, 00200, 00225, 00243, 00279, 00289`) ve tamamı `2.Ady-Ara.json` (Lash 2013) ile doğrulanmıştır.
- **Parti raporları:** [`BATCH_1`](AG_DICT_ADY_HARVEST_110_BATCH_1_REPORT.md) · [`BATCH_2`](AG_DICT_ADY_HARVEST_110_BATCH_2_REPORT.md) · [`BATCH_3`](AG_DICT_ADY_HARVEST_110_BATCH_3_REPORT.md) · [`BATCH_4`](AG_DICT_ADY_HARVEST_110_BATCH_4_REPORT.md) · [`BATCH_5`](AG_DICT_ADY_HARVEST_110_BATCH_5_REPORT.md) · [`BATCH_6`](AG_DICT_ADY_HARVEST_110_BATCH_6_REPORT.md) — ayrıntı: [`AG_DICT_ADY_HARVEST_110_REPORT.md`](AG_DICT_ADY_HARVEST_110_REPORT.md).

| Parti | Uygulanan | HOLD | Yeni concept | Commit |
|---|---:|---:|---:|---|
| BATCH_1 | 25 | 0 | 3 | `2dbc3b34` |
| BATCH_2 | 22 | 3 | 2 | `b1c4a895` |
| BATCH_3 | 23 | 2 | 1 | `317e2a92` |
| BATCH_4 | 25 | 0 | 3 | `29b5188e` |
| BATCH_5 | 24 | 1 | 4 | `dd3f1c4c` |
| BATCH_6 | 8 | 1 | 3 | `4f7e55ff` |

## 3. İkinci Aşama Özeti (`SENSE_REVIEW`, 539 aday)

539 adayın tamamı incelendi: **49 `APPROVED_IMPORT`** (14'ü yeni, 35'i mevcut concept'e bağlandı; 12 yeni concept) ve **490 `HOLD`**. Öncelik sırası uygulandı: (1) biçimce temiz 139 `gloss_agreement_unconfirmed`, (2) diğer temiz adaylar, (3) OCR/kirli kaynaklı adaylar. Sayıyı artırmak için kanıtsız kayıt eklenmedi.

| Parti | Uygulanan | Yeni concept | Commit | Parti raporu |
|---|---:|---:|---|---|
| `phase2_batch1` | 25 | 6 | `6f38904d` | [`PHASE2_BATCH_1_REPORT.md`](AG_DICT_ADY_HARVEST_110_PHASE2_BATCH_1_REPORT.md) |
| `phase2_batch2` | 24 | 6 | `fdd9a7bd` | [`PHASE2_BATCH_2_REPORT.md`](AG_DICT_ADY_HARVEST_110_PHASE2_BATCH_2_REPORT.md) |

> Not: `6f38904d` commit mesajında yeni concept adları sayılırken `INDECENT` yanlışlıkla batch 1'e yazılmıştır; gerçek batch 1 concept'leri `CLOSED, HIDEOUT, IMPECCABLY, SHIPWRIGHT, SIMPLE_MINDED, WINEMAKER` (6 adet), `INDECENT` ise `fdd9a7bd` batch 2 concept'lerindendir. Geçmiş yeniden yazılmadı; doğru dağılım bu rapor ve karar CSV'sidir.

### 3.1 İkinci Aşamada Açılan 12 Yeni Concept

| Concept | TR | EN | RU | AR | AR kaynak durumu |
|---|---|---|---|---|---|
| `WINEMAKER` | şarapçi | vintner; winemaker | винодел; винный | صانع الخمر (النبيذ) | Doğrulandı: `2.Ady-Ara.json` (Lash 2013) |
| `HIDEOUT` | ilticagah; siper; sütre | hideout | укрытие |  | Kaynak-doğrulanmadı (yerel AR sözlük başlığı yok) |
| `INDECENT` | laubalilik; mahzurlu; müstehcen | indecent; obscene | неприличный; непристойный; предосудительный; скандальный |  | Kaynak-doğrulanmadı (yerel AR sözlük başlığı yok) |
| `INCONSTANT` | dönek; gayrimuayyen; güvensiz; kararsiz; muvazenesiz; sebatsiz | inconstant | изменчивый; непоследовательный; непостоянный; неровный; нетвёрдый; неуравновешенный |  | Kaynak-doğrulanmadı (yerel AR sözlük başlığı yok) |
| `TO_PLAN` | plânlamak | to plan | планировать |  | Kaynak-doğrulanmadı (yerel AR sözlük başlığı yok) |
| `FURTHER` | öte | further | далее; подальше |  | Kaynak-doğrulanmadı (yerel AR sözlük başlığı yok) |
| `TALENTLESS` | istidatsiz | talentless | бездарный |  | Kaynak-doğrulanmadı (yerel AR sözlük başlığı yok) |
| `SIMPLE_MINDED` | alik; seme; şapşal | simple-minded; simpleminded | простоватый |  | Kaynak-doğrulanmadı (yerel AR sözlük başlığı yok) |
| `WELL_WISHER` | hayirhah; muhip | well-wisher | доброжелатель; благосклонный; доброжелательный; добросердечный |  | Kaynak-doğrulanmadı (yerel AR sözlük başlığı yok) |
| `IMPECCABLY` | ayipsiz | ideally | impeccably | безукоризненно; идеально; безупречно |  | Kaynak-doğrulanmadı (yerel AR sözlük başlığı yok) |
| `SHIPWRIGHT` | armador; tekneci | shipwright; shipbuilder | кораблестроитель; судостроительный |  | Kaynak-doğrulanmadı (yerel AR sözlük başlığı yok) |
| `CLOSED` | örtük | closed | закрытый |  | Kaynak-doğrulanmadı (yerel AR sözlük başlığı yok) |

### 3.2 İkinci Aşama Kaynak Doğrulama

- **TR/EN/RU attestasyonu:** Onaylanan 49 adayın her biri için kanonik ADY formu ve TR/EN/RU gloss'ları 20 yerel sözlük indeksinde (2/3/4/5/6/7/8/9/10/23/24/25/27/28/29/30/31/33/0/1) arandı; gloss'lar formun karşılığı olarak attestat edildi. Biçim hijyeni bozuk (`tr_tilde`, `ru_adyghe_text`, OCR) adaylar bu nedenle HOLD'da kaldı.
- **Concept doğrulaması:** 35 aday mevcut aktif concept'e bağlandı; 14 aday 12 yeni concept'e bağlandı. Yeni concept etiketleri aday `translations` alanlarından birebir alındı (kaynak sözlük yazımı korundu).
- **AR alanı:** Yalnız `2.Ady-Ara.json` (Lash 2013) attestasyonu olan kayıtlarda yazıldı: `L-HARVEST-ADY-00109` (WINEMAKER) ve `L-HARVEST-ADY-00244` (SHEPHERD_GREETING). Diğer adaylarda AR üretilmedi; 12 yeni concept'ten yalnız `WINEMAKER` AR etiketi taşır, 11'i AR kaynak-doğrulanmamıştır.
- **Kanonik mükerrerlik:** Onaylanan 49 form için kanonik ADY mükerrerliği bulunmadı; ID ve form çakışması yoktur.

### 3.3 İkinci Aşama HOLD Dağılımı (490)

| Gerekçe sınıfı | Adet |
|---|---:|
| `format_hygiene_unresolved` | 354 |
| `source_attestation_incomplete` | 48 |
| `concept_sense_unconfirmed` | 44 |
| `pos_mismatch` | 27 |
| `mixed_sources_include_kbd` | 17 |
| **Toplam** | **490** |

Birinci aşamadaki 7 HOLD kararı değiştirilmedi (bkz. `AG_DICT_ADY_HARVEST_110_REPORT.md` §3).

## 4. Commit'ler ve Push Durumu

| Tür | Commit | Açıklama |
|---|---|---|
| Veri (1. aşama) | `2dbc3b34`, `b1c4a895`, `317e2a92`, `29b5188e`, `dd3f1c4c`, `4f7e55ff` | 127 lexeme / 16 concept / 6 parti |
| Governance (1. aşama kapanışı) | `cba0c823` | DECISIONS CSV, raporlar, regresyon testleri, baseline güncellemeleri |
| Veri (2. aşama) | `6f38904d` | phase2 batch 1: 25 lexeme, 6 concept |
| Veri (2. aşama) | `fdd9a7bd` | phase2 batch 2: 24 lexeme, 6 concept |
| Governance (2. aşama kapanışı) | bu raporun commit'i | FINAL_DECISIONS CSV, final/batch raporları, regresyon testleri, test baseline'ları, admin raporları |

- Push: tüm commit'ler normal fast-forward ile `origin/main`'e gönderildi (force push / rebase yok).
- Eşzamanlı oturum kuralı: başka oturumların çalışma ağacındaki kanonik değişiklikleri yedeklenip izole doğrulama yapıldı, hiçbiri stage/commit edilmedi; `src/components/Footer.tsx` ve kapsam dışı untracked dosyalar commit'e alınmadı.

## 5. Test ve Doğrulama Sonuçları (2026-12-27, izole `HEAD` durumu)

| Kapı | Sonuç |
|---|---|
| `npm run validate:data` | **TÜM KONTROLLER GEÇTİ** (`0` hata; Bağımsız ADY `6.433`) |
| `npx tsc --noEmit` | **0 hata** |
| `npm run test:cert -- --maxWorkers=2` | **23/23 dosya · 103/103 test PASS** |
| `npx vitest run --maxWorkers=2` | **308/308 dosya · 1762/1762 test PASS** |
| `npm run build` | **PASS** |
| `git diff --check` | **0 bulgu** |

- **Test baseline güncellemeleri:** lexemes `48.905`, ADY `9.468`, concepts `17.883`; `DataQuality090` `arEmpty = 1930`; `HarvestEnrichment110.test.ts` birinci aşama (127/16/7) + ikinci aşama (49/12/490) + nihai 673 satırlık karar CSV'si + AR attestasyonu + 111-AR koruması regresyonlarını kapsayacak şekilde genişletildi.
- **Admin raporları:** `public/admin-reports/*.json` `npm run report:governance` ile yeniden üretildi (`dialect-audit`: `KBD 33.242 / COMMON 6.195 / ADY 9.468`; `translations-audit.arEmpty = 1.930`).
