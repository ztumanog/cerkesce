# AG-DICT-ADY-HARVEST-110 — Birinci Aşama Raporu (134 IMPORT_READY Adayı)

**Tarih:** 2026-12-27
**Görev:** `AG-DICT-ADY-HARVEST-ENRICHMENT-110` · Birinci aşama (134 `IMPORT_READY` adayı)
**Kaynak:** `output/adigabze_harvest_20261226/deliverables/AG_DICT_HARVEST_READY_106_IMPORT_CANDIDATES.json`
**M3 Canlı Entegrasyon:** `NO-GO` (değiştirilmedi)

## 1. Sonuç

- **134 aday incelendi:** `127` `APPROVED_IMPORT`, `7` `HOLD`.
- **Eklenen ADY lexeme:** `127` (`L-HARVEST-ADY-00001`–`L-HARVEST-ADY-01544` arası seçili 127 kimlik).
- **Yeni concept:** `16` (TR/EN/RU aday kaynaklı; AR kaynak-doğrulanmamış — bkz. §4).
- **Envanter:** lexemes `48.729 → 48.856`, ADY `9.292 → 9.419`, concepts `17.855 → 17.871`.
- **Değişen kanonik dosyalar:** yalnız `lexemes.json` ve `concepts.json` (6 veri commit'i).

## 2. Parti Özeti

| Parti | Aralık | Uygulanan | HOLD | Yeni concept | Commit | Parti Raporu |
|---|---|---:|---:|---:|---|---|
| BATCH_1 | 0–25 | 25 | 0 | 3 | `2dbc3b34` | [`BATCH_1_REPORT.md`](AG_DICT_ADY_HARVEST_110_BATCH_1_REPORT.md) |
| BATCH_2 | 25–50 | 22 | 3 | 2 | `b1c4a895` | [`BATCH_2_REPORT.md`](AG_DICT_ADY_HARVEST_110_BATCH_2_REPORT.md) |
| BATCH_3 | 50–75 | 23 | 2 | 1 | `317e2a92` | [`BATCH_3_REPORT.md`](AG_DICT_ADY_HARVEST_110_BATCH_3_REPORT.md) |
| BATCH_4 | 75–100 | 25 | 0 | 3 | `29b5188e` | [`BATCH_4_REPORT.md`](AG_DICT_ADY_HARVEST_110_BATCH_4_REPORT.md) |
| BATCH_5 | 100–125 | 24 | 1 | 4 | `dd3f1c4c` | [`BATCH_5_REPORT.md`](AG_DICT_ADY_HARVEST_110_BATCH_5_REPORT.md) |
| BATCH_6 | 125–134 | 8 | 1 | 3 | `4f7e55ff` | [`BATCH_6_REPORT.md`](AG_DICT_ADY_HARVEST_110_BATCH_6_REPORT.md) |

## 3. HOLD Kararları (7)

| Lexeme ID | Biçim | Gerekçe |
|---|---|---|
| `L-HARVEST-ADY-00568` | `сыдигъокӏи` | Anlam çelişkisi: tr "hiçbir zaman/daima" ve en "whenever" aynı kayıtta uyuşmuyor. |
| `L-HARVEST-ADY-00584` | `шӏагъо` | İsim/sıfat ayrımı net değil; concept eşleşmesi güvenilir değil. |
| `L-HARVEST-ADY-00602` | `джэгуакӏо` | Çok anlamlı (halk sanatçısı/soytarı/oyuncu); tek concept seçimi kanıtsız. |
| `L-HARVEST-ADY-00743` | `силъапӏ` | Çeviri çelişkisi: tr "aziz" (sevgili) ile en "expensive"/ru "дорогой" farklı anlam. |
| `L-HARVEST-ADY-00751` | `ХЭДЗЫНЫГЪЭ` | Büyük harf form ve sıfat/isim/expulsion anlam karışıklığı; canonical form belirsiz. |
| `L-HARVEST-ADY-01363` | `анахьэу щыт` | Çeviri çelişkisi: tr "özel/hususi" ile en "bestest/very best" uyuşmuyor. |
| `L-HARVEST-ADY-01434` | `шэн ӏай` | Çeviri çelişkisi: tr "pis", en "bad manners", ru "болезненный" farklı anlamlar. |

## 4. Kaynak Doğrulama (16 Yeni Concept)

- **TR/EN/RU:** Her yeni concept etiketi ilgili 106 adayının `translations` alanından (tier-2 sözlük kaynakları: Хъуажь 2007, Ацумыжъ Хилми 2013, Одэдэкъо 1960, Shagash 2020, Блэгъожъ 1991, Т1эшъу 1991 vb.) türetilmiştir; aday `sources[]` etiketleri lexeme kaydının `sources` alanında korunmuştur.
- **AR (concept etiketleri):** 16 concept'in AR etiketi yerel AR sözlüklerinde (`2.Ady-Ara.json` Lash 2013, `13.Kbd-Ar-Jonty.json`) başlık olarak **bulunamadı**; bu nedenle **kaynak-doğrulanmış kabul edilmedi** (yalnız TR/EN/RU doğrulanmıştır). Mevcut durum korunmuş, yeni kayıt üretilmemiştir.
- **AR (lexeme alanları):** 127 lexeme'nin 7'sinde AR vardır (`00120, 00166, 00200, 00225, 00243, 00279, 00289`); tamamı 106 adayının `translations.ar` alanından gelmiştir ve `2.Ady-Ara.json` (Lash 2013) yerel başlık + tanımıyla **birebir doğrulanmıştır**.

| Concept | Aday | TR | EN | RU | AR | AR kaynak durumu |
|---|---|---|---|---|---|---|
| `SUSPECT` | `L-HARVEST-ADY-00303` | şüphelenmek, kuşkulanmak | to suspect, to doubt, to be suspicious | подозревать, сомневаться | أن يشكّ، يرتاب، يتوهم | Kaynak-doğrulanmadı (yerel AR sözlük başlığı yok) |
| `ARROGANTLY` | `L-HARVEST-ADY-00322` | kendini beğenerek, mağrurane, kibirle | arrogantly, haughtily, conceitedly | надменно, высокомерно, заносчиво | بتكبّر، بتعجرف، باستعلاء | Kaynak-doğrulanmadı (yerel AR sözlük başlığı yok) |
| `TO_LOVE` | `L-HARVEST-ADY-00421` | sevmek, sevgi duymak | to love, to like | любить, нравиться | يحبّ، يهوى، يرغب في | Kaynak-doğrulanmadı (yerel AR sözlük başlığı yok) |
| `GO_ROUND_ABOUT` | `L-HARVEST-ADY-00553` | etrafından dolaşmak, çevresini dolanmak | to go around, to get around, to bypass | обходить, огибать | يلتفّ حول، يتجاوز، يمرّ من حول | Kaynak-doğrulanmadı (yerel AR sözlük başlığı yok) |
| `ON_UPON_PREFIX` | `L-HARVEST-ADY-00634` | üzerine, üstünde (fiil ön eki) | verbal prefix: on, onto, upon, above | глагольный префикс: на, наверху | سابقة فعلية بمعنى على/فوق | Kaynak-doğrulanmadı (yerel AR sözlük başlığı yok) |
| `HINDRANCE` | `L-HARVEST-ADY-00767` | engel, mâni, pürüz | obstacle, hindrance, impediment | препятствие, помеха | عائق، عقبة، مانع | Kaynak-doğrulanmadı (yerel AR sözlük başlığı yok) |
| `CLEAR_WEATHER_ADJ` | `L-HARVEST-ADY-00982` | açık, berrak, parlak (hava) | clear, bright (weather, sky) | ясный, безоблачный | صافٍ، مشرق (الطقس/السماء) | Kaynak-doğrulanmadı (yerel AR sözlük başlığı yok) |
| `WRETCHED` | `L-HARVEST-ADY-01094` | sefil, çok fakir, perişan | wretched, very poor, miserable | убогий, жалкий, нищий | بائس، مسكين، فقير جداً | Kaynak-doğrulanmadı (yerel AR sözlük başlığı yok) |
| `NAIVE` | `L-HARVEST-ADY-01112` | saf, anlayışsız, dikkatsiz | naive, uncomprehending, inattentive | наивный, невнимательный, несообразительный | ساذج، غافل، غير منتبه | Kaynak-doğrulanmadı (yerel AR sözlük başlığı yok) |
| `LOVING` | `L-HARVEST-ADY-01123` | seven, sevdalı, âşık | loving, fond (of), enamored | любящий, влюблённый | محبّ، عاشق، مغرم | Kaynak-doğrulanmadı (yerel AR sözlük başlığı yok) |
| `BECAUSE_OF_THAT` | `L-HARVEST-ADY-01267` | onun için, bu yüzden, ona mahsus | because of that, for that reason, therefore | поэтому, из-за этого, для него | لذلك، من أجل ذلك، بسبب ذلك | Kaynak-doğrulanmadı (yerel AR sözlük başlığı yok) |
| `MAKE_TROUBLE` | `L-HARVEST-ADY-01280` | kabadayılık etmek, sorun çıkarmak | to make trouble, to act like a bully, to wrongdo | бесчинствовать, буянить, хулиганить | يثير المشاكل، يتصرف بغطرسة، يظلم | Kaynak-doğrulanmadı (yerel AR sözlük başlığı yok) |
| `FLESHY` | `L-HARVEST-ADY-01312` | etli, etlice | fleshy, plump | мясистый | لحميّ، سمين | Kaynak-doğrulanmadı (yerel AR sözlük başlığı yok) |
| `BLUE_EYED` | `L-HARVEST-ADY-01429` | mavi gözlü, gök gözlü | blue-eyed | голубоглазый, синеглазый | أزرق العينين | Kaynak-doğrulanmadı (yerel AR sözlük başlığı yok) |
| `SUFFER` | `L-HARVEST-ADY-01436` | dertlenmek, sıkılmak, acı çekmek | to suffer, to be distressed, to worry | мучиться, страдать, переживать | يتألم، يعاني، يكتئب | Kaynak-doğrulanmadı (yerel AR sözlük başlığı yok) |
| `ANIMAL_FAT` | `L-HARVEST-ADY-01461` | hayvan yağı, iç yağ | animal fat, tallow | животный жир | شحم الحيوان، دهن الحيوان | Kaynak-doğrulanmadı (yerel AR sözlük başlığı yok) |

## 5. Bütünlük ve Doğrulama

- **Güncel `lexemes.json` SHA-256:** `E22365ACBD6F39BB5D547507C23EF1F73ED633547D5E067E3A72A0394231D3D0`
- **Güncel `concepts.json` SHA-256:** `6A8E7875C70046CDCB86D7C5AC5627CEAC66ED791CB6320092F7B5AB7FD60D92`
- **Regresyon testi:** `src/tests/governance/HarvestEnrichment110.test.ts`
- **Kararlar:** [`AG_DICT_ADY_HARVEST_110_DECISIONS.csv`](AG_DICT_ADY_HARVEST_110_DECISIONS.csv) (`134` satır)
- **Test taban sayıları:** depo genelindeki hardcoded envanter sayıları (`48.856`, ADY `9.419`, concept `17.871`) ve `public/admin-reports/*.json` güncellendi.

| Kapı | Sonuç |
|---|---|
| `npm run validate:data` | **ALL PASS** |
| `npx tsc --noEmit` | **0 hata** |
| `npm run test:cert -- --maxWorkers=2` | **23/23 dosya · 103/103 PASS** |
| `npx vitest run --maxWorkers=2` | **PASS** (bkz. FINAL_REPORT) |
| `npm run build` | **PASS** (bkz. FINAL_REPORT) |
| `git diff --check` | **0 hata** |
