# AG-DICT-MASTER-COMPLETION-050-060 — WP 058: Büyük JSON ve Performans Denetimi

**Tarih:** 2026-12-26
**Mod:** READ-ONLY BENCHMARK & AUDIT (Kanonik JSON Bölünmedi, ID/Şema Değişikliği: YOK)

## 1. Node.js 3-Koşulu Okuma / Parse / Bellek Ölçümü

| Dosya | Boyut (MB) | Kayıt Sayısı | Ort. Okuma (ms) | Ort. Parse (ms) | Ort. Heap Delta (MB) |
|---|---:|---:|---:|---:|---:|
| `public/data/linguistic/lexemes.json` | `78,06` | `48.729` | `131,0` | `607,8` | `55,1` |
| `public/data/linguistic/roots.json` | `3,11` | `4.673` | `5,3` | `19,4` | `7,3` |
| `public/data/linguistic/word_families.json` | `2,78` | `7.950` | `3,6` | `14,6` | `1,6` |
| `public/data/linguistic/families.json` | `2,24` | `7.950` | `2,9` | `12,9` | `-1,6` |
| `public/data/linguistic/concepts.json` | `2,35` | `17.855` | `3,5` | `10,5` | `4,7` |
| `public/data/linguistic/taxonomy_v2.json` | `0,40` | `1.534` | `1,2` | `1,7` | `1,3` |
| `public/data/linguistic/morphemes.json` | `0,17` | `373` | `0,4` | `0,5` | `0,5` |
| `public/data/linguistic/morphemes_v2.json` | `0,43` | `387` | `1,0` | `1,5` | `1,4` |

*(Not: İlk tekil soğuk yüklemede `lexemes.json` heap artışı GC öncesi `~194,4 MB` tepeye ulaşabilir; 3 ardışık koşuda GC sonrası ortalama artış `55,1 MB` ölçülmüştür. `families.json` negatif ortalama değeri koşu sırasında tetiklenen V8 GC kaynaklıdır.)*

## 2. Statik JSON İçe Aktarma (Import) Denetimi

- **`lexemes.json` (`78,06 MB`) statik `import` sayısı (`src/`, `app/`, `scripts/`):** **`0`**.
  - `src/tests/domain/linguistic/MorphemeV2.curation027.test.ts` içinde `51eb692e` ile yapılan `fs.readFileSync` + `JSON.parse` onarımı korunmaktadır (V8 `0x1fffffe8` string sınırını engeller).
  - `src/` ve `app/` içinde `lexemes.json` metnini içeren `109` dosyanın **`12`** tanesi `'use client'` bileşenidir; tamamı yalnızca arayüz metni/etiket içerir, **`0`** tanesi `fs` veya statik import kullanır (istemci paketine gömülme riski: **YOK**).
  - Sunucu tarafında önbellekli okuyucu (`src/lib/linguistic/canonicalLexemesCache.ts`) ve `fs.readFileSync` kullanılmaktadır.
- **Orta boy kanonik JSON (`2–3 MB`) kalan `5` statik import:**
  1. `src/domain/concept/ConceptRegistry.ts:528` → `concepts.json` (`2,35 MB`)
  2. `src/tests/domain/linguistic/InflectionHandler.test.ts:13` → `roots.json` (`3,11 MB`)
  3. `src/tests/domain/linguistic/InflectionHandler_lheu.test.ts:3` → `roots.json` (`3,11 MB`)
  4. `src/tests/domain/linguistic/MorphemeV2.curation027.test.ts:10` → `word_families.json` (`2,78 MB`)
  5. `src/tests/domain/morphology/RootExtractor.test.ts:4` → `roots.json` (`3,11 MB`)

## 3. Geriye Dönük Uyumlu Öneriler (Uygulama Zorunlu Değil)

1. **`lexemes.json` bölünmeyecektir**; kanonik tek doğruluk kaynağı (`SSOT`) korunacaktır.
2. Tüm API rotaları ve yeni testler `lexemes.json` için `src/lib/linguistic/canonicalLexemesCache.ts` veya `fs.readFileSync` + `JSON.parse` kullanmaya devam etmelidir.
3. `roots.json` (`3,11 MB`), `word_families.json` (`2,78 MB`) veya `concepts.json` (`2,35 MB`) gelecekte `>10 MB` eşiğine yaklaşırsa yalnızca ilgili statik importlar `fs.readFileSync` önbellekli yükleyiciye taşınmalıdır.
4. Paralel Vitest koşusunda `SearchCacheConsistency047.test.ts` `<100ms` zamanlama eşiği ağır G/Ç yükünde nadiren aşılabilmektedir; CI/kabul kapılarında tam koşu tekrar doğrulanmalıdır.
