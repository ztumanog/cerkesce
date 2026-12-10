# CONCEPT_WORDS_CONFLICT_REPORT

**Tarih:** 2026-12-10
**Amaç:** `concept-words.json` → `concepts.json` zenginleştirmesinden önce TR/EN etiket çakışmalarının haritası (Concept Registry Consolidation, Aşama 1).
**Kanıt:** `docs/governance/status/concept_words_conflict_data.json` (yeniden üretilebilir; yöntem aşağıda).

---

## 1. Özet

| Ölçüt | Değer |
|---|---:|
| concept-words.json kavramı | 149 |
| concept-tr.json ile ortak | 124 |
| String olarak birebir eşleşen | 25 |
| String farkı olan | **124 → bu rapor** |
| — yalnızca büyük/küçük harf-biçim farkı (anlam aynı) | 18 |
| — **yakın eşleşme** (zenginleştirme adayı) | **24** |
| — **kritik çakışma** (inceleme gerekli) | **81** |
| — farklı (cw.tr boş) | 1 |
| concept-tr'de olmayan katalog kavramı (yetim) | 27 |

> Bağımsız iki koşu (bu oturum + kullanıcı denetimi) kritik çakışma sayısında **81/81** aynı sonucu verdi; yakın/biçim eşikleri ±2 sallanıyor (24 vs 26, 18 vs 16). Kritik oran: **81/124 = %65+** — concept-words.json körlemesine merge edilemez.

## 2. Yöntem

- Karşılaştırma: `concept-tr.json[id].tr` ↔ `concept-words.json[id].tr` (NFC normalizasyonu).
- Kategori kuralı: normalize edilmiş token kümeleri eşit → `ayni` (yalnız biçim farkı); alt küme veya Jaccard ≥ 0,34 → `yakin`; aksi → `kritik`; cw.tr boş → `farkli`.
- `durum` sütunu: LEXLI = lexemes.json'da bu conceptId'yi taşıyan kayıt var; YETIM = yok.

## 3. Desen Analizi

**(a) Ettirgen kayması (sistematik):** cw.etiketlerinin önemli bölümü ettrgen fiil biçiminde (`Şikayet Ettirmek`, `Saydırmak`, `Ulaştırmak`, `Pişman Ettirmek`, `Anlattırmak`, `Sınırı Aştırmak`...) — concept-words'un kaynak kelimeleri kausatif fiillerdi; etiketler ona göre üretilmiş. Kaynağın kausatif olduğu durumlarda lexeme conceptId'si zaten denetimden geçmiş doğru değerdedir → **cw etiketi değil, lexeme conceptId'si esas alınmalı**.

**(b) concept-tr etiketleri şüpheli olanlar (registry etiket incelemesi açılmalı):**

| conceptId | concept-tr etiketi | Beklenen | Not |
|---|---|---|---|
| `KILL` | "bağırtmak" | öldürmek | etiket yanlış atanmış |
| `TURN` | "Satır" | döndürmek | tamamen alakasız |
| `ATTRACT_NOTICE` | "nefes almak, solumak; iç çekek" | dikkat çekmek | etiket başka kavramın |
| `PRIME` | "prime minister" | zirve/olgunluk | İngilizce kalmış + yanlış |
| `WELL` | "kuyu" | — | homonim (kuyu vs iyi) |
| `LOCATION` | "konum, yer" | — | cw "yol" diyor — ayrı kavram |

**(c) EN adayları (kazanç alanı):** concept-tr.json'da `en/ru/ar` alanı yok; cw'nin 124 ortak + 27 yetim kavramının tamamında `en` dolu. ct.onaylı TR + cw.en birleştirilirse **~150 kavram için EN etiketi** candidate olarak taşınabilir (kritik çakışma dışındakiler önce).

## 4. Kritik Çakışmalar

### 4.1 KRİTİK (81 kayıt — inceleme gerekli) (81 kayıt)

