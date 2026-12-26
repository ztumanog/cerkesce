# MORPHEME-MSD-3-REVIEW-RESOLUTION-001 — Karar Raporu

**Tarih:** 2026-12-24
**Mod:** STRICT READ-ONLY / CONTROLLED CURATION
**Görev:** MORPHEME-MSD-3-CURATION-001 çıktısındaki 38 REVIEW + 1 HOLD kaydının kanıta dayalı uzman karar önerilerinin hazırlanması
**Önceki raporlar:** `MORPHEME_MSD_3_CURATION_001_2026-12-24.md` · `MORPHEME_MSD_2_DRYRUN_001_2026-12-24.md` · `MORPHEME_MSD_1_TYPES_001_2026-12-24.md`

---

## 1. HEAD ve Git Durumu

- **HEAD:** `7de8cb40be4a6de078cc1cd12fc47c318cca5e44` — görev emrindeki referans HEAD ile **eşleşiyor**.
- **Dal:** `main`
- **Çalışma ağacı:** Paralel CEFR oturumuna ait değişiklikler mevcut (`app/admin/yonetim/*`, `src/lib/linguistic/cefr*`, `package.json` vb.) — **dokunulmadı** (paralel oturum sahipliği kuralı).
- **Kanonik JSON:** `public/data/linguistic/*.json` — **hiçbir değişiklik yapılmadı**. Tüm ölçüm ve doğrulamalar bellek-içi okuma ile yapıldı (`%TEMP%\perf002\msd3_review_resolution.cjs`, `msd3_review_verify2.cjs` — repo dışı, salt-okunur).
- **Commit/push:** Yok.
- **Bu görevin teslimatları (untracked):** `MORPHEME_MSD_3_REVIEW_RESOLUTION_001.csv` + bu rapor.

---

## 2. 38 REVIEW Kaydının Değerlendirmesi

Karar matrisi 38 REVIEW kaydını neden bazında dört gruba ayırıyordu. Bu bölüm her grubu kanıt katmanıyla yeniden değerlendirir. Tam kayıt bazlı liste CSV teslimatındadır (39 satır = 38 REVIEW + 1 HOLD; 11 sütun: ID, biçim, işlev, V2 önerisi, kesinlik, veri kanıtı, kaynak durumu, kimlik/alomorf riski, karar önerisi, uzman onayı, gerekçe).

### 2.1 Grup A — lexical type + affix bağlanma çelişkisi (14 kayıt)

MSD-3 bu grupta `unclassified [BELİRSİZ]` önermişti. Kanıt incelemesi grubu ikiye ayırır:

**A1 — Türetim sonekleri (11 kayıt): `M-K1UED`, `M-1UX`, `M-BYDE`, `M-1UV`, `M-XU`, `M-SHXUE`, `M-C1YQ1U`, `M-ZHAN`, `M-K1YH`, `M-K1U`, `M-L1`**

Çelişkinin çözümü kanıtla desteklenir: bu kayıtların gloss'ları sıfat/ad anlamı taşır (`-шхуэ` "büyük, yaşlı, ulu"; `-лӀ` "adam/kişi eki"), `attachment: suffix` alan değeriyle birleşince **türetim soneki** (derivational) sınıflandırması ortaya çıkar. İç kanıt yoğunluğu kayıttan kayda değişir:

- `M-SHXUE` / `M-C1YQ1U`: en zengin kanıt seti — `productivity: high`, `semanticShift` metafor zincirleri, `antonymMorphemeId` çapraz bağları, 10 ve 5 word-family `morphemeIds` referansı. **Bu ikisi tek kararda birlikte ele alınmalıdır** (antonym çifti).
- `M-XU`, `M-K1U`, `M-L1`: 5'er doğrulanmış örnek lexeme.
- Kalanlar: gloss + attachment + notes üçlüsüyle tutarlı.

**Öneri:** `role: derivational`, `autonomy: bound`, `attachment: suffix`; wordClass gloss'dan (adjective/noun). Kesinlik: **ÖNERİ (güçlü iç kanıt)** — dış kaynak yok, bu yüzden kesin akademik iddia değil. **Toplu uzman onayına sunulur** (tek tur, 11 kayıt bir arada).

**A2 — Bağlı fiil kökü / bileşik ikinci öğesi (3 kayıt): `M-GHE`, `M-SH1ON`, `M-F1EN`**

