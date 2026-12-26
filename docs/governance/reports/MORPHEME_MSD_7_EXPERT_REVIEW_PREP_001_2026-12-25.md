# MORPHEME-MSD-7-EXPERT-REVIEW-PREP-001 — NİHAİ UZMAN İNCELEME PAKETİ

**Tarih:** 2026-12-25
**Mod:** STRICT READ-ONLY — kanonik JSON değiştirilmedi, morfem kimliği atanmadı/yeniden adlandırılmadı, parser/validator değiştirilmedi, MSD-0–6 işleri yeniden açılmadı, başka oturumların dosyalarına dokunulmadı, commit/push yapılmadı.
**Amaç:** MSD-7 karar matrisindeki 39 kaydı, Baş Mimarın **dilbilimsel** verebileceği son inceleme paketine dönüştürmek. Bu paket yeni morfem üretimi veya veri uygulaması **değildir**; her kayıt için karar sorusu, alternatifler ve riskler sunar.

**Kaynak zinciri (yalnızca okundu):** `MORPHEME_MSD_7_EXPERT_DECISION_001_2026-12-24.md` (+ 2026-12-25 eki) · `MORPHEME_MSD_3_REVIEW_RESOLUTION_001.csv/.md` · `MORPHEME_MSD_4_ALIAS_REGISTRY_001.csv/.md` · `MORPHEME_MSD_5_V2_GENERATION_001_2026-12-24.md` · `MORPHEME_SCHEMA_DESIGN_001_2026-12-24.md` · `MORPHEME_M3_INTEGRATION_BLOCKERS_001_2026-12-24.md`
**Canlı doğrulama (bu oturum):** `public/data/linguistic/morphemes_v2.json` bellek-içi okundu — 373 kayıt (358 `M-*` + 15 PROVISIONAL), Grup A–E'nin tamamındaki mevcut V2 değerleri matrisle **birebir teyit edildi**.

**Gösterim:** V2 beş boyutu `role/autonomy/attachment/wordClass/dialectScope` sırasıyla. Karar seçenekleri: **APPROVE** (kabul) · **REJECT** (ret — öneri uygulanmaz, mevcut değer kalır) · **HOLD** (kanıt yetersiz — ertele) · **REVISE** (yeniden değerlendirme — düzeltme notuyla geri dön).

---

## 1. Yönetici Özeti

- **39 kayıt** uzman kararına hazır: **33'ü dört toplu turda** (Grup A: 11 türetim soneki · Grup B: 8 lehçe kapsamı · Grup C: 14 kimlik geçişi + 4 rol rafinmanı), **5'i bireysel** (3 kuramsal rol + 2 allomorf), **1'i Baş Mimar kararı** (R-GE).
- **Kanıt tablosu tek ve net:** 34 kayıtta iç kanıt (kayıtlı alan değerleri: `function`/`equivalent`/`type`/`attachment`) tutarlı; 3 kayıt kuramsal belirsizlik; 2 kayıtta yalnız allomorf alt alanı belirsiz; 1 kayıt (R-GE) kimlik kararı bekliyor. **39/39 kaydın bibliyografik atfı UNVERIFIED** (tümü `claimed` düzeyi; PDF doğrulaması hiçbir aşamada yapılmadı).
- **Önerilerin hiçbiri V2'ye yazılmadı** (tasarım gereği): Grup A V2'de `unclassified`, Grup B `unspecified` (both değil), Grup C `id:null` + `PENDING`. APPROVE kararı, ayrı bir CONTROLLED IMPLEMENTATION emriyle tek yazıcı (`scripts/build_morphemes_v2.mjs`) yeniden üretimiyle maddileşir.
- **Risk profili düşük ve geri alınabilir:** morfem ad uzayında `R-*` dış referansı 0; 14 aday `M-*` kimliğinin tamamı boş; `exampleLexemeIds` 1.435 referans %100 geçerli. Yanlış karar, V2 alan düzeyinde düzeltme commit'iyle geri alınabilir — kimlik kırılması söz konusu değil.
- **Bekleyen tek kritik risk:** R-GE'nin M-GA ile fonksiyonel ikizliği UNVERIFIED; otomatik birleştirme YASAK, Matasović 2010:46 sayfa doğrulaması önkoşuldur (bkz. §4.6, §5).

---

## 2. 39 Kayıtlık Uzman Karar Tablosu

Karar hücresi boş bırakılmıştır — doldurma yetkisi Baş Mimara aittir (bkz. §6 Karar Formu). "Mevcut V2" sütunu bu oturumda canlı dosyadan doğrulanmıştır.

### 2.1 Grup A — Türetim sonekleri (11 kayıt · Tur 1)

**Mevcut V2 (11/11 ortak):** `unclassified/unknown/suffix/—/both`
**Ortak öneri:** `derivational/bound/suffix/<wc>/both` — `role+autonomy` yükseltmesi; wordClass kayıt bazında aşağıda.
**Ortak kanıt:** gloss (sıfat/ad anlamı) + `attachment: suffix` alan değeri + notes; bibliyografik kaynak **yok** → tümü İÇ KANIT tutarlı, **UNVERIFIED**.
**Ortak alternatifler:** (i) APPROVE → yukarıdaki değerler; (ii) REJECT → `unclassified` kalır (güvenli liman); (iii) REVISE → yalnız wordClass düzeltilir (ör. `belirsiz` yerine somut sınıf ya da tersi).
**Ortak risk:** türetim sınıflandırması **dilbilgisel yorumdur** — dış kaynak yok; yanlış wordClass M3 parser tüketimini etkiler, V2 alan güncellemesiyle geri alınabilir.

