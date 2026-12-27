# AG-DICT-M3-AMALTUS-INTEGRATION-096 — Amaltus 095 × M3 093 Morfolojik Entegrasyon Raporu

**Tarih:** 2026-12-27
**Mod:** READ-ONLY MORFOLOJİK ENTEGRASYON VE DENETİM (**0** kanonik veri değişikliği)
**Başlangıç HEAD:** `1fee81e56293447562f3f187750d97f74b2c2e8b`
**Sertifikalı Etiket:** `v1.0.0-data-certified` → `26757bbe3caf11bd5774400e226c9e9852c3a6ce` (değiştirilmedi)
**M3 Canlı Entegrasyon:** **NO-GO** (kesin olarak korundu)

---

## 1. Kapsam Düzeltmesi ve Kaynak Statüsü

Kullanıcı kapsam düzeltmesi gereğince:
- **Amaltus MORFEM Sözlüğü Kabardeyce (KBD) temel kaynak** olarak kabul edilmiştir.
- **1.863 adayın genel ADY/KBD lehçe sınıflandırması İPTAL edilmiştir.**
- `AMALTUS-MORF-095-DIALECT` çıktıları kanonik lehçe değişikliği için **kullanılmaz**; yalnızca tarihsel denetim izi olarak salt okunur korunur.
- Amaltus içindeki karşılaştırmalı ADY örnekleri bağımsız ADY morfemlerine **dönüştürülmez**.
- `-лэ` (`AM-01234`) kaydı, iki lehçede örnek bulunduğu gerekçesiyle **`COMMON` yapılmaz**.
- **096'nın asıl kapsamı:** (1) `19` önek/sonek işlev çelişkisi, (2) `170` rolü belirsiz eşleşme, (3) Amaltus–V2 morfolojik işlev karşılaştırması ve 093 kararlarıyla birleştirme.
- **782 yalnızca Amaltus'ta bulunan biçim** yalnızca aday olarak korunur; V2'ye otomatik eklenmez.

