# AG-DICT-ADY-EXPANSION-121 — BATCH 1 Raporu

- **Kaynak:** `AG_DICT_HARVEST_READY_106_DECISIONS.csv` `SENSE_REVIEW` HOLD havuzundan kalan 490 ADY adayı (öncelik sırası dilimi 1–41)
- **Uygulanan:** `41` lexeme · **Yeni concept:** `19`
- **Commit:** `a20419da`
- **Başlangıç `lexemes.json` SHA-256:** `345DC8028AF0EE344E5B6A82F7CF4340E35169BCDB06D396F3312963F4738F3F`
- **Başlangıç `concepts.json` SHA-256:** `B810C11943DF6D4B3489B5D8DBA6707CA7564B7E035D34CF10D08AA6049E3B4A`
- **Bitiş `lexemes.json` SHA-256:** `B3084BBADB020AD096CB5C1A7ADD4E1097BB5798DB0F6D6F053DE234E4D54B9B`
- **Bitiş `concepts.json` SHA-256:** `3DF7C80F8E2D7D3D3150EA76325D776979EA007E05E0B56117AFCED514AF3266`

## Doğrulama Ölçütleri

- Adayın TR/EN/RU gloss'ları 106 karar dosyası ve yerel sözlük kaynak kayıtlarıyla doğrulandı; gloss eksik/çelişkili adaylar IMPORT edilmedi.
- POS adayın kaynak POS'u ile uyumlu; kanonik ADY form mükerrerliği yok; concept mevcut aktif kayıtla eşleşti veya kaynak gloss'larından yeni oluşturuldu.
- IPA `scripts/ady_ingestion_pipeline.py` → `convert_ady_ipa` (alphabet-ady-016) ile üretildi; kanıtsız IPA yok.
- AR alanı yalnız `2.Ady-Ara.json` (Lash 2013) attestasyonu (`ar2`) olan adaylarda yazıldı; kanıtsız AR üretilmedi.
- Yazım 118 güvenli yazma mekanizmasıyla (`safeWriteCanonicalJson`, dosya kilidi, SHA-256 ön/son karşılaştırması, atomik yazma) yapıldı.

## Uygulanan Kayıtlar

