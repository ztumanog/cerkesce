# ADR_INDEX — Single Source of Truth

> Bu belge, tüm ADR'lerin tek otoritesidir.
> Son güncelleme: 2026-12-04

---
## ADR INDEX — Single Source of Truth (SSOT)

**Tarih:** 2026-12-04
**Versiyon:** v2.1
**Statü:** ✅ Aktif
**Strateji:** ADR-GOV-001

> **Bu dosya, tüm ADR kataloğunun tek doğruluk kaynağıdır (SSOT).**
> Dashboard, README ve Summary bu dosyadan türetilir.

---

## 📌 CANONICAL ↔ PHYSICAL EŞLEME

| Canonical | Başlık | Physical File | Durum | Faz |
|-----------|--------|---------------|-------|-----|
| ADR-0001 | Modüler Tip | `ADR-0001-MODULAR_TYPE_ARCHITECTURE.md` | Accepted | 1 |
| ADR-0002 | Çok Dilli Meaning | `ADR-0002-DOMAIN_MODEL_MEANING_GROUP.md` | Accepted | 1 |
| ADR-0003 | Repository Ayrışımı | `ADR-0003-ITRANSLATIONREPOSITORY_SEPARATION.md` | Accepted | 1 |
| ADR-0004 | Heterojen Normalizasyon | `ADR-0004-SERVER_ACTIONS_ASYNC_SAFETY.md` | Accepted | 1 |
| ADR-0005 | TranslationGroup | `ADR-0005-TRANSLATIONGROUP_STRATEGY.md` | Accepted | 2 |
| ADR-0006 | Cross Dictionary | `ADR-0006-CROSS_DICTIONARY_MATCHING.md` | Accepted | 2 |
| ADR-0007 | Repository Contract | `ADR-0007-TRANSLATIONREPOSITORY_CONTRACT.md` | Accepted | 2 |
| ADR-0008 | Meaning Representation | `ADR-0008-TRANSLATIONMEANING_REPRESENTATION.md` | Accepted | 2 |
| ADR-0009 | Concept Identity | `ADR-0009-CONCEPT_IDENTITY_STRATEGY.md` | Draft | 3 |
| ADR-0010 | Canonical Identity | `ADR-0015-TRANSLATIONENTRY_CANONICAL_IDENTITY.md` | Accepted | 2 |
| ADR-0011 | Phase 3-7 Freeze | `ADR-0016-Phase3-7-Dondurma-SUPERSEDED.md` | Superseded | 2 |
| ADR-0012 | Filter Flow | `ADR-P2-011-FILTER_FLOW_AUDIT.md` | Accepted | 2 |
| ADR-0017 | WordFamily Concept Mapping | `ADR-0017-WORDFAMILY-CONCEPT-MAPPING.md` | Accepted | 4 |
| ADR-0018 | WordFamilyResolver Scope Boundary | `ADR-0018-WORDFAMILYRESOLVER-SCOPE-BOUNDARY.md` | Accepted | 4 |
| ADR-0019 | GUP Etimology | `ADR-0019-GUP-ETIMOLOGY.md` | Accepted | 4 |
| ADR-0021 | Concept Repository | `ADR-0010-CONCEPT_REPOSITORY.md` | Accepted | 3 |
| ADR-0022 | Meaning Graph | `ADR-0011-MEANING_GRAPH_BOOTSTRAP.md` | Accepted | 3 |
| ADR-0023 | Verb Prefix Slot Grammar | `ADR-0023.md` | Accepted | 4 |
| ADR-0024 | Lemma Identity Rule (Model A) | `ADR-0024.md` | Accepted | 4 |
| ADR-0025 | Dialect Naming | `ADR-0025-DIALECT_NAMING_STANDARD.md` | Accepted | 4 |
| ADR-0026 | Search Response Contract & Lexeme Join | `ADR-0026-SEARCH_RESPONSE_CONTRACT.md` | Accepted | 4 |
| ADR-0030 | Discovery | `ADR-0012-REAL_KNOWLEDGE_DISCOVERY_ASSEMBLY.md` | Accepted | 5 |
| ADR-0031 | Query Semantic | `ADR-0013-QUERY_SEMANTIC_MAPPING.md` | Rejected | 5 |
| ADR-0032 | Network Projection | `ADR-0014-CONCEPT_NETWORK_PROJECTION.md` | Accepted | 5 |
| ADR-0040 | Morphological Root Taxonomy | `ADR-0040.md` | Accepted | 4 |
| ADR-0041 | Besleney Veri Kaynağı | `ADR-0041-BESLENEY_VERI_KAYNAGI.md` | Accepted (Backlog) | — |
| ADR-ONERI-001 | oneriler_literal_meaning Anlamsal Doğrulama | `ADR-ONERI-001-ONERI_ANLAM_DOGRULAMA.md` | Accepted | Linguistic |
| ADR-ROOT-001 | Root Taxonomy | `ADR-ROOT-001.md` | Accepted | 4 |
| ADR-ROOT-002 | Root WordFamily Unification | `ADR-ROOT-002-ROOT-WORDFAMILY-UNIFICATION.md` | Deferred | 4 |
| ADR-P4-001 | Phase 4 Activation | `ADR-P4-001-PHASE4_ACTIVATION.md` | Accepted | 4 |
| ADR-P5-000 | Phase 5 Unlock Approval | `ADR-P5-000-UNLOCK_APPROVAL.md` | Accepted | 5 |
| ADR-P5-001 | Phase 5 Charter | `ADR-P5-001-FAZ5_CHARTER.md` | Accepted | 5 |
| ADR-P5-001-REVIZE | Phase 5 Charter Revize | `ADR-P5-001-REVIZE.md` | Accepted | 5 |
| ADR-P7-001 | Phase 7 Completion Approval | `ADR-P7-001-PHASE_7_COMPLETION_APPROVAL.md` | Accepted | 7 |
| ADR-GOV-001 | Catalog Strategy | `ADR-GOV-001-CANONICAL_CATALOG_STRATEGY.md` | Accepted | — |
| ADR-GOV-002 | Supersession | `ADR-GOV-002-HISTORICAL_SUPERSESSION.md` | Accepted | — |
| ADR-GOV-003 | Phase Redefinition | `ADR-GOV-003-PHASE_REDEFINITION.md` | Accepted | — |
| ADR-GOV-004 | Phase Gate Modeli | `ADR-GOV-004-PHASE_GATE_MODEL.md` | Accepted | — |
| ADR-GOV-005 | Phase 6 Identity Decision | `ADR-GOV-005-PHASE_6_IDENTITY_DECISION.md` | Accepted | — |
| ADR-GOV-006 | Phase 2 Closure Decision | `ADR-GOV-006-PHASE_2_CLOSURE_DECISION.md` | Accepted | — |
| ADR-GOV-007 | Phase 8 Production Readiness | `ADR-GOV-007-PHASE_8_PRODUCTION_READINESS.md` | Proposed | 8.1 |
| ADR-GOV-008 | Phase 8 Scope Definition | `ADR-GOV-008-PHASE_8_SCOPE_DEFINITION.md` | Proposed | 8 |
| ADR-GOV-009 | Analytics Consumption Policy | `ADR-GOV-009-ANALYTICS_CONSUMPTION_POLICY.md` | Proposed | — |
| ADR-GOV-010 | Runtime Decision Authority | `ADR-GOV-010-RUNTIME_DECISION_AUTHORITY.md` | Proposed | — |
| ADR-GOV-011 | API Gateway Strategy | `ADR-GOV-011-API_GATEWAY_STRATEGY.md` | Proposed | 8.2 |
| ADR-GOV-012 | API Hosting Strategy | `ADR-GOV-012-API_HOSTING_STRATEGY.md` | Superseded | 8.5 |
| ADR-GOV-013 | Phase Program Closure Strategy | `ADR-GOV-013-PHASE_PROGRAM_CLOSURE.md` | Accepted | 15 |
| ADR-GOV-014 | Dialect Engine Authority | `ADR-GOV-014-DIALECT_ENGINE_AUTHORITY.md` | Accepted | — |
| ADR-GOV-015 | Canonical Concept Identifier Strategy | `ADR-GOV-015-CANONICAL_CONCEPT_IDENTIFIER_STRATEGY.md` | Accepted | 15 |
| ADR-GOV-016 | Linguistic Governance Center | `ADR-GOV-016-LINGUISTIC_GOVERNANCE_CENTER.md` | Implemented | Linguistic |
| ADR-GOV-017 | Historical Borrowing Stratification (`borrowed` vs `loanword`) | `ADR-GOV-017-HISTORICAL_BORROWING_STRATIFICATION.md` | Accepted | Linguistic |
| ADR-ROOTS-006 | Wiki Kalıntısı Temizliği (Faz A + Faz B) | `ADR-ROOTS-006-WIKI_KALINTISI_TEMIZLIGI.md` | Accepted (Closed) | Linguistic |
| ADR-ROOTS-007 | Sürdürülebilir `rootId` Politikası (Native vs `R-LOAN-*`) | `ADR-ROOTS-007-LOANWORD_VE_NATIVE_ROOT_POLITIKASI.md` | Accepted | Linguistic |
| ADR-P9-001 | Platform Intelligence Layer | `ADR-P9-001-PLATFORM_INTELLIGENCE.md` | Accepted | 9 |
| ADR-P10-001 | Platform Intelligence Automation | `ADR-P10-001-PLATFORM_INTELLIGENCE_AUTOMATION.md` | Accepted | 10 |
| ADR-P11-001 | Governance Intelligence | `ADR-P11-001-GOVERNANCE_INTELLIGENCE.md` | Accepted | 11 |
| ADR-P11-001-Completion | Phase 11 Completion Approval | `ADR-P11-001-PHASE_11_COMPLETION_APPROVAL.md` | Accepted | 11 |
| ADR-P12-001 | Autonomous Governance Support | `ADR-P12-001-AUTONOMOUS_GOVERNANCE_SUPPORT.md` | Accepted | 12 |
| ADR-P13-001 | Platform Knowledge & Learning | `ADR-P13-001-PLATFORM_KNOWLEDGE_LEARNING.md` | Accepted | 13 |

