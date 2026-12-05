# ROADMAP.md

## Faz Durumu (Tek Gerçek — PHASES.md ile uyumlu)

| Faz | Ad | Durum |
|-----|-----|-------|
| 1 | Foundation / Dataset | CLOSED |
| 2 | Translation Platform | CLOSED |
| 3 | Concept Foundations | CLOSED |
| 4 | Morphology Engine | COMPLETED |
| 5 | Discovery Engine | COMPLETED |
| 6 | API Gateway | COMPLETED |
| 7 | Analytics & Export | COMPLETED |
| 8 | Production & Operations | COMPLETED |
| 9 | Platform Intelligence | COMPLETED |
| 10-15 | Platform Intelligence Program | COMPLETED |

**NOT:** Phase 15 = SON BUYUK Faz. Bundan sonrasi Capability Tracks olarak planlanmisti;
Kasim 2026'dan itibaren gelisme MVP modeliyle yurutuluyor (asagiya bakin).
**Referans:** PHASES.md, ADR-GOV-013

## MVP Dönemi (2026-11)

| MVP | Kapsam | Durum | Karar / Tarih |
|---|---|---|---|
| MVP-1 | Arama → Sonuç Listesi → Kelime Detayı | CLOSED | KARAR-13 + KARAR-14 (2026-11-08) |
| MVP-1.1 | Öneriler (/api/search yan ürünü) | CLOSED | KARAR-14 (2026-11-08) |
| MVP-2 | Latin Arama (normalize katmanı) | CLOSED | KARAR-15 + Mimar onayı (2026-11-11) |

**İlke (KARAR-14):** Yeni özellikler mevcut MVP-1 akışına eklenir; yeni paralel sistem kurulmaz.
**Kürasyon yazma yeri:** doğrudan `lexemes.json` (KARAR-16, 2026-11-14).

## Son Tamamlanan Teslimatlar ve Güncel Yol Haritası (2026-12-05)

| Alan | Durum | Özet |
|---|---|---|
| **ADR-GOV-016 v1–v3 Yönetişim Merkezi** | TAMAMLANDI | Sağlık, kök, kavram, çeviri, POS ve lehçe denetimleri + `/admin/ceviri-denetimi` arayüzü |
| **ADR-GOV-017 & ADR-ROOTS-007 Politika Hizalaması** | KABUL EDİLDİ | `borrowed` / `derived` / `compound` şema-UI-validator uyumu (`2026-12-03`) + sürdürülebilir `R-LOAN-*` vs yerli `rootId` ayrımı |
| **Çerkes Alfabeleri ve Sesletim Rehberi (`/sozluk/alfabe`)** | TAMAMLANDI | Batı/Doğu Kiril, Evrensel Latin, 2015 Türkiye Çerkes Alfabesi ve IPA sesletim tablosu (`AlphabetGuide.test.ts`) |
| **Faz 2 Kök/Etimoloji Kürasyonu (P4–P7 Kapanışı)** | TAMAMLANDI | `41.821` lexeme · `4.683` kök (`%94,35` `rootId` kapsama · **`%100,00`** `wordFamilyId` kapsama) · `8.089` WF/family; **`Boş rootId native: 0`** · **`Boş wordFamilyId: 0`** · `Üyesiz root/WF: 0` (`validate:data` **22/22 PASS**) |
| **Veri Senkronu & Öncelik Kuyruğu (2026-12-06)** | TAMAMLANDI (`0` BORÇ) | Tek kelimelik `ADY` (`205 → 0`) ve `KBD + COMMON` (`361 → 0`), **Paket 4A–4B** (`Boş rootId native: 68 → 0`), **Paket 5 + 6A–6C** (`Boş WF: 523 → 0`), **Mikro Temizlik** (`Üyesiz WF: 1 → 0`) ve **Paket 7** (`26` KARAR-17 homonimi → `0`) tamamlandı (`MIMAR_DURUM_RAPORU_2026-12-05_P4_P6_KAPANIS.md`) |
| **Güncel Test Tabanı** | DOĞRULANDI | Ana **1120/1120 PASS** + Cert **92/92 PASS** = **1212/1212** (`CURRENT_TEST_BASELINE.md`) |

## Ayri Arastirma Hatti (Faz Değil)

| Ad | Durum |
|----|-------|
| Embedding Research | GATE_COMPLETED |

**Not:** ADR-GOV-003'e gore Faz 6 = API Gateway'dir.

## Faz 4 Teslimatlari
- P4-001 MorphologicalAnalysis
- P4-002 RootExtractor
- P4-003 MorphemeParser
- P4-004 LemmaBuilder
- P4-005 InflectionHandler

## Sonraki Adimlar

> **Güncelleme (2026-11-23):** Aşağıdaki Capability Track listesi tarihsel planlamadır.
> MVP modeline geçildi (KARAR-13/14); güncel öncelikler için
> governance/reports/CURATION_AND_NAVIGATION_UPDATE_2026-11-15.md ve KARAR-13..16 belgelerine bakın.

### Capability Tracks (tarihsel plan)
- **Track A — Operations** (Aktif): Alert Deduplication, Cooldown, Incident Correlation, Multi-Region, Capacity Scaling
- **Track B — Intelligence** (Tamamlandı): Recommendation Tuning, Confidence, Explainability, Scenario Simulation
- **Track C — Knowledge** (Tamamlandı): ADR Search, Knowledge Graph, Historical Reasoning, Traceability, Executive Memory
- **Track D — Research** (Araştırma): Embedding, Vector Search, Semantic Similarity, LLM Retrieval

### UI/UX Oncelikleri
- **UI-1**: Governance Dashboard Hardening
- **UI-2**: Operations Dashboard Hardening
- **UI-3**: Intelligence Dashboard
- **UI-4**: Knowledge Explorer
- **UI-5**: Executive View

**Referans:** PHASE_PROGRAM_CLOSURE.md, ADR-GOV-013

