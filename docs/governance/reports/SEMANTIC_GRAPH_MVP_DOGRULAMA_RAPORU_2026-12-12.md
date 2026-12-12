# Semantic Graph MVP Doğrulama ve Kapanış Kontrol Raporu

**Tarih:** 2026-12-12  
**Doğrulanan HEAD:** `e6cd706e` (`fix(kavram): RelatedConceptItem tipini DTO'ya tasi ve JSX'te dogru kullan`)  
**Önceki İlgili Commit'ler:** `a40233f1` (Turbopack statik yol düzeltmesi), `37b0f6ec` (coverage baseline `17.987` aktif / `17.990` SSOT), `4bda75bc` (`TASK-GRAPH-001C`), `61d0c93e`, `caf49378`  
**Faz Statüsü:** `IMPLEMENTED / ACCEPTANCE PENDING` (Resmî kapanış **AÇIK** — P0 semantik bulgu var)  
**Kanıt Düzeyi:** Yerel repo üzerinde doğrudan çalıştırılmış komut ve veri denetimi.

---

## 1. P0 Kapanış Matrisi (HEAD `e6cd706e`)

| Öncelik | Kontrol | Sonuç (`HEAD e6cd706e`) | Durum |
|---|---|---|---|
| P0 | `git log` / `git status` kaydı | `HEAD = e6cd706e`; çalışma ağacında paralel oturumdan `M ConceptExplorerDTO.ts`, `M ConceptRelationList.tsx` ve `M public/admin-reports/*.json` bulundu (sahiplik kontrolü nedeniyle dokunulmadı) | ✅ PASS |
| P0 | `npx tsc --noEmit` | Exit 0 (0 hata) | ✅ PASS |
| P0 | `npm run build` | Next.js 16.4.6 Turbopack, 14.2s derleme, 63/63 statik sayfa, **0 Turbopack tracing uyarısı** (`a40233f1` ile giderildi) | ✅ PASS |
| P0 | `npm run validate:data` | **29/29 PASS** (`41.753` lexeme, `4.674` kök, `0` hata) | ✅ PASS |
| P0 | Registry & Graph testleri | `conceptRegistryCoverage.test.ts` **3/3 PASS** + 5 graph/explorer test dosyası (`ConceptRelation`, `MeaningGraph`, `FileBasedConceptGraphRepository`, `RelatedConceptResolver`, `ConceptExplorerService`) **16/16 PASS** | ✅ PASS |
| P0 | `relatedConcepts` hedef geçerliliği | `0` geçersiz hedef (`17.990` `concepts.json` kaydına göre) | ✅ PASS |
| P0 | Self-link ve mükerrer ilişki | `0` self-link · `0` mükerrer | ✅ PASS |
| P0 | `same_root` / `same_word_family` / `concept_mapping` | `0` `same_root` · `0` `same_word_family` · `0` `concept_mapping` | ✅ PASS |
| P0 | `same_concept_group` semantik örneklemi (`3.628` bağ) | İlk örneklem (`L-GUF1E` `гуфӀэ` `JOY → SOUL_DEPTH, DREAM, CALM, GRIEF, HOPE`) anlamca tutarlı; sistematik geniş örneklem onayı bekleniyor | 🟡 KISMİ |
| P0 | `dialect_variant` semantik örneklemi (`104` bağ) | **BLOKLAYICI BULGU:** Eşsesli (homonim) çarpışma gürültüsü tespit edildi (aşağıdaki tablo) | ❌ FAIL |
| P0 | Concept Explorer UI ayrımı | `ConceptExplorerDTO.ts` (`roots`/`families` vs `relatedConcepts`) ve `ConceptRelationList.tsx` (`Anlamsal İlişkiler` ayrı blok) kodda ayrılmış; çoklu kavram canlı UI smoke kanıtı bekleniyor | 🟡 KISMİ |

---

## 2. Canlı `relatedConcepts` Ölçümü ve Kırmızı Bayraklar (`HEAD e6cd706e`)

- **Kapsam:** `1.232` lexeme · `3.732` toplam bağlantı
- **Tip Dağılımı:** `same_concept_group: 3.628` · `dialect_variant: 104`
- **Kaynak Alanı (`source`):** `3.732` kayıtta boş (`none`) — Level 2'de kaynak izi (`source`) zorunlu kılınmalıdır.

### `dialect_variant` (104) Kırmızı Bayrak Örneklemi (Kapanış Engeli)

| Lexeme ID | Form | Lehçe | Kaynak Concept | Hedef Concept | Sorun |
|---|---|---|---|---|---|
| `L-TYRCU` | `тырку` | `COMMON` | `TURK` (Türk) | `TUMOR` (Şişlik) | Homonim / yanlış lehçe eşleşmesi |
| `L-BGHUE` | `бгъуэ` | `COMMON` | `WIDE` (geniş) | `NINE_TIMES` (dokuzar kez) | Homonim çarpışması (`бгъу` = 9 / geniş) |
| `L-BGHUE` | `бгъуэ` | `COMMON` | `WIDE` (geniş) | `RAM` (Koç) | Homonim / alakasız kavram |
| `L-GU` | `гу` | `COMMON` | `HEART` (kalp) | `LETTER` (harf) | Alakasız kavram |
| `L-SHKHEN` | `шхэн` | `COMMON` | `EAT` (yemek) | `PLASTER` (sıva, alçı) | Homonim çarpışması |
| `L-SHKHEN` | `шхэн` | `COMMON` | `EAT` (yemek) | `SCRATCH` (eşelemek) | Homonim çarpışması |

---

## 3. P1 Kanonik Belge ve ADR İndeks Kontrolü

- **Okunan Kanonik Belgeler (8/8):** `CONSTITUTION.md`, `PHASES.md`, `PROJECT_STATUS.md`, `PROJECT_ROADMAP.md`, `DECISIONS.md`, `MIMAR_KARARI.md`, `ADR_INDEX.md`, `AGENTS.md`.
- **`ADR_INDEX.md` Kontrolü:** En son kayıtlar `ADR-GOV-018` ve `ADR-0041`'dir; `ADR-GOV-019` veya `ADR-GRAPH-001` çakışması yoktur. Baş Mimar kuralı gereği yeni ADR numarası Mimar onayı olmadan atanmamıştır.
- **Güncellenen Belgeler:** `PHASES.md`, `PROJECT_STATUS.md`, `PROJECT_ROADMAP.md`, `DECISIONS.md`, `MIMAR_KARARI.md`, `AGENTS.md` — hiçbir tarihsel karar ezilmeden, `IMPLEMENTED / ACCEPTANCE PENDING` statüsüyle senkronize edildi.

---

## 4. Kapanış İçin Kalan 3 Somut Adım

1. `dialect_variant` (104 bağlantı) içindeki homonim çarpışmalarının temizlenmesi (yalnızca aynı kavram/anlam doğrulanmış ADY↔KBD eşleşmeleri korunmalı).
2. `same_concept_group` (`3.628` bağlantı) için rastgele örneklem (ör. 30–50 kayıt) insan gözüyle doğrulama raporu.
3. Concept Explorer canlı UI'da `ABANDON` dışında ilişkili (`JOY`), ilişkisiz ve boş kavram senaryolarının ekran/smoke teyidi + Baş Mimar ADR numarası onayı.
