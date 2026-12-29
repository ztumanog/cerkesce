# AG-DICT-136 — Yayın Hazırlığı ve Stabilizasyon Raporu (`v12.1.1-rc.1`)

**Tarih:** 2026-12-29
**Sorumlu:** Antigravity (Monika)
**Nihai Karar:** **`RELEASE READY`**
**Önerilen Yayın Adayı Etiketi:** **`v12.1.1-rc.1`**
**M3 Canlı Entegrasyon:** **`NO-GO`** (korundu; `morphemes_v2.json` canlıya bağlı değil)

---

## 1. Başlangıç ve Bitiş `HEAD`

- **Görev emrinde referans `HEAD`:** `532b15b4` (`feat(linguistic): AG-DICT-135 ADY-KBD root matcher`)
- **Çalışma başlangıcı `HEAD`:** `32538671` → Claude'un `10a4f02f` (`feat(ag-dict-135): ADY-KBD kok aday karar paketleri ve eslestirme korumalari`) commit'i sonrasında stabilizasyon baz `HEAD`: **`10a4f02fca08de2f195f6bd6a12ac55c674c62a4`**
- **Bitiş `HEAD`:** Bu raporu ekleyen commit (`docs(release): add AG-DICT-136 release readiness report for v12.1.1-rc.1`), `v12.1.1-rc.1` etiketi bu `HEAD` üzerine oluşturulmuştur.

---

## 2. Kritik Commit Zinciri (Başlangıçtan `v12.1.1-rc.1`'e)

| Commit | İçerik |
|---|---|
| `26757bbe` | Sertifikalı veri etiketi **`v1.0.0-data-certified`** (değiştirilmedi) |
| `5d6be216` | `AG-DICT-134` Vitest kapanış raporu (`49.099` lexeme, 3 scoped commit: `1b45a9e4`, `55509040`, `5d6be216`) |
| `e165ca13` | Metoş `+10` köksüz ADY kök bağlantısı |
| `a3ae4e0c` | **`v12.1.0`** etiketi (`admin-reports` yenilemesi; değiştirilmedi) |
| `8b63b446` | Footer Radix Themes yenilemesi |
| `532b15b4` | `AG-DICT-135` ADY–KBD root matcher çekirdeği |
| `32538671` | Governance raporları ve corpus scriptleri |
| `10a4f02f` | Claude `AG-DICT-135` ADY–KBD kök aday karar paketleri ve eşleştirme korumaları |
| *(bu commit)* | `docs(release): add AG-DICT-136 release readiness report for v12.1.1-rc.1` |

---

## 3. Bu Görevde Değişen Dosyalar

- **Yeni:** `docs/governance/reports/AG_DICT_136_RELEASE_READINESS_REPORT.md`
- **Kod / Kanonik Veri Değişikliği:** **`0`** (tüm mevcut kapılar zaten `10a4f02f` üzerinde sıfır hatayla geçti; gereksiz refactor veya veri müdahalesi yapılmadı; `public/admin-reports/*.json` yalnızca `generatedAt` zaman damgası değiştiği için geri yüklendi).
- **Korunan paralel oturum / yerel dizin:** `output/` dizinine dokunulmadı; commit'e alınmadı.

---

## 4. Kanonik SHA-256 Karşılaştırması (Başlangıç == Bitiş)

| Dosya | SHA-256 (`10a4f02f` Başlangıç == Bitiş) | Değişim |
|---|---|---|
| `public/data/linguistic/lexemes.json` | `2170726D88793F925D380D84519C22800EECCEB27789F09211C44299358C1999` | **YOK** |
| `public/data/linguistic/roots.json` | `49B1CC34475ABAA3CC952442B96CB1830C55AAA0202934982212C9E7BFA7CA21` | **YOK** |
| `public/data/linguistic/word_families.json` | `E22B62403462BD0253CCD662386F48EF87579064B370D2556C25A2248C01F202` | **YOK** |
| `public/data/linguistic/families.json` | `E257DAFD3211AC96848CA22061D1B77623827EC0BB7FD74AF1889B1F296791EB` | **YOK** |
| `public/data/linguistic/morphemes_v2.json` | `84D0779D82013287B5E6806CF44D730910388185B2D08340027BCC5F33BEF3DE` | **YOK** |

---

## 5. Aşama A & B — Matcher, Converter, Morfoloji ve Görev 118 Güvenli Yazıcı

