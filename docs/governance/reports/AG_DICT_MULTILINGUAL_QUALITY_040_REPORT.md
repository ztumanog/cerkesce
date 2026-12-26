# AG-DICT-MULTILINGUAL-QUALITY-040 — Çok Dilli Çeviri Tamamlama ve Hijyen Raporu

**Tarih:** 2026-12-26
**Görev:** `AG-DICT-MULTILINGUAL-QUALITY-040` (`AG-DICT-SEQUENTIAL-037-041` kapsamında 4. görev)
**Durum:** **CLOSED**
**Kanonik Değişiklik:** `public/data/linguistic/lexemes.json` (`2.294` doğrulanmış çok dilli güncelleme; `morphemes.json` V1 ve `morphemes_v2.json` V2 değiştirilmedi)
**M3 Canlı Entegrasyonu:** **NO-GO** (değiştirilmedi)

---

## 1. Önce → Sonra Metrikleri (`data-health.json` / `translations-audit.json`)

| Dil / Alan | Önce (Pre-040) | Sonra (Post-040) | Delta | Doluluk % (Önce → Sonra) |
|---|---:|---:|---:|---:|
| `translations.en` dolu (**ALL**) | 48.058 | **48.627** | +569 | %98,62 → **%99,79** |
| `translations.en` eksik (**ALL**) | 671 | **102** | −569 | — |
| `translations.en` dolu (**ADY**) | 8.621 | **9.190** | +569 | %92,78 → **%98,90** |
| `translations.ru` dolu (**ALL**) | 48.087 | **48.099** | +12 | %98,68 → **%98,71** |
| `translations.ru` eksik (**ALL**) | 642 | **630** | −12 | — |
| `translations.ru` dolu (**ADY**) | 8.764 | **8.776** | +12 | %94,32 → **%94,45** |
| `translations.ru` soft-hyphen/HTML hijyeni | 12 | **0** | −12 temizlik | — |
| `translations.ar` dolu (**ALL**) | 45.148 | **46.849** | +1.701 | %92,65 → **%96,14** |
| `translations.ar` eksik (**ALL**) | 3.581 | **1.880** | −1.701 | — |
| `translations.ar` dolu (**ADY**) | 5.717 | **7.415** | +1.698 | %61,53 → **%79,80** |
| `translations.ar` eksik (**KBD / COMMON**) | 4 / 2 | **1 / 2** | −3 | — |

---

## 2. Güvenlik ve Doğrulama Kuralları

- **Task 036'nın `193` Arapça kaydı** yeniden işlenmedi (hariç tutuldu).
- **Kör üst-düzey kopyalama yapılmadı:** Eski üst-düzey `ru` (`406`) ve `ar` (`1.691`) alanlarında kirli/eşsesli kayıtlar bulunduğundan:
  - **RU:** Yalnızca lehçe-uyumlu yerel sözlükte (`7.Ady-Rus_Tharkaho`, `30.Ady-Rus_ThreeVolumes`, `33.Ady-Rus-1960` / KBD sözlükleri) tam madde başı eşleşen ve `conceptId` RU anlamıyla doğrulanan temiz Kiril karşılıklar eklendi (**12**). Üst-düzey kirli `ru` alanları taşınmadı.
  - **EN:** Üst-düzey `en` veya `3.Ady-En`/`4.Ady-En_Adam` kaydı yalnızca saf Latin İngilizce (`TR != EN`) **ve** aynı `conceptId` EN belirteç örtüşmesi varsa kabul edildi (**568** üst-düzey doğrulamalı + **1** sözlük doğrulamalı = **569**).
  - **AR:** Üst-düzey `ar` yalnızca saf Arapça, aynı `conceptId` AR belirteç örtüşmeli **ve** `2.Ady-Ara.json` / `13.Kbd-Ar-Jonty.json` ile **çelişmeyen** kayıtlarda terfi ettirildi (**1.521**). Çelişen kayıtlarda (ör. `L-ADY-COV-144 шъуашӀэ` *SADDLER*: kirli üst-düzey `'ضريبة، أتاوة'` reddedildi, `2.Ady-Ara.json` `'صانع الجلود، الجلاّد'` alındı) doğrudan sözlükten doğrulanan karşılık eklendi (**180**).
- Otomatik makine çevirisi kullanılmadı.

---

## 3. Sızıntı Denetimi (`translations-audit.json` — Tümü `0`)

| Denetim | Sonuç |
|---|---:|
| `trCyrillic` / `trArabic` | **0** / **0** |
| `trEnglishFull` / `trEnglishMixed` / `trEqualsEn` | **0** / **0** / **0** |
| `enCyrillic` / `enArabic` | **0** / **0** |
| `ruLatinWords` | **0** |
| Uygulanan CSV'de EN/AR/RU script sızıntısı | **0** / **0** / **0** |

---

## 4. REVIEW / HOLD Kuyruğu ve Doğrulama

- Uygulanan: `storage/ag_dict_multilingual_040/multilingual_040_applied.csv` (**2.294** satır)
- REVIEW/HOLD: `storage/ag_dict_multilingual_040/multilingual_040_review_hold.csv` (**2.612** satır: `102 EN`, `630 RU`, `1.880 AR`)
- Yedek: `storage/backups/ag_dict_seq_037_041/pre_040/lexemes.json.gz`
- **Doğrulama kapıları:**
  - `npm run report:governance`: **PASS**
  - `npm run validate:data`: **57/57 PASS**
  - `npx tsc --noEmit`: **0 hata**
  - `npm run test:cert`: **23/23 dosya, 103/103 PASS**
  - Hedefli Vitest (`DataHealth032`, `GovernanceIntegrity017`): **2/2 dosya, 26/26 PASS**