| conceptId | concept-tr | concept-words (tr) | cw en | durum |
|---|---|---|---|---|
| `AGE` | yaş | Erkeklik Çağı, Olgunluk | Age / Maturity | LEXLI |
| `ATTENTION` | dikkat | Göz Kulak Olma, İlgi | Attention / Care | LEXLI |
| `ATTRACT_NOTICE` | nefes almak, solumak; iç çekmek | Dikkat Çekmek | Attract Notice | LEXLI |
| `A_LITTLE` | Biraz | Birazcık, Azıcık | A Little | LEXLI |
| `BARRICADE` | barikat | Kapıyı Barikatlama | Barricade | LEXLI |
| `BEDRIDDEN` | yatalak, yatağa bağımlı | Yatağa Bağlı Olma | Bedridden | LEXLI |
| `BINDING` | ciltleme | El Ayak Bağlamak | Binding | LEXLI |
| `BUILD` | inşa etmek, kurmak | Dikmek, İnşa Etmek | Build / Place | LEXLI |
| `CHARGE` | suçlama, görev, ücret, şarj | Hesabına Yazmak | Charge / Attribute | LEXLI |
| `CHASE` | kovalamak, peşine düşmek | Kovalatmak, Boğdurmak | Chase / Hunt | LEXLI |
| `CLOAK` | palto, kaput | Omuza Giysi Atmak | Wear Cloak | LEXLI |
| `COMPLETELY` | eksiksiz, tamamen | Tamamen, Bütünüyle | Completely | LEXLI |
| `CONFUSE` | karıştırmak, altüst etmek | Kafasını Karıştırmak | Confuse | LEXLI |
| `CONTENTED` | memnun, hoşnut | Gönlü Rahat | Contented | LEXLI |
| `CONVINCE` | ikna etmek, inandırmak | İkna Etmek | Convince | LEXLI |
| `COUNT` | saymak | Saydırmak, Hesaplatmak | Count | LEXLI |
| `CREAK_SOUND` | gıcırtı sesi | Çatırtı, Gıcırtı Ses | Creak Sound | LEXLI |
| `CRUSH` | dövmek | Ezmek, Pestil Çıkarmak | Crush | LEXLI |
| `DAWN` | şafak, tan | Şafak Öncesi Vakit | Dawn | LEXLI |
| `DEW` | çiy, şebnem | Çiy Damlası | Dew | LEXLI |
| `DISGUST` | tiksinti | Tiksinme | Disgust | LEXLI |
| `DISGUSTING` | tiksindirici | İğrenç | Disgusting | LEXLI |
| `DREAM` | rüya, hayal | Rüyada Melihat | Dream | LEXLI |
| `EMBROIL` | bulaştırmak, karıştırmak | Belaya Sokmak | Embroil / Trouble | LEXLI |
| `ENVY` | kıskanmak, çekememek | Özenmek, İmrenmek | Envy / Desire | LEXLI |
| `ESCAPE` | kurtulmak, kaçmak, ayrılmak | Gizlice Kaçırtmak | Escape | LEXLI |
| `EXCEED` | aşmak, haddinden fazla artırmak | Sınırı Aştırmak | Exceed | LEXLI |
| `EXCHANGE` | değişim, döviz | Takas Etmek | Exchange | LEXLI |
| `FEED` | yem, besin | Hayvan Otlatmak | Feed / Nurture | LEXLI |
| `FLATTER` | pohpohlamak, dalkavukluk etmek, kur yapmak | Yaltaklandırmak | Flatter | LEXLI |
| `GRAPPLE` | kapışmak, birbirinin üstüne atılmak | Kavgada Kapışmak | Grapple | LEXLI |
| `HOLD` | tutmak | Elinde Tutturmak | Hold / Keep | LEXLI |
| `HOWEVER` | Her ne kadar, ne kadar olursa olsun | Nitekim, Ne de Olsa | However | LEXLI |
| `INACCESSIBLE` | ulaşılmaz, erişilmez | Ulaşılamaz Olma | Inaccessible | LEXLI |
| `INCLUDE` | dahil etmek, kapsamak | İçine Kattırmak | Include | LEXLI |
| `INSULT` | tahkir, aşağılama, hakaret | Kaba Söz, Küfür | Insult | LEXLI |
| `KICK` | tekmelemek | Çifte Atmak | Kick | LEXLI |
| `KILL` | bağırtmak | Canını Çıkarttırmak | Kill / Slay | LEXLI |
| `LIGHTEN` | aydınlatmak | Hafifletmek | Lighten | LEXLI |
| `LOCATION` | konum, yer | Yol | Road / Way | LEXLI |
| `LOOKOUT` | gözcü, gözlemci, nöbetçi | Gözetleme Tepesi | Lookout / High Ground | LEXLI |
| `LOOSE_FINGERS` | gevşek parmaklar | Göz Yummak, Gevşek | Loose Fingers | LEXLI |
| `LUCKY_HOUSE` | uğurlu ev | Huzurlu Yuva | Lucky House | LEXLI |
| `MEDITATE` | meditasyon yapmak, düşünmek | Çeneyi Elin Üstüne Koyup Düşünmek | Ponder / Meditate | LEXLI |
| `MOO` | böğürmek | Sığır Böğürmesi | Moo | LEXLI |
| `MOVE_AWAY` | uzaklaşmak, kenara çekilmek | Uzaklaştırmak | Move Away | LEXLI |
| `MUSIC` | müzik | Şarkı | Song / Music | LEXLI |
| `NARRATE` | anlatmak | Tekrar Anlattırmak | Narrate / Recount | LEXLI |
| `NATURE` | doğa | Kır, Ova | Nature / Field | LEXLI |
| `NESTING` | kuş yavrularının yuvada kalma dönemi; çocuğun yatakta doyasıya uyuyup keyif yapması | Yuvada Palazlanmak | Nesting | LEXLI |
| `PARALYZED` | felçli, inme inmiş | Dizlerinin Bağı Çözülmek | Paralyzed Feet | LEXLI |
| `POISON` | zehir, ağu | Zehir, Zehirlenmek | Poison | LEXLI |
| `PRIME` | prime minister | Gücünün Zirvesinde | Prime / Power | LEXLI |
| `RAISE` | büyütmek, yetiştirmek | Çocuğu Büyüttüttürmek | Raise / Foster | LEXLI |
| `REACH` | uzanmak, el uzatmak | Ulaştırmak, Duyurmak | Reach / Inform | LEXLI |
| `REGRET` | pişman olmak, esef etmek | Pişman Ettirmek | Regret | LEXLI |
| `RESTLESS` | huzursuz, sabırsız | Huzursuz Olmak | Restless | LEXLI |
| `REVOLVE_AWAY` | dönerek uzaklaşmak | Etrafında Dolanmak | Revolve Away | LEXLI |
| `ROAR` | kükremek | Kükreme, Böğürme | Roar / Bellow | LEXLI |
| `RUB` | ovmak, sürtmek | Ovalamak | Rub | LEXLI |
| `SEE_OFF` | uğurlamak, yolcu etmek | Kapıya Kadar Geçirmek | See Off | LEXLI |
| `SIDEWAYS` | yan yan, yanlamasına | Yan Dönmek | Sideways | LEXLI |
| `SISTER` | Kız Kardeş | Kız Kardeşler | Sisters | LEXLI |
| `SOUR` | ekşi | Ekşimek | Sour | LEXLI |
| `SPREAD` | sermek, yaymak, germek | Üzerine Sermek | Spread | LEXLI |
| `STAND_IN_FRONT` | önünde durmak | Önünde Durdurmak | Stand In Front | LEXLI |
| `STATE_FAMOUS` | ünlü olmak | Ünlü, Meşhur | Famous | LEXLI |
| `STATUS` | durum | Durumun Özü | Status / Situation | LEXLI |
| `STRICT` | sert, katı | Sert, Tavizsiz Kişi | Strict | LEXLI |
| `STUCK` | takılıp kalmak, sıkışmak | Kıpırdamamak | Stuck | LEXLI |
| `SWING` | sallanmak, savrulmak | Sallamak | Swing | LEXLI |
| `TALKATIVE` | konuşkan, geveze | Çok Konuşmak, Geveze | Talkative | LEXLI |
| `TELL` | anlatmak, söylemek, nakletmek | Anlattırmak | Tell | LEXLI |
| `TERRIFYING` | Korkutucu | Korkunç, Yürek Hoplatan | Terrifying | YETIM |
| `THROW_OVER` | üzerinden atmak | Üzerinden Aşırmak | Throw Over | LEXLI |
| `TOAST` | kadeh kaldırmak, şeref duası | İyi Dilek, Kadeh Kaldırma | Toast | LEXLI |
| `TURN` | Satır | Döndürtmek | Turn | LEXLI |
| `VERY_WELL` | pek iyi bir şekilde, mükemmelce | Çok İyi Bir Şekilde | Very Well | LEXLI |
| `WEAKEN` | zayıflamak, gevşemek | Şiddeti Azalmak | Weaken / Subside | LEXLI |
| `WELL` | kuyu | Güzelce, İyi | Well / Good | LEXLI |
| `WOBBLY` | titrek | Sallanan Direk Vb. | Wobbly | LEXLI |


