# KARAR-17 — Homonim Maddelerin Ayrıştırılması (Apashev Kürasyon Serisi)

Tarih: 04.12.2026
Durum: Taslak — kullanıcı onaylı, mimar onayı bekliyor
Bağlam: Apashev literal kürasyon serisi (Batch 25'te ilk uygulama)

## Karar

Apashev 2008 maddesinde homonim içeren kayıtlara **yalnız concept'iyle eşleşen
homonimin tanımları** yazılır. Diğer homonimler **ayrı lexeme kayıtları** olarak
açılır (mevcut numaralandırma konvansiyonu: `L-ASHCH-2`, `L-KHUN-3`, `L-TKHE2`).

## Gerekçe

1. Concept sistemi SSOT katmanıdır; validate conceptId/rootId tutarlılığını
   denetler. CANIDAE etiketli kayda arpa tanımı girmesi concept aramasını ve
   kürasyon kalitesini bozar (ör. BARLEY araması köpek kaydına düşer).
2. Apashev sözlüğü homonimleri tek maddede birleştirir; `/.../` tanım çıkışı
   tüm homonimlerin tanımlarını birlikte getirir — aktarım sırasında ayrım
   yapılmazsa kavram kirliliği kaçınılmazdır.
3. Kod tabanında homonim ayrı kayıt emsali zaten vardır (`-2`/`-3` sonekli
   kayıtlar).

## Uygulama (Batch 25 örnekleri)

| Kayıt | Form | Concept | Apashev tanımı | Yazılan | Hariç tutulan |
|---|---|---|---|---|---|
| L-KHHE | хьэ | DOG (CANIDAE) | 3 | 2 (köpek, köpek maması) | arpa — homonim II |
| L-SHKHEN | шхэн | EAT | 3 | 1 (yemek) | alçı — II, kaşınma — III |

## Yaz Betiği Kuralı

- Doğrulama Apashev maddesinin **tüm** `/.../` tanımlarıyla yapılır
  (toplam sayı + KISA birebir eşleşme) — kaynak içeriğin değişmediği garanti edilir.
- Yazım **yalnız seçili indekslerle** yapılır (`secim` alanı; `None` = tümü).
- Filtre kararı dry-run tablosu üzerinde kullanıcı tarafından verilir.

## Homonim Kayıt Kuyruğu — KAPANDI (2026-12-05/06)

Kuyruğun 30 girdisinin tamamı işlendi (commit `b5676c8e`): 26 yeni homonim kaydı
açıldı, paralel oturumun açtığı 3 kayda (L-KHHE-2, L-SHCHYGHUE-2, L-KEARU-2)
Apashev tanım dolgusu yapıldı, 1 mevcut kayıt (L-MYSYRDZHED, мысырджэд)
açıklamalandı. Tüm tanımlar Apashev 2008'de birebir doğrulandı (KLOS disiplini).

**Açılan kayıtlar:** L-KHHE-2 (arpa/BARLEY) · L-SHKHEN-2 (alçı/PLASTER) ·
L-SHKHEN-3 (kaşınmak/SCRATCH) · L-LHEPQU-3 (tür/SPECIES) · L-LHEPQU-4
(partikül/PARTICLE) · L-K1ESH1-2 (kadın giysisi/CLOTHING) · L-DUNEY-2
(pekiştirme partikülü/PARTICLE) · L-SHHYEPS-2 (akılsız kişi/FOOL) · L-QUE-2
(ovrag/DEEP_RAVINE) · L-PREF-QUE (fiil öneki/VERBAL_PREFIX) · L-DAUE-2
(tartışma/ARGUMENT) · L-SHCHYGHUE-2 (zaman/TIME) · L-SHYR-2 (ses/SOUND) ·
L-SHCHYSHCH-2 (ses sözcüğü/SOUND_IMITATION) · L-XUEY-2 (orman açıklığı/SPACE) ·
L-KEARU-2 (ordu/ARMY) · L-BE-1 (çok/MANY) · L-ZEI-2 (bağlaç/CONJUNCTION) ·
L-GUP-2 (selamlaşma/GREETING) · L-NES-2 (uygun/SUITABLE) · L-LEY-2
(acımasız/CRUELTY) · L-EUEN-2 (bitmek/SPROUT) · L-TYN-3 (radyo/RADIO) ·
L-LHABZHE-2 (mülk/PROPERTY) · L-SHU-2 (iplik/THREAD) · L-SHU-3 (kuş
sesi/SOUND) · L-BZADZHE-2 (larva/LARVA) · L-DAMYGHE-2 (gümüş/SILVER) ·
L-UASE-2 (калым/DOWRY) · L-MYSYRDZHED (mevcut, açıklamalandı).

**Concept yaklaşıkları (GOV ikinci onayı bekler — registry eksikleri):**
L-SHKHEN-3 SCRATCH (kaşınmak; ITCH yok) · L-XUEY-2 SPACE (orman açıklığı;
CLEARING/GLADE yok) · L-UASE-2 DOWRY (калым; BRIDE_PRICE yok) · L-LEY-2
CRUELTY (CRUEL yok).

**Not:** Kuyruk dokümanındaki `гуп` tanımında yazım hatası vardı (гупум →
Apashev'te `гупым`); betik Apashev birebir doğrulamasıyla düzeltti.

**Batch 35 (2026-12-06, commit `b7b1b05d`):** literal serisi tek-tanımlı
adaylarla devam etti (20 kayıt, 20 açıklama) — kuyruk formları aday havuzundan
hariç tutuldu, filtre/HOLD oluşmadı. Yeni concept notları (KARAR-16 ikinci onayı
bekler): L-NA (CONE→SURPRISE?), L-GHUNEGHUU (HOUSEWIFE→NEAR?), L-BZADZHAGHE
(LOVE→WICKED?), L-MYKHUMI (SPARE→HOPELESS?), L-K1UER (GO→HERD?).

**Batch 36 (2026-12-06, commit `9a06f950` içinde):** 20 tek-tanımlı kayıt daha
(L-TEMEM … L-TYGHE). Yeni concept notları (KARAR-16 ikinci onayı bekler):
L-PSYF (MIND→WET? — tanım: ıslak/sulu), L-TEREZ (CORRECT→SCALE? — tanım: terazi),
L-ILHHEN (LEG_FOOT→PUT_IN? — tanım: içine koymak), L-XUEMYDEU (NOT→DIFFERENT?),
L-IPKE (BASIS→ACCORDING_TO? — tanım: -e göre), L-SHCHHEZH (SELF→ANYONE?).

**Concept düzeltme kuyruğu KAPANDI (2026-12-06, Amaltus KR-40k teyitli + kullanıcı
native speaker onayı; toplam 23 düzeltme + 5 yeni kavram):** Batch 1 (`054066ff`):
псыф `MIND→WET`, илъхьэн `LEG_FOOT→PUT`, хуэмыдэу `NOT→DIFFERENT`. Batch 2
(`7527ce05` içinde): фае `FOR→PALE` (бледный — "beyaz" değil "solgun"), дауэ
`MORNING→HOW`, щыгъуэ `TIME→MOURNING`, мысыр `MAN→EGYPTIAN`, зэран
`LOVE→DAMAGE` (вред — eski "ayrı/farklı" notu yanlıştı), уеблэмэ
`WATER_SNAKE→EVEN`, теплъэ `WAIT→APPEARANCE`, къабзэ `BOS→CLEAN`, къалэн
`CITY→DUTY`, щапхъэ `PLANT_KINGDOM→MEASURE`, хъумэ `SPARE→IF`, на
`CONE→SURPRISE`, гъунэгъуу `HOUSEWIFE→NEARBY`, бзаджагъэ `LOVE→CUNNING`,
мыхъуми `SPARE→AT_LEAST`, кӀуэр `GO→TROT`, ипкъ `BASIS→ACCORDING_TO`, щхьэж
`SELF→EVERY`, L-XUEY-2 `SPACE→CLEARING`, L-LEY-2 `CRUELTY→INJUSTICE`. Kalan
yaklaşıklar teyitli: шхэн III `SCRATCH` (чесаться), уасэ II `DOWRY` (калым),
L-TEREZ `CORRECT` (тэрэз I см. тэмэм). concept-tr.json'ye eklenen kavramlar:
`HOW`, `MOURNING`, `AT_LEAST`, `ACCORDING_TO`, `CLEARING` (teyit aracı:
`_scripts/Almatus_Sozlukleri.py` — AJAX ucundan 9 Amaltus sözlüğü + yerel sorgu).

**Batch 3 (2026-12-06, commit `657eb1b2` — Batch 37 konsept notları, Amaltus
teyitli):** сымэ `FALL_ILL→AND_OTHERS` (и другие), из `ANTONYM→FULL` (полный),
дэтхэнэри `WRITE→EVERY` (каждый), ещанэ `GRANDMOTHER→THIRD` (третий),
хущхъуэ `BLUE→MEDICINE` (лекарство), зыбжанэ `GRANDMOTHER→SEVERAL`
(несколько), гъэр `YEAR→PRISONER` (пленник), лъапсэ `ROOT_FOUNDATION→HOMESTEAD`
(усадьба). Yeni kavramlar: `AND_OTHERS`, `THIRD`, `SEVERAL`, `HOMESTEAD`.
Batch 37'de ayrıca yeni homonim kaydı: **L-KEEDZHEN-2** (къеджэн II, `READ` —
parent L-KEEDZHEN `CALL`/позвать doğru kaldı; Apashev tek tanımı homonim II'ye
aitti).

**Batch 38–40 + Concept Batch 4–6 (2026-12-06, Amaltus on-teyitli seri):**
Batch 38 (`64e69b2d`, 20 kayıt): делагъэ `GREEN→STUPIDITY` (глупость), зинэ
`CONE→ADULTERY` (прелюбодеяние), гъунэ `CALCULATION→EDGE` (край), ерыщу
`COMPASSION→PERSISTENTLY` (упрямо), джанэ `LAKE_POND→SHIRT` (рубашка),
зэзэмызэ `PEACE→SOMETIMES` (иногда), чэнджэщ `CHERRY→ADVICE` (совет),
тепсэлъыхьын `SUITOR→DISCUSS` (обсудить) — Concept Batch 4: `00667743`,
yeni kavramlar `ADVICE`, `DISCUSS`. Batch 39 (`6e8d019c`, 20 kayıt): джафэ
`SKIN→SMOOTH`, ерыскъы `COMPASSION→PROVISIONS`, псыгъуэ `MIND→THIN`, ажал
`BILLY_GOAT→DEATH`, хуэмурэ `MILK→SLOWLY`, къэгъэсэбэпын `SOMURMEK→USE`,
илъэпкъ `MELODY→ALL` (MELODY etiketi yanlış kayittaydı), макъамэ
`KALMYK→MELODY` (мелодия!), нахуэ `NOT→CLEAR`, хъуху `STATE→UNTIL`, сату
`ONE→TRADE`, елъытауэ `LEG_FOOT→RELATIVELY`, егъэлея `BIG_WORK→EXCESSIVE`,
ярэби `WELL→I_WONDER`, къэбэрдей `MAN→KABARDIAN` — Concept Batch 5:
`8a394e84`, yeni kavramlar `UNTIL`, `TRADE`, `RELATIVELY`, `EXCESSIVE`,
`I_WONDER`, `KABARDIAN`. Batch 40 (`93aa9868`, 20 kayıt): напэншэ
`DECEIT→SHAMELESS`, тепщэ `MORNING→MONARCH` (повелитель!), зэтес `WELL→EVEN`,
гъуэгуанэ `GRANDMOTHER→ROAD`, узыншэ `FEELING→HEALTHY`, мыдэ `JOY→HERE`,
гъуанэ `GRANDMOTHER→HOLE` — Concept Batch 6: `35b34912`. Teyitli doğru
etiketler: шэтыр `CADIR` (палатка), хьэжыгъэ `FLOUR` (мука), шынагъэ `FEAR`
(страх), бэнэныгъэ `BATTLE` (бэнэн II бороться).

**Batch 41 + Concept Batch 7 (2026-12-06, `10de05ef`/`47b879e1`, Amaltus
on-teyitli):** жьыбгъэ `EAGLE→WIND` (слабый ветер), мыхъумэ `SPARE→EXCEPT`
(кроме как), зэгъэгъуэтын `JOY→FIND` (найти/овладеть), гъуэзэджэ
`YELLOW→EXCELLENT` (превосходный), пкъыгъуэ `PARTIKUL→OBJECT` (предмет),
нэсауэ `LIMIT→REAL` (настоящий), фалъэ `KITCHEN→CUP` (чаша), насыпыншагъэ
`JOY→MISFORTUNE` (несчастье), зыкъом `LOVE→SEVERAL` (несколько), уэлэхьи
`GRANDMOTHER→I_SWEAR` (ей-богу), еуэри `LONG→SUDDENLY` (взял и). Teyitli
doğru etiketler: зэв `SIKI` (узкий), мес `THERE` (вон). **Seri toplamı
(2026-12-06):** Batch 35–41 = `140` kayıt, KARAR-16 concept = `79` düzeltme +
`17` yeni kavram.

**Batch 42–52 (2026-12-06/07):** seri devam etti — kayıtlar commit geçmişinde
(`data: Apashev Batch N` mesajlarıyla, her biri 20 kayıt + Amaltus on-teyitli
concept notları).

**Batch 53 (2026-12-07):** 20 tek-tanımlı kayıt (L-GHUSHCHE … L-BAZ), 20 açıklama.
Aday taraması `_inceleme/klos_literal_batch53_aday.py` (havuz `16.388`); kuyruk
formu filtresi bu batch'te genişletildi: KARAR-17 30 kuyruk formu **+ тэрэз/къеджэн
parent kayıtları** aday havuzundan hariç tutuldu (L-XUEY/L-KEEDZHEN parent'larına
homonim II tanımı yazılma riski). Yazım `validate:data` PASS. **Yarış notu:**
lexemes.json değişikliği paralel oturumun Paket V65 commit'i (`15f30e85`) içinde
git'e girdi — geçmiş yeniden yazılmaz, kayıt burada tutuldu.

**Batch 53 concept notları (KARAR-16 ikinci onayı bekler — Amaltus on-teyidi
yapılmadan yazıldı, kullanıcı native teyidi bekleniyor):**

| Kayıt | Mevcut | Önerilen | Tanım (Apashev) |
|---|---|---|---|
| L-GHUSHCHE (гъущэ) | FURNITURE | →METAL? | sert, erimeyen (demir) |
| L-IXYN (ихын) | UNDERSTAND | →SPEND_TIME? | zaman geçirmek |
| L-ZEMYSHCHH (зэмыщхь) | CESITLI | →DIFFER? | bir özellikle farklılaşmak (sınırda) |
| L-GHEKHUZHYN (гъэхъужын) | YEAR | →MAKE_OLD? | хъужын causativi |
| L-ETYNYGHE (етыныгъэ) | ATIS | →GIVING? | «vermek»ten isim |
| L-CHENZH (чэнж) | CHERRY | →SHALLOW? | sığ |
| L-PKEYUE (пкъыуэ) | PLANT_JUICE | →DISEASE? | organ tutan hastalık |
| L-KEEGHEKHEIN (къэгъэхъеин) | STIR | →WAKE_UP? | къэхъеин causativi |
| L-PSHCHYMAXUE (пщымахуэ) | HOLIDAY | →HERB_TEA? | çaylık ot |
| L-ABRAGHUE (абрагъуэ) | STONE | →HUGE? | çok büyük |
| L-BZAGUE (бзагуэ) | SPEAK | →MUTE? | dilsiz |
| L-UEXU (уэху) | VALLEY | →INTERJECTION? | ünlem |
| L-EGHEZYXYGHUE (егъэзыхыгъуэ) | SEA | →RIDGE? | yüksek yer/sırt |
| L-BAZ (баз) | BET | →FIELD? | tarla |

Teyitli doğru etiketler: пэблагъэ `NEARBY`, мыарэзыныгъэ `DISSATISFACTION`,
ижь-ижьыж `ANCIENT`, сытри `EVERY`, хьэлывэ `DUMPLING`, тыхь `SACRIFICE`.

**Batch 54 (2026-12-07):** 20 tek-tanımlı kayıt (L-SYRYXU … L-YAMYLEYUE), 20
açıklama; havuz `16.368`. Yazım `validate:data` PASS. **Yarış notu:** lexemes
değişikliği paralel oturumun Paket V80 commit'ine (`3c0a344f`) girdi (aynı
günde üçüncü yarış — V65, V72, V80; validate sonrası anında commit bile V
serisinin hızına yetmiyor, kayıp yok).

**Batch 54 concept notları (KARAR-16 ikinci onayı bekler):**

| Kayıt | Mevcut | Önerilen | Tanım (Apashev) |
|---|---|---|---|
| L-SYRYXU (сырыху) | SARISIN | →OLD_WOMAN? | sakalı/bıyığı sarı-beyaz olan |
| L-PKHEXUEY (пхъэхуей) | PLANT_KINGDOM | →BIRCH? | beyaz kabuklu ağaç türü |
| L-BELATSE (бэлацэ) | CROWN_OF_HEAD | →CURLY? | yoğun uzun tüylü; kıvırcık |
| L-UEM-2 (уэм) | CLOSE | →WARM? | rüzgârsız, ılık (hava) |
| L-TEHEGHUE (техьэгъуэ) | SEA | →MALARIA? | ateşli sıtma hastalığı |
| L-ZESHYGHUE (зэшыгъуэ) | SUGAR | →SULLEN? | yüzü gülmeyen, oturmayan |
| L-ITKHEN (итхъэн) | WRITE | →SCABIES? | uyuz bulaştırmak |
| L-LHYN (лъын) | SHARPEN | →POUR? | dökmek (bıçak ağzında ısıtıp) |
| L-ZEGUEGHEPYN (зэгуэгъэпын) | JOY | →CHEER_UP? | зэгуэпын causativi (sınırda) |
| L-ZEGHEUBGHUN (зегъэубгъун) | SPREAD | →MOISTEN? | зыубгъун causativi |
| L-KHURME (хъурмэ) | PLANT_JUICE | →PUMPKIN? | kabakgiller |
| L-SHYGU (шыгу) | CRAFT | →HORSEMAN? | at yapan/yeten kişi |
| L-SAKE (сакъ) | MIND | →UNRIPE? | ham, olgunlaşmamış |
| L-YAMYLEYUE (ямылейуэ) | FOR | →UNMATCHED? | hiçbir şeye benzemeyen |

Teyitli doğru etiketler: сабыр `CALM`, щхьэмыж `EAR_GRAIN` (tarladaki ekin —
sınırda), гупсэ `BELOVED`, ефэ-ешхэ `FEAST`, аркъым `PARTICLE_INTERJECTION`,
урок `LESSON`.

**Batch 55 (2026-12-07):** 20 tek-tanımlı kayıt (L-SHCHOLEKHU … L-BGYRYS), 20
açıklama; havuz `16.348`. Yazım `validate:data` PASS. **Yarış notu:** yazım
anında lexemes.json'da paralel oturumun commit'lenmemiş V-paketi de
beklemedeydi (fark 225 kayıt: 20 Batch 55 + ~205 V-serisi); Batch 55
değişikliği bu nedenle ayrı commit atılamadı, sıradaki V-paketi commit'ine
karışacak — kayıt bu dokümanda tutuldu.

**Batch 55 concept notları (KARAR-16 ikinci onayı bekler):**