| Seq | Lexeme ID | Biçim | POS | Concept | Concept kaynağı | AR |
|---:|---|---|---|---|---|---|
| 1 | `L-HARVEST-ADY-00006` | `бгъэджыб` | noun | `BREAST_POCKET` | EXISTING | جيب الصدر |
| 2 | `L-HARVEST-ADY-00012` | `блашхъо` | noun | `VIPER` | EXISTING | أفعى سامة، غبراء أو زرقاء |
| 3 | `L-HARVEST-ADY-00013` | `блашъо` | noun | `SNAKE_SKIN` | NEW | جلد الأفعى |
| 4 | `L-HARVEST-ADY-00014` | `бэджэбы` | noun | `FOX_BURROW` | NEW | وكر الثعلب |
| 5 | `L-HARVEST-ADY-00023` | `гъэлагъэ` | adj | `COATED` | EXISTING | لوحة مرسومة (زيتية أو مائية ملونة) |
| 6 | `L-HARVEST-ADY-00026` | `гъэстыныпхъ` | noun | `PETROL` | EXISTING | وقود، محروقات |
| 7 | `L-HARVEST-ADY-00035` | `енэкӏэон` | verb | `WINK_BLINK` | EXISTING | — |
| 8 | `L-HARVEST-ADY-00043` | `жьыкъухь` | noun | `SAILING_SHIP` | NEW | سفينة شراعية، مركب شراعي |
| 9 | `L-HARVEST-ADY-00045` | `жэкӏэшху` | adj | `BEARDED` | EXISTING | — |
| 10 | `L-HARVEST-ADY-00048` | `зыбгъу` | noun | `ONE_SIDE` | NEW | جانب، طرف، جهة واحدة |
| 11 | `L-HARVEST-ADY-00056` | `зэфэшӏыгъ` | adj | `CLOSED` | EXISTING | — |
| 12 | `L-HARVEST-ADY-00075` | `ланчъэ` | noun | `MAPLE` | EXISTING | القيقب (شجر)، الاسفندان |
| 13 | `L-HARVEST-ADY-00081` | `лӏыблан` | noun | `COURAGEOUS` | EXISTING | — |
| 14 | `L-HARVEST-ADY-00085` | `мэшӏохь` | noun | `FIREFLY` | NEW | — |
| 15 | `L-HARVEST-ADY-00086` | `натрыфыц` | noun | `CORN_GRAIN` | NEW | حبة ذرة |
| 16 | `L-HARVEST-ADY-00091` | `нэшӏошӏы` | adj | `UNNATURAL` | EXISTING | — |
| 17 | `L-HARVEST-ADY-00093` | `ожъубан` | adj | `RAINY` | NEW | ممطر، مطير |
| 18 | `L-HARVEST-ADY-00095` | `ощхыл` | adj | `RAINY` | NEW | منطقة غزيرة الأمطار/ كثير المطروالهطل |
| 19 | `L-HARVEST-ADY-00096` | `оял` | adj | `RAINY` | NEW | منطقة مطيرة |
| 20 | `L-HARVEST-ADY-00104` | `пшъэшъэгъу` | noun | `GIRLFRIEND` | NEW | الصديقة/ شباب الصبية |
| 21 | `L-HARVEST-ADY-00117` | `тешӏыхьан` | verb | `BUILD_ON` | NEW | — |
| 22 | `L-HARVEST-ADY-00122` | `ужъгъэин` | verb | `TO_GRANULATE` | NEW | يفرط (العملة)، يصرف قطعة النقد إلى قطع صغيرة، يصغر، يجعله دقيقاً |
| 23 | `L-HARVEST-ADY-00125` | `уӏэшын` | verb | `TO_ARM` | NEW | — |
| 24 | `L-HARVEST-ADY-00132` | `хыгъэхъунэныкъу` | noun | `PENINSULA` | NEW | شبه جزيرة |
| 25 | `L-HARVEST-ADY-00133` | `хьадрых` | noun | `AFTERLIFE` | EXISTING | الآخرة، العالم الآخر/ الهاوية |
| 26 | `L-HARVEST-ADY-00139` | `хэстыхьан` | verb | `BURN_IN` | NEW | يحترق في .. كاملاً |
| 27 | `L-HARVEST-ADY-00145` | `чэфыныпхъ` | noun | `SHROUD` | EXISTING | عدة الكفن (القماش وتوابعه) |
| 28 | `L-HARVEST-ADY-00151` | `шъогъуабз` | adj | `GAUNT` | EXISTING | أصفر فاقع (لون)/ شرير، سيء |
| 29 | `L-HARVEST-ADY-00152` | `шъогый` | adj | `SPOTTED` | EXISTING | مرقط، مبقع، مرقش |
| 30 | `L-HARVEST-ADY-00157` | `шӏоӏун` | verb | `TO_TURN_SOUR` | NEW | — |
| 31 | `L-HARVEST-ADY-00158` | `шӏуцӏэжъ` | noun | `COCKROACH` | EXISTING | — |
| 32 | `L-HARVEST-ADY-00161` | `щэгъу` | noun | `COLOSTRUM` | NEW | لِبأ (أول حليب النعجة المنجبة، وهو فاسد عادة) |
| 33 | `L-HARVEST-ADY-00164` | `бгъэхэӏушъхь` | noun | `PINHEAD` | NEW | — |
| 34 | `L-HARVEST-ADY-00165` | `бзэутэ` | noun | `WOOL_BEATER` | NEW | المندف (من أدوات التنجيد)، مندف الصوف وغيره |
| 35 | `L-HARVEST-ADY-00169` | `дэгущыӏэн` | verb | `TALK_TO` | EXISTING | — |
| 36 | `L-HARVEST-ADY-00194` | `алэдышъ` | noun | `BRILLIANT` | NEW | البرلنت (حجر كريم) |
| 37 | `L-HARVEST-ADY-00199` | `дэшӏыхьан` | verb | `BUILD_IN` | NEW | — |
| 38 | `L-HARVEST-ADY-00207` | `фыщытыкӏэшӏу` | noun | `MERCY` | EXISTING | — |
| 39 | `L-HARVEST-ADY-00292` | `атэш` | noun | `PATERNAL_UNCLE` | EXISTING | — |
| 40 | `L-HARVEST-ADY-00299` | `гуаокӏэ` | adv | `DESPITE` | EXISTING | — |
| 41 | `L-HARVEST-ADY-00302` | `гурышэкӏэ` | adv | `MENTAL` | EXISTING | — |

