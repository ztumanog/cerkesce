# AG-DICT-AMALTUS-EVIDENCE-097 — 782 Amaltus Adayı Akademik Kaynak Doğrulama Raporu

**Tarih:** 2026-12-27
**Mod:** STRICT READ-ONLY (**0** kanonik veri değişikliği, **0** yeni OCR / disk taraması)
**Başlangıç HEAD:** `fea9480245ebf21ef36d1abeaed8f74a1a21e5b1`
**Sertifikalı Etiket:** `v1.0.0-data-certified` → `26757bbe3caf11bd5774400e226c9e9852c3a6ce` (değiştirilmedi)
**M3 Canlı Entegrasyon:** **NO-GO** (kesin olarak korundu)

---

## 1. Yönetici Özeti

`AMALTUS_MORF_095_V2_COMPARISON.csv` içindeki **`782`** `amaltus_only_missing_in_v2` normalize biçimin tamamı, Kumahov (2013) PDF'si (`944` sayfa) ve mevcut salt okunur FTS5 normalize korpus indeksindeki (`circassian_corpus.db`: `351` eser, `28.116` sayfa; çekirdek `2.781` akademik dilbilgisi sayfası + `10` Kumahov 1989 bölümü) eserlere karşı topluca doğrulandı.

### Temel Bulgular (`782` Biçim)

| Kanıt Sınıfı (`evidence_class`) | Sayı | Oran |
|---|---:|---:|
| `DIRECT_MORPHOLOGICAL_EVIDENCE` | `230` | %29,4 |
| `MORPHOLOGICAL_EXAMPLE` | `522` | %66,8 |
| `LEXICAL_OCCURRENCE` | `21` | %2,7 |
| `CONFLICTING` | `9` | %1,2 |
| `NOT_FOUND` | `0` | %0,0 |
| **Toplam** | **`782`** | **%100,0** |

