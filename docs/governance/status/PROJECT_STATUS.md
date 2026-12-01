# PROJECT_STATUS

## Faz Özeti (Tek Gerçek)

> Bu tablo, PHASES.md ve ROADMAP.md ile birebir uyumludur.
> Son güncelleme: 2026-12-01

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

**Not:** Phase 6 = API Gateway (ADR-GOV-003). Embedding ayrı Research Track.

---
## Phase 2 — Translation Platform

**Status:** CLOSED
**Karar:** ADR-GOV-006
**Kapanış Tarihi:** 2026-10-02

### Teslimatlar
- TranslationEntry
- TranslationGroup
- TranslationRepository
- TranslationTable
- MultiLanguage Search
- Reverse Translation Search
- Cross Dictionary Matching

### Test Sonucu
- Ana: 659/659 PASS
- Cert: 87/87 PASS
- Toplam: 746/746 PASS

### Sonraki
Phase 3 Planning

---
## Phase 4 — Morphology Engine
**Status:** COMPLETED
**Kanit:** PHASE_4_COMPLETION_REPORT.md

| ID | Bilesen | Durum |
|----|---------|-------|
| P4-001 | MorphologicalAnalysis | OK |
| P4-002 | RootExtractor | OK |
| P4-003 | MorphemeParser | OK |
| P4-004 | LemmaBuilder | OK |
| P4-005 | InflectionHandler | OK |

**Runtime Izolasyonu:** Korunuyor
- Discovery'ye bağlanmaz
- SemanticRelations runtime'da değil
- ADR-ROOT-001 uyumlu

**Sonraki:** P4-006 PossessivePrefixDecompiler (planlanan)

---

## Lexeme Sayıları (C-11.4)

| Kategori | Sayi |
|----------|------|
| Toplam Lexeme | 768 |
| Active Lexeme | 532 |
| Rare Lexeme | 232 |
| Test PASS | 276/276 |

> **Not:** "Lexeme Count" ile "Corpus-Verified Lexeme Count" ayri tutulur.

## Homonim Durumu

Aşağıdaki homonimler icin LEMMA ayrimi yapıldi:

| Yuzey Form | Anlam | Lemma ID |
|------------|-------|----------|
| шы | sut | LEMMA-SHE (sense: sut) |
| шы | mermi | LEMMA-SHE (sense: mermi) |
| бзэ | dil | LEMMA-BZE (sense: dil) |
| бзэ | yay | LEMMA-BZE (sense: yay) |

Referans: ADR-0024 (Model A)

---

## Phase 5 — Discovery Engine
**Status:** COMPLETED

| Sprint | Baslik | Durum |
|--------|--------|-------|
| P5-001 | Corpus Analytics | COMPLETED |
| P5-002 | Search Analytics | COMPLETED |
| P5-003 | Smart Suggestions | COMPLETED |
| P5-004 | Corpus Explorer | COMPLETED |

**Referans:** docs/phases/phase-5/PHASE_5_COMPLETION_REPORT.md

---

## Phase 6 — API Gateway
**Status:** COMPLETED
**Kanit:** ADR-GOV-005 + 87/87 cert PASS

---

## Phase 7 — Analytics & Export
**Status:** COMPLETED
**Kanit:** PHASE_7_COMPLETION_REPORT.md + ADR-P7-001



---

## Capability Track Modeli (Phase 15 Sonrasi)

**Phase 15 = SON BÜYÜK Faz**
Bundan sonraki tüm geliştirmeler Capability Track modeliyle yürütülür.

| Track | Durum |
|-------|-------|
| Track A — Operations | Aktif |
| Track B — Intelligence | Tamamlandı |
| Track C — Knowledge | Tamamlandı |
| Track D — Research | Araştırma |

**Referans:** PHASE_PROGRAM_CLOSURE.md, FUTURE_CAPABILITIES.md

---

## MVP Dönemi (2026-11)

