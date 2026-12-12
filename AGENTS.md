# AGENTS



---

## FAZ DURUMU

**Tarih:** 2026-12-12
**Durum:** Faz 1-15 CLOSED · MVP-1 / MVP-1.1 / MVP-2 CLOSED · Semantic Graph MVP IMPLEMENTED / ACCEPTANCE PENDING · Veri Kalitesi, ADR-GOV-016 / 017 / 018 & ADR-ROOTS-007 Aktif

| Dönem | Durum |
|---|---|
| Faz 1-15 (numerik fazlar) | CLOSED / COMPLETED (2026-10-03) |
| MVP-1 — Arama → Sonuç → Detay | CLOSED (KARAR-13/14, 2026-11-08) |
| MVP-1.1 — Öneriler | CLOSED (KARAR-14, 2026-11-08) |
| MVP-2 — Latin Arama | CLOSED (KARAR-15, 2026-11-11) |
| Semantic Graph MVP (`TASK-GRAPH-001C`) | **IMPLEMENTED / ACCEPTANCE PENDING** (`e6cd706e`, 2026-12-12 · mekanik kapılar PASS · `dialect_variant` 104 homonim kenarı `eb298eb2` ile temizlendi · kalan engel: `same_concept_group` %40-60 semantik gürültü — `TASK-GRAPH-001D` hükmü NEGATİF) |
| Kürasyon | lexemes.json'a doğrudan yazım (KARAR-16, 2026-11-14) |
| Veri & Yönetişim (ADR-GOV-016/017/018, ROOTS-007) | **41.753 lexeme** (`KBD: 31.814 · COMMON: 7.542 · ADY: 2.397`) · **4.674 kök** · **7.948 WF/family** · **17.991 kavram** (`17.988` aktif + `3` whitelist) · **18.922 `concept-tr`** · **223 morfem** · `validate:data` **29/29 PASS** (`0` senkron sapması · `0` üyesiz kök/WF · Dalga 1–7 / Batch 56–63 + 4 akademik PDF Batch 64–71 + **TASK-ZL-04/05/05B + P2/P3/P4_EXEC + Wave 2 36 Echo Merge + Gişev 143 Kapanışı + Urusov P0 B72–B73 + Gişev ADY B74 (`+361`) + Şagirov KAT/IRN B75 + Gişev Wave 3 B76 (`+8`) + Semantic Granularity B77** tamamlandı) |

**Test:** Ana 1126/1126 (200 dosya) + Cert 92/92 (22 dosya) = **1218/1218 PASS** (2026-12-11)

> Kanonik kaynak: docs/governance/status/CURRENT_TEST_BASELINE.md
**Kritik Teknik Borc:** 0 (P0–P3, T1, Adım 70–80, tek kelimelik `ADY` (`205 → 0`), Öncelik 1 tek kelimelik `KBD + COMMON` (`361 → 0`), P4–P7 kapanışı, **Dalga 1–7 kirli kavram kümeleri (Batch 56–63)** ve **4 akademik PDF OCR kürasyonu (Batch 64–71)** kapandı: `docs/governance/reports/MIMAR_DURUM_RAPORU_2026-12-11_DALGA_1_7_VE_4_KAYNAK_KAPANIS.md`)

---

## SEMANTIC GRAPH VE PARALEL OTURUM KURALLARI (2026-12-12)

- **Registry & Bütünlük:** Graph yazımında kaynak ve hedef `conceptId` `concepts.json` registry'sinde bulunmalıdır; self-link (`target === source`) ve mükerrer bağlantı yasaktır.
- **Morfoloji / Semantik Ayrımı:** `same_root` ve `same_word_family`, semantik yakınlık kanıtı değildir ve semantik `relatedConcepts` içinde yer almaz. `concept_mapping.json` üzerinden otomatik semantik bağlantı üretilmez.
- **Doğrulama Kapısı:** Kod veya grafik verisi değişiklikleri sonrası `npx tsc --noEmit`, `npm run build`, graph/registry testleri ve `npm run validate:data` çalıştırılmalıdır.
- **Paralel Oturum Sahipliği:** Çalışma ağacındaki paralel oturumlara ait değişiklikler sahiplik kontrolü yapılmadan commit'e alınmaz.



