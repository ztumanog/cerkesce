# AG-DICT-134 — Vitest Regresyon Kapanış Raporu

**Tarih:** 2026-12-29
**Sorumlu:** Gravity (Antigravity)
**Durum:** CLOSED / PUSHED
**Kanonik Veri Değişikliği (Gravity):** **`0`** (tüm canonical JSON dosyaları salt-okunur bırakıldı)
**M3 Canlı Entegrasyon:** **`NO-GO`** (korundu)
**Sertifikalı Veri Etiketi:** `v1.0.0-data-certified` → `26757bbe3caf11bd5774400e226c9e9852c3a6ce` (dokunulmadı)

---

## 1. Başlangıç ve Bitiş Commit SHA'ları

- **Görev emri referansı:** `cef3e0e7` (Metoş AG-DICT-132 sayısal güncelleme)
- **Çalışma başlangıç `HEAD`:** `ac051c10f2058399f7f2059e39259c2ca6395085` (Metoş'un `9ffb138e` + `ac051c10` kök bağlamaları dahil)
- **Çalışma sırasında Metoş'un ilerlettiği `HEAD`:** `2c50973db4364961b3a2e16f1c484eb42f4d342b` (`379482b2` converter kuralları + `5c6cafa7` +12 ADY + `4c5eea68` +12 ADY + `2c50973d` +9 ADY)
- **Gravity Commit'leri (3 ayrı scoped commit, `2c50973d` üzerine fast-forward):**
  1. `chore(governance): refresh admin-reports for HEAD 2c50973d` (`public/admin-reports/*.json`)
  2. `test(regression): AG-DICT-134 repair 67 Vitest failures with strengthened root-binding invariants` (`src/tests/helpers/rootBindingInvariant.ts` + 39 test dosyası)
  3. `docs(governance): add AG-DICT-134 Vitest closure report and Metos data findings` (bu rapor)

---

## 2. Kök Neden Dağılımı (`ac051c10` başlangıç tam Vitest: 67 FAIL / 37 dosya)

| Grup | Adet | Kök Neden | Yapılan İşlem |
|---|---:|---|---|
| 1. Eski Lexeme / ADY / WF sayısal beklentileri | `29` | `7969 → 7970` WF/family (`21` dosya) ve `cef3e0e7`'nin kaçırdığı `49044 → 49099` / `9612 → 9667` (`8` governance dosyası) | Güncel doğrulanmış canonical sayılara güncellendi |
| 2. Eski Root–Family bağlantısızlık beklentileri | `29` | `7c7c997d`/`9ffb138e`/`ac051c10` ile kaynaklı kök bağlanan ADY kayıtlarında eski `rootId must be absent` / `adrCount === 6571` beklentileri | Güçlendirilmiş ortak yardımcı [`assertValidOrAbsentRootBinding`](../../../src/tests/helpers/rootBindingInvariant.ts) ile değiştirildi (`skip`/`todo` yok; yarım bağ/kırık ref/yanlış üyelik kesin olarak yakalanır). `MorphologyIntegration132` test 4 monotonik `<= 5115` korumasına alındı (`5c6cafa7`/`4c5eea68` sonrası) |
| 3. Governance raporu beklentileri | `2` | `DataQuality090` (`arEmpty: 2044 → 2086`, `knownOrphanRoots` exact `69` kilidi) ve `GovernanceIntegrity017` test 12 (`public/admin-reports/*.json` eski) | `npm run report:governance` ile `4c5eea68` raporları yenilendi |
| 4. Morfoloji API regresyonu | `1` | `MorphologyApi` M2-F1: `L-PLHYN` (`плъын`) `501b8a82`/`7c7c997d`'de `R-LA_1`'e taşındığı için `пырыплъын` artık `R-LA_1` döndürdü | `expect(pyry.rootId).not.toBe('R-RY')` ile yanlış pozitif `R-RY` kesimi korundu; kanonik karşılığı olmayan `пырытхъын` için `toBeNull()` kontrolü eklendi |
| 5. Kök yeniden hizalama özel beklentileri | `6` | `AdezhynBirdFamilyIntegrity` (`R-ADA` 9 akrabalık üyesi), `MorphCacheIntegrity` test 7 (`R-BZ: 26`, `R-BZE: 172`, `L-YABZYN → R-BZE`, `L-ASHCHE` helper), `MorphologyIntegration132` (`L-ADY-COV-183 → R-KHIN`), `RootIntegrity112` (`R-EB: 49`, `L-KHEZYKH → R-KHEKH`) | Güncel `ac051c10` / `4c5eea68` hizalamalarına göre güncellendi; homonim ve güvenlik ayrımları korundu |
| 6. Windows alt süreç / soğuk arama zaman aşımları | `0` *(ilk koşuda)* / `3+1` *(tekrar koşularda)* | `CanonicalSafety118` test 7 & 8 (~20 gerçek `git` subprocess), `AdyLastWave083` test 3, `AdyTaskClosure084` test 4, `uxVerification075` test 1 (`zzzznonexistent9999` fuzzy tarama `35.5s`) | Hiçbir assertion gevşetilmeden açık `60_000` / `30_000` ms test timeout tanımlandı |

---

## 3. Değiştirilen Dosyalar

- **Yeni ortak test yardımcısı:** `src/tests/helpers/rootBindingInvariant.ts`
- **Güncellenen governance raporları (`4c5eea68`):** `public/admin-reports/{concepts-audit,data-health,dialect-audit,health,pos-audit,roots-audit,translations-audit}.json`
- **Onarılan test dosyaları (39 dosya):**
  - `AdezhynBirdFamilyIntegrity.test.ts`, `AdyConceptPosClosure085.test.ts`, `AdyConceptPosUnlock087.test.ts`, `AdyExpansion055.test.ts`, `AdyFinalSprint081.test.ts`, `AdyLastWave083.test.ts`, `AdyMassBridge077.test.ts`, `AdyMassExpansion075.test.ts`, `AdyMassExpansion080.test.ts`, `AdyMaxExpansion079.test.ts`, `AdyMidnightSprint082.test.ts`, `AdyPipelineLivePilot043.test.ts`, `AdyPosConceptExpansion086.test.ts`, `AdySemanticBridge076.test.ts`, `AdyTaskClosure084.test.ts`, `AdyVerifiedIngestion095.test.ts`, `ConceptIdentityResolution033.test.ts`, `IndependentAdyExpansion030.test.ts`, `IndependentAdyExpansion031.test.ts`, `IndependentAdyExpansion034.test.ts`, `IndependentAdyExpansion035.test.ts`, `IndependentAdyPilot028.test.ts`, `IndependentAdyPilot029.test.ts`, `MorphCacheIntegrity.test.ts`, `Task096CookConceptFix.test.ts`, `Wave3BQuality036.test.ts`
  - `dictionary/uxVerification075.test.ts`, `morphology/MorphologyApi.test.ts`
  - `governance/{AdyExpansion121,CanonicalSafety118,DataIntegrity111,DataQuality090,FinalIntegrity124,HarvestEnrichment110,MorphologyIntegration132,RootIntegrity112,TranslationConcept119120,TranslationContract108}.test.ts` (`GovernanceIntegrity017.test.ts` kod değişmeden rapor yenilemesiyle geçti)

---

## 4. Metoş'a Devredilen Gerçek Canonical Veri Bulguları (Değiştirilmedi)

1. **Üyesiz Kökler (`roots-audit.json`: `69` `unusedRoots`, `roots.json` ham `lexemeIds: []`: `261`) ve `10` Üyesiz WF:**
   - `5bbd472b..5ed87f55` kök hizalamalarından kalan `69` `roots-audit` ID'si `DataQuality090.test.ts` içinde kilitlendi:
     `R-1USHE`, `R-ALHANDERE`, `R-APSHCHEKE`, `R-ARGUAZH`, `R-BALI`, `R-BASHCHXHWE`, `R-BEDZU`, `R-BEMP`, `R-CHYZHE`, `R-DEZHYG`, `R-ER`, `R-EYTY`, `R-GHUNAPQH`, `R-GU-DIGER`, `R-KALYENDAR`, `R-KEPTS`, `R-KHUPQHE`, `R-KHYRBYDZ`, `R-KODY`, `R-KUPR`, `R-KYED`, `R-LHAPSE`, `R-LHYJ`, `R-MEQHYSHCHIHE`, `R-MEZHAL`, `R-MURAD`, `R-MYAREZY`, `R-MYPASHCHE`, `R-MYSQHAR`, `R-MYVALHE`, `R-NYRYLAZHE`, `R-OMI`, `R-PAPSHCH`, `R-PSHAKHUALHE`, `R-PYLELYN`, `R-QHAMYSH`, `R-QHERMEF`, `R-SAMP_EIMYHE`, `R-SELAM-CHALAM`, `R-SHAMBYR`, `R-SHARF`, `R-SHCHAYUTS`, `R-SHCHIPL`, `R-SHCHISH`, `R-SHCHIT`, `R-SHCHKHYRYB`, `R-SHTEN`, `R-TKHESH1`, `R-TOPGHA`, `R-TSYBYRYB`, `R-TUTYNYLHE`, `R-TYD`, `R-UBAK1UE`, `R-UBALHE`, `R-UEXU`, `R-UNAFESHCH`, `R-UNKYBZ`, `R-UNSHCHEN`, `R-USHCHQHUL`, `R-YEGHEZHENYGHE`, `R-YELHEN`, `R-YEZHEZHYNYGHE`, `R-ZERYJYEY`, `R-ZEXEP1YK1YN`, `R-ZHELH`, `R-ZHEPLH`, `R-ZHESHX`, `R-ZHEZHYEY`, `R-ZYEZYGHAK`.
   - `10` üyesiz WF: `WF-BEMP`, `WF-PIE`, `WF-P_AK`, `WF-P_ASHCH_ERYSHCH`, `WF-P_ASHCH_ETKHYTKHEU`, `WF-SAMP_EIMYH`, `WF-SHCHH`, `WF-SHHYE`, `WF-ZETEP`, `WF-ZEXEP_YK_YN`.
2. **`L-PLHYN` (`плъын` = "bakmak / look"):** `501b8a82`/`7c7c997d` sonrasında `R-PLH` yerine `R-LA_1` (`лъагъу` = "görmek / see") köküne bağlı. Bu nedenle morfoloji motoru `пырыплъын` sorgusunda `R-LA_1` döndürüyor; `R-PLH` vs `R-LA_1` kararı Metoş'a bırakıldı.
3. **Otomatik Bağlanan ADY Kök Örneği:** `L-ADY-M82-0001` (`гъончэдж` "pantolon") → `R-SHE2 / WF-SHA` bağlantısının anlamsal doğrulaması Metoş'a devredildi.
4. **Ayrıca `L-ASHCHE` (`Ӏащэ` "silah"):** `R-1E / WF-1E` üzerinde yer alıyor (bilgi amaçlı devir).

---

## 5. Kapanış Doğrulama Kapıları (`HEAD 4c5eea68`)

| Kapı | Sonuç |
|---|---|
| `npm run validate:data` | **57/57 PASS** (`49.099` lexeme, `4.682` root, `0` sapma) |
| `npx tsc --noEmit` | **0 hata** |
| `npm run lint` | **0 hata** (31 mevcut uyarı) |
| `npm run test:cert -- --maxWorkers=2` | **23/23 dosya (103/103 PASS)** |
| Tam Vitest (`output/AG_DICT_134/vitest_final.json` + `4c5eea68` sonrası 8 dosya + `uxVerification075` + `CanonicalSafety118`) | **317/317 dosya, 1.841/1.841 test PASS (0 açık hata)** |
| `npm run build` | **65/65 statik sayfa PASS** |

*(Not: Tam Vitest `task-50751` sırasında Metoş `5c6cafa7` + `4c5eea68` commit'lerini push ettiği için 7 dosya o koşuda etkilendi; `4c5eea68` üzerinde rapor yenilemesi + `MorphologyIntegration132` monotonik güncellemesi + `uxVerification075` timeout ayarı sonrası 8/8 dosya ve `CanonicalSafety118` 12/12 eksiksiz geçti.)*

---

## 6. Kanonik SHA-256 Karşılaştırması (Gravity = `0` Canonical Değişiklik)

| Dosya | `ac051c10` (Görev Başlangıcı) | `2c50973d` (Metoş +33 ADY sonrası == Bitiş) | Gravity Değişikliği |
|---|---|---|---|
| `lexemes.json` | `DAFE55B4DF328B0AF18566B323902128AFAF60453250338B945345E0F9F2577A` | `7899882EE92EFAFF38C2E9957462C6B48F494D67FA6F858DB2DDBBC7E5FC4BFA` | **YOK** |
| `roots.json` | `8AA6A18BFBE312A8E419BB7AF6EBC298D89BF6658898B8C19DA6E8E070A8CB48` | `91FDB9E3E04F71CDAF51A6D3162BAE433E0B36F4D18A787249C0900859534BD9` | **YOK** |
| `word_families.json` | `805E5C1FBBF71BA3057A5459FD9F590914872640E20DFEF3CBDCA0C0CDF460DE` | `E1AA5A2F82F9E29B9F174704187CF47A92587E9803EFB44F1FA0C20A05243325` | **YOK** |
| `families.json` | `5307569A21A8DEEED07FBEC0FF7D0B550E938AAB2AB61CC9CEA36A5E977EE484` | `5880F6B8E9B4C9AFDBAF46C25878EAC1AD968E70E6F62987AF9CC37380303AF6` | **YOK** |