### Korunan Önceki Raporlar (silinmedi, değiştirilmedi)
- `docs/governance/reports/AG_DICT_M3_FINAL_DECISIONS_093_REPORT.md` (mevcut 093 raporu; depoda 1 adet 093 raporu bulunmaktadır)
- `docs/governance/reports/AG_DICT_M3_PENDING_DECISIONS_092.md` (092 karar tablosu — yeniden açılmadı)
- `output/amaltus_morf_095/*` ve `output/amaltus_morf_095_dialect/*` (Metoş 095 çıktıları — salt okunur kullanıldı, değiştirilmedi ve Git'e eklenmedi)

---

## 2. Sayı Doğrulama Özeti (095 CSV × Güncel V2)

| Gösterge | Görev Emri | CSV / Canlı Doğrulama | Durum |
|---|---:|---:|---|
| Amaltus JSON anahtarı | `1.018` | `1.018` | **BİREBİR** |
| Morfolojik birim adayı | `1.863` | `1.863` | **BİREBİR** |
| Tekil normalize biçim | `1.007` | `1.007` | **BİREBİR** |
| M3 V2 kaydı | `387` | `387` (`385 CONFIRMED / 1 PROPOSED / 1 HOLD`) | **BİREBİR** (093 sonrası durum) |
| Önek/sonek çelişkisi (`matched_conflict_attachment`) | `19` | `19` | **BİREBİR** |
| Rolü belirsiz eşleşme (`matched_role_uncertain`) | `170` | `170` | **BİREBİR** |
| Yalnızca Amaltus'ta bulunan biçim (`amaltus_only_missing_in_v2`) | `782` | `782` (aday olarak korunur) | **BİREBİR** |
| Temiz eşleşme (`matched`) | *(ek)* | `36` | Doğrulandı |
| Yalnızca V2'de bulunan (`v2_only_missing_in_amaltus`) | *(ek)* | `113` | Doğrulandı |
| 095-DIALECT tarihsel sayımı (`ADY / KBD / COMMON / UNCERTAIN`) | `2 / 9 / 1 / 1.851` | `2 / 9 / 1 / 1.851` | Doğrulandı *(kanonik lehçe düzenlemesinde kullanılmaz)* |

> **PDF Sayfa Numarası Uzlaştırması:** Metoş'un 095 raporu ham **PDF indeksini** (`PDF 69`, `PDF 82`, `PDF 85`, `PDF 104`), 093 raporu ise **basılı sayfa numarasını** (`basılı = PDF - 18`) kullanmıştır: `PDF 69 = basılı s. 51`, `PDF 82 = basılı s. 64`, `PDF 85 = basılı s. 67`, `PDF 104 = basılı s. 86`. İki kaynak arasında çelişki yoktur; yalnızca sayfa numaralandırma tabanı farklıdır.

---

## 3. 19 Önek/Sonek İşlev Çelişkisi (Asıl Kapsam — Bölüm 1)

Tam ayrıntılı 19 satır: [AG_DICT_M3_AMALTUS_CONFLICTS_19_096.csv](AG_DICT_M3_AMALTUS_CONFLICTS_19_096.csv)

### Kök Neden Dağılımı

| Kategori | Sayı | Biçimler | Değerlendirme |
|---|---:|---|---|
| `HOMONYM_POLYSEMY_NO_V2_CONFLICT` | `12` | `бл`, `гуэ`, `ды`, `дэ`, `и`, `къ`, `къу`, `лъ`, `н`, `на`, `т`, `ху` | V2 kaydı Amaltus'taki ilgili işlevle uyumlu; çelişki aynı çıplak biçim altındaki farklı eşsesli ek/köklerden kaynaklanır. (`къу`/`M-K1U` ve `ху`/`M-XU` ikincil gloss kontrolü önerilir.) |
| `PALOCHKA_FALSE_MATCH` | `3` | `п` (`M-P1`: `пӀ`), `ф` (`M-F1`: `фӀ`), `у` (`M-1U`: `Ӏу-` + `M-U`: `у-`) | 095 eşleştiricisinin palochka (`Ӏ`) düşürmesinden kaynaklanan yanlış eşleşme. |
| `V2_BOUND_ROOT_ATTACHMENT_ARTIFACT` | `2` | `кхъу` (`M-KKHU`), `ны` (`M-NY`) | V2'de `role: "lexical_root"` olmasına rağmen `attachment` alanı `prefix`/`suffix` etiketlenmiş. |
| `OCR_SOFT_SIGN_PLUS_HOMONYM` | `1` | `гъа` (`M-GHA-PAST`) | `-гъа` geçmiş zaman soneki `гъа#1` ile birebir uyumlu; çelişki yalnızca OCR hatalı `гьа#1` (`гъа-` ettirgen öneki) anahtarından kaynaklanır. |
| `V2_GLOSS_REVIEW_PLUS_HOMONYM` | `1` | `мэ` (`M-ME`) | **Öncelikli gloss denetimi:** V2 `M-ME` (`form: "мэ-"`) gloss'u `olumsuzluk oneki (non-finite)` yazılı; Amaltus `мэ#6` 3. tekil şimdiki/dinamik önek, `мэ#7` şart soneki `-мэ` (`type=unknown`, Latin `c` başlık hatası). Olumsuzluk öneki `мы-` ile karışıp karışmadığı ayrıca uzman tarafından incelenmelidir. |

### 19 Kayıt Özeti Tablosu

| # | Biçim | Amaltus Anahtar (Birim) | V2 ID (Biçim / Tür) | Yazım / OCR Notu | Sınıf | Önerilen Karar | Güven |
|---:|---|---|---|---|---|---|---|
| 1 | `бл` | `бл` (`2`) | `M-BL` (`бл` / `prefix`) | — | Eşseslilik | `NO_CONFLICT_KEEP_V2` | HIGH |
| 2 | `гуэ` | `гуэ` (`3`) | `M-GUE` (`гуэ-` / `prefix`) | — | Eşseslilik | `NO_CONFLICT_KEEP_V2` | HIGH |
| 3 | `гъа` | `гъа;гьа` (`2`) | `M-GHA-PAST` (`-гъа` / `suffix`) | `gh_soft_sign` (`гьа#1`) | OCR + Eşseslilik | `KEEP_V2_SEPARATE_OCR_KEY_GHA` | HIGH |
| 4 | `ды` | `ды` (`6`) | `M-DY` (`ды-` / `prefix`) | — | Eşseslilik | `NO_CONFLICT_KEEP_V2` | HIGH |
| 5 | `дэ` | `дэ` (`16`) | `M-DE2` (`дэ` / `prefix`) | — | Eşseslilik | `NO_CONFLICT_KEEP_V2` | HIGH |
| 6 | `и` | `и` (`6`) | `M-I` (`и-` / `prefix`) | — | Eşseslilik | `NO_CONFLICT_KEEP_V2` | HIGH |
| 7 | `кхъу` | `кхъу` (`2`) | `M-KKHU` (`кхъу` / `lexical_root`, `prefix`) | V2 `attachment` kontrolü | V2 Bağlanma Etiketi | `REVIEW_V2_ROOT_ATTACHMENT_AND_SEPARATE_SUFFIX_HOMONYM` | HIGH |
| 8 | `къ` | `къ` (`3`) | `M-K` (`къ` / `prefix`) | — | Eşseslilik | `NO_CONFLICT_KEEP_V2` | HIGH |
| 9 | `къу` | `къу` (`12`) | `M-K1U` (`-къу` / `suffix`) | `M-K1U` gloss vs `къуэ` | Eşseslilik | `REVIEW_HOMONYM_AND_GLOSS_K1U` | MEDIUM |
| 10 | `лъ` | `лъ` (`2`) | `M-L` (`лъ` / `prefix`) | — | Eşseslilik | `NO_CONFLICT_KEEP_V2` | HIGH |
| 11 | `мэ` | `мэ` (`7`) | `M-ME` (`мэ-` / `prefix`) | Latin `c` (`мэ#7`) + gloss | Gloss Denetimi | `REVIEW_V2_M_ME_GLOSS_VS_MY_NEGATION` | HIGH |
| 12 | `н` | `н` (`5`) | `M-N` (`-н` / `suffix`) | — | Eşseslilik | `NO_CONFLICT_KEEP_V2` | HIGH |
| 13 | `на` | `на` (`3`) | `M-NA` (`на` / `prefix`) | — | Eşseslilik | `NO_CONFLICT_KEEP_V2` | HIGH |
| 14 | `ны` | `ны` (`2`) | `M-NY` (`ны` / `lexical_root`, `suffix`) | V2 `attachment` kontrolü | V2 Bağlanma Etiketi | `REVIEW_V2_ROOT_ATTACHMENT_AND_SEPARATE_PREFIX_HOMONYM` | HIGH |
| 15 | `п` | `п` (`5`) | `M-P1` (`пӀ` / `suffix`) | Palochka düştü | Yanlış Eşleşme | `KEEP_V2_FIX_MATCHER` | HIGH |
| 16 | `т` | `т` (`6`) | `M-T-IMPF` (`-т` / `suffix`) | Latin `c` (`т#5`) | Eşseslilik | `NO_CONFLICT_KEEP_V2` | HIGH |
| 17 | `у` | `у` (`9`) | `M-1U` (`Ӏу-`), `M-U` (`у-`) | Palochka düştü (`M-1U`) | Yanlış Eşleşme + Eşseslilik | `KEEP_V2_FIX_MATCHER_AND_SEPARATE_HOMONYMS` | HIGH |
| 18 | `ф` | `ф` (`8`) | `M-F1` (`фӀ` / `prefix`) | Palochka düştü | Yanlış Eşleşme | `KEEP_V2_FIX_MATCHER` | HIGH |
| 19 | `ху` | `ху` (`15`) | `M-XU` (`-ху` / `suffix`) | Kök vs sonek kontrolü | Eşseslilik | `REVIEW_HOMONYM_ROOT_VS_SUFFIX_XU` | MEDIUM |

---

## 4. 170 Rolü Belirsiz Eşleşme Sınıflandırması (Asıl Kapsam — Bölüm 2)

Tam ayrıntılı 170 satır: [AG_DICT_M3_AMALTUS_UNCERTAIN_170_096.csv](AG_DICT_M3_AMALTUS_UNCERTAIN_170_096.csv)

170 kaydın tamamında V2 `role` değeri `"unclassified"` durumundadır:

| Sınıf (`classification_bucket`) | Sayı | Önerilen Aşamalı Kürasyon Sırası |
|---|---:|---|
| `V2_UNCLASSIFIED_vs_AM_SINGLE_ROOT` | `72` | **Parti A:** Tekil kök adayı (`lexical_root` / `lexical_word` incelemesi) |
| `V2_UNCLASSIFIED_vs_AM_POLYSEMOUS_AFFIX_AND_ROOT` | `39` | **Parti D:** Ek/kök eşsesli ayrıştırması sonrası rol ataması |
| `V2_UNCLASSIFIED_vs_AM_SINGLE_AFFIX` | `26` | **Parti B:** Tekil ek adayı (`inflectional` / `derivational` incelemesi) |
| `V2_UNCLASSIFIED_vs_AM_MULTI_ROOT` | `25` | **Parti C:** Çoklu kök anlam ayrıştırması |
| `V2_UNCLASSIFIED_vs_AM_OTHER` | `7` | **Parti E:** Başlık/OCR kontrolü (`м`, `ми`, `р`, `рэ`, `тэмэ`, `щ`, `э` [`M-1E`]) |
| `V2_UNCLASSIFIED_vs_AM_SINGLE_FUNC` | `1` | **Parti B:** `уай` (`M-UAY`, ünlem) |
| **Toplam** | **`170`** | **`palochka_risk=YES`: `17` kayıt** (otomatik birleştirme yasak) |

---

## 5. Özel Morfolojik İnceleme: `-лэ` (`AM-01234`) vs `M-L1E` / `M-LE`

- **İki katmanlı yanlış eşleşme / eşseslilik:**
  1. `M-L1E` (`лӀэ`, `/ɬʼa/`, bağlı kök, `AM-00300` `(301)` `лӀэужь`) yalnızca palochka düşürülmesi (`лӀэ → лэ`) nedeniyle `-лэ` ile eşleşmiştir (**farklı fonem/morfem**).
  2. `M-LE` (`лэ`, `AM-01227` `(289)` `шхуэмылакӀэ` içindeki bağlı isim kökü), `AM-01234` (`лэ#8`, eğilim/yatkınlık sıfatı soneki `-лэ`: `узы-лэ`, `уэлбэна-лэ`, `псэлъа-л-и`) ile **aynı morfem değildir** (ayrıca Kumahov 2013 basılı `s. 82` / `AM-01233` sayısal ölçü soneki `-лэ`'den de farklıdır).
- **Kapsam düzeltmesine uygun karar:** `-лэ` (`AM-01234`), `M-L1E` ve `M-LE` kayıtlarının hiçbiri **`COMMON` yapılmamıştır**. `M-L1E` ve `M-LE` V2'de değiştirilmeden korunur; `AM-01234` KBD temel kaynaklı ayrı bir sonek adayı olarak not edilir (karşılaştırmalı ADY üretkenlik notu yalnızca bibliyografik bilgidir; bağımsız ADY morfemine dönüştürülmez).

---

## 6. 093 Kararları × Amaltus 095 Birleşik Kanıt Tablosu

| Kayıt | 093 Durumu | Amaltus 095 Kanıtı (KBD temel kaynak) | Kumahov (2013) (Basılı / PDF İndeksi) | Birleşik Değerlendirme |
|---|---|---|---|---|
| `M-SYD` | `CONFIRMED` | `[сы]#4 (799)`: `сы- сыт "что"` (bağımsız `сыт`/`сыд` anahtarı yok) | `s. 86` (`PDF 104`, § 4.5); `s. 64` (`PDF 82`) | **Tam uyum.** `M-SYD` korunur; çekimli biçimler ayrı morfem yapılmaz. |
| `M-ARA` | `CONFIRMED` | Bağımsız `аращ` maddesi yok (`[а]` `(789)` yalnız `ар`/`ауэ`/`абы`) | `s. 67` (`PDF 85`), `s. 119`, `s. 241` (`местоименный предикатив`) | **Korundu.** Topçu/Wiktionary/Kumahov 2013 kanıtları yeterlidir. |
| `M-SHU` (`R-SHU`) | `PROPOSED` | **Yeni 095 kanıtı `[у]#1 (432)`:** `-у шу шыу "всадник"` (`шы` "at" + `у` "insan") | `s. 197, 267, 275, 291, 351, 358, 766` (`шу I`; `шу II` yok) | **`PROPOSED` korunur.** `шу I` tarihsel bileşimi desteklenir; `шу II` ve `roots.json R-SHU` (`FEAST`/`HORSEMAN`) ile birleştirme yapılmaz. |
| `R-GE` / `M-GA` / `M-GHE` | `HOLD` | **`гъэ`** (isim kökleri + `-гъэ` soneki) ≠ OCR hatalı **`гьэ`/`гьа`** (ettirgen `гъэ-`/`гъа-` öneki) + **`уы`** başlığı | `s. 51` (`PDF 69`), `s. 114` (`PDF 132`), `s. 188` (`PDF 206`), `s. 189–192` (iki yuva: faktitif vs ettirgen) | **`HOLD` korunur.** `-гъэ` soneki ile ettirgen `гъэ-` öneki **kesinlikle birleştirilmez**; `гьэ`/`гьа` hatalı anahtar olarak ayrı tutulur; `M-GHE` (`suffix`, `tut-/iste-`) çelişkili kayıttır. |

---

## 7. Koruma ve Bütünlük Kanıtı

- **Değiştirilmeyen dosyalar:** `morphemes_v2.json` (`385/1/1`), `morpheme_sources.json`, `morphemes.json` (V1 `373`), `lexemes.json`, `roots.json`, `word_families.json`, `families.json`, `concepts.json`, `amaltus_morf.json`, `output/`, akademik PDF, `v1.0.0-data-certified` (`26757bbe3caf11bd5774400e226c9e9852c3a6ce`), GRAPH-001F karantinası ve 6 paralel oturum çalışma ağacı öğesi.
- **M3 Canlı Entegrasyon:** **`NO-GO`**.
- **782 Yalnızca Amaltus Biçimi:** V2'ye otomatik eklenmedi.
