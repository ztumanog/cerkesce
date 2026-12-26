# AG-DICT-MASTER-COMPLETION-050-060 — WP 055: Korpus ve Örnek Cümle Kalitesi

**Tarih:** 2026-12-26
**Mod:** CONTROLLED REVIEW CLOSURE (`NO-CHANGE` — Kanonik JSON Değişikliği: YOK)
**Önkoşul / Referanslar:** `AG-DICT-DATA-ENRICHMENT-036`, `AG-DICT-CORPUS-EXAMPLES-041`, `046`

## 1. Özet ve Karar

Canlı `lexemes.json` içindeki `66.917` örnek cümle (`66.425` düz metin + `492` `{sentence, source}` nesnesi), `10.664` boş-örnek `REVIEW/HOLD` havuzu ve kalan `5` `<`/`>`/`</b.` OCR işaretli kayıt incelenmiştir. Boş örnek metni `0` ve lexeme-içi mükerrer örnek `0` olarak doğrulanmıştır. Kalan `5` kayıttaki karakterler kaynak OCR bozulması veya alıntı işareti (`<<`) olduğundan, kaynaksız metin üretimi veya sessiz alıntı değişikliği yapılmamış; karar **`NO-CHANGE`** (`REVIEW_OCR_ARTIFACT`) olarak kapatılmıştır.

## 2. Örnek Cümle Kapsamı

| Lehçe | Toplam Lexeme | Örnekli | Boş (`REVIEW/HOLD`) | Kapsam |
|---|---:|---:|---:|---:|
| `ALL` | `48.729` | `38.065` | `10.664` | `%78,12` |
| `ADY` | `9.292` | `6.528` | `2.764` | `%70,25` |
| `KBD` | `33.242` | `25.759` | `7.483` | `%77,49` |
| `COMMON` | `6.195` | `5.778` | `417` | `%93,27` |

- Toplam örnek öğesi: **`66.917`** (`66.425 str` + `492 dict{sentence, source}`).
- `examplesSource` dolu lexeme sayısı: **`5.395`**.
- Lexeme-içi mükerrer örnek: **`0`**.
- Gerçek boş örnek metni: **`0`**.
- `10.664` `REVIEW/HOLD` havuzu (`storage/ag_dict_corpus_046/corpus_046_review_hold.csv`): `10.663 no_match_in_046_sources` + `1 short_or_empty`.

## 3. Kalan `5` OCR İşaretli Kayıt (`REVIEW_OCR_ARTIFACT`)

| Lexeme ID | İndeks | Bulgu | Karar |
|---|---:|---|---|
| `L-KHUGU` | `1` | `Pagwa has ground> the mi — et</b.` (bozuk OCR + HTML kapanışı) | `REVIEW_OCR_ARTIFACT` (kaynaksız metin onarımı yapılmadı) |
| `L-ZHEGHURMA-UU` | `0` | `<<сыт иджы...` (ASCII çift tırnak/guillemet OCR temsili) | `KEEP_REVIEW` |
| `L-LOT` | `0`, `2` | `АдэкӀэ итхращ: >.` ve `<< Сыщыхьэнуи?` (OCR alıntı kesintisi) | `REVIEW_OCR_ARTIFACT` |
| `L-T-EP-A` | `0` | `къыхуэбзэӀэ<рӀу` (Kiril sözcük içi OCR `<`, `U+00AD` değil) | `REVIEW_OCR_ARTIFACT` |
| `L-WIKT-KBD-29089` | `0` | `къыхуэбзэӀэ<рӀу` (Kiril sözcük içi OCR `<`, `U+00AD` değil) | `REVIEW_OCR_ARTIFACT` |

Hiçbir örnek kayıtta gizli `U+00AD` (soft-hyphen) bulunmamıştır.