### Aşama A (`10a4f02f` üzerinde `8/8` dosya, `95/95` test PASS + morfoloji `15/15` = `103/103` PASS)
- `src/lib/linguistic/adyKbdRootMatcher.ts` ve `AgDict135AdyKbdRootMatcher.test.ts`: **11/11 PASS** (`ӏ/Ӏ/1` normalizasyonu yalnızca eşleştirme katmanında; ADY/KBD ayrımı, `conceptId`, `R-GU`, kısa kök ve yanlış kognat engelleri doğrulandı).
- Converter regresyon paketleri: `dialectConverter.test.ts` (**34/34**), `DialectConverter.cert.test.ts` (**14/14**, `38/38` çift), `dialectConverterAuthority.test.ts` (**11/11**), `DialectConverter.c11.test.ts` (**20/20**), `DialectConverter.huvaj.test.ts` (**2/2**), `DialectConverter.machiu.test.ts` (**1/1**), `DialectMinimalPairs.test.ts` (**2/2**).
- Morfoloji motoru (`AG-DICT-133`): `src/tests/morphology/` + `dialectConverter` = **15/15 dosya (103/103 PASS)**; `AdyKbdMorphologyEngine133.test.ts` **16/16 PASS**.

### Aşama B — Görev 118 Güvenli Yazıcı Durumu ve Kullanım Talimatı
Tüm 5 bileşen mevcut ve doğrulandı (`CanonicalSafety118.test.ts`: **12/12 PASS**, aktif kilit: `0`):
- `src/lib/governance/canonicalSafeWriter.ts`
- `src/lib/governance/canonicalGitGuard.ts`
- `src/lib/governance/canonicalBatchApplier.ts`
- `scripts/canonical-safety.ts`
- `scripts/canonical_safe_writer.py`

**Metoş'un doğrudan yazım yöntemiyle farklar:** Task 118 altyapısı, süreçler arası dosya kilidi (`storage/locks/*.lock.json`), üçlü SHA-256 iyimser eşzamanlılık kontrolü, biçim koruyan kardeş geçici dosya + `fsync` + atomik `os.replace`/`fs.renameSync`, JSONL denetim izi (`storage/logs/canonical_safety_log.jsonl`) ve yabancı ajan dosyalarını engelleyen Git kapsam koruması sağlar.
- Durum/kilit/Git kontrolü: `npx tsx scripts/canonical-safety.ts status` · `locks` · `check-git --scope <dosya1,dosya2>`
- Python eşleniği: `scripts/canonical_safe_writer.py` (`safe_write_canonical_json`) — Node.js/TS kilidiyle aynı şemayı ve karşılıklı dışlamayı paylaşır.

---

## 6. Tam Vitest Sonucu (Aşama E — Kapı 5)

Tek koşuda, sıfır atlama, sıfır bekleme, sıfır başarısızlık:
- **`output/AG_DICT_136/vitest_release.json`:** **318/318 dosya PASS · 1.852/1.852 test PASS (`0` FAIL, `0` pending)** (süre: `6m34s`).

---

## 7. Diğer Zorunlu Yayın Kapıları (Sıralı)

| Kapı | Sonuç |
|---|---|
| 1. `npm run validate:data` | **57/57 PASS** (`49.099` lexeme, `4.682` root, `0` kırık ref, `0` sapma) |
| 2. `npx tsc --noEmit` | **0 hata** |
| 3. `npm run lint` | **0 hata** (`31` mevcut uyarı) |
| 4. `npm run test:cert -- --maxWorkers=2` | **23/23 dosya (103/103 PASS)** |
| 5. `npx vitest run --maxWorkers=2` | **318/318 dosya (1.852/1.852 PASS)** |
| 6. `npm run build` | **65/65 statik sayfa PASS** (`Next.js 16.4.6 Turbopack`) |
| 7. `npm run report:governance` | **PASS** (yalnızca `generatedAt` değiştiği doğrulandı; metrikler `a3ae4e0c` ile birebir eşit) |
| 8. Governance testleri (`src/tests/governance/`) | **PASS** |

---

## 8. Aşama D — UI/UX ve Kritik Kullanıcı Akışları (`17/17` dosya, `93/93` test PASS)

