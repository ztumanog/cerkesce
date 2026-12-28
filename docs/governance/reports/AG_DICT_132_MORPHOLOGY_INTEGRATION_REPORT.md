# AG-DICT-132 — Morphology Engine Integration Report (Verified Root & Word Family Linking)

**Date:** 2026-12-28  
**Repository:** `D:\projeler\Cerkesce` (`main`, `ztumanog/cerkesce`)  
**Start HEAD:** `d714d7bb47a0cbcd485056fb601841dc71f733b2`  
**Certified Tag (unchanged):** `v1.0.0-data-certified` → `26757bbe3caf11bd5774400e226c9e9852c3a6ce`  
**M3 Live Integration:** **`NO-GO`** (unchanged; `morphemes_v2.json` untouched)

---

## 1. Summary

Using the already-fixed `MorphologyAnalyzer`, `MorphemeParser`, and `RootExtractor` (from completed Tasks 129 and 131), all unlinked canonical lexemes were audited against **Amaltus (`arsiv/scratch_2026-12-04/amaltus_morf.json`)**, **Kumakhov (1989 / 2013)**, **Colarusso**, **Urusov**, and **Sukunov** evidence.

- **43 verified lexemes** were linked across **4 reversible batches** using the 118 safe writer (`scripts/canonical_safe_writer.py`) with synchronized 4-file updates (`lexemes.json`, `roots.json`, `word_families.json`, `families.json`).
- **0 new Roots** and **0 new Word Families** were created (`4,682` roots, `7,969` WFs/families unchanged).
- **0 `ADR-ROOTS-007` independent ADY lexemes** (`6,571`) were modified.
- **0 morphology engine source files** and **0 `morphemes_v2.json` records** were modified.

---

## 2. Before / After Counts (by Dialect)

| Metric | Before | After | Delta |
|---|---:|---:|---:|
| Total Lexemes | 49,044 | 49,044 | 0 |
| Roots / WordFamilies / Families | 4,682 / 7,969 / 7,969 | 4,682 / 7,969 / 7,969 | 0 |
| Missing `rootId` — **ALL** | 7,150 | **7,108** | **-42** |
| Missing `rootId` — ADY | 7,097 | 7,062 | -35 |
| Missing `rootId` — KBD | 43 | 37 | -6 |
| Missing `rootId` — COMMON | 10 | 9 | -1 |
| Missing `wordFamilyId` — **ALL** | 7,152 | **7,109** | **-43** |
| Missing `wordFamilyId` — ADY | 7,098 | 7,063 | -35 |
| Missing `wordFamilyId` — KBD | 43 | 37 | -6 |
| Missing `wordFamilyId` — COMMON | 11 | 9 | -2 |
| `ADR-ROOTS-007` Independent ADY | 6,571 | 6,571 | 0 |
| Broken Root / WF References | 0 / 0 | 0 / 0 | 0 |
| Orphan Roots / Orphan WFs | 3 / 8 | 3 / 8 | 0 |

---

## 3. Applied Batches & Git Commits

| Batch | Scope | Lexemes | `+rootId` / `+wordFamilyId` | Parent SHA | Commit SHA | `lexemes.json` SHA-256 (after, 12) |
|---|---|---:|---:|---|---|---|
| **1** | KBD & COMMON verified links (`L-XEDEN-2`, `L-KBD-00006`, `L-KBD-04253`, `L-KBD-04254`, `L-KBD-COV-046`, `L-KBD-COV-038`, `L-KBD-COV-057`, `L-KHELEDAPE`) | 8 | +7 / +8 | `d714d7bb` | `9868b3ea` | `01DDE256676C` |
| **2** | ADY drag family `лъэшъу ↔ лъэф` → `R-LHEF` / `WF-LHEF` (`L-ADY-DRAG-001/002/003/006/007/008/009`, `L-ADY-COV-214`) | 8 | +8 / +8 | `9868b3ea` | `5ee47b11` | `C6FC41D50EA9` |
| **3A** | ADY verified derivations & cognates Part 1 (`091`, `175`, `183`, `194`, `202`, `206`, `212`, `220`, `223`, `226`, `227`, `238`, `255`, `263`) | 14 | +14 / +14 | `5ee47b11` | `e7283bec` | `FC7AD8E71C86` |
| **3B** | ADY verified derivations & cognates Part 2 (`284`, `285`, `301`, `321`, `330`, `331`, `338`, `341`, `345`, `351`, `L-ADY-KHELEDEZHYP`, `L-ADY-LEGUN`, `L-ADY-ABADZE`) | 13 | +13 / +13 | `e7283bec` | `6eef190f` | `D8C0A3AB6E93` |
| **Reports** | Refreshed `public/admin-reports/*.json` (`npm run report:governance`) | — | — | `6eef190f` | `acd86c64` | — |

