# AG-DICT-ADY-MORPH-EVIDENCE-031 — Test ve Güvenlik Kapısı Sonuçları

**Durum:** **`CLOSED`** (2026-12-26)
**Doğrulanan Kod/Veri Commit:** `1db4fec652eb33c58d64832075814979fd50306c` (Batch 1: `d9a7f0d673a7d403b3045cd2c93686d759c122af`, Akademik Ek: `fc4808eea3e49c05b6e8eb970ee9bdb313a40d93`)
**Başlangıç HEAD:** `c004d1c6a0d87abf2f91c706cb1b1801700c5acc`

---

## 1. Nihai Altı Zorunlu Doğrulama Kapısı (Kapanış Koşusu)

| # | Kapı | Komut | Sonuç | Ayrıntı |
|---:|---|---|---|---|
| 1 | Governance Raporları | `npm run report:governance` | **PASS** | Çıkış kodu `0`; 6 `public/admin-reports/*.json` raporu güncellendi *(commit dışı bırakıldı)* |
| 2 | Kanonik Veri Doğrulama | `npm run validate:data` | **PASS** | **57/57** kontrol geçti (`48.729` lexeme, `4.673` root, `0` sapma) |
| 3 | TypeScript | `npx tsc --noEmit` | **PASS** | **0** hata |
| 4 | Sertifikasyon Testleri | `npm run test:cert` | **PASS** | **23/23 dosya, 103/103 test** (`8.82s`) |
| 5 | Tam Vitest Paketi | `npx vitest run` | **PASS** | **272/272 dosya, 1.558/1.558 test** (`186.01s`, **0 hata**) |
| 6 | Üretim Derlemesi | `npm run build` | **PASS** | Next.js 16.4.6 (Turbopack), **64/64** statik sayfa üretildi |

### Kalıcı Regresyon Testi
- `src/tests/domain/linguistic/MorphemeV2.adyEvidence031.test.ts` (**5/5 PASS**)
  - 3 yeni ADY morfeminin `CONFIRMED` / `V2_ONLY` / `adyghe` çözümlemesi ve `>= 2` bağımsız kaynak doğrulaması
  - `validateDerivationMorphemeIds` ile ADY/KBD lehçe izolasyonu (`KBD` için `3` `DIALECT_MISMATCH`)
  - 6 zenginleştirilmiş kaydın `both` kapsamı, `dialectEquivalents.adyghe` doluluğu ve `KUMAKHOV_1989` s. 73 `verified_page` korunumu
  - Homonim ayrımı (`M-FE-BEN-ADY` önek vs `M-FE` sonek; `M-MA-3SG-ADY` `ма-` vs `M-ME` `мэ-`)
  - V1 `373` dondurması, `0` mükerrer `CONFIRMED` ID, `R-GE` `HOLD`, `14 PROPOSED` ve çalışma zamanı izolasyonu (`NO-GO`)

---

## 2. Güvenlik ve Bütünlük Kanıtları

| Kontrol | Değer | Hedef | Durum |
|---|---|---|---|
| V1 `morphemes.json` SHA-256 (başlangıç) | `a5f976fdad550aac1b31102b2582451c554cec08fa36696a344f7a094beb9b3c` | Değişmez | **PASS** |
| V1 `morphemes.json` SHA-256 (kapanış) | `a5f976fdad550aac1b31102b2582451c554cec08fa36696a344f7a094beb9b3c` | Birebir aynı | **PASS** |
| V2 `morphemes_v2.json` SHA-256 (başlangıç) | `430df957ee7c806e401d3969062efa62aeac52976f314b4c4c8fea9cdec9b6f4` | — | Kayıtlı |
| V2 `morphemes_v2.json` SHA-256 (Batch 1) | `91646a3578e64d0c7c800400c58091ae5cbef357c5469e2aa81855fb84e47714` | — | `d9a7f0d6` |
| V2 `morphemes_v2.json` SHA-256 (kapanış) | `6199bc1ca2b35e3c2dfc6a82934daa2eb2b55f2376e1381feb60737a00dcd277` | — | `1db4fec6` |
| Sertifikalı etiket `v1.0.0-data-certified` | `26757bbe3caf11bd5774400e226c9e9852c3a6ce` | Değişmez | **PASS** |
| Kırık `derivation.morphemeIds` (48.729 lexeme) | `0` | `0` | **PASS** |
| Mükerrer V2 `CONFIRMED` morfem ID | `0` | `0` | **PASS** |
| V1 envanter değişikliği | `0` | `0` | **PASS** |
| İzinsiz kanonik değişiklik | `0` | `0` | **PASS** |
| 453 ↔ 104 CSV tutarlılık ve tekilleştirme | PASS (`finalize_031_consistency.py`) | Δ = 0 | **PASS** |
| M3 canlı entegrasyonu | **`NO-GO`** | `NO-GO` | **PASS** |

---

## 3. Paralel Oturum İzolasyonu ve Yedekler

- Paralel oturum dosyaları (`.gitignore`, `app/admin/curation/{CurationShell,layout}.tsx`, `app/admin/{AdminShell,layout}.tsx`, `public/admin-reports/*.json`, `public/data/linguistic/audit_log.jsonl`, `src/components/layout/UnifiedHeader.tsx`, `docs/MSD7_Review5_Karar_Eki.docx`, `docs/governance/reports/GRAPH_001F_*`, `docs/governance/reports/MORPHEME_*`, `docs/governance/reports/TASK_MORPHEME_*`) değiştirilmedi, stage edilmedi ve commit'e alınmadı.
- Yedek dosyaları:
  - `storage/backups/ag_dict_ady_morph_evidence_031/morphemes_v2.pre031.json.gz`
  - `storage/backups/ag_dict_ady_morph_evidence_031/morphemes_v2.pre031_batch2.json.gz`
  - `storage/backups/ag_dict_ady_morph_evidence_031/sha256.txt`