Bu üçünde gloss fiilseldir ("tut-", "iyilik et-") ve örnekler bileşik yapım gösterir (`гугъэ` = umut, `гушӀон` = sevindirmek, `гуфӀэн` = sevinmek). Çelişki burada veriyle değil **kuramla** çözülür: bu öğeler türetim soneki mi, bileşiklerde ikinci öğe olarak kullanılan **bağlı fiil kökü** mü? Her iki çözüm de veriyle uyumludur; seçim analitik gelenek meselesidir.

- Öneri (kanıta dayalı rafinman): `role: lexical_root`, `autonomy: bound`, `attachment: suffix` — **BELİRSİZ, bireysel uzman kararı gerekir**.
- `M-SH1ON` (ADY) ↔ `M-F1EN` (KBD) `equivalent` alanıyla eşdeğer çifttir; **aynı kararda birlikte değerlendirilmelidir**.
- `M-GHE`, WF-GU'nun `morphemeIds` alanında referanslıdır — kimlik değişmediği sürece referans riski yoktur.

**Karar: REVIEW kalır** (3 kayıt).

### 2.2 Grup B — R-* kimlik geçişi (14 kayıt)

`R-DZHY`, `R-KHET`, `R-ARY`, `R-SYD`, `R-ARA`, `R-EZY`, `R-SER`, `R-ZYR`, `R-AUE`, `R-SI`, `R-UI`, `R-ZI`, `R-DI`, `R-SHU`

**Geçiş güvenliği — bu oturumda doğrulanan kanıtlar:**

