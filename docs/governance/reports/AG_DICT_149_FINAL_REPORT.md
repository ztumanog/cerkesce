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
| 1 | **Başlangıç / Bitiş HEAD** | `d6cf44da` → *(commit sonrası güncellenecek)* |
| 2 | **İncelenen ADY Lexeme sayısı** | **5.394** (köksüz ADY havuzunun tamamı) |
| 3 | **Yeni doğrulanan Root bağlantısı** | **+310** (`D1: 142`, `D2: 168`) |
| 4 | **Yeni doğrulanan WordFamily bağlantısı** | **+310** (tümü kanonik WF ile senkron, `0` `WF-BORROWING`) |
| 5 | **Birleştirilen/kaldırılan mükerrer kök (Paket B)** | **29** (tümü 0 canlı referanslı doğrulandı; `14` HOLD) |
| 6 | **Kaldırılan bozuk/bileşik artefakt kök (Paket C)** | **10** (tümü 0 canlı referanslı doğrulandı; `2` HOLD) |
| 7 | **Kalan HOLD / REVIEW** | Üyesiz kök: **30** (`14` Paket B + `2` Paket C + `14` izole) · Riskli ADY HOLD: **4** (`L-ADY-M80-0210`, `L-ADY-M80-1848`, `L-ADY-COV-053`, `ADY-110-0070`) · SQLite/kalite kapısında elenen: **20** kısa kök + **7** zayıf D1 + **53** zayıf/hatalı D3 + **347** eşleşme/homonim/anlam çelişkisi |
| 8 | **Önceki / Sonraki eksik bağlantı sayıları** | `rootId` boş: `5.437` (`d6cf44da` başlangıç; `AG-DICT-148`: `5.379`) → **`5.127`** (`-310`) · `wordFamilyId` boş: `5.440` (`AG-DICT-148`: `5.382`) → **`5.130`** (`-310`) · `roots.json`: `4.682` → **`4.643`** (`-39`) |
| 9 | **Kanıt kaynakları (salt-okunur `?mode=ro`)** | `D:\Belgeler\Adıgece\dictionary.db` (`35` sözlük, `199.844` madde) · `D:\Belgeler\Adıgece\_ocr_norm\circassian_corpus.db` (`351` belge, `28.116` sayfa, FTS5) · `output/adigabze_harvest_20261226/deliverables/disk_adigabze_dictionary.sqlite` (`form_key` indeksli) · `output/amaltus_kumahov_tumu/AMALTUS_KUMAHOV_TUMU.csv` (`1.010` anahtar) |
| 10 | **Doğrulama kapıları** | `validate:data`: **57/57 PASS** · `report:governance`: **PASS** · Diğer kapılar aşağıda |
| 11 | **Kanonik uygulama commit kimlikleri** | Paket B/C: `5e16e0c` · Paket D1: `d1c6796` · Paket D2: `711d555` |
| 12 | **Push durumu** | Tam Vitest **%100 PASS** sonrası normal fast-forward push |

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
| `npm run validate:data` | **57/57 PASS** (`0` kırık ref, `0` üyesiz WF, `0` mükerrer ID) |
| `npm run report:governance` | **PASS** |
| `npx tsc --noEmit` | *Doğrulanıyor* |
| `npm run lint` | *Doğrulanıyor* |
| `npm run test:cert -- --maxWorkers=1 --testTimeout=15000` | *Doğrulanıyor* |
| Tam Vitest (`--maxWorkers=2`) | *Doğrulanıyor* |
| `npm run build` | *Doğrulanıyor* |
