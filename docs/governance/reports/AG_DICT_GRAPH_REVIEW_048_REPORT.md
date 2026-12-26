# AG-DICT-GRAPH-REVIEW-048 — GRAPH-001F Değerlendirme ve Yapısal Onarım Raporu

**Tarih:** 2026-12-26
**İş Paketi:** `WP 048` (`AG-DICT-CONSOLIDATED-042-049`)
**Kaynak Rapor:** `docs/governance/reports/GRAPH_001F_REBASELINE_READINESS_001_2026-12-25.md`
**Durum:** **CLOSED**
**Kanonik Değişiklik:** `public/data/linguistic/lexemes.json` (`13` kesin yapısal `relatedConcepts` ihlali kaldırıldı)
**M3 Canlı Entegrasyonu:** **NO-GO** (değiştirilmedi)

---

## 1. Kaldırılan 13 Kesin Yapısal İhlal (`AGENTS.md` Semantic Graph Sözleşmesi)

| İhlal Türü | Sayı | Kaldırılan Kayıtlar |
|---|---:|---|
| **Kırık hedef** (`concepts.json` registry'de yok) | **7** | `L-KHEZYR1UPE → ANTIQUE_BARREL_LOADING_SHOTGUNS`, `L-NEKH → COMPARISON`, `L-NEKHAPEM → COMPARISON`, `L-NEHESYN → COMPARISON`, `L-VERIFIED-02045 → COMPARISON`, `L-KBD-04930 → A_SHELF`, `L-AUTO-00974 → ANTIQUE_BARREL_LOADING_SHOTGUNS` |
| **Self-link** (`target === source`) | **3** | `L-NEKHRI (MORE→MORE)`, `L-NEXULHE (DAWN→DAWN)`, `L-VERIFIED-00671 (DARKNESS→DARKNESS)` |
| **Ham string (legacy)** | **3** | `L-SANE ("SARAP", "GRAPE")`, `L-WIKT-KBD-28512 ("BROTHERHOOD")` |
| **Toplam** | **13** | Hiçbir test tarafından kilitlenmediği doğrulandı |

---

## 2. Korunan Havuzlar ve Mimar Önerisi

- **Korunan geçerli yapısal kenarlar:** **`2.189`** `same_concept_group` kenarı (dokunulmadı).
- **Kapsam dışı `62` kenar (self-link dışı `59` kenar):** `REVIEW` olarak korundu; otomatik silme/retype yapılmadı.
- **`1.497` `THEMATIC_ONLY` (`841` düz tema + `656` morfolojik/anatomik):** `storage/graph_001f_faz0_manifest.json` değiştirilmeden korundu.
  - **Önerilen Mimar Kararı (`656` kenar için):** Claude raporundaki **Seçenek A** (`2_KARANTINA` fazını sözleşmeye ekleyip morfolojik/anatomik `656` kenarı `same_concept_group`'dan arşivlemek; morfolojik bilgi zaten `roots`/`word_families` katmanında tutuluyor).
- **`375` `REVIEW_REQUIRED` ve `265` `SEMANTIC_CONFIRMED`:** korundu (Faz 4/5 ayrı insan örneklemi + Mimar onayı bekler).

---

## 3. Çıktı ve Doğrulama

- Sınıflandırma CSV: `storage/ag_dict_graph_048/graph_048_classification.csv` (`13` kesin `REMOVE` satırı)
- Yedek: `storage/backups/ag_dict_cons_042_049/pre_048/lexemes.json.gz`
- Doğrulama kapıları: `report:governance` **PASS**, `validate:data` **57/57 PASS**, `tsc --noEmit` **0 hata**, `test:cert` **23/23 (103/103 PASS)**, grafik testleri (`ConceptRelationList`, `GraphExpansion`, `P5S5_02_GraphTraversal`) **PASS**.
