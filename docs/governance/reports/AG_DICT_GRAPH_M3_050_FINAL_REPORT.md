# AG-DICT-GRAPH-M3-RESOLUTION-050 — Nihai Kapanış Raporu

**Tarih:** 2026-12-26
**Dal:** `main`
**Görev:** `AG-DICT-GRAPH-M3-RESOLUTION-050`
**Durum:** **CLOSED — TÜM 6 DOĞRULAMA KAPISI PASS**
**M3 Canlı Entegrasyonu:** **NO-GO** (kesin olarak korundu)

---

## 1. GRAPH-001F (`Seçenek A`) Kararı ve `656` → `657` Kenar Durumu

- **Karar:** **GO — Seçenek A kontrollü ve geri alınabilir olarak uygulandı.**
- **Kapsam:** `scripts/task_graph_001f_apply.py:kenar_fazi()` tanımıyla eşleşen **`657`** canlı `2_KARANTINA` kenarı (`601 morfolojik + 56 anatomik`, `303` lexeme) `public/data/linguistic/lexemes.json` `relatedConcepts` alanından ayrıldı ve `storage/_archive/graph_001f_option_a_2_karantina_050.json` içine tam kanıt metadata'sıyla arşivlendi.
- **Sıfır veri kaybı:** 303 lexeme'in **tamamında (`0` eksik)** hem `rootId` hem `wordFamilyId` `roots.json`/`word_families.json` katmanında zaten mevcuttur.
- **Korunan kenarlar:** **`1.532`** (`868` düz `THEMATIC_ONLY`, `379` `REVIEW_REQUIRED`, `269` `SEMANTIC_CONFIRMED`, `16` `OUT_OF_SCOPE_REVIEW`). Hiçbir `conceptId` değiştirilmedi; yeni kenar üretilmedi; WP 048'in `13` yapısal düzeltmesi tekrarlanmadı.

---

## 2. İki HIGH M3 Riskinin Önce / Sonra Durumu

| Risk | Dosya | Önce | Sonra |
|---|---|---|---|
| **HIGH #1** | `src/domain/linguistic/InflectionHandler.ts` | V2-only/eksik morfemler sessizce düşürülüyordu; `PROPOSED`/`HOLD`/`DIALECT_MISMATCH` denetimi yoktu | Opsiyonel `unresolvedMorphemeIds[]`, `contractIssues[]`, `referenceRegistry`, `auditMorphemeIds()` ve bellek-içi `withV2ReadOnlyAdapter()` eklendi; `morphemes_v2.json` doğrudan import edilmedi |
| **HIGH #2** | `scripts/build_morphemes_v2.mjs` | Her çalışmada mevcut kürasyonlu `morphemes_v2.json` (`387`) üzerine yazılıyordu | Varsayılan kip **`DRY_RUN`** (`0` disk yazımı); `--write` için **`--allow-overwrite-curated` + eşleşen `--expected-existing-sha256`** çift kilidi zorunlu kılındı; `--out=<path>` eklendi |

---

## 3. Değişen Dosyalar ve Commit SHA Haritası

| İş Paketi | Commit SHA | Değişen Dosyalar |
|---|---|---|
| **WP A** (`GRAPH-001F` Seçenek A) | `1dc899f9` | `public/data/linguistic/lexemes.json`, `docs/governance/reports/AG_DICT_GRAPH_OPTION_A_050_REPORT.md` |
| **WP B** (M3 Tüketici Güvenliği) | `5f1a2376` | `src/domain/linguistic/InflectionHandler.ts`, `scripts/build_morphemes_v2.mjs`, `src/tests/domain/linguistic/M3ConsumerSafety050.test.ts`, `docs/governance/reports/AG_DICT_M3_CONSUMER_SAFETY_050_REPORT.md` |
| **Final** (Test + Final Rapor) | *bu raporun commit'i (HEAD)* | `docs/governance/reports/AG_DICT_GRAPH_M3_050_TEST_RESULTS.md`, `docs/governance/reports/AG_DICT_GRAPH_M3_050_FINAL_REPORT.md`, `public/admin-reports/data-health.json` |

---

## 4. Test Sonuçları, Bütünlük ve Push Durumu

- `npm run report:governance`: **PASS** (`"gitCommit": "5f1a2376"`, `totalStructuralErrors: 0`)
- `npm run validate:data`: **57/57 PASS**
- `npx tsc --noEmit`: **0 hata**
- `npm run test:cert`: **23/23 dosya, 103/103 PASS**
- `npx vitest run`: **274/274 dosya, 1.578/1.578 PASS** (`116,35s`)
- `npm run build`: **PASS — 64/64 statik sayfa**
- **M3 V1** (`morphemes.json`, `373`): `A5F976FD...` *(değişmedi)* · **M3 V2** (`morphemes_v2.json`, `387`): `6199BC1C...` *(değişmedi)*
- **Sertifikalı etiket `v1.0.0-data-certified`:** `26757bbe3caf11bd5774400e226c9e9852c3a6ce` *(değişmedi)*
- **Push durumu:** Tüm 6 kapı %100 PASS olduğundan commit sonrası normal fast-forward `git push origin main` uygulanır ve `HEAD == origin/main` eşitliği son özette doğrulanır.

---

## 5. Kalan Mimari Engeller (`M3 NO-GO`)

1. `14 PROPOSED` kimlik ve `R-GE` (`HOLD`) uzman onayı.
2. `scripts/validate-linguistic.mjs` içinde V2 şema, kimlik ve referans kapılarının eklenmesi.
3. `scripts/sync-satellite-indexes.mjs:205,231` V1 yazma yolunun dondurulması veya V2'ye taşınması.
4. `src/domain/morphology/LemmaBuilderV2.ts:401` çifte `MorphemeParser` birleştirmesi ve `VerbPrefixDecompiler` eşdeğerlik paketi.
5. `GRAPH-001F` kalan `868` düz `THEMATIC_ONLY`, `379` `REVIEW_REQUIRED`, `269` `SEMANTIC_CONFIRMED` ve `16` `OUT_OF_SCOPE_REVIEW` kenarın Faz 4/5 insan örneklemi kararları.
6. **Bağlayıcı durum:** M3 canlı entegrasyonu **`NO-GO`** olarak korunmaktadır.
