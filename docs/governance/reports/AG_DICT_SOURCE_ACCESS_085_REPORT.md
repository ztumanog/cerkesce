# AG-DICT-SOURCE-ACCESS-085 — Kaynak Sözlük Erişim Düzeltmesi Raporu

**Tarih:** 2026-12-26  
**Commit:** `a469653d78ad153166233e51f290ce86008266f5` (parent: `aa2491db6fcbf13f4b1b7ee1d5a092b4170298ae`)

## 1. Sorun (Önceki Durum)

`KelimeDetayDrawer` (`Sözlük Tanıklıkları`) ve `LexemeDetailClient` (`Kaynaklar`) ekranlarında kaynak sözlük adları statik metin olarak listeleniyor, tıklanarak özgün kaynak maddeleri açılamıyordu. Ayrıca mevcut sunucu katmanında tekil kaynak maddesi döndüren bir uç nokta yoktu.

## 2. Çözüm (Sunucu Taraflı Lazy Erişim + Tıklanabilir Salt Okunur Görüntüleyici)

1. **`src/lib/dictionary/sourceEntryLookup.ts` (yeni, server-only):**
   - `public/data/dictionaries.json` (37 katalog girdisi) üzerinde **katı beyaz liste** uygular; `..`, `/` veya `\` içeren path traversal girişimlerini reddeder (`UNKNOWN_SOURCE`).
   - Dosya başına tembel bellek içi indeks önbelleği (`fileIndexCache`) ile **yalnızca istenen tek kaynak JSON dosyası** açılır.
   - Diskteki 3 gerçek şemanın tamamını destekler:
     - `dict.words` (34 dosya — AIG, Apaşev, Huvaj, Yamisha, Lash, Şıgaje vb.)
     - `34.Kbd-Ru&En&Tr_Sukunov.json` (dizi: `kabardeyce`, `turkce`, `ingilizce`, `rusca`)
     - `36.Kbd-Rus-Aciklamali-LSD.json` (dizi: `kbd`, `rus`)
   - Geçersiz `0000` yıllarını `isValidYear` ile gizler (`null`).
   - Kanonik otorite olmadığını belirten sabit uyarı döndürür.
2. **`app/api/sozluk/source/route.ts` (yeni):** `GET /api/sozluk/source?word=...&file=...&sourceId=...&label=...` (HTTP `200` `FOUND`/`ENTRY_NOT_FOUND`/`EXTERNAL_CATALOG_ONLY`, `404` `UNKNOWN_SOURCE`, `400` eksik parametre).
3. **`src/components/dictionary/SourceEntryViewer.tsx` (yeni, `'use client'`):**
   - Her tekilleştirilmiş kaynak sözlüğü erişilebilir `<button aria-expanded>` olarak sunar.
   - Büyük kaynak JSON dosyalarını tarayıcıya indirmez; tıklamada yalnızca `/api/sozluk/source` üzerinden tek madde ister.
   - Kaynak sözlük sayısı ile tanıklık sayısını ayrı rozetlerle gösterir.
   - Arapça tanımlar için `dir="rtl"` uygular.
4. **`KelimeDetayDrawer.tsx` & `LexemeDetailClient.tsx`:** Statik kaynak listeleri `<SourceEntryViewer />` ile değiştirildi.

## 3. Korunan Katalog Kararları

- **`0.Ady-Ady_AIG.json`:** `Batı (ADY)`, `ady→ady`, AIG, `2006`, `15.139` madde (**DOĞRULANDI**).
- **`1.Ady-Ady_AP.json` (Apaşev 2008):** dosya adına rağmen `Doğu (KBD)`, `kbd→ru`, Prof. Dr. Mirabil L. Apaşev, `2008`, `27.268` madde (**DOĞRULANDI**).
- **`source_catalog_consistency_085.csv`:** 36/37 yerel dosya `OK` (madde sayısı ve yıl uyumlu), 1/37 `EXTERNAL_CATALOG_ONLY` (`ALMATUS_KESHOKOV`, `11.823` katalog maddesi).

## 4. Canlı Doğrulama (`http://127.0.0.1:3099`)

- **Apaşev (2008) (`1.Ady-Ady_AP.json`):** `KBD→RU`, `Doğu (KBD)`, `27.268 madde`, `псынэ` özgün Rusça tanımıyla açıldı.
- **AIG (2006) (`0.Ady-Ady_AIG.json`):** `ADY→ADY`, `Batı (ADY)`, `15.139 madde`, `псынэ` özgün Adığece tanımıyla açıldı.
- **Huvaj (2007) (`8.Ady-Tur_Huvaj.json`):** `/lexeme/L-PSYNE` üzerinde `ADY→TR`, `Batı (ADY)`, `17.858 madde` ile açıldı.
- Tarayıcı **hiçbir** ham `/data/0.Ady-Ady_AIG.json` veya `/data/1.Ady-Ady_AP.json` dosyasını indirmedi; 0 konsol / HTTP ≥ 400 hatası.