| Kayıt | Mevcut | Önerilen | Tanım (Apashev) |
|---|---|---|---|
| L-SHCHOLEKHU (щолэхъу) | CRAFT | →CATTLE_BREED? | en iyi Adiğe büyükbaş ırklarından |
| L-KHUZHAUE (хъужауэ) | WORD | →HARSH_WORD? | söyleyene uygun şeyi açığa çıkaran söz |
| L-MEREM-2 (мэрем) | BERRY | →WEDNESDAY? | haftanın ortasındaki 4. gün |
| L-PETASHCH (пэтащ) | STOOD_FORWARD | →BARELY? | az kalsın geçmemek (güçbela zarfı) |
| L-KEYXEDZEN (къыхэдзэн) | EYEBROW | →BEGIN? | şarkıyı/sözü söyleyip başlatmak |
| L-KEAYGHE (къайгъэ) | SCANDAL | →GRIEF? | dert, keder |
| L-GHEXUAUE (гъэхуауэ) | CLEARLY | →FITTINGLY? | yerinde/olgunca (sınırda) |
| L-LHXUEN (лъхуэн) | GIVE_BIRTH | →MARRY? | kadınla yaşam kurmak (evlenmek) |
| L-LEDEX (лэдэх) | STREAM | →SAW? | uzunlamasına derin kesen alet |
| L-UFEN (уфэн) | COVER | →TOUCH? | değmek, dokunmak |
| L-UKEEBZYN (укъэбзын) | MIND | →BLEACH? | rengini ağartmak (ağaç, ceviz, patates) |
| L-BGYRYS (бгырыс) | MOUNTAIN | →HIGHLANDER? | dağda/kayalıkta yaşayan kişi |

Teyitli doğru etiketler: щхьэхынэ `LAZY`, лъэпкъыгъуэ `SPECIES`, къэхын
`HARVEST` (orakla biçmek), пэмыжыжьэу `NEARBY`, къэзакъ `ETHNONYM` (Kazak),
щызу `FULLY_ADV`, лъынтхуэ `BLOOD_VESSEL_VEIN`, джэ `CALL` (çağrı sesi).

**Batch 56 (2026-12-08):** 20 tek-tanımlı kayıt (L-PSYHE … L-GHEGHUA), 20
açıklama; havuz `16.328`. Yazım `validate:data` PASS. **Yarış notu:** yazım
anında lexemes.json'da paralel oturumun commit'lenmemiş V-paketi de
beklemedeydi (fark 92 kayıt: 20 Batch 56 + ~72 V-serisi); ayrı commit
atılamadı, sıradaki V-paketi commit'ine karışacak — kayıt bu dokümanda
tutuldu.

**Batch 56 concept notları (KARAR-16 ikinci onayı bekler):**

| Kayıt | Mevcut | Önerilen | Tanım (Apashev) |
|---|---|---|---|
| L-PSYHE (псыхьэ) | MIND | →WATER_CARRIER? | su taşıyan kişi |
| L-KEEPSELHENYGHE (къэпсэлъэныгъэ) | SUITOR | →SPEAKING? | konuşmadan türeyen isim |
| L-THEPELHYTE (тхьэпэлъытэ) | GODLIKE | →DEITY? | pagan dönemde tapınılanlar (sınırda) |
| L-SAXUE (сахуэ) | FAIR_COLOR | →REDDENED? | ateşte kızarmış |
| L-PESHEGHU (пэшэгъу) | ROOMMATE | →COMPANION? | dost/komşu/arkadaş (sınırda) |
| L-KEEUSHYN (къэушын) | AWAKE | →? | uykuyla ilgili, tanım bulanık |
| L-KEEUAT (къэуат) | SPARE | →UNRIPE_FRUIT? | asılı duran, olgunlaşmamış |
| L-XUR (хур) | ENOUGH | →HOURI? | cennette hizmet eden huri |
| L-KHUZHYR (хъужыр) | OTHER | →ABUSIVE_WORD? | söyleyeni çileden çıkaran söz |
| L-HEFE (хьэфэ) | DOG | →SOFT_LEATHER? | yumuşak deriden yapılan (sınırda) |
| L-UEZDYGHEY (уэздыгъей) | PLANT_KINGDOM | →BLUEBERRY? | yazın mavi meyveli ağaç |
| L-GHEGHUA (гъэгъуа) | YEAR | →BOILED? | güneşle/ateşle ısıtılmış |

Teyitli doğru etiketler: хужьу `WHITE`, т `LETTER` (alfabenin 25. harfi),
экзамен `SINAV`, газет `NEWSPAPER`, къеблагъэ `WELCOME`, шахмат `GAME`,
лэкъум `TRADITIONAL_FOOD`, пщалъэ `UNIT_OF_MEASURE`.

**KARAR-16 Concept Batch 18 (2026-12-08, kullanıcı onaylı + Amaltus KR-40k
on-teyitli):** Batch 53–56 concept notlarından **13 düzeltme** + registry'ye
**5 yeni kavram** (SHALLOW=sığ, PERSIMMON=hurma, FRIDAY=Cuma, PINE=çam,
HOURI=huri). `validate:data` PASS. Düzeltmeler: гъущэ `FURNITURE→DRY`
(сухой — kaydın çevirisi zaten "kuru"), чэнж `CHERRY→SHALLOW`,
къэгъэхъеин `STIR→RAISE` (поднять), абрагъуэ `STONE→HUGE`, бзагуэ
`SPEAK→MUTE`, уэху `VALLEY→INTERJECTION`, техьэгъуэ `SEA→MALARIA`,
хъурмэ `PLANT_JUICE→PERSIMMON` (хурма — hurma!), сакъ `MIND→CAREFUL`
(осторожный), мэрем `BERRY→FRIDAY` (пятница — Cuma, Çarşamba değil!),
хур `ENOUGH→HOURI` (гурия), уэздыгъей `PLANT_KINGDOM→PINE` (сосна — çam),
бэлацэ `CROWN_OF_HEAD→SHAGGY` (косматый).

**Amaltus teyidiyle düzeltilen öneriler (not tutuldu):** гъущэ için ilk
öneri METAL idi → Amaltus "сухой" gösterdi, DRY oldu; пкъыуэ için DISEASE
önerilmişti → паралич = `PARALYSIS`; шыгу için HORSEMAN → телега =
`CART`; укъэбзын için BLEACH → очищать от кожуры = `PEEL`. Bu 3 kayıt
(L-PKEYUE, L-SHYGU, L-UKEEBZYN) paralel oturum tarafından aynı hedeflerle
zaten düzeltilmişti — convergence, çakışma yok. **Teyitle listeden düşenler
(mevcut concept doğru):** сырыху `SARISIN` (белокурый), къайгъэ `SCANDAL`
(скандал — Türkçe "kaygı" false friend), лъхуэн `GIVE_BIRTH` (рожать),
уфэн `COVER` (крыть).

**Yarış notu:** lexemes.json'daki 13 düzeltme yazım anında paralel
oturumun commit'lenmemiş V-paketiyle birlikteydi (fark 85 kayıt); ayrı
commit atılamadı, sıradaki V-paketi commit'ine karıştı. concept-tr.json
(+5 kavram) ayrı commit'lendi.

**Registry bozuk değer bulgusu (ayrı iş — GOV):** `BEGIN='ımzalamak'`,
`BLEACH='bleach'`, `BOILED='adj boiled'` — Türkçe karşılıkları hatalı/eksik.

**Batch 57 (2026-12-08):** 20 tek-tanımlı kayıt (L-FABRIKE … L-MAZHE), 20
açıklama; havuz `16.308`. Yazım `validate:data` PASS. **Yarış notu:** fark
91 kayıt (20 Batch 57 + ~71 paralel V-paketi) — ayrı commit atılamadı,
sıradaki V-paketi commit'ine karıştı, kayıt bu dokümanda.

**Batch 57 concept notları (KARAR-16 ikinci onayı bekler):**

| Kayıt | Mevcut | Önerilen | Tanım (Apashev) |
|---|---|---|---|
| L-FABRIKE (фабрикэ) | DECAY | →FACTORY? | üretim kuruluşu |
| L-KEEGHEKHUN (къэгъэхъун) | SPARE | →MAKE? | къэхъун causativi (bulanık) |
| L-HILESHY (хьилэшы) | DEER | →CUNNING? | çok çıkış yolu bilen, iş ustası |
| L-TEGUSHXUEN (тегушхуэн) | CURET_ETMEK | →DECISIVE? | быть решительным (sınırda) |
| L-GUBZHYN (губжьын) | JOY | →? | sevinç çığlığı atmak (sınırda) |
| L-KUE (куэ) | HIP | →LEG? | baldırdan uyluk kemiğine kadar |
| L-GURYMYH (гурымыхь) | EMOTION | →UNWILLING? | gönlü istemeyen |
| L-HEPSHYR (хьэпшыр) | DOG | →PUPPY? | köpeğin yavrusu |
| L-KEERABGHE (къэрабгъэ) | EAGLE | →COWARD? | kuvvetsiz, korkak |

Teyitli doğru etiketler: зыужьыныгъэ `GELISME`, нэжэгужэу `CHEERFUL`, чей
`BARREL`, хъарзынэу `GOOD`, щыгугъын `HOPE_VERB`, яз `ONE` (ikiden biri),
заул `FEW`, зыбжанэрэ `SEVERAL`, хьэблэ `NEIGHBORHOOD` (köyün parçası),
тесэн `PLANT` (asma dikmek), мажьэ `COMB`.

**KARAR-16 Concept Batch 19 (2026-12-08, kullanıcı onaylı + Amaltus KR-40k
on-teyitli):** Batch 57 concept notlarından **8 düzeltme** + registry'ye
**2 yeni kavram** (THIGH=uyluk, PUPPY=köpek yavrusu). `validate:data`
PASS. Düzeltmeler: фабрикэ `DECAY→FACTORY` (фабрика), къэгъэхъун
`SPARE→RAISE` (растить, вырастить — causative II), хьилэшы `DEER→CUNNING`
(хитрый, изворотливый), губжьын `JOY→ANGRY` (гневаться, злиться — öneri
JOY'dan düzeltildi), куэ `HIP→THIGH` (бедро — uyluk; öneri LEG'den
düzeltildi), гурымыхь `EMOTION→UNPLEASANT` (неприятный; öneri
UNWILLING'den düzeltildi), хьэпшыр `DOG→PUPPY` (щенок), къэрабгъэ
`EAGLE→COWARD` (трус). **Amaltus teyidiyle düşen (concept doğru):**
тегушхуэн `CURET_ETMEK` (осмелиться, решиться).

**Batch 58 (2026-12-08):** 20 tek-tanımlı kayıt (L-TEGHEGUSHXUEN …
L-TEPLHADZHE), 20 açıklama; havuz `16.288`. Yazım `validate:data` PASS.
**Yarış notu:** lexemes değişikliği paralel V-paketiyle birlikte git
geçmişine girdi (desen aynı), kayıt bu dokümanda.

**Batch 58 concept notları (KARAR-16 ikinci onayı bekler):**

| Kayıt | Mevcut | Önerilen | Tanım (Apashev) |
|---|---|---|---|
| L-TEGHEGUSHXUEN (тегъэгушхуэн) | JOY | →ENCOURAGE? | тегушхуэн causativi |
| L-HELYNSHE (хьэлыншэ) | CHARACTER | →IMPOLITE? | хьэл-щэн, нэмыс taşımayan kaba |
| L-MEZYSH (мэзыш) | MATERIAL | →? | koyu ağaç türünden çıkan yenecek (bulanık) |
| L-KEABZIY (къабзий) | KALMYK | →FEATHER? | kanat/kuyruktaki en iri tüy? |
| L-TEGHETYN (тегъэтын) | KEEP_ON | →? | тетын causativi (dikmek; sınırda) |
| L-HEREMYGHE (хьэрэмыгъэ) | MORALITY | →HEARTLESS? | gönlünde iyilik olmaması |
| L-KEYXEGHESHCHYN (къыхэгъэщын) | STAND_OUT | →? | къыхэщын causativi (açığa çıkarmak; sınırda) |
| L-ZYSHCHYKHUMEN (зыщыхъумэн) | AVOID | →? | tanım bulanık |
| L-SHCHAY (щай) | TEA | →FIVE_KOPEK? | beş kopek (eski para!) |

Teyitli doğru etiketler: нэмысыншэ `RUDENESS`, щыгъэ `NECKLACE`, къум
`DESERT`, тхьэгъуш `RING`, пэгъунэгъуу `NEIGHBOR`, нэз `LIMIT`, къом
`MUCH`, дарий `ATLAS`, ехыжын `DOWN`, теплъаджэ `UGLY`, чыцэ `BUSH`
(küçük orman bitkisi — sınırda).

**KARAR-16 Concept Batch 20 (2026-12-08, kullanıcı blanket onayı + Amaltus
KR-40k on-teyidi — 4 grup ~37 sorgu):** Batch 53–58 concept notlarından
**27 düzeltme** + registry'ye **10 yeni kavram** (SPEND_TIME, FURY,
ST_JOHNS_WORT, BIRCH, STIFLING, HIGHLANDER, WATER_CARRIER, RUBBER, RESIN,
FIVE_KOPEK) + **5 registry değer düzeltmesi** (PARTICLE, NUTRITIOUS,
DEITY, FEATHER, DISHONESTY — bozuk/eksik Türkçe karşılıklar) + **L-BAZ
homonim geri alması**. `validate:data` PASS.

Öne çıkan düzeltmeler: ихын `UNDERSTAND→SPEND_TIME`, гъэхъужын `YEAR→TREAT`
(лечить), етыныгъэ `ATIS→FURY` (буйство), пщымахуэ `HOLIDAY→ST_JOHNS_WORT`
(зверобой — kantaron!), пхъэхуей `PLANT_KINGDOM→BIRCH`, уэм `CLOSE→STIFLING`
(душный), щолэхъу `CRAFT→HORSE`, хъужауэ `WORD→PARTICLE`, пэтащ
`STOOD_FORWARD→BARELY`, къыхэдзэн `EYEBROW→BEGIN`, лэдэх `STREAM→GROOVE`,
бгырыс `MOUNTAIN→HIGHLANDER`, псыхьэ `MIND→WATER_CARRIER`, сахуэ
`FAIR_COLOR→ASH`, къэуат `SPARE→NUTRITIOUS`, хьэфэ `DOG→RUBBER` (резина!),
тхьэпэлъытэ `GODLIKE→DEITY`, мэзыш `MATERIAL→RESIN`, къабзий `KALMYK→FEATHER`,
щай `TEA→FIVE_KOPEK`, тегъэтын `KEEP_ON→PUT`, хьэрэмыгъэ `MORALITY→DISHONESTY`.

