# AG-DICT-HARVEST-ENRICHMENT-105 — Nihai Rapor

**Tarih:** 2026-12-27
**Başlangıç HEAD:** `93c8744b34fa22ce2ff5b98d88f70599d2362cde`
**Kapsam:** Claude `AG-DICT-ADIGABZE-HARVEST-AUDIT-092` içindeki `384` `READY_ENRICHMENT` mevcut `ADY` Lexeme kaydının kaynaklı boş `RU`/`AR`/`EN` çeviri zenginleştirmesi (`1` `HUMAN_REVIEW` kaydı `L-LENTKHUIY` `лъэнтхуий` kapsam dışı bırakıldı).
**M3 Canlı Entegrasyon:** **`NO-GO`** (değiştirilmedi)
**Sertifikalı Etiket:** `v1.0.0-data-certified` → `26757bbe3caf11bd5774400e226c9e9852c3a6ce` (dokunulmadı)

---

## 1. Sayı Uzlaştırması (`384` Benzersiz Lexeme / `388` Alan Fırsatı)

- Claude'un `enrichment` evreni: **`385` satır** (`384 READY_ENRICHMENT` + `1 HUMAN_REVIEW` [`L-LENTKHUIY`]).
- Toplam ham alan fırsatı (`385` satır): **`389`** (`225` RU + `162` AR + `2` EN).
- `384 READY_ENRICHMENT` alan fırsatı: **`388`** (`224` RU + `162` AR + `2` EN; **`4` kayıtta RU+AR birlikte**: `ADY-110-0033`, `ADY-110-0460`, `ADY-110-0839`, `ADY-110-0345`).
  - *Not:* Claude CSV'sinde `ADY-110-0033` (`баӀо`) satırının `gained_values` hücresi büyük `ru` metni nedeniyle `"ar":` anahtarından önce kırpılmıştır; `ar` sütunu doğrudan yerel `public/data/2.Ady-Ara.json` (`Lash (2013)`) üzerinden kurtarılıp doğrulanmıştır.
- Güncel `lexemes.json`'da halihazırda dolu bulunan **`26` alan** (`20` AR + `6` RU) **`ALREADY_FILLED`** olarak korunmuştur.

---

## 2. 7 Sınıflı Karar Dağılımı (`388` Satır / `384` Benzersiz Lexeme)

Tam karar matrisi: [`AG_DICT_HARVEST_ENRICHMENT_105_DECISIONS.csv`](AG_DICT_HARVEST_ENRICHMENT_105_DECISIONS.csv) (`388` satır, `16` sütun, `bad=0`).

| `decision_105` | `AR` | `RU` | `EN` | Toplam |
|---|---:|---:|---:|---:|
| **`APPROVED_FILL`** | **`79`** | **`6`** | **`0`** | **`85`** |
| `ALREADY_FILLED` | `20` | `6` | `0` | `26` |
| `REJECTED` | `0` | `159` | `0` | `159` |
| `SENSE_CONFLICT` | `52` | `5` | `1` | `58` |
| `SOURCE_UNVERIFIED` | `11` | `48` | `1` | `60` |
| `DIALECT_CONFLICT` | `0` | `0` | `0` | `0` |
| `DUPLICATE_PROPOSAL` | `0` | `0` | `0` | `0` |
| **Toplam** | **`162`** | **`224`** | **`2`** | **`388`** |

### Öne Çıkan Kalite Bulguları
- **Harvest `ru` alan kirliliği (`159` `REJECTED`):** `ru` slotuna sızmış Latin/Türkçe/İngilizce dizgeler (örn. `"ninety, 90"`, `"mercimek"`), Çerkesçe ham sözlük dökümleri (`<<...>>`, `еплъ`, `зыпӏ.`), ve standart dışı Adığece yazılımlı kelimeler (`тель`, `вертикальнэ`, `станцие`) kesinlikle reddedilmiştir.
- **Anlam/Concept uyuşmazlığı (`58` `SENSE_CONFLICT`):**
  - `EN`: `ADY-AIG-0003` (`гумах`, *yufka yürekli* / `KINDHEARTED`) ↔ `"craven"` (*korkak*); `ADY-AIG-0012` (`SOURCE_UNVERIFIED`).
  - `AR`: `ADY-110-0460` (`блэкӀы`), `L-ADY-M80-1004`, `L-ADY-M80-1342`, `L-ADY-M80-1344`, `L-ADY-M80-0281` gibi anlam/eşsesli kayması taşıyan `52` kayıt korunmuştur.
  - `RU`: `ADY-110-0729`, `ADY-110-0006`, `ADY-110-0224`, `ADY-110-0570`, `ADY-110-0678` elenmiştir.
