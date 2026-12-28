# AG-DICT-AMALTUS-ROOT-M3-102 — Teslimat ve Sonraki Aşama Raporu

**Tarih:** 2026-12-27
**Mod:** Aşama A (yönetişim commit/push) + Aşama B (**STRICT READ-ONLY**, sıfır kanonik veri değişikliği)
**M3 Canlı Entegrasyon:** **`NO-GO`** (değiştirilmedi)

---

## 1. Aşama A — Yönetişim Teslimatı (Tamamlandı)

Yalnızca `102` salt-okunur incelemesinin iki teslimat dosyası ayrı yönetişim commit'i ile kaydedilmiş ve `origin/main` dalına normal fast-forward push edilmiştir:

| Alan | Değer |
|---|---|
| Parent SHA | `716ddae243865735824709aa90097d8e2c261faf` |
| Commit SHA | **`c57e65e9ece166bc98b7d0bb0d8dad084c0bdecf`** |
| Push | `716ddae2..c57e65e9 main -> main` (fast-forward, force yok) |
| `HEAD == origin/main` | Doğrulandı (`c57e65e9ece166bc98b7d0bb0d8dad084c0bdecf`) |
| `v1.0.0-data-certified^{commit}` | Korundu (`26757bbe3caf11bd5774400e226c9e9852c3a6ce`) |
| Commit'lenen dosyalar | [`AG_DICT_AMALTUS_ROOT_M3_102_MATRIX.csv`](AG_DICT_AMALTUS_ROOT_M3_102_MATRIX.csv) (`48` satır, `18` sütun, `bad=0`), [`AG_DICT_AMALTUS_ROOT_M3_102_REPORT.md`](AG_DICT_AMALTUS_ROOT_M3_102_REPORT.md) |
| Kanonik SHA-256 | **`8/8` değişmedi** |
| `validate:data` | **`57/57 PASS`** |

> Paralel çalışma ağacındaki diğer dosyalara dokunulmamış ve bu commit'e dahil edilmemiştir.

---

## 2. `лъы → R-LHE` ve `пкъы → R-SHE2` Salt-Okunur Etki Analizi

Tam kayıt listesi: [`AG_DICT_AMALTUS_ROOT_M3_102_ROOT_REMAP_IMPACT.csv`](AG_DICT_AMALTUS_ROOT_M3_102_ROOT_REMAP_IMPACT.csv) (`83` satır, `13` sütun).

### 2.1 `лъы → R-LHE` (*ayak, bacak*, `1.028` birincil lexeme)
Taranan `R-LHE` bağlantılı `лъы%` / `=лъа` / `лъ`+`kan/blood/кров` kayıt toplamı: **`66` lexeme**.

| Sınıf | Adet | Hedef / İşlem | Etkilenen `wordFamilyId` |
|---|---:|---|---|
| **`HIGH_REMAP_BLOOD`** | **`21`** | Yeni **`R-LHY`** köküne taşı (`M-LY2` adı yasak: `M-LY` *et* ile çakışır) | `WF-K`, `WF-K1E`, `WF-LHE`, `WF-LY`, `WF-PSY`, `WF-SHCH1E`, `WF-ZHE` |
| `REVIEW_MIXED` | `9` | Uzman incelemesi (karma/mecazi gloss, ör. `L-LHA` *Kan, bacak, ayak*) | Çeşitli |
| `KEEP_IN_R_LHE_NON_BLOOD` | `36` | **`R-LHE`'de koru veya ayrı köke ayır** (*ayak/ayakkabı*, `лъыхъун` *aramak*, `лъытэн` *saymak*, `лъын` *bilemek*, sahte `kanat/kanca/kanaat` eşleşmeleri) | Toplu taşımadan dışlandı |

### 2.2 `пкъы → R-SHE2` (*süt*, `446` birincil lexeme)
> **KRİTİK BULGU:** `roots.json` içinde **`R-PQH`** (*vücut*, **`61` birincil / `98` toplam `rootIds`**) ve **`R-PQHO`** (*DIREK*, `5` birincil) **zaten mevcuttur!** Bu nedenle `пкъы` için yeni mükerrer kök açmak yerine hatalı `R-SHE2` (*süt*) bağlarının mevcut köklere temizlenmesi gerekmektedir.

`R-SHE2` bağlantılı ve biçiminde `пкъ` geçen kayıt toplamı: **`17` lexeme** (tamamı tek WordFamily altında: **`WF-SHA`**).

