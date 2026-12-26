# AG-DICT-SEMANTIC-QUALITY-039 — Anlamsal Kalite ve Anlam/Duyu Hizalama Raporu

**Tarih:** 2026-12-26
**Görev:** `AG-DICT-SEMANTIC-QUALITY-039` (`AG-DICT-SEQUENTIAL-037-041` kapsamında 3. görev)
**Durum:** **CLOSED**
**Kanonik Değişiklik:** `public/data/linguistic/lexemes.json` (`17` doğrulanmış anlamsal/hijyen düzeltmesi; `concepts.json`, `roots.json`, `word_families.json`, `families.json`, `morphemes.json` V1 ve `morphemes_v2.json` V2 değiştirilmedi)
**M3 Canlı Entegrasyonu:** **NO-GO** (değiştirilmedi)

---

## 1. İncelenen Kapsam

Önceden kapatılmış `65` tekrar grubu ve önceki `018`/`019`/`021` `REVIEW` kararları yeniden açılmadan, Huvaj tek otorite kabul edilmeden (`LSD_36`, `JONTY_EN_15`, `JONTY_TU_21`, `THREEVOL_30`, `THARKAHO_7` ve `concepts.json` çapraz doğrulamasıyla):

| Denetim Kanalı | Tespit | Uygulanan (`APPLY`) | Korunan (`REVIEW`) |
|---|---:|---:|---:|
| `translations.tr` soft-hyphen (`\u00ad`) hijyeni | 1 | **1** | 0 |
| `senses[0].tr` OCR başlangıç `'l'` hatası (`lstanbul`, `lslak`) | 2 | **2** | 0 |
| `TR == EN` İngilizce sızıntısı (`translations.en`) | 82 | **2** | 80 |
| `translations.tr` ↔ `senses[0].tr` kökten ayrık (4 karakter kök örtüşmesi yok) | 2.074 | **12** | 2.062 |
| **Toplam** | **2.157** *(2.157 satır CSV)* | **17** | **2.140+** |

*(Ayrıca kırık `conceptId` sayısı: `0`.)*

---

## 2. Uygulanan 17 Kanıtlı Düzeltme

