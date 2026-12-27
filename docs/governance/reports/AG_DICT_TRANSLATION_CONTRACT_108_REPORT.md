# AG-DICT-TRANSLATION-CONTRACT-108 — Çeviri Veri Sözleşmesi Denetimi, Okuma Sırası ve Güvenli Düzeltme Planı

**Tarih:** 2026-12-27
**Başlangıç HEAD:** `ebd96099567a10b8d5982f108c829248419ef7e0` (`HEAD == origin/main`)
**Mod:** **STRICT READ-ONLY (kanonik veri açısından)** — `0` veri silme, `0` toplu senkronizasyon, `0` kanonik JSON değişikliği
**M3 Canlı Entegrasyon:** **`NO-GO`** (korundu)
**Sertifikalı Etiket:** `v1.0.0-data-certified` → `26757bbe3caf11bd5774400e226c9e9852c3a6ce` (korundu)

---

## 1. Teslimat Dosyaları

| Dosya | Açıklama |
|---|---|
| [`AG_DICT_TRANSLATION_CONTRACT_108_DIFF_SUMMARY.csv`](AG_DICT_TRANSLATION_CONTRACT_108_DIFF_SUMMARY.csv) | `24` satır, `12` sütun — `5` üst düzey çift (`ALL`/`ADY`/`KBD`/`COMMON`) + `4` `senses[]` çifti |
| [`AG_DICT_TRANSLATION_CONTRACT_108_LEGACY_ONLY_SAMPLES.csv`](AG_DICT_TRANSLATION_CONTRACT_108_LEGACY_ONLY_SAMPLES.csv) | `594` satır, `8` sütun — tüm `LEGACY_ONLY_TRANS_EMPTY` kayıtları (`69` EN + `396` RU + `129` AR) |
| [`AG_DICT_TRANSLATION_CONTRACT_108_REPORT.md`](AG_DICT_TRANSLATION_CONTRACT_108_REPORT.md) | Bu denetim raporu ve aşamalı güvenli düzeltme planı |
| [`src/tests/governance/TranslationContract108.test.ts`](../../../src/tests/governance/TranslationContract108.test.ts) | `7` test — veri silmeyen, toplu senkronizasyon yapmayan regresyon ve karakterizasyon testleri |

---

## 2. `useDictionary.ts` Durumu

- **`useDictionary.ts` aktif kodda yoktur.** `09ce9e9d` / `d98c6984` (2026-10-12) ile `src/hooks/useDictionary.ts` arşivlenmiş ve [`.archive/faz-1/useDictionary.ts`](../../../.archive/faz-1/useDictionary.ts) altına taşınmıştır.
- `src/` ve `app/` içinde **`0` aktif import** vardır.
- Arşivlenen tarihsel kod `lexemes.json` değil, ham sözlük dökümlerini okuyordu:
  `definitions[0].meaning || definitions[0].tanim || item.anlam || item.translation || item.definition || item.meaning || item.tanim || full_definition_in_html`.

---

## 3. Gerçek Aktif Okuma Sırası Matrisi

### 3.1 Kanonik `translations.*` Öncelikli / Uyumlu Bileşenler

