# Concept Registry Consolidation Raporu

**Tarih:** 2026-12-11
**Kapsam:** `concepts.json` oluşumundan grafik servisine kadar tüm zincir (2026-12-10 → 2026-12-11)
**Rapor tipi:** Mimar bilgilendirme — iki paralel oturumun ortak teslimatı
**Kanıt:** Commit'ler ve doğrulama çıktıları bölümlerde referanslıdır.

---

## 0. Tetikleyici

`/kavram` sayfasında **"Su Kokusu, Tatsız (WATER_SMELL)"** başlıklı, 0 Çerkesçe madde içeren, yalnızca TR etiketli boş bir kavram sayfası tespit edildi. Soruşturma, kavram kataloğunun üç ayrı dosyaya (`concept-tr.json`, `concept-words.json`, `concept-verification.json`) dağılmış ve senkronizasyonu bozulmuş olduğunu ortaya çıkardı.

## 1. Aşama 0 — Salt Okunur Denetim (2026-12-10)

| Bulgu | Sonuç |
|---|---|
| `concept-tr.json` anahtar sayısı | 16.816 |
| Hiçbir lexeme'de referans almayan kavram (0-lexeme) | **983** |
| lexeme conceptId → `concept-tr.json` bağı | **15.833/15.833 — 0 eksik** (kritik koşul ✅) |
| `concept-words.json` durumu | 149 kavram; 124 ortak anahtarda **107-108 TR uyuşmazlığı** → güvenilmez, semantik sürüklenme var |
| Geçersiz ID (TEST/UNKNOWN) | 5 lexeme + 2 registry anahtarı |
| Slug çakışması | 0 |
| 983 zero-lexeme profili | Gerçek mojibake 0, boş TR 0 — **çöp değil, sınıflandırılacak veri** (etnonimler, sözlük kavramları, mekanik kausatif önerileri) |
| WATER_SMELL kökeni | `concept-words.json` önerisi; kelimesi `псымей` = "yoklukta yemek kokmamak" (Amaltus) → lexeme'nin `POVERTY` ataması **doğru**, öneri halk-litesi → düşürüldü |

**Mimar kararı:** `concept-tr.json` fiilen kanoniktir; `concept-words.json` merge edilmez, aday/denetim havuzu olarak kalır.

## 2. Aşama 1 — Çakışma Raporu (`9d70913e`)

`CONCEPT_WORDS_CONFLICT_REPORT.md` + yeniden üretilebilir veri artefaktı:

- **81 kritik çakışma** (iki bağımsız koşu aynı sonucu verdi), 24 yakın, 18 yalnız-biçim, 1 farklı
- **Desen 1 — Ettirgen kayması:** cw etiketlerinin önemli bölümü kausatif fiil biçimli ("Şikayet Ettirmek" vs "şikayet") — kaynak kelimeler kausatif olduğundan üretilmiş; lexeme conceptId'si esas alınmalı
- **Desen 2 — concept-tr etiket şüphelileri:** `KILL`="bağırtmak", `TURN`="Satır", `ATTRACT_NOTICE`="nefes almak", `PRIME`="prime minister" — registry etiket incelemesi gerekli
- **EN adayları:** ~150 kavram için cw.en dolu — kritik dışındakiler yarı otomatik taşınabilir

## 3. concepts.json v1 — SSOT Doğuşu

