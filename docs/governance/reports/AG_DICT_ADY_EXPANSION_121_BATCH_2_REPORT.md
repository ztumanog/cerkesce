# AG-DICT-ADY-EXPANSION-121 — BATCH 2 Raporu

- **Kaynak:** `AG_DICT_HARVEST_READY_106_DECISIONS.csv` `SENSE_REVIEW` HOLD havuzundan kalan 490 ADY adayı (öncelik sırası dilimi 42–82)
- **Uygulanan:** `41` lexeme · **Yeni concept:** `8`
- **Commit:** `5a1db379`
- **Başlangıç `lexemes.json` SHA-256:** `B3084BBADB020AD096CB5C1A7ADD4E1097BB5798DB0F6D6F053DE234E4D54B9B`
- **Başlangıç `concepts.json` SHA-256:** `3DF7C80F8E2D7D3D3150EA76325D776979EA007E05E0B56117AFCED514AF3266`
- **Bitiş `lexemes.json` SHA-256:** `59C7DCDA03294D252E3C07D5EFF0A529A1A52A9370B82DC5ABFEDCA22648F085`
- **Bitiş `concepts.json` SHA-256:** `B022821B6AFF8B9CC575A873A4CD9821DF8D61A8DAD6475AD41F992429A2BA19`

## Doğrulama Ölçütleri

- Adayın TR/EN/RU gloss'ları 106 karar dosyası ve yerel sözlük kaynak kayıtlarıyla doğrulandı; gloss eksik/çelişkili adaylar IMPORT edilmedi.
- POS adayın kaynak POS'u ile uyumlu; kanonik ADY form mükerrerliği yok; concept mevcut aktif kayıtla eşleşti veya kaynak gloss'larından yeni oluşturuldu.
- IPA `scripts/ady_ingestion_pipeline.py` → `convert_ady_ipa` (alphabet-ady-016) ile üretildi; kanıtsız IPA yok.
- AR alanı yalnız `2.Ady-Ara.json` (Lash 2013) attestasyonu (`ar2`) olan adaylarda yazıldı; kanıtsız AR üretilmedi.
- Yazım 118 güvenli yazma mekanizmasıyla (`safeWriteCanonicalJson`, dosya kilidi, SHA-256 ön/son karşılaştırması, atomik yazma) yapıldı.

## Uygulanan Kayıtlar

