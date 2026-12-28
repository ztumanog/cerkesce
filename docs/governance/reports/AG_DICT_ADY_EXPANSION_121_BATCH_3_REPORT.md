# AG-DICT-ADY-EXPANSION-121 — BATCH 3 Raporu

- **Kaynak:** `AG_DICT_HARVEST_READY_106_DECISIONS.csv` `SENSE_REVIEW` HOLD havuzundan kalan 490 ADY adayı (öncelik sırası dilimi 83–122)
- **Uygulanan:** `40` lexeme · **Yeni concept:** `7`
- **Commit:** `12a42f4f`
- **Başlangıç `lexemes.json` SHA-256:** `59C7DCDA03294D252E3C07D5EFF0A529A1A52A9370B82DC5ABFEDCA22648F085`
- **Başlangıç `concepts.json` SHA-256:** `B022821B6AFF8B9CC575A873A4CD9821DF8D61A8DAD6475AD41F992429A2BA19`
- **Bitiş `lexemes.json` SHA-256:** `C0C8657B9201CC0FF18CF33070E63EB67A53237D10C731630C4A1DD38C16EB45`
- **Bitiş `concepts.json` SHA-256:** `057E6934A19DA4013DC85DCFEFE5600751CEE34D001F9DDB2ADB0B6B022CF0B4`

## Doğrulama Ölçütleri

- Adayın TR/EN/RU gloss'ları 106 karar dosyası ve yerel sözlük kaynak kayıtlarıyla doğrulandı; gloss eksik/çelişkili adaylar IMPORT edilmedi.
- POS adayın kaynak POS'u ile uyumlu; kanonik ADY form mükerrerliği yok; concept mevcut aktif kayıtla eşleşti veya kaynak gloss'larından yeni oluşturuldu.
- IPA `scripts/ady_ingestion_pipeline.py` → `convert_ady_ipa` (alphabet-ady-016) ile üretildi; kanıtsız IPA yok.
- AR alanı yalnız `2.Ady-Ara.json` (Lash 2013) attestasyonu (`ar2`) olan adaylarda yazıldı; kanıtsız AR üretilmedi.
- Yazım 118 güvenli yazma mekanizmasıyla (`safeWriteCanonicalJson`, dosya kilidi, SHA-256 ön/son karşılaştırması, atomik yazma) yapıldı.

## Uygulanan Kayıtlar

