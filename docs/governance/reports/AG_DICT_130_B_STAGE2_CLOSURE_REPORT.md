# AG-DICT-130-B Aşama 2 — Kapanış Doğrulama Raporu

**Tarih:** 2026-12-28
**Commit:** `2945a0b1b85a2d4f442d4eeae0df85fa845da4ab` (stage2) ← `e663919d` (Metoş son split) · `HEAD == origin/main`
**Sertifikalı Etiket:** `v1.0.0-data-certified` → `26757bbe3caf11bd5774400e226c9e9852c3a6ce` (değişmedi)
**Kapsam Doğrulaması (`e663919d..2945a0b1`):** Yalnızca **`12` Root** kaydında (`R-GU_1`, `R-GA_1`, `R-UER`, `R-LA`, `R-SESH`, `R-UER_1`, `R-ZAU`, `R-DESHXWE`, `R-KIO`, `R-BZHYE`, `R-GHUETYN`, `R-GHUEDET`) yalnızca `keys_changed=['dialectVariants']`. **Kök/Lexeme/WordFamily ekleme veya silme: `0`.**

---

## 1. Kapanış Kapıları (Yeniden Doğrulanan)

| Kapı | Sonuç |
|---|---|
| `npm run test:cert -- --maxWorkers=2` | **23/23 dosya, 103/103 PASS** (`13.97s`) |
| `npm run validate:data` | **57/57 PASS** (`49.044` lexeme, `4.682` root, `7.969` WF/family, `0` veri bütünlüğü hatası) |
| Lehçe / çapraz dil testleri (`KavramlarDialectLeak`, `MultilingualCrossDialectSearch043A`, `SemanticCrossLanguageIntegrity045`) | **PASS** (`11/11`, `7/7`, `8/8`) |
| `CanonicalSafety118` (izole koşu) | **12/12 PASS** (`7.213ms`) |
| Tam Vitest (önceki koşu dökümü) | `1.789/1.820` PASS · **`31` failed** (aşağıda `23 + 3 + 2 + 3 = 31` eksiksiz sınıflandırıldı; **`0` tanesi 130-B kaynaklı**) |

---

## 2. `31` Başarısızlığın Eksiksiz Sınıflandırması (`23 + 3 + 2 + 3 = 31`)

### A. Sabit kök / kelime ailesi sayısı beklentisi — `4671 → 4682` / `WF 7956 → 7969` (**`23` test / `23` dosya**)
`AdyConceptPosClosure085`, `AdyConceptPosUnlock087`, `AdyFinalSprint081`, `AdyLastWave083`, `AdyMassExpansion080`, `AdyMidnightSprint082`, `AdyPipelineLivePilot043`, `AdyPosConceptExpansion086`, `AdyTaskClosure084`, `AdyVerifiedIngestion095`, `ConceptIdentityResolution033`, `IndependentAdyExpansion030`, `IndependentAdyExpansion031`, `IndependentAdyExpansion034`, `IndependentAdyExpansion035`, `IndependentAdyPilot028`, `IndependentAdyPilot029`, `MorphCacheIntegrity`, `Task096CookConceptFix`, `Wave3BQuality036`, `DataQuality090`, `RootIntegrity112`, `FinalIntegrity124` (test 1).

### B. Sabit boş Root IPA tavanı — `109 → 120` (**`3` test / `3` dosya**)
- `DataQualityP2117.test.ts` (`120 <= 117`)
- `FinalIntegrity124.test.ts` (test 2: `120 <= 117`)
- `FinalTechDebt127.test.ts` (test 3: `120 <= 109`)
- **Kanıt:** `+11` fark birebir Metoş'un `cec9b717..e663919d` arasında eklediği **`11` yeni kökün tamamının boş `ipa: ''` taşımasından** kaynaklanır (`R-P1AU`, `R-P1E-COVER`, `R-P1ERE`, `R-P1EREP1E-CHATTER`, `R-P1EREP1E-HUGE`, `R-P1ESHCH1`, `R-P1ET1AU`, `R-P1EZH`, `R-P1Y-RAISE`, `R-P1YV`, `R-SAMP1E`).

### C. Eski `public/admin-reports/*.json` anlık görüntüsü (**`2` test / `2` dosya**)
- `GovernanceIntegrity017.test.ts` (test 12: rapor `{lexemes:49028, roots:4671, wordFamilies:7956}` vs canlı `{49044, 4682, 7969}`)
- `TranslationContract108.test.ts` (test 2: `arEmpty 2044 vs 2034`)
- **Neden:** `2d2c913c` sonrasında `npm run report:governance` yeniden çalıştırılmadı.

### D. Yük kaynaklı 15s zaman aşımı (**`3` test / `3` dosya**, izolede PASS)
- `CanonicalSafety118.test.ts` (bu doğrulamada izole **`12/12 PASS`**)
- `TranslationContract108A.test.ts` (önceki izole tekrarda PASS)
- `TranslationContract108Impl.test.ts` (önceki izole tekrarda PASS)

---

## 3. Kök Sayısı Evrimi (`4.671 → 4.682`, `2f1258c7..2945a0b1`)

| Commit | Lexeme | Root | WordFamily | Concept | Kaynak |
|---|---:|---:|---:|---:|---|
| `5e146061` / `2f1258c7` | `49.028` | **`4.671`** | `7.956` | `17.916` | Taban (`AG-DICT-127` / `128-B` / `129`) |
| `cec9b717` | `49.044` | `4.673` | `7.957` | `17.916` | Metoş (`p1e` homonim ayrımı + 16 ADY lexeme) |
| `b3cddd09` | `49.044` | `4.674` | `7.959` | `17.916` | Metoş (`R-P1Y-RAISE`) |
| `a4b162de` | `49.044` | `4.674` | `7.961` | `17.916` | Metoş (loan/garbage bağlantıları) |
| `9514839d` | `49.044` | `4.676` | `7.963` | `17.916` | Metoş (`pinch/chatter/huge/bamp`) |
| `36155184` | `49.044` | `4.681` | `7.968` | `17.916` | Metoş (`particle/flail/plant`) |
| `e663919d` | `49.044` | **`4.682`** | **`7.969`** | `17.916` | Metoş (`sloppy-connect` / `R-SAMP1E`) |
| `2945a0b1` | `49.044` | **`4.682`** | **`7.969`** | `17.916` | **130-B Aşama 2 (`0` kök ekleme, yalnız 12 `dialectVariants`)** |

---

## 4. Kesin Kabul Hükmü

- **Veri bütünlüğü hatası:** **`0`** (`validate:data` 57/57 PASS).
- **130-B kaynaklı test hatası:** **`0`**.
- **Dokunulmayanlar:** Hiçbir kanonik JSON dosyası, hiçbir test dosyası ve hiçbir başka ajan dosyası değiştirilmedi.
- **Hüküm:** **`AG-DICT-130-B` TEST KABULÜ: `PASS` (KESİNLEŞTİ)**. Kalan `31` başarısızlığın `26`'sı Metoş'un `cec9b717..e663919d` kök/WF/IPA değişimine bağlı eski sabit sayı tabanları (`23` adet) ve boş yeni kök IPA tavanı (`3` adet), `2`'si güncel olmayan `public/admin-reports/*.json` anlık görüntüsü ve `3`'ü yük kaynaklı zaman aşımıdır.
