# MORPHEME-MSD-7-EXPERT-DECISION-001 — Uzman Karar Matrisi

**Tarih:** 2026-12-24
**Mod:** STRICT READ-ONLY — kanonik JSON değiştirilmedi, kimlik ataması/yeniden adlandırma yapılmadı, parser'a dokunulmadı, MSD-0–6 işleri yeniden açılmadı, commit/push yapılmadı.
**Amaç:** M3 canlı entegrasyonunu engelleyen morfem kimliği ve lehçe belirsizliklerini uzman kararına hazır hale getirmek.

**Kaynaklar:** `MORPHEME_MSD_3_REVIEW_RESOLUTION_001.csv` (39 satır) · `MORPHEME_MSD_4_ALIAS_REGISTRY_001.csv` (15 satır) · `MORPHEME_MSD_5_V2_GENERATION` çıktısı `public/data/linguistic/morphemes_v2.json` (373 kayıt, commit `f5f9da55` — bu görevde yalnızca OKUNDU, salt-okunur betik `%TEMP%\perf002\msd7_v2_snapshot.cjs`).

**V2 boyut gösterimi:** `role/autonomy/attachment/wordClass/dialectScope`.

---

## 1. Karar Matrisi (39 kayıt — tek tablo)

| # | Kayıt | Biçim | Onay turu | Mevcut V2 değeri | Önerilen karar | Kanıt | Kanıt durumu | Risk |
|---|---|---|---|---|---|---|---|---|
| 1 | M-K1UED | -кӀуэд | Grup A — toplu | unclassified/unknown/suffix/—/both | derivational/bound/suffix/wc belirsiz/both | gloss + attachment + notes + örnek L-KBD-03902 | İÇ KANIT tutarlı; kaynak kayıtsız → bibliografik **UNVERIFIED** | yok |
| 2 | M-1UX | -Ӏух | Grup A — toplu | unclassified/unknown/suffix/—/both | derivational/bound/suffix/wc belirsiz/both | gloss + attachment + notes + örnek L-KBD-03900 | İÇ KANIT tutarlı; kayıtsız → **UNVERIFIED** | yok |
| 3 | M-BYDE | -быдэ | Grup A — toplu | unclassified/unknown/suffix/—/both | derivational/bound/suffix/adjective/both | gloss + attachment + notes + örnek L-PSEBYDE | İÇ KANIT tutarlı; kayıtsız → **UNVERIFIED** | yok |
| 4 | M-1UV | -Ӏув | Grup A — toplu | unclassified/unknown/suffix/—/both | derivational/bound/suffix/adjective/both | gloss + attachment + notes + örnek L-PSE-UV | İÇ KANIT tutarlı; kayıtsız → **UNVERIFIED** | yok |
| 5 | M-XU | -ху | Grup A — toplu | unclassified/unknown/suffix/—/both | derivational/bound/suffix/adjective/both | gloss + attachment + 5 örnek lexeme | İÇ KANIT tutarlı; kayıtsız → **UNVERIFIED** | yok |
| 6 | M-SHXUE | -шхуэ | Grup A — toplu | unclassified/unknown/suffix/—/both | derivational/bound/suffix/adjective/both | productivity:high + semanticShift 5 halka + antonym M-C1YQ1U + 5 örnek + 10 WF referansı | İÇ KANIT (en zengin); kayıtsız → **UNVERIFIED** | antonym bağı #7 ile çift kararlanmalı |
| 7 | M-C1YQ1U | -цӀыкӀу | Grup A — toplu | unclassified/unknown/suffix/—/both | derivational/bound/suffix/adjective/both | productivity:high + semanticShift 4 halka + antonym M-SHXUE + 5 WF referansı | İÇ KANIT; kayıtsız → **UNVERIFIED** | #6 ile birlikte onaylanmalı |
| 8 | M-ZHAN | -жан | Grup A — toplu | unclassified/unknown/suffix/—/both | derivational/bound/suffix/adjective/both | gloss + attachment + notes + örnek L-NE | İÇ KANIT; kayıtsız → **UNVERIFIED** | yok |
| 9 | M-K1YH | -кӀыхь | Grup A — toplu | unclassified/unknown/suffix/—/both | derivational/bound/suffix/adjective/both | gloss + attachment + notes + örnek L-TKHEK1UMECH1YH | İÇ KANIT; kayıtsız → **UNVERIFIED** | yok |
| 10 | M-K1U | -къу | Grup A — toplu | unclassified/unknown/suffix/—/both | derivational/bound/suffix/noun/both | gloss + attachment + 5 örnek lexeme | İÇ KANIT; kayıtsız → **UNVERIFIED** | oğul/küçültme çift işlevi not edilmeli |
| 11 | M-L1 | -лӀ | Grup A — toplu | unclassified/unknown/suffix/—/both | derivational/bound/suffix/noun/both | gloss + attachment + 5 örnek lexeme | İÇ KANIT; kayıtsız → **UNVERIFIED** | yok |
| 12 | M-ZERE | зэрэ- | Grup B — toplu | unclassified/unknown/prefix/—/unspecified | inflectional/bound/prefix/—/both | equivalent: adyghe зэрэ- + kabardian зэрэ- + notes Urusov 1980 B.4 | İÇ KANIT (equivalent iki lehçe girdisi); Urusov claimed → **UNVERIFIED** | yok |
| 13 | M-ZERY | зэры- | Grup B — toplu | unclassified/unknown/prefix/—/unspecified | inflectional/bound/prefix/—/both | equivalent: зэры-/зэры- + Urusov 1980 | İÇ KANIT; **UNVERIFIED** | bileşik önek notu korunur |
| 14 | M-ZY | зы- | Grup B — toplu | unclassified/unknown/prefix/—/unspecified | inflectional/bound/prefix/—/both | equivalent: зы-/зы- + Urusov 1980 | İÇ KANIT; **UNVERIFIED** | R-ZI (dönüşlü iyelik, #22) ile işlev yakınlığı — ayrı kayıtlar |
| 15 | M-GUE | гуэ- | Grup B — toplu | unclassified/unknown/prefix/—/unspecified | inflectional/bound/prefix/—/both | equivalent: adyghe го- + kabardian гуэ- + Urusov 1980 | İÇ KANIT; **UNVERIFIED** | lehçe yüzey biçimleri farklı (го-/гуэ-) — allomorf bilgisi equivalent'te korunur |
| 16 | M-ZEBGYRY | зэбгыры- | Grup B — toplu | unclassified/unknown/prefix/—/unspecified | inflectional/bound/prefix/—/both | equivalent: зэбгыры-/зэбгыры- + Urusov 1980 | İÇ KANIT; **UNVERIFIED** | bileşik preverb; components alanı ayrı öneri |
| 17 | M-SHCHY | щы- | Grup B — toplu | unclassified/unknown/prefix/—/unspecified | inflectional/bound/prefix/—/both | equivalent: adyghe шъы- + kabardian щы- + Urusov 1980 | İÇ KANIT; **UNVERIFIED** | ADY biçimi шъы- belirgin farklı — lehçe allomorfisi |
| 18 | M-ZHYEY | -жьей | Grup B — toplu | unclassified/unknown/suffix/—/unspecified | **derivational**/bound/suffix/—/both (MSD-3 inflectional önerisinden rafinman) | equivalent: -жъый/-жьей + function=diminutive + Urusov 1980 | İÇ KANIT (function alanı); **UNVERIFIED** | rafinman: küçültme türetimdir |
| 19 | M-PKHE | -пхъэ | Grup B — toplu | unclassified/unknown/suffix/—/unspecified | **derivational**/bound/suffix/—/both (rafinman) | equivalent: -пхъ/-пхъэ + **function=derivational (alan değeri)** + Urusov 1980 | İÇ KANIT (en güçlü: function doğrudan derivational); **UNVERIFIED** | yok |
| 20 | R-DZHY | джы | Grup C — kimlik geçişi | `id:null` (prop: M-DZHY), PENDING · unclassified/unknown/unspecified/adverb/unspecified | **M-DZHY** ATAMASI + lexical_word/free/free/—/unspecified | type=adverb + function=temporal; aday boş; dış referans 0 | İÇ KANIT; kayıtsız → **UNVERIFIED** | yok |
| 21 | R-KHET | хэт | Grup C — kimlik geçişi | `id:null` (prop: M-KHET), PENDING · unclassified/unknown/unspecified/pronoun/unspecified | **M-KHET** + lexical_word/free/free/pronoun/unspecified | type=pronoun + function=interrogative; aday boş | İÇ KANIT; **UNVERIFIED** | kök ad uzayında ayrı R-KHET (хъэтӀ) — RootId/MorphemeId tip ayrımı çözer |
| 22 | R-ARY | ары | Grup C — kimlik geçişi | `id:null` (prop: M-ARY), PENDING · unclassified/unknown/unspecified/particle/unspecified | **M-ARY** + lexical_word/free/free/particle/unspecified | type=particle + function=affirmative; aday boş | İÇ KANIT; **UNVERIFIED** | yok |
| 23 | R-SYD | сыда | Grup C — kimlik geçişi | `id:null` (prop: M-SYD), PENDING · unclassified/unknown/unspecified/pronoun/unspecified | **M-SYD** + lexical_word/free/free/pronoun/unspecified | type=pronoun + function=interrogative; aday boş | İÇ KANIT; **UNVERIFIED** | yok |
| 24 | R-ARA | аращ | Grup C — kimlik geçişi | `id:null` (prop: M-ARA), PENDING · unclassified/unknown/unspecified/particle/unspecified | **M-ARA** + lexical_word/free/free/particle/unspecified | type=particle + function=affirmative; aday boş | İÇ KANIT; **UNVERIFIED** | yok |
| 25 | R-EZY | езы | Grup C — kimlik geçişi | `id:null` (prop: M-EZY), PENDING · unclassified/unknown/unspecified/pronoun/unspecified | **M-EZY** + lexical_word/free/free/pronoun/unspecified | type=pronoun + function=reflexive; aday boş | İÇ KANIT; **UNVERIFIED** | yok |
| 26 | R-SER | сэры | Grup C — kimlik geçişi | `id:null` (prop: M-SER), PENDING · unclassified/unknown/unspecified/pronoun/unspecified | **M-SER** + lexical_word/free/free/pronoun/unspecified | type=pronoun + function=emphatic; aday boş; WF-SER referansları kök tarafında (rootForm=ser) | İÇ KANIT; **UNVERIFIED** | kök R-SER (ser) dizgi çakışması — tip ayrımı çözer |
| 27 | R-ZYR | зыри | Grup C — kimlik geçişi | `id:null` (prop: M-ZYR), PENDING · unclassified/unknown/unspecified/pronoun/unspecified | **M-ZYR** + lexical_word/free/free/pronoun/unspecified | type=pronoun + function=negative; aday boş | İÇ KANIT; **UNVERIFIED** | yok |
| 28 | R-AUE | ауэ | Grup C — kimlik geçişi | `id:null` (prop: M-AUE), PENDING · unclassified/unknown/unspecified/conjunction/unspecified | **M-AUE** + lexical_word/free/free/conjunction/unspecified | type=conjunction + function=contrast; WF-AUE/WF-ISA referansları kök tarafında (rootForm ауэ) | İÇ KANIT; **UNVERIFIED** | yok |
| 29 | R-SI | си- | Grup C — kimlik + rol | `id:null` (prop: M-SI), PENDING · unclassified/unknown/prefix/—/unspecified | **M-SI** + **inflectional**/bound/prefix/—/unspecified (MSD-3 lexical_word önerisinden rafinman) | type=prefix + function=possessive + biçim X-; aday boş | İÇ KANIT (function alanı); **UNVERIFIED** | #30-32 ile paralel — dördü tek kararda |
| 30 | R-UI | уи- | Grup C — kimlik + rol | `id:null` (prop: M-UI), PENDING · unclassified/unknown/prefix/—/unspecified | **M-UI** + inflectional/bound/prefix/—/unspecified | type=prefix + function=possessive; aday boş | İÇ KANIT; **UNVERIFIED** | #29 ile çift karar |
| 31 | R-ZI | зи- | Grup C — kimlik + rol | `id:null` (prop: M-ZI), PENDING · unclassified/unknown/prefix/—/unspecified | **M-ZI** + inflectional/bound/prefix/—/unspecified | type=prefix + function=possessive + 5 doğrulanmış örnek | İÇ KANIT (en iyi belgelenmiş iyelik öneki); **UNVERIFIED** | M-ZY (#14) ile işlev yakınlığı — ayrı kayıtlar |
| 32 | R-DI | ди- | Grup C — kimlik + rol | `id:null` (prop: M-DI), PENDING · unclassified/unknown/prefix/—/unspecified | **M-DI** + inflectional/bound/prefix/—/unspecified | type=prefix + function=possessive + 4 örnek | İÇ KANIT; **UNVERIFIED** | yok |
| 33 | R-SHU | шу | Grup C — kimlik geçişi | `id:null` (prop: M-SHU), PENDING · unclassified/unknown/unspecified/noun/unspecified | **M-SHU** + lexical_word/free/free/noun/unspecified | type=noun + function=agent + 3 örnek; WF-SHU/WF-SHUM referansları kök tarafında (kök шу = şölen, ayrı anlam) | İÇ KANIT; **UNVERIFIED** | kök R-SHU anlam farkı — tip ayrımı çözer |
| 34 | M-GHE | гъэ | Grup D — bireysel REVIEW | unclassified/unknown/suffix/—/both | lexical_root/bound/suffix/wc belirsiz/both **veya** lexical sonek — kuramsal seçim | gloss fiil (tut-/iste-) + notes bileşik açıklaması + WF-GU morphemeIds referansı | **UNVERIFIED (kuramsal)** — iki rafinman da savunulabilir | WF-GU referansı var; kimlik değişmez; R-GE (#39) ile karışmamalı (farklı kayıt) |
| 35 | M-SH1ON | шӀон | Grup D — bireysel REVIEW (M-F1EN ile birlikte) | unclassified/unknown/suffix/—/adyghe | lexical_root/bound/suffix/wc belirsiz/adyghe veya lexical sonek | gloss fiil + notes + equivalent (KBD: f1en) | **UNVERIFIED (kuramsal)** | #36 ile ADY↔KBD eşdeğer çifti — tek kararda birlikte |
| 36 | M-F1EN | фӀэн | Grup D — bireysel REVIEW (M-SH1ON ile birlikte) | unclassified/unknown/suffix/—/kabardian | lexical_root/bound/suffix/wc belirsiz/kabardian veya lexical sonek | gloss fiil + notes + equivalent (ADY: ş1on) | **UNVERIFIED (kuramsal)** | #35 ile birlikte değerlendirilmeli |
| 37 | M-ZEKHE | зэхэ | Grup D — bireysel (yalnız allomorf) | unclassified/unknown/prefix/—/kabardian | boyutlar: inflectional/bound/prefix/—/kabardian; **allomorph alt alanı REVIEW kalır**: зэха- (geçişli/ettirgen; morfofonolojik; inferred) | attachment + equivalent + notes (alomorf) + productivity:high + 5 örnek | Boyutlar İÇ KANIT; allomorf **UNVERIFIED** (amaltus-morf claimed, sayfa doğrulanmadı) | allomorf kesinliği belirsiz — kesin akademik iddia yapılmaz |
| 38 | M-ZEPY | зэпы | Grup D — bireysel (yalnız allomorf) | unclassified/unknown/prefix/—/kabardian | boyutlar: inflectional/bound/prefix/—/kabardian; **allomorf alt alanı REVIEW kalır**: зэпэ-, зэпа- (inferred) | attachment + equivalent + notes (varyantlar) + productivity:high + 5 örnek | Boyutlar İÇ KANIT; allomorf **UNVERIFIED** | 2 varyant not-içi; allomorph modelinde certainty=inferred ile taşınabilir |
| 39 | R-GE | гъэ | Grup E — MİMAR KARARI (HOLD) | `id:null` (prop: yok), HOLD · karar:REQUIRED · eşdeğerlik:UNVERIFIED · ilişki:M-GA · unclassified/unknown/prefix/—/unspecified | **Karar bekler** — alternatifler §2'de | M-GE dolu (гэ, sıfat soneki — farklı biçim/işlev/IPA); M-GA fonksiyonel ikiz (гъэ-, causative, prefix, /ɣa/, Matasović 2010:46); dış referans 0; WF-GE rootId referansı kök tarafında | **UNVERIFIED** (M-GA kaynak atfı claimed; PDF doğrulaması yapılamadı) | kimlik ataması ertelenmeli; M-GA ile otomatik birleştirme YASAK |

---

## 2. R-GE — Kanıtlar ve Alternatif Kararlar (madde 2)

**Mevcut kanıtlar:**

1. `M-GE` **dolu** (гэ, sıfat soneki "yükseklik/nitelik") — R-GE→M-GE eşleştirmesi biçim (гъэ≠гэ), işlev ve IPA farkıyla **olanaksız**.
2. `M-GA` (гъэ-, ettirgen önek, prefix, IPA /ɣa/) R-GE'nin **fonksiyonel ikizi** — aynı biçim/işlev/bağlanma/IPA; kaynak Matasović 2010: 46 (**claimed**, doğrulanmadı).
3. Morfem ad uzayında R-GE'ye **dış referans 0** (lexemes morphemeIds 0; WF-GE rootId referansı kök tarafına ait, rootForm=гэ kanıtıyla).
4. Kök `R-GE` (гэ) roots.json'da ayrı varlık — morfem kararı kökü etkilemez.

**Alternatif kararlar:**

| Seçenek | Karar | Gerekçe | Risk |
|---|---|---|---|
| **A** | Yeni kimlik `M-GHE4` ataması — R-GE **ayrı morfem** kabul edilir | гъэ ailesinin homonim numaralama geleneği (M-GHE2/3 sonrası boş numara); referans yüzeyi 0 | M-GA ile fonksiyel ikiz kalır → envanterde çift kayıt şişkinliği; ikizlik UNVERIFIED |
| **B** | `M-GA` alias'ı — R-GE, M-GA'nın kaynaksız tekrarı kabul edilir ve birleştirilir | aynı biçim/işlev/bağlanma/IPA; M-GA'nın kaynağı var (claimed) | **birleştirme kanıtı UNVERIFIED** — Matasović 2010:46 sayfa doğrulaması olmadan uygulanmamalı |
| **C (yürürlükte)** | `TEMPORARY_ALIAS` korunur — kimlik kararı ertelenir | MSD-4 bağlayıcı karar 6-8; otomatik birleştirme yasak | M3 tüketicisi bu kaydı kimlikle bağlayamaz (A1 ile aynı blok) |

**Not:** Seçenek B ancak bibliyografik doğrulama (PDF erişimli Yetkili oturum) ile gündeme gelir; bu oturumda **otomatik karar verilmez** — R-GE **UNVERIFIED** olarak işaretlenir.

---

## 3. Özet Sayılar

| Grup | Kayıt | Onay turu | Karar tipi |
|---|---|---|---|
| A — türetim sonekleri | 11 | toplu | role+autonomy+wordClass yükseltmesi |
| B — common→both | 8 | toplu | dialectScope unspecified→both + 2 rol rafinmanı (#18-19) |
| C — R-* geçişi | 14 | toplu (kimlik) + #29-32 rol | id ataması + expertApproval PENDING→APPROVED |
| D — REVIEW | 5 | bireysel | kuramsal role (3) + allomorf alt alanı (2) |
| E — HOLD | 1 | Mimar | R-GE nihai kimliği |
| **Toplam** | **39** | | |

**Kanıt durumu dağılımı:** 39 kaydın tamamında bibliyografik doğrulama YOK (tüm atıflar claimed → UNVERIFIED); 34 kayıtta iç kanıt (alan değeri: function/equivalent/type/attachment) tutarlı; 3 kayıt kuramsal belirsizlik (M-GHE, M-SH1ON, M-F1EN); 2 kayıtta allomorf alt alanı belirsiz (M-ZEKHE, M-ZEPY); 1 kayıt kimlik kararı bekler (R-GE).

**Dikkat çeken nokta:** MSD-3-RR önerileri V2'ye **uygulanmamıştır** (tasarım gereği — onaysız öneri yazılmaz): Grup A'nın 11 kaydı V2'de `unclassified`, Grup B'nin 8 kaydı `unspecified` (both değil), Grup C'nin 14 kaydı `PROVISIONAL`+`PENDING`. Uzman onayı sonrası uygulanma turu ayrı bir CONTROLLED IMPLEMENTATION emri gerektirir (tek yazıcı `scripts/build_morphemes_v2.mjs` yeniden üretimle).

---

## 4. Teslimat

Bu rapor dışında hiçbir dosya değiştirilmedi; kanonik JSON, morfem kimlikleri, parser ve MSD-0–6 çıktıları aynen korundu; commit/push yapılmadı. Rapor untracked bırakıldı.

**Karar matrisi tamamlandı — duruyorum.**

---

# EK — Eşleme, Gerçek/Öneri Ayrımı ve Onay İşaretleme Raporu

**Tarih:** 2026-12-25 (ek; 39 kayıtlık matris bölüm 1'de aynen korundu)
**Mod:** STRICT READ-ONLY — kimlik ataması ve veri değişikliği yapılmadı, commit/push yok.

## 5. Kaynak Kümelerin Matris Karşılıkları

| Kaynak küme | Kayıt | Matris karşılığı |
|---|---|---|
| **14 PROPOSED** (MSD-4 defteri, aliasStatus=PROPOSED) | 14 | **Grup C, satır 20–33** (R-DZHY, R-KHET, R-ARY, R-SYD, R-ARA, R-EZY, R-SER, R-ZYR, R-AUE, R-SI, R-UI, R-ZI, R-DI, R-SHU) — V2'de `id:null` + `expertApproval:PENDING` durumdaki kayıtların ta kendileri |
| **R-GE** (MSD-4 TEMPORARY_ALIAS / HOLD) | 1 | **Satır 39, Grup E** (Mimar kararı) — MSD-4 defterindeki tek HOLD kaydı; matriste 14 PROPOSED'a dahil DEĞİL |
| **8 common→both** (MSD-3-RR Grup B) | 8 | **Grup B, satır 12–19** (M-ZERE, M-ZERY, M-ZY, M-GUE, M-ZEBGYRY, M-SHCHY, M-ZHYEY, M-PKHE) |
| **33 KEEP önerisi** (MSD-3-RR toplam) | 33 | **Satır 1–33** = Grup A (satır 1–11, 11 türetim soneki) + Grup B (satır 12–19, 8 common→both) + Grup C (satır 20–33, 14 R-* geçişi) — 11+8+14 = 33 birebir örtüşür |
| Kalan (matriste yer alan ama KEEP önerisi olmayan) | 6 | **Satır 34–38** (5 REVIEW: M-GHE, M-SH1ON, M-F1EN, M-ZEKHE, M-ZEPY) + **satır 39** (R-GE HOLD) |

Doğrulama: 14 + 1 + 8 + 33(=11+8+14) kesişimsiz dağılım, matris 39 satırın tamamını kapsar (33 KEEP + 5 REVIEW + 1 HOLD).

## 6. Kanıtlanmış Dilbilimsel Gerçekler ↔ Önerilen Kararlar Ayrımı

### 6.1 Kanıtlanmış gerçekler (veri içinde ölçülmüş, bu zincirde yeniden doğrulanmış)

| # | Gerçek | Ölçüm kaynağı |
|---|---|---|
| G1 | `M-GE` dolu (гэ, sıfat soneki) ve R-GE ile biçim (гъэ≠гэ), işlev ve IPA **farklı** → `R-GE→M-GE` eşleştirmesi **olanaksız** | morphemes.json/roots.json alan karşılaştırması (MSD-2/3) |
| G2 | `M-GA` ile R-GE'nin **kayıt alanları** örtüşüyor (biçim гъэ-, işlev causative, bağlanma prefix, IPA /ɣa/) — alan-düzeyinde benzerlik **veri gerçeği** | MSD-3-RR kayıt karşılaştırması |
| G3 | 14 aday `M-*` kimliğinin (M-DZHY…M-SHU) envanterde **boş** olduğu | MSD-4 taraması |
| G4 | R-* morfem kimliklerine **dış referans 0** (lexemes morphemeIds 0; WF'lerdeki R-* referansları rootId ad uzayına ait — rootForm kanıtıyla) | MSD-3-RR/MSD-4 referans taraması |
| G5 | 8 kayıtta `equivalent` alanında **iki lehçe girdisi kayıtlı** (ör. M-ZERE: adyghe зэрэ- + kabardian зэрэ-) | morphemes.json alan içeriği |
| G6 | Rol çıkarımının dayandığı **alan değerleri kayıtlı**: M-PKHE `function=derivational`, M-ZHYEY `function=diminutive`, R-SI/UI/ZI/DI `function=possessive` + `type=prefix` + biçim gösterimi `X-`, M-SHXUE↔M-C1YQ1U `antonymMorphemeId` bağı + `productivity:high` | morphemes.json alan değerleri |
| G7 | M-GHE/M-SH1ON/M-F1EN'in gloss/notes/equivalent **içerikleri** (fiil anlamı, bileşik açıklama, ADY↔KBD eşdeğerlik göndermesi) | morphemes.json kayıt içeriği |
| G8 | M-ZEKHE/M-ZEPY **not metinlerinde** alomorf bilgisi yazılı ("зэха- allomorfuyla", "зэпэ-/зэпа- varyantları") — notun varlığı gerçek | morphemes.json notes alanı |
| G9 | 373 kayıt / 1.435 exampleLexemeIds %100 geçerli / 12 eşsesli form ailesi ayrı kayıt | MSD-2 dry-run + MSD-5 üretim kapıları |

### 6.2 Önerilen kararlar (iç kanıta dayalı **çıkarım** — onaya kadar otoriter değil)

| # | Öneri kategorisi | Kapsam | Dayandığı gerçek | Çıkarım karakteri |
|---|---|---|---|---|
| Ö1 | `role: derivational` yükseltmesi | Grup A (11) + M-ZHYEY, M-PKHE | G6 (function alanı, gloss, örnek anlamları) | türetim sınıflandırması — **dilbilimsel yorum** |
| Ö2 | `autonomy: bound` / `wordClass` ataması | Grup A (11) | G6 + biçim gösterimi | yorum |
| Ö3 | `dialectScope: both` | Grup B (8) | G5 | equivalent alanının iki lehçe girdisi → "her iki lehçede" **yorumu** (kayıtlı `common` değeri veri gerçeği, `both` karşılığı öneri) |
| Ö4 | Kimlik atamaları `R-* → M-*` | Grup C (14) | G3 + G4 (aday boş + referans yüzeyi 0) | atama **güvenli** ama kimliğin kendisi bir **karar** — onaysız maddileşmez |
| Ö5 | `role: inflectional` rafinmanı | R-SI/UI/ZI/DI + Grup B'nin 6'sı | G6 (function=possessive vb.) | yorum |
| Ö6 | `lexical_root` ↔ lexical sonek seçimi | M-GHE, M-SH1ON, M-F1EN | G7 | **kuramsal seçim** — iki rafinman da savunulabilir |
| Ö7 | Allomorf modeline taşıma (certainty=inferred) | M-ZEKHE, M-ZEPY | G8 | not metninden model çıkarma; alomorfın **dilbilimsel doğruluğu UNVERIFIED** |
| Ö8 | R-GE seçenekleri (A: M-GHE4 / B: M-GA alias / C: ertele) | R-GE | G1 + G2 + G4 | G2'deki örtüşmeden "aynı morfemdir" sonucu **çıkarılamaz** (Ö8-B = UNVERIFIED); G1, yalnız M-GE yolunu kapatır |

### 6.3 Sınır durumları

- **G2 ↔ Ö8-B:** M-GA ile R-GE'nin alan örtüşmesi gerçektir; "fonksiyonel ikizdir/birleştirilebilir" **öneridir** ve Matasović 2010:46 sayfa doğrulaması (claimed → UNVERIFIED) olmadan uygulanamaz.
- **Bibliyografik atıflar** (Urusov 1980, Matasović 2010, amaltus-morf): atıfların **kayıtta yazılı olması** gerçektir; atıf içeriğinin **doğruluğu** hiçbir aşamada doğrulanmadı (39/39 kaynak düzeyi UNVERIFIED).
- **Ö3'ün geri çevrilemezliği yok:** `common` kaydı ve `equivalent` girdileri veride kalıcıdır; `both` kararı yalnızca V2 boyut alanına yansırsa bağlayıcılaşır.

## 7. Uzman Onayı Gerektiren Kayıtlar (işaretli)

**Onay zorunluluğu: matristeki 39 kaydın tamamı.** Onaysız hiçbir öneri V2'ye yazılmaz (MSD zincirinin bağlayıcı kuralı). Onay mimarisi:

| Onay turu | Kayıtlar | Matris satırları | Not |
|---|---|---|---|
| **A — toplu tur** (tek kararla hepsi) | 11 türetim soneki | 1–11 | #6 M-SHXUE ↔ #7 M-C1YQ1U antonym çifti — **birlikte onaylanmalı** |
| **B — toplu tur** (tek kararla hepsi) | 8 common→both | 12–19 | #18 M-ZHYEY ve #19 M-PKHE ayrıca rol rafinmanı içerir (Ö1) |
| **C — kimlik + rol turu** | 14 R-* | 20–33 | #29–32 (R-SI/UI/ZI/DI) dördü **tek kararda** (paralel yapı); #31 R-ZI ↔ #14 M-ZY işlev yakınlığı yalnız not — ayrı kayıtlar |
| **D — bireysel tur** | 5 REVIEW | 34–38 | #35 M-SH1ON ↔ #36 M-F1EN eşdeğer çifti — **tek kararda birlikte**; #37–38'de onay yalnız allomorf alt alanına gerekli (boyutlar Grup B/C ile birlikte yükseltilebilir) |
| **E — Baş Mimar kararı** | R-GE | 39 | seçenek A/B/C (§2); B için bibliyografik doğrulama önkoşulu |

Uygulama sırası bağımlılığı: onay turlarının hiçbiri diğerini engellemez (A, B, C bağımsız); D'nin #37–38 boyut kısmı B/C turlarıyla birleştirilebilir; E tamamen bağımsızdır. Onaylar sonrası uygulanma (tek yazıcı yeniden üretimi) **ayrı CONTROLLED IMPLEMENTATION emri** gerektirir — bu rapor kapsamı dışındadır.

---

**Ek teslimat tamamlandı — kimlik ataması ve veri değişikliği yapılmadı, commit/push yapılmadı. Matris (bölüm 1) aynen korundu. Duruyorum.**
