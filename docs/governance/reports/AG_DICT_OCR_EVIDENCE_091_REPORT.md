# AG-DICT-OCR-EVIDENCE-091 — OCR Arşivi Kaynak Kanıtı ve MSD-7 Değerlendirme Raporu

**Tarih:** 2026-12-27
**Mod:** STRICT READ-ONLY (OCR arşivi ve kanonik JSON dosyalarında **0** değişiklik)
**M3 Canlı Entegrasyon:** **NO-GO** (korundu)
**Başlangıç HEAD:** `6daf10e2162a73b80e38a66d7748974deb998918`
**Sertifikalı Etiket:** `v1.0.0-data-certified` → `26757bbe3caf11bd5774400e226c9e9852c3a6ce` (değiştirilmedi)

---

## 1. Yönetici Özeti

Yerel OCR arşivi (`<OCR_ARCHIVE>`, toplam **350** kitap `.txt` dosyası, **73,70 MB**, **27.417** sayfa) salt okunur taranarak:
1. **MSD-7 kapsamındaki 15 bekleyen morfem kaydının tamamı (`1 HOLD` + `14 PROPOSED`)** için doğrudan akademik dilbilgisi kaynaklarından (`1948 Yakovlev`, `1957 & 1970 KChYa`, `1966 Rogava & Kerasheva`, `1971 Kumakhov`, `1989 Kumakhov`, `KChYa 2 cilt`, `2011 Gunchokova & Terchukova`, `Urusov Morfemika`, `Shagirov Etym. Dict.`) sayfa numaralı kanıtlar çıkarıldı.
2. **`AG-DICT-DATA-QUALITY-090`** açık adayları (`L-BITKI-00223`/`00234`, `L-ADY-UDE`/`UFEN`/`FEREZEN`, sorgum çiftleri, reddedilen EN eşsesli çelişkileri ve KBD eksik-AR öğeleri) kaynaklarla ilişkilendirildi.

---

## 2. Arşiv Envanteri Özeti (`AG_DICT_OCR_EVIDENCE_091_INVENTORY.csv`)

- **Toplam kitap `.txt` dosyası:** `350` (`_page_cache` hariç; aktif önbellek girdisi: `1`)
- **Toplam boyut:** `73,70 MB`
- **Toplam sayfa:** `27.417` (`349/350` dosyada `===== SAYFA N [...] =====` işaretleri mevcut)
- **Not:** OCR arşivi canlı boru hattı raporuna göre `240/241` PDF işleme aşamasındadır; arşiv salt okunur kullanılmıştır.

| Lehçe / Dil Sınıfı | Dosya Sayısı |
|---|---:|
| `KBD` | 148 |
| `UNCERTAIN` | 82 |
| `NWC_COMPARATIVE` | 51 |
| `ADY` | 43 |
| `BOTH_CIRCASSIAN` | 26 |

| OCR Kalitesi | Dosya Sayısı |
|---|---:|
| `HIGH_NATIVE` | 187 |
| `MIXED_NATIVE_OCR` | 113 |
| `OCR_ONLY_CLEAN` | 47 |
| `CP1251_REPAIRED` | 3 |
| `EMPTY_OR_ERROR` | 0 |

---

## 3. MSD-7: 15 Bekleyen Morfem Kararı Kanıt Tablosu

