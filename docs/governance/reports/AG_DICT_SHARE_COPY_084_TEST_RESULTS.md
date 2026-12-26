# AG-DICT-SHARE-COPY-084 — Doğrulama ve Test Sonuçları

**Tarih:** 2026-12-26  
**Son Kod/Test Commit:** `eef4b9ae9fd5323bfcd40201e2cab3039ca6ecef`

## 1. Zorunlu Doğrulama Kapıları

| Kapı | Sonuç | Detay |
|---|---|---|
| `npm run report:governance` (izole worktree `gov-verify-084`) | **PASS** | Çıkış kodu `0`, **7/7** geçerli JSON, `ALL=48.729 (ADY 9.292 + KBD 33.242 + COMMON 6.195)`, `structuralErrors: 0`, `M3: NO-GO`. Ana çalışma ağacı `public/admin-reports/*.json` üzerine yazılmadı; geçici worktree kaldırıldı. |
| `npm run validate:data` | **PASS** | **57/57** kontrol geçti (`48.729` lexeme, `4.673` kök) |
| `npx tsc --noEmit` | **PASS** | **0 hata** |
| `npm run test:cert` | **PASS** | **23/23 dosya · 103/103 test** (10.63s) |
| `shareCopy084.test.ts` (14 senaryo) | **PASS** | **14/14 test** (28ms) |
| `dailyWord081D.test.ts` | **PASS** | **4/4 test** |
| `dictionaryDisplayIntegrity082.test.ts` | **PASS** | **10/10 test** |
| `ClientLightweightIndex001.test.ts` | **PASS** | **4/4 test** |
| Tam Vitest (`rtk npx vitest run`) | **PASS (retry ile)** | Paralel yoğun yükte **286/287 dosya · 1.644/1.645 test** geçti; tek CPU-flake `SearchCacheConsistency047.test.ts` (`127.8ms < 100ms`) tekil yeniden koşuda **3/3 PASS** → etkili **287/287 dosya · 1.645/1.645 test** |
| `npm run build` | **PASS** | Next.js 16.4.6 (Turbopack), **64/64 statik sayfa**, 0 hata |

## 2. Canlı Tarayıcı Doğrulaması (`http://127.0.0.1:3099`)

Sunucu: `PORT=3099 HOSTNAME=127.0.0.1 npm run start:standalone` (doğrulama sonrası kapatıldı).  
Alt ajan: `Share Copy 084 Live Verifier` (`flash`).

| Adım | Sonuç | Gözlem |
|---|---|---|
| `/sozluk` + `псынэ` çekmecesi | **PASS** | HTTP 200; 24 sonuç; ilk kart açıldı |
| `Kopyala` düğmesi | **PASS** | Düğme `Kopyalandı` oldu; toast **`Tüm sözlük bilgileri kopyalandı`** göründü; manuel `<textarea>` açılmadı |
| `Paylaş` → Kare (`1:1`) | **PASS** | `360×360` blob PNG; mavi-lavanta gradyan, motifler, logo, `псынэ`, anlam, örnek, kaynak, QR (`QR hedefi: https://acikmektep.com/lexeme/L-PSYNE`) |
| `Paylaş` → Story (`9:16`) | **PASS** | `260×368` blob PNG; 3 aksiyon düğmesi kesintisiz görünür |
| Mobil `390×844` Story modu | **PASS** | Yatay taşma yok (`375px`), tüm düğmeler `≥ 44px` ve görünür alanda |
| `/` `Günün Kelimesi` `Paylaş` | **PASS** | `къэгъэчэн` (`çatlatmak`) Kare `360×360` blob PNG hatasız |
| Konsol & Ağ | **PASS** | **0 konsol hatası**, **0 HTTP ≥ 400** (50 istek içinde) |

- Host-doğrulamalı son ekran görüntüsü: `browser_evidence/db047154-4938-4b7d-9197-f27fd0abf947/final_step_20.png`
- Ziyaret edilen origin: `http://127.0.0.1:3099` (engellenen origin yok)

## 3. Kanonik Veri ve Etiket Bütünlüğü

- 6 kanonik JSON dosyasının SHA-256 değerleri **0 bayt değişiklik** ile aynı (`lexemes.json`: `CECDA1328AC4FA3E1015EDB5933CE18161313BB59F5ED19C444BEC56E5FFADF8`).
- `v1.0.0-data-certified` → `26757bbe3caf11bd5774400e226c9e9852c3a6ce` (değişmedi).
- M3 V1/V2 değiştirilmedi (`NO-GO`).
- 28 paralel oturum dosyasına dokunulmadı.
