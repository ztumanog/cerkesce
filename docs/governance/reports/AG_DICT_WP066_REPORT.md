# AG-DICT-MASTER-061-072 — WP 066: Korpus OCR Örnek İncelemesi ve `L-KHUGU` Onarımı

**Tarih:** 2026-12-26
**Mod:** CONTROLLED DATA FIX (1 kanıtlı onarım · 4 `REVIEW_OCR_ARTIFACT` korundu)
**Başlangıç HEAD / Parent SHA:** `626b817fc429254bad7cd11f80130b89e68b4f63`
**Yedek:** `storage/backups/ag_dict_066/lexemes.json.gz` (`14.161.541` bayt)
**`lexemes.json` SHA-256 (önce):** `FF7DBDC10048DFC84BA319E88FA9C62263559E8C50347EE37268B9E682145070` (`81.854.224` bayt)
**`lexemes.json` SHA-256 (sonra):** `CECDA1328AC4FA3E1015EDB5933CE18161313BB59F5ED19C444BEC56E5FFADF8` (`81.854.217` bayt, `-7` bayt)

## 1. Kaynak Kanıtlı Onarım (`1` Kayıt)

- **Lexeme ID:** `L-KHUGU` (`хугу`, KBD), örnek indeksi `[1]`
- **Birincil Kaynak:** `_wiktionary/wiktionary_full.json` (s. 100):
  `| Пагуэ хугу игуащ.|| Пагуа растолок просо.|| Pagwa has ground the millet.`
- **Önce:** `Пагуэ хугу игуащ. — Пагуа растолок просо. — Pagwa has ground> the mi — et</b.`
- **Sonra:** `Пагуэ хугу игуащ. — Пагуа растолок просо. — Pagwa has ground the millet.`

## 2. Korunan `4` `REVIEW_OCR_ARTIFACT` Kaydı

Yerel arşivlerde bozulmamış birincil metni bulunmayan aşağıdaki kayıtlar tahmin yapılmadan korunmuştur:

| Lexeme ID | İndeks | Özet | Karar |
|---|---:|---|---|
| `L-ZHEGHURMA-UU` | `0` | `<<сыт иджы...` | `REVIEW_OCR_ARTIFACT` |
| `L-LOT` | `0`, `2` | `АдэкӀэ итхращ: >.` ve `<< Сыщыхьэнуи?` | `REVIEW_OCR_ARTIFACT` |
| `L-T-EP-A` | `0` | `къыхуэбзэӀэ<рӀу` | `REVIEW_OCR_ARTIFACT` |
| `L-WIKT-KBD-29089` | `0` | `къыхуэбзэӀэ<рӀу` | `REVIEW_OCR_ARTIFACT` |

## 3. Doğrulama & Geri Dönüş

- `rtk npm run validate:data`: **57/57 PASS**
- `npx tsc --noEmit`: **0 hata**
- `rtk npm run test:cert`: **23/23 · 103/103 PASS** (`9.83s`)
- **Geri dönüş:** `git revert <WP066_SHA>` veya `storage/backups/ag_dict_066/lexemes.json.gz` yedeğini açma (bağımsız).
