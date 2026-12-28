# AG-DICT-129 — Kumakhov (1989) ve Korpus Kaynak Haritası

**Tarih:** 2026-12-28
**Görev:** `AG-DICT-129` (M3 Fonolojik ve Morfofonolojik Doğrulama)
**Önceki Çalışma İlkesi:** Yeni OCR, yeni PDF dönüştürme ve SQLite FTS5 yeniden indeksleme **yapılmadı**. Mevcut `circassian_corpus.db` (351 belge, 28.116 sayfa) doğrudan sorgulandı.

---

## 1. Doğrulanan Kesin Kaynak Yolları

| Kaynak | Yol | Durum |
|---|---|---|
| Ham OCR dizini | `D:\Belgeler\Adıgece\_ocr_txt` | Doğrulandı (`EXISTS=True`) |
| Normalize OCR dizini | `D:\Belgeler\Adıgece\_ocr_norm` | Doğrulandı (`EXISTS=True`) |
| SQLite FTS5 korpusu | `D:\Belgeler\Adıgece\_ocr_norm\circassian_corpus.db` | Doğrulandı (`351` belge, `28.116` sayfa) |
| Özgün akademik PDF | `D:\Users\ztuman\Downloads\kabardino_cherkesskiy_yazyk.pdf` | Doğrulandı (`EXISTS=True`) |
| Amaltus morfem JSON (`6=morf`) | `D:\projeler\Cerkesce\arsiv\scratch_2026-12-04\amaltus_morf.json` | Doğrulandı (`EXISTS=True`) |
| Amaltus arama betiği | `D:\projeler\Cerkesce\_scripts\Almatus_Sozlukleri.py` | Doğrulandı (`EXISTS=True`) |

---

## 2. Kumakhov (1989) Bölüm ↔ Korpus `doc_id` / PDF Sayfası / Basılı Sayfa Eşlemesi

**Eser:** М. А. Кумахов, *Сравнительно-историческая грамматика адыгских (черкесских) языков*, М.: Наука, 1989.
**Ofset doğrulaması:** `gl1` (`doc_id=106`): `basılı sayfa = pdf_p + 9` · `gl4` (`doc_id=109`): `basılı sayfa = pdf_p + 121` · `gl5` (`doc_id=110`): `pdf_p=1 → basılı s.254`.

| Bölüm | İstenen Basılı Sayfa | Korpus `doc_id` | Dosya | PDF Sayfa Aralığı | Doğrulanan İçerik / Not |
|---|---:|---:|---|---|---|
| İsim türetimi | `53–76` | `106` | `gl1.txt` | `44–67` | `6. ИМЕННОЕ СЛОВООБРАЗОВАНИЕ` (`p.53` = `pdf_p=44`, `p.76` = `pdf_p=67`) |
| Morfofonoloji | `76+` | `106` | `gl1.txt` | `67–71` | `7. МОРФОНОЛОГИЧЕСКИЕ ЯВЛЕНИЯ В ИМЕННОМ СЛОВООБРАЗОВАНИИ` (sonlu ünlü düşmesi, `э → а`, interfiks ayrımı) |
| Fiil kökleri | `122–126` | `109` | `gl4.txt` | `1–5` | `1. СТРОЕНИЕ ГЛАГОЛА` (`1.1–1.3`; `p.122` = `pdf_p=1`, `p.126` = `pdf_p=5`) |
| Bağlı kökler | `130–134` | `109` | `gl4.txt` | `9–13` | `2.2–2.3 Связанные основы` (`-сы`, `-лъы`, `-ты`, `-гъы`, `-къӀэ`; `p.130` = `pdf_p=9`, `p.134` = `pdf_p=13`) |
| Fiil morfemlerinin dağılımı | `166` | `109` | `gl4.txt` | `45` | `5.5 Двухличные простые глаголы` (`гуы-н / гуэ-н`, `уы-рыэ-кӀуэ`, `сы-мы-кӀуэ`) |
| Fiil türetimi | `212–253` | `109` | `gl4.txt` | `91–132` | `9. СЛОВООБРАЗОВАНИЕ ГЛАГОЛА` (`gl4.txt` son sayfası `pdf_p=132` = basılı `s.253`) |
| Yerel önekler (preverbler) | `219–237` | `109` | `gl4.txt` | `98–116` | `9.4–9.5 Локальные префиксы /превербы/` (`дэ-`, `йы-`, `хэ-`, `кӀуэцӀы-`, `чӀэ-`, `Ӏэпы-`, `пэры-`) |
| Fiil sonekleri | `245–253` | `109` | `gl4.txt` | `124–132` | `9.14 Суффиксальные глаголы` (`-тэ`: **`Ӏуэ-тэ-н ← Ӏуэ-н`**, `кӀуэ-тэ-н ← кӀуэ-н`; `-чӀы / -шӀы`) |
| Bölüm 5 başı (Ortaçlar) | `254` | `110` | `gl5.txt` | `1` | `ГЛАВА ПЯТАЯ: ОТГЛАГОЛЬНЫЕ ОБРАЗОВАНИЯ — 1. ПРИЧАСТИЕ` (basılı `254` `gl4` değil `gl5` başıdır) |