| # | Legacy ID | Önerilen ID | Biçim | Mevcut Durum | Ana Kaynak ve Sayfa | Kanıt Türü | Güven | Önerilen Uzman Değerlendirmesi |
|---:|---|---|---|---|---|---|---|---|
| 1 | `R-GE` | *(yok)* | `гъэ-` | `HOLD` | `Grammatika KChYa (1957)` s.126; `(1970)` s.149 | `DIRECT_EVIDENCE` / `OCR_UNCERTAIN` | HIGH / MED | `inflectional/bound/prefix`; `M-GE`'den ayrı, `M-GA` birleşimi uzman kararına bağlı (`гъэ-` causative + factitive çift işlev) |
| 2 | `R-DZHY` | `M-DZHY` | `джы` / `иджы` | `PROPOSED` | `Rogava & Kerasheva (1966)` s.181; `KChYa (1970)` s.195; `KChYa 2 cilt` s.274 | `DIRECT_EVIDENCE` | HIGH | **APPROVE** (`lexical_word/free/adverb/both`; ADY `джы`, KBD `иджы`) |
| 3 | `R-KHET` | `M-KHET` | `хэт` | `PROPOSED` | `Rogava & Kerasheva (1966)` s.51; `KChYa (1957)` s.86 | `DIRECT_EVIDENCE` | HIGH | **APPROVE** (`lexical_word/free/pronoun/both`; `roots.json R-KHET`'ten ayrı) |
| 4 | `R-ARY` | `M-ARY` | `ары` | `PROPOSED` | `Gunchokova & Terchukova (2011)` s.31; `Rogava & Kerasheva (1966)` s.43 | `DIRECT_EVIDENCE` | HIGH | **APPROVE** (`lexical_word/free/particle/adyghe`; KBD `аращ`'tan ayrı) |
| 5 | `R-SYD` | `M-SYD` | `сыда` / `сыд` / `сыт` | `PROPOSED` | `Rogava & Kerasheva (1966)` s.52; `KChYa (1957)` s.86 | `DIRECT_EVIDENCE` | HIGH | **REVISE/APPROVE** (temel ADY `сыд`, KBD `сыт`; `сыда` çekimli soru biçimi) |
| 6 | `R-ARA` | `M-ARA` | `аращ` | `PROPOSED` | `KChYa (1957)` s.100; `(1970)` s.125 | `CONTEXTUAL_EVIDENCE` | MEDIUM | **APPROVE/REVISE** (`kabardian`; bileşik kopula `ар+а+щ` notu eklenmeli) |
| 7 | `R-EZY` | `M-EZY` | `езы` | `PROPOSED` | `KChYa (1970)` s.113; `KChYa 2 cilt` s.104 | `DIRECT_EVIDENCE` | HIGH | **APPROVE** (`lexical_word/free/pronoun/kabardian`; `е-` 3. şahıs kökü) |
| 8 | `R-SER` | `M-SER` | `сэры` | `PROPOSED` | `Kumakhov (1971)` s.23, 48; `Rogava & Kerasheva (1966)` s.49 | `DIRECT_EVIDENCE` | HIGH | **APPROVE** (`lexical_word/free/pronoun/both`; `roots.json R-SER`'den ayrı) |
| 9 | `R-ZYR` | `M-ZYR` | `зыри` | `PROPOSED` | `KChYa 2 cilt` s.192, 199 | `DIRECT_EVIDENCE` | HIGH | **APPROVE** (`lexical_word/free/pronoun/kabardian`; olumsuz zamir) |
| 10 | `R-AUE` | `M-AUE` | `ауэ` / `ау` | `PROPOSED` | `Yakovlev (1948)` s.120; `Kumakhov (1989)` gl7 s.4; `KChYa 2 cilt` s.280 | `DIRECT_EVIDENCE` | HIGH | **APPROVE** (`lexical_word/free/conjunction/both`; `roots.json R-AUE`'den ayrı) |
| 11 | `R-SI` | `M-SI` | `си-` | `PROPOSED` | `KChYa (1970)` s.110; `Kumakhov (1971)` s.28 | `DIRECT_EVIDENCE` | HIGH | **APPROVE** (`inflectional/bound/prefix/both`; 1. tekil iyelik) |
| 12 | `R-UI` | `M-UI` | `уи-` | `PROPOSED` | `KChYa (1970)` s.110; `Rogava & Kerasheva (1966)` s.205 | `DIRECT_EVIDENCE` | HIGH | **APPROVE** (`inflectional/bound/prefix/both`; 2. tekil iyelik) |
| 13 | `R-ZI` | `M-ZI` | `зи-` | `PROPOSED` | `KChYa 2 cilt` s.92; `Kumakhov (1971)` s.27 | `DIRECT_EVIDENCE` | HIGH | **APPROVE** (`inflectional/bound/prefix/both`; `зи-` vs `зы-` ayrımı not edilmeli) |
| 14 | `R-DI` | `M-DI` | `ди-` | `PROPOSED` | `KChYa 2 cilt` s.92; `Urusov Morfemika` s.145 | `DIRECT_EVIDENCE` | HIGH | **APPROVE** (`inflectional/bound/prefix/kabardian`; ADY karşılığı `ти-`) |
| 15 | `R-SHU` | `M-SHU` | `шу` / `шыу` | `PROPOSED` | `KChYa 2 cilt` s.369; `Shagirov Etym. Dict. I` s.136 | `DIRECT_EVIDENCE` / `OCR_UNCERTAIN` | HIGH / MED | **APPROVE** (`lexical_word/free/noun/kabardian`; ADY `шыу`, `roots.json R-SHU`'dan ayrı) |

---

## 4. Açık `AG-DICT-DATA-QUALITY-090` Adayları Kanıt Bağlantıları

| Aday ID | Biçim | Kaynak ve Sayfa | Kanıt Türü | Bulgular ve Öneri |
|---|---|---|---|---|
| `L-BITKI-00223` / `L-SHEY` | `шей` | `KChYa (1957)` s.33; `Hakunov` s.198 | `DIRECT_EVIDENCE` | `шей` ödünç sözcüktür (`чай`); `L-BITKI-00223`'teki `R-GU` kökü geçersizdir → **açık silme onayı önerilir** |
| `L-BITKI-00234` / `L-SHCHAY` | `щай` | `Rogava & Kerasheva (1966)` s.15; `Hakunov` s.198 | `DIRECT_EVIDENCE` | `щай` ADY ödünç sözcüktür (`чай`, çapraz ref. `шей`); `L-BITKI-00234`'teki `R-GU` kökü geçersizdir → **açık silme onayı önerilir** |
| `L-ADY-UDE` | `ӏудэ` | `Rogava & Kerasheva (1966)` s.42 | `OCR_UNCERTAIN` | `R-ANA` kökü için doğrudan etimolojik kanıt yok → **`KEEP_REVIEW`** |
| `L-ADY-UFEN` | `уфэн` | `Dopolnitelnye konstrukcii` s.290 | `CONTEXTUAL_EVIDENCE` | KBD `щӀэ-уфэн` tanıklı; ADY kök aktarımı yapılmamalı → **`KEEP_REVIEW`** |
| `L-ADY-FEREZEN` | `фэрэзэн` | `Rogava & Kerasheva` s.210; `KChYa 2 cilt` s.640 | `CONFLICTING` | İki farklı anlam (`memnun olmak` vs `koşup girmek`) → **`KEEP_REVIEW`** |
| `L-BITKI-00076` / `00077` | `жэхампхъэ` / `жэхампхъэфо` | `Hakunov` (`adige_kakigatseher.txt`) s.82 | `DIRECT_EVIDENCE` | `BROOM_SORGHUM` ve `SWEET_SORGHUM` botanik karşılıkları doğrulandı; lehçe ayrımı korunmalı |
| `L-DAPSHCHE` | `дапщэ` | `KChYa (1970)` s.195 | `DIRECT_EVIDENCE` | KBD `дапщэщ` zaman zarfı tanıklı; eksik AR için harici kaynak beklenmeli |
| `ADY-109-0155` | `Ӏиманцыз` | `Shagirov Zaimstv.` s.43 | `DIRECT_EVIDENCE` | `090` kararı doğrulandı: `imansız` doğru, `3.Ady-En` `"crafty"` reddi haklı |
| `ADY-110-0033` | `баӀо` | `Rogava & Kerasheva (1966)` s.209 | `CONTEXTUAL_EVIDENCE` | `нахь баӀо` = `daha fazla`; `4.Ady-En_Adam` `"chatty"` ayrı eşseslidir |
| `ADY-AIG-0003` | `гумах` | `Aydemir KBD` s.54 | `CONTEXTUAL_EVIDENCE` | Yalnızca biçim listesi; `"craven"` için kanıt yok → `090` reddi korunmalı |
| `L-KBD-COV-080` | `факел` | `Sözlük (K-Z)` s.141 | `CONTEXTUAL_EVIDENCE` | Ödünç `факел` tanıklı; eksik AR için harici Arapça kaynak gerekir |
| `L-KBD-COV-082` | `штукатуркэ` | `KChYa 2 cilt` s.63 | `DIRECT_EVIDENCE` | KBD ses uyarlaması `шыкӀэтур` doğrulandı; eksik AR için harici Arapça kaynak gerekir |

---

## 5. `NOT_FOUND`, `OCR_UNCERTAIN` ve `CONFLICTING` Özeti

- **`NOT_FOUND` (MSD-7):** `0/15` (15 kaydın tamamı için en az 1 doğrudan veya bağlamsal akademik kanıt bulundu).
- **`OCR_UNCERTAIN`:** `R-GE` (`KChYa 1970` s.149 — `гЪэ/Къ`), `R-SHU` (`Shagirov I` s.136 — `нуу /тыфы`), `L-ADY-UDE` (`Rogava` s.42 — `1удэнэ`). Bu üç alıntının uzman kararı öncesi özgün PDF sayfalarıyla görsel teyidi önerilir.
- **`CONFLICTING`:** `L-ADY-FEREZEN` (`Rogava` s.210 vs `KChYa 2 cilt` s.640 eşsesli/anlam ayrımı).

---

## 6. Güvenlik, Gizlilik ve Bütünlük Kontrolleri

- **Kişisel dosya yolu sızıntısı:** **0** (`<OCR_ARCHIVE>/...` ile maskelendi; `AG_DICT_OCR_EVIDENCE_091_INVENTORY.csv`, `AG_DICT_OCR_EVIDENCE_091_FINDINGS.csv`, `AG_DICT_OCR_EVIDENCE_091_REPORT.md` dosyalarında sürücü harfi veya kullanıcı adı yok).
- **Telif koruması:** Tüm alıntılar kısa (`<= 180` karakter) akademik kanıt parçalarıyla sınırlandı.
- **OCR arşivi:** Salt okunur kullanıldı (**0** yazma / silme / yeniden adlandırma).
- **Kanonik JSON dosyaları & sertifikalı etiket:** 7 kanonik JSON dosyasının SHA-256 özetleri ve `v1.0.0-data-certified` (`26757bbe3caf11bd5774400e226c9e9852c3a6ce`) değiştirilmedi.
- **M3 / GRAPH-001F:** M3 canlı entegrasyon **`NO-GO`**, GRAPH-001F karantinası değiştirilmedi.
