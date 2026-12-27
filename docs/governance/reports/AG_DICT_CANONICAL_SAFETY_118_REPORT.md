# AG-DICT-CANONICAL-SAFETY-118 — Kanonik Veri Güvenliği, Tek Yazıcı Mekanizması ve Git İş Akışı Raporu

**Tarih:** 2026-12-28
**Başlangıç HEAD:** `e0097b9494b4f94fec651f14c6da21d48af7a0d3` (`HEAD == origin/main`)
**Sertifikalı Etiket:** `v1.0.0-data-certified` → `26757bbe3caf11bd5774400e226c9e9852c3a6ce` (değişmedi)
**Kanonik Veri Değişikliği:** **`0`** (11 korunan dosya bayt düzeyinde değişmez)
**M3 Canlı Entegrasyon:** **`NO-GO`** (korundu)
**Git LFS / Dosya Parçalama:** **Uygulanmadı** (yalnızca ölçüm ve karşılaştırma)

---

## 1. Uygulanan Güvenlik Mekanizmaları

Yeni bağımlılık eklenmeden, yalnızca Node.js yerleşik modülleri ve mevcut `serializeLexemesPreservingFormat` sarmalayıcısı kullanılarak dört dosya oluşturuldu:

| Dosya | Sorumluluk |
|---|---|
| [`src/lib/governance/canonicalSafeWriter.ts`](../../../src/lib/governance/canonicalSafeWriter.ts) | Süreçler arası tek yazıcı kilidi (`wx`), üçlü SHA-256 iyimser eşzamanlılık kalkanı, şema/JSON doğrulaması, atomik geçici dosya + `fsync` + `renameSync` değişimi ve JSONL işlem günlüğü |
| [`src/lib/governance/canonicalGitGuard.ts`](../../../src/lib/governance/canonicalGitGuard.ts) | Yıkıcı olmayan Git kontrolleri: `HEAD` / `origin/main` / sertifikalı etiket kontrolü, kapsam dışı (yabancı ajan) dosya koruması, hedefli pre-commit diff / whitespace kontrolü ve yalnızca normal fast-forward push |
| [`src/lib/governance/canonicalBatchApplier.ts`](../../../src/lib/governance/canonicalBatchApplier.ts) | 25–50 kayıtlık kontrollü veri partisi uygulayıcısı (`lexeme`, `concept`, `concept-tr`, `root`, `word-family`, `family`, `morpheme`): beklenen eski değer doğrulaması, alan beyaz listesi, kayıt/alan düzeyinde diff kalkanı ve dry-run modu |
| [`scripts/canonical-safety.ts`](../../../scripts/canonical-safety.ts) | Çalıştırılabilir CLI arayüzü (`status`, `locks`, `check-git --scope ...`, `apply-batch --plan ... [--dry-run]`) — tüm üç modülün gerçek tüketici bağlantısı |

---

## 2. Kilit, SHA-256 ve Atomik Yazım Davranışı

`safeWriteCanonicalJson()` her yazım için 10 zorunlu adımı uygular:

