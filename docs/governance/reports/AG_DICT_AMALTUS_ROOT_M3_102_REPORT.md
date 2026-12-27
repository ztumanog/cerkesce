# AG-DICT-AMALTUS-ROOT-M3-102 — Amaltus 48 Kararının Kök ve M3 V2 Envanteriyle Eşleştirilmesi

**Tarih:** 2026-12-27
**Çalışma Türü:** STRICT READ-ONLY (sıfır kanonik veri değişikliği, sıfır Git commit/push)
**Doğrulanan Başlangıç HEAD:** `716ddae243865735824709aa90097d8e2c261faf` (`HEAD == origin/main`)
**Kanonik Taban:** `4.671` kök · `435` M3 V2 morfem (`433 CONFIRMED`, `1 PROPOSED`, `1 HOLD`) · `48.729` lexeme · `7.949` WordFamily
**İncelenen 48 Kayıtlı Rapor:** `output/amaltus_48_inceleme/AMALTUS_48_KARAR.csv` (`25 CONFIRM`, `9 VARIANT`, `13 KEEP_REVIEW`, `1 REJECT`)
**M3 Canlı Entegrasyon:** **`NO-GO`** (korundu)

> [!NOTE]
> Görev emri Bölüm 5'te kesilmiş ve `STRICT READ-ONLY` olarak belirtilmiştir; hiçbir kanonik JSON, Amaltus verisi veya Git durumu değiştirilmemiştir. İki teslimat dosyası incelemeye hazırdır.

---

## 1. 7 Sınıflı Karar Özeti

Tam karşılaştırma tablosu: [`AG_DICT_AMALTUS_ROOT_M3_102_MATRIX.csv`](AG_DICT_AMALTUS_ROOT_M3_102_MATRIX.csv) (`48` satır, `18` sütun, `bad=0`).

| `decision_102` Sınıfı | Toplam (`48`) | `25 CONFIRM` | `9 VARIANT` | `13 KEEP_REVIEW` | `1 REJECT` |
|---|---:|---:|---:|---:|---:|
| **`EXISTING_ROOT`** | **`18`** | `14` | `3` | `0` | **`1` (`пыжь`!)** |
| **`FUNCTION_CONFLICT`** | **`10`** | `4` | `5` | **`1` (`щты`!)** | `0` |
| **`NEW_ROOT_CANDIDATE`** | **`4`** | `4` | `0` | `0` | `0` |
| **`NEW_MORPHEME_CANDIDATE`** | **`3`** | `3` | `0` | `0` | `0` |
| **`VARIANT_OF_EXISTING`** | **`1`** | `0` | `1` (`кӀу` → `R-KWA`) | `0` | `0` |
| **`UNRESOLVED`** | **`12`** | `0` | `0` | `12` | `0` |
| `EXISTING_MORPHEME` | `0` | `0` | `0` | `0` | `0` |
| **Toplam** | **`48`** | **`25`** | **`9`** | **`13`** | **`1`** |

---

## 2. Kritik Bulgular (Metoş Notları vs. Kanonik Veri & Amaltus)

Doğrudan `roots.json`, `lexemes.json`, `morphemes_v2.json` (`435`) ve `amaltus_morf.json` denetimi **üç kritik uyuşmazlık** ortaya çıkarmıştır:

1. **`пыжь` (`Metoş: REJECT` → Gerçek: `EXISTING_ROOT`):**
   - Metoş raporu Yakovlev (1948, s. 271) OCR bozulmasına dayanarak *"`лӀыжь` OCR bozulması; 'karaçalı' kanıtsız"* demiştir.
   - **Doğrudan kanıt:** `amaltus_morf.json` içinde **`пыжь "терн"`** (*çakal eriği*, `363`), `roots.json` içinde **`R-PYZH`** (`8L/1W`, *"çakal eriği"*) ve `lexemes.json` içinde **`L-PYZH`** (`KBD`, `noun`, *"çakal eriği (meyve ve ağaç)"*) birebir mevcuttur. (`REJECT` kararı salt-okunur korunmuş, düzeltme notu olarak işaretlenmiştir.)
