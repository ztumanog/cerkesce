# TASK-ZL-04 Wave 2 — Global Label Integrity Audit: Duplicate Labels

**Tarih:** 2026-12-11
**Kapsam:** `concept-tr.json` içinde aynı etiketi taşıyan farklı kavramlar ("same label, different concept")
**Doğrulama kaynakları:** Gishev lehçe-karşılaştırma analizi (storage/gishev_analysis.json, 2.093 çift) → lexeme leksik örtüşme → Amaltus (belirli vakalar)
**Artefaktlar:** `_inceleme/zl04_wave2_duplicate_labels.json` · `_inceleme/zl04_wave2_birlesme_adaylari.json` · `_inceleme/zl04_wave2_cift_dogrulama.json` · `_inceleme/zl04_lexeme_concept_celiski.json` · `_inceleme/zl04_wave2_final.json`

---

## 1. Duplicate Label Group Taraması

**927 grup · 2.066 kavram** aynı etiketi paylaşıyor (grupların 877'sinde en az bir aktif kavram var):

| Grup tipi | Adet | Açıklama |
|---|---:|---|
| **POLYSEMY_OR_CONFLICT** | 784 | ≥2 gerçek (mekanik olmayan) kavram aynı etikette |
| **ECHO_OR_MECHANICAL_DUP** | 126 | 1 gerçek kavram + Türkçe-echo (AYAK) veya mekanik önek üyeleri |
| **MECHANICAL_ONLY** | 17 | Yalnızca mekanik önekli üyeler |

Örnekler: 'ışıldamak' → 6 kavram (GLIMMER, GLOW_THROUGH, LIGHT_UP, SHINE_FORWARD...) · 'danışman' → 5 (ADVISER, ADVISOR, CONSULTANT, MENTOR, OBS_PREACHER) · 'satır' → 6 (CLEAVER, ROW, SATIR, SIRA, TURN...)

## 2. Birleşme Adayı Çiftler (130) — Leksik Doğrulama

Yazım-varyantı (ADVISER/ADVISOR) ve echo (AYAK/FOOT) desenlerinden 130 çift çıktı; **kök/form örtüşmesiyle doğrulandı**:

| Doğrulama | Adet | Örnek |
|---|---:|---|
| **Leksik örtüşme (gerçek yinelenme)** | 15 | EGG~YUMURTA (R-DZHED), BAKLA~BEAN (R-DJADU), ADZE~KESER (R-FAN), BURGER~HAMBURGER (R-LOAN-ENG) |
| Leksik ayrık (etiket tesadüfü) | 57 | AKTRIS~BOLUM (aktris etiketi bozuk), BUTTERMILK~SOY ('soy' etiketi bozuk) |
| Tek tarafı 0-lexeme | 58 | relink kapsamıyla çakışır — ZL-03'te zaten işlendi |

## 3. Global Lexeme↔Kavram Etiketi Çelişki Taraması (Yeni Sinyal)

Yöntem: lexeme `tr` gloss'u ile kavramın registry etiketi arasında kelime/kök örtüşmesi yoksa bayrakla. **9.106 kayıt / 3.919 kavram** bayraklandı — fakat üç kata ayrışıyor:

### Kategori A — Türkçe diyakritik tutarsızlığı (sistematik, düzeltilebilir)
`джатэ 'kilic' ↔ 'kılıç'` · `иджы 'simdi' ↔ 'şimdi'` · `уэсэпс 'cig, kiragi' ↔ 'çiy, şebnem'` — aynı anlam, yazım farkı. **Ayrı bir normalizasyon işi** (etiket değil yazım sorunu).

### Kategori B — Parafraz/eşanlamlılık (sorun değil)
`лэжьыгъэ 'iş, emek, eser' ↔ 'iş, çalışma'` · `арэзы 'hoşnut' ↔ 'memnuniyet'` — meşru gloss çeşitliliği.

### Kategori C — Gerçek yanlış atama (eyleme dönüştürülebilir)
| Lexeme | Kavram | Kanıt |
|---|---|---|
| ащ (L-ASHCH-2) | FLOUR | tr='O/Ona/Onun (Ergatif)'; Gishev: ащ↔абы 'тот, того' → **HIM olmalı** |
| мафӀэгу | TRAIN | tr='tren, demiryolu treni'; kavram='eğitmek' → TRAIN_RAIL olmalı |
| псэгъащтэ | THAT | tr='umacı, öcü, canavar' → BOOGEYMAN ailesi |
| фэ | YOU | tr='deri' → SKIN olmalı |
| пэкъурш | HAWK | Amaltus: горбоносый → HAWK_NOSED (ZL-03'ten biliniyor) |

**Gishev kesişimi:** 143 diff_concepts listesinin **86'sı** bu taramanın bayraklı kümesinde — iki bağımsız yöntem aynı şüphelere işaret ediyor (paralel oturumun `curation/gishev_diff_concepts.csv` kürasyonuyla birleşir).

## 4. Bulguların Sentezi

1. **En büyük risk etiket-kirliliği değil, yanlış atama sınıfı**: ащ/FLOOR tipi hatalar kavram sayfalarını sessizce yanlış içerikle dolduruyor (ör. /kavram/FLOUR sayfasında 'o/ona' zamiri görünecek).
2. **Echo/yazım-varyantı yinelenmeleri** (15 leksik-doğrulanmış çift) düşük riskli birleşme fırsatı — ama relink dondurulmuş durumda, mimar sırası beklenir.
3. **Türkçe diyakritik tutarsızlığı** ayrı bir normalizasyon paketi (Kategori A) — arama kalitesini de etkiler (Latin arama 'kılıç' sorgusu 'kilic' yazan kaydı bulamayabilir... aslında normalizasyon katmanı var, doğrulanmalı).
4. POLYSEMY_OR_CONFLICT 784 grubunun çoğu **granülarite farkı** (Türkçe gloss İngilizce ince kavramlardan daha kaba) — P3 çok dilli kalite denetiminin konusu, acil değil.

## 5. Önerilen Sıra (mimar onayına sunulur)

1. **Kategori C listesi** (gerçek yanlış atamalar) → Gishev + Amaltus kanıtıyla küçük, yüksek değerli düzeltme paketi (KARAR-16 deseni)
2. **Kategori A** (diyakritik normalizasyonu) → ayrı betik, düşük risk
3. **15 leksik-doğrulanmış birleşme çifti** → relink yeniden açıldığında ilk dalga
4. POLYSEMY granülarite etiket zenginleştirmesi → P3

---
*Not: Bu rapor Wave 2 kapsamındadır (duplicate label analizi). Wave 1 (10 bilinen bozuk) paralel oturumda işleniyor. Relink/merge uygulaması mimar onayı dondurmuş durumda.*
