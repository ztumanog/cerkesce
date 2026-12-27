# AG-DICT-TRANSLATION-CONTRACT-108A — Çok Dilli Arama Motorunda Çeviri Alanı Önceliği Raporu

**Tarih:** 2026-12-27
**Başlangıç HEAD:** `a4bc63d1e8e8bc0326d007b3d1383ec134630370` (görev emrindeki `ebd96099` referansından `1` commit ileride; yalnızca `108` salt-okunur denetim belgeleri ve `TranslationContract108.test.ts` eklendi)
**Mod:** Kontrollü arama kodu ve test güncellemesi — **`0` kanonik veri değişikliği**, **`0` alan silme**, **`0` toplu senkronizasyon**
**M3 Canlı Entegrasyon:** **`NO-GO`** (korundu)
**Sertifikalı Etiket:** `v1.0.0-data-certified` → `26757bbe3caf11bd5774400e226c9e9852c3a6ce` (korundu)

---

## 1. Kapsam ve `useDictionary.ts` Notu

- İnceleme ve değişiklik yalnızca çok dilli arama motoru, ortak çeviri çözümleyicisi, `@/types/dictionary` tip sözleşmesi ve ilgili regresyon testleriyle sınırlandırılmıştır.
- `useDictionary.ts` aktif kod tabanında değildir ([`.archive/faz-1/useDictionary.ts`](../../../.archive/faz-1/useDictionary.ts) altında arşivlidir, `0` aktif import) — yeniden oluşturulmamış veya değiştirilmemiştir.
- `output: 'export'` eklenmemiş, metadata tanımlarına dokunulmamış, `L-AUTO-00516` veya `24` tekrar grubuna müdahale edilmemiştir.
- İçe aktarmalarda yalnızca `@/...`, paylaşılan tiplerde yalnızca `@/types/dictionary` kullanılmıştır.

---

## 2. Değiştirilen Kod Noktaları ve Önce / Sonra Okuma Sırası

Karar tablosu: [`AG_DICT_TRANSLATION_108A_DECISIONS.csv`](AG_DICT_TRANSLATION_108A_DECISIONS.csv) (`11` satır, `8` sütun, `bad=0`).

| Dosya | Nokta | Önce | Sonra |
|---|---|---|---|
| [`src/types/dictionary.ts`](../../../src/types/dictionary.ts) | Son (`+17` satır) | — | `TranslationLangCode`, `TranslationFieldCarrier` eklendi |
| [`src/lib/search/translationFieldResolver.ts`](../../../src/lib/search/translationFieldResolver.ts) | Yeni saf yardımcı | — | `resolveTranslationField`: `translations[lang] → [lang] → (tr için meaning) → ''`; `resolveSenseTranslationField`: `sense.translations[lang] → sense[lang] → (sense.lang === lang ? gloss : '')` |
| [`src/lib/search/multilingualSearchEngine.ts`](../../../src/lib/search/multilingualSearchEngine.ts) | `extractStructuredSenses` (L340–343) | `s.ar ?? s.translations?.ar ?? gloss` (**eski `ar` öncelikli**) | `resolveSenseTranslationField(s, lang)` (`tr/en/ru/ar` tümü **`translations.*` öncelikli**) |
| [`src/lib/search/multilingualSearchEngine.ts`](../../../src/lib/search/multilingualSearchEngine.ts) | `ensureSearchIndex` (L505–532) | Üst düzey `translations.*` + farklı eski `lex.{tr,meaning,en,ru,ar}` **birleşimi** ve `s.ar ?? s.translations?.ar` | `resolveTranslationField(lex, lang)` + `resolveSenseTranslationField(s, lang)` (`literalMeaning` korundu; eski/çelişkili üst düzey alan kirliliği durduruldu) |
| [`src/lib/search/multilingualSearchEngine.ts`](../../../src/lib/search/multilingualSearchEngine.ts) | `isReciprocalOnlyOtherLeak` (L730–731), `rankConceptMemberForConcept` (L740–741), `toMemberDTO` (L765–777), `buildConceptCrossDialectMatch` (L965–972) | Yerel `formatField(translations.* ?? lex.*)` | Merkezi `resolveTranslationField(...)` (boş dizgi `""` ve bozuk `translations` nesnesi güvenli) |