| Bileşen | Okuma / Yazma Sırası | Not |
|---|---|---|
| [`src/domain/linguistic/Lexeme.ts`](../../../src/domain/linguistic/Lexeme.ts) | `translations.tr` → `literalMeaning` | Kanonik yardımcı `resolveLexemeTurkishMeaning` |
| [`src/lib/dictionary/displayIntegrity.ts`](../../../src/lib/dictionary/displayIntegrity.ts) (L155–163) | `translations.<lang>` → (açık `""` ise `en/ru/ar` için durur) → üst düzey `<lang>` → `senses[]` → `literalMeaning` (sadece TR) → doğrulanmış kaynak | En güvenli okuma katmanı (`buildVerifiedTranslationCards`) |
| [`src/lib/curation/lexemePatch.ts`](../../../src/lib/curation/lexemePatch.ts) (L177–182, L273–281) | Yalnızca `updated.translations[lang]` yazar | Eski üst düzey alanları toplu ezmez/silmez |
| [`src/lib/curation/buildLexemeEditInitial.ts`](../../../src/lib/curation/buildLexemeEditInitial.ts) (L30–35) | `tr/en`: `translations.* ?? raw.*`; `ru/ar`: yalnızca `translations.*` | Kürasyon düzenleyici başlangıç durumu |
| [`app/api/search/route.ts`](../../../app/api/search/route.ts) (L181–186, L238–240, L287–291) | `suggest=1`: `translations.<lang> ?? lex.<lang>` (`tr`: `+ lex.meaning`); tam mod: `tr` `translations.tr ?? lex.tr ?? lex.meaning`, `en/ru/ar` `pickOptionalGloss` (açık `""` korunur) | Çıktı DTO'da kanonik öncelikli |
| [`app/lexeme/[id]/page.tsx`](../../../app/lexeme/%5Bid%5D/page.tsx) (L61–66) | `translations.{tr,en,ru,ar}` | İlişkili kartlarda `rel.translations?.tr \|\| rel.meaning` (L41) |
| [`app/api/translation/route.ts`](../../../app/api/translation/route.ts) (L31–34) | `translations.<lang> ?? lex.<lang>` (`tr`: `+ lex.meaning`) | Kanonik öncelikli |
| [`src/lib/homepage/homepageData.ts`](../../../src/lib/homepage/homepageData.ts) (L81–84, L116, L125–127) | `translations.<lang> ?? lex.<lang>` (`tr`: `+ lex.meaning`) | Kanonik öncelikli |
| [`scripts/report-governance.mjs`](../../../scripts/report-governance.mjs) (L356–360, L592–601) | **`%100` `x.translations.{tr,en,ru,ar}`** | Tüm yönetişim metriklerinin tek kaynağı |

### 3.2 Arama İndeksi ve Eski Alan Öncelikli (Riskli) Tüketiciler

| # | Dosya ve Satır | Gerçek Davranış | Risk |
|---:|---|---|---|
| 1 | [`src/lib/search/multilingualSearchEngine.ts`](../../../src/lib/search/multilingualSearchEngine.ts) (L505–532) | **BİRLEŞİM (UNION)** indeksleme: `translations.{tr,en,ru,ar}` **+** farklı olan üst düzey `lex.{tr,meaning,en,ru,ar}` **+** `literalMeaning` **+** `senses[]` | Hatalı/eski üst düzey anlamlar (`L-ASHCH-2` *клейстер*, `L-ZEKHUM` *охранять*) arama tokenı olarak indekslenir |
| 2 | [`src/lib/search/multilingualSearchEngine.ts`](../../../src/lib/search/multilingualSearchEngine.ts) (L343, L529) | `s.ar ?? s.translations?.ar` | `senses[]` içinde eski alan öncelikli (`ar` için `s.translations.ar` çok yoğun!) |
| 3 | [`src/lib/search/aramaViewModel.ts`](../../../src/lib/search/aramaViewModel.ts) (L99–101) | `raw.tr ?? raw.turkish ?? raw.meaning_tr ?? raw.meaning ?? trObj.tr`; `raw.en ?? trObj.en`; `raw.ru ?? trObj.ru` | **Doğrudan eski alan öncelikli** (ham lexeme verilirse `translations.*` ezilir) |
| 4 | [`src/components/dictionary/DialectConverter.tsx`](../../../src/components/dictionary/DialectConverter.tsx) (L164) | `first.meaningTr \|\| first.meaning \|\| first.translations?.tr?.[0]` | Eski `meaning` öncelikli |
| 5 | [`app/admin/curation/single/ImportExport.tsx`](../../../app/admin/curation/single/ImportExport.tsx) (L68) | `item.tr ?? item.translations?.tr` | İçe aktarmada eski üst düzey `tr` öncelikli |
| 6 | [`app/api/sozluk/family/[id]/route.ts`](../../../app/api/sozluk/family/%5Bid%5D/route.ts) (L108) & [`app/sozluk/family/page.tsx`](../../../app/sozluk/family/page.tsx) (L27) | `found?.meaning \|\| found?.gloss \|\| found?.translations?.tr` | Aile özetlerinde eski `meaning` öncelikli |
| 7 | [`src/components/dictionary/SozlukEkrani.tsx`](../../../src/components/dictionary/SozlukEkrani.tsx) (L172–197) | `entry.{tr,meaning,en,ru,ar}` ve `entry.translations.*` birlikte `anlamlar` kümesine eklenir | `verifiedTr` (L200–208) doğru olsa da `anlamlar` karışık kalır |

