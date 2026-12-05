# Mimar Durum Raporu — Öncelik 1 Tek Kelimelik `KBD + COMMON` (`361 → 0`) Kapanışı

**Tarih:** 2026-12-05  
**Referans Commitler:** `f5de7a3a` (`Paket 1A`) → `3d86b713` (`Paket 3E` · `origin/main`)  
**Durum:** ÖNCELİK 1 TAMAMLANDI (`361 → 0`) · Tek Kelimelik `ADY + COMMON + KBD` (`native/None`) = **`0`**

---

## 1. Amaç ve Kapsam

`ADY-205` kapanışı (`9832d13` / `d13f1e0`) sonrasında Baş Mimar öncelik sırasının **1. sırasındaki `361` tek kelimelik `KBD + COMMON` (`344 KBD + 17 COMMON`, `etymologyType: "native" | null`)** köksüz kuyruğunun; yerel sözlükler (`6.Ady-Rus_Sherdjes.json`, `5.Ady-Rus_Qarden.json`), mevcut `roots.json` / `word_families.json` envanteri ve canlı `https://adigebze.org` (`Abaze`, `Fahri Huvaj`, `Багъы`, `БищӀо`) çapraz doğrulamasıyla temizlenerek sıfırlanması.

---

## 2. Tamamlanan 12 Paket Zinciri (`361 → 0`)

| Paket | Commit | Alt Dilim | Başlıca İşlemler | `Boş rootId native` |
|---|---|---|---|---|
| **Paket 1A** | `f5de7a3a` | `31` madde (`17 COMMON` + `14` öncelikli `KBD`) | `COMMON: 17 → 0`, `11` silme, `9` yeni kök, anlam/POS onarımları | `428 → 398` |
| **Paket 1B** | `286e8109` | `33` adet `L-WIKT-KBD-*` | `L-WIKT-KBD-*: 33 → 0`, `adigebze.org` & Wiktionary doğrulamalı bağlama | `398 → 365` |
| **Paket 2A** | `89f137e7` | `30` adet sözlüklü `LEGACY-L` | `25` kürasyon/bağlama + `5` Grup C silme + yetim WF temizliği | `365 → 335` |
| **Paket 2B** | `18bba9e0` | `30` adet sözlüklü `LEGACY-L` | `19` kürasyon/bağlama + `11` silme (`9` OCR/duplikat + `2` Grup D) + `3` WF temizliği | `335 → 305` |
| **Paket 2C** | `938d5619` | `30` adet sözlüklü `LEGACY-L` | `24` kürasyon (`абытӀэ`, `алэр`, `бжырыбж`; `андзорей` `propn`; `къымыз` `borrowed`; `сыртӀ` `loanword`) + `6` silme | `305 → 275` |
| **Paket 2D** | `9a0ef9b9` | `30` adet sözlüklü `LEGACY-L` | `29` kürasyon (`болътей`, `дохъушыкъуей`, `кушмэзыкъуей` `propn`; `къурамбей`, `къэякъ` `borrowed`) + `1` silme | `275 → 245` |
| **Paket 2E** | `1a5e92ea` | `25` adet son sözlüklü `LEGACY-L` | `11` mevcut köke bağlama + `11` yetim WF temizliği + `13` yeni kök + `чэрчэней` `propn` (**Sözlüklü `145 → 0`**) | `245 → 220` |
| **Paket 3A** | `66ead26d` | `30` adet sıfır-sözlüklü `KBD` (`152 → 122`) | `20` mevcut kök + `5` yeni kök + `5` `loanword` (`енэрги`, `жет`, `зифт`, `колт`, `крэм`) | `220 → 190` |
| **Paket 3B** | `17549687` | `30` adet sıfır-sözlüklü `KBD` (`122 → 92`) | `17` mevcut kök + `12` madde (`10` yeni kök, 3'lü `R-KEELYN`) + `1` `loanword` (`лехь`) | `190 → 160` |
| **Paket 3C** | `8f3b1e8b` | `30` adet sıfır-sözlüklü `KBD` (`92 → 62`) | `14` mevcut kök + `1` yazım hatası silme (`лъыхьуэн`) + `12` yeni kök + `3` `loanword` | `160 → 130` |
| **Paket 3D** | `4a6bcaa9` | `30` adet sıfır-sözlüklü `KBD` (`62 → 32`) | `11` mevcut kök + `1` bozuk kayıt silme + `фІэнапІэ` palochka (`І→Ӏ`) duplikat birleştirme + `13` yeni kök + `тундра`/`фэтыджэныпщ` | `130 → 100` |
| **Paket 3E** | `3d86b713` | Son `32` sıfır-sözlüklü `KBD` (`32 → 0`) | `13` mevcut kök + `3` `ъ/ь` yazım hatası silme + `11` yeni kök + `5` `loanword`/`loan_compound` (**Öncelik 1 = `0`**) | **`100 → 68`** |

---

## 3. Güncel Canlı Envanter ve Doğrulama (`2026-12-05`)

| Ölçüt | Değer | Önceki (`ADY-205`) | Not |
|---|---:|---:|---|
| `lexemes.json` | **`41.795`** | `41.835` | `KBD: 31.035` · `COMMON: 7.427` · `ADY: 3.333` |
| `roots.json` | **`4.636`** | `4.498` | **`+138`** kanonik kök (`üyesiz root: 0`) |
| `word_families` / `families` | **`7.726 / 7.726`** | `7.734 / 7.734` | `0` çift yönlü senkron sapması (`üyesiz WF: 1` [`WF-YENEB`]) |
| `rootId` kapsama oranı | **`%94,09`** (`39.323 / 41.795`) | `%93,26` | `Boş rootId ham: 2.472` (`2.402 loanword + 2 loan_compound + 68 yerli`) |
| `wordFamilyId` kapsama | **`%98,75`** (`523` boş) | `719` boş | **`-196` azalma (`719 → 523`)** |
| `Boş rootId native` | **`68`** | `428` | **`-360` (%84,1 azalma)**; tek kelimelik `KBD/COMMON/ADY = 0` |
| Köksüz `borrowed` | **`0`** | `0` | `118` `borrowed` tam köklü |
| Test Doğrulaması | **`1.212 / 1.212 PASS`** | `1.212 / 1.212 PASS` | `validate:data 21/21` + `npm test 1120/1120` + `test:cert 92/92` |

---

## 4. Kalan Kuyruk ve Sıradaki Öncelikler (`Öncelik 2 → 4`)

Öncelik 1 kapandığından kalan toplam P4 iş yükü şunlardan oluşmaktadır:

| Öncelik | Hat | Adet | Dağılım |
|---:|---|---:|---|
| **2** | **Boş `wordFamilyId` hattı** | **`523`** | Aile bütünlüğü ve morfolojik bağlama (`719 → 523`) |
| **3** | **Çok kelimeli ifadeler (`native/None`)** | **`52`** | `43 ADY` (`L-KHEKHYGUE-*`) · `8 COMMON` (`L-AUTO-*`) · `1 KBD` |
| **4** | **Özel türler ve gürültü** | **`16`** | `7 affix` · `4 hybrid` · `4 noise` · `1 proper_noun` (`хъутхэм`) |

> **Özet:** Tek kelimelik yerli/niteliksiz borç hem `ADY` (`205 → 0`) hem `KBD + COMMON` (`361 → 0`) hatlarında sıfırlanmıştır. Sıradaki adım, Baş Mimar öncelik sırasına uygun biçimde kalan **`68` kök/gürültü** (`52` çok kelimeli + `16` özel tip) veya **`523` `Boş wordFamilyId`** hattının önizlemeli kürasyonudur.
