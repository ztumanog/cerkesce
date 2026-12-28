# AG-DICT-133 — Adığece ve Kabardeyce Morfoloji Motoru Tamamlama Raporu

**Tarih:** 2026-12-28
**Durum:** CLOSED / PUSHED
**Kanonik Veri Değişikliği:** `0` (`lexemes.json`, `roots.json`, `word_families.json`, `concepts.json` değiştirilmedi)
**M3 Canlı Entegrasyon:** `NO-GO` (korundu)

## 1. Teslim Edilen Commit'ler

| Commit | İçerik |
|---|---|
| `d0110e73` | `src/domain/morphology/utils/phonology.ts` (`generateStemAlternationCandidates`, `detectOrthographicDialect`) ve `src/domain/morphology/MorphologyEvidence.ts` (`ConfidenceLevel`, `DetectedDialect`, `MorphologyEvidenceItem`, `SOURCE_REFS`, `toConfidenceLevel`) |
| `825e4a9b` | `VerbPrefixDecompiler.ts`, `VerbSuffixDecompiler.ts`, `PossessiveParser.ts`, `NominalDerivationDecompiler.ts`, `NounCaseParser.ts`, `MorphemeParser.ts` ADY/KBD kural tamamlaması ve kaynak/lehçe atıfları |
| `c0497d66` | `MorphologyAnalyzer.ts` doğrulama kapıları (`-гъуай/-гъошӀу/-пӀэ/-гъуэ/-агъ`, dinamik şimdiki zaman koruması, anti-hallucination `UNVERIFIED` / `0.35` güven / mükerrer kök onarımı, yapılandırılmış `evidence`), `app/api/morphology/analyze/route.ts`, `app/sozluk/morphology/page.tsx`, `src/tests/morphology/AdyKbdMorphologyEngine133.test.ts` (16/16 PASS) |
| `444fb837` | `VerbSuffixDecompiler.ts` düzeltmesi (`-щтэп → -щт + -эп` bölünmesi ve koşulsuz `лъэшъу/лъэф` kök sonu koruması) |

## 2. Doğrulama Kapıları

| Kapı | Sonuç |
|---|---|
| `AdyKbdMorphologyEngine133.test.ts` | **16/16 PASS** |
| Tüm morfoloji test paketleri | **39/39 dosya (422/422 PASS)** |
| `npm run test:cert -- --maxWorkers=2` | **23/23 dosya (103/103 PASS)** |
| `npx tsc --noEmit` | **0 hata** |
| `npm run lint` | **0 hata** (31 mevcut uyarı) |
| `npm run build` | **65/65 statik sayfa PASS** |

## 3. Kapsam ve Koruma Notları

- `NounCaseParser.ts` içinde `дахэу -> дахэ + у` (`AG-DICT-129`) ve `адыгэбзэу -> адыгэбзэ + у` (`CompoundDecompiler`) ile çakışan `'эу'` kuralı çıkarıldı; ADY `-эу` `MorphemeParser.ts` içinde korundu.
- `MorphologyAnalyzer.ts` içinde nominal `-щ` (`созрэщ`) ile çekimli fiil `-къым` (`сыхущӀыхьэркъым`) ayrımı `hasExclusiveVerbSuffix` ile güvence altına alındı.
- Kanonik veri ve `v1.0.0-data-certified` etiketi (`26757bbe3caf11bd5774400e226c9e9852c3a6ce`) dokunulmadan bırakıldı.
