# MORPHEME-M3-INTEGRATION-BLOCKERS-001 — Canlı Entegrasyon Engel Listesi (Kesin)

**Tarih:** 2026-12-24
**Mod:** STRICT READ-ONLY — kod/JSON değiştirilmedi, commit/push yapılmadı.
**Amaç:** Tamamlanmış MSD-0–MSD-6 işleri yeniden açılmadan, mevcut raporlardan ve
güncel kod doğrulamalarından canlı entegrasyona (M3) geçişi engelleyen sorunların
kesin listesinin çıkarılması ve kanıta dayalı sıradaki aşamanın belirlenmesi.

---

## 1. Kanıt Temeli

**Rapor zinciri (repo, yalnızca okundu):**

- `TASK_MORPHEME_DATA_CONTRACT_001_2026-12-24.md` (§7 M3 NO-GO kod kanıtları)
- `MORPHEME_SCHEMA_DESIGN_001_2026-12-24.md` (§8.2 tek parser önkoşulları, §11
  MSD-0…7 planı, §14 M3 ayrı GO hükmü)
- `MORPHEME_MSD_1_TYPES_001` / `MSD_2_DRYRUN_001` / `MSD_3_CURATION_001` /
  `MSD_3_REVIEW_RESOLUTION_001` / `MSD_4_ALIAS_REGISTRY_001` /
  `MSD_5_V2_GENERATION_001` (tümü 2026-12-24)

**Güncel kod doğrulamaları (bu görevde, read-only grep):**

| Doğrulama | Sonuç |
|---|---|
| `morphemes_v2` referans taraması (tüm repo) | yalnız `scripts/build_morphemes_v2.mjs` + raporlar — **src/ içinde 0 tüketici** |
| `validate-linguistic.mjs` içinde "morpheme" | **0 eşleşme** — validate:data V2'den (ve V1'den) habersiz |
| `LemmaBuilderV2.ts:401` | yerel ikinci `MorphemeParser` canlı zincirde duruyor |
| `Morpheme.ts:11` | "Runtime bu tipe DOĞRUDAN erişmez" notu yerinde |
| `sync-satellite-indexes.mjs:205-231` | V1 `morphemes.json`'ı hâlâ okuyup yazıyor |
| V1 JSON tüketen test dosyaları | ~14+ (AdyConceptPosUnlock087, IndependentAdyExpansion030-035, InflectionHandler*, …) |

**Referans commit'ler:** MSD-1.1 tip sözleşmesi `12b42b3f` · MSD-5 üretim
`f5f9da55` · CEFR regresyon düzeltmesi `05bdc2ed` · HEAD bu görevde `084ded09`
(bağımlılık temizliği, MSD zincirinden bağımsız).

**MSD-5 rapor dosyası hakkında not:** repodaki `MORPHEME_MSD_5_V2_GENERATION_001`
raporu NO-GO'lu **ilk turun** raporudur; üretim Mimar'ın MSD-1.1 kararıyla
(Seçenek 2) yeniden açıldı ve paralel oturumca `f5f9da55` ile commit'lendi.
Bu liste güncel durumu (commit geçmişi + çalışma ağacı) esas alır.

---

## 2. Engel Listesi

### A. Veri/kürasyon karar engelleri (insan kararı bekleyen)