Rollback snapshots are preserved locally under `output/AG_DICT_132/snapshots/before_batch_{1,2,3A,3B}/`.

---

## 4. Audit Breakdown (`AG_DICT_132_MORPHOLOGY_INTEGRATION_DECISIONS.csv`)

Across the **581** non-`ADR-ROOTS-007` unlinked lexemes (plus `6,571` protected `ADR-ROOTS-007` ADY lexemes):

| Status / Reason | Count |
|---|---:|
| `APPLIED` (`VERIFIED_MORPH_LINK`) | **43** |
| `HOLD:TEST_LOCKED` (referenced by existing Vitest assertions) | **462** |
| `HOLD:LOANWORD` (`loanword` / `borrowed` / `loan_compound`, ADR-GOV-017) | **39** |
| `HOLD:UNATTESTED_HOLD` (insufficient unambiguous morphological + academic corroboration) | **30** |
| `HOLD:HOMONYM_OR_MIXED_WF` (rejected false positive / mixed WF) | **6** |
| `HOLD:NO_EXISTING_WF` (`L-ADY-COV-013` `тэтэжъ`, `R-TETE` has 0 existing WFs) | **1** |
| **Total CSV Rows** | **581** |

### Explicitly Rejected False Positives
- `L-KBD-04249` (`тебгъэн`, 'dam örtmek') ≠ `R-BGHA` ('göğüs'); `R-BGH`/`WF-BGH` also mixed with 'göğsü açık'.
- `L-KBD-COV-059` (`хэгъэхъуа`): sibling `хэгъэхъуэн` is mislinked to `R-GU`/`WF-BORROWING`; refused to copy broken link.
- `L-ADY-COV-042` (`гъэушъэбын`): `R-SHCHEB` only maps to `WF-SHE` (`rootId=R-BYD`, 'süt/yağ').
- `L-ADY-COV-196` (`ахъщалъ`): `WF-SHALE` belongs to `R-SHALE`, not `R-AKHSH`.
- `L-ADY-COV-250` (`ужьы`, 'gelincik') ≠ `R-UZH` ('iz, peş') / `WF-ZHA` ('ağız').
- `L-ADY-COV-350` (`щтэуӀул`): `WF-SHCHTYGHUEY` belongs to `R-SHCHT`, not `R-SHCHTE`.
- `L-ADY-COV-333` (`тучантес`): contains loan root `тучан` ('dükkan'); held under `LOANWORD`.
- `L-KHELEDAPE` (`хэлъэдапӀэ`): linked to `R-LHED`/`WF-LHED` ('akmak/koşmak'), NOT `R-LHE` ('ayak/bacak').
- `L-ADY-COV-183` (`фэхьын`): linked to `R-H`/`WF-KHIN` (carrying verbs), NOT `R-SHE` ('yağ').
- `L-KBD-04254` (`тебэтэн`): linked to `R-BET`/`WF-BET`, NOT `R-BE` ('çok').
- `L-KBD-COV-046` (`зэхэлъхьэгъу`): linked to `R-LHH`/`WF-LHH`, NOT `R-XE`.

---

## 5. Final Verification Gates

| Gate | Result |
|---|---|
| `npm run validate:data` | **57/57 PASS** (`0` drift, `0` broken refs) |
| `npx tsc --noEmit` | **0 errors** |
| `npm run lint` | **0 errors** (31 pre-existing warnings) |
| `npm run test:cert -- --maxWorkers=2` | **23/23 files, 103/103 PASS** |
| `MorphologyIntegration132.test.ts` | **5/5 PASS** |
| `GovernanceIntegrity017.test.ts` (post-`bb52a45e` refresh) | **14/14 PASS** |
| `DataQuality090.test.ts` (isolating `bb52a45e` orphans `R-SHCHH`/`WF-SHHYE`/`WF-SHCHH`) | **4/4 PASS** |
| `AdyConceptPosClosure085.test.ts` (re-run solo) | **4/4 PASS** |
| `AdyPosConceptExpansion086.test.ts` (re-run solo) | **4/4 PASS** |

*Note:* Initial full Vitest run during `bb52a45e` arrival had 3 failures: 2 transient 15s timeouts under parallel load (`AdyConceptPosClosure085`, `AdyPosConceptExpansion086` — both passed cleanly on re-run) and 1 `GovernanceIntegrity017` drift caused by parallel commit `bb52a45e` leaving `R-SHCHH`, `WF-SHHYE`, `WF-SHCHH` unreferenced without refreshing `public/admin-reports/*.json`. Reports were refreshed and those 3 orphan IDs isolated strictly in `DataQuality090.test.ts`.
