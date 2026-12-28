# AG-DICT-AMALTUS-ROOT-M3-102 — `V2_ONERI_34.json` Kontrolü ve Kuru Simülasyon Raporu

**Mod:** STRICT READ-ONLY / DRY-RUN SIMULATION ONLY
**İncelenen dosya:** `output/amaltus_48_inceleme/V2_ONERI_34.json` (`34` kayıt = `25 CONFIRM + 9 VARIANT`)
**Referans kanonik envanter:** `public/data/linguistic/morphemes_v2.json` (`435` kayıt: `433 CONFIRMED`, `1 PROPOSED` [`R-SHU`], `1 HOLD` [`R-GE`]), `public/data/linguistic/roots.json` (`4.671` kök), `public/data/linguistic/morpheme_sources.json` (`14` kaynak)
**M3 canlı entegrasyon:** **NO-GO** (değiştirilmedi)
**Kanonik veri / Git değişikliği:** **YOK** (sıfır yazım, sıfır commit/push)
**Detaylı karar matrisi:** [AG_DICT_AMALTUS_ROOT_M3_102_V2_ONERI_34.csv](./AG_DICT_AMALTUS_ROOT_M3_102_V2_ONERI_34.csv) (`34` satır)

---

## 1. 5 Sınıflı Karar Özeti (`34` Kayıt)

| Karar (`decision_34`) | Adet | Katman / Not |
|---|---:|---|
| `NEW` | **6** | **3 M3 V2 ek adayı** (`M-GHEY`, `M-GHYM`, `M-XXE`) + **3 sözcüksel kök adayı** (`M-GHASE`, `M-NAGH`, `M-PKY` → `roots.json` katmanı) |
| `ALREADY_EXISTS` | **13** | `roots.json`'da zaten mevcut sözcüksel kökler (`M-ADYGE`, `M-BLY`, `M-GYN`, `M-DAXE`, `M-DZHEGU`, `M-DZHED`, `M-ZHYZHYE`, `M-ZHE2`, `M-LAZHYE`, `M-UANE`, `M-XADE`, `M-XEKU`, `M-SHED`) |
| `VARIANT` | **1** | `M-K1U2` (`кӀу` → `R-KWA` `кӀуэ` kök varyantı; `M-K1UE` / `M-K1UA` ile ilişkili) |
| `FUNCTION_CONFLICT` | **12** | `M-GHY`, `M-DYZHY`, `M-ZHEXE`, `M-PL1E`, `M-PTS1E`, `M-PSHHY`, `M-PESHH`, `M-TXUE`, `M-FTY`, `M-SHE`, `M-SHYN`, `M-SHHYM` |
| `UNRESOLVED` | **2** | `M-BASH` (`баш`, anlam belirsiz) ve `M-LY2` (`лъы`, `M-LY` çakışması + kök katmanı) |
| **Toplam** | **34** | `6 + 13 + 1 + 12 + 2 = 34` |

**Özet yanıt:**
- **Gerçekten yeni M3 V2 eki:** **3** (`M-GHEY`, `M-GHYM`, `M-XXE`) — şu an ham hâliyle **0** tanesi eklenebilir; şema ve basılı sayfa kanıtı sonrası uygundur.
- **Gerçekten yeni sözcüksel kök (M3 değil, `roots.json` katmanı):** **4** (`гъасэ`, `нагъ`, `пкъы` [`NEW`] + `лъы` [`UNRESOLVED`, önerilen kimlik `R-LHY`]).
- **`roots.json`'da zaten mevcut / varyant / çelişkili / belirsiz:** **27** (`13 ALREADY_EXISTS + 1 VARIANT + 12 FUNCTION_CONFLICT + 1 UNRESOLVED [M-BASH]`).

---

## 2. Kritik Kimlik Çakışmaları (`M-ZHE2`, `M-K1U2`, `M-LY2`)

`V2_ONERI_34.json` içinde birebir `id` / `proposedId` / `legacyId` dize çakışması **`0/34`**'tür; ancak `3` kayıtta ciddi **taban kimlik / fonemik Latinizasyon çakışması** tespit edilmiştir:

| Önerilen ID | Biçim / Öneri | Çakıştığı V2 Kaydı | Kök Karşılığı | Sorun & Karar |
|---|---|---|---|---|
| `M-ZHE2` | `жэ` (*koşmak, akmak*) | `M-ZHE` (`-жь`, büyütme/eski eki, `suffix`, `both`); `M-ZHEY` (`жей`) | `R-ZHE` (`жэ`, `458L/5W`, *koşma, koşu*) | `ж ≠ жь`: farklı ünsüz ve rol taşımasına rağmen `2` soneki yanıltıcı eşseslilik ima ediyor. Ayrıca `roots.json`'da zaten mevcut → **`ALREADY_EXISTS`**. |
| `M-K1U2` | `кӀу` (*gitmek*) | `M-K1U` (`-къу`, oğul/küçültme eki, `suffix`, `both`); `M-K1UE` (`-кӀуэ`); `M-K1UA` (`кӀуа`) | `R-KWA` (`кӀуэ`, `489L/29W`, *gitmek*) | `къ ≠ кӀ`: `M-K1U2` adı `-къу` ekiyle hatalı bağ kuruyor. İşlevsel olarak `R-KWA` varyantıdır ve 101 `HELD_REVIEW` ADY sayı bağlayıcısı `кӀу` ile eşyazımlıdır → **`VARIANT`**. |
| `M-LY2` | `лъы` (*kan*) | `M-LY` (`лы`, *et*); `M-LIY` (`лӀы`, *erkek*) | `YOK` (lexeme yanlışlıkla `R-LHE` *ayak* köküne bağlı) | `л ≠ лъ`: `лъ` için `LHY` kullanılmalı, `LY2` değil. Ek değil isim köküdür → **`UNRESOLVED`** (`roots.json` katmanında `R-LHY` olarak çözülmeli). |

---

## 3. Özel Kurallar ve İçerik Hataları

1. **`баш` (`M-BASH`) — anlam belirsiz bırakıldı (`UNRESOLVED`):** `V2_ONERI_34.json` içinde `gloss: "baş (Amaltus)"` yazarken `roots.json` `R-BASH` (`15L/1W`) kaydında `primaryMeaning: "değnek"` yer almaktadır. Bağımsız kaynak doğrulaması yapılana kadar belirsiz (`UNRESOLVED`) korunmuştur.
2. **Boş `ipa` alanları (`34/34`):** Önerilen tüm kayıtların `ipa` alanı boştur (`""`). Hiçbiri tahmin edilerek doldurulmamıştır.
3. **`M-PSHHY` (`пщы`) — hatalı gloss:** Öneride `"akşam kökü"` yazılmıştır; oysa Amaltus (355) *хозяин, князь* ve `roots.json` `R-PSHCHY` (`126L/2W`) *prens, bey, soylu* anlamını taşır (`FUNCTION_CONFLICT`).
4. **`M-SHHYM` (`щым`) — hatalı "kanıtsız" notu:** `roots.json` `R-SHCHYM` (`7L/1W`, *sessiz*) mevcuttur; edat `щым` ile sözcüksel kök ayrılmalıdır (`FUNCTION_CONFLICT`).
5. **`M-DAXE` (`R-DAX`) ve `M-SHED` (`R-SHED`) ek kök notları:** `R-DAX` *Cynoglossum officinale* gloss kayması ve `L-SHED` → `R-SHE2` (*süt*) kök bağı hatası `ALREADY_EXISTS` notu olarak korunmuştur.

---

## 4. MSD-1.1 / `MorphemeV2.ts` Şema Blokajları (`34/34`)

`V2_ONERI_34.json` ham hâliyle `morphemes_v2.json` içine eklenirse MSD-1.1 sözleşmesini bozar:

