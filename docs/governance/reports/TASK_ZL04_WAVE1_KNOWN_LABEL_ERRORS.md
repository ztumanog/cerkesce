# TASK-ZL-04 Faz 1 — Bilinen 10 Kırmızı Bayrak (Wave 1)

**Tarih:** 2026-12-11  
**Durum:** P0 — Sınıflandırma Tamamlandı (Uygulama: `TASK-ZL-05`)  
**Kanıt Düzeyi:** Veritabanı (`concept-tr.json`, `concepts.json`, `lexemes.json`) + ZL-03 Amaltus Teyidi + Sözlük Kanıtı

---

## Sınıflandırma Tablosu (10/10)

| Concept ID | Aktif (`lex`) | Mevcut TR (`concept-tr.json`) | Kanıt Kaynağı | Önerilen TR | Karar |
|---|---:|---|---|---|---|
| **`MOON`** | `0` | `dövüşmek` | `concept-tr.json` + İngilizce ID (`MOON`) | `Ay (gök cismi)` | **`LABEL_BROKEN`** |
| **`MAPLE`** | `4` | `Dişbudak ağacı` | `lexemes.json` (`блашэ`, `клён`, `бланшэ` = akçaağaç; `L-K1EY` `кӏей` = dişbudak / *ash tree* yanlış atanmış) | `akçaağaç` *(+ `L-K1EY → ASH_TREE`)* | **`LABEL_BROKEN`** |
| **`KNIFE`** | `7` | `Eğri bıçak` | `lexemes.json` (`сэжьей`, `пхъэпсэущ`, `бжьакъуэсэ`, `тхъусэ` = genel bıçak türleri) | `bıçak` | **`LABEL_BROKEN`** |
| **`SONG`** | `0` | `şarkı, ezgi` | `concept-tr.json` + `L-UERED` (`уэрэд` = *песня / song*) | `şarkı, ezgi` *(etiket doğru; `L-UERED`/`L-UEREDYZH` `SINGER`'dan buraya taşınmalı)* | **`LABEL_CORRECT`** |
| **`SINGER`** | `7` | `şarkı` | `lexemes.json` (`уэрэджыӏакӏуэ`, `уэрэджыӏэкӏуэ` = *певец / singer*) | `şarkıcı` *(+ `L-UERED`/`L-UEREDYZH → SONG`)* | **`LABEL_BROKEN`** |
| **`AUSTRALIA`** | `2` | `Avrasya` | `lexemes.json` (`L-AVSTRALIE` *Avustralya* + yanlış atanan `L-EVRAZIE` *Avrasya*) | `Avustralya` *(+ `L-EVRAZIE → EURASIA`)* | **`LABEL_BROKEN`** |
| **`LAKE_POND`** | `0` | `Gömlek` | `zl03_label_audit.json` (`CORRECT_LABEL`: etiket bozuk) + ID (`LAKE_POND`) | `göl, gölet` | **`LABEL_BROKEN`** |
| **`TO_WET`** | `0` | `Top` | `zl03_label_audit.json` (`CORRECT_LABEL`: etiket bozuk) + ID (`TO_WET`) | `ıslatmak` | **`LABEL_BROKEN`** |
| **`THREE_WHIP`** | `0` | `Biber` | `zl03_label_audit.json` (Amaltus: `шыбжий` = *перец* doğru ama ID çöp; `PEPPER` mevcut) | `biber` *(ID bozuk → `TASK-ZL-05`'te budama / `PEPPER` adayı)* | **`LABEL_BROKEN`** |
| **`UPLAND_SLOPE`** | `0` | `Çizme` | `zl03_label_audit.json` (`лъейшырыкъу` hatasından kalma) + ID (`UPLAND_SLOPE`) | `yayla yamacı, yüksek yamaç` | **`LABEL_BROKEN`** |

---

## Faz 1 Özet

- **`LABEL_BROKEN`:** **9** (`4` aktif: `MAPLE`, `KNIFE`, `SINGER`, `AUSTRALIA`; `5` 0-lexeme: `MOON`, `LAKE_POND`, `TO_WET`, `THREE_WHIP`, `UPLAND_SLOPE`)
- **`LABEL_CORRECT`:** **1** (`SONG` — etiketi doğru, ancak lexeme ataması `SINGER` ile karışmış)
- **`MERGE` / `INVESTIGATE`:** **0** (`THREE_WHIP` ID temizliği `TASK-ZL-05` içinde `PEPPER` ile birlikte değerlendirilecektir)
- **Kritik Bulgu:** Aktif 4 kavramdan 3'ünde (`MAPLE`, `SINGER`, `AUSTRALIA`) yalnızca TR etiketi değil, aynı zamanda içine yanlış lexeme karışması (`L-K1EY`, `L-UERED`, `L-EVRAZIE`) de mevcuttur. `TASK-ZL-05`'te etiket düzeltmesi ile bu 3 lexeme ayrımı birlikte yapılmalıdır.