| # | Kayıt | Biçim | Önerilen wc | Kayıta özgü iç kanıt | Kayıta özgü risk / not | Karar |
|---|---|---|---|---|---|---|
| 1 | M-K1UED | -кӀуэд | belirsiz | gloss + attachment + notes + örnek L-KBD-03902 | — | ☐A ☐R ☐H ☐V |
| 2 | M-1UX | -Ӏух | belirsiz | gloss + attachment + notes + örnek L-KBD-03900 | — | ☐A ☐R ☐H ☐V |
| 3 | M-BYDE | -быдэ | adjective | gloss + attachment + notes + örnek L-PSEBYDE | — | ☐A ☐R ☐H ☐V |
| 4 | M-1UV | -Ӏув | adjective | gloss + attachment + notes + örnek L-PSE-UV | — | ☐A ☐R ☐H ☐V |
| 5 | M-XU | -ху | adjective | gloss + attachment + 5 örnek lexeme | — | ☐A ☐R ☐H ☐V |
| 6 | M-SHXUE | -шхуэ | adjective | productivity:high + semanticShift 5 halka + antonym M-C1YQ1U + 5 örnek + 10 WF referansı (grubun en zengin kanıtı) | **#7 ile tek kararda birlikte** (antonym çifti) | ☐A ☐R ☐H ☐V |
| 7 | M-C1YQ1U | -цӀыкӀу | adjective | productivity:high + semanticShift 4 halka + antonym M-SHXUE + 5 WF referansı | **#6 ile birlikte onaylanmalı** | ☐A ☐R ☐H ☐V |
| 8 | M-ZHAN | -жан | adjective | gloss + attachment + notes + örnek L-NE | — | ☐A ☐R ☐H ☐V |
| 9 | M-K1YH | -кӀыхь | adjective | gloss + attachment + notes + örnek L-TKHEK1UMECH1YH | — | ☐A ☐R ☐H ☐V |
| 10 | M-K1U | -къу | noun | gloss + attachment + 5 örnek lexeme | oğul/küçültme **çift işlev** — gloss'a tek işlev yazılmamalı | ☐A ☐R ☐H ☐V |
| 11 | M-L1 | -лӀ | noun | gloss + attachment + 5 örnek lexeme | — | ☐A ☐R ☐H ☐V |

**Karar sorusu (Tur 1):** *"Listedeki 11 sonek, gösterilen wordClass değerleriyle `derivational/bound/suffix` olarak yükseltilebilir mi?"* — #6+#7 birlikte; tek yanıtla 11 kayıt kapanır, istenirse satır bazında düzeltme (REVISE) notu eklenir.

### 2.2 Grup B — `common → both` lehçe kapsamı (8 kayıt · Tur 2)

