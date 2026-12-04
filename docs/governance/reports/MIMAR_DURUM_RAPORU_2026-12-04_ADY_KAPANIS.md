# Mimar Durum Raporu — Tek Kelimelik `ADY` (`native/None`) Kuyruğu Kapanışı

**Tarih:** 2026-12-04  
**Referans Commit:** `9832d13` (`origin/main`)  
**Durum:** TAMAMLANDI (`205 → 0`) · Baş Mimar Onaylı Öncelik Planı Aktif

---

## 1. Amaç

`public/data/linguistic/lexemes.json` içinde `rootId` alanı boş olan tek kelimelik Batı Çerkesçesi (`dialect: "ADY"`, `etymologyType: "native" | null`) kuyruğunun; yanlış lehçe etiketlerinden kaynaklanan **yanlış lehçe → yanlış kök → yanlış aile (`wordFamily`)** zincirini kırarak sıfırlanması.

---

## 2. Başlangıç (`205` Kayıt)

- Kalan yerli tek kelimelik `ADY` (`native/None`) kuyruğu: **`205` kayıt**
- Temel yapısal risk: Kabardeyce sözlüklerden (`6.Sherdjes`, `5.Qarden`, `17.Amjad`) yanlış biçimde `ADY` olarak etiketlenen maddelerin sahte Batı Çerkesçesi kök ve aile üretmesi.

---

## 3. Yapılanlar

1. **`173` Lehçe Düzeltmesi (`ADY → KBD`):**
   - `6.Sherdjes`, `5.Qarden` ve `17.Amjad` kaynaklı olup yanlış `ADY` taşıyan `173` madde yerel sözlükler, Adyghe Corpus ve canlı `adigebze.org` çapraz doğrulamasıyla `KBD` olarak düzeltildi ve kanonik KBD/ortak köklere bağlandı.
2. **`6` Artefakt Temizliği:**
   - Etimoloji etiketi kazıma artıkları ve bozuk madde kayıtları silindi: `L-TETER-2` (*тэтэр?*), `L-TYRKU` (*тырку?*), `L-KOK1UE`, `L-LEPEY`, `L-NOMINYR`, `L-KHESHCHKHUERY1UER`.
3. **`ADY` Eşsesli Ayrıştırmaları & Anlam/POS Onarımları:**
   - `тырку I / II` ayrımı (`L-TYRCU` / `L-TYRCU-2` [`R-TYRKU_2`]), `тэтэр` (`R-TETER`), `L-KURPEN` (`KBD`) / `L-KURPEN-ADY` (`ADY`, `R-KURPEN-ADY`) ayrımı ile `L-ZHYRYKE`, `L-AUTO-00872`, `L-AUTO-00096`, `L-SHYSH` ve benzeri kayıtların bozuk kavram/anlam/POS etiketleri düzeltildi.
4. **Gerçek `ADY` ve Çapraz-Lehçe Kök Bağları:**
   - Doğrulanan gerçek `ADY` ve ortak gövde kayıtları mevcut köklere veya kanıtlı yeni köklere bağlandı.

---

## 4. Sonuç (`205 → 0`)

- Tek kelimelik `ADY` (`native/None`) köksüz kuyruğu: **`205 → 0`** (tamamen kapandı).
- Canlı veritabanı envanteri (`41.835` lexeme · `4.498` kök · `7.734` WF/family · `%93,26` `rootId` kapsama).
- `dialect-audit.json`: `KBD: 31.061` · `COMMON: 7.441` · `ADY: 3.333`.

---

## 5. Kazanımlar & Doğrulama

| Ölçüt | Sonuç | Not |
|---|---|---|
| `apazhev-ADY` sapması | **`0`** | `apazhevMarked: 519`, `apazhevAdy: 0` (`dialect-audit.json`) |
| Çift yönlü senkron sapması | **`0`** | `roots.lexemeIds` / `word_families` / `families` (`validate:data` **21/21 PASS**) |
| Köksüz `borrowed` | **`0`** | `112` `borrowed` tam köklü |
| Ana + Sertifika Testleri | **`1212 / 1212 PASS`** | `npm test` **1120/1120** + `npm run test:cert` **92/92** (`0` FAIL) |
| `Bos rootId native` seyri | **`1489 → 1003 → 852 → 428`** | Tarihsel seyir (`Baş Mimar özeti`; canlı doğrulanan: **`428`**) |

---

## 6. Sonraki Faz — Kalan Kuyruk ve Baş Mimar Öncelik Kararı

Canlı `Bos rootId native = 428` ve `Bos wordFamilyId = 719` hatları için Baş Mimar onaylı uygulama sırası:

| Öncelik | Hat | Kapsam | Gerekçe |
|---:|---|---:|---|
| **1** | **Tek kelimelik `KBD` + `COMMON` (`native/None`)** | **`361`** (`344 KBD + 17 COMMON`) | En yüksek `rootId` kapsama (ROI) getirisi |
| **2** | **Boş `wordFamilyId` hattı** | **`719`** | Aile bütünlüğü ve morfolojik gruplama |
| **3** | **Çok kelimeli ifadeler (`native/None`)** | **`52`** (`43 ADY + 8 COMMON + 1 KBD`) | Öbek/bileşik yapıların kök/aile eşlemesi |
| **4** | **Özel türler** | **`15`** (`7 affix + 4 hybrid + 3 noise + 1 proper_noun`) | Son inceleme ve temizlik |