### Diğer Doğrulanan Kumakhov 1989 Bölümleri (Korpus)
- `doc_id=105` `bibliogr` (17 s.), `107` `gl2` Zamir (24 s.), `108` `gl3` Sayı (15 s.), `111` `gl6` Zarf (13 s.), `112` `gl7` Edat/Bağlaç (6 s.), `113` `gl8` Söz Öbeği (33 s.), `114` `gl9` Cümle (20 s.), `115` `sokr` (1 s.), `116` `summary` (9 s.), `117` `titul` (2 s.), `118` `vved` (7 s.), `119` `zakl` (6 s.).

---

## 3. Kaynak Tanıklığı vs Kanonik Yazım Standardı

| Örnek | Kaynak / Konum | Niteliği | Kanonik İşlem |
|---|---|---|---|
| `гу → гуы`, `илъэс → йылъэс`, `икӀын → йыкӀын` | Kumakhov (1989) `gl1`, `gl4` tarihsel/fonetik transkripsiyon | Fonetik yeniden yapılandırma / kaynak tanıklığı | Otomatik ortografi değişikliği **yapılmadı** |
| `кӀон ↔ кӀуэн`, `Ӏотэн ↔ Ӏуэтэн`, `гъо ↔ гъуэ`, `ко ↔ куэ`, `госын ↔ гуэсын` | ADY/KBD eşleşmeleri | Lehçe yazım varyantları | Otomatik Root birleştirme **yapılmadı**; `го-`/`чӀэ-` ADY ve `гуэ-`/`щӀэ-` KBD ayrı korundu |
| `Ӏуэтэн ← Ӏуэ- + -тэ- + -н` | Kumakhov (1989) `gl4` s.245 (`pdf_p=124`) | Türetim kanıtı | `Ӏу-` yer öneki olarak ayrılmaması kuralı motora işlendi |
| `-сы`, `-лъы`, `-ты` | Kumakhov (1989) `gl4` s.131–132 (`pdf_p=10–11`) | Bağlı nötr kökler | `RootClassifier` korundu; `псы`/`нэпсы` kararlı kökleri `BOUND` sayılmıyor |
| `гу`, `ку`, `кӀу`, `ху`, `гъу`, `хъу`, `къу`, `кхъу`, `Ӏу`, `фӀ`, `тӀ`, `пӀ` | Ortak Çerkesce fonoloji + Amaltus `6=morf` | Tek fonem = çoklu Kiril grafem | `src/domain/morphology/utils/phonology.ts` ile grafem sınırı koruması eklendi |

**Unicode Notu (`U+04C0` / `U+04CF`):** JavaScript'te `'Ӏ'.toLowerCase()` (`U+04C0`) çağrısı `'ӏ'` (`U+04CF`) ürettiğinden fonolojik sınır karşılaştırmalarında `normalizePalochka(text.toLowerCase())` sırası zorunlu kılındı.
