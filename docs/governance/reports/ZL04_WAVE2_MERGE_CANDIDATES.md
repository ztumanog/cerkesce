# ZL-04 Wave 2 — Merge Adayı Kanıt Tablosu (Gishev Batch 2-3 çiftleri)

**Tarih:** 2026-12-11
**Kapsam:** Gishev taramasından gelen 28 kavram çifti (Batch 2: 14, Batch 3: 14)
**Yöntem:** TR etiket yakınlığı + lexeme sayısı + ortak kök kanıtı + satır satır semantik inceleme
**Artefakt:** `_inceleme/zl04_wave2_merge_aday_tablo.json`

---

## Sonuç: 28 çiftten yalnız 6'sı Paket A

Gishev'in lehçe-eşdeğerliği gözeten bakışı, kavram düzeyinde birleştirmeye doğrudan taşınmıyor — çiftlerin yarısından çoğu **meşru semantik ayrım**.

## ✅ Paket A — güçlü merge (6)

| Çift | Etiketler | Kanıt |
|---|---|---|
| `SINGLE/BACHELOR` | 'bekar' / 'bekâr' | **aynı etiket** (yalnız diyakritik) |
| `ACHIEVEMENT/SUCCESS` | 'başarı, kazanım' / 'başarı' | aynı; ACHIEVEMENT 0-lexeme → SUCCESS'e |
| `MONKEY/APE` | 'maymun' / 'maymun' | APE 0-lexeme hayalet → MONKEY'e |
| `POSTPOSITION/PURPOSE` | 'İçin"' / 'için, amacıyla' | POSTPOSITION 0-lexeme + **bozuk etiket** (tırnak kalıntısı) → PURPOSE |
| `CONTENT/CONTENTMENT` | 'memnuniyet' / 'hoşnut' | yakın; ortak kök R-AREZY_2 |
| `FRIEND/COMPANION` | 'arkadaş' / 'yoldaş' | yakın; ortak kök R-GU; 13+11 lexeme |

## ⚠️ Paket B — yakın ama karışık (8, ayrı değerlendirme)

| Çift | Tereddüt |
|---|---|
| `SUFFICIENT/ENOUGH` | sıfat ('yeterli') vs fiil ('yetmek') — çatı farkı |
| `EXCESS/EXCESSIVE` | fiil ('aşırıya kaçmak') vs sıfat ('aşırı') |
| `COLUMN/POST_SUPPORT` | yakın ama kanıt kökü R-SHE2 şüpheli (aşırı-birleşmiş kök) |
| `THUS/SO` | bağlaç yakınlığı; kanıt kökü R-A tek harf — zayıf |
| `WHOLE_SOUND/HEALTHY` | 'sağlam' vs 'sağlıklı' — ayrı kulvarlar savunulabilir |
| `ABUNDANCE/RICH` | ad ('bolluk') vs sıfat ('zengin') |
| `SOWING/PLANT` | ad ('ekim') vs fiil ('dikmek') |
| `TEAR_APART/SHRED` | 'yırtmak' vs 'didiklemek' — şiddet derecesi farkı |

## ⛔ RED — birleştirme önerilmez (14, meşru ayrım)

- **`MOO/HOWL`** — böğürmek ≠ ulumak (hayvan sesi ayrımı)
- **`BARN/SHED`** — ahır/ambar ≠ sundurma (yapı tipi ayrımı)
- **`HIDE/HIDE_SELF`** — saklamak ≠ saklanmak (**çağrışım/çatı ayrımı — bilinçli tasarım olmalı**)
- **`SPEECH/INTERLOCUTOR`** — konuşma ≠ muhatap (olgu ≠ kişi)
- **`FIGHTER/SOLDIER`** — dövüşçü ≠ asker
- **`HERE_IS/THERE`**, **`IMMEDIATELY/NOW`** — farklı zamir/zarf
- **`ORDINARY/SIMPLE`**, **`SULLEN/GLOOMY`**, **`AGITATE/FUSS`**, **`FULFILL/MAKE`** — ayrı anlamlar
- **`SCATTER/PLANT`**, **`SPLIT/BREAK`** — dev fiil aileleri; kök paylaşımı polisemi (R-GU/R-LHE dev fiil kökleri)
- **`PLAY/ENTERTAIN`** — PLAY'in kendisi grab-bag ('oynamak, **çalmak**' — enstrüman!) → ayrı inceleme önerisi

## Yan Bulgu: PLAY kavramı

`PLAY` ('oynamak, çalmak') 22 lexeme ile iki farklı anlamı (game vs instrument) tek kavramda taşıyor — bölünme adayı (ayrı raporlanmalı).

## Öneri

1. **Paket A (6)** uygulanabilir — ACHIEVEMENT, APE, POSTPOSITION tarafı 0-lexeme olduğundan relink/buda deseni; SINGLE/BACHELOR, CONTENT/CONTENTMENT, FRIEND/COMPANION gerçek merge (concept-tr + mapping izi + varsa lexeme taşıması)
2. **Paket B (8)** mimar tek tek karar verir (çatı/sıfat-fiil ayrımının kabul edilebilirliğine göre)
3. **RED (14)** kapatılır — Gishev hattında AYRI olarak işaretlenir

---
*Not: Bu tablo mimarın P2 A/B paket ayrımına uygun biçimde üretilmiştir (A: kanıt tam, B: şüphe, RED: ret).*
