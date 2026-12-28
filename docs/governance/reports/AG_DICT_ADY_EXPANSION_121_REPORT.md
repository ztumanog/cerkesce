# AG-DICT-ADY-EXPANSION-121 — Nihai Rapor (Kalan 490 ADY HOLD Adayı)

**Tarih:** 2026-12-28
**Görev:** `AG-DICT-ADY-EXPANSION-121`
**Girdiler:** `AG_DICT_HARVEST_READY_106_DECISIONS.csv`, `AG_DICT_ADY_HARVEST_110_FINAL_DECISIONS.csv`, `AG_DICT_P0_P1_116_DECISIONS.csv` (110 ikinci aşama sonrası kalan 490 `SENSE_REVIEW` HOLD adayı)
**M3 Canlı Entegrasyon:** `NO-GO` (değiştirilmedi)

## 1. Nihai Sonuç

| Kapsam | İncelenen | Eklenen lexeme | Yeni concept | HOLD |
|---|---:|---:|---:|---:|
| 110 ikinci aşamada kalan `SENSE_REVIEW` HOLD adayları | **490** | **122** | **34** | **368** |

- **Toplam ADY artışı:** `122` lexeme (`9.474 → 9.596`).
- **Envanter:** lexemes `48.906 → 49.028`, ADY `9.474 → 9.596`, KBD `33.243` (sabit), COMMON `6.189` (sabit), concepts `17.882 → 17.916` (tümü aktif).
- **Bağımsız ADY (kök/WF bilinçli boş, ADR-ROOTS-007):** `6.555`.
- **Karar kaydı:** `AG_DICT_ADY_EXPANSION_121_DECISIONS.csv` — `490` satır (`122` `IMPORT`, `368` `HOLD`; `concept_origin`: `existing`/`new_121`; `commit_sha` dolu).
- **Değişen kanonik dosyalar (veri commit'leri):** yalnızca `lexemes.json` ve `concepts.json`. `families.json`, `roots.json`, `word_families.json`, `morphemes*.json`, `concept-tr.json` değiştirilmedi; KBD kayıtları ADY'ye dönüştürülmedi; mevcut doğru lexeme silinmedi; 119–120 concept/çeviri değişikliklerine dokunulmadı; 110 ve 116 kayıtları korundu.

## 2. Parti Özeti

| Parti | Uygulanan lexeme | Yeni concept | Commit | Push |
|---|---:|---:|---|---|
| BATCH 1 | 41 | 19 | `a20419da` | fast-forward `main` |
| BATCH 2 | 41 | 8 | `5a1db379` | fast-forward `main` |
| BATCH 3 | 40 | 7 | `12a42f4f` | fast-forward `main` |
| **Toplam** | **122** | **34** | | |

- Parti raporları: [`BATCH_1`](AG_DICT_ADY_EXPANSION_121_BATCH_1_REPORT.md) · [`BATCH_2`](AG_DICT_ADY_EXPANSION_121_BATCH_2_REPORT.md) · [`BATCH_3`](AG_DICT_ADY_EXPANSION_121_BATCH_3_REPORT.md)
- Her parti 118 güvenli yazma mekanizmasıyla uygulandı: `safeWriteCanonicalJson`, `canonicalGitGuard` (HEAD == `origin/main`), `computeFileSha256`, dosya kilidi (`storage/locks`), atomik yazma, hedef ID/alan doğrulaması, beklenmeyen fark kontrolü (`verifyDiff`), idempotens (`SKIP`/kısmi hata). Kilit her yazım sonunda serbest bırakıldı; mola anında `storage/locks/` boştur.
- Yazım öncesi kanonik mükerrerlik yeniden kontrol edildi; 7 `canonical_duplicate` adayı (`00498, 00546, 00977, 00985, 01237, 01318, 01341`) 116'da zaten ekli olduğundan eklenmedi.

### 2.1 Açılan 34 Yeni Concept (partiye göre)

| Parti | Concept'ler |
|---|---|
| BATCH 1 (19) | `SNAKE_SKIN`, `FOX_BURROW`, `SAILING_SHIP`, `ONE_SIDE`, `FIREFLY`, `CORN_GRAIN`, `RAINY`, `GIRLFRIEND`, `BUILD_ON`, `TO_GRANULATE`, `TO_ARM`, `PENINSULA`, `BURN_IN`, `TO_TURN_SOUR`, `COLOSTRUM`, `PINHEAD`, `WOOL_BEATER`, `BRILLIANT`, `BUILD_IN` |
| BATCH 2 (8) | `SUBGROUP`, `SNOWFLAKE`, `BEFOREHAND`, `TO_BE_PROUD`, `OLDER_SISTER`, `YOUNGER_SISTER`, `BRIGHTLY`, `SLAVERY` |
| BATCH 3 (7) | `PUT_NEXT_TO`, `PRICELESS`, `TO_BUMP_AGAINST`, `DOUBLY`, `PAINFULLY`, `ROWDY`, `CLEANED` |

- Yeni concept etiketleri (TR/EN/RU) aday kaynak gloss'larından birebir alındı; tahminle doldurulmadı. Yeni concept'ler aktif durumdadır ve ilk kullanıldıkları partide bir kez eklendi.
- `L-HARVEST-ADY-00984` (`ыхэкӏэ`) mevcut aktif `BELOW` concept'ine bağlandı; yeni `DOWNWARD` açılmadı.
- Mevcut concept bağlantısı doğru olduğunda mevcut concept kullanıldı (122 lexeme'nin 88'i mevcut concept'e bağlıdır).

### 2.2 Kaynak Doğrulama

- **TR/EN/RU:** 122 adayın gloss'ları 106 karar dosyası ve kaynak sözlük kayıtlarıyla doğrulandı (kaynak sözlük yazımı korundu). Gloss'u eksik/çelişkili adaylar IMPORT edilmedi.
- **Kaynak maddesi:** Her lexeme `sources` alanında adayın harvest kaynak adlarını (`dictionary.db` öneki soyulmuş, dedup) taşır; `notes` alanı `source=AG-DICT-HARVEST-READY-106; candidate=...; primary=...; tier=...; concept=...; conceptDecision=existing|new; reviewed=2026-12-28` zincirini kaydeder.
- **IPA:** Tümü `scripts/ady_ingestion_pipeline.py` → `convert_ady_ipa` (`alphabet-ady-016`) ile üretildi; kanıtsız IPA yoktur.
- **AR alanı:** Yalnız `2.Ady-Ara.json` (Lash 2013) attestasyonu (`ar2`) olan 24 lexemede yazıldı (`translations.ar`, `ar`, `senses[0].ar` uyumlu); 98 lexemede ve 21 yeni concept'te AR yoktur, kanıtsız AR üretilmedi. AR etiketi taşıyan 13 yeni concept vardır.
- **POS/şema:** `pos == partOfSpeech`, `isLemma: true`, `etymologyType: native`, `meaning == tr`, tek sense (`conceptId == conceptIds[0]`), `dialectVariants.adyghe == form`, `relatedConcepts: []`, `rootId`/`wordFamilyId` yok (ADR-ROOTS-007).

### 2.3 HOLD Dağılımı (368)

| Gerekçe sınıfı | Adet | Açıklama |
|---|---:|---|
| `gloss_unverified` | 291 | TR/EN/RU gloss eksik veya kaynakla doğrulanamadı (`tr/en/ru missing`) |
| `sense_unconfirmed` | 39 | Otomatik uygun görünse de anlam/çeviri çelişkisi manuel olarak doğrulanamadı |
| `source_conflict` | 17 | Karışık kaynaklar KBD içeriyor (`mixed_sources_include_kbd`) — KBD→ADY dönüşümü yapılmadı |
| `pos_mismatch` | 14 | Aday POS ile kaynak/kanonik POS uyuşmuyor |
| `canonical_duplicate` | 7 | Kanonikte 116 yüklemesiyle zaten mevcut |
| **Toplam** | **368** | |

Sayıyı artırmak için kanıtsız kayıt eklenmedi; kaynak çelişkisi bulunan adaylar zorla eklenmedi.

## 3. Eşzamanlı Oturum ve Yasaklara Uyum

- Paralel oturumun (`e5ded19e` WF-LHE-FLY, `e278c57b`/`82aa6ede` 125-C) commit'leri ve çalışma ağacı değişiklikleri ezilmedi; kapsam dışı `src/components/Footer.tsx` ve untracked dosyalar commit'e alınmadı.
- 121 veri commit'leri yalnızca `public/data/linguistic/concepts.json` ve `lexemes.json` içerir. `output/` çalışma dizini ve yardımcı betikler commit kapsamı dışındadır.
- Force push, rebase, geçmiş yeniden yazma, sertifikalı Git etiketi değişikliği yapılmadı; tüm push'lar normal fast-forward'dir.
- Root/Morfem verileri, M3 canlı entegrasyonu, 104–118 görevleri açılmadı/ yeniden açılmadı.

## 4. Commit'ler ve Push Durumu

| Tür | Commit | Açıklama |
|---|---|---|
| Veri | `a20419da` | batch 1: 41 lexeme, 19 concept |
| Veri | `5a1db379` | batch 2: 41 lexeme, 8 concept |
| Veri | `12a42f4f` | batch 3: 40 lexeme, 7 concept |
| Governance | bu raporun commit'i | karar CSV'si, nihai + parti + checkpoint raporları, 121 regresyon testi, baseline güncellemeleri, admin raporları |

- Push: tüm commit'ler `origin/main`'e normal fast-forward ile gönderildi.

## 5. Test ve Doğrulama Sonuçları (2026-12-28)

| Kapı | Sonuç |
|---|---|
| `npm run validate:data` | **TÜM KONTROLLER GEÇTİ** (`Bağımsız ADY 6.555`) |
| `npx tsc --noEmit` | **0 hata** |
| `npm run test:cert -- --maxWorkers=2` | **23/23 dosya · 103/103 test PASS** |
| `npx vitest run --maxWorkers=2` | **314/314 dosya · 1803/1803 test PASS** (tek temiz koşu) |
| `npm run build` | **PASS** |
| `git diff --check` | **0 bulgu** |

- **Regresyon testi:** `src/tests/governance/AdyExpansion121.test.ts` — 490/122/368 karar CSV bütünlüğü, 122 lexemenin şema/IPA/notes/concept kuralları, 34 yeni concept + AR kaynak kuralı, mükerrer form/ID yokluğu, 7 canonical_duplicate koruması, envanter (`49.028 / 9.596 / 17.916`).
- **Baseline güncellemeleri:** global envanter sayıları (`48.906 → 49.028`, `9.474 → 9.596`, `17.882 → 17.916`) test dosyalarında güncellendi; `DataQuality090` `arEmpty 1936 → 2034` (122 − 24 AR'li); `CefrInventory001` ADY `782 → 783` (yeni `DESPITE` eşleşmesi); `FinalTechDebt127` AR boş üst sınırı `2427 → 2448` (21 AR'siz yeni concept); `HarvestEnrichment110` 110 kapsamı 121 kayıtlarından izole edildi ve 121'in HOLD'dan import ettiği adaylar tanındı.
- **Admin raporları:** `public/admin-reports/*.json` `npm run report:governance` ile yeniden üretildi (`dialect-audit`: `KBD 33.243 / COMMON 6.189 / ADY 9.596`; `translations-audit.arEmpty = 2034`).

## 6. Mola / Devam Notu

Gravity'nin Görev 128-B (5 Word Family + 13 Lexeme) yazımı için 121 veri yazımı tamamlanmış hâlde `PAUSED_SAFE` durumundadır — bkz. [`AG_DICT_ADY_EXPANSION_121_CHECKPOINT.md`](AG_DICT_ADY_EXPANSION_121_CHECKPOINT.md).
