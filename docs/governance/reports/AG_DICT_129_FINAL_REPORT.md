# AG-DICT-129 — M3 Fonolojik ve Morfofonolojik Doğrulama Final Raporu

**Tarih:** 2026-12-28
**Görev:** `AG-DICT-129` (Kumakhov 1989 + Mevcut OCR Korpusu + Morfoloji Motoru)
**Depo / Dal:** `D:\projeler\Cerkesce` (`main`)
**Başlangıç HEAD:** `3d3f1c31c2928f6db9db702e42f94612ccb69e0a`
**Kod Sonu HEAD:** `b7d5efd2f0127744c43d7d2463094deb5ea662e5`
**Sertifikalı Etiket:** `v1.0.0-data-certified` → `26757bbe3caf11bd5774400e226c9e9852c3a6ce` (değişmedi)
**Durum:** **`COMPLETED & PUSHED`** (**M3 canlı entegrasyon: `NO-GO`**)

---

## 1. Özet

Mevcut SQLite FTS5 korpusu (`D:\Belgeler\Adıgece\_ocr_norm\circassian_corpus.db`, 351 belge / 28.116 sayfa), **Kumakhov (1989)** (`gl1` s.10–82, `gl4` s.122–253, `gl5` s.254+) ve **Amaltus `6=morf`** verileri kullanılarak yeni OCR/indeksleme yapılmadan morfoloji motoru denetlendi.

**13 doğrulanmış hata (`E01–E13`)** tespit edildi, TDD yöntemiyle önce başarısız regresyon testi (`15/17` kırmızı) yazılıp ardından 4 ayrı atomik kod commit'iyle düzeltildi.

### Öne Çıkan Düzeltmeler
1. **Ortak Grafem Sınır Katmanı (`utils/phonology.ts` + `grammar.ts`):** `гу`, `ку`, `кӀу`, `ху`, `гъу`, `хъу`, `къу`, `кхъу`, `Ӏу`, `шӀу`, `шъу`, `жъу`, `тӀу`, `пӀу`, `щӀу`, `хьу`, `дзу`, `цӀу`, `фӀ`, `тӀ`, `пӀ`, `кӀ`, `щӀ`, `шӀ`, `лъ` vb. çok karakterli ünsüzler için `tokenizeCircassianGraphemes`, `nextCircassianGrapheme`, `splitsCircassianGrapheme` yardımcıları eklendi. `U+04C0.toLowerCase() → U+04CF` Unicode hatası (`normalizePalochka(text.toLowerCase())`) yakalanıp giderildi.
2. **Dudaksıl Ünsüz Sonek Koruması (`3.694` lexeme etki alanı):** `NounCaseParser`, `AdverbDecompiler`, `InflectionHandler` ve `MorphemeParser` içindeki yanlış `-у`/`-уэ` zarf bölünmeleri ile `дахэу → да + хэу` hatası düzeltildi; `MorphemeParser` artık kök öncesi `-у` uygulamıyor ve bilinmeyen parçaları `rem[0]` yerine fonolojik grafem olarak tüketiyor.
3. **Sıkmalı Ünsüz / `Ӏуэ` Koruması & ADY Preverb Desteği (`VerbPrefixDecompiler`):** `тӀ`, `фӀ`, `пӀ` digraflarının şahıs/Arkadiev alomorf öneklerince bölünmesi durduruldu (`фӀэ-` malefaktif öneki `фӀэкӀын`/`фӀэщӀын` üzerinde geri kazanıldı); `Ӏу-` yer önekinin `Ӏуэтэн`/`Ӏуэху` gibi ünlü-başlangıçlı kökleri kesmesi engellendi (Kumakhov 1989 gl4 s.245); ADY `го-` ve `чӀэ-` preverbleri KBD `гуэ-`/`щӀэ-` ile birleştirilmeden ayrı eklendi.
4. **Sınır ve Kanonik Bağlam Koruma (`RootExtractor`, `RootClassifier`, `DictionaryProvider`):** `кӀу → R-K` ve `Ӏотэн → R-IIE` yanlış prefix eşleşmeleri, `нэпсы → BOUND (-сы)` yanlış sınıflandırması ve `DEFAULT_CORE_ENTRIES` kaynaklı `rootIds` gölgelenmesi (`кӀуэн → R-KWA`, `унэ`) giderildi.

---

## 2. Commit / Parent SHA Haritası

| Sıra | Commit SHA | Parent SHA | Kapsam |
|---:|---|---|---|
| 1 | `7824834a9e4e26fa6fd7ed751309c407336aa782` | `3d3f1c31c2928f6db9db702e42f94612ccb69e0a` | `feat(morphology)`: `utils/phonology.ts` + `grammar.ts` |
| 2 | `ba22ce78f216d12be0bac230f800a316cde540f6` | `7824834a9e4e26fa6fd7ed751309c407336aa782` | `fix(morphology)`: `NounCaseParser`, `AdverbDecompiler`, `InflectionHandler`, `MorphemeParser` + `U+04C0` düzeltmesi |
| 3 | `cdca4499becd50fc548a2e812baf27ef54944f08` | `ba22ce78f216d12be0bac230f800a316cde540f6` | `fix(morphology)`: `VerbPrefixDecompiler` (`тӀ`/`фӀ`/`пӀ`, `Ӏуэ`, ADY `го-`/`чӀэ-`) |
| 4 | `b7d5efd2f0127744c43d7d2463094deb5ea662e5` | `cdca4499becd50fc548a2e812baf27ef54944f08` | `fix(morphology)`: `RootExtractor`, `RootClassifier`, `DictionaryProvider` + `PhonologyMorphophonology129.test.ts` |
| 5 | *(bu rapor commit'i)* | `b7d5efd2f0127744c43d7d2463094deb5ea662e5` | `docs(governance)`: 5 `AG_DICT_129_*` raporu |

---

## 3. Doğrulama Özeti

- **Kanonik Veri Güvenliği:** `3d3f1c31..b7d5efd2` içinde `public/data/linguistic/` altında **`0` dosya** değiştirildi; kapı doğrulamasında **7/7 SHA-256 birebir değişmedi** (`roots`, `lexemes`, `concepts`, `families`, `word_families`, `morphemes`, `morphemes_v2`).
- **`tsc --noEmit`:** `0` hata · **`npm run lint`:** `exit 0` (`0` hata) · **`validate:data`:** `PASS` · **`test:cert`:** **`23/23 (103/103 PASS)`** · **`build`:** **`65/65 static page PASS`**.
- **Morfoloji & Regresyon:** **`PhonologyMorphophonology129.test.ts`: `17/17 PASS`** · tüm morfoloji + `RootIntegrity112` (değişiklik sonrası): **`40/40 dosya`**.
- **Tam Vitest:** `313/315` dosya (`1.802/1.803` test) PASS; diğer `2` hata paralel oturumun tam koşu sırasında commit'lenmemiş `roots.json` (`4671→4670`) ve `lexemes.json` (yarım okuma) yazımından kaynaklandı (`PhonologyMorphophonology129.test.ts` tekil yeniden koşuda `17/17 PASS`). Paralel oturum dosyalarına dokunulmadı.

---

## 4. Çıktı Dosyaları (`docs/governance/reports/`)

1. `AG_DICT_129_KUMAKHOV_SOURCE_MAP.md`
2. `AG_DICT_129_PHONOLOGY_AUDIT.csv`
3. `AG_DICT_129_MORPHOLOGY_ERRORS.csv`
4. `AG_DICT_129_REGRESSION_RESULTS.md`
5. `AG_DICT_129_FINAL_REPORT.md`
