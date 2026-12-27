# AG-DICT-TRANSLATION-CONTRACT-108-IMPLEMENTATION — Faz A–C Uygulama Raporu

**Tarih:** 2026-12-27
**Başlangıç HEAD:** `1bd3f17b72dbc68938280f159de6469b0dafbf57` (`108` denetimi `a4bc63d1` + `108A` başlangıç `1bd3f17b`)
**Mod:** Kod, test ve rapor uygulaması — **`0` kanonik veri değişikliği**, **`0` alan silme**, **`0` toplu senkronizasyon**
**M3 Canlı Entegrasyon:** **`NO-GO`** (korundu)
**Sertifikalı Etiket:** `v1.0.0-data-certified` → `26757bbe3caf11bd5774400e226c9e9852c3a6ce` (korundu)

---

## 1. Teslim Edilen Belgeler ve Kanıtlar

| Dosya | İçerik |
|---|---|
| [`AG_DICT_TRANSLATION_108_CONSUMER_MATRIX.csv`](AG_DICT_TRANSLATION_108_CONSUMER_MATRIX.csv) | `9` satır, `6` sütun — Faz A/B/C kapsamındaki tüm değiştirilen kod noktaları |
| [`AG_DICT_TRANSLATION_108_SEARCH_DIFF.csv`](AG_DICT_TRANSLATION_108_SEARCH_DIFF.csv) | `22` satır, `11` sütun — önce (birleşik eski indeks) vs sonra (kanonik + tek-anlam kopya kalkanı) arama farkı |
| [`AG_DICT_TRANSLATION_108_IMPLEMENTATION_REPORT.md`](AG_DICT_TRANSLATION_108_IMPLEMENTATION_REPORT.md) | Bu kapanış raporu |
| [`src/tests/search/TranslationContract108Impl.test.ts`](../../../src/tests/search/TranslationContract108Impl.test.ts) | `12/12 PASS` — istenen tüm 12 regresyon senaryosu |
| [`src/tests/governance/TranslationContract108.test.ts`](../../../src/tests/governance/TranslationContract108.test.ts) | Test #6 karakterizasyondan kanonik öncelik doğrulamasına çevrildi (`7/7 PASS`) |

---

## 2. Faz A–C Uygulama Özeti

### 2.1 Faz A — Ortak Kanonik Çözümleyici (`translationFieldResolver.ts` + `@/types/dictionary`)
- [`src/types/dictionary.ts`](../../../src/types/dictionary.ts): `ResolveCanonicalTranslationOptions` eklendi (`TranslationLangCode` ve `TranslationFieldCarrier` korundu).
- [`src/lib/search/translationFieldResolver.ts`](../../../src/lib/search/translationFieldResolver.ts):
  - **`resolveCanonicalTranslation(record, lang, options?)`:**
    1. `translations` geçerli nesneyse dolu `translations[lang]` **her zaman kazanır**.
    2. `lang === 'tr'` (zorunlu dil) için boşsa `record.tr` → `record.meaning` yedeği kullanılır.
    3. `en / ru / ar` için varsayılan `allowLegacyFallback: false` — `594` `LEGACY_ONLY_TRANS_EMPTY` kaydının (`L-ZEKHUM.ru` vb.) aramaya otomatik girmesini engeller.
    4. `translations` eksik/bozuksa (`null`, `undefined`, dizgi, sayı, dizi) güvenli fallback uygulanır, çökmez.
  - **`isStaleSingleSenseLegacyClone(lex, sense, lang, senseCount)`:** Yalnızca `senseCount === 1` olup `sense.translations[lang]` boşken, tek anlamda üst düzey eski `lex[lang]` değerinin birebir kopyalandığı (`1.742` kayıt) kirlilikleri bastırır; çok anlamlı `senses[]` kayıtlarına (`L-K1UE-IMP` vb.) **dokunmaz**.
  - **`senses[]` ayrımı:** `s.tr`, `s.en`, `s.ru` sözleşmesi korunur; `s.ar` için `s.translations?.ar ?? s.ar` önceliği uygulanır.

### 2.2 Faz B — Altı Eski-Öncelikli Tüketicinin Düzeltilmesi