| Sınıf | Adet | Hedef / İşlem | Örnek ID'ler |
|---|---:|---|---|
| **`HIGH_REMAP_BODY_R_PQH`** | **`10`** | Mevcut **`R-PQH`** (*vücut*) köküne taşı | `L-PQY`, `L-GISHEV-304`, `L-KBD-03835`, `L-PKERYHEN`, `L-PKEYGHUE`, `L-PKEYNSHE`, `L-VERIFIED-01623` |
| **`CLEANUP_DROP_R_SHE2_ONLY`** | **`4`** | Birincil kök zaten `R-PQH`; yalnızca `rootIds` dizisinden hatalı `R-SHE2`'yi çıkar | `L-GHUNAPKEENSHE`, `L-GHUNAPKEENSHEU`, `L-KBD-03838`, `L-PKEYUE` |
| **`HIGH_REMAP_POST_R_PQHO`** | **`2`** | Mevcut **`R-PQHO`** (*DIREK*) köküne taşı | `L-PKEO` (*direk, kazık*), `L-KBD-03825` (*kuyu çıkrığı sırığı*) |
| `REVIEW_MIXED` | `1` | `R-KHUPQHE` birincil korunur; `R-SHE2` çıkarılması önerilir | `L-VERIFIED-01560` (*хъупкъэ*, `ideal`) |

*(Not: `пкъ` alt dizgesi dışındaki anlam eşleşmeleriyle görülen `L-KBD-00304` `ахъий` ve `L-KBD-00448` `быӀуэбышэ` bu `17` kayıtlık `пкъ` kapsamı dışında tutulmuştur.)*

---

## 3. 4 Yeni Kök + 3 Sonek — Kaynaklı Uygulama Aday Tablosu

Tam tablo: [`AG_DICT_AMALTUS_ROOT_M3_102_APPLICATION_CANDIDATES_7.csv`](AG_DICT_AMALTUS_ROOT_M3_102_APPLICATION_CANDIDATES_7.csv) (`7` satır, `16` sütun).
Tüm adaylarda `ipa_status = UNVERIFIED_KEEP_EMPTY` (hiçbir IPA tahmin edilmemiştir) ve tüm atıf yapılan kaynaklar (`AMALTUS_MORF`, `URUSOV_1980`, `YAKOVLEV_1948`) `morpheme_sources.json` (`14` kaynak) defterinde **`OK`** olarak kayıtlıdır.

| # | Tür | Biçim | Önerilen ID / Hedef | Etkilenen Lexeme | Ön Koşul / Uygulama Kapısı |
|---:|---|---|---|---:|---|
| 1 | `ROOT` | `гъасэ` | `R-GHASE` (`roots.json`) | `1` (`L-VERIFIED-01749`) | `11` eşleşmenin `10`'u *eğitmek* (`гъэсэн`); yalnızca *biçilmiş ekin* ayrılmalı + basılı sayfa teyidi |
| 2 | `ROOT` | `лъы` | `R-LHY` (`roots.json`) | `21` (`HIGH_REMAP_BLOOD`) | **Yüksek öncelik:** `M-LY2` adı yasak; `R-LHE` içinden yalnızca `21` *kan* kaydı ayrılmalı |
| 3 | `ROOT` | `нагъ` | `R-NAGH` (`roots.json`) | `1` (`L-NAGHYXU` `нагъыху`) | Bağlı kök; `URUSOV_1980` md.329 basılı sayfa teyidi |
| 4 | `ROOT` | `пкъы` | **`R-PQH` (MEVCUT!)** | `17` (`WF-SHA`) | **Yeni kök açma:** `R-SHE2 → R-PQH` / `R-PQHO` temizliği yeterli |
| 5 | `SUFFIX` | `-гъей` | `M-GHEY` (`morphemes_v2.json`) | `2` (`L-KBD-03445`, `L-KBD-00638`) | MSD-1.1 `PROPOSED` (`id: null`, `dialectScope: "kabardian"`, `sources[]`, `legacy.type`) + `URUSOV_1980` sayfa teyidi; `M-GUEY` (*гъуей*) ve `L-GHEY` (*kıtlık*) ayrı |
| 6 | `SUFFIX` | `-гъым` | `M-GHYM` (`morphemes_v2.json`) | `1` (`L-VERIFIED-01658` `пэгъым`) | MSD-1.1 `PROPOSED` + düşük üretkenlik / `GKLJA_1957` ortaç ayrımı + sayfa teyidi |
| 7 | `SUFFIX` | `-ххэ` | `M-XXE` (`morphemes_v2.json`) | `13` (`зэзэмызэххэ`, `зырызыххэу`...) | MSD-1.1 `PROPOSED` + `YAKOVLEV_1948` basılı sayfa teyidi; `M-XA`/`M-KHE` ayrı |

---

