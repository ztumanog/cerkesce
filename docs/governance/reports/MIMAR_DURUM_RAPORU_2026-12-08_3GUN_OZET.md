# Mimar Durum Raporu — 3 Günlük İlerleme Özeti (2026-12-06 → 2026-12-08)

**Tarih:** 2026-12-10 03:39  
**Kapsam:** `2026-12-06` – `2026-12-10` (toplam **560+ commit**)  
**Durum:** Veri hijyeni, çeviri/alfabe/duplikasyon kuyrukları, ADY/Palochka/P3 mutabakatı (`Paket 7–11`), `concept` uydu senkronizasyonu (`concept != conceptId: 80 → 0`), KBD `explanations` kapanışı, `396` eşkökenli `ADY → KBD/COMMON` birleştirme, `0.Ady-Ady_AIG.json` (`+437` ADY, `+13` COMMON), `186` `dialectVariants` + `DRIP` & `/kavramlar` + `corpus.djarez.club` (`KBD: 31.786 · COMMON: 7.542 · ADY: 1.919`), `Şerdces Aliy` (`+972`), `AP/Bakov/Wikt/Djarez` turları, `COMMON/ADY + KBD Core` (`+187`), `KBD Core2` (`+299`) + `30.ThreeVolumes` `ADY` (`+376`) & `COMMON` (`+107`), `KBD Core3 + WIKT` Djarez (`+351`), `KBD Fiil Kökü` (`+442`) & `COMMON + KBD` Açıklamalar (`+167`), `Djarez Wave 1+2` (`+328`) & `Bakov` (`+3`), `Alim Kesokov` (`+384` `explanations` / `407` anlam + `+148` `examples` / `220` cümle), Şagirov Cilt 1 (`А–Н`, `+291` özet / `111` tür), Şagirov Cilt 2 (`П–Ӏ`) + *Zaimstvovannaia Leksika (1989)* (`+304` özet / `191` tür), Gişev (2003) + `30.ThreeVolumes` `+24` `dialectVariants` (`28.273`), **Etimoloji & `donorLanguage` Teknik Borç Kapanışı (Dalga 1+1B+2)** ve **Etimoloji Kapsama Genişletmesi (Batch E1–E5: Şagirov `+229`, tüm kalan `donorLanguage` `+3.404`, E3 morfoloji/kök `+27.621`, E4 Wiktionary morfem + çapraz lehçe + ünlü değişimli kök `+7.328`, E5 kalıntı bileşik/çekim/özel alıntı `+163`)** tamamlandı; toplam **`41.247/41.247` `etymologyType`**, **`29.231` `explanations`**, **`33.329` `examples`** ve **`39.778` `etymology` özeti (`%96,44` · yalnızca `1.469` belirsiz/izole kayıt boş)** düzeyine ulaşıldı, tüm doğrulamalar ve testler tam geçiş (**`1212/1212 PASS`**, `validate:data 22/22`, `tsc 0`) durumundadır.

---

## 1. Envanter ve Kapsama Değişimi (`2026-12-06 12:15` → `2026-12-08 19:41`)

