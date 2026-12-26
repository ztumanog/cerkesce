# AG-DICT-DATA-HEALTH-032 — Test ve Doğrulama Sonuçları

**Tarih:** 2026-12-26
**Doğrulanan Kod Commit:** `800e52628f91fb0bc7f3d0075886b7db3202fdb8` (ADG ek talimatı; önceki: `4dacbfc8`, `2d7b28ab`)

---

## 1. Altı Zorunlu Doğrulama Kapısı

| # | Kapı | Komut | Sonuç | Ayrıntı |
|---:|---|---|---|---|
| 1 | Governance Raporları | `npm run report:governance` | **PASS** | Çıkış `0`; 6 mevcut + 1 yeni `data-health.json` üretildi |
| 2 | Kanonik Veri Doğrulama | `npm run validate:data` | **PASS** | **57/57** kontrol geçti (`48.729` lexeme, `4.673` root, `0` sapma) |
| 3 | TypeScript | `npx tsc --noEmit` | **PASS** | **0** hata |
| 4 | Sertifikasyon Testleri | `npm run test:cert` | **PASS** | **23/23 dosya, 103/103 test** (`8.29s`) |
| 5 | Tam Vitest Paketi | `npx vitest run` | **PASS** | **273/273 dosya, 1.570/1.570 test** (`186.45s`, **0 hata**) |
| 6 | Üretim Derlemesi | `npm run build` | **PASS** | Next.js 16.4.6 (Turbopack), **64/64** statik sayfa |

---

## 2. 10 Zorunlu Regresyon Test Senaryosu (`src/tests/governance/DataHealth032.test.ts`)

| # | Senaryo | Sonuç |
|---:|---|---|
| 1 | `ALL.lexemes === ADY + KBD + COMMON` (sentetik + canlı `data-health.json`) | **PASS** |
| 2 | Tüm doluluk yüzdeleri `[0, 100]` aralığında; `filled + absent + empty = total` | **PASS** |
| 3 | Boş Root/WF bağlantısı yapısal hata sayılmaz; kırık ref ve lehçe-uyumsuz derivation sayılır | **PASS** |
| 4 | Mükerrer Lexeme ID ve mükerrer `CONFIRMED` Morpheme ID doğru tespit edilir | **PASS** |
| 5 | Eksik/bozuk `data-health.json` reddedilir; `globalSourceConflictLedger` `null` kalır | **PASS** |
| 6 | `isDataHealthStale` bayat ve güncel raporları `1000 ms` toleransla doğru ayırır | **PASS** |
| 7 | `PROPOSED` / `REVIEW` / `HOLD` sayıları doğru; eksik 031 CSV verisi `null` döner | **PASS** |
| 8 | Kaynak tanıklığı morfolojik kanıttan ayrıdır; M3 canlı entegrasyon **`NO-GO`** | **PASS** |
| 9 | Lehçe filtreleri `ADY`/`KBD`/`COMMON` izolasyonunu ve `absent` vs `empty` ayrımını korur | **PASS** |
| 10 | Mevcut `health.json` göstergeleri korunur ve `data-health.json` `ALL` toplamlarıyla eşleşir | **PASS** |
| 11 | `ADG` bağımsız kanonik kategori olarak izlenir (çift sayım yok, `ADY` ile karışmaz, eksik `byDialect.ADG` reddedilir) | **PASS** |
| 12 | M3 V1/V2 ayrımı (`v1FrozenCount` vs `v2Total`, `NO-GO`) ve `uniqueOpenDecisionKeys` (`25`, dinamik; eksikse `null`) doğrulanır | **PASS** |

*Testlerde sabit `48.729` gibi değişebilir üretim sayıları kullanılmamıştır.*

---

## 3. Kanonik Dosya Değişmezlik Kanıtı (SHA-256)

| Kanonik Dosya | Başlangıç == Kapanış SHA-256 | Durum |
|---|---|---|
| `lexemes.json` | `e46c9654abcc5704a390618fd5fc6903be4ca24b405ceff8bedfcdcd8192be3a` | **DEĞİŞMEDİ** |
| `roots.json` | `ca2878eee9da6b33cb4532359aea51bca36dc0ad3f0165acd7c71d49f7b8ebee` | **DEĞİŞMEDİ** |
| `word_families.json` | `3f57afe3505d50da335123f280c8be40aa7c48c236f63fc0dc795efab0befcd5` | **DEĞİŞMEDİ** |
| `concepts.json` | `f70e08bad7e69e43ef1b26e79016e8fdecde61da1e65e15f4b3a667679adb03c` | **DEĞİŞMEDİ** |
| `morphemes.json` | `a5f976fdad550aac1b31102b2582451c554cec08fa36696a344f7a094beb9b3c` | **DEĞİŞMEDİ** |
| `morphemes_v2.json` | `6199bc1ca2b35e3c2dfc6a82934daa2eb2b55f2376e1381feb60737a00dcd277` | **DEĞİŞMEDİ** |

- **Sertifikalı etiket `v1.0.0-data-certified`:** `26757bbe3caf11bd5774400e226c9e9852c3a6ce` *(değişmedi)*
- **M3 canlı entegrasyonu:** **`NO-GO`**
