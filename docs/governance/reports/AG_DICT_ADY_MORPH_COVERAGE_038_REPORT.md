# AG-DICT-ADY-MORPH-COVERAGE-038 — ADY Morfem Kapsamı ve Türetim Bağlantısı Raporu

**Tarih:** 2026-12-26
**Görev:** `AG-DICT-ADY-MORPH-COVERAGE-038` (`AG-DICT-SEQUENTIAL-037-041` kapsamında 2. görev)
**Durum:** **CLOSED**
**Kanonik Değişiklik:** `public/data/linguistic/lexemes.json` (`15` ADY `derivation.morphemeIds` bağlantısı)
**M3 V1 Freeze (`morphemes.json`, 373):** Değiştirilmedi (`a5f976fdad550aac1b31102b2582451c554cec08fa36696a344f7a094beb9b3c`)
**M3 V2 (`morphemes_v2.json`, 387):** Değiştirilmedi (`6199bc1ca2b35e3c2dfc6a82934daa2eb2b55f2376e1381feb60737a00dcd277`)
**M3 Canlı Entegrasyonu:** **NO-GO** (değiştirilmedi)

---

## 1. M3 V2 ADY Morfem Envanteri ve Kapsam Ölçümü

Task 031 ve 035 araştırmaları tekrarlanmadan ve 029'daki `9.451` HIGH aday otomatik uygulanmadan, `morphemes_v2.json` içindeki `109` ADY-uyumlu `CONFIRMED` morfem (`10 adyghe + 99 both`) `m3_reference_contract.md`'nin 8 bağlayıcı kuralına göre ölçüldü:

| Ölçüt | Önce | Sonra | Not |
|---|---:|---:|---|
| ADY-uyumlu `CONFIRMED` (`adyghe + both`) | 109 | 109 | `99 both + 10 adyghe` |
| V1 uyumlu (`morphemes.json` içinde mevcut) | 105 | 105 | `4` V2-only (`M-MY-NEG`, `M-SHWO-2PL-ADY`, `M-MA-3SG-ADY`, `M-FE-BEN-ADY`) bağlanmadı |
| Bağlı ek (`prefix`/`suffix`/`infix`, `free` değil) | 57 | 57 | `43 unspecified` ve `5 free` kök/serbest sözcük bağlanmadı |
| Toplam `canonicalMorphemeLinkedLexemes` | 1 | **16** | `+15` (`1 KBD L-BZAGUE + 15 ADY`) |
| ADY `derivation.morphemeIds` bağlantılı | 0 | **15** | `9.292` ADY lexeme içinde `%0,00 → %0,16` |
| `invalidDerivationLinks` / `brokenMorphemeRefs` | 0 / 0 | **0 / 0** | Sıfır sözleşme ihlali |

---

## 2. Uygulanan 15 Kanıtlı ADY Bağlantısı

Yalnızca `CONFIRMED`, **hem V1 hem V2'de mevcut**, `dialectScope ∈ {'adyghe', 'both'}`, bağlı ek (`prefix`/`suffix`), test-kilitli olmayan ve taban ADY sözcüğü + anlamsal işlev örtüşmesi doğrulanmış kayıtlar bağlandı:

| Morfem ID | Ek (ADY) | İşlev / Kural | Uygulanan |
|---|---|---|---:|
| `M-GA` | `гъэ-` | Ettirgen (`prefix_causative`, ortak `rootId` zorunlu) | **6** |
| `M-SHXUE` | `-шхо` / `-шху` | Büyütme (`suffix_augmentative`) | **5** |
| `M-C1YQ1U` | `-цӀыкӀу` | Küçültme (`suffix_diminutive`) | **3** |
| `M-ZHYEY` | `-жъый` | Küçültme (`suffix_diminutive`) | **1** |
| **Toplam** | — | — | **15** |

Örnekler:
- `L-GHEPSHTEN` (`гъэпщтэн`) = `гъэ- + [пщтэн]` (`M-GA`, kaynatmak ← kaynamak)
- `L-GHEPYTEN` (`гъэпытэн`) = `гъэ- + [пытэн]` (`M-GA`, sağlamlaştırmak ← kavileşmek)
- `L-VERIFIED-01388` (`гъэунэзэн`) = `гъэ- + [унэзэн]` (`M-GA`, başını döndürmek ← başı dönmek)
- `L-VERIFIED-01409` (`гъэфэбэжьын`) = `гъэ- + [фэбэжьын]` (`M-GA`, tekrar ısıtmak ← yeniden ısınmak)
- `L-GISHEV-014` (`гъэлъыхъожьын`) = `гъэ- + [лъыхъожьын]` (`M-GA`, RU: *"каузатив к хуэжэн II"*)
- `L-ADY-COV-090` (`гъэгумэкӀын`) = `гъэ- + [гумэкӀын]` (`M-GA`, endişelendirmek ← endişelenmek)
- `L-MEHANESHXO` (`мэхьанэшхо`) = `[мэхьанэ] + -шхо` (`M-SHXUE`, büyük anlam ← anlam)
- `L-AUTO-00039` (`гъунджэшху`) = `[гъундж] + -шху` (`M-SHXUE`, büyük ayna ← ayna)
- `L-ADY-M80-1210` (`пэшхо`), `L-ADY-S81-0349` (`инышхо`), `L-ADY-T87-024` (`нэшхо`) (`M-SHXUE`)
- `L-K-ELETS-YK-U` (`кӀэлэцӀыкӀу`), `L-BZYUTS-YK-U` (`бзыуцӀыкӀу`), `L-MEZTS1YK1U` (`мэзцӀыкӀу`) (`M-C1YQ1U`)
- `L-ADY-COV-031` (`бзэгужъый`) = `[бзэгу] + -жъый` (`M-ZHYEY`, küçük dil ← dil)

*(Not: İnceleme sırasında `L-GISHEV-043` `лъыхъожьын` taban kaydının üzerinde ettirgen anlamın kopyalanmış olduğu fark edildi ve Görev 039 denetimine aktarıldı.)*

---

## 3. REVIEW / HOLD Kuyruğu ve Doğrulama

- Uygulanan: `storage/ag_dict_ady_morph_038/ady_morph_038_applied.csv` (**15** satır)
- REVIEW/HOLD: `storage/ag_dict_ady_morph_038/ady_morph_038_review_hold.csv` (**112** satır: `87 M-GA_NO_SAME_ROOT`, `3 M-GA_GLOSS_NOT_TRANSPARENT`, `4 M-SHXUE_GLOSS_NOT_TRANSPARENT`, `3 M-SHXUE_NO_SEMANTIC_OVERLAP`, `14 M-ZHYEY_GLOSS_NOT_TRANSPARENT`, `1 M-ZHYEY_NO_SEMANTIC_OVERLAP`)
- Yedek: `storage/backups/ag_dict_seq_037_041/pre_038/lexemes.json.gz`
- **Doğrulama kapıları:**
  - `npm run report:governance`: **PASS** (`totalStructuralErrors: 0`, `invalidDerivationLinks: 0`, `brokenMorphemeRefs: 0`)
  - `npm run validate:data`: **57/57 PASS**
  - `npx tsc --noEmit`: **0 hata**
  - `npm run test:cert`: **23/23 dosya, 103/103 PASS**
  - Hedefli Vitest (`MorphemeReferenceContract030`, `MorphemeV2` × 4, `DataHealth032`, `GovernanceIntegrity017`): **7/7 dosya, 76/76 PASS**
  - M3 V1 & V2 SHA-256: **birebir aynı**