| İhlal | Etkilenen Kayıt | Açıklama |
|---|---:|---|
| `PROPOSED_WITH_NON_NULL_ID` | **34/34** | `idStatus: "PROPOSED"` kayıtlarında `id` alanı `null` olmak zorundadır (`MorphemeV2.ts`). |
| `MISSING_PROPOSED_ID` | **34/34** | Aday kimlik `id` yerine `proposedId` alanında taşınmalıdır. |
| `MISSING_LEGACY_ID` / `MISSING_LEGACY_IDS` | **34/34** | Geçici anahtar `PROVISIONAL:<legacyId>` için zorunlu alanlar eksiktir. |
| `MISSING_EXPERT_APPROVAL_PENDING` | **34/34** | `expertApproval: "PENDING"` alanı eksiktir. |
| `MISSING_LEGACY_TYPE` | **34/34** | `legacy.type: string` alanı zorunludur; öneride yalnızca `amaltus_types` vardır. |
| `MISSING_SOURCES_ARRAY` | **34/34** | Yapılandırılmış `sources: MorphemeSourceRef[]` dizisi hiç yoktur (`URUSOV_1980`, `KCHYA_2VOL`, `YAKOVLEV_1948` vb. `morpheme_sources.json`'da kayıtlıdır; ancak yalnızca `notes` içinde düz metin atfı verilmiştir). |
| `DIALECT_SCOPE_UNSPECIFIED` | **34/34** | Tüm kayıtlarda `dialectScope: "unspecified"` bırakılmıştır. |
| `COMPOUND_PREFIX_MISSING_COMPONENTS` | **1/34** | `M-ZHEXE` (`role: "compound_prefix"`) zorunlu `components` dizisini taşımıyor. |
| `exampleLexemeIds: []` (eksik örnek) | **34/34** | Hiçbir kayıtta örnek lexeme bağlantısı yoktur. |

---

## 5. Kuru Simülasyon Sonuçları (Yalnızca Geçici Scratch Kopyaları)

Gerçek `public/data/linguistic/morphemes_v2.json` dosyasına **hiç yazılmamıştır**. Simülasyonlar artifact `scratch/` dizinindeki geçici kopyalar üzerinde doğrulanmıştır:

| Senaryo | Toplam | Durum Dağılımı | Tekrarlı ID/Key | Katı MSD-1.1 Sorunlu Kayıt | Sonuç |
|---|---:|---|---:|---:|---|
| Mevcut taban (`morphemes_v2.json`) | **435** | `433 CONFIRMED / 1 PROPOSED / 1 HOLD` | `0` | `387` (yalnız eski `sources`/`dialectScope`/`components` boşlukları; **`0` ID-yaşam döngüsü hatası**) | Baz çizgi |
| Sim A — Ham `34` birleştirme (`435 + 34`) | **469** | `433 CONFIRMED / 35 PROPOSED / 1 HOLD` | `0` | **`421`** (**`+34` yeni ölümcül `PROPOSED` ID-yaşam döngüsü ve `legacy.type` hatası**) | **FAIL** |
| Sim B — Yalnızca `3` yeni ek, MSD-1.1 uyarlamalı (`435 + 3`) | **438** | `433 CONFIRMED / 4 PROPOSED / 1 HOLD` | `0` | **`387`** (yeni `3` kayıtta **`0` şema hatası**, `ipa: ""` korundu) | **ŞEMA PASS** (basılı sayfa onayı şart) |
| Sim C — Referans `6 NEW` (`3` ek + `3` kök, `435 + 6`) | **441** | `433 CONFIRMED / 7 PROPOSED / 1 HOLD` | `0` | `390` (`+3` `dialectScope: "unspecified"`) | M3 V2 için **önerilmez** (`R-*`/`M-*` sınırı) |

---

## 6. Güvenli İlerleme Önerisi

1. **Otomatik ekleme:** **`0` kayıt.**
2. **Şema + basılı sayfa teyidi sonrası M3 V2'ye aday `3` ek (`435 → 438`):**
   - `M-GHEY` (`-гъей`, sıfat soneki, en güçlü aday; `M-GUEY` *гъуей*'den ayrı; `URUSOV_1980` sayfa teyidi gerekir).
   - `M-GHYM` (`-гъым`, düşük üretkenlikli bağlı sonek; `URUSOV_1980` dizin s.242 + `GKLJA_1957` ayrımı gerekir).
   - `M-XXE` (`-ххэ`, pekiştirme/artırma soneki; `M-XA`/`M-KHE`'den ayrı; `YAKOVLEV_1948` basılı sayfa teyidi gerekir).
   - *Üçü için de:* `dialectScope: "kabardian"`, `sources: [{ sourceId, locator, evidenceType, verification }]`, `legacy.type` doldurulmalı; **`ipa` kanıtlanana kadar boş bırakılmalıdır**.
3. **Kök katmanında (`roots.json`) ayrı incelemeye yönlendirilecek `4` yeni kök:** `гъасэ`, `лъы` (önerilen kimlik `R-LHY`, `R-LHE` yanlış bağından ayrılmalı), `нагъ`, `пкъы`.

---

## 7. Değişmezlik ve Doğrulama Kanıtı

- `public/data/linguistic/morphemes_v2.json` (`435` kayıt) SHA-256: `AE8B8C3C2E35620E22BBF86806C4A0F0126537E109D1D516AFAC93BACB9C218B` (değişmedi)
- `public/data/linguistic/morpheme_sources.json` (`14` kaynak) SHA-256: `70B8CBC5EBF3CEAFE8853C51B6679082CC74D4C616AE71AA3D14875A7F2DC322` (değişmedi)
- `public/data/linguistic/roots.json` (`4.671` kök) SHA-256: `4A19F755A617994B7AC7F6260C5F7A60AD93F2795B8E3329FF3474ECD1B41023` (değişmedi)
- Diğer `5` kanonik JSON (`morphemes.json`, `lexemes.json`, `word_families.json`, `families.json`, `concepts.json`) ve `output/amaltus_48_inceleme/V2_ONERI_34.json` değiştirilmemiştir.
- `npm run validate:data` doğrulaması gerçek kanonik veriye yazılmadan çalıştırılarak raporlanmıştır.