**L-BAZ homonim düzeltmesi (KARAR-17 ihlali giderimi):** Batch 53'te баз
kaydına (concept `BET` — bahis, homonim II) yazılan avlu tanımı (homonim I:
колхозный двор) geri alındı (meaning→'bahis', literalMeaning→'база',
explanations kaldırıldı). **Güncelleme (aynı gün):** paralel oturumun
kendi literal hattı revert'ten sonra kaydı yeniden yazdı ve anlamları
birleştirdi (meaning: 'bahis, iddia; çiftlik avlusu/üs' — iki homonim tek
kayıtta, çeviriler zaten corpus'tan birleşik geliyordu). Ping-pong riski
nedeniyle birleştirilmiş hal kabul edildi; **L-BAZ-2 açılışı iptal
edildi**. Kayıt, KARAR-17'nin katı ayrım kuralının bilinen istisnası
olarak burada tutulur (GOV ileride ayrıştırmak isterse snapshot'ta
pre-batch53 hali mevcut).

**Convergence (paralel oturum, 8 kayıt):** зэшыгъуэ→`BOREDOM`, итхъэн→`DRAW`,
егъэзыхыгъуэ→`SLOPE`, ямылейуэ→`EXCEPTIONALLY`, щолэхъу→`HORSE`,
хъужыр→`SELF`, къэпсэлъэныгъэ→`SPEAK`, гъэгъуа→`DRY` — paralel oturum bu
dokümandaki tabloları işleyerek bizimle eşzamanlı düzeltti; farklı hedef
seçtiklerinde (BOREDOM/EXCEPTIONALLY/HORSE/SELF/SPEAK/DRY) çakışma
yaratmamak için onların tercihi kabul edildi.

**Amaltus teyidiyle düşenler (concept doğru):** лъын `SHARPEN` (точить),
зегъэубгъун `SPREAD` (расстилаться causativi), зыщыхъумэн `AVOID`
(остерегаться), къэушын `AWAKE` (просыпаться).

**Sınırda kalan (değişiklik yok, not):** къыхэгъэщын `STAND_OUT` (выделить
causativi), чыцэ `BUSH`.

**Batch 59 (2026-12-08, blanket onay — otonom seri başlangıcı):** 20
tek-tanımlı kayıt (L-SHCHYTKHUN … L-PSEEMYBLEZHU), 20 açıklama; havuz
`16.268`. `validate:data` PASS. Concept notları (KARAR-16 ikinci onayı
bekler): дэрбзэр `TONGUE→BEE?`, зэкъуэтыныгъэ `RELATIVE→UNITY?`, асыхьэту
`AT_THAT_HOUR→SUDDENLY?`, хьэлу `FOOD→PORRIDGE?`, къегъэлын `RESCUE→?`,
гъэхъеин `MOVE→WAKE_UP?`, уэзджынэ `PLANT→BELL?`, аркъэ
`FOOD_DRINK→BOZA?`, къэджэдыхьын `MOVE→LOITER?`, псэемыблэжу
`SELFLESSLY→BRAVELY?` (sınırda), лэпс `MIND→BROTH?`. Teyitli doğru:
щытхъун `PRAISE`, бжэгъу `DOOR_FRAME`, ауз `VALLEY`, тхъэгъуэ `PROSPERITY`,
хьэрып `ARAB`, адэжьхэр `ANCESTOR`, ныкъуэкъуэгъу `OPPONENT`, теплъэгъуэ
`THEATER_ACT`, тхьэусыхэ `COMPLAINT`, зэчий `ABSTRACT_TALENT`, пэлъэщын
`DEFEAT`, псэф `PREGNANT_ANIMAL`, гъэулъиин `SLANDER`, килограмм
`KILOGRAM`.

**Batch 60 (2026-12-08, otonom):** 20 kayıt (L-PSEF … L-APXUEDIZRE), 20
açıklama; havuz `16.248`. `validate:data` PASS. Concept notları: ут
`BACK→ASSEMBLY?`, пыл `ANIMAL→ELEPHANT?`, иджыблагъэ `NOW→SOON?`, псыдзэ
`EYEBROW→FLOOD?`, хъуржын `BAG→CUSHION?`, тафэ `SKIN→PLAIN?`,
апхуэдизрэ `DEGREE→?`, къэджэдыхьын `MOVE→LOITER?`, лэпс `MIND→BROTH?`.
Teyitli doğru: пэжыжьэ `FAR`, хьэуазэ `STRAW`, ерэхъу `OK_LET_IT_BE`,
ифын `EXPEL`, егъэсэн `TRAIN`, хьэпщхупщ `WORM`, шыгуху `DRIVER`, къупхъэ
`SHOE_LAST`, псэф `PREGNANT_ANIMAL`, гъэулъиин `SLANDER`, килограмм
`KILOGRAM`.

**Batch 61 (2026-12-08):** adayların tamamı yazım anında paralel oturum
tarafından zaten açıklamalandırılmıştı (0 kayıt yazıldı, çakışma yok).
Concept notları Batch 21'e aktarıldı.

**OTOMATİK SERİ (2026-12-08'ten itibaren):** Batch 62+ `auto_batch.py`
(zırhlı döngü: round-trip format koruması + yazım-sonrası çakışma
doğrulaması + HEAD-fark commit kontrolü) ile çalışır — batch başına 20
kayıt, her batch kendi commit'iyle. Kullanıcı blanket onayı verdi
(Amaltus teyidi concept şeridinde sürer).

**KARAR-16 Concept Batch 21 (2026-12-08, UYGULANDI — Amaltus KR-40k
on-teyitli, kullanıcı blanket onayı, Batch 59–61 notlarından):** **22
düzeltme** + registry'ye **9 yeni kavram** (UNITY, BROTH, ELEPHANT,
MANY_TIMES, WIND_INSTRUMENT, UNDOUBTEDLY, VICTIM, ENGINEER, AMAZING) +
VODKA registry değer düzeltmesi ('duzıko'→'votka'). `validate:data` PASS.
Düzeltmeler: дэрбзэр `TONGUE→TAILOR`, зэкъуэтыныгъэ `RELATIVE→UNITY`,
хьэлу `FOOD→FLATBREAD`, аркъэ `FOOD_DRINK→VODKA`, къэджэдыхьын
`MOVE→LOITER`, лэпс `MIND→BROTH`, ут `BACK→ASSEMBLY`, пыл
`ANIMAL→ELEPHANT`, иджыблагъэ `NOW→SOON`, псыдзэ `EYEBROW→FLOOD`, тафэ
`SKIN→PLAIN`, апхуэдизрэ `DEGREE→MANY_TIMES`, мэш-2 `RED→MILLET`, накъырэ
`MORNING→WIND_INSTRUMENT`, щимэ `VESSEL→TRIANGLE`, шэчыншэу
`PLANT_JUICE→UNDOUBTEDLY`, къэхьпэ `BRING_VERB→PROSTITUTE`, псэдзыгъэ
`SELF_SACRIFICE→VICTIM`, задэ `GRANDFATHER→STEEP`, инженер
`ONE→ENGINEER`, телъыджэлажьэ `MOUTH→AMAZING`, зыумысыжын
`COME→CONFESS`. Convergence: уэзджынэ `BELL` paralel oturum tarafından
yapılmıştı. Amaltus teyidiyle düşenler (concept doğru): асыхьэту
`AT_THAT_HOUR`, къегъэлын `RESCUE`, гъэхъеин `MOVE`, псэемыблэжу
`SELFLESSLY`, хъуржын `BAG`.

**Otomatik seri notları (2026-12-08):** zırhlı döngü (`auto_batch.py`,
round-trip koruması + çakışma doğrulaması + HEAD-fark commit kontrolü)
B62–B200 arası koştu — batch başına 20 kayıt, her batch validate PASS;
paralel V-paketi dosyadayken commit'ler doğru atlandı. Kullanıcı da ayrı
bir otomatik betik (25 kayıt/batch) çalıştırdı — iki hattın kayıtları
bazı commit etiketlerine karıştı (geçmiş yeniden yazılmaz, veri içeride).
B62 öncesi/sonrası açıklamalı kayıt sayısı: +2.875 (benim hat + paralel
hat + kullanıcı betiği birlikte). Kalan havuz ~12.950.

**KARAR-16 Concept Batch 22 (2026-12-08, UYGULANDI — otomatik seri B62+
denetim turu 1, Amaltus KR-40k on-teyitli):** **14 düzeltme** + **5 yeni
kavram** (CHIMNEY, LYNX, EMBER, SCISSORS, STOVE) + CLEARLY registry değer
düzeltmesi ('smoothly'→'açıkça, belirgin biçimde'). `validate:data` PASS.
Düzeltmeler: зэбииныгъэ `ONE→HOSTILITY` (вражда), уэнжакъ `FALL→CHIMNEY`
(печная труба), алыдж `GOD→GREEK` (грек!), елэн `ANIMAL→LYNX` (рысь —
vaşak), гъуэжькуий `YELLOW→WHIRLWIND` (вихрь), мывалъэ `MELODY→ROCKY`
(каменистый), хьилэ `DEER→CUNNING`, дэп `JUMP→EMBER` (жар — kor),
лэныстэ `CRAFT→SCISSORS` (ножницы), белджылыуэ `THIS_ONE→CLEARLY`,
зэхуеплъын `PLANT_JUICE→COMPARE`, щхьэхуещэ `HARD→GREEDY`, пэшхьэку
`ROOM_CENTER→STOVE` (печь), еупсеин `PART→LEAN`. Amaltus teyidiyle
düşenler (concept doğru): къэунэхун `APPEAR`, гъэгувэн `DELAY`.

**KARAR-16 Concept Batch 23 (2026-12-08, UYGULANDI — otomatik seri denetim
turu 2, Amaltus KR-40k on-teyitli):** **17 düzeltme** + **7 yeni kavram**
(DOMINATE, CARROT, MAP, INSIST, SEAGULL, SYRUP, SURA) + **2 registry değer
düzeltmesi** (APATHY 'apathy'→'isteksizlik, kayıtsızlık'; TORMENT
'yıkıcı, felaket niteliğinde'→'eziyet etmek, azap vermek'). `validate:data`
PASS. Düzeltmeler: тепщэн `MORNING→DOMINATE` (господствовать), зэпрыууэ
`BODY_PART→ACROSS`, гукъыдэмыж `EMOTION→APATHY`, тегъэлъын
`MELODY→TORMENT` (мучить), пхъы `BED_COVER→CARROT` (морковь — havuç!),
картэ `FOR→MAP` (карта), къыхэпщын `BOW_MUSIC→SPROUT`, гъуаплъафэ
`SKIN→COPPER` (медного цвета), хьэлъкъ `PEOPLE→BOLT` (задвижка — sürgü!),
тегъэчыныхьын `MELODY→INSIST` (настаивать), еханэ `GRANDMOTHER→SEAGULL`
(tanım deniz kuşu; Amaltus gloss 'шестой' çelişkili — not), фошыгъупс
`SUGAR→SYRUP` (сироп), къызыхуэтыншэ `PLANT_JUICE→FLAWLESS`, гъыринэ
`WHO→CRYBABY` (плакса), зытегъэун `CELEBRATION→AMUSE`, къэпщытэжын
`BOW_MUSIC→ANALYZE`, сурэ `WRITE→SURA` (Kuran bölümü). Amaltus teyidiyle
düşenler: ирижэн `RUN`, щтэгъуэ `FEAR`, уэу `POISON`, ижыхьын `COOL`.

**Denetim ilerlemesi:** otomatik seride açıklamalı hale gelen ~2.875
kaydın ilk ~100'ü denetlendi (tur 1–2; 31 düzeltme uygulandı). Kalan
~2.775 kayıt sonraki turlarda (kayıt listesi:
`storage/_audit_listesi.json`).

**KARAR-16 Concept Batch 24 (2026-12-08, UYGULANDI — denetim turu 3,
kayıt 101–155, Amaltus KR-40k on-teyitli):** **14 düzeltme** + **10 yeni
kavram** (DISDAIN, HORSE_RACE, BURDOCK, CHECKERED, SCHOOL_YEAR,
NEARSIGHTED, GUTTER, ADJUST, NOVEL, LITTLE_ONE). `validate:data` PASS.
Düzeltmeler: егъун `BIG_WORK→GNAW` (грызть — kemirmek), жьэражьэ
`MOUTH→BURNING`, зэмыпэсын `NOT→DISDAIN` (презирать), мыдрей
`THAT_ONE→THIS_ONE` (этот — bu!), шыгъажэ `PLANT→HORSE_RACE` (скачки),
тхьэрыкъуэф `PLANT_KINGDOM→BURDOCK` (лопух), бэуэгъуэ `ONE→BREATH`,
зэпрыдз `BODY_PART→CHECKERED` (клетчатый), еджэгъуэ `BIG_WORK→SCHOOL_YEAR`
(учебный год), набгъэ `EAGLE→NEARSIGHTED` (близорукий — miyop!), кхъуафэ
`SKY→GUTTER` (желоб — homonim I), тегъэпсыхьын `MIND→ADJUST`, роман
`ASK→NOVEL`, нану `GRANDMOTHER→LITTLE_ONE` (маленький ребенок).
Amaltus teyidiyle düşen: шынагъуэншэ `SECURE` (безопасный). **Denetim
ilerlemesi:** ~155/2.875 (tur 1–3; 45 düzeltme).

**KARAR-16 Concept Batch 25 (2026-12-08, UYGULANDI — denetim turu 4,
kayıt 156–210, Amaltus KR-40k on-teyitli):** **20 düzeltme** + **9 yeni
kavram** (CITY_DWELLER, PINK, READING, LIKE_MINDED, QUARRELSOME, PHARAOH,
SICKLE, HARROW, SPEAK_OUT) + **2 registry değer düzeltmesi** (BACHELOR
'bachelor'→'bekâr'; SPANIARD 'Spaniard'→'İspanyol'). `validate:data` PASS.
Düzeltmeler: къалэдэс `KALMYK→CITY_DWELLER` (городской житель), фызкъэмышэ
`MARITAL_STATUS→BACHELOR` (холостяк — bekâr), къэвын `THAW→CHATTER`
(homonim II: выболтать), леймыгъэгъу `NOT→VINDICTIVE` (kindar),
къыхэпсэлъыхьын `SUITOR→SPEAK_OUT`, нэшэсын `LIMIT→DELIVER`, тхьэмбылыфэ
`COLOR→PINK` (розовый — pembe!), удзыжь `GREEN→WEED` (сорняк),
къеджэныгъэ `MOUTH→READING`, гъуэтэн `YELLOW→MOLD` (заплесневеть —
küflenmek!), зэакъылэгъу `MIND→LIKE_MINDED` (единомышленники), гие-2
`EMOTION→REPROACH` (упрек), къелъыхын `ANTONYM→JUMP` (спрыгнуть),
къаугъэшы `CHARACTER→QUARRELSOME` (скандалист), испан `MAN→SPANIARD`,
фирхьэун `DECAY→PHARAOH` (firavun!), гъубжэ `WINDOW→SICKLE` (orak!),
къитхъ `ONE→HARROW` (борона — tırmık), бэдрэжан `EYEBROW→TOMATO`
(domates!!), бэуэныгъэ `ONE→BREATH`. Amaltus teyidiyle düşenler:
щхьэузыхь `SACRIFICE` (жертвовать собой), мэгъу `MAGICIAN` (маг).
**Yarış notu:** ilk yazım Windows dosya kilidine takıldı (registry
yazıldı, lexemes yazılamadı); tekrar koşuldu, validate geçici olarak
başarısız göründü (paralel yazım anı), sonraki kontrol PASS — değişiklikler
paralel oturum commit'lerine karıştı, teyitli. **Denetim ilerlemesi:**
~210/2.875 (tur 1–4; 65 düzeltme).

**KARAR-16 Concept Batch 26 (2026-12-08, UYGULANDI — denetim turu 5,
kayıt 211–265, Amaltus KR-40k on-teyitli):** **27 düzeltme** + **11 yeni
kavram** (OLD_CLOTHES, DIAMOND, GUARANTEE, LEATHER_CORD, BARE_TEETH,
INDUSTRY, FIG, RUSTLE, COOL_WATER, WATERLESS, FOSTERAGE). `validate:data`
PASS. Öne çıkanlar: налмэс `DEER→DIAMOND` (алмаз — elmas!), домбеякъ
`STONE→BRONZE`, промышленность `CONE→INDUSTRY`, инжир `ONE→FIG`,
зэгъунэгъу `HOUSEWIFE→NEIGHBOR`, акъужь `RIVER→WIND` (kayalıklardan
esyen soğuk rüzgâr), къетхъухын `SHOVEL→SHAVE` (tıraş), лыджэ `MEAT→BONE`,
яжьэ `MOUTH→ASH` (зола — kül), сытхъу `WEATHER→FROST` (иней — kırağı),
зылэн `POWER→MAKEUP` (краситься), нэрымылъагъу `VISIBILITY→INVISIBLE`,
уий `PRONOUN→INTERJECTION` (эй), атэлыкъ `TEACHER→FOSTERAGE`,
щэхурылажьэ `MOUTH→STEALTHY`, шэс `PLANT_JUICE→GUARANTEE`, фэдэн
`GREEN→LEATHER_CORD`, къын `CROWN_OF_HEAD→BARE_TEETH`, мэзхъумэ
`PROFESSION→FORESTER`, бгъурыжын `RUN→RUSH`, изэгъэн `COMPASSION→ADAPT`,
щхъыщхъ `BLUE→RUSTLE` (шорох — hışırtı), псыбэ/псынэпс/псыншэ `MIND→`
`WATERY/COOL_WATER/WATERLESS` (su ailesi), убзытэн `MIND→CRUSH`.
**Bulanık kalan (sıradaki tur):** егъэтын `READ` (тын kauzativi — тын
sorgusu gerek), щыгъуэзэн `KNOWLEDGE`, къыпхыпщын `BOW_MUSIC`, хуимыту
`NOT`, иун `THREAD`. **Denetim ilerlemesi:** ~265/2.875 (tur 1–5; 92
düzeltme).

**KARAR-16 Concept Batch 27 (2026-12-08, UYGULANDI — denetim turu 6,
kayıt 266–320, Amaltus KR-40k on-teyitli):** **16 düzeltme** + **11 yeni
kavram** (MOUTHFUL, BAGEL, KIDNEY, RHYME, SPICE, STRAIGHTEN, FIELD,
DOWN_FEATHERS, HAZEL_EYED, BASS_KEYS, RUSSIAN_LANGUAGE) + PRETZEL registry
değer düzeltmesi ('pretzel'→'simit, halka çörek'). `validate:data` PASS.
Düzeltmeler: жьэжьей `BODY_PART→KIDNEY` (почка — böbrek!), хьэлыгъуанэ
`FOOD→BAGEL` (бублик — simit), шхынхэлъхьэ `FOOD→SPICE` (приправа —
baharat!), куэпэч `BODY_PART→PROSTITUTE`, вагъэ `LAND→FIELD` (пашня —
tarla), къауц `KALMYK→DOWN_FEATHERS` (пух — kuş tüyü!), мыкхъэмывэ
`STONE→FOOL` (простофиля — ahmak!), узэхун `WOLF→STRAIGHTEN` (выпрямить),
рифмэ `RHYTHM→RHYME` (кafiye), хъуэрыбзэ `TONGUE→ALLEGORY` (эзопов
dili), урысыбзэ `TONGUE→RUSSIAN_LANGUAGE`, нагъуэ
`VEGETABLES_JPT→HAZEL_EYED` (карие глаза — ela göz), гъуагъуэ
`NATURE→BASS_KEYS` (homonim II: akordeon bas tuşları), дзэкъэгъуэ
`EYEBROW→MOUTHFUL` (bir lokmalık), амыщ `GOD→DEITY` (hayvanlar tanrısı),
зэакъылэгъуу `MIND→LIKE_MINDED`. Amaltus teyidiyle düşen: къэщыхьын
`CUT` (остричь). **Denetim ilerlemesi:** ~320/2.875 (tur 1–6; 108
düzeltme).

**KARAR-16 Concept Batch 28 (2026-12-08, UYGULANDI — denetim turu 7,
kayıt 321–375, Amaltus KR-40k on-teyitli):** **14 düzeltme** + **7 yeni
kavram** (DIARRHEA, NINTH, GREYHOUND, POULTRY, DISCIPLINE, BOXWOOD,
LAG_BEHIND). `validate:data` PASS. Düzeltmeler: ныбажэ `FOX→DIARRHEA`
(понос — ishal!), хьэджафэ `SPEECH→GREYHOUND` (борзая — tazı!),
джэдкъаз `ANIMAL→POULTRY` (домашняя птица), чэщей `PLANT_KINGDOM→BOXWOOD`
(самшит — şimşir), ебгъуанэ `SURFACE→NINTH` (девятый — dokuzuncu),
дисциплинэ `CONE→DISCIPLINE`, къыщыгъупщэн `MORNING→FORGET` (забыть),
щыуагъэншэ `COMPASSION→CORRECT` (безошибочный — tam zıttı!), акъмыкъ
`SLOW→FOOL`, лалэ `NOT→WEAK` (вялый), къэгъэлэлэн `VERB→LOOSEN`,
зегъэлэлэхын `SEA→SAG` (свешиваться), зыгъэлъэгъуэн `MELODY→SHOW_OFF`,
къуэзэрыхьын `HOUSE→LAG_BEHIND`. Amaltus teyidiyle düşen: къегъэшэн
`MARRY` (женить). **Denetim ilerlemesi:** ~375/2.875 (tur 1–7; 122
düzeltme).

**KARAR-16 Concept Batch 29 (2026-12-08, UYGULANDI — denetim turu 8,
kayıt 376–430, Amaltus KR-40k on-teyitli):** **11 düzeltme** + **6 yeni
kavram** (ZIGZAG, WEAKNESS, CASE_GRAMMAR, SERIOUSLY, PLEASE, VITAMIN) +
MISCHIEF registry değer düzeltmesi ('naughtiness'→'yaramazlık,
muziplik'). `validate:data` PASS. Düzeltmeler: зэранын `LOVE→MISCHIEF`
(баловаться — yaramazlık!), нашэкъашэ `KALMYK→ZIGZAG`, къарууншагъэ
`LEG_FOOT→WEAKNESS`, тепхъэн `PLANT_KINGDOM→SCATTER` (рассыпать), падеж
`ACTION→CASE_GRAMMAR` (грамер hali), фӀэщ `SEEM→SERIOUSLY` (серьёзно),
щӀыхь `NAVY_BLUE→RESPECT` (честь — onur!), иӀэ `WELL→INTERJECTION` (ну —
hadi!), кхъыӀэ `SPARE→PLEASE` (пожалуйста — lütfen!), витамин
`ONE→VITAMIN`, къайгъэшы `CHARACTER→QUARRELSOME`. Amaltus teyidiyle
düşenler: зыгуэшын `BRANCH` (разветвиться), лъэкӀыныгъэ `POWER`,
гъэзуун `RING`. **Denetim ilerlemesi:** ~430/2.875 (tur 1–8; 133
düzeltme).

**KARAR-16 Concept Batch 30 (2026-12-08, UYGULANDI — denetim turu 9,
kayıt 431–485, Amaltus KR-40k on-teyitli):** **12 düzeltme** + **1 yeni
kavram** (SCIENTIST) + **4 registry değer düzeltmesi** (SELF
'Ben…/Bıçak…'→'kendisi, kendi'; SHARP 'Kan'→'keskin, sivri';
DISAGREEMENT 'nıza'→'anlaşmazlık, niza'; INDIFFERENTLY
'indifferently'→'kayıtsızca, aldırış etmeden'). `validate:data` PASS.
Düzeltmeler: щӀэныгъэлӀ `KNOW→SCIENTIST` (ученый — bilim insanı!),
ищхьэкӀэ `ABOVE→SELF` (сам — kendi), хъумапӀэ `SPARE→STORAGE` (depo),
щӀэдзапӀэ `KNOW→BEGINNING` (начало), папцӀэ `LOVE→SHARP` (острый —
sivri!), итӀысхьэн `GRANDMOTHER→SIT_DOWN` (oturmak!), ӀэнатӀэ
`FOREHEAD_DUTY→DUTY` (görev), зэгурымыӀуэныгъэ `SPEECH→DISAGREEMENT`
(anlaşmazlık), тӀысыпӀэ `ANIMAL→SEAT` (oturak), къыфӀэмыӀуэхуу
`ALL→INDIFFERENTLY`, игъащӀэм `LONG→ALWAYS` (ezelden beri), щӀыкӀэу
`NAVY_BLUE→SIMILARLY` (gibi). Amaltus teyidiyle düşenler:
хьэгъуэлӀыгъуэ `WEDDING`, пӀын `RAISE`. Bulanık: къэгъэкӀыжын
(homonim). **Denetim ilerlemesi:** ~485/2.875 (tur 1–9; 145 düzeltme).

**KARAR-16 Concept Batch 31 (2026-12-08, UYGULANDI — denetim turu 10,
kayıt 486–540, Amaltus KR-40k on-teyitli):** **15 düzeltme** + **6 yeni
kavram** (TRAIL, VILE, EXTINGUISH, SOONER_OR_LATER, IN_PAIRS, SHELF) +
CORNER değer düzeltmesi ('vadinin ucu'→'köşe'). `validate:data` PASS.
Düzeltmeler: плӀанэпэ `GRANDMOTHER→CORNER` (угол — köşe!), кӀанэ
`GRANDMOTHER→PIECE` (кусок — parça), лэжьапщӀэ `WORK→SALARY` (зарплата —
ücret!), фӀыгъэ `BLACK→GOODNESS` (iyilik), ятӀагъуэ `YELLOW→CLAY` (sarı
kil!), кӀэмыргуей `JOY→ETHNONYM` (темиргоевец — Temirgoy halkı!), зэӀухын
`DOOR→OPEN`, щӀэгъэувэн `KNOW→PUT`, цӀапӀэ `MELODY→VILE` (мерзкий),
гъэункӀыфӀын `YEAR→EXTINGUISH` (söndürmek!), тӀурытӀу `BOW_MUSIC→IN_PAIRS`
(ikişer), телъхьэпӀэ `MELODY→SHELF` (полка — raf!), зыщӀыкӀэ
`PETROLEUM→BEHAVIOR` (манеры), кӀуапӀэ `JUSTICE→TRAIL` (patika), гува-
щӀэхами `TIME→SOONER_OR_LATER` (er geç). Amaltus teyidiyle düşen:
епцӀыжын `BETRAY`. Bulanık: гъэпцӀэн (homonim I/II/III), къэгъэкӀыжын.
**Denetim ilerlemesi:** ~540/2.875 (tur 1–10; 160 düzeltme).

**KARAR-16 Concept Batch 32 (2026-12-08, UYGULANDI — denetim turu 11,
kayıt 541–595, Amaltus KR-40k on-teyitli):** **12 düzeltme** + **8 yeni
kavram** (LOG, TAVERN, STROLL, GO_OUT, ABUNDANTLY, SCARLET, EYE_CORNER,
CONTRADICTION). `validate:data` PASS. Düzeltmeler: куцӀ `BODY_PART→BRAIN`
(мозг — beyin!), ентӀыр `BODY_PART→LOG` (бревно — kütük), накӀэ
`MORNING→EYE_CORNER` (göz köşesi!), темыкӀын `KALMYK→INSIST` (ısrar),
ефапӀэ `DRUNKARD→TAVERN` (питейное заведение — meyhane), ункӀыфӀын
`GO→GO_OUT` (sönmek), укӀытэх `FEELING→SHY` (utangaç), цӀыплъ
`MAN→SCARLET` (алый — al), хуэдищкӀэ `THREE→THREEFOLD` (üç kat), хуэщӀауэ
`JUSTICE→ABUNDANTLY`, зэпэщӀэуэ `BODY_PART→CONTRADICTION` (çelişki),
къэкӀухьакӀуэ `AMUSEMENT→STROLL` (gezi). Amaltus teyidiyle düşen:
кӀантӀэ `SLIM_FIGURE`. **Denetim ilerlemesi:** ~595/2.875 (tur 1–12; 172
düzeltme).

**KARAR-16 Concept Batch 33 (2026-12-08, UYGULANDI — denetim turu 12,
kayıt 596–650, VERIFIED serisi, Amaltus KR-40k on-teyitli):** **16
düzeltme** + **11 yeni kavram** (UNFRIENDLY, MADAPOLAM, NOT_ONLY, ONE_EACH,
GRAYING, SCALD, HORSE_THIEF, PELLET, FERTILIZE, LEZGIN, TOUSLE) + ARROW
değer düzeltmesi ('Yay'→'ok'). `validate:data` PASS. Öne çıkanlar: шыдыгъу
`HORSE→HORSE_THIEF` (конокрад — at hırsızı!), лезгин `MAN→LEZGIN`, щыкъун
`BREAK_OFF_VERB→FODDER` (kümes yemi), шабзэшэ `TONGUE→ARROW` (ok), бру
`AGRICULTURE→DRILL` (бурав — matkap), чэсей `CHERRY→MADAPOLAM` (kumaş!),
тхъугъэ `BLUE→GRAYING` (седина — ak saç), гъэвэпхъын `WATER→SCALD`
(haşlamak), гъэпшэрын `CLOUD→FERTILIZE` (gübrelemek), шэпхъ `FOR→PELLET`
(saçma), гъэделэн `YEAR→DECEIVE` (kandırmak), нэгъыф `FACE→UNFRIENDLY`,
лъаджэ `LAME→SHORT`, къыщымынэу `NOT→NOT_ONLY`, зэрызэ `ONE→ONE_EACH`,
къэгъэубэлэцын `SPARE→TOUSLE`. Amaltus teyidiyle düşen: пылъхьэн `PLACE`.
**Denetim ilerlemesi:** ~650/2.875 (tur 1–13; 188 düzeltme).

**KARAR-16 Concept Batch 34 (2026-12-08, UYGULANDI — denetim turu 13,
kayıt 651–705, VERIFIED serisi, Amaltus KR-40k on-teyitli):** **15
düzeltme** + **6 yeni kavram** (INFANTRY, IRRELIGIOUS, KYRGYZ, PEACOCK,
VITRIOL, UPRIGHT) + **GRAIN değer düzeltmesi** ('Köpek dişi'→'tahıl,
hububat (başaklı tahıllar)' — Amaltus kabru: хьэцэпэцэ = колосовые,
злаковые, хлебные растения). `validate:data` PASS. Öne çıkanlar: куэпкъ
`ELBOW→THIGH` (uyluk), хьэбз `DOG→GREYHOUND` (tazı), гулъ
`PLANT_KINGDOM→MUSHROOM` (mantar), гъэриб `MAN→GUEST` (misafir), гулъэ
`VEHICLE→LOVE` (sevgi), тхуей `MARK→OAK` (meşe), лъэсыдзэ `FOOT→INFANTRY`
(yaya asker — лъэ sye = ayak + дзэ = ordu), дыщэджэд `GOLDSMITH→PEACOCK`
(тыщэ=altın + джэд=kuş → tavus), мыващхъуэ `BLUE→VITRIOL` (kölez taşı),
пыжьей `TREE→WALNUT` (ceviz), шыщхьэмыгъазэу `CROWN_OF_HEAD→UPRIGHT`
(dimdik), къэлэлэн `LOOSEN→SAG` (sarkmak). Amaltus teyidiyle düşenler:
шордакъ BALCONY, цыпэ HAIR, ужэгъун BORE, хъыджэбзыжь OLD_MAID. Bulanık
ertelendi: къэгъэпсэужын (kausatif), гъэпцӀэн, къэгъэкӀыжын.
**Yarış notu:** veri yazımı paralel explanations oturumunun işlenmemiş
paketinin (396 silinen + 834 değişen kayıt) çalışma ağacında beklediği
anda yapıldı; 15 düzeltme + registry değişikliği diskte, data commit'i
paralel oturum durulunca atılacak (V-serisi yarış protokolü).

**KARAR-16 Concept Batch 35 (2026-12-09, UYGULANDI — denetim turu 14,
dilim 1175–1229, Amaltus KR-40k teyitli):** **19 düzeltme** + **9 yeni
kavram** (STIRRUP, GALL, FRYING_PAN, THEME, DAMPER, ALBANIAN,
GENTLENESS, ILL_MANNEREDNESS, ABA) + **3 çeviri düzeltmesi** (тебэ
'Fırın tepsisi'→'tava'; къызыхуэтыншэу 'İhtiyaç içinde'→ters çeviri —
Amaltus: обеспеченно; епэсын 'hakketmek'→'birini bir şeye layık görmek'
+ eksik RU tamamlaması). `validate:data` PASS. Öne çıkanlar: елъыхын
`SEA→JUMP` (спрыгивать — atlamak!), лъэрыгъ `CRAFT→STIRRUP` (стремя —
üzengi), зэз `BODY_PART→GALL` (желчь — öd/safra), тебэ `TONGUE→FRYING_PAN`
(сковородка — tava), темэ `KALMYK→THEME` (тема — konu!), тегъэлъадэ
`GRANDFATHER→DAMPER` (печная задвижка — soba sürgüsü), къыщыхутэн
`COMPASSION→FIND_ONESELF` (оказаться), фыгъуэ `DECAY→ENVY` (зависть),
гурымыкъ `PERSONALITY→STUBBORN` (упрямый), албан `MAN→ALBANIAN`
(албанец), хьэрэмыгъэншагъэ `MORALITY→GENTLENESS` (бесхитростность),
щэныншагъэ `BAD→ILL_MANNEREDNESS` (невоспитанность), абэ `CLOTHES→ABA`
(риза — din cübbesi), шынагъэншэу `FEAR→BRAVELY` (бесстрашно),
хуэзэшын `FOR→YEARN`, лъэбыцэ `SOLE→SHAGGY_LEGGED`, хъурджауэ
`SCOLD→REPROACH`, къызыхуэтыншэу `WELL→PROSPEROUS`, епэсын
`BODY_PART→DESERVE`. Ertelenen: кхъуахъуэ SHEPHERD (дом çobanı — SWINEHERD
önerisi değerlendirilecek), штукатур PLASTER, зэрыпсэун MEANS, мае
NUTRITIOUS (eşleşiyor).
**Liste yeniden kurma notu (2026-12-09):** `storage/_audit_listesi.json`
silindiği için git geçmişinden yeniden üretildi (küme farkı: `76d318f1`
04:53 → `c886d8e8` 20:10 açıklama kazanan kayıtlar; 3.899 kayıt —
orijinal ~2.875 + gün içi paralel seriler). Tur 13'ün bittiği içerik
sınırı yeni listede ~1174; tur 14 dilimi 1175–1229. Kalan ~2.670 kayıt.
**Yarış notu:** ilk uygulama 14:30'da paralel pencerede yapıldı;
paralel oturumun dialectVariants yazımı 4 düzeltmeyi (къыщыхутэн,
гурымыкъ, щэныншагъэ, абэ) bayat kopyadan geri yazdı — betik
idempotent yeniden koşarak kurtardı; tüm değişiklikler `e2aebb9c`
içinde commit'lendi. Gizli Kiril `а` (U+0430) düzeltmesi de aynı
pencerede yapıldı (тебэ tr: 'tavа'→'tava').
**Denetim ilerlemesi:** ~760/2.875 orijinal (tur 1–14; 222 düzeltme).

**KARAR-16 Concept Batch 36 (2026-12-09, UYGULANDI — denetim turu 15,
dilim 1230–1284, Amaltus KR-40k teyitli):** **27 düzeltme** + **16 yeni
kavram** (HOARSENESS, CORN_CRIB, ICEBREAKER, SOWING_SEASON,
PSYCHIATRIC_HOSPITAL, RESORT, REEXAMINE, ROACH, VETCH, BIRTHMARK,
BATTALION, LATHE, SILK_KERCHIEF, DILAPIDATION, SATIN, DRIZZLE) + **2
registry değer düzeltmesi** (SURRENDER 'ımtıyazat'→'teslim olmak,
teslimiyet'; MOCK 'yapma'→'alay etmek, takılmak') + **7 çeviri
düzeltmesi** (фиин 'islik çalmak'→'ıslık çalmak'; еплъыжын
'rethink'→'yeniden incelemek'; шылэхъар 'ipekböceği'→'ipek şal' — Amaltus:
шелковый платок, ipekböceği değil!; алътес '1. satin; 2. satin.'→'saten
(atlas kumaşı)'; къепсэпсэуэн 'serpelemek'→'çisenti biçiminde yağmak';
алабгъуэ 'Çamışak'→'kızkayası balığı' — Amaltus: плотва; зэмызэгъыныгъэ
'ihtilâfli'→'anlaşmazlık, ihtilaf, çelişki'). `validate:data` PASS. Öne
çıkanlar: ду `FOR→CORN_CRIB` (сапед — mısır ambarı), мылкъутэ
`FOR→ICEBREAKER` (ледокол), фиин `DECAY→WHISTLE` (свистеть — ıslık!),
анэл `GRANDMOTHER→BIRTHMARK` (родинка — ben!), батальон
`BODY_PART→BATTALION` (tabur), лъэрыгу `AGRICULTURE→LATHE` (токарный
станок — torna), курорт `LIFE_PARTNER→RESORT`, зытын
`SUITOR→SURRENDER` (сдаться), хъырхъ `CONE→HOARSENESS` (хрипота), зэхэнэн
`CONE→CATCH_FIRE` (зажечься), къащ `GARDEN→VETCH` (вика — fiğ), цыджанэ
`LAKE_POND→SWEATER` (свитер), махагъэ `HOLIDAY→DILAPIDATION` (ветхость),
къепсэпсэуэн `LIFE_PARTNER→DRIZZLE` (моросить — çisenti!). **Yarış
notu:** ilk yazım denemesi paralel explanations oturumuyla aynı anda
dosyaya yazarken Errno 22 ile başarısız oldu (dosya zarar görmedi,
doğrulandı); paralel yazım durulunca ikinci deneme başarılı. Veri
commit'i paralel paketle birleştirilecek (85 işlenmemiş kayıt working
tree'de).
**Denetim ilerlemesi:** ~815/2.875 orijinal (tur 1–15; 249 düzeltme).

**KARAR-16 Concept Batch 37 (2026-12-09, UYGULANDI — denetim turu 16,
dilim 1285–1339, Amaltus KR-40k teyitli):** **26 düzeltme** + **14 yeni
kavram** (FURROW, SOFTHEARTED, CORNCRAKE, NEEDLE_EYE, FULL_STOP, BEEF,
GOOSEHERD, ARMY_COMMANDER, CONQUEST, FALL_UPON, WATER_SPRING,
BOTTLE_GOURD, LOOK_ALIKE, LIVE_WELL) + **8 çeviri düzeltmesi**
(цинк 'galvaniz'→'çinko'; мастэнэ 'iğnedeliği'→'iğne kulağı'; тхъэн
'mutlu, olmak'→'rahat ve bolluk içinde yaşamak'; къэзэуныгъэ 'Savaş
hali'→'fethetme'; псынащхьэ 'pinarbaşi'→'pınar başı'; ещхьыркъабзэ
'tıpatıp'→'tıpatıp benzeyen'; ечэнджэщын 'tavsiye etmek'→'danışmak';
адэжынэ 'Küçük toykuşu'→'kır kilavuzu'). `validate:data` PASS. Öne
çıkanlar: тхъэн `BLUE→LIVE_WELL` (жить вольготно — mutlu yaşamak,
mavi değil!), чырэ `WEREWOLF→CARAVAN` (обоз — kervan, kurt adam
değil!), гъэпщтырын `YEAR→WARM` (разогревать — ısıtmak!), уанэгу
`GRANDMOTHER→SADDLE_BOW` (eyer kaşı), цинк `ONE→ZINC` (çinko), былымыл
`FOR→BEEF` (говядина), мастэнэ `CRAFT→NEEDLE_EYE` (игольное ушко),
къытридзэн `EYEBROW→FALL_UPON` (о лучах — ışınların düşmesi),
псынащхьэ `PLACE→WATER_SPRING` (родник), фэлъыркъэб `KITCHEN→BOTTLE_GOURD`
(горлянка), накъырапщэ `MORNING→BUGLER` (горнист), адэжынэ
`ANIMAL→CORNCRAKE` (коростель), дзэзешэ `DIVISION_COMMANDER→ARMY_COMMANDER`
(полководец), къазыхъуэ `GOOSE→GOOSEHERD` (гусятница), зэхэгъэжьэн
`MOUTH→FRY` (жарить вместе), хьэзырын `ACTION→GET_READY`, тхьэмпищ
`LEAF→CLOVER` (клевер), пхъэгулъ `CHERRY→PLUM` (алыча), точкэ
`STOP→FULL_STOP`, хьэулеин `ACTION→LOITER`, вагъэбдзумэ
`STAR→FURROW` (пласт земли), гухэ `AFFECTION→SOFTHEARTED`,
фыгъуэнэд `PERSON→ENVIOUS`, ещхьыркъабзэ `TONGUE→LOOK_ALIKE` (вылитый).
Ertelenen: чынт TRIBE (Nart halkı — genel kabul), зытехын TAKE,
къэгъэчэн IRRITATE (çok anlamlı). **Veri commit'i:** Batch 36
`a8722f0d` içinde commit'lendi ve doğrulandı; Batch 37 paralel examples
paketini bekliyor (860 kayıt working tree'de).
**Denetim ilerlemesi:** ~870/2.875 orijinal (tur 1–16; 275 düzeltme).

**KARAR-16 Concept Batch 38 (2026-12-09, UYGULANDI — denetim turu 17,
dilim 1340–1394, Amaltus KR-40k teyitli):** **16 düzeltme** + **12 yeni
kavram** (IN_NINES, IN_UNISON, BY_YOURSELVES, SUPERFICIALLY,
LITERARY_IMAGE, BLUING, DOG_BREEDER, OH_SURPRISE, INCOMPARABLE, CHALK,
BURST_IN, BACK_OF_HOUSE) + **6 çeviri düzeltmesi** (фэр-фэру 'renk
renk'→'siz kendiniz' — Amaltus: вы сами, renk değil!; ялей 'mucize'→
'benzersiz, eşsiz'; образ 'hayat, yasam'→'imge; tasvir edilen karakter';
музей 'müzecı'→'müze'; ежьужь 'yabani ot'→'deve dikeni'; котлет
'köfteci'→'köfte, pirzola'). `validate:data` PASS. Öne çıkanlar: мел
`FAMILY→CHALK` (мел — tebeşir, aile değil!), ялей `ALL→INCOMPARABLE`
(бесподобный), шыгъуэгу `SUGAR→BACK_OF_HOUSE` (тыльная сторона дома —
arka avlu, şeker değil!), фэр-фэру `YOU→BY_YOURSELVES`, ана-а
`WELL→OH_SURPRISE` (kadın konuşması ünlemi), дэзэрыгуэн
`ACTION→BURST_IN` (гурьбой ворваться), купрауз `BLUE→BLUING` (синька —
çivit), образ `FOR→LITERARY_IMAGE`, ежьужь `SELF→THISTLE`
(чертополох), ажьмыжь `BLIND→UNDERDEVELOPED`, мэхъашэ
`QUICK→HOT_TEMPERED`, бгъурыбгъу `SURFACE→IN_NINES` (по девять), фирмэ
`GROUP→COMPANY`, щхьэтелъэфу `OVER_DRAG→SUPERFICIALLY`, хьэзешэ
`DOGCATCHER→DOG_BREEDER` (собаковод). **Convergence:** дзыбэ
(THROW→FLAWED_PERSON), зэхуэдэн (SOME→BE_ALIKE), едыгъуэн
(YESTERDAY→STEAL), лэрыпс (PARALYZED→CHAIN) + котлет tr düzeltmesi
paralel oturumun `362041bf` (P0: 14 kavram) paketinde önceden
yapılmış — bu turda atlandı. Ertelenen: хъыданижь RAGS (Amaltus'ta
bulunamadı), мэжджыт BUILDING_RELIGIOUS (cami — genel kabul),
вагъуэбэ STAR (Delfin Takımyıldızı). **Veri commit'i:** Batch 37 HEAD'de
doğrulandı; Batch 38 paralel paketi bekliyor.
**Denetim ilerlemesi:** ~925/2.875 orijinal (tur 1–17; 295 düzeltme).

**KARAR-16 Concept Batch 39 (2026-12-10, UYGULANDI — denetim turu 18,
dilim 1395–1449, Amaltus KR-40k teyitli):** **21 düzeltme** + **14 yeni
kavram** (SKY_GOD, CAUL, WHIRLPOOL, KEEP_SILENT, REED_MAT, TREELESS,
BIRD_CROP, HERD_TOGETHER, SMOKER, GRAVY_BOAT, BRIGADE, INVITE,
SCORCHING_HEAT, STINGY) + **1 registry değer düzeltmesi** (SWEDISH
'Swedish'→'İsveçli') + **5 çeviri düzeltmesi** (incl. хъыданижь
'besmelesiz'→'yırtık pırtı, eskimiş bez' — kullanıcı kaynak teyidi:
хъыдан = пелёнка/eski bez; нэгэгъу 'karin'→'kuş kursağı'; тутынафэ
'tıryakı'→'tiryaki'; хуепсэлъэн 'hitaben konuşmak'→'birinin hatırı için
konuşmak'; уащхъуэ tr tanım netleştirmesi). `validate:data` PASS. Öne
çıkanlar: пшынын `DEER→REPAY` (borç ödemek — geyik değil!), хуабэвэх
`PYATIGORSK→SCORCHING_HEAT` (жарища — şehir değil, bunaltıcı sıcak!),
архъуанэ `GRANDMOTHER→WHIRLPOOL` (водоворот — girdap!), уащхъуэ
`BLUE→SKY_GOD` (бог неба Уашхо — gök tanrısı), нэщыпхъуэ `FAMILY→CAUL`
(doğum zarı), къэзэр `SPARE→STINGY` (скупой — hasis), шыпсылъэ
`WOOD→GRAVY_BOAT` (соусник — sos kabı), тутынафэ `SKIN→SMOKER`
(курильщик — tiryaki!), нэгэгъу `PERSON→BIRD_CROP` (kuş kursağı),
псырылъэ `AGRICULTURE→HEMP`, хуепсэлъэн `SUITOR→INTERCEDE`, егъэблэгъэн
`GUEST→INVITE`, бригадэ `ARMY→BRIGADE`, швед `PERSON→SWEDISH`.
Ertelenen: зэтедэн SEW (kat kat dikmek — Amaltus teyitli, doğru), бу
MOO, теужын STOP, гувэн LATE vb. **Yazım protokolü değişikliği
(2026-12-10, kullanıcı talimatı):** `public/data/linguistic/*`
dosyalarında indent YASAK — yalnızca compact yazım; 20 sn hash
stabilite kontrolü + `.bak_YYYYMMDD-HHMMSS` yedeği + `.tmp` →
`os.replace` atomik taşıma + validate PASS zorunlu. Bu batch'ten
itibaren tüm betikler bu protokolle yazar.
**Denetim ilerlemesi:** ~980/2.875 orijinal (tur 1–18; 321 düzeltme).

**KARAR-16 Concept Batch 40 (2026-12-10, UYGULANDI — denetim turu 19,
dilim 1450–1504, Amaltus KR-40k teyitli):** **21 düzeltme** + **15 yeni
kavram** (SLEDGEHAMMER, RACEHORSE, AWN, TO_BITS, MEADOW, SULLEN, ENVELOP,
SCREW_THREAD, INTESTINAL_WORM, OPPOSE, NIGHT_WATCH, PUT_ON_HEAD,
MAKE_STRIKE, SUBTRAHEND, BINOCULARS) + **1 registry değer düzeltmesi**
(WORM 'olmak'→'solucan, kurt' — çöp değer) + **6 çeviri düzeltmesi**
(хьэрш 'space'→'ahiret, öteki dünya' — Amaltus: загробный мир; плъырын
'dadılık'→'gece nöbetinde hayvanları korumak'; дэфтэр 'dokümanli'→
'belge (eski kullanım)'; хьэцыпэ; удзылъэ; тхыхь). `validate:data` PASS.
Öne çıkanlar: шыгъажэш `DEER→RACEHORSE` (скаковая лошадь — yarış atı,
geyik değil!), маркуэ `GREEN→INTESTINAL_WORM` (глист — bağırsak
solucanı, yeşil değil!), хьэрш `EXPENSE→AFTERLIFE` (загробный мир —
ahiret!), вагъэмбэкъу `STAR→FURROW` (борозда — karık), къыхах
`CROWN_OF_HEAD→SUBTRAHEND` (вычитаемое — matematik çıkanı!), нэрыплъэ
`VISIBILITY→BINOCULARS` (бинокль — dürbün), зытедзын
`SUITOR→THROW_OFF`, зэкъуэувэн `OTHER→UNITE`, рецензэ
`CRITICISE→REVIEW`, уадэшхуэ `CRAFT→SLEDGEHAMMER`, плъырын
`SEE_LOVE→NIGHT_WATCH`, щхьэрыкъуэн `HEAD_COVER→PUT_ON_HEAD`.
Ertelenen: дэфтэр DOCUMENT (Amaltus: устар. документ — doğru, tr
düzeltildi), егъэуэн MAKE_STRIKE (kausatif). **Veri commit'i:** Batch 39
HEAD'de doğrulandı; Batch 40 paralel paketi bekliyor.
**Denetim ilerlemesi:** ~1.035/2.875 orijinal (tur 1–19; 347 düzeltme).

**KARAR-16 Concept Batch 41 (2026-12-10, UYGULANDI — denetim turu 20,
dilim 1505–1559, Amaltus KR-40k teyitli):** **27 düzeltme** + **15 yeni
kavram** (BE_CURED, POULTRY_FOOT_MARK, CONTEMPLATION, SPLEEN,
DINING_COMPANION, COFFIN, KISS_SB, YOURS_PL, LEPROSY, FAIR_HAIRED,
WORDLESSLY, WATER_MINT, BIG_DIPPER, CARGO_LOADER, MORALIZE) + **6
registry değer düzeltmesi** (ANIMAL 'öküz'→'hayvan', PROFESSION
'çoban'→'meslek', BED_COVER 'Kırım yarımadası'→'yatak örtüsü, pike', ITEM
'damkoruğuıspanyol'→'nesne, öğe', FOOT_SOLE_NAIL 'sterılızasyon'→'ayak
tabanı işareti', AUGUST 'yaz sonu'→'Ağustos') + **14 çeviri düzeltmesi**
(зызэхэуфэн 'büzülmek'→'kaşlarını çatmak', лъабзэ
'sterılızasyon'→'kümes hayvanlarının ayak işareti', дытэн 'sirimak',
егъэшхын 'iaşe', шхэгъу 'dıne'→'yemek arkadaşı', бэн 'anitkabir'→'tabut',
басмэ 'basmaci', чыржын 'mecac', нэхутхьэху 'blond, fair',
мэлыхъуэсабын 'damkoruğuıspanyol'→'su nanesi', хъупэн 'istenmek'→'tam
olgunlaşmak', шыгъажэш 'racehorse...') + **`111` eski `concept !=
conceptId` senkronizasyonu (`111 → 0`)**. `validate:data 22/22` PASS.
Öne çıkanlar: зыжьэдэшэн `MOUTH→INHALE_MOUTH`, зызэхэуфэн `SKIN→FROWN`,
зыгъэхъужын `LIFE_PARTNER→BE_CURED`, дытэн `FOR→STITCH_QUILT`, чэ
`CHERRY→SPLEEN`, шхэгъу `TIME→DINING_COMPANION`, хъупхъэ
`PLANT_KINGDOM→DILIGENT`, бэн `BED_COVER→COFFIN`, ебэун
`ACTION→KISS_SB`, чыржын `FOOD→CORN_BREAD_PASTRY`, хъэрахъэ
`BREEZE→FRIVOLOUS`, фыфей `DECAY→YOURS_PL`, лышх `MEAT→LEPROSY`,
нэхутхьэху `LIGHT→FAIR_HAIRED`, мэлыхъуэсабын `ITEM→WATER_MINT`, щомыщ
`ANIMAL→LYNX`, вагъуэзэшибл `STAR→BIG_DIPPER`, хъуахуэ
`PLANT_JUICE→SAWDUST`, хьэлъэзехьэ `PROFESSION→CARGO_LOADER`, хъупэн
`BODY_PART→RIPEN`, ущиен `ONE→MORALIZE`, гузэвэх `EMOTION→RESTLESS`.
**Denetim ilerlemesi:** ~1.090/2.875 orijinal (tur 1–20; 374 düzeltme;
sıradaki: turu 21, dilim 1560+).

**KARAR-16 Concept Batch 42 (2026-12-10, UYGULANDI — denetim turu 21,
dilim 1560–1614, Amaltus KR-40k teyitli):** **22 düzeltme** + **16 yeni
kavram** (GOALKEEPER, WOODEN_MALLET, TEETOTALER, NASAL_VOICED, PHILOLOGY,
ROAM, CRAWL_BEHIND, DESPITE, FIELD_BORDER, PHILOSOPHY, FLOW_OFF,
MULTIPLICAND, TRIANGULAR_PIECE, FEMALE, LIBZHA, UNHARVESTED_GRAIN) + **5
registry değer düzeltmesi** (DOG 'Arpa'→'köpek', ENCOUNTER
'cevap'→'karşılaşma, buluşma, karşılama', TEXTILE 'tarla sınırı'→'kumaş,
dokuma, tekstil', DEGERLENDIRME 'bes'→'değerlendirme, not, puan',
QUANTITY 'onca'→'miktar, nicelik') + **12 çeviri düzeltmesi**
(гъуащхьэтет 'goalkeeper'→'kaleci', ур 'şu'→'ahşap tokmak', клуб
'klüb, klüp'→'kulüp, dernek', емыфэ 'sober'→'içki içmeyen, ayık kimse',
нормэ 'düzgülü', бэкъу 'groin'→'kasık bölgesi, apış arası', оценкэ
'bes'→'not, puan, değerlendirme', къыпыжын 'expire'→'üzerinden akıp
süzülmek', хуэгубжьын 'DARILMAK birine ~', зэрыуэн 'birbirine
vurmak'→'çıkmak, burkulmak (eklem)', жьуджалэ 'Deve elması', гъасэ
'terbiye, eğitim'→'biçilmiş fakat henüz harmanlanmamış ekin') +
`L-PCHEY` (`etymologyType: 'native'`, `etymology`, `ar: 'زان شرقي'`
tamamı -> `AR boş: 0`). `validate:data 22/22` PASS.
Öne çıkanlar: гъуащхьэтет `CROWN_OF_HEAD→GOALKEEPER`, ур
`UNPLEASANT→WOODEN_MALLET`, емыфэ `SKIN→TEETOTALER`, пэгъым
`COMPANION→NASAL_VOICED`, къэзан `MAN→ETHNONYM`, филологие
`DECAY→PHILOLOGY`, къэущыхьын `COMPASSION→ROAM`, къуэпщхьэн
`CROWN_OF_HEAD→CRAWL_BEHIND`, бэкъу `STEP→GROIN`, къыпэмынэу `NOT→DESPITE`,
дэнагъэ `TEXTILE→FIELD_BORDER`, философие `DECAY→PHILOSOPHY`, къыпыжын
`RUN→FLOW_OFF`, ягъэбагъуэ `PLANT_JUICE→MULTIPLICAND`, хьэбзыпэ
`QUANTITY→TRIANGULAR_PIECE`, бзы `BARLEY→FEMALE`, хуэгубжьын
`SHOUT→SCOLD`, жьуджалэ `PLANT→THISTLE`, зэрыуэн `LOVE→DISLOCATE`,
лыбжьэ `TIME→LIBZHA`, гъасэ `WRITE→UNHARVESTED_GRAIN`.
**Denetim ilerlemesi:** ~1.145/2.875 orijinal (tur 1–21; 396 düzeltme;
sıradaki: turu 22, dilim 1615+).

**KARAR-16 Concept Batch 43 (2026-12-10, UYGULANDI — denetim turu 20
artıkları, paralel Batch 41 ile aynı dilimden kalan, Amaltus KR-40k
teyitli):** **3 düzeltme** + **3 yeni kavram** (FOOT_SIDE,
FATTENED_LIVESTOCK, TAT). `validate:data` PASS. Düzeltmeler: лъэбгъу
`FOOT→FOOT_SIDE` (наружный край ступни — ayağın dış kenarı), ехъу
`LIVESTOCK→FATTENED_LIVESTOCK` (нагульный скот — otlatmada besilen
hayvan), тат `ETHNONYM→TAT` (tat — Kafkas İran halkı; ALBANIAN/KYRGYZ
örüntüsü). **Not:** İki denetim süreci aynı dilimde (1505–1559)
çalıştı — paralel oturumun Batch 41'i 27 düzeltme uyguladıktan sonra
bu tarama kalan 3'ü yakaladı; dilimin 52/55'i ilk geçişte doğruydu.
Veri commit'i paralel paketi bekliyor.

**KARAR-16 Concept Batch 44 (2026-12-10, UYGULANDI — denetim turu 22,
dilim 1615–1669, Amaltus KR-40k teyitli):** **23 düzeltme** + **12 yeni
kavram** (SHEPHERD_GREETING, SHOULDER, TIPTOE_LIMP, SHEEPSKIN,
HOARSE_VOICE, PROGRAM, PARSNIP, ANGEL_OF_DEATH, CZECH, TWIG, SLAM_SHUT,
GROW_MUDDY) + **9 registry değer düzeltmesi** (BODY_PART 'burun'→'vücut
bölümü, organ', SOCK_LEGWARMER 'çerkes dansları'→'tozluk, yün
çorap/dolak', BUILDING_MATERIAL 'ekipman'→'yapı/inşaat malzemesi', MONTH
'ay (takvim'→'ay (takvim)', VEGETABLE 'Domates'→'sebze', EXHAUSTED
'azrail'→'bitkin, tükenmiş', DOCUMENT 'liste'→'belge, evrak', FOR
'kiz kardes'→'için, amacıyla', TUBERCULOSIS 'Verem'→'verem, tüberküloz') +
**12 çeviri düzeltmesi** (уащхъуэ 'Uaçхъуэ'→'Uaşhuo' — son `trCyrillic:
1 → 0`, дамащхьэ, лъапэрыфэ 'çerkes dansları', дыжь, аргъей 'BALIK
som~ı', программэ, къайгъэншэу, гыныху, псэхэх 'soluklanma, mola',
егъэдэн 'ikna, etmek, razı', зэтеуэн 'üst üste vurmak', къэутхъуэн) + **1
POS düzeltmesi** (`L-VERIFIED-01779` кхъуэн `verb → noun`: Amaltus
свиноматка). `validate:data 22/22` PASS.
Öne çıkanlar: бохъу `PLANT_JUICE→SHEPHERD_GREETING`, дамащхьэ
`BODY_PART→SHOULDER`, лъапэрыфэ `SOCK_LEGWARMER→TIPTOE_LIMP`, дыжь
`SILVER→SHEEPSKIN`, макъей `PLANT_JUICE→HOARSE_VOICE`, программэ
`YAZILIM→PROGRAM`, къайгъэншэу `KALMYK→PEACEFULLY`, къэбзеин
`FOR→LICK_CLEAN`, поляк `MAN→POLISH`, май `MONTH→MAY`, гыныху
`VEGETABLE→PARSNIP`, псэхэх `EXHAUSTED→ANGEL_OF_DEATH`, егъэдэн
`BIG_WORK→PERSUADE`, чех `ETHNONYM→CZECH`, чымпэ `TREE→TWIG`, лэжьэрей
`WORK→DILIGENT`, убэ `POOR→SLANDER`, договор `DOCUMENT→THE_CONTRACT`,
зэтеуэн `FALL→SLAM_SHUT`, медаль `CONE→MEDAL`, мэлыжьыхь `TIME→APRIL`,
къэутхъуэн `FOR→GROW_MUDDY`, тхьэмбылей `DISEASE→TUBERCULOSIS`.
**Denetim ilerlemesi:** ~1.200/2.875 orijinal (tur 1–22; 422 düzeltme;
sıradaki: turu 23, dilim 1670+).

**KARAR-16 Concept Batch 45 (2026-12-10, UYGULANDI — denetim turu 23,
dilim 1670–1724, Amaltus KR-40k teyitli):** **2 düzeltme** + **1 yeni
kavram** (SHOW_MERCY) + **1 çeviri düzeltmesi**. `validate:data` PASS.
**Dilim çok temiz: 53/55 kayıt doğru eşleşti.** Düzeltmeler: хуэгъэплъэн
`HEAT→SHOW_MERCY` (проявить добросердечие — merhamet göstermek, ısı
değil!), дыгъэмыхъуэ `SHADE→NORTH` (теневая сторона — gölge/kuzey tarafı;
tr zaten 'kuzey' diyordu). Veri commit'i paralel paketi bekliyor.
**Denetim ilerlemesi:** ~1.255/2.875 orijinal (tur 1–23; 429 düzeltme;
sıradaki: turu 24, dilim 1725+).

**KARAR-16 Concept Batch 46 (2026-12-10, UYGULANDI — denetim turu 24,
dilim 1725–1779, Amaltus KR-40k teyitli):** **2 düzeltme** + **2 yeni
kavram** (LOOK_AT_THAT, EVEN_MORE). `validate:data` PASS. **Dilim yine
çok temiz: 53/55.** Düzeltmeler: арелъ `LOOK→LOOK_AT_THAT` (частица
вишь — "bak hele!" edatı), нэхъыбэж `COMPARISON→EVEN_MORE` (ещё
больше). **Araç notu:** `_scripts/Almatus_Sozlukleri.py` paralel
oturumca güncelleyiciye dönüştürüldüğü için teyitler
`_scripts/Almatus_Sozlukleri_Yedek.py` ile yapılıyor. Veri commit'i
paralel paketi bekliyor.
**Denetim ilerlemesi:** ~1.310/2.875 orijinal (tur 1–24; 431 düzeltme;
sıradaki: turu 25, dilim 1780+).

**KARAR-16 Concept Batch 47 (2026-12-10, UYGULANDI — denetim turu 25,
dilim 1780–1834, Amaltus KR-40k teyitli):** **1 düzeltme** + **1 yeni
kavram** (BESLENEY). `validate:data` PASS. **Dilim en temizi: 54/55
kayıt doğru eşleşti.** Düzeltme: беслъэней `ETHNONYM→BESLENEY`
(бесленейцы — Besleney, Adığe etnik grubu; TAT/CZECH örüntüsü). Veri
commit'i paralel paketi bekliyor.
**Denetim ilerlemesi:** ~1.365/2.875 orijinal (tur 1–25; 432 düzeltme;
sıradaki: turu 26, dilim 1835+).

**KARAR-16 Concept Batch 45 (2026-12-10, UYGULANDI — denetim turu 23,
dilim 1670–1724, Amaltus KR-40k teyitli):** **24 düzeltme** + **19 yeni
kavram** (CONTRARILY, WATERFALL, AWAKEN_INTEREST, FEARLESSNESS, BURN_ALL,
WELL_SEASONED, CRAYFISH, ARMENIAN, DRIVE_UP_TO, DEPARTMENT,
SMELL_OF_MOULD, BRIDAL_CHAMBER, ROLL_BEHIND, ARSHIN, QUINCE,
GLUE_ADHESIVE, BE_ILL_MANNERED, GUNPOWDER_CHARGE, RUN_AWAY_FROM) + **6
registry değer düzeltmesi** (EARTH_GLOBE 'Şelale'→'yerküre, dünya
küresi', CRAB 'ormana'→'yengeç', SOUP_BROTH 'Zamk'→'et suyu, çorba',
SHADE 'kuzey'→'gölge, güneşsiz/kuzey taraf', CIGARETTECASE 'cigarette
case'→'sigara tabakası, tütün kutusu', FIRST_MEETING 'first meeting'→'ilk
buluşma, ilk karşılaşma') + **12 çeviri düzeltmesi** (пхэнжу, зэтегъэсхьэн
'üst üste bindirmek'→'hepsini yakıp kül etmek', бгъэдэхуэн, пытхэн
'yazili', ашэху 'akdari', гъуэтэрымэ 'bulunursa'→'küf kokusu', лэгъунэ
'oda, yatak'→'gelin-damat odası', шхэпс 'Zamk', бдзумэ 'Tokmak', хьэлыншэн
'terbıyesız', узэдыгъуэ 'charge, cartridge'→'bir atımlık barut hakkı',
къыбгъэдэжын) + **`7` eski/paralel `concept != conceptId`
senkronizasyonu (`7 → 0`)**. `validate:data 22/22` PASS.
Öne çıkanlar: пхэнжу `NOT→CONTRARILY`, псыкъелъэ `EARTH_GLOBE→WATERFALL`,
мэхъыч `GRANDMOTHER→CLOVE`, хуэгъэушын `FOR→AWAKEN_INTEREST`, пежьэн
`MOUTH→GO_MEET`, шынагъэншагъэ `DEER→FEARLESSNESS`, зэтегъэсхьэн
`SEA→BURN_ALL`, зэщыщхъу `COMPASSION→WELL_SEASONED`, елыркъэш
`CRAB→CRAYFISH`, армян `MAN→ARMENIAN`, бгъэдэхуэн `EAGLE→DRIVE_UP_TO`,
отдел `BINDING→DEPARTMENT`, гъуэтэрымэ `YELLOW→SMELL_OF_MOULD`, лэгъунэ
`HOUSEWIFE→BRIDAL_CHAMBER`, къуэгъэлъэдэн `HOUSE→ROLL_BEHIND`, арщын
`OLD→ARSHIN`, хьэиуэ `PLANT_KINGDOM→QUINCE`, шхэпс
`SOUP_BROTH→GLUE_ADHESIVE`, бдзумэ `EYEBROW→WOODEN_MALLET`, хьэлыншэн
`ACTION→BE_ILL_MANNERED`, гъуабжафэ `SKIN→BROWN`, узэдыгъуэ
`FOR→GUNPOWDER_CHARGE`, къыбгъэдэжын `EAGLE→RUN_AWAY_FROM`, зыхэхун
`PETROLEUM→EXPEL`.
**KARAR-16 Concept Batch 46 (2026-12-10, UYGULANDI — denetim turu 24, dilim 1725–1779, Amaltus KR-40k teyitli, script `_inceleme/karar16_concept_batch46.py`):** `validate:data` PASS (**24 düzeltme** + **13 yeni kavram** (`HONEY_WATER`, `DISTRACT`, `RIDDLE_PUZZLE`, `ROSEHIP`, `MINISTRY`, `PASTE_INTO`, `ARCHER`, `BOILED_WATER`, `DEFINITION`, `COMMANDER`, `SLOW_GROWING`, `TELEGRAM`, `GOOSE_FEATHER`) + **6 registry değer düzeltmesi** (`MARTEN`, `LAZY`, `USELESS`, `BADLY`, `SOUR_CHERRY`, `BRUISE`) + **9 çeviri düzeltmesi** + **1 senkron** `L-PSYUDZ` `YARD→HORSETAIL`). Öne çıkan düzeltmeler: тэхъуанэжьей `GRANDMOTHER→COTTAGE` (tr `'köyevı'→'küçük ev, kulübe, köy evi'`), фоупс `WATER→HONEY_WATER` (tr `'şekerkamişi'→'ballı su...'`), гъэбэлэрыгъын `YEAR→DISTRACT` (tr `'ihmal ettirmek'→'dikkatini dağıtmak, oyalamak; ihmal ettirmek'`), къуажэхь `VILLAGE→RIDDLE_PUZZLE`, хьэцыбанэ `PLANT_KINGDOM→ROSEHIP`, министерствэ `ONE→MINISTRY`, дэшхэн `EAT→PASTE_INTO` (вклеить anlamıyla eşlendi), арыншами `ONCE→ANYWAY`, шабзауэ `SAVAS→ARCHER` (tr `'atici'→'okçu, yay atıcısı'`), псывэ `MIND→BOILED_WATER`, егъэжэн `BIG_WORK→SIC` (tr `'bekletmek'→'üzerine salmak, kışkırtmak'`, en `'the dogs'→'sic (dogs) on, set on'`), дзыдзэ `EYEBROW→MARTEN` (tr `'su samuru'→'sansar, ağaç sansarı'`), щыгъэхун `DROP→DIP`, ирипэгэн `BODY_PART→BE_PROUD_OF`, сэбэпыншэу `YARARLI→USELESSLY`, гъэбелджылыныгъэ `THIS_ONE→DEFINITION`, командир `DIVISION_COMMANDER→COMMANDER`, хъугъуей `BADLY→SLOW_GROWING`, тхыкъей `BACK→HUNCHBACK`, зыхуэгъэгусэн `QUARREL→RESENT`, гъэнэхун `CONE→ILLUMINATE` (tr `'körletmek'→'aydınlatmak, ışıklandırmak'`), теудыгъэ `PLANT_KINGDOM→BRUISE` (tr `'cadılaşmak'→'ezik, sıyrık, darbe yarası'`), телеграммэ `MELODY→TELEGRAM`, къазыц `KALMYK→GOOSE_FEATHER`.
**Denetim ilerlemesi:** ~1.310/2.875 orijinal (tur 1–24; 470 düzeltme).

**KARAR-16 Concept Batch 47 (2026-12-10, UYGULANDI — denetim turu 25, dilim 1780–1834, Amaltus KR-40k teyitli, script `_inceleme/karar16_concept_batch47.py`):** `validate:data` PASS (**24 düzeltme** + **15 yeni kavram** (`WIND_SHELTER`, `FRENCH_LANGUAGE`, `FEARLESSLY`, `TRUDGE_TO`, `CHAFF`, `SET_GOAL`, `CUT_SIDE`, `FOLDER`, `PASTE_ONTO`, `GAPER`, `BASHKIR`, `GAUDY`, `LIMITLESSLY`, `RIFLE_BOLT`, `MATTER`) + **5 registry değer düzeltmesi** (`ANKLE_UPPER` `'yuz'→'ayak üstü, ayak sırtı'`, `OBJECT` `'Mevsim'→'nesne, eşya, cisim'`, `KIRALIK` `'ıcar'→'kira, icar, kiralık'`, `FLEA` `'Pire'→'pire'`, `FEAST`) + **16 çeviri düzeltmesi** + **2 senkron** (`L-VERIFIED-01867 хуэгъэплъэн → SHOW_MERCY`, `L-VERIFIED-01959 дыгъэмыхъуэ → NORTH`)). Öne çıkan düzeltmeler: зэжьэхэуэн `RUN→COLLIDE`, жьыпэу `PLACE→WIND_SHELTER`, хъуэпсэгъуэу `LIFE_PARTNER→ATTRACTIVELY`, французыбзэ `TONGUE→FRENCH_LANGUAGE` (tr `'fransız'→'Fransızca, Fransız dili'`), къэмылэнджэжу `FOR→FEARLESSLY` (tr `'yalpalatmadan'→'korkusuzca...'`), нэджэдысын `ACTION→TRUDGE_TO`, хукхъуэ & пыдзахуэ `CEREAL→CHAFF`, фэгъазэ `GREEN→MEASLES` (tr `'kizamik'→'kızamık'`), зыхуэгъэувыжын `GOAL→SET_GOAL`, къэгъэш-нэгъэш `CONE→WINDING`, гуэгъэжын `ACTION→CUT_SIDE` (tr `'yanından koşturup geçirmek'→'yanından parça kesmek...'`), папкэ `LOVE→FOLDER` (tr `'dosyalamak'→'dosya, klasör, evrak dosyası'`), щтауч `STONE→FLINTS`, тешхэн `EAT→PASTE_ONTO` (tr `'üzerinde yemek yemek'→'üzerine yapıştırmak...'`), сэбэпыныгъэ `YARARLI→USEFULNESS`, жьэрыплъэ `WAIT→GAPER`, башкир `MAN→BASHKIR`, тэрэфарэ `CROWN_OF_HEAD→GAUDY`, къызэтеуэн `FALL→COLLAPSE`, мардэншэу `PLANT_JUICE→LIMITLESSLY`, ефэн-ешхэн `EAT→FEAST`, сэмпал `OBJECT→RIFLE_BOLT` (tr `'tetık'→'tüfek sürgüsü, mekanizma; tetik/çakmak'`), материе `WRITE→MATTER`.
**Denetim ilerlemesi:** ~1.365/2.875 orijinal (tur 1–25; 494 düzeltme).

**KARAR-16 Concept Batch 48 (2026-12-10, UYGULANDI — denetim turu 26, dilim 1835–1889, Amaltus KR-40k teyitli, script `_inceleme/karar16_concept_batch48.py`):** `validate:data` PASS (**31 düzeltme** + **17 yeni kavram** (`GET_WORRIED` eksik registry kaydı dahil, `CAUTION`, `FISHING_ROD`, `POUND_GRAIN`, `SHEEPDOG`, `LIMITLESS`, `FURUNCLE`, `FIVE_EACH`, `SILVERY`, `DEFLATE`, `CONSIDER_ONESELF`, `ROMANCE_SONG`, `CARRY_PAST`, `FIRE_STRIKER`, `MAKE_UNDRESS`, `GRAM`, `TIE_TO_END`) + **8 registry değer düzeltmesi** (`FINE` `'cayır'→'para cezası, ceza'`, `POWER` `'derman'→'güç, kuvvet, iktidar'`, `PALENESS` `'cansız'→'solgunluk, beniz sarılığı'`, `YEAST_HOPS` `'Şerbetçi otu'→'şerbetçiotu, şerbetçiotu kozalağı'`, `BAT`, `BABY` `'oğlak'→'bebek, küçük çocuk'`, `WADDLED`, `TAMP`) + **14 çeviri düzeltmesi**). Öne çıkan düzeltmeler: сакъыгъэ `MIND→CAUTION`, пыченэ `CONE→COOKIE`, къунтх `FISHING→FISHING_ROD`, фашист `DECAY→FASCIST`, гун `ACTION→POUND_GRAIN`, кхъухьлъатэзехуэ `VESSEL→PILOT`, тетыгъуэ `POWER→REIGN_PERIOD` (tr `'hâkim'→'hâkimiyet dönemi, iktidar devri'`), тхьэгъэгурым `DEITY→WOOLLY_BURDOCK` (tr `'tabır'→'dulavratotu, keçe yapraklı dulavratotu'`), мэлыхъуэхьэ `ANIMAL→SHEEPDOG` (tr `'çobanköpeğı'→'çoban köpeği, Kafkas çoban köpeği'`), мардэншэ `PLANT_JUICE→LIMITLESS` (tr `'engelsiz'→'sınırsız...'`), зэрыгъэлъэдэн `RUN→COLLIDE_EACH_OTHER`, гуэрэф `BOIL→FURUNCLE`, тхурытху `MARK→FIVE_EACH`, хъумбылэ `VEGETABLE→YEAST_HOPS`, дыжьыныфэ `SILVER→SILVERY`, пщэхын `EXTINGUISH→DEFLATE`, танк `GRANDMOTHER→TANK`, лэу-лэу `BABY→LULLABY`, зэпеуэн `OTHER→COMPETE`, зыкъыщыхъужын `COMPASSION→CONSIDER_ONESELF`, романс `LOVE→ROMANCE_SONG`, къащхъуафэ `SKY→TURQUOISE` (tr `'Mavi mtırak'→'turkuaz, firuze, camgöbeği'`), актер `BOLUM→ACTOR`, къеузын `MOUTH→HURT`, зэблэхын `CARRY→CARRY_PAST` (tr `'rearrange'→'yanından geçirip taşımak...'`), щтэ `STEEL→FIRE_STRIKER` (tr `'ürküntü'→'çakmak demiri, kav çakmağı'`), зыщегъэхын `SEA→MAKE_UNDRESS`, джадэ `GRANDFATHER→WADDLED` (tr `'heybetli'→'paytak yürüyüş...'`, en `'zhy walking vrazvilku'→'waddling, walking with wide-set legs'`), пыпхэн `BED_COVER→TIE_TO_END`, грамм `BEEHIVE→GRAM`, иубэн `SURFACE→TAMP`.
**Denetim ilerlemesi:** ~1.420/2.875 orijinal (tur 1–26; 525 düzeltme).

**KARAR-16 Concept Batch 49 (2026-12-10, UYGULANDI — denetim turu 27, dilim 1890–1944, Amaltus KR-40k teyitli, script `_inceleme/karar16_concept_batch49.py`):** `validate:data` PASS (**20 düzeltme** + **12 yeni kavram** (`SAFFLOWER`, `LONGING`, `SERF`, `MAKE_SCRATCH`, `TAMP_AROUND`, `CLOAK_AND_HOOD`, `ROUGH_HOGWEED`, `HILLY_TERRAIN`, `MAKE_TASTE`, `SOUNDING`, `BASTE`, `SHOULDER`) + **9 registry değer düzeltmesi** (`GAUZE` `'gauze'→'tülbent, gazlı bez'`, `HAZELNUT` `'yan'→'fındık'`, `TEACHER` `'hist. tutor at princely court'→'öğretmen, eğitmen, hoca'`, `CLOTHING` `'Entari'→'giysi, elbise, kıyafet'`, `TELL` `'Söylenti'→'anlatmak, söylemek, nakletmek'`, `GIFT` `'anıt'→'hediye, armağan'`, `CHAOS` `'programlamak'→'karmaşa, kargaşa, kaos'`, `MANNERS` `'manners'→'hal ve hareket, edep, görgü'`, `THREAD` `'zerre'→'iplik, tel, iplikçik'`) + **7 çeviri düzeltmesi**). Öne çıkan düzeltmeler: зэпыдзын `BODY_PART→SORT_OUT` (tr `'kalburlamak'→'kalburlamak, eleyip ayıklamak (tahıl)'`), блыпкъ `ARM→SHOULDER`, псыпс `GAUZE→TRANSPARENT`, зэхьфиран `PLANT_JUICE→SAFFLOWER`, бампӀэ `BOREDOM→LONGING`, пщылӀ `SERVANT_SLAVE→SERF`, гъэлъэпӀэстхъэн `CRUSH→MAKE_SCRATCH` (tr `'tiftiklemek'→'tırmalatmak...'`), кӀэрыубэн `PRESS→TAMP_AROUND` (tr `'Sıvamak'→'etrafını bastırıp sıkıştırmak...'`), щӀакӀуэ-бащлыкъ `CLOTHING→CLOAK_AND_HOOD`, страпил `ROOF→RAFTER`, батыргъэнпэж `PLANT_KINGDOM→ROUGH_HOGWEED` (tr `'tavşancılotukaba'→'kaba tavşancıl otu...'`), ӀуапӀэ `PLACE→THRESHING_FLOOR`, Ӏуатэ `TELL→RUMOR_GOSSIP`, Ӏуащхьэбэ `EXIT→HILLY_TERRAIN`, Ӏубзэ `SPEECH→GIFT`, Ӏугъэхуэн `MAKE_HIT_TARGET_AT→MAKE_TASTE`, ӀукӀейщӀыкӀей `CHAOS→BAD_MANNERED`, ӀукӀэ `EDGE→SOUNDING`, ӀукӀэщӀыкӀэ `SCATTERING→MANNERS`, ӀулӀэн `DIE_FOR→BASTE`.
**Denetim ilerlemesi:** ~1.475/2.875 orijinal (tur 1–27; 545 düzeltme).

**KARAR-16 Concept Batch 50 (2026-12-10, UYGULANDI — denetim turu 28, dilim 1945–1999, Amaltus KR-40k teyitli, script `_inceleme/karar16_concept_batch50.py`):** `validate:data` PASS (**17 düzeltme** + **11 yeni kavram** (`BY_BRIDLE`, `SQUEAMISHNESS`, `ILLUMINATE_FRONT`, `PIECE_SHARE`, `IN_PIECES`, `BE_OBEDIENT`, `BE_WITTY`, `EXCLAMATION_SATISFACTION`, `CO_OWNER`, `DEPRIVED_OF_SHARE`, `FINGERNAIL`) + **10 registry değer düzeltmesi** (`REJECTION`, `BULGE` `'kalın'→'çıkıntı, şişkinlik; dışarı fırlamak'`, `VIEW` `'saygılı'→'bakış, nazar, görüş'`, `FEED_GRAIN` `'coarse grains'→'yemlik tahıl, kırma yem'`, `GATE` `'Çevirme kapısı'→'avlu/ağıl kapısı, büyük kapı'`, `FOLKLORE` `'destan'→'folklor, sözlü halk edebiyatı'`, `SERVE` `'çıraklık'→'hizmet etmek, yardımcı olmak'`, `DO_WORK` `'work assignment'→'iş, görev, vazife'`, `OWNER` `'sahıp'→'sahip, iye'`, `QUESTION` `'öneri'→'soru, mesele, sorun'`) + **11 çeviri düzeltmesi**). Öne çıkan düzeltmeler: ӀумпӀашэу `HANDFUL→BY_BRIDLE`, Ӏумпэмыгъэ `REJECTION→SQUEAMISHNESS`, ӀумэцӀэн `ACT_IMPUDENT→BE_GREEDY` (tr `'ağzını gevelemek'→'açgözlü olmak...'`), ӀунацӀэ `NAME→VORACIOUS`, Ӏупсэн `SALIVATE→ILLUMINATE_FRONT`, ӀупщӀакӀэ `CLEARLY→LIP_CORNER`, ӀупщӀэ `QUESTION→PIECE_SHARE`, ӀупщӀэ-ӀупщӀэу `CLEARLY→IN_PIECES`, Ӏупэщыхуэ `PALE_LIPPED→LIPSTICK`, ӀурыщӀэн `APPLY_TO_MOUTH→BE_OBEDIENT`, ӀуэрыӀуэдзын `SPREAD_RUMOR→BE_WITTY` (tr `'söylenti çıkarmak'→'nüktedan olmak...'`), Ӏуэрыхьэм `IN_SPEECH→THRESHING_FLOOR` (tr `'köpekleşmek'→'harman yeri'`), Ӏуэхун `BE_BUSY→INFORM` (tr `'sipariş etmek'→'haber vermek...'`), Ӏыхьы `SEA→EXCLAMATION_SATISFACTION`, Ӏыхьэгъу `OWNER→CO_OWNER`, Ӏыхьэншэ `LEFT→DEPRIVED_OF_SHARE`, Ӏэбжьанэ `NAIL→FINGERNAIL`.
**Denetim ilerlemesi:** ~1.530/2.875 orijinal (tur 1–28; 562 düzeltme).

**KARAR-16 Concept Batch 51 (2026-12-10, UYGULANDI — denetim turu 29, dilim 2000–2054, Amaltus KR-40k teyitli, script `_inceleme/karar16_concept_batch51.py`):** `validate:data` PASS (**21 düzeltme** + **14 yeni kavram** (`THIEVERY`, `LABOR_EASER`, `HAND_SHADE_BROW`, `BE_RESTRAINED`, `LED_HORSE`, `ARMFUL_OF_HAY`, `PRAYER_BOOK`, `HIGHLAND_MAPLE`, `GREEDY_EATER`, `UNHONORED_SEAT`, `MIGRATE_BACK`, `VIOLENCE_STRENGTH`, `SIGN_LANGUAGE`, `BE_STURDY`) + **10 registry değer düzeltmesi** (`SWIFTNESS`, `MEDICAL_GUIDE`, `COMMAND` `'Yıkmak'→'emir, buyruk, irade'`, `TABLECLOTH` `'akçaağaçkayıngövdelı'→'masa örtüsü, sofra bezi'`, `SERVER` `'eater'→'sunucu (bilgisayar)'`, `CRAWLING` `'masterful'→'sürünme, karın üstü sürünme'`, `WITHDRAW`, `ROBUST`, `PALM_AREA`, `EXCELLENT`) + **16 çeviri düzeltmesi** + **1 senkron** (`L-SHCH-AK-UE` `щӀакӀуэ` `BOY→KEPENEK`)). Öne çıkan düzeltmeler: Ӏэбэлъабагъэ `CLUMSINESS→THIEVERY` (tr `'theft'→'hırsızlık huyu...'`), Ӏэгъуапэ `NEIGHBORHOOD→SLEEVE`, Ӏэгъэпсэху `REST→LABOR_EASER`, Ӏэдакъэжьауэ `SWIFTNESS→HAND_SHADE_BROW`, Ӏэдэбын `RESPECT→BE_RESTRAINED` (tr `'teeddüp'→'sakin, ağırbaşlı...'`), Ӏэдэж `HAND→LED_HORSE`, ӀэкӀуэ `REACH→EXCELLENT`, Ӏэмбатэ `HAND_REST→ARMFUL_OF_HAY` (tr `'hay'→'bir yabalık ot...'`), Ӏэмдэч `HANDLE→PRAYER_BOOK`, Ӏэмэ `TOOL→MANY` (tr `'alet, edevat'→'çok, pek çok...'`), Ӏэней `TABLECLOTH→HIGHLAND_MAPLE`, Ӏэнэежэ `SERVER→GREEDY_EATER`, ӀэнэкӀэ `TABLE→UNHONORED_SEAT`, ӀэпхъуамбэжьакӀэ `THUMB→LITTLE_FINGER`, Ӏэпхъуэжын `EMBRACE→MIGRATE_BACK`, ӀэпщӀэлъапщӀэ `CRAWLING→SKILLFUL`, Ӏэпщацагъэ `ARM_HAIR→VIOLENCE_STRENGTH` (tr `'riot'→'zorbalık...'`), Ӏэпэгъу `HELPER→DANCE_PARTNER`, Ӏэпэтэрмэш `HAND_TRICK→SIGN_LANGUAGE`, Ӏэхъуэгъу `HERDING_TIME→SHEPHERDS_PARTNER` (tr `'kaytaban'→'çoban arkadaşı...'`), Ӏэчлъэчын `WITHDRAW→BE_STURDY`.
**Denetim ilerlemesi:** ~1.585/2.875 orijinal (tur 1–29; 583 düzeltme).

**KARAR-16 Concept Batch 52 (2026-12-10, UYGULANDI — denetim turu 30–35 / Slice 1–2, dilim 2055–2670, Amaltus KR-40k teyitli, script `_inceleme/karar16_concept_batch52.py`):** `validate:data` PASS (**296 düzeltme** + **153 yeni kavram** + **70 registry temizliği** + **128 çeviri düzeltmesi** + **2 senkron** `L-VERIFIED-01986 арелъ → LOOK_AT_THAT`, `L-VERIFIED-02045 нэхъыбэж → EVEN_MORE`).

**KARAR-16 Concept Batch 53 (2026-12-10, UYGULANDI — denetim turu 36–41 / Slice 3–4, dilim 2671–3286, Amaltus KR-40k teyitli, script `_inceleme/karar16_concept_batch53.py`):** `validate:data` PASS (**211 düzeltme** + **88 yeni kavram** + **22 registry temizliği** + **61 çeviri düzeltmesi**).

**KARAR-16 Concept Batch 54 (2026-12-10, UYGULANDI — denetim turu 42–46 / Slice 5–6, dilim 3287–3898, Amaltus KR-40k teyitli, script `_inceleme/karar16_concept_batch54.py`):** `validate:data` PASS (**204 düzeltme** + **100 yeni kavram** + **39 registry temizliği** + **68 çeviri düzeltmesi**).

**Denetim durumu — TAMAMLANDI:** `storage/_audit_listesi.json` kuyruğunun tamamı (`3.899/3.899` kayıt; tur 1–46, Batch 1–54; toplam `1.294` kavram düzeltmesi, `Batch 52–54` içinde `341` yeni kavram, `131` registry temizliği, `257` çeviri düzeltmesi) Amaltus KR-40k ile doğrulandı ve kapatıldı.

**KARAR-16 Concept Batch 55 (2026-12-10, UYGULANDI — Global `concept-tr.json` kapsam + İngilizce/bozuk registry & uydu senkron temizliği, script `_inceleme/karar16_concept_tr_batch55.py`):** `concept-tr.json` içindeki `2.840` eksik anahtar doldurulup bozuk/gürültülü kavram atamaları temizlendi (`auto_added=2.762`, `s5_added=6`, `cid_added=107`, `reg_updated=825`, `overrides=25`, `deleted_garbage=2`, `cleaned_old_c=3`; toplam `16.083` anahtar, `missing_concept_tr=0`). `lexemes.json` üzerinde **145 kavram düzeltmesi** (`CAUCASIAN_WAR`, `PLOUGH_BOIL`, `IN_THIS_*`, `ACT_OF_*`, `DOER_OF_*` vb. gürültü ve yanlış etiketler) + **1 `concept!=conceptId` senkron** + **74 `translations.tr` düzeltmesi** uygulandı; `roots.json` (`142` kök) ve `word_families.json` (`361` aile) `conceptIds` alanları güncellenerek `wfDanglingConceptRefs=0` sağlandı (`validate:data` 22/22 PASS, `translations-audit` 0 hata / 1 meşru `trEqualsEn=diploma`).

**KARAR-16 / Öncelik 2 — Concept Batch 56 (2026-12-10, UYGULANDI — Denetim dışı `37.349` kayıt içi ilk tarama: İngilizce/gürültü `tr` + Türkçe sızmış `en` + `CH_`/`AUTO_`/`PH_` kavram ID temizliği, script `_inceleme/karar16_p2_batch56.py`):** **225 `translations.tr` düzeltmesi** (`experience`, `written`, `yawn`, `bellow`, `honey. pox`, `adverb. twice`, `wuç`→`uc`, `sırkülâsyon`, `ankastıre` vb.), **135 `translations.en` düzeltmesi** (İngilizce alana sızmış Türkçe kelimeler temizlendi) ve **205 kavram düzeltmesi** (`CH_*`/`AUTO_*`/`PH_*`/`USED_TO_*` kazıma kalıntıları + bariz yanlış `DEER`/`DECAY`/`CONE`/`SEA` etiketleri; `concept-tr.json` içinde `53` ölü gürültü anahtarı budandı, `16.079` anahtar, `missing_concept_tr=0`, `roots=52`, `word_families=123` senkron). `validate:data` 22/22 PASS.

**KARAR-16 / Öncelik 2 — Concept Batch 57 (2026-12-10, UYGULANDI — Kök-yayılımlı kirli kavram kümeleri Dalgası 1: `CONE`, `DECAY`, `PLANT_JUICE`, `SEA`, `DEER`, `MELODY`, `CARTRIDGE`, `YARD`, `GREEN`, `NOT`, `SOLE`, script `_inceleme/karar16_p2_batch57.py`):** **776 kavram düzeltmesi** (`448` mevcut kanonik anahtar yeniden kullanımı + `234` yeni kavram; `concept-tr.json` toplam `16.313` anahtar, `missing_concept_tr=0`), **174 `translations.tr` düzeltmesi** (`мысакъ`→`'dikkatsiz'`, `фэн` `'sığırtmaç'`→boza, `хъуэпсырджэн` `'geyik'`→`'ceylan'`, `zhy` artıkları, `мüezzın`/`polıs`/`bordür` vb.) ve **70 `translations.en` düzeltmesi** (`word_families=165` senkron). `validate:data` 22/22 PASS.

**KARAR-16 / Öncelik 2 — Concept Batch 58 (2026-12-10, UYGULANDI — Kök-yayılımlı kirli kavram kümeleri Dalgası 2: `FOR`, `ACTION`, `BODY_PART`, `JOY`, `FACE`, `SPARE`, `CRAFT`, `MILK`, `KNOW`, `CROWN_OF_HEAD`, script `_inceleme/karar16_p2_batch58.py`):** **1.201 kavram düzeltmesi** (`698` mevcut kanonik anahtar yeniden kullanımı + `503` yeni kavram; `concept-tr.json` toplam `16.816` anahtar, `missing_concept_tr=0`), **209 `translations.tr` düzeltmesi** (`bılek`/`dıkmek`/`bılımsızlık`/`mezarlık bekcisi`/İngilizce-Kiril artıkları vb.) ve **62 `translations.en` düzeltmesi** (`word_families=333` senkron). `validate:data` 22/22 PASS, `report:governance` 0 hata.

**KARAR-16 / Öncelik 2 — Concept Batch 59 (2026-12-10, UYGULANDI — Kök-yayılımlı kirli kavram kümeleri Dalgası 3: `MOVE`, `PLANT`, `PLANT_KINGDOM`, `BIRD`, `HAND`, `MIND`, `ANIMAL`, `GO`, `YEAR`, `COMPASSION`, `LOVE`, `AGRICULTURE`, `EMOTION`, script `_inceleme/karar16_p2_batch59.py`):** **1.426 kavram düzeltmesi** (`667` mevcut kanonik anahtar yeniden kullanımı + `759` yeni kavram; `concept-tr.json` toplam `17.575` anahtar, `missing_concept_tr=0`), **261 `translations.tr` düzeltmesi** (`vodohlob`/`bed`/`banana`/`pond; reservoir`/`porsumak`↔`badger`/`sıvı`↔`сивый` vb.) ve **245 `translations.en` düzeltmesi** (`word_families=429` senkron). `validate:data` 22/22 PASS, `report:governance` 0 hata.

**KARAR-16 / Öncelik 2 — Concept Batch 60 (2026-12-10, UYGULANDI — Kök-yayılımlı kirli kavram kümeleri Dalgası 4: 24 küme `CAUSATIVE_FOR`, `CAUSATIVE_FOR_I`, `BOT`, `RUN`, `MAN`, `LIE`, `SEE`, `FEED`, `ADVERB`, `SUITOR`, `KALMYK`, `EYEBROW`, `FLY`, `KITCHEN`, `LIFE_PARTNER`, `SKIN`, `WRITE`, `CUT`, `BOW_MUSIC`, `EAGLE`, `SOULMATE`, `JUSTICE`, `TREE`, `TONGUE`, script `_inceleme/karar16_p2_batch60.py`):** **1.315 kavram düzeltmesi** (`659` mevcut kanonik anahtar yeniden kullanımı + `656` yeni kavram; `concept-tr.json` toplam `18.231` anahtar, `missing_concept_tr=0`), **140 `translations.tr` düzeltmesi** ve **242 `translations.en` düzeltmesi** (`roots=48`, `word_families=431` senkron). `concepts.json` senkronize edildi (`17.262` kayıt = `17.259` aktif + `3` whitelist; `+659` eklendi, `1` yetim `BOT` kaldırıldı; `src/tests/conceptRegistryCoverage.test.ts` güncellendi). `validate:data` 26/26 PASS, `report:governance` 0 hata, `test:cert` 92/92 PASS, `vitest` 200/200 dosya (1.125/1.125 test) PASS.

**KARAR-16 / Öncelik 2 — Concept Batch 61 (2026-12-11, UYGULANDI — Kök-yayılımlı kirli kavram kümeleri Dalgası 5: 57 küme `FOOD`, `EAT`, `YELLOW`, `ANTONYM`, `BED_COVER`, `LOCATION`, `TEAR`, `RED`, `SEW`, `DINING_ROOM`, `BIG_WORK`, `PUT`, `NAME`, `SURFACE`, `MOUTH`, `WEAPON`, `NAVY_BLUE`, `ETHICS`, `CALCULATION`, `MORNING`, `DO`, `FREE`, `BLUE`, `RIVER`, `STONE`, `GRANDMOTHER`, `PERSON`, `TIME`, `MANNER`, `OBJECT` vb., script `_inceleme/karar16_p2_batch61.py`):** **908 kavram düzeltmesi** (`605` mevcut kanonik anahtar yeniden kullanımı + `303` yeni kavram; `concept-tr.json` toplam `18.534` anahtar, `missing_concept_tr=0`), **110 `translations.tr` düzeltmesi** ve **94 `translations.en` düzeltmesi** (`word_families=273` senkron). `concepts.json` senkronize edildi (`17.572` kayıt = `17.569` aktif + `3` whitelist; `+310` eklendi, `0` yetim; `src/tests/conceptRegistryCoverage.test.ts` güncellendi). `validate:data` 26/26 PASS, `report:governance` 0 hata, `test:cert` 92/92 PASS, `vitest` 200/200 dosya (1.125/1.125 test) PASS.

**KARAR-16 / Öncelik 2 — Concept Batch 62 (2026-12-11, UYGULANDI — Kök-yayılımlı kirli kavram kümeleri Dalgası 6: kalan tüm `zero>=5` kümeleri, 158 küme `SEW`, `BEEHIVE`, `FIT`, `LEG_FOOT`, `DO`, `THAT`, `DIG`, `WORM`, `VACATION`, `NATURE`, `VEGETABLE`, `DEW`, `SPREAD`, `STATE`, `YARIM`, `PEOPLE` vb., script `_inceleme/karar16_p2_batch62.py`):** **898 kavram düzeltmesi** (`638` mevcut kanonik anahtar yeniden kullanımı + `260` yeni kavram; `concept-tr.json` toplam `18.794` anahtar, `missing_concept_tr=0`), **131 `translations.tr` düzeltmesi** ve **127 `translations.en` düzeltmesi** (`roots=32`, `word_families=334` senkron). `concepts.json` senkronize edildi (`17.832` kayıt = `17.829` aktif + `3` whitelist; `+266` eklendi, `6` yetim kaldırıldı; `conceptRegistryCoverage.test.ts` güncellendi). `validate:data` 26/26 PASS, `report:governance` 0 hata, `test:cert` 92/92 PASS, `vitest` 200/200 dosya (1.126/1.126 test) PASS.

**KARAR-16 / Öncelik 2 — Concept Batch 63 (2026-12-11, UYGULANDI — Kök-yayılımlı kirli kavram kümeleri Dalgası 7 / Final Kuyruk: kalan tüm `zero>=1` kümeleri, 1.322 küme / 2.128 aday, 10 paralel dilim, script `_inceleme/karar16_p2_batch63.py`):** **1.129 kavram düzeltmesi** (`876` mevcut kanonik anahtar yeniden kullanımı + `253` yeni kavram; `concept-tr.json` toplam `18.927` anahtar, `missing_concept_tr=0`), **167 `translations.tr` düzeltmesi** ve **259 `translations.en` düzeltmesi** (`roots=72`, `word_families=549` senkron). `concepts.json` senkronize edildi (`18.021` kayıt = `18.018` aktif + `3` whitelist; `+260` eklendi, `71` yetim/kirli kavram kaldırıldı; mevcut EN/RU/AR alanları korundu; `src/tests/conceptRegistryCoverage.test.ts` güncellendi). `validate:data` 29/29 PASS, `report:governance` 0 hata, `test:cert` 92/92 PASS, `vitest` 200/200 dosya (1.126/1.126 test) PASS.

**KARAR-16 / Bratov (*Мир птиц*) + Amaltus KR-40k Çapraz Doğrulama — Concept Batch 64 (2026-12-11, UYGULANDI — script `_inceleme/bratov_bird_fixes_b64.py`):** **7 kuş türü kavram ve çeviri düzeltmesi**: `L-KMOKSY-BIRD-020` (`бгъэпщэху`: `SWALLOW→GRIFFON_VULTURE`, `'kızıl akbaba, ak boyunlu akbaba'`), `L-KMOKSY-BIRD-019` (`уэсбзу`: `BRAMBLING→SNOWFINCH` + yeni `SNOWFINCH` `'kar serçesi'`), `L-KBD-04897` (`хьэндрэфий`: `'ağustos böceğı'→'efsanevi kuş; ıslık'`), `L-VERIFIED-00750` (`адэжынэ`: `'kır kılavuzu, çil keklik'`), `L-KBD-02591` (`къуалэ`: `ROOK→JACKDAW`, `'kargagiller; küçük karga'`), `L-VYND` (`вынд`: `'kuzgun, ekin kargası'`), `L-ZHYNDU` (`жьынду`: `'puhu, baykuş, kukumav'`). `concept-tr.json` `19.048`, `concepts.json` `18.021` (`18.018` aktif + `3` whitelist; `+1 SNOWFINCH`, `-1 BRAMBLING`), `word_families=3` senkron. `validate:data` 29/29 PASS, `report:governance` 0 hata, `conceptRegistryCoverage.test.ts` 3/3 PASS.

**KARAR-16 / Gişev (2004, *Сравнительный анализ адыгских языков*, 65 sf. ADY–KBD–Rusça sözlük OCR) — Concept Batch 65 (2026-12-11, UYGULANDI — script `_inceleme/gishev_fixes_b65.py`):** **25 kesin kavram & çeviri düzeltmesi** (`0` yeni kavram, tamamı mevcut kanonik kavramlara bağlandı; `5` kirli/Türkçe kavram budandı: `BEE_SMOKER`, `CH_CROP`, `DOUBT_MOMENT`, `TERZI`, `THREE_COLORS`): `чэнджэщэгъу` (`MILK→ADVISOR`), `джэнджэшэгъу` (`DOUBT_MOMENT→ADVISOR`), `дзасэ` (`EYEBROW→SKEWER`), `щыбз` (`THREE_COLORS→SIEVE`), `гъэбырысырын` (`YEAR→WORRY`), `къэхъужын` (`DEAD→REVIVE`), `къунажын` (`THREE→THREE_YEAR_OLD_FOAL`), `егъэтын` (`READ→LOCK`), `уэнжакъ` (`FALL→CHIMNEY`), `онджэкъ` (`BEE_SMOKER/'Trompet'→CHIMNEY`), `мыжурэ` (`SURFACE→BAYONET`), `дыин` (`ONE→FREEZE`), `дыкъын` (`'Gırtlak çıkıntısı'→'donmak, donakalmak, uyuşmak'`), `тарихъ` (`'arkali'→'tarih'`), `дакӏо` (`TERZI/'beraber giderek'→TAILOR/'terzi'`), `чатэ` (`KILIC→SWORD`), `бий` (`DUSMAN→ENEMY`), `упхъон` (`CH_CROP→SHEAR`), `хыор` (`SEA→WAVE`), `ӏэнтэгъу` (`ARMREST→ELBOW`), `гулъ` (`MUSHROOM→FLOWER_BUD`), `игъэкъун` (`COMPANION→FULFILL`), `гъэгушхуэн` (`EMOTION→ENCOURAGE`), `гущыӏэгъу` + `псалъэгъу` (`SPEECH`/`PERSON` → `INTERLOCUTOR`). `concepts.json` `18.016` (`18.013` aktif + `3` whitelist), `word_families=21` senkron. `validate:data` 29/29 PASS, `report:governance` 0 hata, `conceptRegistryCoverage.test.ts` 3/3 PASS.

**KARAR-16 / Şagirov (1989, *Заимствованная лексика абхазо-адыгских языков*, Bölüm 2–4 OCR) — Kök & Etimoloji Temizliği Batch 66 (2026-12-11, UYGULANDI — script `_inceleme/shagirov_roots_b66.py`):** Yanlış yerli köklere (`R-GU`, `R-1E`, `R-LHE`, `R-SHE2`, `R-PE`, `R-FE`, `R-NE`, `R-DZ`, `R-KHUMEN`, `R-F`, `R-IN`, `R-BZE`, `R-DZA`, `R-PKHU`, `R-SH1E` vb.) bağlanmış **45 kesin alıntı kelime** doğru alıntı köklerine taşındı (`3` Rusça/Avrupa → `R-LOAN-RUS`: `рубин`, `сигнал`, `шпион`; `16` Arapça → `R-BORROWED-AR`: `балигъ`, `быслъымэн`, `хьэжрэт`, `хьэл`, `хьэрш`, `хьэрычэт`, `къэрар`, `сэнэхьат`, `сэфэт`, `фал`, `жинт`, `мэчанэ`, `сыхьэн`, `бэшэрэб`, `пэрыхьэт`, `хъерсыз`; `7` Farsça → `R-BORROWED-PER`: `мардэ`, `пэш`, `чар`, `шэрэч`, `шэфтал`, `бэдрэжан`, `пӏэтӏрэжан`; `19` Türkik → `R-BORROWED-TUR` + `R-KHYRSHYN`: `батыр`, `сагъыз`, `темыр`, `тутнакъ`, `фыртын`, `къакъыр`, `къэзан`, `мыжурэ`, `самыр`, `тезэч`, `бел`, `жыл`, `жэрдэм`, `аргъей`, `бахъсымэ`, `дапхъэ`, `жумэрэн`, `сырэ`, `хъыршын`). `roots.json`, `word_families.json` ve `families.json` tam senkron (`0` boş kök/aile). `validate:data` 29/29 PASS, `report:governance` 0 hata, `test:cert` 92/92 PASS.

**KARAR-16 / Gişev (2004, ADY–KBD–Rusça sözlük) — ADY↔KBD Kavram Eşleştirme & Türkçe Kavram Temizliği Batch 67 (2026-12-11, UYGULANDI — script `_inceleme/gishev_pairs_b67.py`):** **24 ADY↔KBD çifti** ortak kanonik kavramlarda birleştirildi ve **11 Türkçe/duplike kavram budandı** (`ACHIEVEMENT`, `APE`, `CELIK`, `CLOTHE`, `EGLENDIRMEK`, `ISARET`, `KATI`, `KONUSMA`, `MIKYAS`, `OZELLIKLE`, `POSTPOSITION`): `гъэхъагъэ↔ехъулӏэныгъэ` (`SUCCESS`), `мамун↔номин` (`MONKEY`), `щылыч↔жыр` (`STEEL`), `псалъ↔псалъэ` (`SPEECH`), `тхьабз↔дамыгъэ` (`MARK`), `хъатэ↔хэха` (`SPECIAL`), `ӏэзэгъу↔хущхъуэ` (`MEDICINE`), `щынапх↔шынэкъэрабгъэ` (`TIMID`), `икъун↔ирикъун` (`ENOUGH`), `къызэрыкӏу↔къызэрыгуэкӏ` (`SIMPLE`), `лые↔лей` (`EXCESSIVE`), `разэ↔арэзы` (`CONTENT`), `сэхъ↔сытхъу` (`FROST`), `сэсый↔сысей` (`MY`), `мары↔мис` (`HERE_IS`), `пае↔папщӏэ` (`PURPOSE`), `джаущтэу↔апхуэдэу` (`SO`), `джырэкӏэ↔зэкӏэ` (`TEMPORARILY`), `зикъэмыщ↔фызкъэмышэ` (`BACHELOR`), `зыгъэбылъын↔зыгъэпщкӏун` (`HIDE`), `ПЩАЛЪ↔меркӏэ` (`UNIT_OF_MEASURE`), `щылъэн↔щытӏэгъэн` (`WEAR_CLOTHES`), `тегъэун` (`ENTERTAIN`), `быдэ` (`FIRM`; `concept-tr.json` `FIRM` `'unwavering'→'sağlam, sert, kararlı'`). `concepts.json` `18.005` (`18.002` aktif + `3` whitelist), `word_families=21` senkron. `validate:data` 29/29 PASS, `report:governance` 0 hata, `conceptRegistryCoverage.test.ts` 3/3 PASS.

**KARAR-16 / Urusov (1980, *Морфемика адыгских языков*, s. 201) — Homonim Kök Ayrımı Batch 68 (2026-12-11, UYGULANDI — script `_inceleme/urusov_homonyms_b68.py`):** **32 homonim kök türevi** doğru köklerine ayrıştırıldı: **12 `dokuz (9)` türevi** `R-BGHW` (*yan, taraf*) → yeni kanonik kök **`R-NUM-9`** (`бгъу` = *dokuz (9)*, `WF-NUM-9`; `бгъущӏ`, `щибгъу`, `ебгъуанэ`, `бгъурыбгъу`, `сыхьэтибгъум`, `пщыкӏубгъу`, `епщыкӏубгъуанэ`, `хуэдибгъукӏэ`, `бгъуанэ`, `ебгъуанэрей`, `бгъуэрыбгъуэ`, `ебгъущӏанэ`); **10 `içmek` türevi** `R-FE` (*deri*) → **`R-FEN`** (`ефэн`, `егъэфэн`, `ефэрей`, `хэфын`, `ефэныгъэ`, `емыфэ`, `тефыхьыжын`, `ефэгъу`, `ефэгъуэ`, `зэрегъэфэн`); **8 `dans etmek` türevi** `R-FE` (*deri*) → **`R-QAFE`** (`къэфэн`, `къыдэфэн`, `тефыхьын`, `къыдэгъэфэн`, `къызэдэфэн`, `къэфэгъу`, `къэфэгъуэ`, `къэфэрей`; boşalan `WF-KEEFEREY` budandı); **2 `fındık` türevi** `R-DE` (*biz*) → **`R-DESHXWE`** (`дэхьэ`, `дейцӏыкӏу`). Toplam kök `4.670`, WF `7.941`, `Üyesiz root/WF: 0`. `validate:data` 29/29 PASS, `report:governance` 0 hata.

**KARAR-16 / Gişev (2004, ADY–KBD–Rusça sözlük) — Yeni ADY Karşılık Ekleme Batch 69 (2026-12-11, UYGULANDI — script `_inceleme/gishev_add_ady_b69.py`):** Gişev sözlüğünde KBD karşılığı mevcut olup ADY karşılığı eksik olan kavramlar için sıkı Rusça anlam örtüşmesi ve temiz Kiril filtresinden geçen **108 yeni `ADY` lexeme** (`L-GISHEV-001`..`L-GISHEV-108`) eklendi (`бгъалъэ↔куэншыбэ`, `бжымы↔ӏэштӏым`, `быгъу↔гуу`, `гыкӏакӏо↔жьыщӏакӏуэ`, `гыкӏапӏэ↔жьыщӏапӏэ`, `гушъхьабж↔джэшщхьэбж`, `гъошхэн↔гъэныщкӏун`, `гъэлыджын↔гъэкӏылын`, `дэеку↔дэку`, `джал↔жал`, `кукуу↔кӏыгуугу` vb.). Toplam lexeme `41.248 → 41.356` (`ADY: 1.920 → 2.028`), `roots.json` + `word_families.json` + `families.json` tam senkron (`0` sapma). `validate:data` 29/29 PASS, `report:governance` 0 hata, `test:cert` 92/92 PASS.

**KARAR-16 / Bratov (*Мир птиц*) — Kuş Türleri Ekleme Batch 70 (2026-12-11, UYGULANDI — script `_inceleme/bratov_add_birds_b70.py`):** Bratov *Мир птиц* (Part 4 indeks + Amaltus `kaborfo` `адэжынэшхуэ` teyitli) kaynağından **28 yeni `KBD` kuş türü** (`L-BRATOV-001`..`L-BRATOV-030`, duplikatsız) ve **23 yeni 4-dilli (TR/EN/RU/AR) kuş kavramı** eklendi (`адэжынэшхуэ` *turaç*, `къуршджэд` *kınalı keklik*, `тхьэрыкъуащхъуэ` *gök güvercin*, `тхьэрыкъуэпщэху` *tahtalı güvercin*, `губгъуэкъаз` *boz kaz*, `къазплъыфэ` *angıt*, `къыуфӏыцӏэ` *kara kuğu*, `пэхьэнцэбзу` *kaşıkçı kuşu*, `псыкъуаргъ` *yalıçapkını*, `бзуудзыфэ` *florya*, `бзупагуэ` *şakrak kuşu*, `бгъащхъуэкӏэху` *ak kuyruklu kartal*, `къамылджэд` *saz tavuğu*, `къуаргъкъащхъуэ` *gökkuzgun*, `жьындуцӏыкӏу` *ishak kuşu*, `кӏупхъ` *mezgeldek*, `мысырбзу` *kutsal ibis* vb.). Toplam lexeme `41.384`, `concepts.json` `18.028` (`18.025` aktif + `3` whitelist). `validate:data` 29/29 PASS, `report:governance` 0 hata, `conceptRegistryCoverage.test.ts` 3/3 PASS.

**KARAR-16 / Urusov (1980, Bölüm 4) — Morfem Envanteri Ekleme Batch 71 (2026-12-11, UYGULANDI — script `_inceleme/urusov_morphemes_b71.py`):** `morphemes.json` (`215 → 223`) içine Urusov Bölüm 4 taramasında eksik çıkan **8 temel önek, preverb ve sonek** eklendi (`M-ZERE` `зэрэ-`, `M-ZERY` `зэры-`, `M-ZY` `зы-`, `M-GUE` `гуэ-`/`го-`, `M-ZEBGYRY` `зэбгыры-`, `M-SHCHY` `щы-`/`шъы-`, `M-ZHYEY` `-жьей`/`-жъый`, `M-PKHE` `-пхъэ`/`-пхъ`). `validate:data` 29/29 PASS, `test:cert` 92/92 PASS, tam `vitest` paketi doğrulandı.

**TASK-ZL-05 — Label Fix Batch (2026-12-11, UYGULANDI — script `_inceleme/task_zl05_label_fix_batch.py`):** TASK-ZL-04 `LABEL_BROKEN` matrisinden **20 bozuk TR kavram etiketi düzeltildi** (`12` aktif: `AUSTRALIA`, `MAPLE`, `KNIFE`, `SINGER`, `HASTE`, `IMPERCEPTIBLY`, `INNOCENT`, `OBEY`, `THICKETS`, `TO_BEGIN_TO_TREMBLE`, `LIGHTLY`, `YESTERDAY` + `8` 0-lexeme: `MOON`, `LAKE_POND`, `TO_WET`, `UPLAND_SLOPE`, `DARK_KORICHNEY`, `XABZE`, `BARGAIN`, `ACT_SWEARING`), **14 yanlış atanmış lexeme** doğru kavramlarına taşındı (`L-K1EY→ASH_TREE`, `L-EVRAZIE→EURASIA`, `L-UERED`/`L-UEREDYZH→SONG`, `L-BZHYGHENSHEU→COUNTLESS`, `L-DYGHUASEREY→YESTERDAY`, `L-VARENE→FRUIT_JAM`, `L-MAF1EGU→TRAIN_RAIL`, `L-PEKURSH→HAWK_NOSED`, `L-SHYGHAZHE→HORSE_RACE`, `L-LENYSTE→SCISSORS`, `L-BGHUZE→NARROW`, `L-ASHCH-2→HIM`, `L-ARYTI→THEREFORE`) ve **81 adet 0-lexeme mekanik çöp anahtar** (`NEPEREH_*`/`CH_*`/`EG_*`) `concept-tr.json`'dan budandı. `concepts.json` `18.035` (`18.032` aktif + `3` whitelist), `word_families=12` senkron. `validate:data` 29/29 PASS, `report:governance` 0 hata, `conceptRegistryCoverage.test.ts` 3/3 PASS, `test:cert` 92/92 PASS.

**TASK-ZL-05B + P2_EXEC + P3_EXEC + P4_EXEC (2026-12-11, UYGULANDI — rapor `docs/governance/reports/P2_P3_P4_EXEC_FINAL_REPORT.md`):** **TASK-ZL-05B (`51a9401d`)** ile Wave 2'den `20` kritik bozuk TR etiketi (`CITY`, `HUMBLE`, `STOOPED`, `DISACCUSTOM_VERB`, `BEEHIVE`, `CENNET`, `LACK`, `SMOOTHNESS` vb.) + `10` lexeme taşıması + `3` mekanik çöp budaması uygulandı; ardından Baş Mimar onaylı karar revizyonuyla **P2_EXEC Paket A (`f80503dd`, `22` tam eşleşme relink)**, **P2_EXEC Paket B (`11b385b6`, `9` varyant relink + `START_CRYING` TR düzeltmesi; `3` gizli yanlış hedef bloklandı)**, **P3_EXEC (`ab71da98`, `AGIT→FUNERAL` + `BROOM→BROOM_SORGHUM`)** ve **P4_EXEC (`8fe87d9a`, ghost `ABADZEKHI→ABADZEKH`)** ayrı atomik commitlerle kapatıldı. `concepts.json` `18.031` (`18.028` aktif + `3` whitelist), `concept-tr.json` `18.958`. `validate:data` 29/29 PASS, `report:governance` 0 hata, `conceptRegistryCoverage.test.ts` 3/3 PASS, `test:cert` 92/92 PASS.

**Wave 2 36 Türkçe-Echo Birleştirme (`905e7e25`) + Urusov P0 Homonim Kök Ayrımı Batch 72–73 (`bf622783`, `5c433e29`) + Gişev ADY Gap Closure Batch 74 (2026-12-11, UYGULANDI — script `_inceleme/gishev_add_ady_b74.py`):** Wave 2'de `36` Türkçe-echo duplikat kavram (`46` lexeme) birleştirildi (`concepts.json: 17.995`), Urusov P0'da `275` homonim kök türevi ayrıştırıldı (`67` `R-BLE`/`R-BL` + `208` `R-KHY` → `+6` yeni kök: `R-BLE-PASS`, `R-BLE-ARM`, `R-BLE-BURN`, `R-BLE-BRAID`, `R-KHY-VERB`, `R-SHKH-LAUGH`; toplam `4.676` kök / `7.947` WF) ve **Batch 74** ile Gişev ADY Gap Closure Tier 1B (`317`) + Tier 2 (`44`) = **`+361` yeni `ADY` lexeme** (`L-GISHEV-109`..`L-GISHEV-469`) eklendi (`ADY: 2.028 → 2.389`, toplam `41.745` lexeme). `validate:data` 29/29 PASS, `report:governance` 0 hata, `test:cert` 92/92 PASS.

**KARAR-16 Concept Batch 44 (2026-12-10, UYGULANDI — denetim turu 22
artıkları, paralel kayıttaki düzeltmelerin ardından kalan, Amaltus
KR-40k teyitli):** **4 düzeltme** + **3 yeni kavram** (ABLUTION,
SOVEREIGN, ILL_FATED_LINEAGE) + **2 çeviri düzeltmesi**. `validate:data`
PASS. Düzeltmeler: андез `PRAYER→ABLUTION` (омовение — abdest, dua
değil; tr 'aptes'→'abdest'), уэлий `KING→SOVEREIGN` (властитель —
hükümdar), чыфыр `YOGURT→KEFIR` (кефир), лъапсей
`CLAN_LINEAGE→ILL_FATED_LINEAGE` (род, причиняющий вред — uğursuz soy).
Veri commit'i paralel paketi bekliyor.

**Batch 36 düzeltmesi — тэрэз homonim ayrımı (2026-12-06, kullanıcı kaynak
teyitli — native speaker; дыгэ-урыс + Адыгэбзэ псалъалъэ):** тэрэз **I** =
см. тэмэм (doğru/tam) → L-TEREZ concept `CORRECT` **doğru çıktı**, Batch 36'da
yanlışlıkla yazılan homonim II tanımı geri alındı; тэрэз **II** = pergel benzeri
marangoz aleti (плотницкий инструмент наподобие циркуля) → yeni kayıt
**L-TEREZ-2** (`COMPASS`); terazi anlamı ayrı kelimedir: **тэрэзэ** → L-TEREZE'ye
Apashev'in 2 tanımı yazıldı, concept notu `FOR→WEIGH?` (registry'de SCALES yok;
FOR, CRADLE temizliğinden kalma placeholder).

**Concept notlarına Batch 33 ekleri (kullanıcı kaynak teyitli):** щапхъэ
`PLANT_KINGDOM → MEASURE` (мера/ölçü), къалэн `CITY → DUTY/TASK`
(обязанность, задание — etiket къалэ/şehir ile karışmış).

**Batch 34 ekleri:** кuyruğa дамыгъэ (gümüş/нагъыщэ, tanım 3) ve уасэ
(калым, tanım 2 — resmi sözlük de устар. olarak ayrı işaretlemiş);
concept notu хъумэ `SPARE → IF/CONDITIONAL` (послелог «если», kaynak teyitli).
зэуэ (3 zarf tanımı), пэжщ («правda/doğrusu» edatı), лъытэныгъэ (RESPECT, II.
anlam) kaynak teyitli yazıldı.

**Concept notlarına Batch 32 ekleri:** теплъэ `WAIT → APPEARANCE?` (tanım: görünüş/yüz),
къабзэ `BOS → CLEAN?` (etiket boş placeholder; tanımlar temiz/güzel/iyi).
мо (THAT) kullanıcı kaynak teyitli: gösterme zamiri «тот/та/то».

### Batch 31 Çözümleri (kullanıcı kaynak teyitli)

- **L-MYSYR (мысыр):** HOLD'dan çözüldü — etimoloji Arapça مصر; tanım (1) «Mısırlı»
  yazıldı, (2) bizim джэд bileşiği kuyruğa. Concept notu: `MAN → EGYPTIAN?`
- **L-ZERAN (зэран):** HOLD'dan çözüldü — kaynak: «ayrı, farklı, kendine mahsus»
  (ягъэ, хэщӀ, пэрыуэгъу). Concept notu: `LOVE → SEPARATE/DIFFERENT?`
- **L-UEBLEME:** pekiştirme partikülü «bile» teyitli. Concept notu: `WATER_SNAKE → EVEN?`
- **L-KHU (хъу)** HOLD notu zenginleştirildi: resmi sözlük I = alfabenin 46. harfi
  (pos `symbol` bunu açıklar), II = самец/erkek (literal «cinsel» bunu açıklar);
  `concept: FORTY` hiçbir homonime ait değil.

### HOLD — L-KHU (хъу): kimlik çözümü GOV kararı bekler

Üçlü çatışma: `concept: FORTY` (hiçbir tanımla ilişkisiz), `pos: symbol` (alfabe
harfi ✓ tanım 1), `literalMeaning: 'cinsel'` (açıklanamayan etiket). Apasev
tanımları: (1) alfabenin плӀыщӀрэ еханэ harfi, (2) мыбз (erkek deve). Hangi
homonimin/kullanımın kaydı olacağına GOV karar vermelidir; yazılım askıda.

### Concept Düzeltme Notları (Batch 29 tespitleri)

Yazım yapıldı ancak kayıt concept etiketleri tutarsız — GOV düzeltmesi önerilir:
- **L-FAE** (фае): `FOR` → beyaz bez/iç çamaşırı tanımlarıyla uyumsuz; `WHITE?` olmalı
- **L-DAUE** (дауэ): `MORNING` → «nasıl» kaydı; `HOW?` olmalı
- **L-SHCHYGHUE** (щыгъуэ): `TIME` → «matem» kaydı; `MOURNING?` olmalı (zaman anlamı kuyrukta)

### HOLD — L-KHUN-3 (хъун): kimlik çözümü GOV kararı bekler

Tek kayıt, dört yönlü çatışma: `concept: WORM` (homonim II — güve/moth),
`literalMeaning: temel, dokuma ipliği` (VI — çözgü), `meaning: olmak` (IV —
становиться), `pos: verb` (IV/V). Resmi sözlükte **7 homonim** (I çayır otu,
II güve, III olgunlaşmak, IV olmak, V bağlaç, VI çözgü, VII otlayarak yemek);
lexiconda L-KHUN / L-KHUN-2 kayıtları yok. Apasev'in 5 tanımı beş farklı
homonime dağılıyor. Hangi homonimlerin ayrı kayıt olacağına (ve -1/-2
kayıtlarının açılıp açılmayacağına) GOV karar vermelidir; yazılım askıda.

## Geriye Dönük Uyum

- **L-GUASHCH1E** (гуащӀэ, Batch 19): 6 açıklamanın tamamı tek kayda yazılmıştı —
  bu karar uyarınca gözden geçirilecek (temizlik kaydı).

## Kapsam Dışı

- Yeni homonim kayıtlarının açılması (ayrı iş/karar).
- Apashev dışı kaynaklardan gelen homonimler.
