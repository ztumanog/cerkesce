# TASK-ZL-04 Faz 5 — Final Sonuç Matrisi & `LABEL_BROKEN` Çıkış Raporu

**Tarih:** 2026-12-11  
**Durum:** **TASK-ZL-04 CLOSED** (Tüm çıkış kriterleri sağlandı; hiçbir veri dosyası değiştirilmedi, relink dondurulmuş durumdadır)  
**Makine-Okunur Çıktılar:**
- Birleşik kavram matrisi (`2.087` benzersiz kavram): [_inceleme/zl04_final_matrix.json](file:///d:/projeler/Cerkesce/_inceleme/zl04_final_matrix.json)
- `TASK-ZL-05` doğrudan girdisi (`142` `LABEL_BROKEN`): [_inceleme/zl04_final_label_broken.json](file:///d:/projeler/Cerkesce/_inceleme/zl04_final_label_broken.json)

---

## 1. Faz 5 Birleşik Sonuç Matrisi (`2.087` Benzersiz Kavram — Tekil Durum)

Her kavram en yüksek öncelikli tekil durumuna atanmıştır (`LABEL_BROKEN > MERGE_REQUIRED > DIALECT_VARIANT > INVESTIGATE > LABEL_CORRECT`):

| Final Durum | Kavram Sayısı | Oran | Kaynak & Eylem |
|---|---:|---:|---|
| **`LABEL_BROKEN`** | **`142`** | `%6,8` | **`39` aktif (`concepts.json`) + `103` 0-lexeme (`concept-tr.json`)** → **`TASK-ZL-05 Label Fix Batch` doğrudan girdisi** |
| **`MERGE_REQUIRED`** | **`2`** | `%0,1` | `AGIT → FUNERAL`, `BROOM → BROOM_SORGHUM` *(+ Faz 3'teki `15` leksik-doğrulanmış birleşme çifti; `TASK-ZL-05` sonrası relink açıldığında)* |
| **`DIALECT_VARIANT`** | **`34`** | `%1,6` | Faz 3 D2 (`12` ADY↔KBD grubu: `CAM/WINDOWPANE`, `IRKCI/RACIST`, `NABIZ/PULSE`, `PRODUCTION/URETIM` vb.) |
| **`INVESTIGATE`** | **`813`** | `%39,0` | Faz 2 `INVESTIGATE` (`20`) + Faz 3 D3 (`365` şüpheli grup) → kaynak çelişkisi / çok anlamlılık incelemesi |
| **`LABEL_CORRECT`** | **`1.096`** | `%52,5` | Faz 1 `SONG` + Faz 2 `22 SAFE` + Faz 3 D1 (`492` meşru eşanlamlı grup) |
| **TOPLAM** | **`2.087`** | **`%100,0`** | **Tüm kavramlar tekil durum aldı** |

---

## 2. Karar Eşikleri Uygulaması

| Eşik Sınıfı | Kriter | Kapsam |
|---|---|---|
| **Otomatik Düzeltilebilir (`TASK-ZL-05` P0)** | `2+` akademik kaynak veya `Amaltus + akademik kaynak` | Faz 1'den `8` net etiket düzeltmesi (`MOON`, `MAPLE`, `KNIFE`, `SINGER`, `AUSTRALIA`, `LAKE_POND`, `TO_WET`, `UPLAND_SLOPE`) + Faz 2'den `15` `CORRECT_LABEL` + Faz 3 D4'ten `58` mekanik/bozuk grup (`103` 0-lexeme + `39` aktif) |
| **İnceleme Gerektirir (`INVESTIGATE`)** | Kaynaklar çelişiyor veya çok anlamlı kavram | `813` kavram (öncelik: Faz 2'deki `4` "Lexeme Yanlış Hedefte" + Faz 4 Gişev `FLAGGED_CELISKI` `99` çift içindeki Kategori C kesin yanlış atamaları: `L-ASHCH-2 FLOUR→HIM`, `мафӏэгу TRAIN→TRAIN_RAIL`, `фэ YOU→SKIN`, `пэкъурш HAWK→HAWK_NOSED`) |
| **Merge (`MERGE_REQUIRED`)** | Aynı anlam + aynı referent + kanonik concept mevcut | `AGIT→FUNERAL`, `BROOM→BROOM_SORGHUM` + `15` leksik-doğrulanmış çift (relink donduruldu; `TASK-ZL-05` sonrası) |

---

## 3. Çıkış Kriterleri Doğrulaması (`TASK-ZL-04`)

- [x] **Bilinen 10 kırmızı bayrak → sınıflandırıldı:** [TASK_ZL04_WAVE1_KNOWN_LABEL_ERRORS.md](file:///d:/projeler/Cerkesce/docs/governance/reports/TASK_ZL04_WAVE1_KNOWN_LABEL_ERRORS.md) (`9 LABEL_BROKEN`, `1 LABEL_CORRECT`)
- [x] **59 `zl03_label_audit.json` artığı → kapatıldı:** [TASK_ZL04_WAVE2_REMAINING_LABELS.md](file:///d:/projeler/Cerkesce/docs/governance/reports/TASK_ZL04_WAVE2_REMAINING_LABELS.md)
- [x] **927 duplicate label grubu → sınıflandırıldı (D1–D4):** [TASK_ZL04_DUPLICATE_LABEL_REPORT.md](file:///d:/projeler/Cerkesce/docs/governance/reports/TASK_ZL04_DUPLICATE_LABEL_REPORT.md) (`492 D1`, `12 D2`, `365 D3`, `58 D4`)
- [x] **143 Gişev uyuşmazlığı → çaprazlandı:** [GISHEV_LABEL_INTEGRITY_CROSSCHECK.md](file:///d:/projeler/Cerkesce/docs/governance/reports/GISHEV_LABEL_INTEGRITY_CROSSCHECK.md) (`35` Batch 65/67'de çözüldü, `99 FLAGGED_CELISKI`, `9 REMAINING_DIFF`)
- [x] **`LABEL_BROKEN` listesi üretildi:** `142` kavram (`39` aktif + `103` 0-lexeme) → [_inceleme/zl04_final_label_broken.json](file:///d:/projeler/Cerkesce/_inceleme/zl04_final_label_broken.json)

---

## 4. Sonraki Adım (`P1` — `TASK-ZL-05: Label Fix Batch`)

> ⚠️ **Mimari Kural (6fae1791 dersi):** Relink yeniden başlatılmaz.  
> 1. Önce `TASK-ZL-05` ile `142` `LABEL_BROKEN` kümesi (özellikle `39` aktif kavram + `MAPLE/SINGER/AUSTRALIA` içindeki yanlış lexeme ayrımı + Kategori C yanlış atamaları) temizlenir.  
> 2. `validate:data` + `report:governance` + `conceptRegistryCoverage.test.ts` doğrulandıktan sonra `RELINK_CANDIDATE 121` yeniden değerlendirilir.