1. **Git HEAD tespiti:** `resolveGitHead()` ile mevcut commit kaydedilir (`requireGitHead: true` ise HEAD yoksa reddedilir).
2. **Başlangıç SHA-256 kontrolü:** Hedef dosyanın özeti hesaplanır; verilen `expectedBaseSha256` ile uyuşmuyorsa **`SHA_MISMATCH`** ile reddedilir.
3. **Süreçler arası münhasır kilit (`O_CREAT | O_EXCL`):** `storage/locks/<sha256[:16]>.lock.json` dosyası `fs.openSync(..., 'wx')` ile atomik oluşturulur. Kilit içeriği: `lockId`, `owner`, `pid`, `hostname`, `targetPath`, `acquiredAt`, `expiresAt`, `ttlMs`, `headCommit`, `taskId`.
4. **Kilit altında yeniden okuma & SHA-256 doğrulama:** Dosya kilit alındıktan sonra tekrar okunur; özet değiştiyse yazım iptal edilir.
5. **Dönüşüm + şema/JSON doğrulaması:** `validateCanonicalJsonSchema()` ve opsiyonel `validate()` çalışır; yinelenen `id`, geçersiz `dialect`, `pos != partOfSpeech`, yasaklı frekans alanı veya eksik çekirdek alan **`SCHEMA_VALIDATION_FAILED`** döndürür.
6. **Alan/kayıt diff kalkanı:** `expectedChangedIds`, `allowedFields`, `maxChangedRecords` veya özel `verifyDiff` ihlallerinde **`UNEXPECTED_DIFF`** fırlatılır.
7. **Biçim koruyan serileştirme & JSON parse doğrulaması:** Çıktı `JSON.parse()` ile yeniden doğrulanır; bozuk JSON **`INVALID_JSON`** ile reddedilir.
8. **Yazım öncesi + yeniden adlandırma öncesi SHA-256 doğrulaması:** Kardeş geçici dosyaya (`<hedef>.tmp.<pid>.<uuid>`) yazılıp `fsyncSync` uygulanır; geçici dosyanın SHA-256 ve JSON geçerliliği doğrulanır; hedef dosyanın özeti hâlâ `shaBefore` ise `fs.renameSync()` ile atomik değişim yapılır.
9. **Yazım sonrası doğrulama:** Diske geçen dosyanın SHA-256 özeti ve `JSON.parse()` sonucu tekrar kontrol edilir.
10. **JSONL denetim kaydı:** `LOCK_ACQUIRED`, `LOCK_RELEASED`, `LOCK_CONFLICT`, `STALE_LOCK_RECOVERED`, `WRITE_SUCCESS`, `WRITE_REJECTED` olayları `storage/logs/canonical_safety_log.jsonl` dosyasına yazılır.

**Eski / sahipsiz kilit kurtarma kuralları:**
- `TTL_EXPIRED`: `expiresAt` zamanı geçmiş kilit.
- `OWNER_PROCESS_DEAD`: Aynı makinede (`hostname`) `process.kill(pid, 0)` çağrısının `ESRCH` döndürdüğü ölü süreç kilidi.
- `CORRUPT_LOCK_FILE` / `INVALID_LOCK_SCHEMA`: `corruptGraceMs` (varsayılan `5.000 ms`) süresinden eski, bozuk JSON kilit dosyası.
- Kurtarma `renameSync(lockPath, reclaimPath)` → `unlinkSync(reclaimPath)` ile yarışsız yapılır; **canlı PID'ye ve geçerli TTL'ye sahip aktif kilit asla çalınmaz**.

---

## 3. Git Çakışma Koruması

`canonicalGitGuard.ts` hiçbir koşulda `--force`, `--force-with-lease`, `rebase` veya `reset` çalıştırmaz:

- `checkGitPreWriteState`: `rebase-merge`, `rebase-apply`, `MERGE_HEAD`, `CHERRY_PICK_HEAD`, uzak dalın önde olması (`behind > 0`) ve sertifikalı etiket sapmalarını raporlar.
- `inspectScopedStaging` / `stageOnlyScopedFiles`: Başka ajanlara ait kirli/izlenmeyen dosyaları korur; staging alanında yabancı dosya varsa **`FOREIGN_FILE_STAGED`** ile durur.
- `checkTargetedPreCommitDiff`: Yalnızca görev dosyalarının stage edildiğini ve `git diff --cached --check` sonucunun temiz olduğunu doğrular.
- `checkPrePushSafety` / `safeFastForwardPush`: `git fetch` sonrasında `behind > 0` veya `merge-base --is-ancestor` başarısızsa **`REMOTE_ADVANCED`** ile güvenli durma yapar; yalnızca normal fast-forward `git push <remote> <branch>` yürütür.

---

## 4. Büyük JSON Performans Ölçümleri (`lexemes.json`)

**Dosya:** `public/data/linguistic/lexemes.json` · **`48.906` kayıt** · **`82.203.193` bayt (≈ `78.40 MiB`)** · `compact_roundtrip_eq = true`

| Aşama | Node.js v26 (`ms`) | Python (`ms`) |
|---|---:|---:|
| Dosya okuma (`readFileSync` / `read_bytes`) | `39,1` | `35,5` |
| SHA-256 hesaplama | `193,4` | `194,0` |
| JSON ayrıştırma (`JSON.parse` / `json.loads`) | `730,8` | `1.115,8` |
| JSON serileştirme (`JSON.stringify` / `json.dumps`) | `333,0` | `796,0` |
| Geçici dosyaya yazma + `fsync` | `294,9` | `209,1` |
| **Toplam (tek yazım çevrimi)** | **`1.591,9`** | **`2.354,0`** |

