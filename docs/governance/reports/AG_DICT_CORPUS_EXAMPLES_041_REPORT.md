# AG-DICT-CORPUS-EXAMPLES-041 — Otantik Korpus Kullanım Örnekleri Raporu

**Tarih:** 2026-12-26
**Görev:** `AG-DICT-CORPUS-EXAMPLES-041` (`AG-DICT-SEQUENTIAL-037-041` kapsamında 5. görev)
**Durum:** **CLOSED**
**Kanonik Değişiklik:** `public/data/linguistic/lexemes.json` (`2.819` lexeme / `3.939` otantik cümle; `morphemes.json` V1 ve `morphemes_v2.json` V2 değiştirilmedi)
**M3 Canlı Entegrasyonu:** **NO-GO** (değiştirilmedi)

---

## 1. Önce → Sonra Metrikleri (`data-health.json`)

| Lehçe | Önce (`examples` dolu) | Sonra (`examples` dolu) | Delta (Lexeme) | Eksik (Önce → Sonra) | Doluluk % (Önce → Sonra) |
|---|---:|---:|---:|---:|---:|
| **ALL** | 35.246 | **38.065** | **+2.819** *(+3.939 cümle)* | 13.483 → **10.664** | %72,33 → **%78,12** |
| **ADY** | 3.736 | **6.528** | **+2.792** | 5.556 → **2.764** | %40,21 → **%70,25** |
| **KBD** | 25.736 | **25.759** | **+23** | 7.506 → **7.483** | %77,42 → **%77,49** |
| **COMMON** | 5.774 | **5.778** | **+4** | 421 → **417** | %93,20 → **%93,27** |

---

## 2. Kaynak Bazlı Dağılım (Lehçe Uyumlu, Sıfır Sentetik Cümle)

Yalnızca `examples` alanı boş olan `13.483` kayıt hedeflendi (Görev 036'nın `1.942` ADY kaydı ve `2.494` AIG cümlesi ile **sıfır çakışma**).

| Kaynak | Hedef Lehçe | Eklenen Lexeme | Örnek Cümle |
|---|---|---:|---|
| `30.Ady-Rus_ThreeVolumes.json` | ADY | **2.792** | `Бгъушыр былымӀус анахь дэгъумэ ащыщ.` (`L-GISHEV-002`) |
| `36.Kbd-Rus-Aciklamali-LSD.json` | KBD (`22`) + COMMON (`4`) | **26** | `Псы толъкъуныр тафэм телъэдащи пщыгъуэр зейм и лъапсэр щӀелъэсыкӀ.` (`L-PSHCHYGHUE`) |
| `Circassian Proverbs and Sayings.pdf` *(Qardenghwsch' & Jaimoukha, KBD)* | KBD | **1** | `ТӀакъуэр закъуэ палъэщ, закъуэр щымыӀэ пэлъытэщ` (`L-KBD-COV-033`, sayfa izlenebilirliği CSV'de) |
| `1.Ady-Ady_AP.json` | KBD / COMMON | **0** | İlk dry-run'da yakalanan `/` işaretli açıklayıcı tanım satırları bilinçli olarak elendi |
| `Bakov-Cumleler.json` | KBD | **0** | Katı kök/biçim/Rusça-sızıntı ve yeniden-kullanım sınırı (`<=2`) sonrası ek aday çıkmadı |
| **Toplam** | — | **2.819** | **3.939 otantik cümle** |

### Kalite Denetimi (Uygulanan `2.819` kayıt)

- HTML / entity / soft-hyphen (`\u00ad`) sızıntısı: **0**
- Latin karakter sızıntısı: **0**
- Başlangıç `/` sözlük tanım sızıntısı: **0**
- Rusça edat/çekim sızıntısı (`в/к/с/о/я`, `-ого/-его/-ая/-ый/-ться` vb.): katı filtre ile engellendi
- Şema: Mevcut standart `string[]` + `examplesSource` provenance alanı korundu

---

## 3. REVIEW / HOLD Kuyruğu ve Doğrulama

- Uygulanan: `storage/ag_dict_corpus_examples_041/examples_041_applied.csv` (**2.819** satır / **3.939** cümle)
- REVIEW/HOLD: `storage/ag_dict_corpus_examples_041/examples_041_review_hold.csv` (**10.664** satır: `2.763 ADY`, `7.483 KBD`, `417 COMMON`, `1 HOLD_SHORT_FORM_ADY`)
- Yedek: `storage/backups/ag_dict_seq_037_041/pre_041/lexemes.json.gz`
- **Doğrulama kapıları:**
  - `npm run report:governance`: **PASS** (`totalStructuralErrors: 0`)
  - `npm run validate:data`: **57/57 PASS**
  - `npx tsc --noEmit`: **0 hata**
  - `npm run test:cert`: **23/23 dosya, 103/103 PASS**
  - Hedefli Vitest (`DataHealth032`, `GovernanceIntegrity017`): **2/2 dosya, 26/26 PASS**