## 5. Yakın Eşleşmeler

### 5.1 YAKIN (24 kayıt — zenginleştirme adayı) (24 kayıt)

| conceptId | concept-tr | concept-words (tr) | cw en | durum |
|---|---|---|---|---|
| `ABUNDANCE` | Bolluk | Bolluk, Bereket | Abundance | LEXLI |
| `ACCEPTANCE` | kabul | Kabul Olma, Dilek | Acceptance | LEXLI |
| `ALONE` | yalnız | Tek, Yalnız | Alone / Single | LEXLI |
| `COMPLAIN` | şikayet | Şikayet Ettirmek | Complain | LEXLI |
| `CRY` | ağlamak | Ağlamak, Feryat Etmek | Cry / Weep | LEXLI |
| `DEFLATE` | havası inmek, sönmek (top/lastik) | Havası Sönmek | Deflate | LEXLI |
| `DISORDER` | düzensizlik, kargaşa, bozukluk | Kargaşa | Disorder | LEXLI |
| `ERROR` | hata | Yanılmak, Hata | Error / Mistake | LEXLI |
| `EXPAND` | artırmak | Genişletmek, Artırmak | Expand / Increase | LEXLI |
| `FERTILIZE` | gübrelemek | Toprak Gübrelemek | Fertilize | LEXLI |
| `FOOT` | ayak | Bacak, Ayak | Leg / Foot | LEXLI |
| `GAS` | gaz | Duman, Gaz | Gas / Vapor | LEXLI |
| `GO` | gitmek | Birlikte Gitmek | Go Together | LEXLI |
| `GREEDY` | açgözlü | Doyumsuz, Açgözlü | Greedy | LEXLI |
| `HERDING_TIME` | sürü zamanı | Sürü / Otlatma Zamanı | Herding Time | LEXLI |
| `LAY_DOWN` | uzanmak, yatmak | Uzanmak | Lay Down | LEXLI |
| `LOVE` | Aşk | Sevmek, Aşk | Love | LEXLI |
| `MESSENGER` | elçi, haberci, temsilci | Elçi, Haberci | Messenger | LEXLI |
| `MORTAL_ENEMY` | ölümcül düşman, can düşmanı | Can Düşmanı | Mortal Enemy | LEXLI |
| `OPPORTUNITY` | fırsat | Rüzgar Esme Zamanı / Fırsat | Opportunity | LEXLI |
| `RIVER` | nehir | Nehir, Dere | River | LEXLI |
| `ROTATE` | kendi etrafında döndürmek, çevirmek | Döndürmek | Rotate | LEXLI |
| `SEAT` | oturtmak, bindirmek | Oturtmak | Seat | LEXLI |
| `UNDERSTAND` | anlamak, kavramak | Anlamak | Understand | LEXLI |