---

## 🗑️ SUPERSEDED

| Canonical | Başlık | Superseded By | Reason |
|-----------|--------|---------------|--------|

---

## 📊 İSTATİSTİKLER

| Kategori | Sayı |
|----------|------|
| **Toplam** | 47 |
| **Accepted** | 39 |
| **Draft** | 1 |
| **Proposed** | 6 |
| **Superseded** | 1 |
| **Deprecated** | 0 |

---

## 🔗 TÜREV BELGELER

| Belge | Kaynak |
|-------|--------|
| `README.md` | ADR_INDEX.md |
| `ADR_DECISIONS_SUMMARY.md` | ADR_INDEX.md |
| `ADR DASBOARD.md` | ADR_INDEX.md |
| `ADR_ENVANTER.md` | ADR_INDEX.md |

---

## SSOT DECLARATION (Single Source of Truth)

**Tarih:** 2026-10-02
**Karar:** Mimar onayi

Bu dosya, tum ADR katalogunun TEK RESMI KAYNAGIDIR.

### Kural

- Tum ADR'ler bu dosyada listelenir
- Canonical ↔ Physical eslemesi burada yapılir
- Yeni ADR eklenince bu dosya güncellenir
- ADR numaralandirma catismasi bu dosya ile onlenir

### Sorumluluk