### 3.3 Kanonik Alan Doğrulaması ve `x.meaning` Kısıtı

- **Kanonik kaynak alan:** **`translations.{tr,en,ru,ar}`** (`Lexeme.ts`, `lexemePatch.ts`, `displayIntegrity.ts`, `report-governance.mjs` ile doğrulanmış; `48.729/48.729` kayıtta `translations` nesnesi ve dolu `translations.tr` mevcut).
- **Koruma kısıtı:** [`scripts/validate-linguistic.mjs`](../../../scripts/validate-linguistic.mjs) L126 hâlen üst düzey `x.meaning` alanını çekirdek zorunlu alan olarak denetler (`48.729/48.729` dolu). Bu nedenle üst düzey eski alanlar **şimdi silinmez**.

---

## 4. `translations.*` vs Eski Üst Düzey Alan Fark Sınıflandırması (`48.729` Lexeme)

| Çift | `EXACT_MATCH` | `BOTH_EMPTY` | `WHITESPACE_TAB_OR_CASE_DIFF` | `TRANS_ONLY_LEGACY_EMPTY` | `LEGACY_ONLY_TRANS_EMPTY` | `TRANS_SUPERSET` | `LEGACY_SUPERSET` | `SUBSTANTIVE_CONFLICT` |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| `translations.tr` vs `tr` | `46.399` | `0` | `21` | `0` | `0` | `348` | `84` | **`1.877`** |
| `translations.tr` vs `meaning` | `47.364` | `0` | `6` | `0` | `0` | `51` | `55` | **`1.253`** |
| `translations.en` vs `en` | `46.216` | `33` | `11` | `0` | **`69`** | `736` | `116` | **`1.548`** |
| `translations.ru` vs `ru` | `47.010` | `213` | `13` | `685` | **`396`** | `72` | `54` | **`286`** |
| `translations.ar` vs `ar` | `35.987` | `1.634` | `0` | `8.753` | **`129`** | `172` | `52` | **`2.002`** |

> **Senses[] Notu:** `senses[]` içinde `s.{tr,en,ru}` baskın depo biçimidir (`LEGACY_ONLY_TRANS_EMPTY`: `tr` `38.637`, `en` `45.518`, `ru` `45.478`). Buna karşılık `senses.ar` için `s.translations.ar` yoğundur (`31.570` `EXACT_MATCH` + `9.822` `TRANS_ONLY_LEGACY_EMPTY` + `133` `SUBSTANTIVE_CONFLICT`). Bu yüzden `senses[]` düzeyinde yalnızca **`s.ar` için `s.translations?.ar ?? s.ar`** önceliği uygundur; `tr/en/ru` için mevcut `s.<lang>` desteği korunmalıdır.

### Neden Toplu Otomatik Senkronizasyon **YASAK**?

`594` `LEGACY_ONLY_TRANS_EMPTY` kaydının tamamı betik kontrolünden geçse de (`69` `OK_LATIN`, `396` `OK_CYRILLIC`, `129` `OK_ARABIC`), **doğrudan homonim kirliliği** tespit edilmiştir:
- **`L-ZEKHUM`** (`зэхъум`, *"olduğu zaman, -dığında, -iken"*): eski `ru` = `"охранять; сохранить; сберечь"` (*korumak, saklamak* — yanlış homonim fiil!).
- **`L-ASHCH-2`** (`ащ`, *"O / Ona / Onun (Ergatif)"*): eski `en` = `"paste, wheatpaste, flourpaste"`, eski `ru` = `"клейстер"` (*tutkal* — yanlış homonim!).
- **`L-K1UE-IMP`** (`кӀуэ`, *"git!"*): eski `en` = `"more and ...; gradually"` — `translations.en` = `"go!"` doğrudur.
- **`L-ADY-COV-217`** (`куцэ`, *"örgü şişi, şiş"*): eski `ar` = `"صنّارة حياكة، إبرة معقوفة"` — kanıtlı insan incelemesiyle değerlendirilmelidir.

