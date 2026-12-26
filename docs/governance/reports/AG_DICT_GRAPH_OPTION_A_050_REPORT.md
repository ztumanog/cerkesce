# AG-DICT-GRAPH-OPTION-A-050 — GRAPH-001F Seçenek A Karar ve Uygulama Raporu

**Tarih:** 2026-12-26
**Görev:** `AG-DICT-GRAPH-M3-RESOLUTION-050` / **İş Paketi A**
**Karar:** **GO — SEÇENEK A UYGULANDI (`2_KARANTINA` geri alınabilir arşivleme)**
**Kanonik Değişiklik:** `public/data/linguistic/lexemes.json` (`657` morfolojik/anatomik `same_concept_group` kenarı geri alınabilir arşivle ayrıldı)
**M3 Canlı Entegrasyonu:** **NO-GO** (değiştirilmedi)

---

## 1. `2_KARANTINA` Tanımı ve 656 → 657 Uzlaştırması

`scripts/task_graph_001f_apply.py:326-339` içindeki gerçek `kenar_fazi()` tanımı birebir uygulandı:

```python
if sinif == "THEMATIC_ONLY":
    kanit = k.get("kanit") or {}
    if kanit.get("morfolojik") or kanit.get("anatomik"):
        return "2_KARANTINA"
```

| Ölçüt | Değer | Açıklama |
|---|---:|---|
| `graph_001e_final_siniflandirma.json` toplam `2_KARANTINA` tanımı | **1.302** | `1.246 morfolojik + 56 anatomik` *(Claude raporu s. 111 ile birebir aynı)* |
| Canlı `lexemes.json` içinde eşleşen `2_KARANTINA` kenarı | **657** | **`601 morfolojik + 56 anatomik`** (`303` benzersiz lexeme) |
| Arşivlenmeyen (`missing rootId` veya `wordFamilyId`) | **0** | **%100 sıfır morfolojik veri kaybı** — 303 lexeme'in tamamında hem `rootId` hem `wordFamilyId` `roots.json`/`word_families.json` katmanında zaten mevcut |
| Daha önce WP 048'de temizlenen `13` yapısal ihlal | **0** | Tekrar işlenmedi |
| **Canlı `relatedConcepts` ÖNCE → SONRA** | **2.189 → 1.532** | **`−657` arşivlendi** |

> **Not (`656` vs `657` farkı):** Claude'un 2026-12-25 anlık görüntüsü `6531e5b7` SHA'lı `lexemes.json` üzerinde `600 morfolojik + 56 anatomik = 656` saymıştır; güncel `kenar_fazi()` tanımı `5edf2013` sonrası canlı `lexemes.json`'da `601 morfolojik + 56 anatomik = 657` kaydı birebir eşleştirmiştir.

---

## 2. Korunan Kenarlar (Dokunulmadı)

| Sınıf | Korunan Kenar |
|---|---:|
| `THEMATIC_ONLY` (düz tematik — otomatik taksonomiye dönüştürülmedi) | **868** |
| `REVIEW_REQUIRED` (Faz 5 adayı) | **379** |
| `SEMANTIC_CONFIRMED` (Faz 4 adayı) | **269** |
| `OUT_OF_SCOPE_REVIEW` (kapsam dışı, `REVIEW`) | **16** |
| **Toplam Korunan Canlı Kenar** | **1.532** |

---

## 3. Geri Alınabilir Arşiv, Yedek ve Doğrulama

- **Arşiv:** `storage/_archive/graph_001f_option_a_2_karantina_050.json` (`657` kenarın tam `kanit`, `rootId`, `wordFamilyId` ve ön/son SHA-256 kayıtlarıyla)
- **Denetim CSV:** `storage/ag_dict_graph_option_a_050/option_a_656_audit.csv`
- **Yedek:** `storage/backups/ag_dict_050/pre_graph_050/lexemes.json.gz`
- **Pre/Post `lexemes.json` SHA-256:**
  - Pre: `0d96e2f4d533cc035184da42fbe1188a096e6168800d9c148adeeb887bedd75d`
  - Post: `02228bdbe8f8aecd7ed5ce6e510ace36b5189993d83101951471c65f3287be48`
- **Doğrulama kapıları:** `report:governance` **PASS**, `validate:data` **57/57 PASS**, `tsc --noEmit` **0 hata**, `test:cert` **23/23 (103/103 PASS)**, grafik regresyon testleri (`P5S5_02_GraphTraversalCert`, `MeaningGraph`, `FileBasedConceptGraphRepository`, `ConceptLetterGraphIntegrity`) **4/4 (17/17 PASS)**.