## Bu partide açılan yeni concept'ler

| Concept | TR | EN | RU | AR | AR kaynak durumu |
|---|---|---|---|---|---|
| `SNAKE_SKIN` | yılan derisi | snake skin; snakeskin | змеиная кожа | جلد الأفعى | Doğrulandı: `2.Ady-Ara.json` (Lash 2013) |
| `FOX_BURROW` | tilki yuvası | fox burrow; foxhole | лисья нора | وكر الثعلب | Doğrulandı: `2.Ady-Ara.json` (Lash 2013) |
| `SAILING_SHIP` | yelkenli gemi | sailing ship | парусник | سفينة شراعية، مركب شراعي | Doğrulandı: `2.Ady-Ara.json` (Lash 2013) |
| `ONE_SIDE` | bir taraf | one side | одна сторона | جانب، طرف، جهة واحدة | Doğrulandı: `2.Ady-Ara.json` (Lash 2013) |
| `FIREFLY` | ateş böceği | firefly; glowworm | светляк |  | Kaynak-doğrulanmadı (yerel AR sözlük başlığı yok) |
| `CORN_GRAIN` | mısır tanesi | corn grain | кукурузное зерно | حبة ذرة | Doğrulandı: `2.Ady-Ara.json` (Lash 2013) |
| `RAINY` | yağmurlu | rainy | дождливый | ممطر، مطير | Doğrulandı: `2.Ady-Ara.json` (Lash 2013) |
| `GIRLFRIEND` | kız arkadaş | girlfriend; female friend | подруга | الصديقة | Doğrulandı: `2.Ady-Ara.json` (Lash 2013) |
| `BUILD_ON` | üzerine yapmak | to build on | надстроить |  | Kaynak-doğrulanmadı (yerel AR sözlük başlığı yok) |
| `TO_GRANULATE` | ufalamak; bozmak (parayı) | to granulate; to change (money for lesser units) | дробить; менять | يفرط (العملة)، يصرف قطعة النقد إلى قطع صغيرة | Doğrulandı: `2.Ady-Ara.json` (Lash 2013) |
| `TO_ARM` | silahlandırmak; cebelendirmek | to arm | вооружить |  | Kaynak-doğrulanmadı (yerel AR sözlük başlığı yok) |
| `PENINSULA` | yarımada | peninsula | полуостров | شبه جزيرة | Doğrulandı: `2.Ady-Ara.json` (Lash 2013) |
| `BURN_IN` | içinde yanmak | to burn in fire | сгореть в чём-л. | يحترق في .. كاملاً | Doğrulandı: `2.Ady-Ara.json` (Lash 2013) |
| `TO_TURN_SOUR` | ekşimek; bozulmak | to turn sour; to ferment | закиснуть; засолиться |  | Kaynak-doğrulanmadı (yerel AR sözlük başlığı yok) |
| `COLOSTRUM` | süt ağızı; ağız | colostrum | молозиво | لِبأ | Doğrulandı: `2.Ady-Ara.json` (Lash 2013) |
| `PINHEAD` | iğne başı | pinhead (head of a pin) | булавочная головка |  | Kaynak-doğrulanmadı (yerel AR sözlük başlığı yok) |
| `WOOL_BEATER` | hallaç aleti | wool beater | приспособление для взбивания шерсти | المندف | Doğrulandı: `2.Ady-Ara.json` (Lash 2013) |
| `BRILLIANT` | pırlanta | brilliant (precious stone) | бриллиант | البرلنت (حجر كريم) | Doğrulandı: `2.Ady-Ara.json` (Lash 2013) |
| `BUILD_IN` | içine yapmak | to build in | обстроить |  | Kaynak-doğrulanmadı (yerel AR sözlük başlığı yok) |

## Kaynak Doğrulama

- TR/EN/RU: Her lexeme'in çevirileri aday kaynak gloss'larından gelir (`AG_DICT_HARVEST_READY_106_DECISIONS.csv` + `AG_DICT_ADY_EXPANSION_121_DECISIONS.csv`).
- AR: Bu partide AR'li lexeme sayısı `24`; AR'li yeni concept sayısı `13`.
- Kaynak maddesi: her lexeme `sources` alanında adayın `_harvestMeta.sources` kaynak adlarını (dictionary.db öneki soyulmuş) taşır.