- ADY/KBD/COMMON sözlük araması ve çok dilli TR/EN/RU/AR gösterim: `dictionaryDisplayIntegrity082` (**10/10**), `homepageDesign081` (**4/4**), `MultilingualSearchUi054` (**4/4**), `ReleaseReadinessE2E052` (**4/4**), `uxVerification075` (**4/4**).
- Latin–Kiril dönüşümü ve akıllı klavye: `scriptConverter073` (**5/5**).
- Günün Kelimesi: `dailyWord081D` (**4/4**).
- Kaynak erişimi, katalog doğruluğu ve Radix Accordion: `sourceAccessAndHygiene085` (**10/10**), `dictionaryCatalogClassification087` (**4/4**), `sourceAccordion085A` (**6/6**), `sukunovCatalog088` (**3/3**).
- Tam metin kopyalama ve paylaşım modal/görseli: `shareCopy084` (**14/14**), `shareModalRadix086R` (**2/2**), `shareVisual086` (**7/7**).
- Radix UI tasarım sistemi, hizalama ve yeni Radix Themes Footer: `radixDesignSystem081R` (**5/5**), `uiSpacingConsistency081S` (**4/4**), `uiUnification073` (**3/3**).

---

## 9. Aşama C — Doğrulanmış Envanter ve Açık Veri Borçları

| Metrik | `10a4f02f` Değeri |
|---|---:|
| Toplam Lexeme | **`49.099`** (`KBD: 33.243 · ADY: 9.667 · COMMON: 6.189`) |
| Root / WordFamily / Family | **`4.682` / `7.970` / `7.970`** |
| Aktif Concept | **`17.916`** |
| Kırık Root / WF / Concept referansı | **`0` / `0` / `0`** |
| Köksüz Lexeme (`rootId` boş) | **`5.365`** (`ADR-ROOTS-007` bağımsız ADY dahil: `5.098`) |
| Ailesiz Lexeme (`wordFamilyId` boş) | **`5.366`** |
| `WF-NE*` alt aileleri (bilinçli, müdahale edilmedi) | **`46`** |
| `WF-BORROWING` (Metoş alanı, müdahale edilmedi) | **`418`** (`R-GU: 395 · R-BEYAN: 19 · R-LOAN-RUS: 4`) |
| Kullanılmayan Root (`roots-audit.json`) / üyesiz WF | **`69` / `10`** |
| `AG-DICT-132` açık `HOLD` kaydı | **`14`** |
| `AG-DICT-134` Metoş devir adayları | `L-PLHYN` (`плъын` → `R-LA_1`), `L-ADY-M82-0001` (`гъончэдж` → `R-SHE2/WF-SHA`), `L-ASHCHE` (`Ӏащэ` → `R-1E/WF-1E`) |

---

## 10. M3 Canlı Entegrasyon `NO-GO` Kanıtı

- `public/data/linguistic/morphemes_v2.json`: **`440`** kayıt (`CONFIRMED: 433 · PROPOSED: 6 · HOLD: 1`).
- `derivation.morphemeIds` taşıyan lexeme sayısı: **`16`**.
- `app/` ve `src/` (test dışı) içinde `morphemes_v2` / `M3_LIVE` referansları: **yalnızca** `src/lib/governance/canonicalSafeWriter.ts` ve `src/infra/governance/govReports.ts` — canlı arama, API, detay veya morfoloji UI katmanında **`0`** bağlantı.
- Karar: **M3 canlı entegrasyonu `NO-GO` durumunda korunmuştur.**

---

## 11. Sürüm Etiketi ve Push Durumu

- **Yeni annotated tag:** **`v12.1.1-rc.1`** (bu rapor commit'i üzerinde oluşturulup `origin`'e push edildi).
- **Korunan etiketler:**
  - `v12.1.0` → `a3ae4e0cd10e24318c8e7dd566e840dea8bd4814` (değiştirilmedi)
  - `v1.0.0-data-certified` → `26757bbe3caf11bd5774400e226c9e9852c3a6ce` (değiştirilmedi)

---

## 12. Geri Dönüş (Rollback) Talimatları

Git geçmişi yeniden yazılmadan güvenli geri dönüş:
- **Önceki kararlı sürüme geçmek için (salt-okunur / dağıtım rollback):**
  `git checkout v12.1.0`
- **Tek bir commit'i geri almak için:**
  `git revert <commit-sha> && git push origin main`
- **Yayın adayını geçici olarak kaldırmak gerekirse (veri kaybı yok):**
  `git checkout v12.1.0 && npm ci && npm run build`

---

## 13. Nihai Karar

# **`RELEASE READY` — `v12.1.1-rc.1`**

8/8 zorunlu yayın kapısı sıfır hatayla geçmiştir (`validate:data 57/57`, `tsc 0`, `lint 0`, `test:cert 23/23 = 103/103`, tam Vitest **`318/318 = 1.852/1.852`**, `build 65/65`, `report:governance` eşit, governance testleri PASS). Kanonik veri bütünlüğü (`0` kırık referans, SHA-256 değişmez) korunmuştur. **M3 canlı entegrasyonu `NO-GO` durumunda kalmaya devam eder.**