| # | Dosya | Değişiklik |
|---:|---|---|
| 1 | [`src/lib/search/aramaViewModel.ts`](../../../src/lib/search/aramaViewModel.ts) | `resolveCanonicalTranslation(raw, 'tr'\|'en'\|'ru')` önceliği (minimal legacy DTO'lar için uyumluluk korundu) |
| 2 | [`src/components/dictionary/DialectConverter.tsx`](../../../src/components/dictionary/DialectConverter.tsx) | `meaningTr: resolveCanonicalTranslation(first, 'tr') \|\| first.meaningTr \|\| undefined` |
| 3 | [`app/admin/curation/single/ImportExport.tsx`](../../../app/admin/curation/single/ImportExport.tsx) | `item.translations?.tr ?? item.tr` |
| 4 | [`app/api/sozluk/family/[id]/route.ts`](../../../app/api/sozluk/family/%5Bid%5D/route.ts) | `meaning` ve `familyMeta.glossTr` alanlarında `translations.tr` önceliği |
| 5 | [`app/sozluk/family/page.tsx`](../../../app/sozluk/family/page.tsx) | `glossTr` ve üye `tr` alanlarında `translations.tr` önceliği |
| 6 | [`src/components/dictionary/SozlukEkrani.tsx`](../../../src/components/dictionary/SozlukEkrani.tsx) | `tr/en/ru/ar` adayları `resolveCanonicalTranslation` ile `anlamlar` ve `verifiedTr` içine alınır |

### 2.3 Faz C — Çok Dilli Arama Motorunun Temizlenmesi
- [`src/lib/search/multilingualSearchEngine.ts`](../../../src/lib/search/multilingualSearchEngine.ts):
  - `ensureSearchIndex` içinde üst düzey indeksleme `resolveCanonicalTranslation(lex, lang)` (varsayılan `allowLegacyFallback: false`) ile yapılıyor; `senses[]` içinde `isStaleSingleSenseLegacyClone` kalkanı aktif.
  - `extractStructuredSenses` ve `toMemberDTO` aynı kanonik sözleşmeyi kullanır.
  - `ADY/KBD/COMMON` lehçe ayrımı, `Concept` tekilliği, `POS` gruplaması ve `exact_form` sıralaması değişmeden korundu.

---

## 3. Önce / Sonra Arama Farkı Özeti (`22` Sorgu)

| Sorgu | Dil | Kategori | Önce | Sonra | Fark | Prob ID (`Önce → Sonra`) |
|---|---|---|---:|---:|---|---|
| `охранять` | `ru` | `polluted_legacy_only` | `15` | `10` | `-5 / +0` | `L-ZEKHUM`: **`YES → NO`** |
| `сохранить` | `ru` | `polluted_legacy_only` | `7` | `2` | `-5 / +0` | `L-ZEKHUM`: **`YES → NO`** |
| `сберечь` | `ru` | `polluted_legacy_only` | `7` | `2` | `-5 / +0` | `L-ZEKHUM`: **`YES → NO`** |
| `клейстер` | `ru` | `polluted_conflict` | `2` | `1` | `-1 / +0` | `L-ASHCH-2`: **`YES → NO`** |
| `wheatpaste` | `en` | `polluted_conflict` | `1` | `0` | `-1 / +0` | `L-ASHCH-2`: **`YES → NO`** |
| `того` | `ru` | `canonical_preserved` | `1` | `1` | `0` | `L-ASHCH-2`: **`YES → YES`** |
| `when` | `en` | `canonical_preserved` | `5` | `5` | `0` | `L-ZEKHUM`: **`YES → YES`** |
| `go!` / `иди!` / `gelmek` | `en/ru/tr` | `multisense_preserved` | `2 / 2 / 9` | `2 / 2 / 9` | `0` | `L-K1UE-IMP`: **`YES → YES`** |
| `su` / `water` / `вода` | `tr/en/ru` | `core_canonical` | `8 / 2 / 11` | `8 / 2 / 11` | `0` | `L-PSY`: **`YES → YES`** |
| `toprak` / `pınar` | `tr` | `core_canonical` | `11 / 4` | `11 / 4` | `0` | Kayıp `0` |
| `el` | `tr` | `core_canonical` | `11` | `9` | `-2 / +0` | 2 eski üst düzey kirlilik temizlendi |
| `срочно` / `мятый` | `ru` | `harvest_105` | `5 / 1` | `5 / 1` | `0` | `ADY-110-0314` / `0080`: **`YES → YES`** |

- **Sonuç:** Yanlış eski/çelişkili eşleşmeler temizlendi (`-5` ×3 `L-ZEKHUM`, `-1` ×2 `L-ASHCH-2`, `-2` `el`), **tek bir gerçek kanonik anlam kaybı yaşanmadı (`+0` bozulma)**.
- **Harvest `105` uyumluluğu:** **`79/79` AR + `6/6` RU (`85/85`)** birebir doğrulandı.

---

## 4. Doğrulama Kapıları (`9/9 PASS`)

| Kapı | Sonuç |
|---|---|
| Hedefli regresyon testleri (`6` dosya) | **`43/43 PASS`** |
| `npx tsc --noEmit` | **`0` hata** |
| `npm run validate:data` | **`57/57 PASS`** |
| `npm run test:cert -- --maxWorkers=2` | **`23/23` dosya · `103/103 PASS`** (`14,84 sn`) |
| `npx vitest run --maxWorkers=2` (tek temiz koşu) | **`305/305` dosya · `1.742/1.742 PASS`** (`223,07 sn`) |
| `npm run build` | **`65/65` sayfa PASS** (Next.js 16.4.6 Turbopack) |
| `git diff --check` | **`0` hata** |
| Kanonik SHA-256 (`10/10`) | **`10/10 UNCHANGED`** |
| Hijyen (`CSV bad=0`, gizlilik, boşluk) | `REAL_PRIVACY_LEAKS=0`, `TRAILING_WS=0` |

---

## 5. Kanonik SHA-256 Değişmezlik Tablosu (`10/10 UNCHANGED`)

| Dosya | SHA-256 | Durum |
|---|---|---|
| `public/data/linguistic/lexemes.json` | `12C7867518FB83A30260D16A93B8AFB859C9E5F41F386C49DF9C5B1DC5087D6A` | `UNCHANGED` |
| `public/data/linguistic/roots.json` | `4A19F755A617994B7AC7F6260C5F7A60AD93F2795B8E3329FF3474ECD1B41023` | `UNCHANGED` |
| `public/data/linguistic/word_families.json` | `E168D057547B88F7895908C150A0ED811585C96691BB805622318E5E8622ABFC` | `UNCHANGED` |
| `public/data/linguistic/families.json` | `F050922AB1FBFBFA819193B950E370D37C6456CCD3CEB81A7B476A609B8DBC90` | `UNCHANGED` |
| `public/data/linguistic/concepts.json` | `F70E08BAD7E69E43EF1B26E79016E8FDECDE61DA1E65E15F4B3A667679ADB03C` | `UNCHANGED` |
| `public/data/linguistic/morphemes.json` | `A5F976FDAD550AAC1B31102B2582451C554CEC08FA36696A344F7A094BEB9B3C` | `UNCHANGED` |
| `public/data/linguistic/morphemes_v2.json` | `84D0779D82013287B5E6806CF44D730910388185B2D08340027BCC5F33BEF3DE` | `UNCHANGED` |
| `public/data/linguistic/morpheme_sources.json` | `D849D7BCF568881ADB1A36CA7893FE1AE8CCAD3F572270D1680B9DB2C38D9239` | `UNCHANGED` |
| `public/data/dictionaries.json` | `02BFE9691896B1E80FE6E0AAD8C6A50684D92078938F18287D6B256DC853C8AC` | `UNCHANGED` |
| `src/data/dictionaries.json` | `D0DBA40FA9A057C25DDE640AA1E52615C7AFACD1F32B826B69FD0C06F638B8A6` | `UNCHANGED` |

---

## 6. Git Teslimatı (İki Temiz Commit)

1. **Kod ve testler:** `feat(search): enforce canonical translations.* priority across engine and 6 consumers (108-IMPL)`
2. **Rapor ve kanıt CSV'leri:** `docs(governance): add AG-DICT-TRANSLATION-108 implementation report, search diff, and consumer matrix`
- Normal fast-forward push → `origin/main` (`force push`, `rebase` ve etiket değişikliği yok; paralel oturum dosyalarına dokunulmadı).
