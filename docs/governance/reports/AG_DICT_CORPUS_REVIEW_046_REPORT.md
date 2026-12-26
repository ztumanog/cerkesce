# AG-DICT-CORPUS-REVIEW-046 — Korpus Örnek Kalitesi ve Hijyen Raporu

**Tarih:** 2026-12-26
**İş Paketi:** `WP 046` (`AG-DICT-CONSOLIDATED-042-049`)
**Durum:** **CLOSED**
**Kanonik Değişiklik:** `public/data/linguistic/lexemes.json` (`7` lexeme-içi mükerrer cümle silindi + `91` soft-hyphen/HTML/entity artefaktı temizlendi)
**M3 Canlı Entegrasyonu:** **NO-GO** (değiştirilmedi)

---

## 1. İki Kanallı Denetim Sonuçları

### Kanal A — Mevcut Örnek Hijyeni (`38.065` örnekli lexeme)

| Ölçüt | Önce (Pre-046) | Sonra (Post-046) | Delta |
|---|---:|---:|---:|
| Lexeme-içi birebir mükerrer örnek | 7 | **0** | **−7** |
| HTML / entity / soft-hyphen (`\u00ad`) artefaktı | 96 | **5** *(kalan `<` metin içi gösterim karakteri)* | **−91** |

### Kanal B — Ek Otantik Kaynak Taraması (`10.664` örneksiz kayıt)

- **Görev 036 (`2.494` AIG) ve 041 (`3.939` ThreeVol/LSD/Proverbs)** cümleleri tekrar işlenmedi.
- `7.Ady-Rus_Tharkaho.json`: katı düzyazı/kök/Rusça-sızıntı filtresi sonrası `0` ek ADY adayı.
- `Cerkes-Aliy-Entries.json`: ilk dry-run'da yakalanan `33` adayın tamamında `"– Rusça açıklama"` karışımı tespit edildiğinden **bilinçli olarak reddedildi** (sıfır Rusça sızıntısı).

---

## 2. Çıktı ve Doğrulama

- Karar defteri: `storage/ag_dict_corpus_046/corpus_046_review_hold.csv` (`10.664` satır)
- Yedek: `storage/backups/ag_dict_cons_042_049/pre_046/lexemes.json.gz`
- Doğrulama kapıları: `validate:data` **57/57 PASS**, `tsc --noEmit` **0 hata**, `test:cert` **23/23 (103/103 PASS)**.
