# AG-DICT-137 — ADY CSV İncelemesi ve `лъэбгъущ` Eklemesi

**Tarih:** 2026-12-29
**Kaynak dosyalar:** `public/data/linguistic/{a1_lexemes.csv, ady_audit_v2.csv, ady_audit_v21.csv, ady_audit_v22.csv, ady_audit_v23.csv, ady_external_audit.csv}` (gitignored kanıt dosyaları)
**Kanıt/haritan:** `scripts/ag_dict_137/add_lexeme_ady_109_0158.py` (idempotent, `canonical_safe_writer` ile kilit + SHA korumalı)

## 1. CSV envanteri ve bulgular

| Dosya | Satır | İçerik | Sonuç |
|---|---:|---|---|
| `a1_lexemes.csv` | 48.688 form | `Kelime,Türkçesi,İngilizcesi` türetilmiş export | 48.687/48.688 form `lexemes.json`'da herhangi bir form/varyant olarak **zaten mevcut** |
| `ady_audit_v2.csv` | 10 | cerkessozluk.com dış denetimi (mevcut ADY-109 lexeme) | Yeni başlık yok |
| `ady_audit_v21.csv` | 10 | aynı şema | Yeni başlık yok |
| `ady_audit_v22.csv` | 10 | aynı şema | Yeni başlık yok |
| `ady_external_audit.csv` | 10 | aynı şema | Yeni başlık yok |
| `ady_audit_v23.csv` | 100 | `REVIEW` 27 + `NOT_FOUND_CANDIDATE` 73; tüm `lexeme_id` mevcut ADY-109 kayıtları | `see_target` = `лъэбгъущ` iki satırda sözlükte yok → eklendi |

### 1.1 `a1_lexemes.csv` — eşleşmeyen tek form

- **`екӀыгъ`** (satır 44830, `tr/en = rap`): **eklenmedi.**
  - Çekimli fiil formu (`екӀын` + `-гъ`); AIG sözlük maddesinde Rusça karşılık `повредил` ("zarar verdi").
  - "rap" gloss'u harvest notlarındaki `concept=RAP; kbd=рэп; id=L-ADY-M80-1553` karışmasından geliyor; `L-ADY-M80-1553` kanonik sözlükte yok, `L-REP` (`рэп`) zaten KBD olarak mevcut.
  - Benzer ama ayrı biçim `икӀыгъ` `L-IK-YGH` olarak sözlükte var ("çıkık, dışarı çıkmış").

### 1.2 `ady_audit_v23.csv` — `see_target` çözümlemesi

- `лъэбгъущ` yalnız `ADY-109-0011` (`лъэбгъуцу`) ve `ADY-109-0035` (`лъэбыщ`) satırlarında `Bkz.лъэбгъущ` yönlendirmesi olarak geçiyor; sözlükte başlık olarak yoktu.
- Kalan tüm `see_target` değerleri sözlükte mevcut.

## 2. Eklenen kayıt: `ADY-109-0158` — `лъэбгъущ`

| Alan | Değer |
|---|---|
| id | `ADY-109-0158` (ADY-109 bloğunun sonu) |
| form | `лъэбгъущ` |
| dialect / pos | `ADY` / `adj` |
| ipa | `/ɬɐbʁʷɕ/` (`ipaSource: alphabet-ady-016`, `ady_ingestion_pipeline.convert_ady_ipa`) |
| conceptId | `CLUBFOOT` (aktif; `ADY-109-0011/0023/0035` ile aynı kavram) |
| tr / en / ru | çarpık bacaklı, eğri bacaklı / bow-legged, bandy-legged / кривоногий, -ая, -ое |
| sources | AIG (2006), Enstitüsü (2011), Şıgaje (1960) |
| sourceFamilies / corroborating | `AC_ENSTITUSU_2011`, `AIG_SHIGAJE` / `AIG_2006`, `SHIGAJE_1960`, `AC_ENSTITUSU_2011` |
| examples | "ЦӀыф лъэбгъущэр къинкӀэ макӀо.", "Ар лъэбгъущэ хъугъэ." (`30.Ady-Rus_ThreeVolumes.json`) |
| confidence / attestationTier | `high` / `multi_trad` |
| notes | `ADY ingestion pipeline (multi_trad): 3 pure-ADY headword attestations. cerkessozluk.com dış denetiminde ADY-109-0011 ve ADY-109-0035 maddeleri 'Bkz. лъэбгъущ' yönlendirmesi veriyor.` |

**Doğrulama kanıtı (3 kaynak maddesi):**
- `0.Ady-Ady_AIG.json` → `лъэбгъущ`: `ЛЪЭБГЪУЩ (лъэбгъущэр, лъэбгъущэхэр) кривоногий`
- `30.Ady-Rus_ThreeVolumes.json` → `лъэбгъущ`: `ЛЪЭБГЪУЩ, -щэх / лъэбгъущэ ... Кривоногий` (`лъэбгъуцу`, `лъэбыщ`, `лъэбгъундж`, `лъэбыцу` maddeleri `Мыр зыфэдэр лъэбгъущ` çapraz göndermesi yapıyor)
- `33.Ady-Rus-1960.json` → `лъэбгъущ`: `ЛЪЭБГЪУЩ ... кривоногий`
- Disk sözlük (`disk_adigabze_dictionary.sqlite`, `form_key=лъэбгъущ`): `tier2_ref_dict`, 13 kaynak.
- `ady_audit_v23.csv`: `ADY-109-0011` ve `ADY-109-0035` `see_target=лъэбгъущ`.

## 3. Uygulama ve doğrulama

- Yazım: `python -I scripts/ag_dict_137/add_lexeme_ady_109_0158.py` → `safe_write_canonical_json` (`ok: true`, `changedCount: 1`, `shaBefore 9DB8823E…` → `shaAfter A59BAB8C…`).
- İlk deneme paralel bir oturumun eşzamanlı yazımı nedeniyle `SHA_MISMATCH` ile güvenli yazıcı tarafından reddedildi; dosya sakinleştikten sonra yeniden çalıştırıldı.
- Not: Kayıt, aynı anda `lexemes.json`'a ADY-111 Batı paketini ekleyen paralel oturumun `72d63c80` commit'iyle birlikte kanonik dosyaya girdi (`72d63c80` lexemes.json diff'inde `ADY-109-0158` yer alıyor).
- `npm run validate:data` → **SONUC: TUM KONTROLLER GECTI** (paralel oturumun ara durumundaki 79 boş `conceptId` kapanınca).

## 4. İzleme önerisi (ekleme değil, mevcut kayıt incelemesi)

`ady_audit_v23.csv` içindeki 27 `REVIEW` satırı mevcut ADY-109 lexeme'lerinin Türkçe anlamları ile cerkessozluk.com gloss'u arasındaki farkı gösteriyor (ör. `ADY-109-0017` унэрыс "geçiştirmek" vs "evcimen"; `ADY-109-0047` таблиц; `ADY-109-0068` музык; `ADY-109-0082` цӀэмыӀу "sen" vs "tabu"; `ADY-109-0105` дежъыуакӀу "Kim?" vs "eşlikçi"). Bunlar yeni kelime değildir; ayrı bir anlam düzeltme turunda ele alınmalıdır. Ayrıca `ADY-109-0011` ve `ADY-109-0023` TR'sinin `"çarpık bacaklı, eğri bacaklı"` olmasına rağmen audit `canonical_tr`'de `"eğrilmek, bükülmek, eğri"` görünmesi farklı bir anlık görüntü alanı kullanıldığını düşündürüyor.