- **Lehçe güvenliği:** `classify_dialect` sorununa karşı yalnızca yerel Batı Adığece (`ADY`) sözlüklerinden (`2.Ady-Ara.json`, `24.Rus-Ady_UAG.json`, `7.Ady-Rus_Tharkaho.json`) birebir başlık ve anlamla doğrulanan kayıtlar uygulanmıştır.

---

## 3. Uygulanan Partiler (`85` Kayıt = `79` AR + `6` RU)

| Parti | Commit SHA | Kayıt / Dil | Doğrulanan Kaynak | `senses[0]` Senkron | `sources[]` Eklenen | Rapor |
|---|---|---:|---|---:|---:|---|
| **`BATCH_1`** | `cf552e5e874e21cc516724a179195178ddd51288` | `40` `AR` | `Lash (2013)` (`2.Ady-Ara.json`) | `40` | `2` | [`BATCH_1_REPORT.md`](AG_DICT_HARVEST_ENRICHMENT_105_BATCH_1_REPORT.md) |
| **`BATCH_2`** | `f422eec0cc2d63b3ae79fd8e7d2141b36807fd63` | `39` `AR` | `Lash (2013)` (`2.Ady-Ara.json`) | `38` | `0` | [`BATCH_2_REPORT.md`](AG_DICT_HARVEST_ENRICHMENT_105_BATCH_2_REPORT.md) |
| **`BATCH_3`** | `9f05f5d883798ed1c91b6b308693d31684eba9ab` | `6` `RU` | `UAG (1960)` (`24.Rus-Ady_UAG.json`), `Tharkaho (1991)` (`7.Ady-Rus_Tharkaho.json`) | `6` | `5` | [`BATCH_3_REPORT.md`](AG_DICT_HARVEST_ENRICHMENT_105_BATCH_3_REPORT.md) |

---

## 4. Bütünlük ve Değişmezlik Kanıtı

- **Lexeme sayısı:** `48.729` (değişmedi; `0` yeni lexeme, `0` silme, aynı ID kümesi).
- **Alan-düzeyi diff kontrolü (vs başlangıç yedeği):** **`CHANGED_IDS=85 (beklenen: 85)`**, **`UNEXPECTED_CHANGES=0`**. Mevcut dolu çeviriler, `dialect`, `pos`/`partOfSpeech`, `concept`/`conceptId`, `rootId`/`rootIds`, `wordFamilyId`, `meaning` ve `tr` alanları `0` değişiklikle korundu.
- **`lexemes.json` SHA-256:**
  - Başlangıç (`93c8744b`): `BFF8BFA5F79CA6D5684B914785698F4EB9EC15003AF4BFEFFD81C70F979A6E45`
  - Bitiş (`9f05f5d8`): `12C7867518FB83A30260D16A93B8AFB859C9E5F41F386C49DF9C5B1DC5087D6A`
- **Diğer `7` kanonik JSON + `2` sözlük kataloğu SHA-256:** **`9/9` değişmedi**.
- **Regresyon testi:** `src/tests/HarvestEnrichment105.test.ts` eklendi.
- **Doğrulama kapıları:**
  - `npx tsc --noEmit`: **`0` hata**
  - `npm run validate:data`: **`57/57 PASS`** (`48.729` lexeme, `4.671` kök)
  - `npm run test:cert -- --maxWorkers=2`: **`23/23` dosya · `103/103 PASS`**
  - `npx vitest run --maxWorkers=2`: `300/301` dosya · `1.707/1.708` PASS; tek fark `GovernanceIntegrity017.test.ts` (`arabicEmpty: 1842 → 1763`) `npm run report:governance` sonrasında **`14/14 PASS`** (etkin **`301/301` · `1.708/1.708 PASS`**)
  - `npm run build`: **`65/65` PASS**
  - `git diff --check`: **`0` hata**
  - `public/admin-reports/*.json` güncellendi (`AR boş: 1.763`, `RU boş: 609`, `RU'da Latin kelime: 0`, `TR==EN: 0`, `TR/EN'de Kiril/Arapça: 0`).