Capability Track modelinin yerini MVP modeli aldı (KARAR-13 / KARAR-14).
P1 servisleri donduruldu (QuerySemanticMapper, KnowledgeRanker, DiscoveryFacade,
WordFamilyResolver, RelatedConceptResolver, MultilingualExplorer, ContextClusterer),
analytics/services/* grubu arşiv adayı (KARAR-14).

| MVP | Kapsam | Durum | Karar / Tarih |
|---|---|---|---|
| MVP-1 | Arama → Sonuç Listesi → Kelime Detayı | CLOSED | KARAR-13 + KARAR-14 (2026-11-08) |
| MVP-1.1 | Öneriler (/api/search yan ürünü) | CLOSED | KARAR-14 (2026-11-08) |
| MVP-2 | Latin Arama (normalize katmanı, KARAR-15 test tablosu) | CLOSED | KARAR-15 + Mimar onayı (2026-11-11) |

**İlke (KARAR-14):** Yeni özellikler mevcut MVP-1 akışına eklenir; yeni paralel sistem kurulmaz.
**Kürasyon yazma yeri:** doğrudan `lexemes.json` (KARAR-16, 2026-11-14).
**SSOT ConceptId migration:** TAMAMLANDI (2026-11-13).
**Güncel test:** Ana 1102/1102 + Cert 92/92 PASS (Toplam 1194/1194, 2026-12-01)
— kanonik kaynak: CURRENT_TEST_BASELINE.md

---

## Veri Kalitesi, Yönetişim (ADR-GOV-016) ve UI Durumu (2026-12-01)

| Ölçüt / Bileşen | Güncel Değer / Durum |
|---|---|
| **Veri Büyüklüğü (`validate:data`)** | `41.899` lexeme · `3.683` kök · `7.192` word family (`15/15 PASS`, `0` mükerrer ID, `0` kırık kök/WF ref) |
| **Lehçe Dağılımı** | `KBD`: `30.929` · `COMMON`: `7.440` · `ADY`: `3.530` (`0` geçersiz dialect; Apazhev işaretli: `518`) |
| **POS Dağılımı** | `noun`: `19.516`, `verb`: `16.005`, `adj`: `2.661`, `adv`: `1.742`, `phrase`: `876`, `propn`: `441`, `interj`: `233`, `num`: `120`, `part`: `91`, `pron`: `71`, `prefix`: `41`, `adp`: `39`, `symbol`: `32`, `conj`: `31` (`0` boş/çakışma) |
| **Çeviri Temizliği (ADR-GOV-016)** | `TR/EN Kiril: 0` · `TR/EN Arapça: 0` · `RU Latin: 0` · `TR/EN/RU boş: 0` · `conceptId boş: 0` |
| **`TR == EN` & İngilizce Taraması** | `TR == EN: 96` (yalnızca geçerli uluslararası ortak sözcük/özel adlar) · `TR İngilizce A: 4` (tümü Türkçe `Kur'an`/`not`/`an` yanlış pozitifleri) · `TR İngilizce B: 0` |
| **Kürasyon & Zenginleştirme** | *Çerkes Alfabeleri (2015)* (`51` yeni `ADY` madde), `L-GHEY` anlam düzeltmesi, `families`/`roots`/`word_families`/`derivation.rootIds` ölü referans temizliği, `Synonyms Batch 21–32`, `Apasev Batch 1–4`, `Wiktionary IPA 590` & `AR` |
| **Yeni UI / Yönetişim Teslimatları** | `/sozluk/alfabe` (Çerkes Alfabeleri ve Sesletim Rehberi), `/admin/ceviri-denetimi` ve `ADR-GOV-016 v1–v3` panelleri, `GununKelimesi` birleşik havuzu |
| **Açık Veri Alanları (Bilinen Kapsam)** | `AR boş: 8.185` · `WF boş: 3.246` · `rootId boş (ham): 7.070` (native boş: `5.042`) |

> Detaylı oturum ve temizlik özeti: `docs/governance/reports/PROJE_DURUM_VE_TEMIZLIK_OZETI_2026-12-01.md`






