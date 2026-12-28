# AG_DICT_125C_WF_GU_PILOT_REPORT

Tarih: 2026-12-28 | Durum: Salt-okunur pilot, canonical degisiklik YOK

## 1. Mimari Ilke
- Root = bicimsel kok kimligi. R-GU tek Root olarak korunacak.
- Word Family = ayni kokten gelen, anlamca iliskili sozcuk ailesi.
- Concept = kavramsal anlam. Lexeme family uyeligi yazilis
  benzerligiyle belirlenmez.
- Onerilen mantiksal katman: Root Sense (kokun farkli anlam/islevleri).
  Mevcut semada boyle bir alan varsayilmiyor; oneridir.

## 2. Amaltus Kaniti (Morfem Sozlugu, Kabardeyce)
| Bicim | Anlam/islev | Sayfa |
|---|---|---|
| гу | Kalp, gonul | 4 |
| гу | Araba, at arabasi | 37 |
| гу- | Yer, yuzey, konum ogesi (щIыгу, Iэгу, бзэгу, гупсэ) | 140 |
| -гу | Fiil koku, icine sokmak | 816 |
| гу- | Dovmek, ezmek | 1026 |
| гу- | Kalmak, gecikmek | 1027 |
| гу- | Yerel konum preverb'i (yaninda, kenarinda) | sayfa yok |
| гур-/гуры- | Icsel anlama preverb'i | sayfa yok |

Amaltus Kabardeyce temellidir; ADY kayitlarina dogrudan aktarilmayacak.

## 3. Mevcut Durum
- R-GU tek Root: ilke Root katmaninda uygulanmis.
- WF-GU tek family: 723 lexeme, 512 concept; HEART ve CART ayni family'de.
- Anlam ayrimi family katmaninda yapilmamis.

## 4. Araba Kumesi (WF-GU-CART onerisi, 24 dogrulanmis + 2 ayri)
Kaynak: Amaltus гу araba s.37; her lexeme concept baglantisiyla dogrulandi.
| Lexeme | Form | Concept |
|---|---|---|
| L-VERIFIED-00139 | гуимэ | CART |
| L-KBD-00516 | гуаным | CART_PART |
| L-KBD-00523 | губжьэ | CART_RACK |
| L-KBD-00524 | гублащхьэ | CART_FRONT_SEAT |
| L-KBD-00538 | гузэпыщIэ | CART |
| L-KBD-00563 | гупхэ | CART_REAR_BAR |
| L-KBD-04888 | хьэмкIэгу | TWO_WHEELED_CART |
| L-GUBLASHCHHEDESE | гублащхьэдэсэ | CART_FRONT_STAKE |
| L-TEGURECH | тегурэч | CART |
| L-GUKUE | гукъу | CART_SHAFT |
| L-GUBZHETEBDZE | губжьэтебдзэ | CART_RAILING |
| L-GUPK-E-UT | гупкIэIут | CART_TAILGATE |
| L-GUPK-EF-EKUEE | гупкIэфIэкъуэ | CART_REAR_BAR |
| L-GUPXE-UT | гупхэIут | CART_TAILBOARD |
| L-GUPXEF-EKUEE | гупхэфIэкъуэ | CART_JOINT_PART |
| L-AUTO-00484 | гублащхьэпхъуантэ | CART_PROVISION_BOX |
| L-AUTO-00493 | гупкIэбэкъудэдз | CART_RACK |
| L-AUTO-00495 | гупэщIэсэ | CART_PART |
| L-WIKT-KBD-28443 | хьэмкIэгузэтепхэ | CART |
| L-WIKT-KBD-29686 | гупхэрыс | SITTING_BACK_CART_WAGON |
| L-WIKT-KBD-29689 | гуфэч | TWIGS_WEAVING_BODY_CART |
| L-WIKT-KBD-29700 | гъущIыгу | CART |
| L-WIKT-KBD-30358 | гутедзэ | CART_SIDE_BOARD |
| L-APAZHEV-P1-011 | гущIагъ | CART |

Disarida: L-KHEKHYGUE-37966 бгъэгу хъыщт (XIPHOID_CARTILAGE,
CARTILAGE icinde CART gecmesi sahte eslesme).
HOLD: L-GUTHEK-UMEXER гутхьэкIумэхэр (CARTRIDGE_POCKET, fiseklik;
araba kumesine aitligi supheli).

## 5. Kalan ~697 Lexeme
Otomatik kalp/ici ailesine dogrulanmis SAYILMAYACAK.
Amaltus anlam kumeleriyle ayri karsilastirilacak:
kalp/gonul (s.4), yer/yuzey (s.140), fiil koku (s.816/1026/1027),
icsel anlama (гур-/гуры-), diger. Ornek kalp mecazlari:
гуфIэ JOY, губзыгъэ CLEVER, гушхуэ COURAGE, губжь ANGER.

## 6. Sema Uygunlugu
WF-GU alanlari: id, rootId, rootForm, lexemeIds, conceptIds,
morphemeIds, productivity, notes, _source.
Yeni WF-GU-CART ayni alanlarla olusturulabilir; id bicimi
mevcut WF-* kalibina uygun. rootId=R-GU, rootForm=гу.
Tasima plani: 24 lexeme WF-GU lexemeIds'den cikarilip
WF-GU-CART'a; ilgili CART* conceptIds ayni sekilde;
WF-GU kimligi kalp/ici ailesi olarak korunur.
Uygulama: dry-run -> snapshot -> uygula -> validate:data ->
ayri commit. Bu raporda uygulama YAPILMADI.

## 7. Ayri Duzeltme Adayi
WF-GUGH rootForm=гу hatali; dogrusu гугъэ (R-GUGH, umut).
rootId, rootForm, lexeme ve concept baglantilari birlikte
kontrol edilerek ayri partide duzeltilecek.

## 8. Diger Dev Family'lere Uygulama
- лъэ WF-LHE 968 lexeme, пэ WF-PE 597, Iэ WF-1E 591.
- Yontem: once Amaltus anlam kumeleri + sayfa atfi, sonra
  lexeme/concept dagilimi, sahte eslesme ayiklama, HOLD listesi,
  sema kontrolu, kesin tasima plani. Anahtar kelime tek basina
  kanit sayilmayacak. Her family ayri pilot, ayri commit.
- Ayrica: 343 family’siz root ve cok Root'lu 34 bicim (78 kayit)
  ayni ilkeyle incelenecek; birlestirme en fazla 44 kayit azaltir.
