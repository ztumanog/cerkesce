# AG-DICT-ADY-HARVEST-110 — İkinci Aşama (539 SENSE_REVIEW) BATCH 1 Raporu

- **Kaynak:** `AG_DICT_HARVEST_READY_106_DECISIONS.csv` içindeki `539` `SENSE_REVIEW` adayından onaylanan liste, dilim `0–25 (onaylı liste sırası)`
- **Uygulanan:** `25` lexeme · **Yeni concept:** `6`
- **Commit:** `6f38904d`
- **Başlangıç `lexemes.json` SHA-256:** `E22365ACBD6F39BB5D547507C23EF1F73ED633547D5E067E3A72A0394231D3D0`
- **Başlangıç `concepts.json` SHA-256:** `6A8E7875C70046CDCB86D7C5AC5627CEAC66ED791CB6320092F7B5AB7FD60D92`

## Doğrulama Ölçütleri

- Adayın TR/EN/RU gloss'ları yerel sözlüklerde (20 sözlük indeksi) kanonik ADY formu ve karşılığıyla attestat edildi (bkz. `sense_review_attestation.json`).
- POS `ALLOWED_POS` içinde; kanonik ADY mükerrerliği yok; concept eşleşmesi/etiketleri TR/EN/RU kaynak gloss'larından doğrulandı.
- AR alanı yalnız `2.Ady-Ara.json` (Lash 2013) attestasyonu olan adaylarda yazıldı; kanıtsız AR üretilmedi.

## Uygulanan Kayıtlar

| Seq | Lexeme ID | Biçim | POS | Concept | Concept kaynağı | AR |
|---:|---|---|---|---|---|---|
| 1 | `L-HARVEST-ADY-00109` | `сэнэшӏ` | noun | `WINEMAKER` | NEW | var (Lash 2013) |
| 2 | `L-HARVEST-ADY-00244` | `бэхъу апщи` | interj | `SHEPHERD_GREETING` | EXISTING | var (Lash 2013) |
| 3 | `L-HARVEST-ADY-00288` | `анахь макӏэу` | adv | `LEAST` | EXISTING | — |
| 4 | `L-HARVEST-ADY-00365` | `псэм фэд` | adj | `LOVELY` | EXISTING | — |
| 5 | `L-HARVEST-ADY-00540` | `еужьырэу` | adv | `HURRIEDLY` | EXISTING | — |
| 6 | `L-HARVEST-ADY-00589` | `ӏэшэнчъэ` | adj | `UNARMED` | EXISTING | — |
| 7 | `L-HARVEST-ADY-00613` | `иублапӏэм` | adv | `INITIALLY` | EXISTING | — |
| 8 | `L-HARVEST-ADY-00647` | `щыкӏэгъэнчъэу` | adv | `IMPECCABLY` | NEW | — |
| 9 | `L-HARVEST-ADY-00654` | `гумыхь` | adj | `DISLIKABLE` | EXISTING | — |
| 10 | `L-HARVEST-ADY-00656` | `гъэпскӏыпӏэ` | noun | `BATHHOUSE` | EXISTING | — |
| 11 | `L-HARVEST-ADY-00669` | `зэфэдэу` | adv | `EQUALLY` | EXISTING | — |
| 12 | `L-HARVEST-ADY-00674` | `игъэсагъ` | adj | `CLOSED` | NEW | — |
| 13 | `L-HARVEST-ADY-00676` | `къухьэшӏ` | noun | `SHIPWRIGHT` | NEW | — |
| 14 | `L-HARVEST-ADY-00749` | `хьапсэчӏэс` | noun | `PRISONER` | EXISTING | — |
| 15 | `L-HARVEST-ADY-00773` | `зыщыгъэбылъыпӏэ` | noun | `HIDEOUT` | NEW | — |
| 16 | `L-HARVEST-ADY-00774` | `зыщыухъумапӏэ` | noun | `SHELTER` | EXISTING | — |
| 17 | `L-HARVEST-ADY-00809` | `тӏыргъо` | adj | `CURLY` | EXISTING | — |
| 18 | `L-HARVEST-ADY-00842` | `зэфэдизэу` | adv | `EQUALLY` | EXISTING | — |
| 19 | `L-HARVEST-ADY-00856` | `къэугупшысыгъэ` | adj | `FICTIONAL` | EXISTING | — |
| 20 | `L-HARVEST-ADY-00913` | `лэжьыгъацэ` | noun | `GRAIN` | EXISTING | — |
| 21 | `L-HARVEST-ADY-00942` | `гущыӏэкӏэӏаз` | adj | `ELOQUENT` | EXISTING | — |
| 22 | `L-HARVEST-ADY-00944` | `делаӏо` | adj | `SIMPLE_MINDED` | NEW | — |
| 23 | `L-HARVEST-ADY-01091` | `пэрыохъу фэхъун` | verb | `RESIST` | EXISTING | — |
| 24 | `L-HARVEST-ADY-01111` | `бэ мышӏэу` | adv | `RECENTLY` | EXISTING | — |
| 25 | `L-HARVEST-ADY-01120` | `угу егъун` | verb | `PITY` | EXISTING | — |

## Bu partide açılan yeni concept'ler

| Concept | TR | EN | RU | AR | AR kaynak durumu |
|---|---|---|---|---|---|
| `CLOSED` | örtük | closed | закрытый |  | Kaynak-doğrulanmadı (yerel AR sözlük başlığı yok) |
| `HIDEOUT` | ilticagah; siper; sütre | hideout | укрытие |  | Kaynak-doğrulanmadı (yerel AR sözlük başlığı yok) |
| `IMPECCABLY` | ayipsiz | ideally | impeccably | безукоризненно; идеально; безупречно |  | Kaynak-doğrulanmadı (yerel AR sözlük başlığı yok) |
| `SHIPWRIGHT` | armador; tekneci | shipwright; shipbuilder | кораблестроитель; судостроительный |  | Kaynak-doğrulanmadı (yerel AR sözlük başlığı yok) |
| `SIMPLE_MINDED` | alik; seme; şapşal | simple-minded; simpleminded | простоватый |  | Kaynak-doğrulanmadı (yerel AR sözlük başlığı yok) |
| `WINEMAKER` | şarapçi | vintner; winemaker | винодел; винный | صانع الخمر (النبيذ) | Doğrulandı: `2.Ady-Ara.json` (Lash 2013) |

## Kaynak Doğrulama

- TR/EN/RU: Her lexeme'in çevirileri aday `translations` alanından gelir; ilgili gloss'lar sözlük indeksinde formun karşılığı olarak attestat edilmiştir.
- AR: Bu partide AR'li lexeme sayısı `2`; AR'li yeni concept sayısı `1`.