### Kritik Ayrıştırmalar ve Kuyruklar
- **V2'de farklı yazımla zaten bulunan (`already_in_v2_alt_spelling=YES`, Kural #9):** **`51`** biçim (örn. `Iа → M-1A`, `Iей → M-1EY`, `Iу → M-1U`, `Iуэ → M-1UE;M-1UE-2`, `Iы → M-1Y`, `Iэ → M-1E`, `кI → M-K1`, `кIуа → M-K1UA`). Yeni aday sayılmadı.
- **Yalnızca ADY karşılaştırmalı işaretli (`ady_comparative_only=YES`, Kural #8):** **`57`** biçim. KBD morfemlerine dönüştürülmedi.
- **Güvenli M3 genişletme adayı (`safe_m3_expansion_candidate=YES`):** **`115`** biçim (yalnızca salt okunur öneri — **V2'ye eklenmedi**).
- **İnceleme kuyruğu (`AG_DICT_AMALTUS_097_REVIEW.csv`):** **`114`** satır.

---

## 2. Kategori × Kanıt Sınıfı Dağılımı

| Amaltus Kategori (`category_bucket`) | `DIRECT` | `EXAMPLE` | `LEXICAL` | `CONFLICTING` | `NOT_FOUND` | Toplam |
|---|---:|---:|---:|---:|---:|---:|
| `affix` (önek/sonek) | `115` | `88` | `1` | `2` | `0` | **`206`** |
| `root` (kök) | `104` | `423` | `20` | `7` | `0` | **`554`** |
| `functional_word` (edat/ünlem/ilgeç) | `10` | `9` | `0` | `0` | `0` | **`19`** |
| `other` | `1` | `2` | `0` | `0` | `0` | **`3`** |
| **Toplam** | **`230`** | **`522`** | **`21`** | **`9`** | **`0`** | **`782`** |

---

## 3. Kaynak Kitap Kapsamı (`primary_source`)

| Kaynak | Doğrulanan Aday | Not |
|---|---:|---|
| `KCHYA_2013_PDF` (Kumahov, 2013) | `513` | Basılı sayfa + PDF indeksi birlikte kaydedildi (`basılı = PDF - 18`) |
| `URUSOV_1980` (*Морфемика адыгских языков*) | `185` | İkincil akademik morfemika kaynağı (`MEDIUM` güven) |
| `YAKOVLEV_1948` | `14` | KBD akademik gramer (`HIGH` güven) |
| `SHAGIROV_ETYM_I` | `14` | Etimolojik sözlük (`MEDIUM` güven) |
| `GKLJA_1957` | `13` | KBD akademik gramer 1957 (`HIGH` güven) |
| `SHAGIROV_LOANS` | `9` | Ödünç sözcükler incelemesi |
| `KUMAKHOV_1989` | `9` | Karşılaştırmalı gramer (`10` bölüm, `HIGH` güven) |
| `KUMAKHOV_1971` | `9` | Çekim morfolojisi (`HIGH` güven) |
| `GKLJA_1970` | `8` | KBD akademik gramer 1970 (`HIGH` güven) |
| `AYDEMIR_KBD` | `5` | KBD ders kaynağı |
| `ROGAVA_KERASHEVA_1966` | `2` | Yalnızca ADY karşılaştırmalı (`CONFLICTING` kuyruğunda) |
| `ABAZOV_KBD_COURSE` | `1` | KBD uygulama dersi |

---

## 4. Çelişkili Kayıtlar (`CONFLICTING`: `9` Adet)

| Amaltus Anahtar | Kategori | Neden | Birincil Kaynak / Sayfa |
|---|---|---|---|
| `абрагьуэ` | `root` | `OCR_GH_SOFT_SIGN_TYPO` (`гь` → `гъ`) | `KCHYA_2013_PDF s. 402 (PDF 420)` |
| `бгьэд` | `affix` | `OCR_GH_SOFT_SIGN_TYPO` (`бгъэдэ-`) | `KUMAKHOV_1989 s. 227` |
| `гьуагъуэ` | `root` | `OCR_GH_SOFT_SIGN_TYPO` (`гъуагъуэ`) | `KCHYA_2013_PDF s. 738 (PDF 756)` |
| `гьупщэ` | `root` | `OCR_GH_SOFT_SIGN_TYPO` *(PDF başlık/TOC eşleşmesi; manuel kontrol)* | `KCHYA_2013_PDF PDF 7` |
| `нэрыгь` | `root` | `OCR_GH_SOFT_SIGN_TYPO` (`нэрыгъ`) | `URUSOV_1980 PDF 67` |
| `пэгьуэ` | `affix` | `OCR_GH_SOFT_SIGN_TYPO` (`пэгъуэ`) | `URUSOV_1980 PDF 194` |
| `тIыгьуэ` | `root` | `OCR_GH_SOFT_SIGN_TYPO` *(PDF başlık/TOC eşleşmesi; manuel kontrol)* | `KCHYA_2013_PDF PDF 7` |
| `хьаджэ` | `root` | `ONLY_ADY_COMPARATIVE_SOURCE_FOUND` | `ROGAVA_KERASHEVA_1966 PDF 206` |
| `хьэу` | `root` | `ONLY_ADY_COMPARATIVE_SOURCE_FOUND` | `ROGAVA_KERASHEVA_1966 s. 127` |

---

## 5. Güvenli M3 Genişletme Adayları (`115` Adet — Öneri; V2'ye Eklenmedi)

| Kategori | Sayı | Öne Çıkan Doğrulanmış Örnekler (Kaynak ve Basılı Sayfa) |
|---|---:|---|
| `affix` | `62` | `Iэпы-` (`KCHYA_2013 s. 200`), `IэщIэ-` (`s. 114`), `б-` (`s. 120`), `в-` (`s. 172`), `-гъуафIэ` (`s. 98`), `д-` (`s. 51`), `-жы` (`s. 54`), `жьэхэ-` (`s. 206`), `-ей` / `гъей` (`GKLJA_1957 PDF 59`) |
| `root` | `45` | `Iуэн` (`KCHYA_2013 s. 205`), `Iыхьэ` (`s. 258`), `Iэджэ` (`s. 253`), `адыгэ` (`s. 779`), `афэ` (`GKLJA_1970 s. 36`), `бжы` (`s. 81`), `гуэр` (`s. 65`), `гъасэ` (`s. 750`) |
| `functional_word` | `7` | `Iагъ` (`KCHYA_2013 s. 281`), `Iагъу` (`s. 281`), `Iэу` (`s. 300`), `аIэ` (`s. 182`), `апщий` (`s. 534`) |
| `other` | `1` | `AG_DICT_AMALTUS_097_EVIDENCE.csv` içinde işaretli |

> **Yöntem Notu (Otomatik Yakınlık Sınırı):** `DIRECT_MORPHOLOGICAL_EVIDENCE` sınıfı, ±36–38 karakter penceresinde doğrudan morfolojik terim yakınlığına dayanır. Rusça eşsesli/sayı sözcükleri (örn. `был` "idi" veya `блы` "yedi") bazı kök/ek örneklerinde ikincil eşleşme üretebileceği için **`115` güvenli aday doğrudan V2'ye alınmadan önce insan/uzman kontrolünden geçirilmelidir.**

---

## 6. Teslim Edilen Dosyalar ve İnceleme Kuyruğu

- [AG_DICT_AMALTUS_097_EVIDENCE.csv](AG_DICT_AMALTUS_097_EVIDENCE.csv) — **782** satır (`20` sütun), tüm adayların tam kaynak/sayfa/sınıf/güven kanıt tablosu.
- [AG_DICT_AMALTUS_097_REVIEW.csv](AG_DICT_AMALTUS_097_REVIEW.csv) — **114** satır (`15` sütun):
  - `ALREADY_IN_V2_ALT_SPELLING`: `51`
  - `ADY_COMPARATIVE_ONLY`: `57`
  - `OCR_GH_SOFT_SIGN_TYPO` / `OCR_GH_SOFT_SIGN`: `7`
  - `ONLY_ADY_COMPARATIVE_SOURCE_FOUND`: `2`
  *(Bazı satırlar birden fazla inceleme etiketi taşır.)*
- [AG_DICT_AMALTUS_097_REPORT.md](AG_DICT_AMALTUS_097_REPORT.md) — bu özet rapor.

---

## 7. Yasaklara ve Bütünlük Kurallarına Uyum

- **Kanonik JSON dosyaları (`8` dosya):** değiştirilmedi (SHA-256 özetleri `fea94802` ile birebir aynı).
- **M3 V2 / V1:** `morphemes_v2.json` (`385/1/1`) ve `morphemes.json` (`373`) değiştirilmedi; canlı entegrasyon **`NO-GO`**.
- **Ham Amaltus, PDF, `output/` ve OCR arşivi:** salt okunur kullanıldı, değiştirilmedi.
- **Kişisel dosya yolu sızıntısı:** **`0`** (tüm kaynaklar kanonik eser adları ve basılı/PDF sayfa numaralarıyla kaydedildi).
- **GRAPH-001F karantinası, `v1.0.0-data-certified` ve 6 paralel çalışma ağacı öğesi:** dokunulmadan korundu.
