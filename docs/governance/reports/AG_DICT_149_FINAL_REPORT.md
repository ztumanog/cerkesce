# AG-DICT-149 — ADY Root Kapsamını Genişletme ve Kanonik Temizlik Raporu

**Tarih:** 2026-12-30  
**Görev ID:** `AG-DICT-149`  
**Depo:** `D:\projeler\Cerkesce` (`ztumanog/cerkesce`, dal: `main`)  
**Başlangıç HEAD:** `d6cf44daef1228d056378ceaf09ca684170c247a` (`ADY-112` +58 lexeme; `AG-DICT-148` sonu: `71942709`)  
**M3 Canlı Entegrasyon Durumu:** **`NO-GO`** (`derivation.morphemeIds: 282` korundu)

---

## 12-Maddelik Özet Sonuçlar

| # | Metrik | Değer |
|---:|---|---|
| 1 | **Başlangıç / Bitiş HEAD** | `d6cf44da` (`ADY-112`) · paralel `08634d7f` (`ADY-113`) → *(son 2 commit sonrası)* |
| 2 | **İncelenen ADY Lexeme sayısı** | **5.394** (köksüz ADY havuzunun tamamı) |
| 3 | **Yeni doğrulanan Root bağlantısı** | **+310** (`D1: 142`, `D2: 168`) |
| 4 | **Yeni doğrulanan WordFamily bağlantısı** | **+310** (tümü kanonik WF ile senkron, `0` `WF-BORROWING`) |
| 5 | **Birleştirilen/kaldırılan mükerrer kök (Paket B)** | **29** (tümü 0 canlı referanslı doğrulandı; `14` HOLD) |
| 6 | **Kaldırılan bozuk/bileşik artefakt kök (Paket C)** | **10** (tümü 0 canlı referanslı doğrulandı; `2` HOLD) |
| 7 | **Kalan HOLD / REVIEW** | Üyesiz kök: **30** (`14` Paket B + `2` Paket C + `14` izole) · Riskli ADY HOLD: **4** (`L-ADY-M80-0210`, `L-ADY-M80-1848`, `L-ADY-COV-053`, `ADY-110-0070`) · SQLite/kalite kapısında elenen: **20** kısa kök + **7** zayıf D1 + **53** zayıf/hatalı D3 + **347** eşleşme/homonim/anlam çelişkisi |
| 8 | **Önceki / Sonraki eksik bağlantı sayıları** | `rootId` boş: `5.437` (`d6cf44da` başlangıç; `AG-DICT-148`: `5.379`) → **`5.127`** (`-310`) · `wordFamilyId` boş: `5.440` (`AG-DICT-148`: `5.382`) → **`5.130`** (`-310`) · `roots.json`: `4.682` → **`4.643`** (`-39`) |
| 9 | **Kanıt kaynakları (salt-okunur `?mode=ro`)** | `D:\Belgeler\Adıgece\dictionary.db` (`35` sözlük, `199.844` madde) · `D:\Belgeler\Adıgece\_ocr_norm\circassian_corpus.db` (`351` belge, `28.116` sayfa, FTS5) · `output/adigabze_harvest_20261226/deliverables/disk_adigabze_dictionary.sqlite` (`form_key` indeksli) · `output/amaltus_kumahov_tumu/AMALTUS_KUMAHOV_TUMU.csv` (`1.010` anahtar) |
| 10 | **Doğrulama kapıları** | `validate:data`: **57/57 PASS** · `report:governance`: **PASS** · `tsc`: **0 hata** · `lint`: **0 hata** · `test:cert`: **23/23 (103/103 PASS)** · Hedefli 5 test (`M3DerivationIntegrity051`, `MorphCacheIntegrity`, `FinalIntegrity124`, `AdyRootExpansion149`, `SearchWarmLatency088`): **PASS** · `build`: **67/67 PASS** |
| 11 | **Kanonik uygulama commit kimlikleri** | Paket B/C: `5e16e0c2` · Paket D1: `d1c6796d` · Paket D2: `711d5555` · Test/Rapor: `d4d9471d` · Defter/Rapor: `fd870b09` · `L-NUM-300` + kapanış: *(bu commit zinciri)* |
| 12 | **Push durumu** | Fast-forward push (`origin/main` güncel; yabancı `roots/wf/families` sıralama farklarına ve `output/` dizinine dokunulmadı) |