---

## 5. Aşamalı Güvenli Düzeltme Planı (Bu Görevde Uygulanmadı)

| Aşama | Kapsam | Güvenlik Kapısı |
|---|---|---|
| **Faz A** | Saf ortak yardımcı `resolveCanonicalTranslation(lex, lang)` oluştur (`translations.<lang>` öncelikli; `en/ru/ar` için açık `""` eski alana düşüşü engeller; yalnızca `undefined` durumunda kontrollü yedek). | Birim testler + sıfır veri değişikliği |
| **Faz B** | 6 eski-öncelikli tüketiciyi güncelle (`aramaViewModel.ts`, `DialectConverter.tsx`, `ImportExport.tsx`, `family/[id]/route.ts`, `family/page.tsx`, `s.translations?.ar ?? s.ar`). `senses.{tr,en,ru}` desteğini koru. | `npx tsc --noEmit`, tam Vitest, `/api/search` ve `/sozluk` duman testi |
| **Faz C** | [`multilingualSearchEngine.ts`](../../../src/lib/search/multilingualSearchEngine.ts) L511–520 satırlarındaki eski üst düzey token birleşimini (`lex.{tr,meaning,en,ru,ar}`) deterministik önce/sonra arama farkı raporu arkasında kaldır; `SUBSTANTIVE_CONFLICT` (`L-ASHCH-2`, `L-K1UE-IMP`, `L-ZEKHUM`) için yanlış eşleşmelerin kaybolduğunu ve geçerli aramaların korunduğunu doğrula. | Arama regresyon fark raporu + `SearchWarmLatency088` + `MultilingualSearchUi054` |
| **Faz D** | `594` `LEGACY_ONLY_TRANS_EMPTY` kaydını ([`AG_DICT_TRANSLATION_CONTRACT_108_LEGACY_ONLY_SAMPLES.csv`](AG_DICT_TRANSLATION_CONTRACT_108_LEGACY_ONLY_SAMPLES.csv)) yalnızca **sözlük/kaynak kanıtıyla** partili incele; toplu kopyalama yapma. | Kayıt bazlı karar CSV + ayrı commit |
| **Faz E** | Yalnızca Faz A–D tamamlandıktan ve `validate-linguistic.mjs` L126 (`x.meaning` kontrolü → `translations.tr`) güncellendikten sonra üst düzey kopya alanların kullanımdan kaldırılmasını değerlendir. | Ayrı yönetişim onayı |

---

## 6. Regresyon Testleri, Doğrulama ve Değişmezlik

- Yeni test paketi: [`src/tests/governance/TranslationContract108.test.ts`](../../../src/tests/governance/TranslationContract108.test.ts) (`7` test):
  1. `useDictionary.ts` arşiv doğrulaması (`0` aktif import).
  2. Canlı `lexemes.json` (`48.729`) üzerinde `translations` nesnesi, dolu `translations.tr`, `translations-audit.json` ile birebir boş sayılar (`EN: 102`, `RU: 609`, `AR: 1.763`) ve `meaning` koruma kontrolü.
  3. `displayIntegrity.buildVerifiedTranslationCards` çakışan eski alan yerine `translations.*` önceliğini ve açık `""` korumasını doğrular.
  4. `lexemePatch` yalnızca `translations.<lang>` yazar; eski üst düzey alanları silmez/ezmez.
  5. Gerçek çakışma/eski-alan örnekleri (`L-ASHCH-2`, `L-K1UE-IMP`, `L-ADY-COV-217`, `L-ZEKHUM`) veri silinmeden korunur.
  6. `aramaViewModel.normalizeAramaResult` mevcut eski-öncelik karakterizasyon testi (Faz B için açık geçiş kapısı).
  7. `resolveLexemeTurkishMeaning` yalnızca `translations.tr` (+ `literalMeaning`) okur; eski üst düzey alanları görmezden gelir.
- **`10/10` korumalı dosya SHA-256:** `ebd96099` tabanıyla **birebir aynı** (`0` mutasyon).
- **M3 Canlı Entegrasyon:** **`NO-GO`**.
