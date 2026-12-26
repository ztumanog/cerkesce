# AG-DICT-ADY-ROOT-EVIDENCE-037 — ADY Kök ve WordFamily Kanıt İnceleme Raporu

**Tarih:** 2026-12-26
**Görev:** `AG-DICT-ADY-ROOT-EVIDENCE-037` (`AG-DICT-SEQUENTIAL-037-041` kapsamında 1. görev)
**Durum:** **CLOSED (0 yeni kanonik değişiklik — gerekçeli HOLD/REVIEW kapanışı)**
**Kanonik Değişiklik:** **0** (`lexemes.json`, `roots.json`, `word_families.json`, `families.json` değiştirilmedi)
**M3 Canlı Entegrasyonu:** **NO-GO** (değiştirilmedi)

---

## 1. İncelenen Kapsam ve Dağılım (`6.830` boş `rootId` kaydı)

Task 033 algoritması yeniden çalıştırılmadan, mevcut `roots.json` (`dialectVariants.adyghe`, Task 034'ün +105 kökü dahil), `0.Ady-Ady_AIG.json`, `30.Ady-Rus_ThreeVolumes.json`, `7.Ady-Rus_Tharkaho.json`, `8.Ady-Tur_Huvaj.json`, `27.Tur-Ady_Abaze.json` ve `29.Tur-Ady_Teshu.json` kaynaklarıyla doğrudan kök/türetim kanıtı arandı.

| Sınıf | Sayı | Karar | Gerekçe |
|---|---:|---|---|
| Bilinçli bağımsız ADY (`ADR-ROOTS-007`, `notes` = `"ADY ingestion pipeline..."`) | **6.257** | **HOLD** | Otomatik bağlama yasak; `NONE_PROTECTED` |
| Non-ADY (`KBD: 42`, `COMMON: 10`) | **52** | **HOLD** | Görev 037 ADY kapsamı dışı (`OUT_OF_SCOPE`) |
| Test-kilitli bağımsız ADY genişletme (`IndependentAdyExpansion*.test.ts` içinde `rootId: undefined` assert'li) | **254** *(3 yüksek kanıtlı eşleşme dahil)* | **HOLD** | Mevcut kabul testleri tarafından bilinçli bağsız tutuluyor |
| Kilitsiz ADY havuzu — eşsesli/çeviri/şüpheli kök adayı | **3** | **REVIEW** | `L-ADY-UDE`, `L-ADY-UFEN`, `L-ADY-FEREZEN` |
| Kilitsiz ADY havuzu — doğrudan kök+kavram kanıtı bulunamayanlar | **264** | **HOLD** | `L-GISHEV-310` dahil (`пскӀэ` ≠ Arapça ödünç `сэбэп`) |
| **Toplam** | **6.830** | **`HOLD: 6.827 · REVIEW: 3 · APPLY: 0`** | Boş `rootId`: `6.830 → 6.830`, boş `wordFamilyId`: `6.832 → 6.832` |

---

## 2. Öne Çıkan Aday Değerlendirmeleri

### Test-Kilitli Yüksek Kanıtlı Eşleşmeler (`HIGH_TEST_LOCKED` → **HOLD**)

Aşağıdaki 3 kayıt `roots.json` `dialectVariants.adyghe` ile birebir ve aynı `conceptId` üzerinde eşleşmektedir; ancak ilgili kabul testleri (`IndependentAdyExpansion030.test.ts` ve `IndependentAdyExpansion034.test.ts`) açıkça `expect(lx?.rootId).toBeUndefined()`, `wordFamilyId: undefined` ve `derivation: undefined` doğrulaması yaptığı için otomatik bağlanmadı ve **uzman/mimari karar** için HOLD bırakıldı:

| Lexeme ID | Biçim | `conceptId` | Aday Root / WF | Kaynak Sayısı | Kilitleyen Test |
|---|---|---|---|---:|---|
| `L-ADY-TSUAK1E` | `цуакъэ` | `AYAKKABI` | `R-VAKE` / `WF-VAQA` | 5 (`AIG_0`, `ThreeVol_30`, `Tharkaho_7`, `Huvaj_8`, `Teshu_29`) | `IndependentAdyExpansion030.test.ts:123` |
| `L-ADY-ULEUN` | `улэун` | `TIRE` | `R-ULEU` / `WF-ULEU` | 5 (`AIG_0`, `ThreeVol_30`, `Tharkaho_7`, `Huvaj_8`, `Teshu_29`) | `IndependentAdyExpansion034.test.ts:128` |
| `L-ADY-UPCH1E` | `упчӀэ` | `QUESTION` | `R-UPCH1E` / `WF-UPCH1E` | 4 (`ThreeVol_30`, `Tharkaho_7`, `Huvaj_8`, `Teshu_29`) | `IndependentAdyExpansion034.test.ts:128` |

### Reddedilen / REVIEW Bırakılan Kilitsiz Adaylar

| Lexeme ID | Biçim | `conceptId` | Karşılaştırılan Kayıt | Karar | Gerekçe |
|---|---|---|---|---|---|
| `L-ADY-UDE` | `ӏудэ` | `STITCH` | `L-UDE` (`R-ANA` / `WF-ANA`) | **REVIEW** | `R-ANA` (`анэш`) kökü `ӏудэ` ("dantel, saçak") ile anlamsal olarak doğrulanmamış; şüpheli kök bağlantısı yayılmadı |
| `L-ADY-UFEN` | `уфэн` | `BEND` | `L-UFEN` (`R-FE` / `WF-FA`) | **REVIEW** | Eşsesli çatışma: ADY `уфэн` = "eğmek, bükmek" (`BEND`) ≠ KBD `L-UFEN` = "üzerini örtmek" (`COVER`) |
| `L-ADY-FEREZEN` | `фэрэзэн` | `BE_HAPPY` | `L-KBD-04638` (`R-FE` / `WF-FA`) | **REVIEW** | Eşsesli çatışma: ADY `фэрэзэн` = "razı/memnun olmak" (`BE_HAPPY`) ≠ KBD `L-KBD-04638` = "telaşla koşuşturmak" (`BUSTLE`) |
| `L-GISHEV-310` | `пскӀэ` | `BENEFIT` | `L-SEBEP` (`R-SEB` / `WF-SEB`) | **HOLD** | Yalnızca çeviri eşdeğeri: öz Çerkesçe `пскӀэ` ≠ Arapça ödünç `сэбэп` (aynı morfolojik kök değil) |

*(Ayrıca boş-kök havuzundaki `L-ADYRE`, `L-ADYRER`, `L-URYS`, `L-ESHCHH` vb. 34 kayıtta görülen `derivation.rootIds: ['R-BZE']` yer tutucu değerleri güvenilir kabul edilmedi ve bağlanmadı.)*

---

## 3. Çıktı ve Doğrulama

- Tam 8+ zorunlu alanlı karar defteri: `storage/ag_dict_ady_root_037/ady_root_037_candidates.csv` (`6.830` satır)
- Madencilik betiği: `storage/ag_dict_ady_root_037/mine_ady_root_037.py`
- Kanonik veri değişmediği için boş commit oluşturulmadı; yalnızca bu gerekçeli rapor kaydedildi.
- `validate:data`, `tsc --noEmit`, `test:cert` ve tam Vitest/build nihai kapılarda çalıştırılacaktır; başlangıç durumu `1ad578ac` itibarıyla `0` yapısal hata ile temizdir.