2. **`щты` (`Metoş: KEEP_REVIEW` → Çift işlev: `FUNCTION_CONFLICT`):**
   - Metoş raporu *"'donmak' kanıtsız; `-щты` gelecek soneki var"* demiştir.
   - **Doğrudan kanıt:** `amaltus_morf.json` içinde **`щты- "замерзнуть, леденеть"`** (`942`) ve `roots.json` içinde **`R-SHCHT`** (`form='щт'`, `170L/2W`, `primaryMeaning='DONMAK'`) birbirini doğrular. Gelecek zaman soneki `-щты/-щт` ise **ayrı bir morfem** olarak korunmalıdır.
3. **`щым` (`Metoş: VARIANT` → Gerçek: `EXISTING_ROOT`):**
   - Metoş raporu *"'sessizlik' sıfatı kanıtsız"* demiştir.
   - **Doğrudan kanıt:** `roots.json` içinde **`R-SHCHYM`** (`7L/1W`, *"sessiz"*) ve `lexemes.json` içinde **`L-SHCHYM`** (`COMMON`, `adj`, *"sessiz, sakin, gürültüsüz"*) mevcuttur; edat `щым` ise ayrı eşsesli işlevdir.

---

## 3. `25 CONFIRM` Kaydının Sınıflandırması

### 3.1 `roots.json`'da Zaten Mevcut (`14` `EXISTING_ROOT`)
| Amaltus Anahtarı | Root ID (`form`) | Lexeme / WF | Not |
|---|---|---|---|
| `адыгэ` | `R-ADYG` (`адыг`) | `24L / 2W` | Tam `адыгэ` lexeme'si `R-ADYG`'ye bağlı |
| `баш` | `R-BASH` (`баш`) | `15L / 1W` | Birebir eşleşme (*değnek*) |
| `гын` | `R-GYN` (`гын`) | `31L / 1W` | Birebir eşleşme (*barut*) |
| `дахэ` | `R-DAX` (`дах`) | `27L / 3W` | **Gloss uyarısı:** `primaryMeaning` *"Cynoglossum officinale"* (düzeltme adayı) |
| `джэгу` | `R-DZHE_1` (`джэгу`) | `53L / 2W` | Birebir eşleşme (*oyun, eğlence*) |
| `джэд` | `R-DZHED` (`джэд`) | `145L / 2W` | Birebir eşleşme (*tavuk*) |
| `жыжьэ` | `R-ZHYZH` (`жыжь`) | `26L / 2W` | Tam `жыжьэ` lexeme'si `R-ZHYZH`'ye bağlı (*uzakta*) |
| `жэ` | `R-ZHE` (`жэ`) | `458L / 5W` | Birebir eşleşme (*koşma*; KV1995 `run`) |
| `лажьэ` | `R-LAZHE` (`лажьэ`) | `6L / 0W` | `R-LAZH` (`26L/2W`) ile bölünmüş kök inceleme notu |
| `пщы` | `R-PSHCHY` (`пщы`) | `126L / 2W` | Amaltus *'хозяин, князь'* (`355`) ile örtüşür; Metoş'un *'akşam'* notu çelişkili |
| `уанэ` | `R-UAN` (`уан`) | `23L / 1W` | Tam `уанэ` lexeme'si `R-UAN` ve `R-ANA`'ya bağlı (*eyer*) |
| `хадэ` | `R-KHAD` (`хадэ`) | `16L / 2W` | Birebir eşleşme (*bahçe, bostan*) |
| `хэку` | `R-KHEK` (`хэку`) | `24L / 1W` | Birebir eşleşme (*vatan, ülke*) |
| `шэд` | `R-SHED` (`шэд`) | `4L / 1W` | **Bağlantı uyarısı:** `L-SHED` şu an `R-SHE2` (*süt*) köküne bağlı |