| Seq | Lexeme ID | Biçim | POS | Concept | Concept kaynağı | AR |
|---:|---|---|---|---|---|---|
| 1 | `L-HARVEST-ADY-00324` | `зэлъашӏэрэ` | adj | `WELL_KNOWN` | EXISTING | — |
| 2 | `L-HARVEST-ADY-00332` | `купжъый` | noun | `SUBGROUP` | NEW | — |
| 3 | `L-HARVEST-ADY-00349` | `мынэрылъэгъу` | adj | `INVISIBLE` | EXISTING | — |
| 4 | `L-HARVEST-ADY-00352` | `ныкъуалӏэ` | adj | `HALF_DEAD` | EXISTING | — |
| 5 | `L-HARVEST-ADY-00358` | `осыцэ` | noun | `SNOWFLAKE` | NEW | — |
| 6 | `L-HARVEST-ADY-00370` | `пщынао` | noun | `MUSICIAN` | EXISTING | — |
| 7 | `L-HARVEST-ADY-00373` | `пэшӏорыгъэшъэу` | adv | `BEFOREHAND` | NEW | — |
| 8 | `L-HARVEST-ADY-00375` | `рыпэгэн` | verb | `TO_BE_PROUD` | NEW | — |
| 9 | `L-HARVEST-ADY-00382` | `убэтагъэ` | adj | `BROKEN` | EXISTING | — |
| 10 | `L-HARVEST-ADY-00397` | `хэгъэкӏухьан` | verb | `MIX` | EXISTING | — |
| 11 | `L-HARVEST-ADY-00404` | `цулы` | noun | `BEEF` | EXISTING | — |
| 12 | `L-HARVEST-ADY-00406` | `цӏыцӏыгъэ` | adj | `WRINKLED` | EXISTING | — |
| 13 | `L-HARVEST-ADY-00407` | `цӏэрыӏо` | adj | `WELL_KNOWN` | EXISTING | — |
| 14 | `L-HARVEST-ADY-00419` | `шыпхъунахьыжъ` | noun | `OLDER_SISTER` | NEW | — |
| 15 | `L-HARVEST-ADY-00436` | `ыужкӏэ` | adv | `AFTER` | EXISTING | — |
| 16 | `L-HARVEST-ADY-00444` | `ӏухьан` | verb | `APPROACH` | EXISTING | — |
| 17 | `L-HARVEST-ADY-00445` | `ӏушъо` | noun | `SHORE` | EXISTING | — |
| 18 | `L-HARVEST-ADY-00453` | `гукӏэгъунчъэ` | adj | `CALLOUS` | EXISTING | — |
| 19 | `L-HARVEST-ADY-00455` | `егъэшӏэрэ` | adj | `ETERNAL` | EXISTING | — |
| 20 | `L-HARVEST-ADY-00464` | `лэнлагъэ` | adj | `UNTIED` | EXISTING | — |
| 21 | `L-HARVEST-ADY-00467` | `сэмэгумкӏэ` | adv | `LEFT` | EXISTING | — |
| 22 | `L-HARVEST-ADY-00468` | `угъоигъэ` | verb | `ACCUMULATION` | EXISTING | — |
| 23 | `L-HARVEST-ADY-00470` | `хьарзэ` | noun | `SWAN` | EXISTING | — |
| 24 | `L-HARVEST-ADY-00476` | `шыпхъунахьыкӏ` | noun | `YOUNGER_SISTER` | NEW | — |
| 25 | `L-HARVEST-ADY-00478` | `шӏэныгъэ` | noun | `KNOWLEDGE` | EXISTING | — |
| 26 | `L-HARVEST-ADY-00490` | `блэкӏыгъэ` | adj | `PREVIOUS` | EXISTING | — |
| 27 | `L-HARVEST-ADY-00492` | `гулъытэнчъэ` | adj | `ABSENT_MINDED` | EXISTING | — |
| 28 | `L-HARVEST-ADY-00494` | `гуӏэзэ` | adv | `IN_A_HURRY` | EXISTING | — |
| 29 | `L-HARVEST-ADY-00500` | `зэщыгъэхьакӏо` | noun | `GOSSIPER` | EXISTING | — |
| 30 | `L-HARVEST-ADY-00510` | `лыдэу` | adv | `BRIGHTLY` | NEW | — |
| 31 | `L-HARVEST-ADY-00514` | `пщылӏыгъо` | noun | `SLAVERY` | NEW | — |
| 32 | `L-HARVEST-ADY-00532` | `гущыкӏыгъо` | adj | `DISGUSTING` | EXISTING | — |
| 33 | `L-HARVEST-ADY-00537` | `егуаоу` | adv | `DESPITE` | EXISTING | — |
| 34 | `L-HARVEST-ADY-00539` | `епхыгъэ` | adj | `DEPENDS_ON` | EXISTING | — |
| 35 | `L-HARVEST-ADY-00547` | `инышху` | adj | `BULKY` | EXISTING | — |
| 36 | `L-HARVEST-ADY-00548` | `къекӏущт` | adj | `SUITABLE` | EXISTING | — |
| 37 | `L-HARVEST-ADY-00565` | `пыты` | noun | `KITCHEN` | EXISTING | — |
| 38 | `L-HARVEST-ADY-00580` | `чӏыкӏыӏу` | adj | `SURFACE` | EXISTING | — |
| 39 | `L-HARVEST-ADY-00624` | `лъынтфэ` | noun | `BLOOD_VESSEL` | EXISTING | — |
| 40 | `L-HARVEST-ADY-00632` | `пцэжъые` | noun | `FISH` | EXISTING | — |
| 41 | `L-HARVEST-ADY-00638` | `упкӏэтагъэ` | verb | `CHOPPED` | EXISTING | — |

## Bu partide açılan yeni concept'ler

| Concept | TR | EN | RU | AR | AR kaynak durumu |
|---|---|---|---|---|---|
| `SUBGROUP` | alt grup | sub-group | подгруппа |  | Kaynak-doğrulanmadı (yerel AR sözlük başlığı yok) |
| `SNOWFLAKE` | kar tanesi | snowflake | снежинка |  | Kaynak-doğrulanmadı (yerel AR sözlük başlığı yok) |
| `BEFOREHAND` | önceden; evvelce; peşin | beforehand | заранее |  | Kaynak-doğrulanmadı (yerel AR sözlük başlığı yok) |
| `TO_BE_PROUD` | gururlanmak; övünmek | to be proud; to take pride | гордиться |  | Kaynak-doğrulanmadı (yerel AR sözlük başlığı yok) |
| `OLDER_SISTER` | büyük kız kardeş; abla | older sister | старшая сестра |  | Kaynak-doğrulanmadı (yerel AR sözlük başlığı yok) |
| `YOUNGER_SISTER` | küçük kız kardeş | younger sister | младшая сестра |  | Kaynak-doğrulanmadı (yerel AR sözlük başlığı yok) |
| `BRIGHTLY` | ışıl ışıl | brightly | ярко |  | Kaynak-doğrulanmadı (yerel AR sözlük başlığı yok) |
| `SLAVERY` | kölelik; esaret | slavery | рабство |  | Kaynak-doğrulanmadı (yerel AR sözlük başlığı yok) |

## Kaynak Doğrulama

- TR/EN/RU: Her lexeme'in çevirileri aday kaynak gloss'larından gelir (`AG_DICT_HARVEST_READY_106_DECISIONS.csv` + `AG_DICT_ADY_EXPANSION_121_DECISIONS.csv`).
- AR: Bu partide AR'li lexeme sayısı `0`; AR'li yeni concept sayısı `0`.
- Kaynak maddesi: her lexeme `sources` alanında adayın `_harvestMeta.sources` kaynak adlarını (dictionary.db öneki soyulmuş) taşır.
