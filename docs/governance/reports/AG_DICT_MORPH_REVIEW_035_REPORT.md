# AG-DICT-MORPH-REVIEW-035 — Final Raporu

**Durum:** **`CLOSED` (Tüm açık kayıtlar kanıt temelli olarak korundu)** (2026-12-26)
**Önkoşul:** `AG-DICT-ADY-DIALECT-LINK-034` (`da7154fe470e3bbef68e31dd016c0a287ad1be34`)
**Kanonik Değişiklik:** **0** (`morphemes.json` V1 **`373`** ve `morphemes_v2.json` V2 **`387`** değiştirilmedi)
**M3 Canlı Entegrasyonu:** **`NO-GO`** *(korundu)*

---

## 1. İncelenen 40 Kaydın Karar Özeti (`morph_review_035_decisions.csv`)

Yalnızca mevcut akademik kaynaklar (`KUMAKHOV_1989` / `morpheme_sources.json`, `academic_pdf_evidence_031.json`, `AG_DICT_ADY_MORPH_031_ACADEMIC_SOURCES.md`) ve 031 raporları kullanıldı; yeni geniş kaynak taraması yapılmadı.

| Havuz | Kayıt Sayısı | Nihai Karar Dağılımı |
|---|---:|---|
| `ADY_031_OPEN` (031 tekil açık karar anahtarları) | **25** | `13 KEEP_PROPOSED` · `12 KEEP_REVIEW` |
| `M3_V2_PROPOSED` | **14** | `14 KEEP_PROPOSED` *(12'sinde bibliyografik atıf yok; `R-DZHY` & `R-ZI` MSD-7 onayı bekliyor)* |
| `M3_V2_HOLD` (`R-GE`) | **1** | `1 KEEP_HOLD` *(`M-GA` eşdeğerlik kararı çözülmedi)* |
| **Toplam** | **40** | **`27 KEEP_PROPOSED` · `12 KEEP_REVIEW` · `1 KEEP_HOLD`** |

*(Not: 035'in `25` tekil ADY karar anahtarı içindeki satır-bazlı dağılımı `ady_morph_review_hold.csv`'deki `21 PROPOSED + 14 REVIEW = 35` satıra tam karşılık gelir; `Δ = 0`.)*

---

## 2. Terfi (Promotion) Önkoşulları

- **`KEEP_PROPOSED` (13 ADY + 14 V2):** Her aday için en az **2 bağımsız doğrudan ADY/KBD sözlük veya gramer ailesi** + `MSD-7` uzman imzası gereklidir.
- **`KEEP_REVIEW` (12 ADY):** Homonim/kök-sınırı ayrımı (`-мэ` şart vs `M-ME`, `шӀо-` malefaktif vs `M-SH1O`, `ты-` vs `M-TY`, `ды-` vs `M-DY`, `-фэ/-шъо` vs `M-FE`, 3 ADY geçmiş/ortaç `-гъэ` vs `M-GHE2`, `L-GHESENYGH`/`L-GHEGHUGH`/`L-XETAK-O` kök sınırları) çözülmeden kanonik birleştirme yasaktır.
- **`KEEP_HOLD` (`R-GE`):** `M-GA` (ettirgen) ile eşdeğerlik kararı ve `M-GHE` ("tut-/iste-") homonim ayrımı `MSD-7` uzman kararıyla sonuçlanmalıdır.

---

## 3. Doğrulama ve Kanıt Dosyası

- `npm run validate:data`: **57/57 PASS**
- `npx tsc --noEmit`: **0 hata**
- `npm run test:cert`: **23/23 dosya, 103/103 PASS**
- `MorphemeV2` + `MorphemeReferenceContract`: **5/5 dosya, 50/50 PASS**
- Tam karar defteri: [morph_review_035_decisions.csv](file:///d:/projeler/Cerkesce/storage/ag_dict_morph_review_035/morph_review_035_decisions.csv) (40 satır)