**Yeniden yazım maliyetini azaltma önerileri (Next.js 16 App Router tüketimini bozmadan):**
1. **Partili birleştirme:** Tekil 1 kayıtlık yazımlar yerine 25–50 kayıtlık partiler (`canonicalBatchApplier.ts`) kullanarak `1.6 sn` tam dosya yazım maliyetini 25–50 kat düşürün.
2. **Kilit öncesi `dryRun`:** Şema ve `expectedOldValue` doğrulamasını kilit almadan önce çalıştırıp geçersiz partilerde yazımı hiç başlatmayın.
3. **Mevcut önbellek korunumu:** `canonicalLexemesCache.ts` içindeki `mtimeMs` + boyut + örnek imza tabanlı süreç içi önbellek korunmalı; yeniden yazımlar yalnızca atomik değişim anında `mtime` tetikler.
4. **Sıkıştırılmamış JSON yama kuyruğu (ileri faz):** Birden fazla paralel ajan aynı anda çalışacaksa, ajanlar küçük `.patch.json` dosyaları bırakıp tek bir seri birleştirici süreçle periyodik flush yapabilir.

**Depolama seçenekleri karşılaştırması (bu görevde uygulanmadı):**

| Seçenek | Artılar | Eksiler | Öneri |
|---|---|---|---|
| **Mevcut Tek Kompakt JSON** | Sıfır tüketici değişikliği, Next.js 16 + Vitest tam uyumu, atomik tek `renameSync` | 78,4 MiB GitHub >50 MB uyarısı; her partide ~1,6 sn tam yazım | **Kısa vadede koru** (118 kilit/parti ile güvenli) |
| **Git LFS** | Git geçmişini hafifletir, >50 MB uyarısını kaldırır | CI/Vercel/çoklu ajan kurulumunda LFS kota ve pointer riski; `git show HEAD:...` (`canonical-impact-guard.ts`) uyarlaması gerekir | Ayrı mimari karar ve Vercel/CI testi sonrası değerlendir |
| **Dosya Parçalama (Sharding)** | Yalnızca değişen parça yazılır, çakışma yüzeyi küçülür | `lexemes.json`'u doğrudan okuyan 30+ test/script/API yolu ve `validate-linguistic.mjs` yeniden yazılmalıdır | `150 MB+` eşiği veya çoklu paralel yazım darboğazında planla |

---

## 5. Korunan Kanonik Dosyaların Değişmezlik Doğrulaması (`11/11 UNCHANGED`)

| Dosya | Boyut (bayt) | SHA-256 (Görev Öncesi == Görev Sonrası) |
|---|---:|---|
| `public/data/linguistic/lexemes.json` | `82.203.193` | `FD433356456E897FFEBC0A9DECB3FC68B154F85B91D9A42A5A3B0B5782857D68` |
| `public/data/linguistic/concepts.json` | `2.754.536` | `2D27212749DB6DB5809F0FA7123AEDF829A6752727CDAE39D2DDF53FC64C297D` |
| `public/data/linguistic/concept-tr.json` | `684.185` | `305FFC1D864036D2ADEE95EAB54C551D6F8B5CFD5F1F523939AF7F8E23FA521E` |
| `public/data/linguistic/roots.json` | `3.263.249` | `096A8D9B9048707F378A3413167A1E0BD2783FE155EAB3D2D596FA73DE010114` |
| `public/data/linguistic/word_families.json` | `2.909.930` | `2D7040470BF91AA1EC57299576B0378AB43177D88CBB266EE55AD05F24B50217` |
| `public/data/linguistic/families.json` | `2.350.073` | `291EC19F2044C66D727907EC27E4F261A62094F77A1B7E18E343FB3B09BD67F3` |
| `public/data/linguistic/morphemes.json` | `176.300` | `A5F976FDAD550AAC1B31102B2582451C554CEC08FA36696A344F7A094BEB9B3C` |
| `public/data/linguistic/morphemes_v2.json` | `529.050` | `84D0779D82013287B5E6806CF44D730910388185B2D08340027BCC5F33BEF3DE` |
| `public/data/linguistic/morpheme_sources.json` | `50.126` | `D849D7BCF568881ADB1A36CA7893FE1AE8CCAD3F572270D1680B9DB2C38D9239` |
| `public/data/dictionaries.json` | `16.827` | `02BFE9691896B1E80FE6E0AAD8C6A50684D92078938F18287D6B256DC853C8AC` |
| `src/data/dictionaries.json` | `21.100` | `D0DBA40FA9A057C25DDE640AA1E52615C7AFACD1F32B826B69FD0C06F638B8A6` |

