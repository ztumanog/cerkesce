# SCHEMA AUDIT — `circassianDefinition` ve Eski `definition*` Alanları

- **Tarih:** 2026-12-05 16:19 (düzeltme: 2026-12-05)
- **Kanonik Alanlar:** `meaning` (TR anlam, 41.801/41.801 dolu) + `literalMeaning` / `explanations` (KBD literal seri, Apashev 2008)
- **Rezerve Alan:** `circassianDefinition?: string` — şemada tanımlı, veride **0 kayıtta** kullanılmıyor (kürasyon UI alanı olarak ayrılmış)
- **Kullanılmayan/Eski Alanlar:** `definition`, `definitionCrc`, `definitionKbd`, `definitionCircassian` — veride 0 kayıt

> Düzeltme notu (2026-12-05): İlk sürümde "Kanonik Alan: circassianDefinition" yazılmıştı — veriyle
> çelişiyordu (alan 0 kayıtta dolu). Fiilen kanonik alan **`meaning`**; `circassianDefinition` rezerve
> alandır. Bu düzeltmeyle birlikte lexemes/page.tsx içindeki ölü `definition` referansları temizlendi.

## lexemes.json Alan Dağılımı (Toplam: 41.801 kayıt)

| Alan | Dolu Kayıt Sayısı |
| :--- | ---: |
| `circassianDefinition` | 0 |
| `definition` | 0 |
| `definitionCrc` | 0 |
| `definitionKbd` | 0 |
| `definitionCircassian` | 0 |
| `meaning` | 41801 |
| `explanations` | 734 |

## Kod Tarama Sonuçları (61 eşleşme) — Değerlendirme

### Temizlendi (Lexeme tipinde ölü referans)

- `app/admin/curation/lexemes/page.tsx` — arama filtresindeki `lex.definition` ve tip tanımındaki
  `definition?: string` alanı kaldırıldı (2026-12-05)

### Meşru — dokunulmadı (eski sözlük kaynaklarının normalizasyon zincirleri)

Aşağıdaki dosyalardaki `item.definition` / `entry.definition` referansları **lexemes.json Lexeme
tipine değil**, eski sözlük kaynaklarının karışık kayıt biçimlerine (`anlam`, `tanim`, `kelime`,
`translation`, `definitions[]`, `full_definition_in_html`) ait fallback zincirleridir —
`sourceContentNormalizer` disipliniyle uyumlu, meşru:

- `app/api/search/route.ts` (`extractLegacyMeaning`)
- `src/components/dictionary/SozlukEkrani.tsx` (`multiLangCandidates`)
- `src/utils/utils.tsx` (`filterSearchResults` — generic `<T>` legacy şekiller)
- `src/lib/normalizers/sourceContentNormalizer.ts`
- `_scripts/native_root_gap.mjs` (`meanings[].definition` — farklı yapı)

### Arşiv/Yedek (bilgi amaçlı, dokunulmaz)

`.archive/`, `.backups/`, `arsiv/` altındaki 8 eşleşme tarihsel kopyalardır.

### Kürasyon yüzeyi (bilgi amaçlı)

- `app/admin/curation/lexemes/page.tsx` ve `app/api/admin/curation/lexeme/route.ts` içindeki
  `circassianDefinition` referansları rezerve alanın UI/API yüzeyidir — veri tarafında kullanımı yok.

## Sonuç

Veri tarafında eski `definition*` alanlarının kullanımı **sıfır**; şema temiz. Tek ölü kod referansı
kürasyon arama filtresindeydi ve kapatıldı. `circassianDefinition` alanının ya veriye alınması ya da
şemadan çıkarılması ayrı bir GOV kararıdır (KARAR-16 kürasyon disiplini gereği ikinci onay).

---
*Rapor: 2026-12-05. Sayılar lexemes.json (HEAD 1a5e92e sonrası working state) üzerinden
`node` denetim komutuyla hesaplandı; değerlendirme Claude Code (KARAR-17 oturumu) tarafından eklendi.*