### 3.2 Gerçek Yeni Kök Adayları (`4` `NEW_ROOT_CANDIDATE`)
- **`гъасэ`**: `roots.json`'da yok; `L-VERIFIED-01749` (*biçilmiş ekin*) şu an `R-S` (`473L/7W`) havuzuna bağlı.
- **`лъы`** (*kan*): `roots.json`'da yok; tam `лъы` lexeme'si yanlışlıkla **`R-LHE`** (*ayak, bacak*, `1423L/11W`) köküne bağlı — **yüksek öncelikli ayrım adayı**.
- **`нагъ`**: `roots.json`, `lexemes.json` ve V2'de yok (Urusov md.329; basılı sayfa teyidi gerekir).
- **`пкъы`** (*gövde, iskelet*): `roots.json`'da yok; tam `пкъы` lexeme'si şu an alakasız **`R-SHE2`** (*süt*, `517L/4W`) köküne bağlı — **yüksek öncelikli düzeltme adayı**.

### 3.3 Gerçek Yeni Morfem / Sonek Adayları (`3` `NEW_MORPHEME_CANDIDATE`)
- **`-гъей`**: Amaltus *aşırılık/istenmeyen özellik* sıfat soneki (`Ӏуплъэ-гъай`); V2'deki `M-GUEY` (`гъуей` *yapılması güç*) kaydından ayrıdır.
- **`-гъым`**: Amaltus düşük üretkenlikli sonek (`пэгъым`, `656`); bağımsız sayfa doğrulaması sonrası ek adayı.
- **`-ххэ`**: Amaltus pekiştirme/artırma soneki; `M-XA` (çoğul `-хэ`) ve `M-KHE` (`хэ-`) kayıtlarından ayrıdır.

### 3.4 Eşsesli / Anlam Çelişkisi (`4` `FUNCTION_CONFLICT`)
- **`пэщ`**: `R-PESHCH` (*CANLAN, DIRMAK*) vs `L-VERIFIED-00839` (*yenilgi*) vs Urusov (*uyumlu*).
- **`тхуэ`**: Botanik *gürgen/kayın* (Amaltus `405`) vs sayı kökü `M-TKHU` / `R-TXU` (*beş*).
- **`фты`**: `R-FT` (*gitmek*) vs Urusov (*kaygan*).
- **`шын`**: 3'lü eşsesli — Amaltus (*irin*, `553`) vs `L-SHYN` (*süt sağmak*) vs KCHYA 2013 (*götürmek/korkmak*); `R-SHYN_2` legacy havuzda.

---

## 4. `9 VARIANT` Kaydının Özeti

| Anahtar | Normalize | Karar (`102`) | Eşleşen Root / V2 | Çift İşlev Ayrımı |
|---|---|---|---|---|
| `блы` | `блы` | `EXISTING_ROOT` | `R-NUM-7` (`12L/0W`, *yedi*) | Sayı kökü mevcut; önek işlevi kanıtsız |
| `гъ(ы);гъы` | `гъы` | `FUNCTION_CONFLICT` | `R-GY` (`гъын`, `19L/1W`, *ağlamak*) | Fiil kökü `гъы-` ≠ sonek `-гъ/-гъэ` (`M-GHE2`) ≠ ettirgen `M-GA`/`R-GE` |
| `дыжь` | `дыжь` | `EXISTING_ROOT` | `R-DYZHYN` (`10L/1W`, *koyun postu*) | İsim kökü mevcut; ADY edat eşsesli ayrı |
| `жэхэ` | `жэхэ` | `FUNCTION_CONFLICT` | Komşu (FARKLI ses!): `M-ZHHEKHE` (`жьэхэ-`) | **`ж ≠ жь`!** `M-ZHHEKHE` ile birleştirilemez; isim gövdesi (`жэхафэ`) vs ön-fiil ayrılmalı |
| `кIу` | `кӀу` | `VARIANT_OF_EXISTING` | `R-KWA` (`кӀуэ`, `489L/29W`) | Fiil kökü varyantı; `M-K1UE` meslek soneki ve `101` sayı bağlayıcı `кӀу` ile ayrı |
| `плIэ` | `плӀэ` | `FUNCTION_CONFLICT` | `R-PL1` (`71L/1W`, legacy) | *omuz/sırt* vs *dört kez* (`M-PL1Y`) ayrı |
| `пцIэ` | `пцӀэ` | `FUNCTION_CONFLICT` | `R-P1C1` (`146L/2W`, *yalan*) | *kelebek/koyu* vs *yalan* vs *ekşimek* ayrı |
| `шъэ` | `шъэ` | `FUNCTION_CONFLICT` | `R-SE` (*bıçak*); lexeme köksüz | *bıçak* vs *yüz/100* vs *kaş arası* vs sonek/edat ayrı |
| `щым` | `щым` | `EXISTING_ROOT` | `R-SHCHYM` (`7L/1W`, *sessiz*) | Sıfat/isim kökü mevcut; edat `щым` ayrı |

