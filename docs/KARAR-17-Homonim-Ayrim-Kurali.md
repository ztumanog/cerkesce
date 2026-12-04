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

## Homonim Kayıt Kuyruğu (ilk girdiler)

Yeni kayıt açmak ayrı kürasyon işidir (id, kök, senses, translations) — bu
KARAR yalnız ayırım ilkesini belirler, kayıt formatını tanımlamaz.

| Form | Homonim | Anlam | Hedef concept | Bekleyen tanım |
|---|---|---|---|---|
| хьэ | II | arpa (hordeum) | BARLEY | Хьэцыпэ куэд зыпыт щхьэмыж къэзыщӀ гъавэ лӀэужьыгъуэ. |
| шхэн | II | alçı yapmak | (belirlenecek) | Шхэпс гуэр зыщӀэзыфа щэкӀхэкӀ гуэркӀэ Ӏэпкълъэпкъым щыщу къутагъэ зиӀэм деж пхэн. |
| шхэн | III | kaşınmak | (belirlenecek) | ЕтӀэхъун хуейуэ къыхэдзэкъыкӀын. |
| лъэпкъ | III | biyoloji tür (bitki/hayvan лӀэужьыгъуэ) | (belirlenecek) | КъэкӀыгъэхэмрэ псэущхьэхэмрэ яӀэ лӀэужьыгъуэхэр. |
| лъэпкъ | IV | dilbilgisi partikülü | (belirlenecek) | ЩымыӀэныгъэр щӀэзыгъэхуабжьэ частицэ. |
| кӀэщӀ | — | kadın giysisi (цей теплъэ) | (belirlenecek) | Цей теплъэ зиӀэ, кӀагуэ хьисэпу цейм и пӀэкӀэ е щӀымахуэм джэдыгу щӀагъым щӀэлъу цӀыхухъухэм зэрахьэ щыгъын. |
| дуней | — | pekiştirme partikülü | (belirlenecek) | Зыгуэр нэхъ хэкъузауэ щыжаӀэкӀэ къагъэсэбэп частицэщ. |
| щхьэпс | — | akılsız/hafif kişi nitesi | (belirlenecek) | Акъыл, гупсысэ зэтет зимыӀэ, псынщӀэ. |
| къуэ | II | овраг/уэх (derin çukur) | (belirlenecek) | Куууэ псым диха щӀыналъэ, уэх. |
| къуэ- | — | fiil öneki (arkasında olma/arkasına hareket/arkasından çıkma) | (belirlenecek) | Зыгуэрым и къуагъым щыӀэныгъэ/кӀуэныгъэ/къыкъуэкӀыныгъэ къегъэлъагъуэ. |
| дауэ | II | tartışma, anlaşmazlık / dedikodu | (belirlenecek) | Зыгуэр зэпаубыдауэ зэныкъуэкныгъэ, зэпсэлъэныгъэ. / Тхьэусыхафэ. |
| щыгъуэ | — | «o zamanda» (zaman anlamı) | TIME (kayıt etiketi) | А зэманым. |
| шыр | — | бабыщ balığının çıkardığı ses | (belirlenecek) | Бабыщ зэрыӀуагъэщтыкӀ, абы зэрыхуилъ макъ. |
| щыщ | — | ses sözcüğü (шых/пыsı akışı sesi) | (belirlenecek) | Шыхэм я кӀий макъ. / Псы ежэхым ищӀ макъ. |
| хуей | II | orman açıklığı (мэзыкуm ağaçsız yer) | (belirlenecek) | Мэзыкум жыг зэрымыту иӀэ щӀы нэщӀ. |
| къару | — | ordu (savaş için toplanan büyük silahlı grup) | ARMY? | Дзэ, зауэным хуэгъэса цӀыху гупышхуэ. |
| бэ | I | çok, çokça | MANY? | Куэд хъу. |
| зэи | — | bağlaç (зэкӀэлъызыхь союз) | (belirlenecek) | ЗэкӀэлъызыхь союз. |
| гуп | — | selamlaşma kalıbı (фадэбжьэ grubu) | (belirlenecek) | Ефэ-ешхэ гупум яхыхьэу сэлам езыт цӀыхум ират фадэбжьэ. |
| нэс | — | «uygun, uygun düşen» | (belirlenecek) | Зэрыщытыпхъэм тет, щыщӀагъэ зимыӀэ, икъукӀэ фӀы. |
| лей | II | acımasız, merhametsiz | (belirlenecek) | ЦӀыхугъэншагъэ, щӀэпхъэджагъэ. |
| мысыр джэд | — | Kafkas tetrası (губгъуэ джэд) | (belirlenecek) | Губгъуэ джэд лъэпкъ. |
| еуэн | II | bitki bitmek/yetişmek (пыупщӀын, къэхын) | (belirlenecek) | ПыупщӀын, къэхын. |
| тын | — | radyo (dinleme/alım) | (belirlenecek) | Радио с. ху. зыгуэрхэр къэгъэӀун. |
| лъабжьэ | — | mülk/servet (мылъку) | (belirlenecek) | Мылъку. |
| шу | — | dokuma ipliği (хьэлу) | (belirlenecek) | ШатэкӀэ пща ху хьэжыгъэм къыхэщӀыкӀа хьэлу. |
| шу | — | kuş sesi (джэд макъы) | (belirlenecek) | Джэд зэрыӀуаху, зэрагъащтэ макъ. |
| бзаджэ | — | böcek larvası (шэрыпӀ псэущхьэ) | (belirlenecek) | ШэрыпӀ псэущхьэхэм я ныбэм щӀэжьейр щилъым зыкӀуэцӀылъ, къалъхуа нэужь къакӀэрыху лыджанэ пӀащӀэ. |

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
