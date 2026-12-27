# AG-DICT-TRANSLATION-CONCEPT-119-120 — Nihai Rapor

**Tarih:** 2026-12-28
**Başlangıç HEAD:** `0eafe1728a01ab91f58cf6d8850590ca588e096a` (`HEAD == origin/main`)
**Güvenli Yazma Altyapısı:** 118 (`canonicalSafeWriter`, `canonicalGitGuard`, `canonicalBatchApplier`, `scripts/canonical-safety.ts`)
**Sertifikalı Etiket:** `v1.0.0-data-certified` → `26757bbe3caf11bd5774400e226c9e9852c3a6ce` (değişmedi)
**M3 Canlı Entegrasyon:** **`NO-GO`** (korundu)

---

## 1. İncelenen Kayıt ve Alan Özeti

- **Toplam karar satırı:** **`13.817`** ([`AG_DICT_TRANSLATION_CONCEPT_119_120_DECISIONS.csv`](AG_DICT_TRANSLATION_CONCEPT_119_120_DECISIONS.csv)).
  - **Paket 119:** `5.072` bekleyen P2-A çakışma alanı.
  - **Paket 120:** `4.144` boş EN + `4.601` boş AR Concept alanı (`8.745`).
- **Toplam uygulanan `VERIFIED_FIX`:** **`388` kanonik alan** (`40` Lexeme çevirisi + `225` Concept EN + `123` Concept AR).
- **Kısa paket raporları:** [`AG_DICT_TRANSLATION_119_REPORT.md`](AG_DICT_TRANSLATION_119_REPORT.md) · [`AG_DICT_CONCEPT_120_REPORT.md`](AG_DICT_CONCEPT_120_REPORT.md).

---

## 2–5. Paket Karar ve HOLD Dağılımları

### Paket 119 (`5.072` alan)
| Karar | Adet | Açıklama |
|---|---:|---|
| `VERIFIED_FIX` | **`40`** | `27` EN (Rusça kısaltma sızıntısı) + `13` RU (`: см.` çapraz referans güdüğü) |
| `CANONICAL_CORRECT` | `290` | Kanonik alan geçerli/kaynakla uyumlu |
| `LEGACY_STALE` | `16` | Eski üst düzey alan kirli; kanonik korundu |
| `SENSE_CONFLICT` | `29` | Çelişen kaynak anlamları; bekletildi |
| `SOURCE_UNVERIFIED` | `1.085` | Kaynak doğrulaması yetersiz |
| `HOLD` | `3.612` | Kanıtsız / ayrıştırılamayan |

### Paket 120 (`8.745` alan)
| Dil | Başlangıç Boş | `VERIFIED_FIX` | Kalan HOLD | `P1` (Çoklu+Sözlük) | `P2` (Çoklu Oybirliği) | `P3` (Tek+Çapraz) | `P4` (Tek+Doğrudan) | `CONFLICT` | `LEXICAL_ONLY` | `NOT_FOUND` |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| **EN** | `4.144` | **`225`** | `3.919` | `117` | `24` | `33` | `51` | `1.419` | `1.004` | `1.496` |
| **AR** | `4.601` | **`123`** | `4.478` | `59` | `40` | `3` | `21` | `1.407` | `1.384` | `1.687` |

---

## 6. Kaynak Kanıtı Düzeyleri

| Paket | `CROSS_SOURCE` | `DIRECT_SOURCE` | `SENSE_MATCH` | `LEXICAL_ONLY` | `CONFLICT` | `NOT_FOUND` |
|---|---:|---:|---:|---:|---:|---:|
| **119** | `16` | `47` | `267` | `1.279` | `45` | `3.418` |
| **120 EN** | `130` | `71` | `24` | `1.004` | `1.419` | `1.496` |
| **120 AR** | `44` | `39` | `40` | `1.384` | `1.407` | `1.687` |

*(Yalnızca `CROSS_SOURCE`, `DIRECT_SOURCE` ve oybirlikli `SENSE_MATCH` kanıtlı `VERIFIED_FIX` kayıtları uygulandı; `LEXICAL_ONLY`, `CONFLICT` ve `NOT_FOUND` otomatik uygulanmadı.)*