**Mevcut V2:** 6 önek `unclassified/unknown/prefix/—/unspecified` (M-ZERE, M-ZERY, M-ZY, M-GUE, M-ZEBGYRY, M-SHCHY) · 2 sonek `unclassified/unknown/suffix/—/unspecified` (M-ZHYEY, M-PKHE)
**V1 `dialect` değeri:** `common` — **aynen korunur** (legacy blokta); karar yalnızca V2 `dialectScope` boyutuna yansır.
**Ortak kanıt:** her 8 kayıtta `equivalent` alanında **yapılandırılmış iki lehçe girdisi** + notes'ta Urusov 1980 Bölüm 4 atfı (**claimed → UNVERIFIED**).
**Uyarı (görev emri §5):** lehçe eşdeğerliği **yalnızca alan doluluğundan kesinleştirilmez** — `both` önerisinin dayanağı (i) equivalent alanının iki lehçe girdisi ve (ii) işlev tanımının lehçe-neutral olmasıdır; dış kaynak teyidi yoktur.
**Ortak alternatifler:** (i) APPROVE → `both`; (ii) REJECT → `unspecified` kalır (`common` V1'de kalır, kayıp yok); (iii) HOLD → Urusov 1980 doğrulaması beklenir.
**Ortak risk:** `both`, morfemin iki lehçede de **aynı işlevle** yaşadığını iddia eder; M-GUE/M-SHCHY'de yüzey biçimleri belirgin farklı (го-/гуэ-, шъы-/щы-) — allomorfik fark `equivalent` alanında korunur ama `both` kararı bu farkı görünmez kılar (bilinçli kabul gerektirir).

| # | Kayıt | Biçim | Önerilen V2 | İki lehçe kanıtı (equivalent) | Kayıta özgü not | Karar |
|---|---|---|---|---|---|---|
| 12 | M-ZERE | зэрэ- | inflectional/bound/prefix/—/both | ADY зэрэ- + KBD зэрэ- | tarz/karşılıklılık | ☐A ☐R ☐H ☐V |
| 13 | M-ZERY | зэры- | inflectional/bound/prefix/—/both | ADY зэры- + KBD зэры- | bileşik önek (зэ-+ры-) notu korunur | ☐A ☐R ☐H ☐V |
| 14 | M-ZY | зы- | inflectional/bound/prefix/—/both | ADY зы- + KBD зы- | R-ZI (#31) ile işlev yakınlığı — **ayrı kayıtlar**, birleştirilmez | ☐A ☐R ☐H ☐V |
| 15 | M-GUE | гуэ- | inflectional/bound/prefix/—/both | ADY **го-** + KBD **гуэ-** | yüzey farkı belirgin — allomorf bilgisi equivalent'te yaşar | ☐A ☐R ☐H ☐V |
| 16 | M-ZEBGYRY | зэбгыры- | inflectional/bound/prefix/—/both | ADY зэбгыры- + KBD зэбгыры- | bileşik preverb; components alanı ayrı öneri | ☐A ☐R ☐H ☐V |
| 17 | M-SHCHY | щы- | inflectional/bound/prefix/—/both | ADY **шъы-** + KBD **щы-** | yüzey farkı belirgin | ☐A ☐R ☐H ☐V |
| 18 | M-ZHYEY | -жьей | **derivational**/bound/suffix/—/both | ADY -жъый + KBD -жьей + `function=diminutive` | **rol rafinmanı:** küçültme türetimdir (MSD-3 inflectional önerisinden) | ☐A ☐R ☐H ☐V |
| 19 | M-PKHE | -пхъэ | **derivational**/bound/suffix/—/both | ADY -пхъ + KBD -пхъэ + **`function=derivational` (alan değeri)** | grubun **en güçlü** rol kanıtı — function alanı doğrudan derivational | ☐A ☐R ☐H ☐V |

**Karar sorusu (Tur 2):** *"Sekiz kaydın `dialectScope: both` olarak onaylanması — ve M-ZHYEY/M-PKHE'de ek olarak derivational rol rafinmanı — kabul ediliyor mu?"*

### 2.3 Grup C — 14 PROPOSED morfem kimliği (Tur 3)

**Mevcut V2 (14/14):** `id: null`, `PROVISIONAL:<R-*>` anahtarı, `expertApproval: PENDING`, `unclassified/unknown/...`

**Kimlik güvenliği (özel inceleme, görev emri §5):**

| Doğrulama | Sonuç | Kaynak |
|---|---|---|
| Önerilen `M-*` kimliklerinin doluluk taraması | **14/14 aday boş** — çakışma yok | MSD-4 defteri |
| Morfem ad uzayında `R-*` dış referansı | **0** (lexemes `morphemeIds` 0; WF'lerdeki R-* dizgileri `rootId` alanında = kök ad uzayı) | MSD-3-RR §2.2 bu oturumda yeniden teyit |
| Kök ad uzayı dizgi çakışması | 5 kayıt (R-KHET, R-SER, R-AUE, R-SHU, R-GE) — `RootId`/`MorphemeId` **tip sözleşmesi** derleme zamanında ayırır; kök kayıtları etkilenmez | SCHEMA §5 |
| Otomatik kimlik ataması | APPROVE halinde atama **otomatik ve mekanik**tir: tek yazıcı, MSD-4 defterinden `R-* → M-*` eşlemesini okur, `legacyIds: ["R-<X>"]` yazar — yeni karar gerektirmez | MSD-5 Seçenek 1 tasarımı |

**Ortak kanıt:** `type` + `function` alan değerleri (aşağıda); bibliyografik kaynak yok → **UNVERIFIED**.
**Ortak alternatifler:** (i) APPROVE → kimlik atanır + önerilen boyutlar; (ii) REJECT → PROVISIONAL'da kalır (M3 tüketicisi bağ kuramaz — engel A1 sürer); (iii) HOLD → doğrulama turu beklenir; (iv) REVISE → farklı `M-*` adı önerilir (aday boş olduğundan mekanik olarak mümkün, ancak nedeni belgelenmelidir).

| # | legacyId | Biçim | Önerilen kimlik + V2 | Kanıt (type/function) | Kayıta özgü risk | Karar |
|---|---|---|---|---|---|---|
| 20 | R-DZHY | джы | **M-DZHY** · lexical_word/free/free/adverb/unspecified | type=adverb + function=temporal | — | ☐A ☐R ☐H ☐V |
| 21 | R-KHET | хэт | **M-KHET** · lexical_word/free/free/pronoun/unspecified | type=pronoun + function=interrogative | kök uzayında ayrı R-KHET (хъэтӀ) — tip ayrımı çözer | ☐A ☐R ☐H ☐V |
| 22 | R-ARY | ары | **M-ARY** · lexical_word/free/free/particle/unspecified | type=particle + function=affirmative | — | ☐A ☐R ☐H ☐V |
| 23 | R-SYD | сыда | **M-SYD** · lexical_word/free/free/pronoun/unspecified | type=pronoun + function=interrogative | — | ☐A ☐R ☐H ☐V |
| 24 | R-ARA | аращ | **M-ARA** · lexical_word/free/free/particle/unspecified | type=particle + function=affirmative | — | ☐A ☐R ☐H ☐V |
| 25 | R-EZY | езы | **M-EZY** · lexical_word/free/free/pronoun/unspecified | type=pronoun + function=reflexive | — | ☐A ☐R ☐H ☐V |
| 26 | R-SER | сэры | **M-SER** · lexical_word/free/free/pronoun/unspecified | type=pronoun + function=emphatic | kök R-SER (ser) dizgi çakışması — tip ayrımı çözer; WF-SER referansları kök tarafında | ☐A ☐R ☐H ☐V |
| 27 | R-ZYR | зыри | **M-ZYR** · lexical_word/free/free/pronoun/unspecified | type=pronoun + function=negative | — | ☐A ☐R ☐H ☐V |
| 28 | R-AUE | ауэ | **M-AUE** · lexical_word/free/free/conjunction/unspecified | type=conjunction + function=contrast | WF-AUE/WF-ISA referansları kök tarafında (rootForm ауэ) | ☐A ☐R ☐H ☐V |
| 29 | R-SI | си- | **M-SI** · **inflectional**/bound/prefix/—/unspecified | type=prefix + function=possessive | #30–32 ile **dörtlü tek karar** | ☐A ☐R ☐H ☐V |
| 30 | R-UI | уи- | **M-UI** · inflectional/bound/prefix/—/unspecified | type=prefix + function=possessive | #29 ile çift karar | ☐A ☐R ☐H ☐V |
| 31 | R-ZI | зи- | **M-ZI** · inflectional/bound/prefix/—/unspecified | type=prefix + function=possessive + **5 doğrulanmış örnek** | M-ZY (#14) ile işlev yakınlığı — ayrı kayıtlar | ☐A ☐R ☐H ☐V |
| 32 | R-DI | ди- | **M-DI** · inflectional/bound/prefix/—/unspecified | type=prefix + function=possessive + 4 örnek | — | ☐A ☐R ☐H ☐V |
| 33 | R-SHU | шу | **M-SHU** · lexical_word/free/free/noun/unspecified | type=noun + function=agent + 3 örnek | kök R-SHU farklı anlam (шölen) — tip ayrımı çözer | ☐A ☐R ☐H ☐V |

**Karar sorusu (Tur 3):** *"14 `R-*` kaydının listelenen `M-*` kimlikleriyle KEEP'e yükseltilmesi — 4 iyelik öneki (#29–32) için `inflectional` rol rafinmanı dahil — onaylanıyor mu?"*
**Rol rafinmanı gerekçesi:** MSD-3 `lexical_word` önerisinden inflectional'a geçiş çelişki değil, yapılandırılmış `function=possessive` + bağlı önek biçimi kanıtının devreye alınmasıdır. Alternatif: REVISE ile lexical_word kalır (4'ü için ayrı yanıt).

### 2.4 Grup D — Bireysel REVIEW (5 kayıt · Tur 4)

Bu kayıtların ortak mevcut V2 durumu `unclassified/unknown/...` olup **bireysel** karar gerektirir (madde madde analiz §4'te).

| # | Kayıt | Biçim | Mevcut V2 | Bekleyen karar | Karar |
|---|---|---|---|---|---|
| 34 | M-GHE | гъэ | unclassified/unknown/suffix/—/both | kuramsal rol: lexical_root ↔ derivational | ☐A ☐R ☐H ☐V |
| 35 | M-SH1ON | шӀон | unclassified/unknown/suffix/—/adyghe | kuramsal rol (M-F1EN ile **tek kararda birlikte**) | ☐A ☐R ☐H ☐V |
| 36 | M-F1EN | фӀэн | unclassified/unknown/suffix/—/kabardian | kuramsal rol (M-SH1ON ile birlikte) | ☐A ☐R ☐H ☐V |
| 37 | M-ZEKHE | зэхэ | unclassified/unknown/prefix/—/kabardian | yalnız **allomorf alt alanı**: зэха- (inferred) | ☐A ☐R ☐H ☐V |
| 38 | M-ZEPY | зэпы | unclassified/unknown/prefix/—/kabardian | yalnız **allomorf alt alanı**: зэпэ-, зэпа- (inferred) | ☐A ☐R ☐H ☐V |

### 2.5 Grup E — R-GE (1 kayıt · Tur 5, Baş Mimar kararı)

| # | Kayıt | Biçim | Mevcut V2 | Bekleyen karar | Karar |
|---|---|---|---|---|---|
| 39 | R-GE | гъэ | `id:null` (TEMPORARY_ALIAS) · unclassified/unknown/prefix/—/unspecified | nihai kimlik: Seçenek A / B / C (§4.6) | ☐A ☐R ☐H ☐V |

---

## 3. Toplu Karar Verilebilecek Gruplar

Toplu tur, üyeleri aynı kanıt yapısını paylaşan ve tek yanıtla kapanan kararlardır. İstenirse her toplu karar satır bazında istisnayla (REVISE notu) verilebilir.

| Tur | Grup | Kayıt | Matris satırları | Tek karar sorusu | Önerilen yanıt karakteri |
|---|---|---:|---|---|---|
| 1 | A — türetim sonekleri | 11 | 1–11 | §2.1 sorusu | İç kanıt güçlü; #6+#7 antonym çifti birlikte |
| 2 | B — common→both (+2 rol rafinmanı) | 8 | 12–19 | §2.2 sorusu | İç kanıt tutarlı; Urusov atfı claimed |
| 3 | C — kimlik geçişi (+4 rol rafinmanı) | 14 | 20–33 | §2.3 sorusu | Kimlik riski ölçülmüş sıfır; #29–32 dörtlü |
| 3b | (C alt-grubu) 10 serbest işlev sözcüğü | 10 | 20–28 | lexical_word/free/free onayı | Tur 3'e dahil — ayrık da kararlanabilir |
| 3c | (C alt-grubu) 4 iyelik öneki | 4 | 29–32 | inflectional rafinmanı onayı | Tur 3'e dahil — ayrık da kararlanabilir |

**Bağımlılık:** turların hiçbiri diğerini engellemez (1, 2, 3 bağımsız); Grup D'nin #37–38 **boyut kısmı** Tur 2/3 kararlarıyla birlikte uygulanabilir (allomorf alt alanı ayrı kalır); Grup E tamamen bağımsızdır.

**33 KEEP önerisi (görev emri §5):** 11 (Grup A) + 8 (Grup B) + 14 (Grup C) = 33 dağılımı aynen korunur. APPROVE, KEEP'i **onaylanmış veri değişikliği** olarak maddileştirir: ayrı CONTROLLED IMPLEMENTATION emrinde tek yazıcı yeniden üretimiyle V2 alanlarına yazılır, MSD-4 defteri APPROVED'a döner, `legacyIds` korunur. Bu paket KEEP kararını **veri uygulanmış gibi sunmaz** — uygulama onay sonrası ayrı emirle olur.

---

## 4. Bireysel Karar Gerektiren Kayıtlar

### 4.1 M-GHE (гъэ) — bağlı fiil kökü mü, lexical sonek mi?

- **Mevcut V2:** `unclassified/unknown/suffix/—/both`
- **Öneri:** `lexical_root/bound/suffix/wc belirsiz/both` **veya** derivational sonek — iki rafinman da savunulabilir.
- **Kanıt:** gloss fiil ("tut-, iste-") + notes'ta bileşik açıklaması (гугъэ = umut) + WF-GU `morphemeIds` referansı. Kaynak yok → **UNVERIFIED (kuramsal)**.
- **Alternatifler:** (i) APPROVE-lexical_root: bileşiklerde ikinci öğe olarak yaşayan bağlı kök analizi; (ii) APPROVE-derivational: türetim soneki analizi; (iii) HOLD: `unclassified` kalır.
- **Risk:** kimlik değişmez, WF-GU referansı kırılmaz; yanlış seçim yalnızca rol boyutını etkiler. R-GE (#39) ile **karıştırılmamalı** — farklı kayıtlar.
- **Karar sorusu:** *"M-GHE, `lexical_root` (bağlı fiil kökü) olarak mı, türetim soneki olarak mı sınıflandırılsın — yoksa unclassified mı kalsın?"*

### 4.2 M-SH1ON (шӀон) ↔ M-F1EN (фӀэн) — eşdeğer çift, tek karar

- **Mevcut V2:** M-SH1ON `unclassified/unknown/suffix/—/adyghe` · M-F1EN `unclassified/unknown/suffix/—/kabardian`
- **Öneri:** her ikisi için `lexical_root/bound/suffix/wc belirsiz` **veya** derivational sonek — **aynı seçim ikisine birden** (ADY↔KBD eşdeğer çifti, `equivalent` alanıyla bağlı).
- **Kanıt:** gloss fiil + notes + equivalent karşılıklı göndermesi (guş1on = sevindirmek / guf1en = sevinmek). Kaynak yok → **UNVERIFIED (kuramsal)**.
- **Alternatifler / risk:** M-GHE ile aynı yapı; iki kayda farklı rol verilmesi eşdeğerlik çiftini bozar — **tek kararda birlikte** değerlendirilmelidir.
- **Karar sorusu:** *"M-SH1ON ve M-F1EN, M-GHE ile TUTARLI aynı rol seçimiyle (lexical_root ya da derivational) sınıflandırılsın mı?"*

### 4.3 M-ZEKHE (зэхэ) — yalnız allomorf alt alanı

- **Mevcut V2:** `unclassified/unknown/prefix/—/kabardian`
- **Öneri:** boyutlar `inflectional/bound/prefix/—/kabardian` (Tur 2/3 ile birlikte yükseltilebilir); **allomorphs alt alanı REVIEW kalır:** `зэха-` (koşul: geçişli/ettirgen çekim; koşul tipi morfofonolojik; **certainty: inferred**).
- **Kanıt:** attachment + equivalent + notes ("зэха- allomorfuyla görülür") + productivity:high + 5 örnek. Kaynak `amaltus-morf` **claimed** → allomorf **UNVERIFIED**.
- **Alternatifler:** (i) APPROVE → allomorf `certainty: inferred` ile yazılır (kesin akademik iddia taşımaz); (ii) HOLD → allomorphs alanı boş kalır, not-içi bilgi korunur; (iii) REJECT → allomorf önerisi düşer.
- **Risk:** alomorfın dilbilimsel doğruluğu doğrulanamadı; `inferred` işaretiyle taşınması envanterde "doğrulanmamış ama kayıtlı" katman yaratır.
- **Karar sorusu:** *"`зэха-` allomorfu, `certainty: inferred` işaretiyle M-ZEKHE kaydına taşınabilir mi?"*

### 4.4 M-ZEPY (зэпы) — yalnız allomorf alt alanı

- **Mevcut V2:** `unclassified/unknown/prefix/—/kabardian`
- **Öneri:** boyutlar Tur 2/3 ile; **allomorphs:** `зэпэ-`, `зэпа-` (2 varyant, not-içi, **certainty: inferred**).
- **Kanıt / alternatifler / risk:** M-ZEKHE ile aynı yapı (not metni "зэпэ-/зэпа- varyantlarını kapsar").
- **Karar sorusu:** *"`зэпэ-` ve `зэпа-` varyantları, `certainty: inferred` ile M-ZEPY kaydına taşınabilir mi?"*

### 4.5 14 PROPOSED kimliğin bireysel istisnaları

Tur 3 toplu kararı, yalnız şu kayıtlarda özel dikkat ister (toplu onaydan bağımsız REVISE/HOLD yanıtına açıktır):

| Kayıt | Özel durum | Etki |
|---|---|---|
| R-KHET / R-SER / R-AUE / R-SHU | kök ad uzayında aynı dizgili R-* kökü var | tip sözleşmesi çözer; onayı engellemez, yalnızca bilinçli teyit ister |
| R-ZI (#31) | M-ZY (#14) ile işlev yakınlığı (dönüşlü iyelik ↔ dönüşlülük öneki) | **ayrı kayıtlar** — birleştirme önerisi yok; karışıklık notu yeterli |
| R-SI/UI/ZI/DI (#29–32) | rol rafinmanı (lexical_word → inflectional) içerir | dördü **tek kararda**; rafinmanı onaylamayan yanıt Tur 3b'den ayrı işaretlenir |

### 4.6 R-GE (гъэ) — Baş Mimar kararı (Grup E)

- **Mevcut V2:** `id: null` (TEMPORARY_ALIAS, proposedV2Id boş) · `unclassified/unknown/prefix/—/unspecified` · karar REQUIRED, eşdeğerlik UNVERIFIED, ilişki M-GA.
- **Kanıtlar:**
  1. **M-GE yolu dışarıda:** M-GE dolu (гэ, sıfat soneki "yükseklik/nitelik") — biçim (гъэ≠гэ), işlev, bağlanma ve IPA (/ɣa/≠/ɡa/) ayrımıyla `R-GE→M-GE` eşleştirmesi **olanaksız**.
  2. **M-GA ile örtüşme (ama eşitlik varsayılmaz):** M-GA (гъэ-, causative önek, prefix, /ɣa/, dialect both) R-GE'nin alan-düzeyi fonksiyonel ikizidir; kaynak Matasović 2010:46 — **claimed, doğrulanmadı**. Alan örtüşmesinden "aynı morfemdir" sonucu **çıkarılamaz**.
  3. Morfem ad uzayında dış referans **0**; WF-GE `rootId` referansı kök tarafına aittir (rootForm гэ) — morfem kararı kökü etkilemez.
- **Alternatifler:**

| Seçenek | Karar | Gerekçe | Risk |
|---|---|---|---|
| **A** | Yeni kimlik `M-GHE4` — R-GE ayrı morfem | гъэ ailesinin homonim numaralama geleneği (M-GHE2/3 sonrası boş); referans yüzeyi 0 | M-GA ile fonksiyonel ikiz çift kayıt olarak kalır; ikizlik UNVERIFIED |
| **B** | `M-GA` alias'ı — birleştirme | aynı biçim/işlev/bağlanma/IPA; M-GA'nın kaynağı (claimed) var | **ÖNKOŞUL:** Matasović 2010:46 sayfa doğrulaması (PDF erişimli Yetkili oturum) — olmadan uygulanamaz; otomatik birleştirme YASAK |
| **C (yürürlükte)** | TEMPORARY_ALIAS korunur, karar ertelenir | MSD-4 bağlayıcı karar 6-8 | M3 tüketicisi kaydı kimlikle bağlayamaz (engel A2 sürer) |

- **Karar sorusu:** *"R-GE için hangi seçenek: A (M-GHE4 ayrı morfem) · B (M-GA alias — yalnızca Matasović 2010:46 doğrulanırsa) · C (erteleme)?"* — B seçilirse doğrulama oturumu koşulu §5'te işaretlenir.

---

## 5. Bibliyografik Doğrulama Eksikleri

**Genel hüküm:** 39/39 kayıtta bibliyografik doğrulama **YOK** — tüm atıflar kayıt-içi iddia (`claimed`) düzeyindedir. Atıfın kayıtta yazılı olması gerçektir; içeriğinin doğruluğu hiçbir aşamada sınanmadı.

| Kaynak | İlgili kayıtlar | Eksik | Doğrulama yolu |
|---|---|---|---|
| Urusov 1980, Bölüm 4 | Grup B (8 kayıt, not-içi atıf) | bölüm düzeyinde bile sayfa teyidi yok | PDF erişimli Yetkili oturum |
| **Matasović 2010: 46** | M-GA (R-GE Seçenek B'nin önkoşulu) | sayfa içeriği doğrulanmadı — R-GE birleştirme kararını doğrudan etkiler | PDF erişimli Yetkili oturum |
| amaltus-morf (Amaltus MORFEM Sözlüğü) | M-ZEKHE, M-ZEPY allomorf notları | kaynak sayfası doğrulanmadı | sözlük girdisi kontrolü |
| (kaynak yok) | Grup A (11), Grup C (14), M-GHE/M-SH1ON/M-F1EN | yapılandırılmış dış kaynak hiç yok — kanıt tamamen iç veri | uzman dilbilgisel değerlendirme (bu paketin kararları) |

**Sonuç:** APPROVE kararları iç kanıt düzeyinde kalır; hiçbir karar `verified_entry`/`verified_page` iddiası üretmez. Bu, kararları geçersiz kılmaz — V2 provenans modeli `claimed` düzeyini meşru taşır — ancak doğrulama turları ayrı bir iş olarak açık kalır.

---

## 6. Uzman Karar Formu

**Dolduran:** Baş Mimar · **Tarih:** ____________ · **Mod:** yalnızca bu form doldurulur; veriye uygulanmaz.

| Tur | Kapsam | Kayıt | Karar (A/R/H/V) | İstisna / düzeltme notu |
|---|---|---:|---|---|
| 1 | Grup A — türetim sonekleri | 11 | ☐ APPROVE ☐ REJECT ☐ HOLD ☐ REVISE | |
| 2 | Grup B — common→both (+2 rol) | 8 | ☐ APPROVE ☐ REJECT ☐ HOLD ☐ REVISE | |
| 3 | Grup C — kimlik geçişi (14 M-*) | 14 | ☐ APPROVE ☐ REJECT ☐ HOLD ☐ REVISE | |
| 3-rol | 4 iyelik öneki inflectional rafinmanı | 4 | ☐ APPROVE ☐ REJECT ☐ HOLD ☐ REVISE | |
| 4a | M-GHE rolü (lexical_root / derivational / unclassified) | 1 | ☐ lexical_root ☐ derivational ☐ HOLD | |
| 4b | M-SH1ON + M-F1EN rolü (4a ile tutarlı) | 2 | ☐ lexical_root ☐ derivational ☐ HOLD | |
| 4c | M-ZEKHE allomorf `зэха-` (inferred) | 1 | ☐ APPROVE ☐ REJECT ☐ HOLD | |
| 4d | M-ZEPY allomorfları `зэпэ-`/`зэпа-` (inferred) | 1 | ☐ APPROVE ☐ REJECT ☐ HOLD | |
| 5 | **R-GE nihai kimlik** | 1 | ☐ A: M-GHE4 ☐ B: M-GA alias ☐ C: ertele | B seçilirse: Matasović 2010:46 doğrulama oturumu ☐ planlandı |

**Satır bazlı istisnalar (isteğe bağlı):** kayıt no ______ → REVISE/HOLD, not: ______________________

**Onay imzası:** Baş Mimar — ______________________ · Tarih: ____________

---

## 7. Veri Uygulamasına Geçiş için GO/NO-GO Koşulları

**GO için gerekli koşullar (hepsi birlikte):**

1. **Karar formlarının doluluğu:** Tur 1–4 kararları kayıtlı (APPROVE/REJECT/HOLD/REVISE); HOLD/REJECT alanlar `unclassified`/`unspecified` güvenli limanıyla belgeli şekilde açık kalır (0'a düşürme zorunluluğu YOK).
2. **R-GE kararı:** A, B veya C'den biri **açıkça** seçilmiş. B seçilirse Matasović 2010:46 sayfa doğrulaması yapılmış olmalı; yapılmamışsa B uygulanamaz (A veya C'ye dönülür).
3. **Tek yazıcı ilkesi:** uygulama yalnızca ayrı bir **CONTROLLED IMPLEMENTATION** emriyle, `scripts/build_morphemes_v2.mjs` yeniden üretimiyle yapılır; kanonik JSON'a doğrudan yazım yasaktır.
4. **Kanıt zinciri commit'i:** MSD zincirinin untracked raporları/CSV'leri ve bu paket + doldurulmuş karar formu repoya işlenmiş olmalı (karar izlenebilirliği; mevcut durum C2 engeli).
5. **Kapılar:** uygulama sonrası `npx tsc --noEmit` (0 hata) · `npm run build` · graph/registry ve morfoloji testleri · `npm run validate:data` 36/36 · SHA-256 determinizmi (yeniden koşu == aynı çıktı) · 373 kayıt / 1.435 referans korunumu.

**NO-GO durumları:**

- Karar formu eksik/tutarsız doldurulmuşsa (ör. #6+#7 veya #35+#36 çiftleri bölünmüşse).
- R-GE için doğrulamasız B seçilmişse.
- Uygulama tek yazıcı dışında yapılacaksa (doğrudan JSON düzenlemesi).
- Paralel oturum `morphemes.json`/`morphemes_v2.json` yazım yüzeyinde aktifse (sahiplik kontrolü yapılmadan geçilmez).

**Kapsam dışı (bu GO'ya dahil değildir):** M3 canlı entegrasyonu ayrı ve açık GO ister (mevcut NO-GO aynen yürürlükte — B1/B2/B3/B5/B6 engelleri kapsamaz); `validate:data`'ya V2 şema kapılarının eklenmesi ayrı CONTROLLED IMPLEMENTATION emridir.

---

## Teslimat

Bu rapor dışında hiçbir dosya değiştirilmedi; kanonik JSON, morfem kimlikleri, parser, validator ve MSD-0–6 çıktıları aynen korundu; başka oturumların dosyalarına dokunulmadı; commit/push yapılmadı. Rapor untracked bırakıldı.

**39 kaydın tamamı uzman kararına hazırdır — duruyorum. Baş Mimarın açık onayı olmadan veri uygulamasına veya M3 entegrasyonuna geçilmeyecektir.**

---

# EK-2 — 2026-12-25: V2 Eşleşme Doğrulaması, Karar Dağılımı, Doğrulama Eksikleri, Önerilen Karar Sırası ve GO/NO-GO Durumu

**Mod:** STRICT READ-ONLY — yalnızca `public/data/linguistic/morphemes_v2.json` bellek-içi okundu; hiçbir dosya değiştirilmedi, commit/push yok.

## EK-2.1 — 39 Kaydın Tamamının V2 ile Eşleşme Durumu

**Ölçüm sonucu: 39/39 EŞLEŞ; 0 sapma.** V2 dosyası 373 kayıt içerir (358 `M-*` + 15 `PROVISIONAL` — 14 Grup C + R-GE). Karşılaştırılan 24 `M-*` kaydın tamamı ve 15 PROVISIONAL kaydın tamamı matristeki/tablodaki mevcut V2 değerleriyle birebir aynıdır.

| Grup | Kayıt | Aranan V2 değeri (role/autonomy/attachment/wc/dialectScope) | Sonuç |
|---|---:|---|---|
| A — #1–11 | 11 | `unclassified/unknown/suffix/—/both` (11/11 aynı) | **11/11 EŞLEŞ** |
| B önek — #12–17 | 6 | `unclassified/unknown/prefix/—/unspecified` | **6/6 EŞLEŞ** |
| B sonek — #18–19 | 2 | `unclassified/unknown/suffix/—/unspecified` | **2/2 EŞLEŞ** |
| C — #20–33 | 14 | `id:null`, `PROVISIONAL:R-*`, `expertApproval:PENDING`, `unclassified/unknown/<attach>/<wc|—>/unspecified` | **14/14 EŞLEŞ** |
| D — #34–38 | 5 | M-GHE `suffix/—/both` · M-SH1ON `suffix/—/adyghe` · M-F1EN `suffix/—/kabardian` · M-ZEKHE, M-ZEPY `prefix/—/kabardian` | **5/5 EŞLEŞ** |
| E — #39 R-GE | 1 | `id:null` (TEMPORARY_ALIAS, approval alanı yok), `unclassified/unknown/prefix/—/unspecified` | **EŞLEŞ** |
| **Toplam** | **39** | | **39/39 EŞLEŞ · 0 SAPMA** |

**Grup C wordClass ayrıntısı (bu oturumda canlı okundu, 14/14):** adverb → R-DZHY · pronoun → R-KHET, R-SYD, R-EZY, R-SER, R-ZYR (5) · particle → R-ARY, R-ARA (2) · conjunction → R-AUE · noun → R-SHU · prefix (wc yok) → R-SI, R-UI, R-ZI, R-DI (4). Tamamı `PROVISIONAL:<R-*>` altında, `expertApproval: PENDING`.

**Yorum:** önerilerin hiçbiri V2'ye sızmamıştır — Grup A `unclassified`, Grup B `unspecified`, Grup C `id:null`+`PENDING`, R-GE `TEMPORARY_ALIAS`. Bu, "onaysız öneri yazılmaz" kuralının veride fiilen sağlandığının kanıtıdır.

## EK-2.2 — Uzman Onayı Gerektiren Kararların Son Dağılımı

| Karar birimi | Tur | Kayıt | Karar tipi | Karar seçenekleri |
|---|---|---:|---|---|
| Grup A — türetim sonekleri | Tur 1 | 11 | role+autonomy+wordClass yükseltmesi | A/R/H/V |
| Grup B — common→both (+2 rol rafinmanı) | Tur 2 | 8 | dialectScope + rol | A/R/H/V |
| Grup C — 14 PROPOSED kimlik | Tur 3 | 14 | id ataması + 10 lexical_word + 4 inflectional | A/R/H/V |
| ↳ C alt-grubu: 10 serbest işlev sözcüğü | (Tur 3) | 10 | lexical_word/free/free | (Tur 3 içinde) |
| ↳ C alt-grubu: 4 iyelik öneki | (Tur 3-rol) | 4 | inflectional rafinmanı | ayrık da kararlanabilir |
| Grup D4a — M-GHE kuramsal rolü | Tur 4a | 1 | lexical_root / derivational / HOLD | üç seçenek |
| Grup D4b — M-SH1ON + M-F1EN (çift) | Tur 4b | 2 | 4a ile tutarlı aynı seçim | üç seçenek |
| Grup D4c — M-ZEKHE allomorf | Tur 4c | 1 | `зэха-` inferred kabulü | A/R/H |
| Grup D4d — M-ZEPY allomorf | Tur 4d | 1 | `зэпэ-`/`зэпа-` inferred kabulü | A/R/H |
| Grup E — R-GE nihai kimlik | Tur 5 | 1 | Seçenek A / B / C | Mimar kararı |
| **Toplam** | **9 form satırı** | **39** | | |

**Üç sayım kesişir (dağılım birebir kapanır):**

| Sınıf | Kayıt | Karşılık |
|---|---:|---|
| Toplu karar | **33** | 11 (A) + 8 (B) + 14 (C) — 3 toplu tur (+ 1 rol alt-turu) |
| Bireysel karar | **5** | 3 kuramsal rol (M-GHE, M-SH1ON, M-F1EN) + 2 allomorf (M-ZEKHE, M-ZEPY) — 4 form satırı |
| Mimar kararı | **1** | R-GE (HOLD) |
| **Toplam** | **39** | |

| Karar durumu (matris sınıfı) | Kayıt | Not |
|---|---:|---|
| KEEP önerisi | **33** | 11 + 8 + 14 = 33 birebir korunur; APPROVE halinde onaylanmış veri değişikliğine dönüşür (henüz uygulanmadı) |
| REVIEW | **5** | iç kanıt tek başına yeterli değil (3 kuramsal + 2 allomorf) |
| HOLD | **1** | R-GE — bibliyografik önkoşullu |

| Kanıt sınıfı | Kayıt |
|---|---:|
| İç kanıt tutarlı (alan değeri: function/equivalent/type/attachment) | 34 |
| Kuramsal belirsizlik | 3 |
| Allomorf alt alanı belirsiz | 2 |
| Kimlik kararı bekleyen | 1 |
| **Bibliyografik doğrulaması yok (UNVERIFIED)** | **39/39** |

## EK-2.3 — Bibliyografik Doğrulama Eksikleri (özet)

| Kaynak | Etkilenen kayıt | Durum | Doğrulanırsa ne değişir |
|---|---|---|---|
| Urusov 1980, Bölüm 4 | Grup B (8) | claimed · sayfa/bölüm teyidi yok | `both` kararının dış teyidi — karar beklenmez, güven artar |
| **Matasović 2010: 46** | M-GA (R-GE Seçenek B) | claimed · sayfa içeriği doğrulanmadı | **önkoşul:** doğrulanmadan R-GE → M-GA birleştirmesi uygulanamaz |
| amaltus-morf | M-ZEKHE, M-ZEPY | claimed · sözlük sayfası doğrulanmadı | allomorf `inferred` → `attested` yükseltilebilir |
| (kaynak yok) | Grup A (11), Grup C (14), M-GHE/M-SH1ON/M-F1EN (3) | yapılandırılmış dış kaynak hiç yok | değişmez — bu kararlar iç kanıt + uzman değerlendirmesine dayanır |

Toplam: **39/39 kayıtta `verified_entry`/`verified_page` yok.** Hiçbir APPROVE kararı doğrulama iddiası üretmez; doğrulama turları ayrı iş olarak açık kalır.

## EK-2.4 — Önerilen Uzman Karar Sırası

Sıra, **engel çözme değeri + kanıt kesinliği + bağımlılık** ilkesine göre önerilir:

| Sıra | Tur | Kayıt | Neden bu sırada | Süre/çaba |
|---:|---|---:|---|---|
| 1 | **Tur 3 — Grup C kimlik geçişi** (+ rol rafinmanı) | 14 | Mekanik olarak en güvenli karar (adaylar boş, dış referans 0); M3 engel listesindeki **A1'i** doğrudan çözer; diğer turların önkoşulu değil ama blokaj değeri en yüksek | Tek yanıt (+ istersen 4'lü iyelik ayrı işaret) |
| 2 | **Tur 1 — Grup A türetim sonekleri** | 11 | İç kanıtın en zengin olduğu toplu karar (antonym çifti #6+#7 birlikte); 11 kaydın `unclassified`'dan çıkması en büyük tek veri kazancı | Tek yanıt + satır bazlı wordClass notu |
| 3 | **Tur 2 — Grup B common→both** | 8 | Kanıt yapısı homojen; Urusov atfı claimed olduğu için Tur 1'den sonra; #18–19 rol rafinmanı aynı yanıtta | Tek yanıt |
| 4 | **Tur 4a → 4b — M-GHE ardından M-SH1ON+M-F1EN** | 3 | Kuramsal seçim; 4a verilen yanıt 4b'yi çerçeveler (tutarlılık şartı) — ama iki tur birbirinden bağımsız da kararlanabilir | 2 yanıt (3 seçenekli) |
| 5 | **Tur 4c → 4d — M-ZEKHE, M-ZEPY allomorf** | 2 | Yalnız allomorf alt alanı; `inferred` işaretli taşıma veya HOLD — iki ayrı karar, aynı yapı | 2 yanıt (A/R/H) |
| 6 | **Tur 5 — R-GE** | 1 | Bağımsız ama **koşullu**: Seçenek B Matasović 2010:46 doğrulamasına bağlı; doğrulama oturumu paralel planlanabiliyorsa Tur 5 öne çekilebilir | 1 Mimar kararı (A/B/C) |

**Kritik yollar:** Tur 1–4 kararları M3'ü **doğrudan açmaz** (validate:data ve M3 tasarım belgesi ayrı işlerdir — engel B1–B6); yalnızca A1'i kapatır. R-GE (Tur 5) hariç tüm turlar bağımsız verilebilir; 4b'nin 4a ile **tutarlı** olması şarttır.

**Karar versiyonları / serbestlik:** her toplu turda satır bazlı REVISE/HOLD notu eklenebilir; hiçbir tur diğerinin onayını beklemez.

## EK-2.5 — Veri Uygulaması İçin GO/NO-GO Koşulları (durum göstergeli)

| # | Koşul | Şu anki durum | Kimde |
|---:|---|---|---|
| 1 | Karar formu (§6) dolu — Tur 1–4 kararları kayıtlı; REJECT/HOLD alanları güvenli limanla belgeli | **AÇIK** — bekliyor | Baş Mimar |
| 2 | R-GE için açık karar (A / B / C); B seçildiyse Matasović 2010:46 doğrulaması yapılmış | **AÇIK** — bekliyor | Baş Mimar (+ PDF erişimli Yetkili oturum) |
| 3 | Tek yazıcı ilkesi: uygulama ayrı CONTROLLED IMPLEMENTATION emriyle, `scripts/build_morphemes_v2.mjs` yeniden üretimiyle | **HAZIR DEĞİL** — emir yok | Baş Mimar / yürütücü oturum |
| 4 | Karar izlenebilirliği: MSD zinciri raporları + bu paket + dolu form repoya işlenmiş (untracked-rapor engeli C2) | **AÇIK** — tüm MSD-7 belgeleri untracked | commit yetkisi istenecek |
| 5 | Uygulama kapıları: `npx tsc --noEmit` 0 hata · `npm run build` · graph/registry + morfoloji testleri · `validate:data` 36/36 · SHA-256 determinizmi · 373 kayıt / 1.435 referans korunumu | **TABAN GEÇERLİ** — uygulama sonrası yeniden koşulacak | yürütücü oturum |

**GO kararı şu an verilemez** (koşul 1, 2, 3, 4 açık). Karar formu doldurulup (1–2) ayrı uygulama emri ve commit yetkisi verilirse (3–4) tek yazıcı koşusu ile koşul 5 ölçülerek uygulanır.

**NO-GO durumları (yürürlükte):** eksik/tutarsız form; doğrulamasız R-GE Seçenek B; tek yazıcı dışı doğrudan JSON düzenlemesi; paralel oturumun aynı yazım yüzeyinde aktif olması (sahiplik kontrolü yapılmadan geçilmez).

**Kapsam dışı:** M3 canlı entegrasyonu — ayrı ve açık GO ister (mevcut NO-GO sürer). `validate:data`'ya V2 şema kapıları — ayrı CONTROLLED IMPLEMENTATION emri.

