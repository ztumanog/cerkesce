# AG-DICT-GRAPH-M3-050-TEST-RESULTS — Doğrulama ve Test Sonuçları

**Tarih:** 2026-12-26
**Test Edilen HEAD:** `5f1a2376` (`WP A: 1dc899f9` + `WP B: 5f1a2376`)

---

## 1. Nihai 6 Doğrulama Kapısı

| # | Kapı | Komut | Sonuç | Detay |
|---:|---|---|---|---|
| 1 | Yönetişim Raporu | `npm run report:governance` | **PASS** | Exit 0; `data-health.json` `"gitCommit": "5f1a2376"`, tüm `TR/EN/RU` sızıntı sayaçları `0`, `totalStructuralErrors: 0` |
| 2 | Kanonik Veri Kapısı | `npm run validate:data` | **PASS** | **57/57** kontrol PASS (`SONUC: TUM KONTROLLER GECTI`) |
| 3 | TypeScript | `npx tsc --noEmit` | **PASS** | **0** hata |
| 4 | Sertifikasyon Testleri | `npm run test:cert` | **PASS** | **23/23** dosya, **103/103** test PASS (`8,23s`) |
| 5 | Tam Vitest Paketi | `npx vitest run` | **PASS** | **274/274** dosya, **1.578/1.578** test PASS (`116,35s`) *(1. koşuda bilinen paralel yük zamanlama dalgalanması: `SearchCacheConsistency047.test.ts` `109,57 ms` vs `<100 ms`; temiz tam yeniden koşuda %100 PASS)* |
| 6 | Production Build | `npm run build` | **PASS** | Exit 0; Next.js 16.4.6 (Turbopack) **64/64** statik sayfa |

---

## 2. Hedefli Regresyon Paketleri

| Paket | Dosya / Test | Sonuç |
|---|---|---|
| WP A Grafik Paketleri | `P5S5_02_GraphTraversalCert`, `MeaningGraph`, `FileBasedConceptGraphRepository`, `ConceptLetterGraphIntegrity` | **4/4 dosya, 17/17 PASS** |
| WP B M3 & Çekim Paketleri | `M3ConsumerSafety050` *(8 yeni test)*, `InflectionHandler` (×2), `InflectionWiring`, `MorphemeReferenceContract030`, `MorphemeV2` (×4) | **10/10 dosya, 89/89 PASS** (`4,20s`) |

---

## 3. Bütünlük Hash Doğrulamaları

| Dosya / Etiket | Beklenen | Gerçek | Durum |
|---|---|---|---|
| `public/data/linguistic/morphemes.json` (V1, 373) | `A5F976FDAD550AAC1B31102B2582451C554CEC08FA36696A344F7A094BEB9B3C` | `A5F976FDAD550AAC1B31102B2582451C554CEC08FA36696A344F7A094BEB9B3C` | **PASS** |
| `public/data/linguistic/morphemes_v2.json` (V2, 387) | `6199BC1CA2B35E3C2DFC6A82934DAA2EB2B55F2376E1381FEB60737A00DCD277` | `6199BC1CA2B35E3C2DFC6A82934DAA2EB2B55F2376E1381FEB60737A00DCD277` | **PASS** |
| `v1.0.0-data-certified` | `26757bbe3caf11bd5774400e226c9e9852c3a6ce` | `26757bbe3caf11bd5774400e226c9e9852c3a6ce` | **PASS** |
