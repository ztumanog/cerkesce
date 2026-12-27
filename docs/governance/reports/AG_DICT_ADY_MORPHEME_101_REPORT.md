# AG-DICT-ADY-MORPHEME-101 — Nihai Teslimat Raporu

**Tarih:** 2026-12-27
**Mod:** CONTROLLED IMPLEMENTATION (Parti A / B / C, ayrı commit'ler, sıfır V1 değişikliği)
**Başlangıç HEAD:** `8581fd733bd90f0e75861c9c1cd2d14a6b9d1ad1`
**Parti A Commit:** `8e9d9f4a1b6115de57568855dffbc27981497aeb` ([Parti A Raporu](AG_DICT_ADY_MORPHEME_101_BATCH_A_REPORT.md))
**Parti B Commit:** `dc5ae4404ec1126b839dca76312a2db7a9d8e469` ([Parti B Raporu](AG_DICT_ADY_MORPHEME_101_BATCH_B_REPORT.md))
**Sertifikalı Etiket:** `v1.0.0-data-certified` → `26757bbe3caf11bd5774400e226c9e9852c3a6ce` (dokunulmadı)
**M3 Canlı Entegrasyon:** **`NO-GO`** (kesin olarak korundu)

---

## 1. Öncesi / Sonrası M3 V2 Envanteri

| Gösterge | Öncesi (`8581fd73`) | Parti A (`8e9d9f4a`) | Parti B (`dc5ae440`) | Fark |
|---|---:|---:|---:|---:|
| `morphemes.json` (V1, dondurulmuş) | `373` | `373` | `373` | `0` |
| **`morphemes_v2.json` Toplam** | `424` | `435` | **`435`** | **`+11`** |
| **V2 `CONFIRMED`** | `422` | `433` | **`433`** | **`+11`** |
| V2 `PROPOSED` | `1` (`R-SHU`) | `1` (`R-SHU`) | `1` (`R-SHU`) | `0` |
| V2 `HOLD` | `1` (`R-GE`) | `1` (`R-GE`) | `1` (`R-GE`) | `0` |
| `v2AdygheScope` (`adyghe`) | `11` | `21` | **`22`** | **`+11`** |
| `v2BothScope` (`both`) | `107` | `107` | **`109`** | **`+2`** |
| `v2KabardianScope` (`kabardian`) | `231` | `232` | **`230`** | `-1` |
| `v2UnspecifiedScope` (`unspecified`) | `73` | `73` | **`72`** | `-1` |
| `morpheme_sources.json` | `13` | `14` (`+TAOV_1967`) | **`14`** | **`+1`** |
| `v1V2DeltaCount` | `51` | `62` | **`62`** | **`+11`** |
| M3 canlı entegrasyon | `NO-GO` | `NO-GO` | **`NO-GO`** | korundu |

*(Not: `data-health.json`'da `v2Confirmed` içindeki `433` kaydın `dialectScope` toplamı `22 + 109 + 230 + 72 = 433`; kalan `2` kayıt `PROPOSED`/`HOLD` durumundadır.)*

---

## 2. 11 Yeni Aday ve 6 REVIEW Karar Özeti (`AG_DICT_ADY_MORPHEME_101_DECISIONS.csv`)

### 2.1 Parti A — Eklenen `11` Doğrulanmış Morfem (`10` ADY + `1` KBD)

| ID | Biçim | Rol / Bağlanma | Lehçe | Kaynak / Basılı Sayfa |
|---|---|---|---|---|
| `M-Y-ERG-ADY` | `-ы` | `inflectional` / `suffix` | `adyghe` | `TAOV_1967 s. 21` |
| `M-SHCH-ERG-ADY` | `-щ` | `inflectional` / `suffix` | `adyghe` | `TAOV_1967 s. 22, 23, 24, 25, 48`; `GUNCHOKOVA_TERCHUKOVA_2010 s. 14, 15` |
| `M-BY-ERG-KBD` | `-бы` | `inflectional` / `suffix` | `kabardian` | `TAOV_1967 s. 22, 23, 24, 31, 32, 48` |
| `M-Y-POSS3-ADY` | `ы-` | `inflectional` / `prefix` | `adyghe` | `GUNCHOKOVA_TERCHUKOVA_2010 s. 14` |
| `M-GHOT-OPT-ADY` | `-гъот` | `inflectional` / `suffix` | `adyghe` | `GUNCHOKOVA_TERCHUKOVA_2010 s. 21` |
| `M-EP-NEG-ADY` | `-эп` *(allomorf: `-п`)* | `inflectional` / `suffix` | `adyghe` | `GUNCHOKOVA_TERCHUKOVA_2010 s. 21, 22, 53, 72` |
| `M-GHUAY-ADY` | `-гъуай` | `derivational` / `suffix` | `adyghe` | `GUNCHOKOVA_TERCHUKOVA_2010 s. 22, 183` |
| `M-GHOSH1U-ADY` | `-гъошӀу` | `derivational` / `suffix` | `adyghe` | `GUNCHOKOVA_TERCHUKOVA_2010 s. 22` |
| `M-SHWU-POT-ADY` | `-шъу` | `inflectional` / `suffix` | `adyghe` | `GUNCHOKOVA_TERCHUKOVA_2010 s. 22` |
| `M-1O-DEG-ADY` | `-Ӏо` | `derivational` / `suffix` | `adyghe` | `GUNCHOKOVA_TERCHUKOVA_2010 s. 22, 23` |
| `M-YK1I-CONJ-ADY` | `ыкӀи` (`wordClass=conjunction`) | `lexical_word` / `free` | `adyghe` | `GUNCHOKOVA_TERCHUKOVA_2010 s. 30, 34, 54, 58, 108, 109` |

*(Tüm kayıtlar `morpheme_sources.json` ile çift yönlü `verified_page` bağlıdır. KBD karşılıkları ve eşyazımlı kök/ekler ile otomatik birleştirme yapılmamıştır.)*

### 2.2 Parti B — Güncellenen `3` Mevcut Kayıt

| ID | Biçim | Yapılan Düzeltme | Eklenen Kaynak / Sayfa |
|---|---|---|---|
| `M-CH1E` | `чӀэ` | `dialectScope: kabardian → adyghe`, `role: inflectional`, `autonomy: bound`, `attachment: prefix` (`M-SH1E-PREV` korundu) | `GUNCHOKOVA_TERCHUKOVA_2010 s. 9, 23, 24` |
| `M-ZEDE` | `зэдэ-` | `dialectScope: kabardian → both` (`AMALTUS_MORF` ve `KCHYA_2VOL s. 193` korundu) | `GUNCHOKOVA_TERCHUKOVA_2010 s. 25, 40, 54, 55` |
| `M-RE` | `-рэ` | `dialectScope: unspecified → both`, `role: inflectional`, `autonomy: bound` (`COORD` korundu; katlama sayı ve zarf işlevleri karıştırılmadı) | `TAOV_1967 s. 26`; `GUNCHOKOVA_TERCHUKOVA_2010 s. 30` |

### 2.3 Bekletilen `3` `REVIEW` Kaydı (Değiştirilmedi)

- **`-мэ`** (`M-M` ilişkili): Otomatik çoğul ergatif sayılmadı; tekil (`бын-мэ`, Taov s. 19) ve eşyazımlı koşul (`-мэ`, GT s. 21) ayrımı için uzman incelemesinde.
- **`кӀу`**: 11–19 sayı bağlayıcı işlevi kapalı dizi ve `M-K1UE`/fiil kökü homografisi nedeniyle yeni morfem açılmadı.
- **`-эу`** (`M-WE` ilişkili): Dönüşüm/zarf hâli (GT s. 11–13, 15, 27) ve fiil zarf-fiil/ulaç (GT s. 28–29) ayrımı korunarak bekletildi.

---

## 3. SHA-256 Bütünlük Tablosu

| Dosya | Başlangıç (`8581fd73`) | Güncel (Parti B/C) | Durum |
|---|---|---|---|
| `public/data/linguistic/morphemes_v2.json` | `ACFB02517E000E56D20371EAEEE4EFDB38CFEBDE285036CF61E711BFD20631C3` | `AE8B8C3C2E35620E22BBF86806C4A0F0126537E109D1D516AFAC93BACB9C218B` | **GÜNCELLENDİ (`+11`, `3` metadata)** |
| `public/data/linguistic/morpheme_sources.json` | `FEBB912FE5771048975AAA57722DA6E894A24A8FDB813FC5688DF43AE8723E95` | `70B8CBC5EBF3CEAFE8853C51B6679082CC74D4C616AE71AA3D14875A7F2DC322` | **GÜNCELLENDİ (`+TAOV_1967`)** |
| `public/data/linguistic/morphemes.json` (V1) | `A5F976FDAD550AAC1B31102B2582451C554CEC08FA36696A344F7A094BEB9B3C` | `A5F976FDAD550AAC1B31102B2582451C554CEC08FA36696A344F7A094BEB9B3C` | DEĞİŞMEDİ |
| `public/data/linguistic/lexemes.json` | `BFF8BFA5F79CA6D5684B914785698F4EB9EC15003AF4BFEFFD81C70F979A6E45` | `BFF8BFA5F79CA6D5684B914785698F4EB9EC15003AF4BFEFFD81C70F979A6E45` | DEĞİŞMEDİ |
| `public/data/linguistic/roots.json` | `4A19F755A617994B7AC7F6260C5F7A60AD93F2795B8E3329FF3474ECD1B41023` | `4A19F755A617994B7AC7F6260C5F7A60AD93F2795B8E3329FF3474ECD1B41023` | DEĞİŞMEDİ |
| `public/data/linguistic/word_families.json` | `E168D057547B88F7895908C150A0ED811585C96691BB805622318E5E8622ABFC` | `E168D057547B88F7895908C150A0ED811585C96691BB805622318E5E8622ABFC` | DEĞİŞMEDİ |
| `public/data/linguistic/families.json` | `F050922AB1FBFBFA819193B950E370D37C6456CCD3CEB81A7B476A609B8DBC90` | `F050922AB1FBFBFA819193B950E370D37C6456CCD3CEB81A7B476A609B8DBC90` | DEĞİŞMEDİ |
| `public/data/linguistic/concepts.json` | `F70E08BAD7E69E43EF1B26E79016E8FDECDE61DA1E65E15F4B3A667679ADB03C` | `F70E08BAD7E69E43EF1B26E79016E8FDECDE61DA1E65E15F4B3A667679ADB03C` | DEĞİŞMEDİ |

---

## 4. Nihai Doğrulama Kapıları

| Kapı | Sonuç |
|---|---|
| `npx tsc --noEmit` | **0 hata** |
| `npm run validate:data` | **57/57 PASS** |
| `npm run test:cert -- --maxWorkers=2` | **23/23 dosya · 103/103 PASS** (`18.96s`) |
| Tek koşu tam Vitest (`npx vitest run --maxWorkers=2`) | **300/300 dosya · 1.705/1.705 PASS** (`228.22s`) |
| `npm run build` | **65/65 sayfa PASS** (`Compiled 64s`, `TS 13.4s`, `Static 7.6s`) |
| `npm run report:governance` | Güncellendi (`v2Total: 435`, `v2Confirmed: 433`, `v2AdygheScope: 22`, `v2BothScope: 109`, `NO-GO`) |
| Gizlilik & boşluk hijyeni | `PRIVACY_LEAKS=0`, `TRAILING_WS=0` |
| `M-SHU` (`PROPOSED`), `R-GE` (`HOLD`), `M-ME` (`CONFIRMED`) | Dokunulmadan korundu |
| `v1.0.0-data-certified` / GRAPH-001F / 6 paralel dosya | Dokunulmadan korundu |

---

## 5. Yedekler ve Korunan Öğeler
- **Yedekler (commit dışı):** `storage/backups/ag_dict_ady_morpheme_101/{pre_batchA,pre_batchB,pre_batchC}/`
- **Önceki görev dosyaları:** `AG_DICT_ADY_MORPHEME_100_*` dosyaları bu görev kapsamında commit'e alınmamıştır.
- **M3 Canlı Entegrasyon:** **`NO-GO`**.
