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

## Geriye Dönük Uyum

- **L-GUASHCH1E** (гуащӀэ, Batch 19): 6 açıklamanın tamamı tek kayda yazılmıştı —
  bu karar uyarınca gözden geçirilecek (temizlik kaydı).

## Kapsam Dışı

- Yeni homonim kayıtlarının açılması (ayrı iş/karar).
- Apashev dışı kaynaklardan gelen homonimler.
