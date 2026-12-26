# AG-DICT-DICTIONARY-DISPLAY-INTEGRITY-082 — Doğrulama ve Test Sonuçları

**Tarih:** 2026-12-26  
**Son Kod/Test Commit:** `03372bc21a4a204afb9bef5cace35df33769ae41`

## 1. Otomatik Kapılar

| Kapı | Sonuç | Detay |
|---|---|---|
| `npx tsc --noEmit` | **PASS** | 0 hata |
| `rtk npm run validate:data` | **PASS** | 57/57 kontrol geçti (`48.729` lexeme, `4.673` kök, `6.257` bağımsız ADY) |
| `rtk npm run test:cert` | **PASS** | **23/23 dosya · 103/103 test** (8.29s) |
| `dictionaryDisplayIntegrity082.test.ts` | **PASS** | **10/10 test** (6.49s — `suffix` düzeltmesi sonrası) |
| `ClientLightweightIndex001.test.ts` | **PASS** | **4/4 test** |
| `LexemeSourceProvenance041.test.ts` | **PASS** | **5/5 test** |
| Tam Vitest (`rtk npx vitest run`) | **PASS (retry ile)** | Paralel yoğun yükte **285/286 dosya · 1.629/1.630 test** geçti; tek CPU-flake `SearchCacheConsistency047.test.ts` (`108.19ms < 100ms`) tekil yeniden koşuda **3/3 PASS** → etkili toplam **286/286 dosya · 1.630/1.630 test** |
| `npm run build` | **PASS** | Next.js 16.4.6 (Turbopack), **64/64 statik sayfa**, 0 hata |
| `npm run report:governance` | **ATLANDI (paralel oturum koruması)** | `scripts/report-governance.mjs` doğrudan `public/admin-reports/*.json` dosyalarına yazdığı ve bu 6 dosya paralel oturum tarafından hâlihazırda değiştirilmiş olduğu için üzerine yazılmadı; kanonik JSON dosyalarında 0 bayt değişiklik yapıldı |

## 2. Canlı Tarayıcı Doğrulaması (`http://127.0.0.1:3099`)

Sunucu: `PORT=3099 HOSTNAME=127.0.0.1 npm run start:standalone` (doğrulama sonrası kapatıldı).  
Alt ajan: `Display Integrity 082 Verifier` (`flash`).

| Adım | Hedef | Gözlenen Değer | Sonuç |
|---|---|---|---|
| 1 | `GET /sozluk` | HTTP 200, başlık `Çerkesce Sözlük` | **PASS** |
| 2 | `псынэ` araması | `Sonuçlar (24)`, ilk kart `псынэ` (`Ortak · isim · pınar, kaynak`, `14 sözlükte kayıtlı`) | **PASS** |
| 3–4 | `псынэ` çekmecesi (`L-PSYNE`) | Sayaç çubuğu: `1 benzersiz anlam · 4 çeviri dili · 14 kaynak sözlük · Lehçe: Ortak (COMMON)` (`14 anlam` / `6 dil` hatası yok)<br>TR (`true`): `pınar, kaynak`<br>EN (`true`): `well, spring, source`<br>RU (`true`): `колодец, родник, источник`<br>AR (`true`): `عين الماء، الينبوع/ البئر` | **PASS** |
| 5 | `цуакъэ` çekmecesi (`L-ADY-TSUAK1E`) | Sayaç çubuğu: `1 benzersiz anlam · 3 çeviri dili · 10 kaynak sözlük · Lehçe: Batı (ADY)`<br>TR (`true`): `ayakkabı`<br>EN (`true`): `shoes, footwear`<br>RU (`true`): `обувь`<br>AR (`false`): `Karşılık henüz doğrulanmadı` (Türkçe sızıntısı yok) | **PASS** |
| 6 | `/lexeme/L-PSYNE` | HTTP 200; 4 dil kartı ayrı ve `data-verified="true"` | **PASS** |
| 7 | `/arama` | HTTP 200; DOM ve `aria-label` içinde `Popüler arama` eşleşmesi **0** | **PASS** |
| 8 | Konsol & Ağ | 0 konsol hatası, 0 HTTP ≥ 400 yanıtı (yalnızca Next.js gezinme sırasında iptal edilen `_rsc` prefetch istekleri) | **PASS** |

- Host-doğrulamalı son ekran görüntüsü: `browser_evidence/4f08d878-0679-4d1c-962a-de2e4116080c/final_step_14.png`
- Ziyaret edilen origin: `http://127.0.0.1:3099` (engellenen origin yok)
- **Not:** Canlı `/api/search` yanıtı `dictionaryEvidence` alanını taşımadığı için `псынэ` çekmecesi `sourceRecordCount === sourceDictionaryCount === 14` hesaplamış ve ek `16 kaynak kaydı` etiketini göstermemiştir. Birim test (`#8`) `dictionaryEvidence.sourceCount: 16` verildiğinde `sourceDictionaryCount: 1` / `sourceRecordCount: 16` ayrımını doğrulamaktadır.

## 3. Kanonik SHA-256 Bütünlük Kontrolü (0 Bayt Değişiklik)

| Dosya | SHA-256 | Durum |
|---|---|---|
| `public/data/linguistic/lexemes.json` | `CECDA1328AC4FA3E1015EDB5933CE18161313BB59F5ED19C444BEC56E5FFADF8` | **DEĞİŞMEDİ** |
| `public/data/linguistic/roots.json` | `98890714A80A28BB4BB6B41183C7563D74A4DDB8C6025EDD677E945185C45B74` | **DEĞİŞMEDİ** |
| `public/data/linguistic/word_families.json` | `800A8E913B8C502D5FFE356BB163A5917F2198C682BB6A9C33DF9D71B0F76BA7` | **DEĞİŞMEDİ** |
| `public/data/linguistic/concepts.json` | `F70E08BAD7E69E43EF1B26E79016E8FDECDE61DA1E65E15F4B3A667679ADB03C` | **DEĞİŞMEDİ** |
| `public/data/linguistic/morphemes.json` | `A5F976FDAD550AAC1B31102B2582451C554CEC08FA36696A344F7A094BEB9B3C` | **DEĞİŞMEDİ** |
| `public/data/linguistic/morphemes_v2.json` | `6199BC1CA2B35E3C2DFC6A82934DAA2EB2B55F2376E1381FEB60737A00DCD277` | **DEĞİŞMEDİ** |