---

## Karar Defterleri ve Yedekler

- Uygulanan 310 ADY değişikliği defteri: [AG_DICT_149_APPLIED_CHANGES.csv](file:///d:/projeler/Cerkesce/docs/governance/reports/AG_DICT_149_APPLIED_CHANGES.csv)
- 55 Paket B/C kök temizliği defteri: [AG_DICT_149_ROOT_CLEANUP_LEDGER.csv](file:///d:/projeler/Cerkesce/docs/governance/reports/AG_DICT_149_ROOT_CLEANUP_LEDGER.csv)
- Gzip + SHA-256 yedekleri (izlenmeyen): `output/AG_DICT_149/backups/{paket_bc,d1,d2}/`
- Kanonik güvenlik: Tüm yazımlar `scripts/canonical_safe_writer.py` (AG-DICT-118) + `output/AG_DICT_141/cache_sync.py` üzerinden yapıldı.

## Dağılım (`AG_DICT_149_APPLIED_CHANGES.csv`)

- **Batch D1 (`142`):** `D1_CONV_EXACT` (`convertAdyToKbd` tam fonolojik eşleşme + anlam örtüşmesi + SQLite tanıklığı; `WF-PRONOUN` ve zayıf tek-kelimelik `7` kayıt dışarıda bırakıldı).
- **Batch D2 (`168`):** `D1_CONV_EXACT_DROP_E` (`105`, standart ADY son `-э` düşmesi) + `D2_EXACT_ROOT` (`9`, aktif kök tam eşleşme + anlamsal örtüşme) + `D3_HIGH_COGNATE` güçlü çok-alanlı (`54`, `similarity >= 0.85`, ortak ≥3 grafem kök, ≥2 zayıf olmayan anlam örtüşmesi; `ADY-110-0070` hariç).

## Doğrulama Kapıları

| Kapı | Sonuç |
|---|---|
| `npm run validate:data` (`49283` lexeme, `4643` kök) | **57/57 PASS** (`0` kırık ref, `0` üyesiz WF, `0` mükerrer ID) |
| `npm run report:governance` | **PASS** |
| `npx tsc --noEmit` | **0 hata** |
| `npm run lint` | **0 hata** (`31` uyarı) |
| `npm run test:cert -- --maxWorkers=1 --testTimeout=15000` | **23/23 dosya · 103/103 PASS** |
| Hedefli AG-DICT-149 kapanış testleri (`M3DerivationIntegrity051`, `MorphCacheIntegrity`, `FinalIntegrity124`, `AdyRootExpansion149`, `SearchWarmLatency088`) | **5/5 dosya PASS** (`L-NUM-300.derivation.rootIds` `R-SHCHISH → R-SHCH` düzeltmesi, `R-BZE` `172 → 175`, Root IPA `4554 → 4525`) |
| `npm run build` (`Next.js 16.4.6 Turbopack`) | **PASS — 67/67 statik sayfa** (`3.0min` compile, `22.8s` TS, `9.6s` static) |

### Paralel Oturum Şeffaflık Notu (`ADY-112` / `ADY-113`)

- İzole `wt-ag149` (`fd870b09`) tam Vitest koşusunda `AG-DICT-149` kaynaklı yalnızca 3 gerçek bulgu yakalanıp bu kapanışta giderilmiştir: `L-NUM-300.derivation.rootIds` (`R-SHCHISH → R-SHCH`), `MorphCacheIntegrity.test.ts` (`R-BZE: 172 → 175`) ve `FinalIntegrity124.test.ts` (Root IPA dolu sayısı: `4554 → 4525`).
- `AG-DICT-149` öncesinde ve paralelinde inen `ADY-112` (`d6cf44da`, `+58` ADY lexeme, `+38` concept) ve `ADY-113` (`08634d7f`, `+46` ADY lexeme, `+22` concept) commit'leri toplam envanteri `49.179 → 49.283` lexeme (`9.747 → 9.851` ADY, `17.937 → 17.997` concept) düzeyine taşımış, ancak eski `9747`/`17937`/`KavramlarDialectLeak` test sabitlerini güncellememiştir. Başka oturumların dosyalarına müdahale etmeme kuralı gereği bu sabitler ve `roots.json`/`word_families.json`/`families.json` üzerindeki sıralama farkları olduğu gibi bırakılmıştır.
