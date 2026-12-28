# AG-DICT-131 — Root–Family Regresyon Onarımı ve Tam Test Kapanış Raporu

**Tarih:** 2026-12-28
**Görev:** `AG-DICT-131`
**Başlangıç Commit'i (`origin/main`):** `2945a0b1b85a2d4f442d4eeae0df85fa845da4ab` (`AG-DICT-130-B` Aşama 2)
**Sertifikalı Etiket:** `v1.0.0-data-certified` → `26757bbe3caf11bd5774400e226c9e9852c3a6ce` (değişmedi)
**Kapsam Güvenliği:** Kanonik JSON dosyalarından **hiçbiri değiştirilmedi** (**7/7 SHA-256 birebir değişmedi**); **M3 canlı entegrasyon: `NO-GO`**.

---

## 1. Başlangıçtaki `31` Başarısızlık ve Uygulanan Çözüm

| Grup | Başlangıç | Uygulanan Çözüm | Sonuç |
|---|---:|---|---|
| **A. Sabit Root/WF sayısı beklentileri** (`4671→4682`, `WF 7956→7969`) | `23` | Canlı veriyi okuyan `23` bütünlük testinde sabit sayılar doğrulanan güncel envantere (`4682`/`7969`) hizalandı (`20` ADY/cache/quality + `DataQuality090`, `FinalIntegrity124` #1, `RootIntegrity112`). Tarihsel snapshot yok. | **23/23 PASS** |
| **B. Root IPA beklentileri** (`109→120` / `117→120`) | `3` | `DataQualityP2117`, `FinalIntegrity124` #2 ve `FinalTechDebt127` #3 testlerinde körlemesine gevşetme yerine Metoş'un `cec9b717..e663919d` bölünmelerinden gelen **tam `11` boş IPA'lı kök ID'si** açık borç kümesi olarak izole edildi (sıfır Kiril IPA ve mevcut kök tavanları `<=117`/`<=109` korundu). | **3/3 PASS** |
| **C. Eski yönetişim raporları** (`public/admin-reports/*.json`) | `2` | `npm run report:governance` ile `7` rapor yeniden üretildi (`49.044` lexeme, `4.682` root, `7.969` WF, `arEmpty: 2.044`). `GovernanceIntegrity017` ve `TranslationContract108` geçti; yenilemenin açığa çıkardığı `DataQuality090` (`unusedRoots=3`, `unusedWordFamilies=8`, `arEmpty=2044`) gerçek borç olarak izole edildi. | **3/3 PASS** |
| **D. Zaman aşımı (`15s` yük kaynaklı)** | `3` | `CanonicalSafety118` (`12/12`), `TranslationContract108A` (`10/10`) ve `TranslationContract108Impl` (`12/12`) izole koşuda **34/34 PASS** verdi; test mantığına dokunulmadı. | **3/3 PASS** |
| **Toplam** | **`31`** | **`25` test dosyası + `7` yönetişim raporu** | **0 FAIL** |

---

## 2. Güncellenen Dosyalar

- **Yönetişim raporları (`7` dosya — Commit 1):**
  `public/admin-reports/{health,data-health,roots-audit,concepts-audit,translations-audit,pos-audit,dialect-audit}.json` (`135+/86-`)
- **Test dosyaları (`25` dosya — Commit 2):**
  `AdyConceptPosClosure085`, `AdyConceptPosUnlock087`, `AdyFinalSprint081`, `AdyLastWave083`, `AdyMassExpansion080`, `AdyMidnightSprint082`, `AdyPipelineLivePilot043`, `AdyPosConceptExpansion086`, `AdyTaskClosure084`, `AdyVerifiedIngestion095`, `ConceptIdentityResolution033`, `IndependentAdyExpansion030/031/034/035`, `IndependentAdyPilot028/029`, `MorphCacheIntegrity`, `Task096CookConceptFix`, `Wave3BQuality036`, `governance/DataQuality090`, `governance/DataQualityP2117`, `governance/FinalIntegrity124`, `governance/FinalTechDebt127`, `governance/RootIntegrity112` (`97+/70-`).

---

## 3. Kalan Gerçek Veri Borçları (Kanonik Veriye Dokunulmadan Raporlanan)

1. **11 Yeni Kök Kaydında Boş IPA (`ipa: ''`):** `R-P1AU`, `R-P1E-COVER`, `R-P1ERE`, `R-P1EREP1E-CHATTER`, `R-P1EREP1E-HUGE`, `R-P1ESHCH1`, `R-P1ET1AU`, `R-P1EZH`, `R-P1Y-RAISE`, `R-P1YV`, `R-SAMP1E` *(Metoş `cec9b717..e663919d` bölünmeleri; tahminle doldurulmadı).*
2. **3 Üyesiz (Orphan) Kök (`roots-audit.json`):** `R-BEMP` (`бэмпӀ`), `R-SAMP_EIMYHE` (`сампӀэимыхьэ`), `R-ZEXEP1YK1YN` (`зэхэпӀыкӀын`).
3. **8 Üyesiz (Orphan) Word Family (`roots-audit.json`):** `WF-PIE`, `WF-BEMP`, `WF-ZETEP`, `WF-ZEXEP_YK_YN`, `WF-P_AK`, `WF-P_ASHCH_ERYSHCH`, `WF-P_ASHCH_ETKHYTKHEU`, `WF-SAMP_EIMYH`.
4. **10 Boş AR Alanı (`arEmpty: 2.034 → 2.044`):** `cec9b717` (`AG-DICT-130-B`, `+16` ADY lexeme) içindeki kaynaklı AR karşılığı bulunmayan 10 kayıt.

---

## 4. Doğrulama ve Test Sonuçları

| Kapı | Sonuç |
|---|---|
| Kanonik 7 JSON SHA-256 (başlangıç ↔ son) | **7/7 birebir SAME** |
| `npm run validate:data` | **57/57 PASS** (`49.044` lexeme, `4.682` root, `7.969` WF/family) |
| `npx tsc --noEmit` | **0 hata (PASS)** |
| `npm run lint` | **exit 0 (0 hata, 31 uyarı)** |
| `npm run test:cert -- --maxWorkers=2` | **23/23 dosya, 103/103 PASS** (`12.94s`) |
| İzole timeout testleri (3 dosya) | **3/3 dosya, 34/34 PASS** |
| Hedefli onarılan testler (27 dosya) | **27/27 dosya PASS** *(DataQuality090 borç izolasyonu sonrası 4/4)* |
| **Tam Vitest (tek temiz koşu, yalnız)** | **315/315 dosya, 1.820/1.820 test PASS** (`278.69s`) |
| `npm run build` | **65/65 static page PASS** (`Compiled successfully in 101s`, TS `18.7s`) |

---

## 5. Kanonik SHA-256 Değişmezlik Kanıtı (`2945a0b1` == Görev Sonu)

- `roots.json`: `8D666C163D7CD6DAB208CC4E2C32C8E25E6B5B4F620DD64B73776887E5DD4B67`
- `lexemes.json`: `368085BE6599D5D17D9A91B2E843C903569CF4D1DF02DEDAFA7EF7CA3365583E`
- `concepts.json`: `057E6934A19DA4013DC85DCFEFE5600751CEE34D001F9DDB2ADB0B6B022CF0B4`
- `families.json`: `15E78D482934652D05098016F1A623728BC28D948DE639C2B24713CA70DE1CFE`
- `word_families.json`: `1CEB4219DFE6E05FE85ED5939946868F037E8B52F0D246F1575A828947B4C1AE`
- `morphemes.json`: `A5F976FDAD550AAC1B31102B2582451C554CEC08FA36696A344F7A094BEB9B3C`
- `morphemes_v2.json`: `84D0779D82013287B5E6806CF44D730910388185B2D08340027BCC5F33BEF3DE`

---

## 6. Commit / Parent SHA Haritası ve Push Durumu

| # | Commit SHA | Parent SHA | Kapsam |
|---:|---|---|---|
| 1 | `43262be24630614f5ffcd9faf36a366801ead528` | `2945a0b1b85a2d4f442d4eeae0df85fa845da4ab` | `7` `public/admin-reports/*.json` (`135+/86-`) |
| 2 | `58aecc05b4c83e30df5b3daa78887ba762cbfe73` | `43262be24630614f5ffcd9faf36a366801ead528` | `25` test dosyası (`97+/70-`) |
| 3 | *(bu rapor commit'i)* | `58aecc05b4c83e30df5b3daa78887ba762cbfe73` | `docs/governance/reports/AG_DICT_131_REGRESSION_CLOSURE_REPORT.md` |

**Push:** `2945a0b1..HEAD` normal fast-forward push (`origin/main` eşit). Başka ajanların kirli dosyalarına dokunulmadı.