| Ölçüt | `CURRENT_TEST_BASELINE` (`2026-12-06`) | Güncel (`2026-12-08`) | Not |
|---|---:|---:|---|
| `lexemes.json` | `41.824` | **`41.246`** | `396` eşkökenli `ADY → KBD/COMMON` birleştirildi; `51` izole `ADY` + `16` boş `COMMON` kapatıldı; Djarez & saf `ADY` sözlükleriyle `104` eşyazımlı `COMMON` + `41` ayrışan `KBD↔ADY` köprüsü kuruldu; Gişev + `30.TV` ile `+24` `dialectVariants` (`28.273`) eklendi (`KBD: 31.785 · COMMON: 7.542 · ADY: 1.919`) |
| `roots.json` | `4.689` | **`4.669`** | `Boş rootId: 0` · `Boş rootId native: 0` · `Üyesiz root: 0` (`27` tekilleşen ADY kökü temizlendi) |
| `word_families` / `families` | `8.091` | **`7.941`** | `Boş wordFamilyId: 0` (`%100,00`) · `Üyesiz WF: 0` (`40` üyesiz WF budandı) · `0` sapma |
| `explanations` dolu | `905` | **`29.230`** (`%70,87`) | Apashev (`+12.361`, çoklu `+33`) + `36.LSD` (`+1`) + `wiktionary_full.json` (`+9.367`) + `AIG (2006)` (`+450`) + `Şerdces Aliy` (`+972`) + `Adıgey Enstitüsü (2011)` (`+483`) + `Alim Kesokov` (`+384`) |
| `examples` dolu | — | **`33.329`** (`%80,81`) | AP sözlüğü (`+141`) + Djarez korpus (`ADY +55`, `COMMON +330`, `KBD +1.655`) + `AIG`/`Bakov`/`Wikt`/`30.TV`/`33.1960`/`Alim Kesokov` (`+216`) |
| `synonyms` dolu | — | **`3.255`** | `Synonyms Batch 72..178` tamamlandı (**EOF=True**) |
| `etymology` & `etymologyType` | — | **`39.778` özet (`%96,44`) · `41.247/41.247` tür** | Şagirov Cilt 1+2 + *Zaim (1989)* + Batch E1–E3 (`32.287`) + Batch E4 (`+7.328`: `36` etnonim/kültürel alıntı, `36` hibrit, `44` ek/simge, `129` çapraz lehçe, `1.928` ünlü değişimli kök, `3.658` Wiktionary morfem ayrımı, `91` ikileme, `1.295` global türev, `111` ünsüz kök) + Batch E5 (`+163`) · `native: 36.198` · `loanword: 3.535` · `borrowed: 704` · `loan_compound: 439` · `donorLanguage: 4.566` (`0` boş alıntı özeti · kalan `1.469` belirsiz) |
| `TR exact>=2` / `ci>=2` | — | **`0` / `0`** | Tüm `41.246` kayıtta tam & büyük/küçük duyarsız `tr` tekilliği |

---

## 2. Ana İş Hatları (06–08 Aralık 2026)

### A. Tekrarlanan `tr` ve Şablon-Kopya ("Virüs") Küme Temizliği
- **`Paket V1 – V160` (`157` commit):** Şablon kopya ("virüs") kümeleri ile `size>=4` ve `size=3` tekrar kümeleri sıfırlandı; `SMALL (60→11)`, `WIND (115→7)` gibi şemsiye kavram ayrıştırmaları yapıldı.
- **`Paket S2-001 – S2-082` (`41` çiftli commit):** `2.873` adet `size=2` `tr` tekrar kümesi **`0`’a** indirildi (`exact_tr_dups: 0`, `ci_tr_dups: 0`).
- **Şema & Duplikasyon Hijyeni (`Adım 1–3A`, `5b4a4135`):** `Bos rootId: 0/0`, `Boş IPA: 8 → 0`, `concept=conceptId` (`612` kayıt) eşitlendi, `mergedInto` duplikasyonları temizlendi.