---

## 5. Özel Kontroller (Bölüm 5)

- **`гъы`:** `R-GY` (`гъын`, *ağlamak*, `19L/1W`) kökü mevcuttur. Amaltus `гъы- "плакать"` (`817`) fiil köküdür; yer/soyut soneki `-гъ`/`-гъэ` (`M-GHE2`) ve ettirgen öneki `гъэ-` (`M-GA` / `HOLD` `R-GE`) ile **kesinlikle ayrı** tutulmalıdır.
- **`жэхэ`:** Amaltus `жэхэ-` (*жэхапхъэ "веник"*, *жэхафэ "пол"*) ile V2 `M-ZHHEKHE` (`жьэхэ-`, *yakınında/yüzüne doğru*) **farklı ünsüzlere (`ж ≠ жь`)** sahiptir; otomatik birleştirme yasaktır.
- **`щты`:** Amaltus `щты- "замерзнуть, леденеть"` (`942`) ve `roots.json` **`R-SHCHT`** (`щт`, `170L/2W`, *"DONMAK"*) fiil kökünü doğrular. Gelecek zaman soneki `-щты/-щт` ise ayrı bir çekim morfemi olarak incelenmelidir.

---

## 6. Korunan `13 KEEP_REVIEW` ve `1 REJECT` Özeti

- **`13 KEEP_REVIEW`:** `Iуэн` (`R-IWO`), `Iыхьэ` (`хь≠хъ`), `афэ` (`R-AFE`), `бжы` (`R-BZHY/R-BZHE`), `ебз` (`R-EBZ`), `жы` (`5` anlam + KV1995 `RA`), `йэ` (`7` anlam), `къунтх` (`R-KUNTKH`), `пщIы` (`R-NUM-10`), `пщты`, `хъы;хьы`, **`щты`** (`FUNCTION_CONFLICT` bulgusuyla korundu), `щтэ` (`R-SHCHTE`).
- **`1 REJECT`:** **`пыжь`** — Metoş `REJECT` durumu salt-okunur korunmuş, ancak `R-PYZH` / `L-PYZH` / Amaltus `363` kanıtıyla `EXISTING_ROOT` uyuşmazlığı belgelenmiştir.

---

## 7. Güvenlik ve Bütünlük Doğrulaması

| Kontrol | Sonuç |
|---|---|
| `8/8` kanonik JSON SHA-256 (`716ddae2` tabanı) | **Değişmedi** (salt-okunur) |
| `AG_DICT_AMALTUS_ROOT_M3_102_MATRIX.csv` | `48` satır, `18` sütun, `bad=0` |
| `validate:data` | **`57/57 PASS`** |
| Gizlilik & boşluk hijyeni | `REAL_PRIVACY_LEAKS=0`, `TRAILING_WS=0` |
| Git commit / push | **0** (STRICT READ-ONLY — kullanıcı onayıyla commit/push edilebilir) |
| M3 canlı entegrasyon / GRAPH-001F | **`NO-GO`** / korundu |