| # | Engel | Kayıt | Kaynak |
|---|---|---|---|
| A1 | **14 PROPOSED kimlik uzman onayı bekliyor** — `id:null`, `PROVISIONAL:<legacyId>` anahtarıyla yaşıyorlar; onaysız M3 tüketicisi kimlikle bağ kuramaz | 14 | MSD-4 defteri, MSD-5 üretimi |
| A2 | **R-GE HOLD** — `TEMPORARY_ALIAS`, `M-GA` ikizliği `UNVERIFIED`, uzman kararı `REQUIRED`; nihai kimlik (M-GHE4 / M-GA alias / ayrı morfem) basılamadı | 1 | MSD-3-RR §5.3, MSD-4 |
| A3 | **5 REVIEW kalıyor** — M-GHE / M-SH1ON / M-F1EN kuramsal role belirsizliği + M-ZEKHE / M-ZEPY alomorfı (`allomorphs` alanı V2'de tanımlı, `certainty` doğrulanamaz) | 5 | MSD-3-RR |
| A4 | **8 `dialect:'common'` → `both` teyidi** kararlı; 83 alan-eksik kayıt kalıcı `unspecified` kalabilir, ama bu 8'i bilinçli karar ister | 8 | MSD-2, MSD-3-RR |
| A5 | **371/373 `role: unclassified`** — canlı parser tüketimi için boyut verisi fiilen yok (bloklamaz, M3'ün değerini sınırlar; MSD-3-RR'nin 33 KEEP önerisi uygulanmadı) | 371 | MSD-5 üretimi |
| A6 | **Tüm bibliyografik provenans `claimed`** — 38 yapılandırılmış kaynakta tek `verified_entry`/`verified_page` yok; PDF incelemesi hiç yapılmadı | 38 | DATA_CONTRACT §6, SCHEMA §7 |

### B. Altyapı/kod engelleri (MSD zincirinin kapatmadığı)

| # | Engel | Kanıt |
|---|---|---|
| B1 | **`validate:data` V2'yi doğrulamıyor** — MSD-6'nın planlanan "validator güncellemesi" kısmı uygulanmadı; yürürlükteki MSD-6 salt-okunur denetimdi (13/13 PASS). Kanonik kapı `morphemes_v2.json`'ın varlığından habersiz | `validate-linguistic.mjs` grep: 0 eşleşme |
| B2 | **V2'nin 0 runtime tüketicisi** — entegrasyon noktası hiç yazılmadı (M3'ün ta kendisi; şimdilik tasarım gereği doğru, M3 öncesi zorunlu) | grep: yalnız üretici + raporlar |
| B3 | **Çifte parser + hardcoded tablolar** — `LemmaBuilderV2.ts:401` yerel `MorphemeParser` canlı zincirde; `src/domain/morphology/MorphemeParser.ts` yalnız testte ve `STRUCTURAL_PREFIXES`/`MULTI_LETTER_SUFFIXES` sabitleri taşıyor; kod tabloları ↔ JSON envanteri eşleme belgesi yok | DATA_CONTRACT §7.2-3, SCHEMA §8.2 |
| B4 | **V1 dondurması yalnızca sözleşsel** — `sync-satellite-indexes.mjs` hâlâ V1'e yazıyor; ~14+ test V1 okuyor; dondurmayı zorlayan teknik kontrol yok → V1/V2 drift riski | grep (bu görev) |
| B5 | **Eşdeğerlik paketi yok** — M3 için ÖNCE/SONRA referans çıktı birebirlik sorguları (SEARCH-PREFIX-INDEX-001 örüntüsü) hiç üretilmedi | SCHEMA §8.2.3 |
| B6 | **`MORPHOLOGY_SCOPE_FREEZE.md`** — parser değişikliği/konsolidasyon Mimar istisnası ister; M3 ayrı tasarım belgesi şart | SCHEMA §8.2.2 |

### C. Süreç kapıları

| # | Engel |
|---|---|
| C1 | MSD-6 nihai GO hâlâ Mimar'da (tek FAIL çözüldü, `05bdc2ed` ile commit'lendi; M3 ayrı GO — mevcut NO-GO aynen yürürlükte) |
| C2 | MSD zincirinin 10 raporu/CSV'si untracked — karar zincirinin repoda izi yok (commit yetkisi hiçbir görevde verilmedi) |
| C3 | **(Provenans notu)** M2 canlı-zincir kalite bulguları (string kök çağrısı, sahte `цӀыху` fallback, `lemmaPos` kaynağı, 5 kayıtlık varsayılan SyntaxAnalyzer sözlüğü, cache baypası) repo dosyası olmayan `MORPHOLOGY-M2-READONLY-AUDIT-001` tesliminden — M3'te eşdeğerlik paketinin taban çizgisini kirletebilecekleri için M3 kapsamına alınmalı |

### Kapatan engeller (yeniden açılmayacak)

- Kimlik çakışması çözüm altyapısı: MSD-4 defteri + `legacyIds` (A1/A2'nin karar
  ortamı hazır; kalan yalnız insan onayı)
- Tip sözleşmesi ihlali: V2 beş-boyut sözleşme (`12b42b3f`)
- 373 kayıt kayıpsızlık + 1.435 referans bütünlüğü: MSD-5 (`f5f9da55`)
- Üretim determinizmi: SHA-256 yeniden-üretim özdeşliği

---

## 3. Kanıta Dayalı Sıradaki Aşama Önerisi

1. **Uzman turu (tek insan kararı paketi):** A1 (14 PROPOSED) + A2 (R-GE) +
   A4 (8 common→both) — MSD-3-RR'deki 33 KEEP önerisiyle birleşik tek tur;
   bitişi A5'i de eritir. Çıktısı MSD-4 defterinin APPROVED hâli olur.
2. **MSD-6 validator uygulaması:** `validate:data`'ya V2 şema + kimlik + referans
   kapıları (B1). Kod değişikliği — ayrı CONTROLLED IMPLEMENTATION emri ister.
3. **V1 yazıcı dondurması kararı:** `sync-satellite-indexes.mjs`'in
   morphemes.json kolonu (B4) — koru/dondur/çıkar kararı Mimar'ın.
4. **M3 tasarım belgesi + eşdeğerlik taban çizgisi** (B3/B5/B6, C3 dahil) →
   Baş Mimar açık M3 GO.

---

## 4. Teslimat

Bu rapor dosyası dışında hiçbir dosya değiştirilmedi; commit/push yapılmadı.
Rapor untracked olarak bırakıldı (commit yetkisi ayrıca istenir).
