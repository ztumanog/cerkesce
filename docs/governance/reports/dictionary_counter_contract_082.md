# Sözlük Detay Sayaç Sözleşmesi (`AG-DICT-DICTIONARY-DISPLAY-INTEGRITY-082`)

**Tarih:** 2026-12-26  
**Kapsam:** `src/lib/dictionary/displayIntegrity.ts`, `src/components/dictionary/KelimeDetayDrawer.tsx`, `app/lexeme/[id]/LexemeDetailClient.tsx`

## 1. Sorun (Önceki Hatalı Davranış)

`псынэ` (`L-PSYNE`) kaydında çekmece üst çubuğu `14 anlam · 6 dil · 14 sözlük` gösteriyordu:

- **`14 anlam`:** Aynı anlamın 14 kaynak sözlükte kopyalanmış hâlleri toplanarak sayılıyordu (`sum(realMeanings.length)`).
- **`6 dil`:** `TR`, `EN`, `RU`, `AR` çeviri dilleri ile `ADY`, `KBD` Çerkesçe lehçeleri aynı havuzda birleştiriliyordu.
- **`14 sözlük`:** Sentetik fallback etiketleri (`lexeme-tr`, `lexeme-en` vb.) ve kaynak kayıtları tekilleştirilmiş gerçek sözlük kimliklerinden ayrılmıyordu.

## 2. Yeni Kanonik Sayaç Sözleşmesi

| Alan (`DrawerDisplayMetrics`) | Arayüz Etiketi | Tanım | Kesin Kural |
|---|---|---|---|
| `uniqueMeaningCount` | `{n} benzersiz anlam` | Tekilleştirilmiş gerçek anlam sayısı | Yapısal `senses` varsa benzersiz normalize anlam imzasına göre sayılır; yoksa birincil doğrulanmış dildeki (`TR`, yoksa ilk doğrulanmış dil) `;` ayrımlı benzersiz parçalar sayılır. Kaynaklar arası tekrarlar **asla toplanmaz**. |
| `translationLanguageCount` | `{n} çeviri dili` | Doğrulanmış çeviri dili sayısı | **Yalnızca `TR`, `EN`, `RU`, `AR`** (aralık: `0..4`). `ADY`/`KBD` lehçe kodları bu sayıya **asla dahil edilmez**. |
| `sourceDictionaryCount` | `{n} kaynak sözlük` | Tekilleştirilmiş gerçek sözlük sayısı | Öncelikle `resolveLexemeSources()` çıktısındaki benzersiz `key` sayısı; yoksa `sourceId` indeks eki (`-\d+$`) temizlenmiş benzersiz sözlük kimlikleri. Sentetik `lexeme-tr/en/ru/ar` ve `default-0` kimlikleri **hariçtir**. |
| `sourceRecordCount` | `{n} kaynak kaydı` | Toplam kaynak kaydı/tanıklık sayısı | `max(sourceDictionaryCount, dictionaryEvidence.sourceCount, nonSyntheticKaynakCount)`. Yalnızca `sourceRecordCount > sourceDictionaryCount` olduğunda ek bilgi olarak gösterilir. |
| `dialect` | `Lehçe: {label}` | Kaydın kanonik lehçesi | Çeviri dillerinden tamamen ayrıdır: `Ortak (COMMON)`, `Batı (ADY)` veya `Doğu (KBD)`. |

## 3. Uygulamalı Örnek — `псынэ` (`L-PSYNE`)

| Ölçüt | Önce (Hatalı) | Sonra (Doğru) |
|---|---|---|
| Anlam | `14 anlam` | `1 benzersiz anlam` |
| Dil | `6 dil` (`TR/EN/RU/AR/ADY/KBD` karışık) | `4 çeviri dili` (`TR`, `EN`, `RU`, `AR`) |
| Sözlük | `14 sözlük` | `14 kaynak sözlük` |
| Kaynak kaydı | *(ayrılmıyordu)* | `16 kaynak kaydı` (`dictionaryEvidence.sourceCount` verildiğinde; canlı `/api/search` yanıtı `dictionaryEvidence` taşımadığından `sourceRecordCount === sourceDictionaryCount === 14` olur ve ek rozet gizlenir) |
| Lehçe | `western` *(ilk kaynak lehçesiyle eziliyordu)* | `Lehçe: Ortak (COMMON)` |

## 4. Eksik ve Sızıntı Koruması

1. **Çapraz dil fallback yasağı:** `TR` anlamı hiçbir koşulda `EN`, `RU` veya `AR` kartına kopyalanmaz.
2. **Eksik karşılık metni:** Doğrulanmış karşılığı olmayan her dil kartı (`TR`/`EN`/`RU`/`AR`) açıkça `"Karşılık henüz doğrulanmadı"` gösterir (`data-verified="false"`).
3. **Açık boş çeviri saygısı:** `translations.<lang>` açıkça `""` ise eski üst-düzey `entry.<lang>` alanındaki şüpheli kopya doğrulanmış sayılmaz.
4. **Alfabe tabanlı sızıntı filtresi:** `RU` alanında Kiril içermeyen ve `TR` ile birebir aynı metinler ile `AR` alanında Arap alfabesi içermeyen ve `TR` ile birebir aynı metinler sızıntı olarak reddedilir.
5. **Kaynak sözlük düzeyinde yalıtım:** `app/api/search/route.ts` içindeki `mapResolvedSourceToKaynak`, her kaynak sözlüğe yalnızca kendi `targetLanguage` değerine uyan anlamı yazar; tek dilli `ADY`/`KBD` veya hedef dili belirsiz kaynaklara `anlam: ""` atanır.