## 6. Farklı

### 6.1 FARKLI (1 kayıt) (1 kayıt)

| conceptId | concept-tr | concept-words (tr) | cw en | durum |
|---|---|---|---|---|
| `LETTER` | harf | *(boş)* |  | LEXLI |


## 7. Biçim Farkları (yalnız büyük/küçük harf — içerik aynı)

### 7.1 BİÇİM (18 kayıt) (18 kayıt)

| conceptId | concept-tr | concept-words (tr) | cw en | durum |
|---|---|---|---|---|
| `BARLEY_SOUP` | arpa çorbası | Arpa Çorbası | Barley Soup | LEXLI |
| `DROUGHT` | kuraklık | Kuraklık | Drought | LEXLI |
| `FIND` | bulmak | Bulmak | Find | LEXLI |
| `FORTIFY` | sağlamlaştırmak | Sağlamlaştırmak | Fortify | LEXLI |
| `FROWN` | kaş çatmak | Kaş Çatmak | Frown | LEXLI |
| `HOSPITALITY` | misafirperverlik | Misafirperverlik | Hospitality | LEXLI |
| `HUNCHBACKED` | kambur | Kambur | Hunchbacked | LEXLI |
| `INCAPABLE` | beceriksiz | Beceriksiz | Incapable | LEXLI |
| `INFORM` | bilgilendirmek | Bilgilendirmek | Inform | LEXLI |
| `INTERJECTION` | ünlem | Ünlem (Tüh, Hayda) | Interjection | LEXLI |
| `JOIN` | birleştirmek | Birleştirmek | Join / Combine | LEXLI |
| `LIMPING_WALK` | topallayarak yürümek | Topallayarak Yürümek | Limping Walk | YETIM |
| `OATH` | yemin | Yemin | Oath | LEXLI |
| `PULSE` | nabız | Nabız | Pulse | LEXLI |
| `SEAT_IN_FRONT` | önüne oturtmak | Önüne Oturtmak | Seat In Front | LEXLI |
| `SIN` | günah | Günah | Sin | LEXLI |
| `SKY` | gökyüzü | Gökyüzü | Sky | LEXLI |
| `SNOW` | kar | Kar (Yağış) | Snow | LEXLI |


## 8. Yetim Katalog Kavramları (27 — concept-tr'de yok)

Tam liste ve çözümleme: `docs/governance/reports/CONCEPT_ZERO_LEXEME_REPORT.md` (Aşama 2) kapsamında. Bilinen teyitler: `WATER_SMELL` → псымей = "yoklukta yemek kokmamak" (Amaltus) → lexeme'nin `POVERTY` ataması **doğru**, katalog önerisi halk-litesi → düşürülecek; `BONFIRE` → пхъэщакъуэ = "очень сильный огонь (костёр)" (Amaltus) → katalog kavramı anlamlı, lexeme `FIRE` genel kabul.

## 9. Karar ve Sıra

1. ✅ **concept-tr.json kanonik TR kaynağı** (lexeme → registry bağı eksiksiz: 15.833/15.833).
2. ⚠️ **concept-words.json merge edilmez** — yalnız aday metadata kaynağı.
3. Sıra: Aşama 2 `CONCEPT_ZERO_LEXEME_REPORT.md` (983 kayıt, A/B/C sınıflaması) → Aşama 3 `concepts.json` v1 (yalnız concept-tr) → Aşama 4 validator → Aşama 5 dual mode → kod geçişi.