## 4. `пыжь` ve `щты` — Önceki Kararlarla Çelişen Yeni Kanıtlar

### 4.1 `пыжь` (Önceki karar: `Metoş REJECT` ↔ Çelişen kanıt: `EXISTING_ROOT` + fiil karışımı)
- **Önceki gerekçe:** Yakovlev (1948, s. 271) OCR bozulmasına dayanarak *"`лӀыжь` OCR bozulması; 'karaçalı' kanıtsız"* (`REJECT`).
- **Çelişen doğrudan kanıtlar:**
  1. `amaltus_morf.json` (`363`): **`пыжь "терн"`** (*çakal eriği*, `Корневые морфемы существительных, непродуктивные`).
  2. `roots.json`: **`R-PYZH`** (`primaryMeaning: "çakal eriği"`, `8` lexeme).
  3. `lexemes.json` içinde **5 doğrudan botanik/dikenli kirpi kaydı:** `L-PYZH` (*çakal eriği*), `L-HAKUNOV-PLANT-192` (*пыжьджыг*), `L-VERIFIED-00306` (*пыжьей*), `L-KBD-04029` (*пыжьбанэ*, kirpi), `L-PYZHKEETS` (*пыжькъэц*, oklu kirpi).
  4. **Ek ayrım bulgusu:** Aynı `R-PYZH` havuzuna **3 farklı fiil eşseslisi** karışmıştır (`L-WIKT-KBD-37389` `пыжьэн` *kaynak yapmak*, `L-WIKT-KBD-37390` `пыжьыкӀын` *ucunu kızartmak*, `L-WIKT-KBD-37391` `пыжьыхьын` *üzerinde kızartmak*). Bunlar ileride botanik `R-PYZH` kökünden ayrılmalıdır.
- **Sonuç:** `REJECT` kararı `пыжь` (*çakal eriği*) isim kökü için geçersizdir; ancak kanonik veriye henüz dokunulmamıştır.

### 4.2 `щты` (Önceki karar: `Metoş KEEP_REVIEW` ↔ Çelişen kanıt: `R-SHCHT` *donmak* kökü mevcut, `-щт/-щты` gelecek eki V2'de yok)
- **Önceki gerekçe:** *"'donmak' kanıtsız; `-щты` gelecek soneki var"* (`KEEP_REVIEW`).
- **Çelişen doğrudan kanıtlar:**
  1. `amaltus_morf.json` (`942`): **`щты- "замерзнуть, леденеть"`** (*donmak, buz kesmek*, `ср. тещтыкIын`).
  2. `roots.json`: **`R-SHCHT`** (`primaryMeaning: "DONMAK"`, **`104` birincil / `170` toplam `rootIds`** lexeme; başlıca WF'ler: `WF-SHCHT: 89`, `WF-QA: 45`, `WF-GU: 5`, `WF-KYHY: 4`).
  3. **5 doğrudan `щты-` tanıklığı:** `L-SHCHTYN` (`щтын`, *donmak, buz tutmak, üşümek*), `L-SHCHTYGHE` (`щтыгъэ`, *don, ayaz*), `L-SHCHTYGHUEY` (`щтыгъуей`, *don*), `L-SHCHTYRYGHU` (`щтырыгъу`, *buzlanmak*), `L-SHCHTYRYGUU` (`щтырыгъуу`, *donmuş*).
  4. **M3 V2 durumu:** `morphemes_v2.json` (`435`) içinde `-щт` / `-щты` gelecek zaman soneki için **`0` kayıt** bulunmaktadır (gelecek zaman eki ayrı bir çekim morfemidir).
- **Sonuç:** `щты-` fiil kökü (*donmak*) güçlü biçimde kanıtlanmıştır; gelecek zaman soneki `-щты/-щт` ile kesin olarak ayrılmalıdır.

---

## 5. Bütünlük ve Değişmezlik Doğrulaması

- **Kanonik JSON değişikliği:** **`0`** (`8/8` SHA-256 `c57e65e9` / `716ddae2` tabanıyla birebir aynı)
- **M3 canlı entegrasyon:** **`NO-GO`**
- **`validate:data`:** **`57/57 PASS`**
- **Yeni salt-okunur teslimatlar (bu aşamada commit edilmedi):**
  - `AG_DICT_AMALTUS_ROOT_M3_102_ROOT_REMAP_IMPACT.csv` (`83` satır)
  - `AG_DICT_AMALTUS_ROOT_M3_102_APPLICATION_CANDIDATES_7.csv` (`7` satır)
  - `AG_DICT_AMALTUS_ROOT_M3_102_NEXT_STAGE_REPORT.md`