1. **14 aday M-* kimliğinin tamamı boş** (`M-DZHY`…`M-SHU`; çakışma sıfır).
2. **Morfem ad uzayında dış referans sıfır:** lexemes.json'da `morphemeIds` kullanan kayıt sayısı 0'dır (373 kayıt genel tarama). MSD-2'nin "geçiş referans riski sıfır" ölçümü doğrulandı.
3. **Word-families referansları kök ad uzayına aittir:** `WF-KHET` (`rootForm: хъэтӀ`), `WF-SER` (`ser`), `WF-AUE`/`WF-ISA` (`ауэ`), `WF-SHU`/`WF-SHUM` (`шу`), `WF-GE` (`гэ`) kayıtlarındaki R-* dizgileri `rootId`/`rootIds` alanlarındadır ve `rootForm` değerleri **roots.json** kayıtlarıyla eşleşir — morphemes.json'daki R-* morfemleriyle değil. Yani morfem taraflı kimlik geçişi bu referansları **kırmez**. (R-AUE ve R-SHU'da dizgi iki ad uzayında da aynıdır; ayrım `rootId` alanın semantiğiyle ve `RootId`/`MorphemeId` tip sözleşmesiyle garantilenir.)
4. **39 kaydın 97 `exampleLexemeIds` referansı %100 geçerli** (lexemes.json'da hepsi mevcut).

**Rol önerilerinde rafinman:** MSD-3, `type` değerinden hareketle 14 kaydın tamamına `lexical_word` önermişti. Kayıtların `function` alanı daha spesifik kanıt verir:

- 10 serbest işlev sözcüğü (belirteç, zamirler, parçacıklar, bağlaç, `шу` etken adı): `lexical_word / free / free` — MSD-3 önerisiyle uyumlu, kanıt `function` alanıyla güçlendirildi.
- 4 **iyelik öneki** (`R-SI` 1sg, `R-UI` 2sg, `R-ZI` dönüşlü, `R-DI` 1pl): bağlı önek biçimi + `function: possessive` kanıtı **`inflectional`** önerisini destekler (MSD-3'ün `lexical_word` önerisinden rafinman — çelişki değil, yapılandırılmış `function` alanının devreye alınması). Dördü paralel yapıdadır, tek kararda ele alınmalıdır.

**Öneri:** 14 kayıt geçiş onayıyla **KEEP'e yükseltilebilir**; kimlik atamaları MSD-4 alias defterine işlenir, `legacyIds` R-* değerlerini korur.

### 2.3 Grup C — dialect 'common' → 'both' teyidi (8 kayıt)

`M-ZERE`, `M-ZERY`, `M-ZY`, `M-GUE`, `M-ZEBGYRY`, `M-SHCHY`, `M-ZHYEY`, `M-PKHE`

**Kanıt:** Sekiz kaydın **hepsinde** `equivalent` alanı yapılandırılmış olarak her iki lehçenin yüzey biçimini listeler (örn. `M-SHCHY`: adyghe `шъы-` / kabardian `щы-`; `M-ZHYEY`: adyghe `-жъый` / kabardian `-жьей`) ve notlar Urusov (1980) Bölüm 4'e atıf yapar (atıf **claimed** — doğrulanmadı; PDF erişimi yasak).

- `'common'` değeri zaten V1 tip sözleşmesinde tanımlı değildir; `both` eşlemesi veri kaybı değil, yapılandırılmış iç kanıtla desteklenen yorumdur.
- `M-SHCHY` ve `M-GUE`'de lehçe yüzey biçimleri belirgin farklıdır (шъы-/щы-, го-/гуэ-) — bu allomorfik bilgi `equivalent` alanında ve `legacy` blokta korunur; `dialectScope: both` morfemin iki lehçede de varlığını ifade eder.
- **Rol rafinmanı (2 kayıt):** `M-PKHE`'nin `function` alanı doğrudan `derivational`'dır; `M-ZHYEY`'ninki `diminutive`'tir (küçültme türetimdir). Bu ikisinde `inflectional` yerine **`derivational`** önerilir. Kalan altısı (preverb/reflexive önekler) `inflectional` önerisinde kalır.

**Öneri:** 8 kayıt toplu uzman onayıyla **KEEP'e yükseltilebilir** (`dialectScope: both`).

### 2.4 Grup D — Alomorf teyidi (2 kayıt): `M-ZEKHE`, `M-ZEPY`

Beş boyut eşlemesi temizdir (`inflectional / bound / prefix / kabardian`; MSD-3'ün KEEP'e yaklaştırdığı kısım). Yalnız **alomorf alt alanı** REVIEW kalır:

- `M-ZEKHE`: not-içi kanıt — "geçişli/ettirgen çekimde `зэха-` allomorfuyla da görülür" → 1 alomorf önerisi (`зэха-`, koşul: geçişli/ettirgen çekim, koşul tipi: morfofonolojik).
- `M-ZEPY`: "зэпэ- ve зэпа- varyantlarını kapsar" → 2 alomorf önerisi (`зэпэ-`, `зэпа-`).
- Kaynak `amaltus-morf` (**claimed**, sayfa doğrulaması yok) → kesinlik **inferred/BELİRSİZ**; kesin akademik iddia yapılmaz. V2 `allomorphs` modelinde `certainty: inferred` ile taşınabilir.

**Karar: boyutlar KEEP, allomorf alt alanı REVIEW kalır** (2 kayıt).

---

## 3. Kanıtla Desteklenen Öneriler

İç veriden doğrudan türeyen, uzman turunda yüksek güvenle onaylanabilecek öneriler:

| Kapsam | Kayıt sayısı | Kanıt türü |
|---|---|---|
| Türetim soneki rolü (Grup A1) | 11 | gloss + attachment + productivity/semanticShift/antonym alanları + örnekler |
| R-*→M-* geçiş güvenliği | 14 | aday kimliklerin boşluğu + morfem ad uzayında 0 dış referans |
| common→both (Grup C) | 8 | `equivalent` alanında iki lehçe girdisi (yapılandırılmış) |
| `M-PKHE`/`M-ZHYEY` derivational rolü | 2 | `function` alanı değeri |
| 4 iyelik öneki inflectional rolü | 4 | `function: possessive` + bağlı önek biçimi |

Hepsi **ÖNERİ** düzeyindedir: dış kaynak doğrulaması yapılmadığı için (PDF erişimi görev emirleriyle yasak) hiçbiri kesin akademik karara dönüştürülmedi.

## 4. Uzman Onayı Bekleyen Kayıtlar

| Kayıt | Bekleyen karar | Neden |
|---|---|---|
| `M-GHE` | lexical_root mu derivational mı | bağlı fiil kökü ↔ lexical sonek kuramsal seçimi |
| `M-SH1ON` + `M-F1EN` | aynı seçim (çift halinde) | ADY↔KBD eşdeğer çifti; birlikte kararlanmalı |
| `M-ZEKHE` | alomorf `зэха-` kesinliği | kaynak claimed; sayfa doğrulaması yok |
| `M-ZEPY` | alomorf `зэпэ-`/`зэпа-` kesinliği | aynı |
| `R-GE` (+ tüm seçenekler) | kimlik ataması | bkz. Bölüm 5 — Mimar kararı |

Toplam: **5 kayıt bireysel karar bekler** (3 kuramsal + 2 alomorf); 33 kayıt toplu turlarla onaylanabilir.

---

## 5. R-GE Özel İncelemesi

### 5.1 Üç kaydın karşılaştırması

| Özellik | `R-GE` (morphemes.json) | `M-GE` (morphemes.json) | `R-GE` (roots.json) |
|---|---|---|---|
| Biçim | **гъэ** | **гэ** | **гэ** |
| IPA | /ɣa/ | /ɡa/ | /ɡɐ/ |
| İşlev | ettirgen (causative) **öneki** | yükseklik/nitelik **sıfat soneki** | kök ("testis, hayâ") |
| Bağlanma | prefix (`type` değeri) | suffix (`attachment` alanı) | — (kök) |
| Lehçe | yok | kabardian | yok |
| Kaynak | yok | yok (Rusça notlu) | `curation-paket2a` |
| Dış referans (morfem ad uzayı) | **0** | 0 | WF-GE `rootId`, L-GE, TESTES kavramı |
| Örnek lexemeler | L-GHE (geçerli) | L-LHAGHE, L-LHE, L-PAGE (geçerli) | L-GE (geçerli) |

**Sonuç 1:** `R-GE`→`M-GE` naive geçişi yalnız ID dizgisi bakımından çakışır; iki kayıt **farklı biçim, farklı işlev, farklı IPA, farklı bağlanma** taşır — birleştirme söz konusu dahi değildir.

**Sonuç 2 (bu oturumun yeni bulgusu):** **`M-GA`** kaydı (`гъэ-`, "ettirgen (causative) öneki", `attachment: prefix`, dialect `both`, IPA /ɣa/, kaynak Matasović 2010: 46 **claimed**, örnek L-WIKT-KBD-31046) morfem taraflı `R-GE` ile **aynı biçim, aynı işlev, aynı bağlanma, aynı IPA** taşır. `R-GE`, `M-GA`'nın **kaynaksız fonksiyonel ikizidir**. Bu bulgu kimlik sorusunu değiştirir: "hangi yeni kimlik verilmeli" değil, "**R-GE ayrı bir morfem mi, M-GA'nın kaynaksız tekrarı mı**".

**Sonuç 3:** `WF-GE`'nin `rootId: R-GE` referansı kök ad uzayına aittir (`rootForm: гэ` = roots.json kaydı). Morfem taraflı geçiş bu referansı etkilemez; `RootId`/`MorphemeId` template tip ayrımı aynı dizginin iki ad uzayını derleme zamanında ayırır.

### 5.2 Seçenek karşılaştırması

| Ölçüt | **A. `M-GHE4`** (homonim numaralandırma) | **B. Anlamsal son ekli kimlik** (örn. `M-GE-CAUS`) | **C. Geçici alias** |
|---|---|---|---|
| Referans bütünlüğü | 0 kırılım (morfem ad uzayında 0 dış referans) | 0 kırılım | 0 kırılım (hiçbir şey değişmez) |
| Veri kaybı | 0 (legacy blok + `legacyIds: ['R-GE']`) | 0 | 0 |
| V2 uyumluluğu | İyi — mevcut numaralandırma geleneğiyle (M-GHE/2/3, M-SHCH/2) uyumlu; ancak M-GHE ailesi sonek kümesiyken R-GE önektir (biçim aynı, bağlanma sapması) | İyi — repo'da ön cevaz var (`M-LHE-ROOT`, `M-LHE-SFX`, `M-F1E-PREV`); kendini belgeler; ancak `M-GE-` öneki kök `гэ`'yi çağrıştırarak görsel karışma riski taşır | Tam — `legacyIds` alanı bu senaryo için tasarlandı |
| M-GA ikizliği sorunu | **Çözülmez:** V2'de aynı morfemin (гъэ- ettirgen) iki kanonik kimliği (M-GA + M-GHE4) basılır | **Çözülmez** (aynı) | **Karar ertelenir** — ikizlik uzman/kaynak turunda netleşir |
| Risk | Kalıcı ikiz kimlik; semantic-graph tarafında gürültü | Aynı + adlandırma karışıklığı | Karar erteleme disiplini gerektirir; MSD-5'te geçici kimliğin kalıcılaşma riski |

### 5.3 Öneri

**Seçenek C önceliklidir.** Gerekçe: M-GA ikizliği bulgusu, kimlik atamasını kaynak doğrulamasına (Matasović 2010: 46 — bu oturumda PDF erişimi yasak olduğundan yapılamadı) veya uzman değerlendirmesine bağımlı kılar. C ile MSD-4 alias defteri `R-GE`'yi "beklemede" işaretler; ardından:

- **(i)** R-GE ≡ M-GA kararına varılırsa → birleştirme, `R-GE` → `M-GA` alias'ı olarak uygulanır (kaynaksız morfem birleştirme yasağı Mimar istisnası + kaynak doğrulamasıyla aşılır);
- **(ii)** ayrı morfem kararına varılırsa → **Seçenek A (`M-GHE4`)** önerilir (B'ye üstün: mevcut numaralandırma geleneği, adlandırma karışıklığı yok).

**Yeni kimlik atanmadı; yalnızca önerildi.**

---

## 6. Alomorf ve Eşseslilik Değerlendirmesi

- **12 eşsesli biçim grubu / 25 kayıt aynen korunur** (doğrulandı: гъэ: M-GHE, R-GE · лъэ: M-LHE, M-LHE2, M-LHE-ROOT · пэ · гу · нэ · -гъэ: M-GHE2, M-GHE3 · -щ · -щӀэ · -жь · -кӀэ · зэ · Ӏуэ). Hiçbir eşsesli morfem birleştirilmedi; bu görevde birleştirme önerisi de üretilmedi.
- **`M-ZEKHE`** alomorf önerisi (`зэха-`, geçişli/ettirgen çekim koşullu, morfofonolojik): not-içi kanıt + `amaltus-morf` (claimed) → **BELİRSİZ/inferred**; uzman teyidi bekler. Kaynak doğrulanmadığı için kesinlik iddiası taşımaz.
- **`M-ZEPY`** alomorf önerileri (`зэпэ-`, `зэпа-`): aynı durum; 2 varyant not-içi kanıtla sınırlı.
- **KBD/ADY ayrımı korunur:** tüm önerilerde `dialectScope` ya alan kanıtıyla ya da `unspecified` (veri eksiği) ile taşınır; hiçbir kayıtta lehçe ataması zorlanmadı. `M-SHCHY`/`M-GUE` lehçe yüzey farkları allomorfik bilgi olarak (`equivalent` + legacy) yaşar.

---

## 7. Güncellenmesi Önerilen Karar Dağılımı

| Sınıf | MSD-3 | Bu görevin önerisi | Değişim |
|---|---|---|---|
| KEEP | 334 | **367** | +11 (Grup A1) +14 (Grup B) +8 (Grup C) — hepsi uzman onayı şartıyla |
| REVIEW | 38 | **5** | −33 (3 kuramsal A2 + 2 alomorf kalır) |
| HOLD | 1 | **1** | `R-GE` — Seçenek C önerisiyle |
| **Toplam** | **373** | **373** | |

Not: "KEEP'e yükselt" önerileri, önerilen V2 alan değerlerinin hâlâ **ÖNERİ** düzeyinde olduğu anlamına gelir; yükseltme, kayıpsız dönüşüm ve kurallı eşleme onayıdır. Uzman turları: (1) Grup A1 toplu tur, (2) Grup B kimlik geçiş turu (+4 iyelik rolü), (3) Grup C toplu tur, (4) A2 + alomorf bireysel kararlar.

---

## 8. MSD-4 için GO/NO-GO Önerisi

**GO (koşullu).** Koşullar:

1. **R-GE kararı:** Seçenek C (geçici alias, `legacyIds`) onaylansın veya Mimar açık kararla A/B'yi seçsin; M-GA ikizliği bulgusu karar zincirine girsin.
2. **Alias defteri kapsamı:** 14 R-* geçiş kaydı (aday kimliklerin boşluğu bu oturumda doğrulandı) + `legacyIds` eşlemeleri.
3. **Rol rafinmanları** (4 iyelik öneki inflectional; `M-PKHE`/`M-ZHYEY` derivational) uzman turunda karara bağlansın — MSD-4'yü bloklamaz, alanlar ÖNERİ düzeyinde kalabilir.
4. **A2 (3 kayıt) ve alomorf (2 kayıt) kararları** MSD-4 kapsamı dışında, ayrı uzman turunda çözülür; MSD-5 üretimini bloklamaz (alanlar BELİRSİZ değeriyle taşınır).

**Uygulama yapılmadı:** kanonik JSON'a yazılmadı, kimlik atanmadı, alias uygulanmadı, parser'a dokunulmadı, `morphemes_v2.json` üretilmedi, commit/push yapılmadı. Baş Mimar onayı bekleniyor.
