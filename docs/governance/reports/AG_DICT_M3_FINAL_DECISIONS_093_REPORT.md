# AG-DICT-M3-FINAL-DECISIONS-093 — Nihai Karar, PDF ve Amaltus Kanıt Raporu

**Tarih:** 2026-12-27
**Mod:** CONTROLLED IMPLEMENTATION + READ-ONLY PDF & AMALTUS DENETİMİ
**Geri Dönüş Çapası (Başlangıç HEAD):** `22a3617bed68a00472a29abfc91872351847f56e`
**Veri/Test/Rapor Commit 1:** `2294e48224cea461690c4e98c897a9974a6029b0`
**Sertifikalı Etiket:** `v1.0.0-data-certified` → `26757bbe3caf11bd5774400e226c9e9852c3a6ce` (değiştirilmedi)
**M3 Canlı Entegrasyon:** **NO-GO** (kesin olarak korundu)

---

## 1. Yönetici Özeti

1. **`M-SYD` (`R-SYD`) → `CONFIRMED`:** Topçu (*Çerkesçe Sözlük*, TDK Yayınları), Kumahov (2013, basılı s. 86), Rogava & Kerasheva (1966, s. 52) ve GKLJA (1957, s. 86) kanıtlarıyla temel biçim `сыд` (`/səd/`, ADY) ve lehçe varyantı `сыт` (`/sət/`, KBD) olarak onaylandı. `сыда`, `сыдэу`, `сытыр`, `сытым` bağımsız morfem yapılmadı.
2. **`M-ARA` (`R-ARA`) → `CONFIRMED`:** Topçu (*Çerkesçe Sözlük*, TDK Yayınları), Kumahov (2013, basılı s. 67, 119, 241), Kabardeyce Wiktionary ve GKLJA (1957 s. 100 / 1970 s. 125) kanıtlarıyla `аращ` (`/aːraːɕ/`, KBD) onaylandı. Topçu (`ed.`), Wiktionary (`zarf`), önceki M3 (`particle`) ve Kumahov 2013 (`местоименный предикатив`) sınıflandırmaları kaynak bazında korundu. `а + р + а + щ` yalnızca kaynak atıflı hipotez olarak kaydedildi; `аращи` ve `аращ-тӀэ` ayrı morfem yapılmadı.
3. **`R-SHU` (`M-SHU`) → `PROPOSED` (korundu):** `шу I` (atlı/binici), `шу II` (kış topu — Kumahov 2013 PDF'inde bulunmadı), `L-SHU-2` (dokuma ipliği) ve `L-SHU-3` (kuş sesi) birleştirilmedi; `roots.json R-SHU` değiştirilmedi.
4. **`R-GE` / `M-GA` → `HOLD` (korundu):** Kumahov (2013, basılı s. 189–192) **eşzamanlı (senkronik) düzeyde** faktitif `гъэ-` ile ettirgen (causative) `гъэ-//гъа-` öneklerini **iki ayrı morfem yuvası** olarak ayırıyor; Amaltus `[гьэ]`/`[гьа]` kayıtları ise ikisini tek maddede birleştiriyor. Uzman onayı olmadan birleştirme yapılmadı.
5. **Amaltus Kaynak Denetimi (`amaltus_morf.json`):** Kumahov (2013) eserine **doğrudan bibliyografik atıf yok (`NO_DIRECT_CITATION`)**.

---

## 2. Öncesi / Sonrası Envanter Sayaçları

| Gösterge | Öncesi (`22a3617b`) | Sonrası (`2294e482`) | Fark |
|---|---:|---:|---:|
| `morphemes.json` (V1, dondurulmuş) | `373` | `373` | `0` |
| `morphemes_v2.json` Toplam | `387` | `387` | `0` |
| V2 `CONFIRMED` | `383` | `385` | `+2` |
| V2 `PROPOSED` | `3` | `1` | `-2` |
| V2 `HOLD` | `1` | `1` | `0` |
| `v2BothScope` | `106` | `107` | `+1` |
| `v2KabardianScope` | `193` | `194` | `+1` |
| `v2AdygheEquivalents` | `67` | `69` | `+2` |
| `morpheme_sources.json` kaynak sayısı | `9` | `11` | `+2` |
| M3 canlı entegrasyon | `NO-GO` | `NO-GO` | korundu |

---

## 3. Güncellenmiş Dört Kayıtlık Karar Tablosu

| Kayıt | Önceki Durum | 093 Sonrası Durum | Biçim / IPA | Rol / Tür / Lehçe | Kaynak ve Sayfa Özeti | Karar Gerekçesi / Sonraki Adım |
|---|---|---|---|---|---|---|
| `M-SYD` (`legacyIds: ["R-SYD"]`) | `PROPOSED` (`PENDING`) | **`CONFIRMED`** | `сыд` / `/səd/` (KBD: `сыт` / `/sət/`) | `lexical_word` / `free` / `pronoun` / `both` | `TOPCU_TDK` (`сыд / сыт`), `KCHYA_2VOL` (basılı s. 86, § 4.5), `ROGAVA_KERASHEVA_1966` (s. 52), `GKLJA_1957` (s. 86) | Temel anlam `ne?`, KBD ikincil `neden, niye?`. Çekimli biçimler ayrı morfem yapılmadı; eski `R-SYD / сыда` `legacy` bloğunda korundu. |
| `M-ARA` (`legacyIds: ["R-ARA"]`) | `PROPOSED` (`PENDING`) | **`CONFIRMED`** | `аращ` / `/aːraːɕ/` (ADY: `ары`) | `lexical_word` / `free` / `particle` / `kabardian` | `TOPCU_TDK` (`аращ`), `KCHYA_2VOL` (basılı s. 67, 119, 241), `WIKTIONARY_KBD` (`аращ`), `GKLJA_1957` (s. 100), `GKLJA_1970` (s. 125) | Kaynak bazlı tür kayıtları korundu (`ed.`, `zarf`, `particle`, `местоименный предикатив`). `а + р + а + щ` hipotezdir; `аращи`/`аращ-тӀэ` ayrı morfem yapılmadı. |
| `R-SHU` (`proposedId: M-SHU`) | `PROPOSED` (`PENDING`) | **`PROPOSED`** *(korundu)* | `шу` / `/ʃwə/` (ADY adayı: `шыу`) | `unclassified` / `unknown` / `noun` / `unspecified` | `KCHYA_2VOL` (basılı s. 197, 267, 275, 291, 351, 358, 766); `Shagirov I` (s. 136, OCR belirsiz) | `шу I` (atlı) vs `шу II` (kış topu, PDF'te yok) vs `L-SHU-2` (dokuma ipliği) vs `L-SHU-3` (kuş sesi). `roots.json R-SHU` içinde `FEAST` + `HORSEMAN` karışık; ayrıca kök/eşseslilik incelemesi sonrası karar önerilir. |
| `R-GE` (ilgili: `M-GA`, `M-GHE`) | `HOLD` | **`HOLD`** *(korundu)* | `гъэ` / `/ɣa/` | `unclassified` / `unknown` / `prefix` / `unspecified` | `KCHYA_2VOL` (basılı s. 189 Табл. 1, s. 190–191 § 8.12, s. 191–192 § 8.13), `KUMAKHOV_1989` (s. 73), `GKLJA_1957` (s. 126), `GKLJA_1970` (s. 149) | Kumahov 2013 senkronik olarak **faktitif `гъэ-`** ile **ettirgen `гъэ-//гъа-`** öneklerini ayırıyor (ör. `гъэ-хуэбэн` vs `е-гъэ-гъэ-хуэбэн`). `M-GA` ile otomatik birleştirme yapılmadı; `M-GHE` (`suffix`, `tut-/iste-`) ayrı ve çelişkili kayıttır. |

---

## 4. Değişen Kayıtların Önce / Sonra Karşılaştırması

### 4.1. `R-SYD` → `M-SYD`

| Alan | Öncesi (`PROPOSED`) | Sonrası (`CONFIRMED`) |
|---|---|---|
| `idStatus` | `"PROPOSED"` | `"CONFIRMED"` |
| `id` / `legacyId` / `proposedId` | `null` / `"R-SYD"` / `"M-SYD"` | `"M-SYD"` / *(kaldırıldı)* / *(kaldırıldı)* |
| `legacyIds` | `["R-SYD"]` | `["R-SYD"]` |
| `form` | `"сыда"` | `"сыд"` |
| `ipa` | `"/sədaː/"` | `"/səd/"` |
| `gloss` | `"niye? / ne?"` | `"ne? (KBD ikincil: neden, niye?)"` |
| `role` / `autonomy` / `attachment` | `unclassified` / `unknown` / `unspecified` | `lexical_word` / `free` / `free` |
| `wordClass` | `"pronoun"` | `"pronoun"` |
| `dialectScope` | `"unspecified"` | `"both"` |
| `dialectEquivalents` | *(yok)* | `{ "adyghe": "сыд", "kabardian": "сыт" }` |
| `sources` | *(yok)* | `TOPCU_TDK`, `KCHYA_2VOL` (`s. 86`), `ROGAVA_KERASHEVA_1966` (`s. 52`), `GKLJA_1957` (`s. 86`) |
| `legacy` | `id: "R-SYD", form: "сыда", ipa: "/sədaː/"` | **birebir korundu** |

### 4.2. `R-ARA` → `M-ARA`

| Alan | Öncesi (`PROPOSED`) | Sonrası (`CONFIRMED`) |
|---|---|---|
| `idStatus` | `"PROPOSED"` | `"CONFIRMED"` |
| `id` / `legacyId` / `proposedId` | `null` / `"R-ARA"` / `"M-ARA"` | `"M-ARA"` / *(kaldırıldı)* / *(kaldırıldı)* |
| `legacyIds` | `["R-ARA"]` | `["R-ARA"]` |
| `form` | `"аращ"` | `"аращ"` |
| `ipa` | `"/aːraːɕ/"` | `"/aːraːɕ/"` |
| `gloss` | `"odur"` | `"öyle, evet; bu nedenle, bu sebepten"` |
| `role` / `autonomy` / `attachment` | `unclassified` / `unknown` / `unspecified` | `lexical_word` / `free` / `free` |
| `wordClass` | `"particle"` | `"particle"` |
| `dialectScope` | `"unspecified"` | `"kabardian"` |
| `dialectEquivalents` | *(yok)* | `{ "kabardian": "аращ", "adyghe": "ары" }` |
| `sources` | *(yok)* | `TOPCU_TDK`, `KCHYA_2VOL` (`s. 67, 119, 241`), `WIKTIONARY_KBD`, `GKLJA_1957` (`s. 100`), `GKLJA_1970` (`s. 125`) |
| `legacy` | `id: "R-ARA", form: "аращ", ipa: "/aːraːɕ/"` | **birebir korundu** |

> **Bibliyografik Not (`TOPCU_TDK`):** Görev emrinde `Muhtar Topçu, Çerkesçe Sözlük, TDK Yayınları` olarak verilen künye `morpheme_sources.json` içinde yıl üretilmeden (`year: null`) kaydedildi. Dış katalog taramasında TDK Yayınları'ndaki sözlüğün `Dr. Murat Topçu (Papşu), 2023` adıyla yer aldığı gözlendi; yazar ön adı/yıl alanı uzman tarafından doğrulanıp ileride güncellenebilir.

---

## 5. `R-SHU` Kök ve Eşseslilik Denetimi

Kanonik `lexemes.json` ve `roots.json` salt okunur incelendiğinde şu yapısal ayrışma tespit edildi:

| Kayıt | Biçim | Kök / Aile | Kavram / TR Anlam | Not |
|---|---|---|---|---|
| `L-SHU` (`COMMON`) | `шу` | `R-SHY` / `WF-SHY` | `HORSEMAN` — `atlı, süvari` | `M-SHU` ile aynı anlam; ancak `R-SHU` yerine `R-SHY` köküne bağlı |
| `L-KBD-05026` (`KBD`) | `шужьей` | `R-SHU` / `WF-SHU` | `HORSEMAN` — `yiğit süvari` | `R-SHU` köküne bağlı |
| `L-SHUM` (`COMMON`) | `шум` | `R-SHU` / `WF-SHUM` | `BRAVE_CUP` — `yiğitlik kadehi (süvariye sunulan)` | `R-SHU` köküne bağlı |
| `L-KBD-05036` (`KBD`) | `шушэс` | `R-SHU` / `WF-SHA` | `CAVALRY` — `atlı savaşçı` | `R-SHU` köküne bağlı |
| `L-SHU-2` (`KBD`) | `шу` | `R-SHU-2` / `WF-SHU-2` | `THREAD` — `dokuma ipliği` | Ayrı eşsesli |
| `L-SHU-3` (`KBD`) | `шу` | `R-SHU-3` / `WF-SHU-3` | `BIRD_CALL` — `kuş sesi, tavuk sesi` | Ayrı eşsesli |
| `roots.json R-SHU` | `шу` | `WF-SHU` | `primaryMeaning: "şölen"` (`["FEAST", "HORSEMAN"]`) | `FEAST` anlamı ile `HORSEMAN` türevleri aynı kökte karışmış |

- **Öneri:** `R-SHU` (`M-SHU`) şimdilik `PROPOSED` durumunda kalsın. İleride ayrı bir kürasyon kararında: (a) `шу I` (atlı/süvari) `M-SHU-HORSEMAN` veya `M-SHU` (`lexical_root`, `dialectEquivalents: { kabardian: "шу", adyghe: "шыу" }`), (b) `шу II` (kış topu) bağımsız lexeme/kavram doğrulaması, (c) `roots.json R-SHU` içindeki `FEAST` vs `HORSEMAN` ayrımı birlikte çözülmelidir.

---

## 6. Akademik PDF İncelemesi (*Кабардино-черкесский язык*, 2013, Baş Ed. M. A. Kumahov)

PDF salt okunur incelendi (**944** sayfa; sayfa eşlemesi: `basılı_sayfa = pdf_indeksi - 18`; PDF değiştirilmedi, taşınmadı, Git'e eklenmedi).

| Hedef | Basılı Sayfa (PDF İndeksi) | Bölüm / Bağlam | Doğrudan Kanıt Özeti (kısa alıntı) | Topçu / Amaltus ile Uyum & Çelişki |
|---|---:|---|---|---|
| `сыт` | **s. 86** (PDF 104) | § 4.5 Вопросительные местоимения | «К классу человека относится местоимение хэт “кто”, классу вещей – местоимение сыт “что”.» | **Uyum:** Topçu ile birebir soru zamiri (`ne?`). **Amaltus:** bağımsız `сыт` maddesi yok; `[сы]` madde 4 altında «сы- сыт “что” (799)» (kısmi uyum). |
| `сыт` | **s. 87** (PDF 105) | § 4.6–4.7 | «сыти “любой, каждый” (о классе вещей)» | Türemiş/çekimli biçimlerin ana zamirden ayrı olduğunu destekler. |
| `аращ` | **s. 67** (PDF 85) | § 3.3.2.1 | «КъыщӀыхьар щӀалэр аращ.» (bileşik yüklem ögesi) | **Uyum:** yüklemsel kullanım. |
| `аращ` | **s. 119** (PDF 137) | Zaman/kip örnekleri | «...аращ уэрэд щӀыжиӀэр» (sonuç bildirimi: "bu nedenle") | **Uyum:** Topçu "bu nedenle, bu sebepten". |
| `аращ` | **s. 241** (PDF 259) | İsim/sıfat-fiil `-р` | «предикативными членами типа сэрщ//сэращ, арщ//аращ, мырщ//мыращ» | **Sınıflandırma farkı:** Kumahov (2013) zamir kökenli yüklem (*местоименный предикатив*); Topçu `ed.`; Wiktionary `zarf`; M3 `particle`. |
| `аращ` | **s. 268** (PDF 286), **s. 317** (PDF 335), **s. 463** (PDF 481) | Bağlam ve deyimler | `аращи` — «итак, таким образом» (s. 463) | `аращи` türev/birleşik bağlaç kullanımı; ayrı morfem yapılmadı. |
| `шу` | **s. 197, 267, 275, 291, 351, 358, 766** (PDF 215..784) | Örnekler & toponimi | «всадник» (`Шу закъуэм`, `Шу-уэ къакӀуэ`, `Шу лъагъуэ`) | **Uyum:** `шу I` (atlı) yaygın tanıklı. **Eksik:** `шу II` (kış topu) PDF içinde bulunamadı; **s. 99** `мы-шу` («несоленый») ayrı köktür (`шу` "tuzlu"). |
| `гъэ-` | **s. 51** (PDF 69) | Morfem çözümleme örneği | «гъэ- – каузативный префикс» | **Sayfa eşleme notu:** `PDF 69` indeksi **basılı `s. 51`** sayfasına karşılık gelir (`basılı s. 69 / PDF 87` ise isimlerde sayı kategorisi `сабийр щысщ` bölümüdür). |
| `гъэ-` | **s. 114** (PDF 132) | Geçişli fiil türetimi | «Каузативный префикс гъэ- транспонирует непереходный ... глагол в переходный» (`псэлъэн → гъэпсэлъэн`) | Geçişsizden geçişli fiil türetme işlevi doğrulandı. |
| `гъэ-` | **s. 188** (PDF 206) | Önek–kök kısıtı | «каузативный префикс + свободная корневая морфема» | Bağlı gövdelerle doğrudan birleşmeme kısıtı. |
| `гъэ-` | **s. 189** (PDF 207) | Таблица 1 (preverb/önek sırası) | «фактитивные у-, гъэ-» ve «каузативный гъэ-» **iki ayrı yuva** | **Kritik çelişki (Amaltus):** Amaltus `[гьэ]` ve `[гьа]` ikisini tek maddede birleştirir. |
| `гъэ-` | **s. 190–191** (PDF 208–209) | § 8.12 Фактитивные глаголы | «в синхронном плане фактитивный префикс нельзя смешивать с... каузативным гъэ-»; `гъэ-хуэбэн` vs `е-гъэ-гъэ-хуэбэн`. | **HOLD gerekçesi:** eşzamanlı iki farklı morfem (`factitive` vs `causative`); `R-GE`/`M-GA` otomatik birleştirilmez. |
| `гъэ-` | **s. 191–192** (PDF 209–210) | § 8.13 Категория каузатива | «Каузатив выражается в глаголе посредством префикса гъэ-//гъа-.» | `M-GA` ile tarihsel bağ vardır; ancak işlev/yuva ayrımı uzman kararı gerektirir. |

---

## 7. Amaltus Kaynak Bağlantısı Denetimi (`amaltus_morf.json`, salt okunur)

- **Dosya yapısı:** `1.018` üst düzey anahtar (numaralı katalog girdileri `(3)`..`(1281)`).
- **Doğrudan Kumahov (2013) atfı:** **`NO_DIRECT_CITATION`**
  - `2013`: **0** eşleşme
  - `2006`: **0** eşleşme
  - `Кабардино-черкесский язык` / `в двух томах` / `Эль-Фа` / `ИГИ КБР` / `КБНЦ`: **0** eşleşme
  - Herhangi bir yayın yılı (`1920–2029`): **0** eşleşme
- **Mevcut yazar anmaları:** `М. А. Кумахов`: **2** yılsız anma (`[бзэ]` — `бжьы/бзы → бзэ`, `[къуэ]` — `-къуэ` soneki), `А. К. Шагиров`: **17**, `Н. Ф. Яковлев`: **2**, `Г. В. Рогава`: **1**, `Апажев/Бижоев/Таов/Карданов/Багов/Абитов`: **1** (`[бжы]`).
- **Aranan 4 hedef:**
  - `сыт`: bağımsız anahtar yok; `[сы]` madde 4 altında «сы- сыт “что” (799)».
  - `аращ`: **0** eşleşme (`[а]` içinde yalnızca `ар`, `ауэ`, `абы`).
  - `шу`: bağımsız anahtar yok (`[шы]` içinde `шы` "at" ve `шэсын` "ata binmek").
  - `гъэ-` / `гъа-`: **Önceki "Amaltus'ta ettirgen `гъэ-` bulunamadı" değerlendirmesi geçersizdir.** OCR hatalı anahtarlarda da yer almaktadır ve Kumahov 2013 s. 189–191 ile senkronik ayrım bakımından uyuşmaz:

| Amaltus Anahtarı | İçerik Özeti | Not |
|---|---|---|
| `гъэ` | İsim kökleri ve `-гъэ` soneki | Doğru anahtar; ettirgen önek burada değil |
| `гьэ` | Ettirgen `гъэ-` öneki (`гъэ-быдэн`, `гъэ-къэбзэн` vb.) | Hatalı yazılmış OCR anahtarı (`гьэ` ← `гъэ`) |
| `гьа` | İlişkili `гъа-` biçimi (`гъа-кӀуэ` vb.) | Hatalı yazılmış OCR anahtarı (`гьа` ← `гъа`) |
| `уы` | Faktitif `уы-` ve ettirgen `гъэ-` başlık açıklaması | «Префиксы фактитива уы-, фактитива и каузатива гъэ-» |

---

## 8. SHA-256 Bütünlük Tablosu

| Dosya | Öncesi SHA-256 | Sonrası SHA-256 | Durum |
|---|---|---|---|
| `public/data/linguistic/morphemes_v2.json` | `3B467165F722BDF72BAACB4852C188B4FACCD81229A03B87CAA1EDC184CEA953` | `8B1CC31F48638838E9F5BE117B6A615A3B3B94FEA42BCB8D46C0901E38877F66` | **GÜNCELLENDİ (093)** |
| `public/data/linguistic/morpheme_sources.json` | `9C9460112B5E196D18722B4D0F52C6309421905D698AA0E5078CB64694A155CF` | `B1A4E4EE6E23703E59A114571E8724C91112E38A79FC406EF60E7F62FAC63027` | **GÜNCELLENDİ (093)** |
| `public/data/linguistic/lexemes.json` | `BFF8BFA5F79CA6D5684B914785698F4EB9EC15003AF4BFEFFD81C70F979A6E45` | `BFF8BFA5F79CA6D5684B914785698F4EB9EC15003AF4BFEFFD81C70F979A6E45` | DEĞİŞMEDİ |
| `public/data/linguistic/roots.json` | `4A19F755A617994B7AC7F6260C5F7A60AD93F2795B8E3329FF3474ECD1B41023` | `4A19F755A617994B7AC7F6260C5F7A60AD93F2795B8E3329FF3474ECD1B41023` | DEĞİŞMEDİ |
| `public/data/linguistic/word_families.json` | `E168D057547B88F7895908C150A0ED811585C96691BB805622318E5E8622ABFC` | `E168D057547B88F7895908C150A0ED811585C96691BB805622318E5E8622ABFC` | DEĞİŞMEDİ |
| `public/data/linguistic/families.json` | `F050922AB1FBFBFA819193B950E370D37C6456CCD3CEB81A7B476A609B8DBC90` | `F050922AB1FBFBFA819193B950E370D37C6456CCD3CEB81A7B476A609B8DBC90` | DEĞİŞMEDİ |
| `public/data/linguistic/concepts.json` | `F70E08BAD7E69E43EF1B26E79016E8FDECDE61DA1E65E15F4B3A667679ADB03C` | `F70E08BAD7E69E43EF1B26E79016E8FDECDE61DA1E65E15F4B3A667679ADB03C` | DEĞİŞMEDİ |
| `public/data/linguistic/morphemes.json` | `A5F976FDAD550AAC1B31102B2582451C554CEC08FA36696A344F7A094BEB9B3C` | `A5F976FDAD550AAC1B31102B2582451C554CEC08FA36696A344F7A094BEB9B3C` | DEĞİŞMEDİ (V1 dondurulmuş) |

---

## 9. Doğrulama Kapıları

| Kapı | Sonuç |
|---|---|
| Hedefli M3 + Kaynaklar Testleri | **9/9 dosya · 52/52 PASS** (`3.64s`) |
| `npx tsc --noEmit` | **0 hata** |
| `npm run validate:data` | **57/57 PASS** |
| `npm run test:cert -- --maxWorkers=2` | **23/23 dosya · 103/103 PASS** (`19.68s`) |
| Tek koşu tam Vitest (`npx vitest run --maxWorkers=2`) | **298/298 dosya · 1.696/1.696 PASS** (`230.55s`) |
| `npm run build` | **65/65 sayfa PASS** (`Compiled 64s`, `TS 18.7s`, `Static 8.5s`) |
| `npm run report:governance` | Güncellendi (`data-health.json`: `v2Confirmed: 385`, `v2Proposed: 1`, `v2Hold: 1`, `NO-GO`) |

---

## 10. Korunan Öğeler ve Teslimat

- **Yedek (commit dışı):** `storage/backups/ag_dict_m3_final_093/`.
- **M3 Canlı Entegrasyon:** **`NO-GO`** devam etmektedir.
- **GRAPH-001F karantinası ve `v1.0.0-data-certified` etiketi:** değiştirilmedi.
- **Değiştirilmeyen çalışma ağacı öğeleri:** `src/components/Footer.tsx`, `docs/MSD7_Review5_Karar_Eki.docx`, `output/`, `scripts/ocr_all_circassian_pdfs.py`, `scripts/build_circassian_corpus_index.py`, `scripts/search_circassian_corpus.py`.