| Lexeme ID | Biçim | Tür | Değişiklik | Doğrulama Dayanağı |
|---|---|---|---|---|
| `L-WIKT-KBD-27993` | `гущӀэгъуншэ` | `tr_soft_hyphen` | `tr`: `'merha\xadmetsiz'` → `'merhametsiz'` | `LSD_36`, `JONTY_EN_15`, `JONTY_TU_21` |
| `L-ISTAMBYL` | `истамбыл` | `sense0_ocr` | `sense[0].tr`: `'lstanbul'` → `'İstanbul'` | `TR='İstanbul'`, `EN='istanbul'`, `ISTANBUL` |
| `L-PSYF` | `псыф` | `sense0_ocr` | `sense[0].tr`: `'lslak'` → `'ıslak, nemli'` | `LSD_36`, `JONTY_EN_15`, `JONTY_TU_21` |
| `L-VERIFIED-00068` | `никель` | `tr_eq_en_leak` | `en`: `'nikel'` → `'nickel'` | `THREEVOL_30`, `NICKEL`, `RU='никель'` |
| `L-PSHCH1ANALHE` | `пщӀаналъэ` | `tr_eq_en_leak` | `en`: `'ondalik'` → `'decimal'` | `DECIMAL`, `TR='ondalık'` |
| `L-YATE-ADY` | `ятэ` | `corrupt_sense0` | `sense[0].tr`: `'ataç'` → `'baba'` | `TR='baba'`, `EN='father'`, `RU='отец'`, `FATHER` |
| `L-IZRAIL` | `израил` | `corrupt_sense0` | `sense[0].tr`: `'şekel'` → `'İsrail'` | `TR='İsrail'`, `EN='israel'`, `RU='израиль'`, `ISRAEL` |
| `L-MASHINE` | `машинэ` | `corrupt_sense0` | `sense[0].tr`: `'silgiç'` → `'makine, araba, otomobil'` | `LSD_36`, `JONTY_EN_15`, `JONTY_TU_21`, `MACHINE` |
| `L-DUNAIR` | `дунаир` | `corrupt_sense0` | `sense[0].tr`: `'tabıı'` → `'evren, kâinat'` | `TR='evren, kâinat'`, `EN='universe'`, `UNIVERSE` |
| `L-PYTEU` | `пытэу` | `corrupt_sense0` | `sense[0].tr`: `'KISTAK'` → `'sıkıca, sağlamca, sıkı sıkıya'` | `TR`, `EN='firmly'`, `RU='крепко'`, `FIRMLY` |
| `L-IGU` | `игу` | `corrupt_sense0` | `sense[0].tr`: `'bulgar'` → `'onun kalbi, yüreği'` | `TR`, `EN='his/her heart'`, `HEART` |
| `L-KHUNYGHE` | `хъуныгъэ` | `corrupt_sense0` | `sense[0].tr`: `'inanç'` → `'oluşum, gelişme, büyüme'` | `TR`, `EN='becoming, growing'`, `RU='становление, рост'`, `GROWTH` |
| `L-SYTU` | `сыту` | `corrupt_sense0` | `sense[0].tr`: `'çünkü'` → `'ne kadar, nasıl da, ne!'` | `LSD_36`, `JONTY_EN_15`, `WHAT_A` |
| `L-ZYGUERYM` | `зыгуэрым` | `corrupt_sense0` | `sense[0].tr`: `'ithaf'` → `'birinin, birisine ait'` | `JONTY_EN_15`, `TR`, `RU='чей-то'`, `SOMEONES` |
| `L-UNET1YN` | `унэтӀын` | `corrupt_sense0` | `tr`: `'yonlendirmek'` → `'yönlendirmek'`, `sense[0].tr`: `'gelmek'` → `'yönlendirmek'` | `LSD_36` (*направить*), `JONTY_EN_15` (*head/channel*), `DIRECT` |
| `L-BALYDZHE` | `балыджэ` | `corrupt_sense0` | `sense[0].tr`: `'salgam'` → `'turp, kırmızı turp'` | `LSD_36` (*редис, редиска*), `JONTY_EN_15`, `RADISH` |
| `L-NEBZHYTSYLE` | `нэбжьыцылэ` | `corrupt_sense0` | `sense[0].tr`: `'gür kirpikli, uzun kirpikli'` → `'maskara, rimel'` | `JONTY_EN_15` (*mascara*), `RU='тушь'`, `COSMETICS` |

### Bilinçli Korunan (`REVIEW`) Kayıtlar

- **`L-DZEL` (`дзэл`):** `LSD_36` (`I десна / II бот. ива`) ve `JONTY_EN_15` (`gum ; willow`) gerçek eşseslilik doğruladığından `senses[0].tr='sogut'` ezilmedi; `REVIEW` bırakıldı.
- **`L-GISHEV-043` (`лъыхъожьын`):** Görev 038'de tespit edilen ettirgen anlam kopyası yerel kaynaklarda (`LSD_36`, `THREEVOL_30`, `THARKAHO_7`) doğrudan madde başı bulunamadığı için `REVIEW` bırakıldı.
- **Kalan `2.062` ayrık `tr` ↔ `senses[0].tr` kaydı ve diğer `TR == EN` kayıtları:** Çok anlamlılık veya kaynak eşleştirme riski nedeniyle otomatik değiştirilmedi; `storage/ag_dict_semantic_039/semantic_039_audit.csv` içinde `REVIEW` olarak korundu.

---

## 3. Çıktı ve Doğrulama

- Uygulanan: `storage/ag_dict_semantic_039/semantic_039_applied.csv` (**17** satır)
- Denetim/REVIEW defteri: `storage/ag_dict_semantic_039/semantic_039_audit.csv` (**2.157** satır)
- Yedek: `storage/backups/ag_dict_seq_037_041/pre_039/lexemes.json.gz`
- **Doğrulama kapıları:**
  - `npm run report:governance`: **PASS** (`trEqualsEn`: `1 → 0`)
  - `npm run validate:data`: **57/57 PASS**
  - `npx tsc --noEmit`: **0 hata**
  - `npm run test:cert`: **23/23 dosya, 103/103 PASS**
  - Hedefli Vitest (`DataHealth032`, `GovernanceIntegrity017`): **2/2 dosya, 26/26 PASS**