---

## 6. Test Kapsamı ve Doğrulama Kapıları

İzole regresyon paketi: [`src/tests/governance/CanonicalSafety118.test.ts`](../../../src/tests/governance/CanonicalSafety118.test.ts) (`12/12` senaryo, yalnızca geçici dizinler ve geçici Git depoları; gerçek kanonik dosyalara hiç yazım yapılmaz):

1. İki gerçek işletim sistemi sürecinin eşzamanlı yarışı → yalnızca `1` başarılı, `1` güvenli red (`LOCK_CONFLICT` / `SHA_MISMATCH`), artık geçici dosya `0`.
2. Eski taban SHA-256 reddi (`SHA_MISMATCH`) ve yeni içeriğin korunumu.
3. Yanlış `expectedOldValue` reddi (`EXPECTED_VALUE_MISMATCH`).
4. Bozuk JSON (`INVALID_JSON`) ve şema ihlali (`SCHEMA_VALIDATION_FAILED`: mükerrer ID, yasaklı frekans alanı) reddi.
5. Başarısız `transform` sonrası değişmeyen dosya, kilit serbest bırakma ve `WRITE_REJECTED` günlüğü.
6. Atomik yazım sonrası kompakt / indent-2 biçim korunumu ve SHA-256 doğrulaması.
7. Yabancı ajan değişikliklerinin korunumu ve `FOREIGN_FILE_STAGED` reddi.
8. Uzak dal ilerlediğinde `REMOTE_ADVANCED` güvenli durma (rebase/reset/force push yok) + normal fast-forward push doğrulaması.
9. Canlı kilit sahibi metaverisi (`owner`, `pid`, `hostname`, `headCommit`, `taskId`) ve JSONL denetim günlüğü (`LOCK_ACQUIRED`, `LOCK_CONFLICT`, `LOCK_RELEASED`).
10. Süresi dolmuş TTL, ölü PID'li sahipsiz kilit ve eski bozuk kilit kurtarması (`STALE_LOCK_RECOVERED` ×3).
11. 25 kayıtlık parti, `dryRun`, alan beyaz listesi (`DISALLOWED_FIELD`), `maxBatchSize=50` (`BATCH_TOO_LARGE`), mükerrer ID (`DUPLICATE_TARGET_ID`) ve `lexeme`/`concept`/`root`/`morpheme` uyumu.
12. `PROTECTED_CANONICAL_FILES` içindeki 11 dosyanın salt-okunur varlık ve SHA-256 kontrolü.

> Tam doğrulama kapıları (`CanonicalSafety118`, `npx tsc --noEmit`, `npm run validate:data`, `npm run test:cert -- --maxWorkers=2`, `npx vitest run --maxWorkers=2`, `npm run build`, `git diff --check`) ve commit/push SHA özeti teslim yanıtında raporlanır.

---

## 7. Değiştirilen Dosyalar

- `src/lib/governance/canonicalSafeWriter.ts`
- `src/lib/governance/canonicalGitGuard.ts`
- `src/lib/governance/canonicalBatchApplier.ts`
- `scripts/canonical-safety.ts`
- `src/tests/governance/CanonicalSafety118.test.ts`
- `docs/governance/reports/AG_DICT_CANONICAL_SAFETY_118_REPORT.md`

Başka oturumlara ait `src/components/Footer.tsx`, `output/`, `scripts/build_circassian_corpus_index.py`, `scripts/ocr_all_circassian_pdfs.py`, `scripts/search_circassian_corpus.py` ve izlenmeyen `100/102/MSD7` belgelerine dokunulmamış ve stage edilmemiştir.