| Seq | Lexeme ID | Biçim | POS | Concept | Concept kaynağı | AR |
|---:|---|---|---|---|---|---|
| 1 | `L-HARVEST-ADY-00652` | `гузэжъопх` | adj | `IMPATIENT` | EXISTING | — |
| 2 | `L-HARVEST-ADY-00659` | `егъэуцолӏэн` | verb | `PUT_NEXT_TO` | NEW | — |
| 3 | `L-HARVEST-ADY-00663` | `зызышӏошӏыжьырэ` | adj | `ARROGANT` | EXISTING | — |
| 4 | `L-HARVEST-ADY-00666` | `зэпыкӏыгъэ` | adj | `BROKEN_OFF` | EXISTING | — |
| 5 | `L-HARVEST-ADY-00685` | `нэшӏошӏ` | noun | `AFFECTATION` | EXISTING | — |
| 6 | `L-HARVEST-ADY-00690` | `фэшӏкӏэ` | conj | `BECAUSE_OF_THAT` | EXISTING | — |
| 7 | `L-HARVEST-ADY-00699` | `шъуй` | noun | `WHISTLE` | EXISTING | — |
| 8 | `L-HARVEST-ADY-00714` | `дэгъущэ` | adj | `PRICELESS` | NEW | — |
| 9 | `L-HARVEST-ADY-00716` | `дэпкӏаезэ` | adv | `WHILE_SKIPPING` | EXISTING | — |
| 10 | `L-HARVEST-ADY-00718` | `егъэутэкӏын` | verb | `TO_BUMP_AGAINST` | NEW | — |
| 11 | `L-HARVEST-ADY-00732` | `къэухъурэихьан` | verb | `ENCLOSE` | EXISTING | — |
| 12 | `L-HARVEST-ADY-00738` | `нэкӏапэ` | noun | `FORELOCK` | EXISTING | — |
| 13 | `L-HARVEST-ADY-00747` | `хыӏушъо` | noun | `SHORE` | EXISTING | — |
| 14 | `L-HARVEST-ADY-00760` | `ӏэдэбынчъэ` | adj | `RUDE` | EXISTING | — |
| 15 | `L-HARVEST-ADY-00777` | `зэпырызэн` | verb | `OVERTURN` | EXISTING | — |
| 16 | `L-HARVEST-ADY-00785` | `къыдэмыхъун` | verb | `GO_WRONG` | EXISTING | — |
| 17 | `L-HARVEST-ADY-00787` | `къыпхэорэ` | adj | `PRICKLY` | EXISTING | — |
| 18 | `L-HARVEST-ADY-00797` | `мытэрэзэу` | adv | `INCORRECTLY` | EXISTING | — |
| 19 | `L-HARVEST-ADY-00800` | `нахьыпэу` | adv | `BEFOREHAND` | NEW | — |
| 20 | `L-HARVEST-ADY-00808` | `тӏоу` | adv | `DOUBLY` | NEW | — |
| 21 | `L-HARVEST-ADY-00817` | `цыхьэшӏэгъунчъэ` | adj | `SUSPICIOUS` | EXISTING | — |
| 22 | `L-HARVEST-ADY-00826` | `ӏужъугъэ` | noun | `THICKNESS` | EXISTING | — |
| 23 | `L-HARVEST-ADY-00830` | `акъылышху` | adj | `WISE` | EXISTING | — |
| 24 | `L-HARVEST-ADY-00838` | `зифэшъошэ` | adj | `WORTHY` | EXISTING | — |
| 25 | `L-HARVEST-ADY-00840` | `зэпахырэ` | adj | `EPIDEMIC` | EXISTING | — |
| 26 | `L-HARVEST-ADY-00850` | `къешӏыхьакӏын` | verb | `ENCLOSE` | EXISTING | — |
| 27 | `L-HARVEST-ADY-00867` | `тегъэпытыхьан` | verb | `FORTIFY` | EXISTING | — |
| 28 | `L-HARVEST-ADY-00880` | `ыгъэузэу` | adv | `PAINFULLY` | NEW | — |
| 29 | `L-HARVEST-ADY-00889` | `бырысырыл` | adj | `ROWDY` | NEW | — |
| 30 | `L-HARVEST-ADY-00903` | `къыдэгъэчъ` | noun | `DRAWER` | EXISTING | — |
| 31 | `L-HARVEST-ADY-00919` | `нахьыбэрэм` | adv | `MOSTLY` | EXISTING | — |
| 32 | `L-HARVEST-ADY-00920` | `нэкӏущыф` | noun | `BLUSH_MAKEUP` | EXISTING | — |
| 33 | `L-HARVEST-ADY-00924` | `пцӏэгъоплъы` | adj | `BAY_HORSE` | EXISTING | — |
| 34 | `L-HARVEST-ADY-00934` | `хьанцэ` | noun | `SHOVEL` | EXISTING | — |
| 35 | `L-HARVEST-ADY-00974` | `укъэбзыгъэ` | adj | `CLEANED` | NEW | — |
| 36 | `L-HARVEST-ADY-00984` | `ыхэкӏэ` | adv | `BELOW` | EXISTING | — |
| 37 | `L-HARVEST-ADY-01021` | `ӏэхъуамбэ` | noun | `FINGER_ON_HAND` | EXISTING | — |
| 38 | `L-HARVEST-ADY-01035` | `лъытын` | noun | `PAY` | EXISTING | — |
| 39 | `L-HARVEST-ADY-01135` | `оялэ` | adj | `RAINY` | NEW | — |
| 40 | `L-HARVEST-ADY-01412` | `цӏырыун` | verb | `CHIRP` | EXISTING | — |

## Bu partide açılan yeni concept'ler

| Concept | TR | EN | RU | AR | AR kaynak durumu |
|---|---|---|---|---|---|
| `PUT_NEXT_TO` | yanına dayamak | to put something next to | приставить |  | Kaynak-doğrulanmadı (yerel AR sözlük başlığı yok) |
| `PRICELESS` | nefis; oflaz | priceless | бесценный |  | Kaynak-doğrulanmadı (yerel AR sözlük başlığı yok) |
| `TO_BUMP_AGAINST` | başını vurmak | to make something bump against | натолкнуть |  | Kaynak-doğrulanmadı (yerel AR sözlük başlığı yok) |
| `DOUBLY` | duble; iki | doubly | двояко |  | Kaynak-doğrulanmadı (yerel AR sözlük başlığı yok) |
| `PAINFULLY` | acı; içli | painfully | больно |  | Kaynak-doğrulanmadı (yerel AR sözlük başlığı yok) |
| `ROWDY` | kabadayı; gürültücü | rowdy; noisy | буян; шумливый |  | Kaynak-doğrulanmadı (yerel AR sözlük başlığı yok) |
| `CLEANED` | musaffa; süzme | cleaned | рафинированный; чищеный |  | Kaynak-doğrulanmadı (yerel AR sözlük başlığı yok) |

## Kaynak Doğrulama

- TR/EN/RU: Her lexeme'in çevirileri aday kaynak gloss'larından gelir (`AG_DICT_HARVEST_READY_106_DECISIONS.csv` + `AG_DICT_ADY_EXPANSION_121_DECISIONS.csv`).
- AR: Bu partide AR'li lexeme sayısı `0`; AR'li yeni concept sayısı `0`.
- Kaynak maddesi: her lexeme `sources` alanında adayın `_harvestMeta.sources` kaynak adlarını (dictionary.db öneki soyulmuş) taşır.
