# TASK-ZL-05 — Label Fix Batch Kapanış Raporu (P1)

**Tarih:** 2026-12-11  
**Script:** [_inceleme/task_zl05_label_fix_batch.py](file:///d:/projeler/Cerkesce/_inceleme/task_zl05_label_fix_batch.py)  
**Durum:** **CLOSED / VERIFIED** (`validate:data` **29/29 PASS**, `report:governance` **0 hata**, `conceptRegistryCoverage.test.ts` **3/3 PASS**, `test:cert` **92/92 PASS**; relink kuralı korundu — `RELINK_CANDIDATE 121` henüz açılmadı).

---

## 1. Uygulanan Değişiklik Özeti

| İş Kalemi | Adet | Detay |
|---|---:|---|
| **Aktif `LABEL_BROKEN` TR Etiket Düzeltmesi** | **`12`** | `AUSTRALIA` (`Avrasya→Avustralya`), `MAPLE` (`Dişbudak ağacı→akçaağaç`), `KNIFE` (`Eğri bıçak→bıçak`), `SINGER` (`şarkı→şarkıcı`), `HASTE` (`Saz→acele, telaş, ivedilik`), `IMPERCEPTIBLY` (`özümlenmek→fark ettirmeden, belli etmeden`), `INNOCENT` (`ilişkiler→masum, suçsuz`), `OBEY` (`Dinlemek→itaat etmek, boyun eğmek`), `THICKETS` (`Kalın→sık çalılık, çalılık`), `TO_BEGIN_TO_TREMBLE` (`tırıldemek→titremeye başlamak`), `LIGHTLY` (`nazikçe→hafifçe`), `YESTERDAY` (`hırsız→dün`) |
| **0-Lexeme `LABEL_BROKEN` TR Etiket Düzeltmesi** | **`8`** | `MOON` (`dövüşmek→Ay (gök cismi)`), `LAKE_POND` (`Gömlek→göl, gölet`), `TO_WET` (`Top→ıslatmak`), `UPLAND_SLOPE` (`Çizme→yayla yamacı, yüksek yamaç`), `DARK_KORICHNEY` (`Kırmızı→koyu kahverengi`), `XABZE` (`Saygı→Habze (Adıge töre sistemi)`), `BARGAIN` (`oynamak→pazarlık, anlaşma`), `ACT_SWEARING` (`homurdanmak→küfretmek, sövmek`) |
| **Yanlış Atanmış Lexeme Ayrıştırması** | **`14`** | `L-K1EY→ASH_TREE`, `L-EVRAZIE→EURASIA`, `L-UERED`/`L-UEREDYZH→SONG`, `L-BZHYGHENSHEU→COUNTLESS`, `L-DYGHUASEREY→YESTERDAY`, `L-VARENE→FRUIT_JAM`, `L-MAF1EGU→TRAIN_RAIL`, `L-PEKURSH→HAWK_NOSED`, `L-SHYGHAZHE→HORSE_RACE`, `L-LENYSTE→SCISSORS`, `L-BGHUZE→NARROW`, `L-ASHCH-2→HIM`, `L-ARYTI→THEREFORE` |
| **0-Lexeme Mekanik Çöp Budaması (`concept-tr.json`)** | **`81`** | `NEPEREH_*`, `I_NEPEREH_*`, `CH_*`, `EG_*` (sıfır lexeme referanslı, `concepts.json` dışı ölü kazıma anahtarları) |
| **Yeni / Aktifleşen Kavramlar (`concepts.json`)** | **`+7`** | `ASH_TREE`, `EURASIA`, `HAWK_NOSED`, `HORSE_RACE`, `SCISSORS`, `SONG`, `TRAIN_RAIL` (`18.025 → 18.032` aktif; `18.028 → 18.035` toplam) |

---

## 2. Doğrulama & Sonraki Adım

- `npm run report:governance`: **0 hata** (`Üyesiz root/WF: 0`, `WF asılı concept: 0`)
- `npm run validate:data`: **29/29 PASS** (`41.384` lexeme, `4.670` kök, `0` sapma)
- `src/tests/conceptRegistryCoverage.test.ts`: **3/3 PASS** (`18.032` aktif + `3` whitelist = `18.035`)
- `npm run test:cert`: **92/92 PASS** (`22/22` dosya)

**Sonraki Faz (Mimar Onayına Hazır):** `LABEL_BROKEN` temizliği tamamlandığı için artık **`RELINK_CANDIDATE 121`** güvenli biçimde yeniden değerlendirilebilir.