| Özellik | Değer |
|---|---|
| Kayıt | **16.604** = 16.601 aktif conceptId + 3 whitelist |
| Şema (kilitli) | `{ id, tr, status: "active" }` — boş en/ru/ar TAŞINMADI (şema gürültüsü) |
| Kaynak | `concept-tr.json` (kanonik TR) |
| Boyut | 1,09 MB compact (tek satır) |
| Depoya alınış | `6cafe8ae` (gitignore'lu dizinde `git add -f` gerekti) |
| Compact düzeltmesi | `0f58cd2c` — pretty-print (83.022 satır!) protokole aykırıydı, tek satıra çevrildi |

**Whitelist görünür tutuldu:** `concept-whitelist.json` — `ABDZAKH`, `ABZ`, `VERNACULAR`, her biri neden alanıyla ("neden burada?" sorusu görünür).

**Süreklilik:** `data(karar-16)` Batch 58–60 concept düzeltmeleri `concept-tr.json` ↔ `concepts.json` senkronuyla işliyor (ör. Batch 60: 1.315 concept + 656 yeni anahtar + sync).

## 4. Güvenlik Katmanları

| Katman | Teslim | Durum |
|---|---|---|
| **P0 Validator** (`9d70913e`) | `validate-linguistic.mjs` +4 kural: kırık conceptId (lexeme→registry), yetim concept (whitelist dışı), mükerrer ID, boş TR/geçersiz status | **26/26 PASS** |
| **P1 Coverage Test** (paralel oturum) | `conceptRegistryCoverage.test.ts`: 15.833+ aktif conceptId'nin tamamı concepts.json ile eşleşiyor; whitelist dışı yetim yok | **3/3 PASS** |
| **P2 ConceptRegistry.ts geçişi** | `getConceptCatalogEntry` + `getConceptDisplayName`; `return conceptId` fallback'i son savunma hattı olarak kaldı | tsc temiz |

## 5. TASK-003 — ConceptExplorerService + DTO (`fa11cd73`)

- **REV-1** `ConceptStats` (lexeme/root/family/example/synonym sayıları + explanationCoverage)
- **REV-2** `RelatedRoot`/`RelatedFamily` — `{id, label}` nesneleri (UI lookup yükü yok)
- **REV-4** `relatedConcepts?` — Semantic Graph fazına opsiyonel hazırlık
- **Performans:** İki oturum paralel implementasyon yazdı; uzlaştırıldı — 64 MB `lexemes.json` statik import'u **tembel fs yükleme**ye çevrildi: test süresi **66 sn → 2,2 sn**
- Mimari: `Map<conceptId, Lexeme[]>` tek geçiş indeksi + DTO cache + `clearConceptExplorerCache()`

## 6. TASK-004 — `/kavram/[conceptId]` MVP (`221437dc`)

- Eski sayfa (628 satır: `concept-words.json` okuma + Cytoscape) → **197 satır** yeni mimari
- MVP yerleşimi: başlık+durum → 6 istatistik kartı → leksemler (`/lexeme/:id` linkli) → kökler → aileler → lehçe dağılımı → eş anlamlılar
- **Fallback:** kayıt yoksa 404 değil, kontrollü "kapsam genişletiliyor" durumu
- **REV-3:** `/concepts/[conceptId]` → `/kavram/[conceptId]` yönlendirmesi (kanonik: Türkçe terminoloji)

## 7. TASK-005 + P3 (paralel oturum)

- `53b9210c` — **Lehçeler Arası bölüm** (wow etkisi: `DOOR → KBD: бжэ / ADY: пчъэ`) + Radix Themes redesign
- `97fcdbe0` — Örnekler + Kökenbilim + İlgili Kavramlar DTO alanlarının sayfaya bağlanması

## 8. Grafik Servisi (`53072642`)

- `ConceptGraphData/Node/Edge` — mevcut `ConceptGraphCanvas` düğüm şemasıyla (`id/label/nodeType/dialect`) **bilerek uyumlu**
- Kenar tipleri: `HAS_LEXEME`, `HAS_ROOT`, `HAS_FAMILY`, `FAMILY_HAS_ROOT` (aile→kök, `families.json` rootIds)
- `MAX_GRAPH_LEXEMES = 100` + `truncated` bayrağı (dev kavramlarda patlama önlenir)
- Aynı `getConceptExplorer` akışı içinde — cache'e dahil; sayfa dosyasına dokunulmadı
- Test: DOOR üzerinde düğüm/kenar bütünlüğü — **6/6 PASS**

## 9. Güncel Doğrulama Durumu

| Kontrol | Sonuç |
|---|---|
| `validate:data` | **26/26 PASS** |
| ConceptExplorerService + conceptRegistryCoverage testleri | **9/9 PASS** |
| `tsc --noEmit` (servis/DTO tarafı) | 0 hata |
| Bilinen açık | Sayfa tarafında 2 tsc hatası (Radix redesign sonrası, paralel oturum sahipliğinde) |

## 10. Backlog (öncelik sırasıyla)

| # | İş | Not |
|---|---|---|
| 1 | Grafik verisinin sayfaya bağlanması — **TAMAMLANDI** | `dto.graph` → `toCytoscapeData` → `ConceptGraphCanvas`; commit `127590e4` (2026-12-11) |
| 2 | Sayfa tsc hataları — **TAMAMLANDI** | route.ts servis DTO + page.tsx Heading düzeltmesi; commit `127590e4`, `npx tsc --noEmit` temiz |
| 3 | **BACKLOG-CE-001** — 983 zero-lexeme sınıflaması | A-Korunacak / B-Yetim / C-Araştırılacak; veri temiz değil sınıflandırma işi |
| 4 | concept-tr etiket şüphelileri | KILL, TURN, ATTRACT_NOTICE, PRIME (+ Amaltus teyidiyle) |
| 5 | EN zenginleştirme | ~150 cw.en adayı (kritik çakışma dışı) |
| 6 | Concept Identifier Normalization ADR | 29 adet >40 karakter ID (URL/API katmanı riski) |

> **Güncelleme 2026-12-11 (bu oturum):** Backlog 1–2 tamamlandı (`127590e4`). Sıradaki iş: **BACKLOG-CE-001** — 983 zero-lexeme sınıflaması.

## 11. Özet Cümle

WATER_SMELL tipi anomaliler üç dosyalı senkronsuz katalog mimarisinden doğuyordu; iki oturumun denetim→rapor→SSOT→validator→test→servis→sayfa zincirini 24 saat içinde tamamlayıp uçtan uca doğrulamayla kapattığı bu sprint, kavram mimarisini "belge tasarımı"ndan "çalışan ürün altyapısı"na taşıdı. Darboğaz artık veri modeli değil; **görünürlük**.

---
*Ekler: `CONCEPT_WORDS_CONFLICT_REPORT.md`, `concept_words_conflict_data.json`, `concept-whitelist.json`, `LANGUAGE_GRAPH_STATUS_2026.md`*