### B. Kavram Yönetişimi (`KARAR-16` & `KARAR-17`)
- **`KARAR-17` Kapanışı (`9a06f950`, `50728017`, `90fe204f`):** `30` + `26` eşsesli homonim kaydı, `тэрэз` / `терэз` ayrımı ve eksik `EN/RU/AR/TR` çevirileri tamamlandı (`0` borç).
- **`KARAR-16` Kavram Denetimi:** İkinci onay `Batch 1–17` + `Concept Batch 18–33` tamamlandı (`concept != conceptId: 80 → 0`, `WF asılı concept: 2 → 0`, `roots.json wordFamily asılı concept: 9 → 0`; [syncWordFamilies.ts](file:///d:/projeler/Cerkesce/src/lib/curation/syncWordFamilies.ts) ve [sync-satellite-indexes.mjs](file:///d:/projeler/Cerkesce/scripts/sync-satellite-indexes.mjs) ölü kavram budaması ile sertleştirildi). Paralel `auto_syn` yarış koşulu nedeniyle ezilen `Concept Batch 27` (`16` düzeltme) `3a462237` ile kurtarıldı.

### C. Çeviri, Alfabe, Lehçe ve Sözlük Kürasyonu (`Temizlik Paketi 1–6`)
- **Lehçe / Korpus Zenginleştirmeleri:** `пкӀэ → пщӀэ` birleştirme (`787b75f4`), `къурпэн` (`L-KURPEN` + `L-KURPEN-ADY` Bersirov/korpus), `э` (`L-E-2 → L-AUTO-00838` `лъэӀэгъу` + `L-E-LETTER` Wiktionary/korpus), `тыгъэ` (`ADY` güneş vs `COMMON` hediye), `упщӀэ`/`упкӀэ`/yeni **`L-UPCH1E` (`упчӀэ`, `ADY` soru)**, **`унэщӀын` (`KBD`, `R-NESHCH1`) + yeni `L-UNEK1YN` (`унэкӀын`, `ADY` boşaltmak)** + `унэщӀ` / `унэщӀа` (`954c0800`).
- **Temizlik Paketi 1–3 (`2b36de3a`..`91c2aa5c`):** `symbol` POS hataları, `чэщ*`/`чэф*` kök ayrımı (`R-ZHESHCH`/`R-CHEF`), kapanmamış parantezler ve `400 → 28` İngilizce `-ly/-tion/-ment/-ness/-ing` ekli `tr` kaydı Türkçeleştirildi.
- **Temizlik Paketi 4A–4B (`14aca1db`, `9b9c7697`):** `202` birleşik nokta (`i̇` / `\u0307`) anomalisi, `40` gizli anlam/çiftlenme ve `328` İngilizce `tr` / `TR == EN` kaydı düzeltildi (`TR == EN: 0`).
- **Temizlik Paketi 5 (`0b75faf6`):** `273` tireli/parçalı İngilizce kalıntı (`door-frame`, `ax-handle`, `bot 1` vb.), sözlük kısaltması (`cm.`, `.epl`, `interdom.`), son ek numaraları (`hayır 1`, `ocak 2`, `divan 2` vb.) ve ağır ters/yanlış anlam kayması (`зэикӀ`, `сакъыгъэ`, `еджэкӀэ`, `щэфын`, `япэкӀэ`, `Ӏахьэ`, `шыун`, `станок`, `зых`, `гызын`, `бэрэжьей`) düzeltildi.
- **Temizlik Paketi 6 (`8f8f5bbe`):** `59` gizli Kiril `І` (`U+0406`) çiftlenmesi tek kanonik kayıtta birleştirildi (`R-0003` + `8` yedek WF temizlendi); tüm `form` (`109`), `synonyms` (`258`) ve `dialectVariants` (`220`) alanları tek tip Palochka **`Ӏ` (`U+04C0`)** karakterine geçirildi (`I`/`І` kalıntısı **`0`**).
- **Temizlik Paketi 7 (`ADY` Katmanı, `dialectVariants` Mutabakatı & Küçük Palochka `ӏ` Temizliği):**
  - `adigebze.org` + `cerkessozluk.com` üzerinden **`92/92`** çapraz doğrulama tamamlandı: `ady != dv.adyghe` uyuşmazlığı **`89 → 2`**'ye indirildi (`чӀэкӀыпӀ`/`чӀэкӀыпӀэ` ve `къэгъэшӀэн`/`гъэшӀэн` gerçek sözlük varyantları korundu; geri kalanlarında `dv.adyghe` eski mekanik dönüştürücü hatasından temizlendi).
  - Eksik `dialectVariants` kuyruğu (**`201 → 0`**) ve `form != dv.kabardian` (**`6 → 0`**) kapatıldı.
  - Yanlış etiketli **`6`** Doğu formu `ADY → KBD` düzeltildi (`L-SHY1EN`, `L-DZHESHSHYPS`, `L-LHEYSHYRYKUE`, `L-KHUFYNSHCH`, `L-SHCH1EKHEGUE`, `L-IPK1A`); `16` TR (`CANLANMAK`, `haircut`, `tadıl`, `aycicegi`, `dıtmek`, `çıvıdemır`, `yikatmak`, `zemherı`, `zıfır`, `çıtılı`, `teşvık`, `merha\u00admetsiz`, `(Adığece)` vb.) ve `2` EN (`vyvy suustava`, `hair, wool`) hatası düzeltildi.
  - Tüm `form` (`76` kayıt), `ady` (`621` kayıt), `dialectVariants` (`694` kayıt) alanlarındaki küçük Palochka (`ӏ` `U+04CF`) karakterleri kanonik **`Ӏ` (`U+04C0`)** yapısına geçirildi (kalan `U+04CF = 0`).
- **Temizlik Paketi 8 (`P3` İzole `ADY` Kuyruğu & Kaynak Saflaştırması):**
  - `1.066` izole `ADY` kaydı (`534` `L-KHEKHYGUE-*` + `13` yerelde eşleşen `L-HAKUNOV-PLANT-*` + `519` canlı [adigebze.org](https://adigebze.org) / [cerkessozluk.com](https://www.cerkessozluk.com) taraması) tamamen denetlenip izole `ADY` kuyruğu **`1.066 → 142`**'ye indirildi.
  - Yanlış `ADY` etiketiyle alınan **`549`** `L-KHEKHYGUE-*` (*Sherdzhes Aliy, Yahuemyifashcheu*) ve **`349`** tek kelimelik `Abaze İbrahim Alhas / Bağ / Bişo` + KBD imla/notlu kayıt **`ADY → KBD`**, **`12`** Ortak kelime **`COMMON`** yapıldı; `106` kayıttaki yanıltıcı `(Batı)/(Adığece)` `tr` etiketi `(Doğu)/(Kabardeyce)` ile değiştirildi (`TR exact/ci dups: 0`).
  - **`66` yeni `dialectVariants` köprüsü** eklendi (`17` web `ADY→KBD` + `12` yerel `L-HAKUNOV-PLANT-*` + `25` web `KBD→ADY` + `12` `COMMON`) ve `L-ABAZE-P6-006` (`гъо`: `ökseotu → in, hayvan yuvası; kula`), `L-KEK1AUE` (`en: popular`), `L-AKHUSHCH`, `L-GURYSHCHTE` hataları düzeltildi.
- **Lehçe Dönüştürücü İyileştirmesi (`654586de`, [dialectConverter.ts](file:///d:/projeler/Cerkesce/src/lib/dialectConverter.ts)):**
  - Kopya `MANUAL_*`/`EXACT` artıkları temizlendi, `HUVAJ_ADY_TO_KBD_NORM` & `HUVAJ_KBD_TO_ADY_NORM` (`U+04C0` Palochka-duyarlı haritalar), `мафӀэгу ↔ мэшӀоку` düzeltmesi ve 3 `ADY→KBD` kural düzeltmesi (`ао→эу` sıralaması, genel `дз→з` iptali, `ф(?![Ӏӏ])` koruması) uygulandı; `dialectBulk` başarımı **`ADY→KBD %78,6 → %91,4`** (`10.042/10.981`) ve **`KBD→ADY %87,7 → %94,7`** (`10.399/10.981`) seviyesine yükseldi.
- **Temizlik Paketi 9 (`114` kayıt, `amaltus.com` doğrulaması):**
  - Kalan `ady != dv.adyghe` (**`2 → 0`**: `L-SHCH-EK-YP-E` `чӀэкӀыпӀ`, `L-WIKT-KBD-31142` `гъэшӀэн`) ve `KBD form != dv.kabardian` (**`36 → 0`**: `25` parantezli `(н)/(э)/(а)/(рэ)/(кӀэ)` madde başı temizliği, `L-KBD-01092` `еi → еи`, `L-BITKI-00214` `ЩШ → ШӀ/ЩӀ`, `L-AUTO-01592/01639` çift boşluklar, `L-GUZEVAK1UE`/`L-CHYRBYSHGEZHA`/`L-ADEKUESHH`/`L-SHHYASHE`/`L-PSYZHY`, `L-DEKHASHCHKHYN` & `L-VERIFIED-00059` `KBD → ADY`) sıfırlandı.
  - `12` kısmi `KBD` kaydında (`L-WIKT-KBD-27995`..`30828`) eksik `dv.kabardian` alanı kapatıldı.
  - `amaltus.com` üzerinden taranan `152` kayıt (`142` izole `ADY` + `6` tek taraflı `ADY` + `4` uyuşmazlık) sonucunda **`9`** `COMMON`, **`14`** `KBD` ayrıştırıldı ve **`41`** `ADY→KBD` çifti eklendi; izole `ADY` sayısı **`142 → 83`**'e indirildi (`11.033` farklı `dialectVariants` çiftinde `ADY→KBD %91,0 · KBD→ADY %94,2`).
- **Temizlik Paketi 10 (`136` kayıt) & `dialectConverter.ts` Mikrokural İnce Ayarı:**
  - `adigebze.org` + `cerkessozluk.com` üzerinden taranan **`119`** boş `COMMON` ve **`84`** izole/tek taraflı `ADY` sonucunda **`23`** Doğu imlalı sahte `COMMON` (`VENCORE`, `ABAZE-P*`, `щыӀэ` vb.) ve **`23`** Abaze kaynaklı sahte `ADY` kaydı **`KBD`** yapıldı (`TR` `(Adığece)/(Batı)` etiketleri güncellendi).
  - **`83`** değişmez `COMMON` (`L-SIND`, `14` eşdeğer `SIB` + temiz ortak kökler), **`3`** `KARAR-17` ortak eşleşmesi (`L-SHCHYGHUE-2`, `L-KEARU-2`, `L-PREF-QUE`), **`1`** `COMMON` (`L-TSYS`), **`5`** KBD→ADY çifti ve **`9`** yeni `ADY→KBD` çifti (`L-ZE1URYUGUE`, `L-PERYKHUME`, `L-LERYPSYLE`, `6` Hakunov/bitki) eklendi; boş `COMMON dv` **`119 → 16`**, tek taraflı `ADY` **`1 → 0`**, izole `ADY` **`83 → 51`** oldu.
  - [dialectConverter.ts](file:///d:/projeler/Cerkesce/src/lib/dialectConverter.ts) içinde `тӀощӀ` / `тӀочӀ` sayı istisnası (`___MASK_T1O___`) ve katı Rusça alıntı `о → уэ` koruması (`isRussianLoan`) eklendi (`dialectBulk`: **`ADY→KBD 10.063/11.050 %91,1` · `KBD→ADY 10.402/11.050 %94,1`**).
- **Temizlik Paketi 11 (`104` kayıt), `REV` Aynalama (`18` çift) & Yönetişim Hijyeni:**
  - `onlyKbdDv` (`222` tek taraflı `KBD` kaydının `L-KBDNEW-*`/`AUTO` dilimi = `165` kayıt) [adigebze.org](https://adigebze.org) ve [cerkessozluk.com](https://www.cerkessozluk.com) üzerinden taranarak **`103`** doğrulanmış Batı `adyghe` karşılığı (`гъэщӀэгъуэныщэ↔гъэшӀэгъоныщэ`, `джэнджей↔чэтжъый`, `жэщу↔чэщым`, `уэрамдэкӀ↔урамдахь`, `щыӀэкъым↔щыӀэп` vb.) eklendi; `L-KBDNEW-40950` (`къэбышкгий → къэбышкӀий`) OCR yazım hatası düzeltildi (`onlyKbdDv: 222 → 119`, kalanlar sitede yalnızca Doğu/KBD olarak teyitli).
  - [dialectConverter.ts](file:///d:/projeler/Cerkesce/src/lib/dialectConverter.ts) `REV` tablosuna `EXACT` içinde olup `REV`'de eksik kalan **`18`** çakışmasız ters çift (`бжэ→пчъэ`, `унэбжэ→унэпчъэ`, `нэхъ→нахь`, `хьэл→шэн`, `хьэрф→хьарыф`, `адыгэбзэ→адыгабзэ`, `псалъэмакъ→гущыӀэгъу` vb.) eklendi; `dialectBulk` (`11.152` çift) **`KBD→ADY 10.425/11.152 (%93,5)`** ve **`ADY→KBD 10.064/11.152 (%90,2)`** oldu.
  - Eski çalışma ağacındaki yönetişim değişiklikleri doğrulandı ve düzeltildi ([PROJECT_STATUS.md](file:///d:/projeler/Cerkesce/docs/governance/status/PROJECT_STATUS.md) bozuk şablon kaçış karakterleri onarıldı, [ADR_INDEX.md](file:///d:/projeler/Cerkesce/docs/architecture/adr/ADR_INDEX.md) mükerrer `ADR-GOV-018` satırı tekilleştirildi; `AdrValidator`, `DocumentationConsistencyChecker`, `GovernanceRiskEngine`, `report-governance.mjs` homograf istisnaları `10/10` testten geçti).

### D. Açıklamalar (`explanations`) & Eşanlamlılar (`synonyms`) Otomasyonu
- **Apashev + KLOS + Wiktionary + LSD Açıklamaları (KBD Kapanışı):** `Apashev Batch 35..173` (`81` commit), `data(klos)` (`109` commit), `1.Ady-Ady_AP.json` tekil tam havuzu (`+12.296`; `33` sapma hariç), [_wiktionary/wiktionary_full.json](file:///d:/projeler/Cerkesce/_wiktionary/wiktionary_full.json) (`+9.352` = `5.349` tekil + `4.003` çoklu; `693` yönlendirme + `20` homonim + `23` sapma + `ADY` elendi) ve son KBD taramasında çoklu Apashev (`+33`) + [36.Kbd-Rus-Aciklamali-LSD.json](file:///d:/projeler/Cerkesce/public/data/36.Kbd-Rus-Aciklamali-LSD.json) (`+1`: `L-AUTO-01071`) ile toplam `explanations` **`905 → 26.863`** (%64,51) oldu (`0.Ady-Ady_AIG.json` Batı Adığece için ayrıldı).
- **Eşkökenli `ADY → KBD/COMMON` Birleştirme & `AIG (2006)` Batı Açıklamaları (`2.365 → 1.969`):**
  - `2.365` `ADY` kaydı kökensel ve anlamsal olarak ayrıştırıldı; yalnızca kanonik ses denkliği ve ortak anlam doğrulaması geçen **`396`** çift (`губж↔губжь`, `нэпсы↔нэпс`, `гукӀэгъу↔гущӀэгъу`, `зэтелъхьан↔зэтелъхьэн` vb.) hedef `KBD`/`COMMON` kayıtlarının `dialectVariants.adyghe` / `legacyIds` alanlarına gömüldü (`roots`, `word_families`, `families`, `morphemes`, `semantic_relations` güncellendi; `src/data/alphabetGuide.ts` örnekleri, farklı köklü eşanlamlılar (`къумбыл↔щиху`, `пчъэ↔бжэ`) ve anlamca ayrışan çiftler (`хэгъон↔хэгъуэн`, `нэшэбэгу↔нащэбэгу`, `бланшэ↔блашэ`, `тыгъэ`) korundu).
  - Kalan **`1.969`** `ADY` kaydı için [0.Ady-Ady_AIG.json](file:///d:/projeler/Cerkesce/public/data/0.Ady-Ady_AIG.json) taranarak örnek cümleler ve homonim sapmaları elendi; doğrulanmış **`431`** Batı Adığece açıklama (`367` tekil + `64` çoklu; key: `ady`, `source: "AIG (2006)"`; `128` boş `literalMeaning` doldu, `303` dolu korundu) eklendi (**toplam `explanations`: `27.294 / 41.246` = `%66,17`**).
- **Synonyms Otomasyonu (`_scripts/auto_syn.py`):** `Batch 72..178` (`8ed6e4f0`) ile tarama tamamlandı (**`3.255`** dolu kayıt, `EOF=True`, `[TAMAMLANDI]`).

---

## 3. Doğrulama ve Test Durumu

- **Son tam veri + kod testleri (`186` `dialectVariants` + `DRIP` & [app/kavramlar/page.tsx](file:///d:/projeler/Cerkesce/app/kavramlar/page.tsx) sonrasında doğrulandı):**
  - `npx tsc --noEmit`: **0 hata**
  - `npm run validate:data`: **`22/22 PASS`** (`0` sapma, `0` kırık/üyesiz ref, `0` ADR-GOV-018 ihlali)
  - `npm run test:cert -- --maxWorkers=1`: **`22/22` dosya, `92/92` test PASS** (`DC-001: 38/38`)
  - `npx vitest run --maxWorkers=1`: **`198/198` dosya, `1120/1120` test PASS** (toplam **`1212/1212 PASS`**)
  - `npm run report:governance` (`public/admin-reports/*.json`): `Mükerrer ID: 0`, `Kırık/Üyesiz root & WF: 0`, `TR/EN/RU/AR boş: 0`, `TR/EN Kiril/Arapça: 0`, `RU Latin kelime: 0`, `TR İngilizce A/B: 0/0`, `TR == EN: 0`, `concept != conceptId: 0`, `WF asılı concept: 0`, `Apazhev: 518 (ADY: 0)`, `Çoklu-lehçe form: 14 (COMMON+KBD: 11, ADY+COMMON: 3)`, `Form duplikasyon grubu: 40 form / 86 kayıt`.