> **Önemli veri gözlemi (`L-ASHCH-2`):** Salt-okunur `lexemes.json` içinde `L-ASHCH-2` kaydının üst düzey `translations.ru` değeri doğru (`"тот, того"`), üst düzey `ru` alanı eski (`"клейстер"`) ve ayrıca **`senses[0].ru` alanında `senses[0].translations.ru` olmadan bağımsız olarak `"клейстер"`** bulunmaktadır. Bu nedenle kod tarafında üst düzey `translations.ru` önceliği kesinlikle sağlanmış (`searchMultilingualCrossDialect('того')` → `L-ASHCH-2` bulur), veri değiştirilmeden `senses[0].ru` fallback davranışı testte açıkça belgelenmiştir.

---

## 3. Regresyon Testleri (`10/10 PASS`)

Yeni test dosyası: [`src/tests/search/TranslationContract108A.test.ts`](../../../src/tests/search/TranslationContract108A.test.ts) (`10/10 PASS`):

1. `translations.ar` ≠ `ar` (üst düzey ve `senses[]`) → `translations.ar` kazanır.
2. `translations.ar` boş / placeholder (`""`, `undefined`, `null`, `"?"`, `"--"`, `"—"`) → geçerli eski `ar` kullanılır (`L-ADY-COV-217`).
3. İkisi de boş → güvenli `""` fallback.
4. `RU`, `EN`, `TR` için aynı `translations[lang] → [lang] → safe fallback` önceliği (`meaning` yalnızca `TR` için).
5. Mevcut sıralama (`exact_form` önceliği, `псынэ`) ve lehçe bütünlüğü korunur.
6. `ADY` (`чӀы`), `KBD` (`щӀы`) ve `COMMON` (`L-PSY`) kayıtları doğru işlenir.
7. Türkçe anlam aramaları (`toprak`, `su`, `el`, `pınar`) çalışır.
8. **Harvest `105` uyumluluğu:** [`AG_DICT_HARVEST_ENRICHMENT_105_DECISIONS.csv`](AG_DICT_HARVEST_ENRICHMENT_105_DECISIONS.csv) içindeki **`85/85` `APPROVED_FILL`** kaydının tamamı (`79/79` AR + `6/6` RU) canlı `lexemes.json` üzerinden `resolveTranslationField` ile birebir doğrulanmış ve temsilci sorgular (`срочно`, `мятый`, `баӀо`) canlı aramada eşleşmiştir.
9. Eksik veya bozuk `translations` (`null`, `undefined`, `"broken-string"`, `42`, dizi, iç içe nesne) çökme üretmez.
10. Farklı Concept grupları ayrı kalır ve `L-ASHCH-2` üst düzey `translations.*` önceliği doğrulanır.

---

## 4. Doğrulama Kapıları

| Kapı | Sonuç |
|---|---|
| `npx tsc --noEmit` | **`0` hata** |
| `npm run validate:data` | **`57/57 PASS`** |
| `npm run test:cert -- --maxWorkers=2` | **`23/23` dosya · `103/103 PASS`** (`16,38 sn`) |
| `npx vitest run --maxWorkers=2` (tek temiz koşu) | **`304/304` dosya · `1.730/1.730 PASS`** (`250,80 sn`) |
| `npm run build` | **`65/65` sayfa PASS** (Next.js 16.4.6 Turbopack) |
| `git diff --check` | **`0` hata** |
| Hijyen (`AG_DICT_TRANSLATION_108A_*`) | `CSV bad=0`, `REAL_PRIVACY_LEAKS=0`, `TRAILING_WS=0` |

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

## 6. Değiştirilen Dosyalar ve Git Teslimatı

- `src/types/dictionary.ts`
- `src/lib/search/translationFieldResolver.ts` (yeni)
- `src/lib/search/multilingualSearchEngine.ts`
- `src/tests/search/TranslationContract108A.test.ts` (yeni)
- `docs/governance/reports/AG_DICT_TRANSLATION_108A_DECISIONS.csv` (yeni)
- `docs/governance/reports/AG_DICT_TRANSLATION_108A_REPORT.md` (yeni)
- **Commit mesajı:** `fix(search): prioritize translations.* with safe legacy fallback in multilingual search engine (108A)`
- **Push:** `origin/main` normal fast-forward (`force push`, `rebase` ve etiket değişikliği yok). Paralel oturum dosyalarına dokunulmadı.
