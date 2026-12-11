# TASK-ZL-04 Wave 2 — Derin Semantik Duplicate Label Denetimi & `RELINK 121` Etki Analizi

**Tarih:** 2026-12-11  
**Öncelik:** **P0** (Baş Mimar Onaylı Sıra: Wave 2 → P1 Gishev → P2 RELINK 121 Re-validation → P3 Merge → P4 ABADZEKHI)  
**Durum:** **P0 Wave 2 Semantik Analiz Tamamlandı** (Veri dosyalarına dokunulmadı; relink dondurma kuralı korunmaktadır)  
**Makine-Okunur Çıktı:** [_inceleme/zl04_wave2_active_broken_candidates.json](file:///d:/projeler/Cerkesce/_inceleme/zl04_wave2_active_broken_candidates.json)

---

## 1. `TASK-ZL-05` Sonrası Duplicate Label Durumu

- **Önceki durum (`TASK-ZL-04`):** `927` duplicate TR grubu
- **`TASK-ZL-05` sonrası (`81` mekanik çöp budaması sonrası):** **`871`** duplicate TR grubu (**`-56` grup** temizlendi)
- **`≥2` aktif kavram içeren gruplar:** **`640`** grup (`231` grup yalnızca 0-lexeme/tek aktif üyeli)

---

## 2. Derin Semantik Tarama (İngilizce `conceptId` ↔ Lexeme `en` Gloss Çaprazı)

`640` aktif duplicate grubu içinde, kendi lexeme'lerinin İngilizce (`en`) anlamlarıyla **0 kelime/kök örtüşmesi** veren **`136` yüksek sinyalli aktif kavram** tespit edilip 3 sınıfa ayrılmıştır:

### A. Kesin `LABEL_BROKEN` — "Bomba" Sınıfı (`23` Kavram → `TASK-ZL-05B` P0 Düzeltme Adayı)

Aşağıdaki kavramların `concept-tr.json` / `concepts.json` TR etiketleri kavram ID'siyle açıkça çelişmektedir (bir kısmında yanlış lexeme ataması da vardır):

| Concept ID | Mevcut Bozuk TR | Gerçek Durum / Önerilen İşlem (`TASK-ZL-05B`) |
|---|---|---|
| **`CITY`** | `kalem` | Etiket bozuk → `şehir, kent` |
| **`HUMBLE`** | `ısıtmak` | Etiket bozuk → `alçakgönüllü, mütevazı` |
| **`STOOPED`** | `örgüt` | Etiket bozuk → `kambur, eğik` |
| **`DISACCUSTOM_VERB`** | `tuzlamak` | `щыун` (*alışkanlıktan vazgeçmek*) → `alışkanlıktan vazgeçmek` |
| **`UNLEARN_HABIT_VERB`** | `tuzlamak` | Etiket bozuk → `alışkanlığı bırakmak` |
| **`BEEHIVE`** | `bal` | Etiket `arı kovanı` olmalı + içindeki `фочауэ` (*nişancı, silahşor*) yanlış atanmış → `RIFLEMAN`/`SHOOTER` |
| **`BOLUM`** | `aktris` | İçindeki `актрисэ` (*aktris*) → `ACTRESS` |
| **`CENNET`** | `Baştankara` | Etiket bozuk → `cennet` (kuş üyeleri `TITMOUSE`'a ayrılmalı) |
| **`SPEECH_STYLE`** | `bahis` | `псэлъафэ` (*ağız alışkanlığı, deyim*) → `konuşma üslubu, deyim` |
| **`DASH_FORWARD`** | `doğru` | `пэпхъэрын` (*hızla ileri atılmak*) → `ileri atılmak, fırlamak` |
| **`BE_EXTREMELY_BUSY`** | `düz` | Etiket bozuk → `aşırı meşgul olmak` |
| **`EXCEPTION`** | `düz` | Etiket bozuk → `istisna, kural dışı` |
| **`LACK`** | `adalet` | Etiket bozuk → `eksiklik, yokluk` |
| **`SMOOTHNESS`** | `adalet` | Etiket bozuk → `pürüzsüzlük, düzgünlük` |
| **`LIVELY`** | `çalıkuşu` | `емынэунэ` (`en: about a person`) → `canlı, hareketli` |
| **`ENTER_MOUTH`** | `önüne katıp sürmek` | `ӏурыхуэн` (`en: be eaten or consumed`) → `ağıza girmek, yenmek` |
| **`POOR_LIVING`** | `yaşamak` | `псэукӏэмыщӏэ` (*hayat tecrübesi zayıf*) → `hayata uyumsuz, beceriksiz` |
| **`TAKE_AFTER_SEARCH`** | `Ayakkabılar` | `лъегъэхын` (*ayakkabı/çorap çıkarttırmak*) → `ayakkabı çıkarttırmak` |
| **`EXHALE_SMELL`** | `bayılmak` | `ӏурымэхыкӏын` (*bayılmak*) → `FAINT` altına taşınmalı |
| **`CAL`** | `dışkı` | `шаукӏ` (*dışkı, pislik*) → `DUNG`/`EXCREMENT` |
| **`NALOBNIK`** | `alın` | `натӏэпс` (*at başlığında alınlık kayışı*) → `alınlık kayışı (koşum)` |
| **`BESLEY_DIAL_CM`** | `Lahana` | Mekanik ID (`къэбаскъ`, Besleney ağzı) → `CABBAGE` adayı |
| **`CUBANOZELENCHUKSKIE_SPIRITS`** | `kolonya` | Mekanik ID (`епэрыпс`) → `EAUDECOLOGNE` adayı |

### B. Türkçe-Echo Duplikatlar (`~35+` Çift → P3/P4 Birleşme Havuzu, Relink Açıldığında)
`AGLAMAK~CRY`, `ALISMAK~HABIT`, `BAKLA~BEAN`, `BEZELYE~PEA`, `BESINCI~FIFTH`, `BRONSIT~BRONCHITIS`, `CAM~WINDOWPANE`, `CAY~TEA`, `CEHENNEM~HELL`, `CINSEL~SEXUAL`, `CIZME~FOOTWEAR`, `DESTAN~EPIC`, `DUSMAN~ENEMY`, `ELMAS~DIAMOND`, `EVCIL~DOMESTICATED`, `EYLEM~ACTION`, `GAZETE~NEWSPAPER`, `HINDI~TURKEY`, `IRKCI~RACIST`, `KALEM~PEN`, `KAZMA~PICKAXE`, `KESER~ADZE`, `KILIC~SWORD`, `MART~MARCH`, `NABIZ~PULSE`, `OGRENCI~STUDENT`, `ULUSLARARASI~INTERNATIONAL`, `URETIM~PRODUCTION`, `VAZO~VASE`, `YUMURTA~EGG`.

### C. Meşru Eşanlamlı / Granülarite Farkları (`~75` Grup → İşlem Gerekmez, P3)
`NARRATE~EXPLAIN`, `TEMPT~TRICK_OR_DECEIVE`, `HARVESTER~COMBINE_HARVESTER`, `SOULMATE~LIFE_PARTNER`, `INAUSPICIOUS~UNSUCCESSFUL`, `STEP_AWAY~BE_DISTANT` vb.

---

## 3. `RELINK_CANDIDATE 120` Çapraz Etki Doğrulaması

| Ölçüt | Değer | Yorum |
|---|---:|---|
| Eski `RELINK_CANDIDATE` (`before-zl02` − `post-zl02`) | `120` | — |
| `TASK-ZL-05`'te zaten budanan mekanik 0-lexeme | `8` | Kalan aday: **`112`** |
| Wave 2 `136` yüksek sinyalli aday ile **CID kesişimi** | **`0`** | Doğrudan çakışma yok |
| Wave 2 `136` yüksek sinyalli aday ile **TR-etiket kesişimi** | **`0`** | Etiket çakışması yok |

**Mimari Çıkarım:** `TASK-ZL-04 Wave 2` derin denetimi, `CITY='kalem'`, `HUMBLE='ısıtmak'`, `STOOPED='örgüt'`, `DISACCUSTOM_VERB='tuzlamak'`, `BEEHIVE='bal'` gibi **`23` yüksek etkili bozuk etiketi** daha yakalamış; buna karşın kalan `112` `RELINK_CANDIDATE` kaydının bu `136` şüpheli kümeyle **`0` kesişim** taşıdığını kanıtlamıştır.

---

## 4. Önerilen Sonraki Adım

1. **`TASK-ZL-05B` (Onay Bekliyor):** Yukarıdaki **`23` kesin `LABEL_BROKEN`** etiketini düzelt (relink açmadan, `TASK-ZL-05` protokolüyle).
2. **`P1` (143 Gişev Mismatch):** Kalan `99 FLAGGED_CELISKI` çiftin kapanışı.
3. **`P2` (`RELINK_CANDIDATE 112`):** Yeniden validasyon raporu.
4. **`P3` & `P4`:** `AGIT→FUNERAL`, `BROOM→BROOM_SORGHUM` ve `ABADZEKHI→ABADZEKH`.
