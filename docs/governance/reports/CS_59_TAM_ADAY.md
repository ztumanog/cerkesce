# cerkessozluk Tam Eşleşme — 59 Uygulama Adayı

**Tarih:** 2026-12-12
**Kapsam:** 835 havuzundan üç-kaynak tarama + palochka-normalize headword doğrulaması sonrası **tam eşleşen 59 kayıt**
**Artefakt:** `storage/cs_tam_eslesen_sayfa.json` (form + slug + lehçe + Türkçe anlam + Amaltus/Gishev kanıtları)
**Yöntem:** API alt-dizgi tuzakları eklendi (79 yanlış-pozitif ayıklandı); palochka kodlaması (І/I/ӏ) normalizasyonu ile 27 kayıt kurtarıldı

---

## Dağılım

| Küme | Adet | Örnek |
|---|---:|---|
| Sıra sayıları | ~12 | ебгъущӀанэ 'doksanıncı', епщыкӀубланэ 'on yedinci' |
| 'Onda-X' sayı bileşikleri | 6 | пщӀанибл 'onda yedi', пщӀанитӀ 'onda iki' |
| Yansıma/yinelenmiş zarflar | ~8 | уакъ-уакъ 'vak vak', шкӀур-шкӀур 'şırıl şırıl', мащӀэ-мащӀэу 'azar azar' |
| Bağlaç/zarf | ~10 | зэдогуэ 'dur, bekle', сыткъым 'bunun gibi', кӀуэаракъэ 'kısacası' |
| Temel kelime | ~20 | хуэкӀуэн 'gitmek', еуэн 'vurmak', лъабжьэ 'kök', дуней 'dünya', кӀэщӀ 'kısa' |

## Öne Çıkan Bulgu: дыкъын Gizemi Çözüldü

`къыртӀ` = **'ademelması, gırtlak çıkıntısı'** — dünkü Kategori C paketinde düzelttiğim `дыкъын` kaydının bozuk tr'si ('Gırtlak çıkıntısı') **къыртӀ'den kopya hatası**ymış. дыкъын='donmak' (Amaltus ✓), къыртӀ='gırtlak çıkıntısı' (cerkessozluk ✓) — iki ayrı kelime, kayıtlar artık doğru yerde.

## Örnek Kayıtlar (paketten)

| Form | Lehçe | Anlam | Ek kanıt |
|---|---|---|---|
| хуэкӀуэн | east | gitmek | — |
| еуэн | east | vurmak | — |
| лъабжьэ I | east | kök | Amaltus |
| къашыргъэ фӀыцӀэ | east | kara çaylak | — |
| хьэпцӀащхъуэ | east | ebabil | — |
| жэвдаур | east | iki atlı arabaya yardım için üçüncü at koşulması | — |
| ныбэрылъ | west | besleyici, doyurucu | — |
| шхэн | west | yemek yemek | Gishev + Amaltus (üçlü kanıt) |

## Uygulama Önerisi

1. 59 kayıt **yeni lexeme adayı** olarak paketlendi — conceptId ataması kürasyon gerektirir (sıra sayıları NUM_* ailesine, yansımalar ADV_* ailesine, temel kelimeler ilgili kavramlara)
2. Öncelik: üçlü kanıtlı 3 (шхэн, шу) + temel kelimeler (~20) — yüksek değer
3. Sıra sayıları ve 'onda-X' bileşikleri mekanik atanabilir (NUM ailesi kuralı: 21-99 arası bileşikler)
4. Kalan 767 kayıt: 213 tek-kanıt (kürasyon kuyruğu) + 507 kanıtsız (dondurulmuş)

---
*Not: Bu paket mimarın "önce kanıt dosyası" şartını karşılar; uygulama onayı beklenir. Sayfa çekimi 0,6 sn aralıkla, nazik hızda yapıldı.*