---

## 7. Önce / Sonra Envanter ve SHA-256

| Gösterge | Önce (`0eafe172`) | Sonra (`3f5d1b30`) | Fark |
|---|---:|---:|---:|
| Lexeme | `48.906` | `48.906` | `0` |
| Concept | `17.882` | `17.882` | `0` |
| Concept EN dolu / boş | `13.738` / `4.144` | `13.963` / `3.919` | `+225` / `−225` |
| Concept AR dolu / boş | `13.281` / `4.601` | `13.404` / `4.478` | `+123` / `−123` |
| Root / WordFamily / Family | `4.671` / `7.949` / `7.949` | `4.671` / `7.949` / `7.949` | `0` |
| Morphemes V1 / V2 | `373` / `440` | `373` / `440` | `0` |

| Dosya | Önce SHA-256 | Sonra SHA-256 |
|---|---|---|
| `public/data/linguistic/lexemes.json` | `FD433356456E897FFEBC0A9DECB3FC68B154F85B91D9A42A5A3B0B5782857D68` | `5A9673C02484C32A8BEAEEF47F938B0C703BFD6E44F2DC8961A46292AEAF3D07` |
| `public/data/linguistic/concepts.json` | `2D27212749DB6DB5809F0FA7123AEDF829A6752727CDAE39D2DDF53FC64C297D` | `28F2D1627BDC554156EE64829CF61956C2925A3913AE47AF3DF5B7AEE45273DE` |
| Diğer `9/9` korunan dosya (`concept-tr.json`, `roots.json`, `word_families.json`, `families.json`, `morphemes.json`, `morphemes_v2.json`, `morpheme_sources.json`, `public/data/dictionaries.json`, `src/data/dictionaries.json`) | — | **`9/9 UNCHANGED`** |

---

## 8–10. Commit Haritası, Push Durumu ve Doğrulama

| Sıra | Parti | Alan | Commit SHA | Push |
|---:|---|---:|---|---|
| 1 | `119-B1` | `40` | `173baec72bbeeb81a9083811a3c01b8d92fce456` | fast-forward `origin/main` |
| 2 | `120-EN-B1` | `50` | `5fd2c7729373ad7578d44a27f14838743c04783f` | fast-forward `origin/main` |
| 3 | `120-EN-B2` | `50` | `29514ff00f9731051a6203c5c9d529fd9a2d7fc8` | fast-forward `origin/main` |
| 4 | `120-EN-B3` | `50` | `1fd86d6d4504ed2eca06d7fafe3b82bfe4278cfd` | fast-forward `origin/main` |
| 5 | `120-EN-B4` | `50` | `9341f23f0a2ac390b724454683ae415d48f7247f` | fast-forward `origin/main` |
| 6 | `120-EN-B5` | `25` | `a7a85cfbb3e0ca4ca83dd2224690c6b91030b22c` | fast-forward `origin/main` |
| 7 | `120-AR-B1` | `50` | `73af81d2dca9a23ba994ea7a6089e5ab8028dca3` | fast-forward `origin/main` |
| 8 | `120-AR-B2` | `36` | `19d756b66e598fc208df9078118539eec2c099eb` | fast-forward `origin/main` |
| 9 | `120-AR-B3` | `37` | `3f5d1b30f15b9766424a8a632141e7ef7fe7e412` | fast-forward `origin/main` |

- Regresyon testi: [`src/tests/governance/TranslationConcept119120.test.ts`](../../../src/tests/governance/TranslationConcept119120.test.ts) (`5/5 PASS`).
- Başka ajanlara ait `src/components/Footer.tsx`, `output/`, `scripts/build_circassian_corpus_index.py`, `scripts/ocr_all_circassian_pdfs.py`, `scripts/search_circassian_corpus.py` ve izlenmeyen `100/102/MSD7` belgelerine dokunulmadı ve stage edilmedi.
- Nihai kapı sonuçları (`tsc`, `validate:data`, `test:cert`, commit sonrası tam Vitest, `build`, `git diff --check`) teslim özetinde raporlanır.