- ADR_INDEX.md = Tek otorite
- Diger belgeler bu dosyadan turetilir
- ADR_DASHBOARD.md, ADR_ENVANTER.md, ADR_DECISIONS_SUMMARY.md bu dosyaya bağımlıdir

### Ihlal Durumunda

- ADR katalogu tutarsiz hale gelir
- Numaralandirma catismasi olusur
- Mimari kararlar kaybolur

**Bu kural gevsetilemez.**

**Imza:** Mimari Ekip
**Tarih:** 2026-10-02









## COMPLETION APPROVALS

| ADR | Baslik | Dosya | Durum | Faz |
|-----|--------|-------|-------|-----|
| ADR-P9-001-Completion | Phase 9 Completion Approval | `ADR-P9-001-PHASE_9_COMPLETION_APPROVAL.md` | Accepted | 9 |
| ADR-P10-001-Completion | Phase 10 Completion Approval | `ADR-P10-001-PHASE_10_COMPLETION_APPROVAL.md` | Accepted | 10 |
| ADR-P12-001-Completion | Phase 12 Completion Approval | `ADR-P12-001-PHASE_12_COMPLETION_APPROVAL.md` | Accepted | 12 |
| ADR-P13-001-Completion | Phase 13 Completion Approval | `ADR-P13-001-PHASE_13_COMPLETION_APPROVAL.md` | Accepted | 13 |
| ADR-P14-001 | Platform Ecosystem | `ADR-P14-001-PLATFORM_ECOSYSTEM.md` | Proposed | 14 |
| ADR-P15-001 | Platform Reliability | `ADR-P15-001-PLATFORM_RELIABILITY.md` | Proposed | 15 |


| ADR | Baslik | Dosya | Durum | Faz |
|-----|--------|-------|-------|-----|

## Politika Belgeleri

- ADR_NUMBERING_POLICY.md — ADR numaralandırma politikası

| ADR-LEX-002 | Concept Registry Freeze | `ADR-LEX-002-CONCEPT_REGISTRY_FREEZE.md` | Accepted | — |
| ADR-ROOTS-001 | Dangling Root Cleanup | `ADR-ROOTS-001-DANGLING_ROOT_CLEANUP.md` | Accepted | — |
| ADR-ROOTS-002 | Word Family Üyelik Semantiği | `ADR-ROOTS-002-WF_UYELIK_SEMANTIGI.md` | Superseded | — |
| ADR-ROOTS-003 | ConceptId Kurali | `ADR-ROOTS-003-CONCEPTID_KURALI.md` | Accepted | — |
| ADR-EXPRESS-001 | Express Bootstrap Emekliliği | `ADR-EXPRESS-001-EXPRESS_BOOTSTRAP_EMERLILIGI.md` | Accepted | — |
| ADR-AUTH-001 | Admin Rol Modeli ve Yetkilendirme | `ADR-AUTH-001-ADMIN-ROL-MODELI.md` | Accepted | — |
| ADR-GOV-018 | Single Source of Truth for WordFamily Synchronization | `ADR-GOV-018-word-family-ssot.md` | Accepted | — |
