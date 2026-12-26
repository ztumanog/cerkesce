# AG-DICT-DICTIONARY-DISPLAY-INTEGRITY-082 — Kapanış Raporu

**Tarih:** 2026-12-26  
**Durum:** **COMPLETED / VERIFIED**  
**Kapsam:** Çok dilli karşılık sızıntısının giderilmesi (`псынэ` / `L-PSYNE`), eksik çeviri durumunun dürüst gösterimi, sayaç semantiğinin ayrıştırılması ve kanıtsız popülerlik/sıklık etiketlerinin temizlenmesi.

## 1. Kök Neden Analizi (3 Katmanlı Kod Hatası)

Kanonik veri (`public/data/linguistic/lexemes.json` → `L-PSYNE`) temizdi ve 4 gerçek çeviriye de sahipti (`tr: "pınar, kaynak"`, `en: "well, spring, source"`, `ru: "колодец, родник, источник"`, `ar: "عين الماء، الينبوع/ البئر"`, `dialect: "COMMON"`). Sorun üç kod katmanında oluşuyordu:

1. **API Katmanı (`app/api/search/route.ts`):** `mapResolvedSourceToKaynak`, `trText || enText || ruText || ''` değerini **14 kaynak sözlüğün tamamına** (`EN`, `RU`, `AR`, `ADY`, `KBD` dahil) `anlam` olarak damgalıyordu.
2. **İstemci İletimi (`src/components/dictionary/SozlukEkrani.tsx`):** `handleKelimeSec`, `tr`/`en`/`ru`/`ar`/`translations`/`senses`/`resolvedSources` alanlarını düşürüyor, çekmeceye yalnızca kirlenmiş `kaynaklar` dizisini gönderiyordu. Ayrıca `kaynakDialect`, kanonik `entry.dialect` değerini (`COMMON`) eziyordu.
3. **Çekmece & Sayaçlar (`src/components/dictionary/KelimeDetayDrawer.tsx`):**
   - `cokDilliKarsiliklar` ve `lexemeLangCards`, kirlenmiş kaynak anlamlarını tüm dillere çekerek `TR = EN = RU = AR = "pınar, kaynak"` üretiyor ve eksik dilleri gizliyordu.
   - `14 anlam`: Aynı anlamın 14 kaynak kopyasını topluyordu.
   - `6 dil`: 4 çeviri dilini (`TR/EN/RU/AR`) 2 lehçeyle (`ADY/KBD`) karıştırıyordu.
   - `14 sözlük`: Sentetik `lexeme-*` fallback kayıtlarını gerçek sözlüklerle birleştiriyordu.

## 2. Uygulanan Düzeltmeler ve Commit Haritası

| Sıra | Commit SHA | Parent SHA | Özet |
|---|---|---|---|
| 1 | `e9574d64daee176a987ccb25cc5dc834843edc33` | `ddb787f58e408978577dacf5abe9e2f58b548752` | `lexemeProvenanceResolver.ts` (`sourceLanguage`/`targetLanguage` + 4 kesin alias), `app/api/search/route.ts` (hedef dile göre yalıtılmış `mapResolvedSourceToKaynak` + `pickOptionalGloss`), `KelimeKarti.tsx` ve `SozlukEkrani.tsx` (çok dilli alan iletimi + kanonik `dialect` önceliği). |
| 2 | `553c98b9a14ce749a24e84788fbae6fadff84c2b` | `e9574d64daee176a987ccb25cc5dc834843edc33` | Yeni `src/lib/dictionary/displayIntegrity.ts` (4 dil strict kart üretici, `"Karşılık henüz doğrulanmadı"` eksik durumu, Kiril/Arapça sızıntı filtresi, ayrıştırılmış sayaç sözleşmesi); `KelimeDetayDrawer.tsx` ve `app/lexeme/[id]/LexemeDetailClient.tsx` güncellemeleri; `Öncelikli kaynak` → `Kaynak özeti`. |
| 3 | `cec9e8565206600131996ad0e21ed0e15a8fc031` | `553c98b9a14ce749a24e84788fbae6fadff84c2b` | `app/arama/AramaClient.tsx` (`POPULAR_TERMS` → `SAMPLE_TERMS`, `"Popüler arama"` → `"Örnek arama"`, nötr boş durum metinleri) ve `AkilliKlavye.tsx` (`"Sık kullanılan Çerkesce özel karakterler"` → `"Çerkesce özel karakterler"`). |
| 4 | `a217e73ecf7703f0d837f60513e46f61d738bf02` | `cec9e8565206600131996ad0e21ed0e15a8fc031` | Kalıcı regresyon test paketi: `src/tests/dictionary/dictionaryDisplayIntegrity082.test.ts` (10 kontrol). |
| 5 | `03372bc21a4a204afb9bef5cace35df33769ae41` | `a217e73ecf7703f0d837f60513e46f61d738bf02` | `displayIntegrity.ts`: `sourceId` sonundaki `-\d+` indeks ekinin `resolveSourceMetadata` çağrısından önce temizlenmesi (test #8 ile yakalandı). |

*(Rapor/teslimat commit'i: `docs(governance): add AG-DICT-082 display integrity audit, counter contract, and test reports`)*

## 3. Kanonik Veri Durumu ve REVIEW Bulguları

- **Kanonik JSON değişikliği:** **0 bayt** (6 kanonik dosyanın SHA-256 değerleri `ddb787f5` taban çizgisiyle birebir aynı).
- **`en == tr` kanonik taraması (48.729 lexeme):** `ru == tr: 0`, `ar == tr: 0`, `en == tr: 22` kayıt (`15` geçerli uluslararası ödünç/özel ad, `7` legacy üst-düzey `CANONICAL_EN_TR_LEAK_REVIEW`: `L-GISHEV-162`, `L-GISHEV-246`, `ADY-110-0075`, `ADY-110-0189`, `ADY-110-0400`, `ADY-110-0403`, `ADY-110-0733`). Detaylar: `dictionary_multilingual_display_audit_082.csv`.
  - Bu 7 kayıttan `translations.en` dolu olanlar API/UI'da doğru İngilizceyi gösterir; `translations.en: ""` olanlar `"Karşılık henüz doğrulanmadı"` durumuna düşer.
- **Sertifikalı etiket:** `v1.0.0-data-certified` → `26757bbe3caf11bd5774400e226c9e9852c3a6ce` (değiştirilmedi).
- **M3 V1/V2:** Dokunulmadı (`NO-GO` korunuyor).
- **Paralel oturum dosyaları:** 28 kirli/takipsiz dosyaya dokunulmadı ve commit'e alınmadı.

## 4. Teslimatlar

1. `docs/governance/reports/AG_DICT_DICTIONARY_DISPLAY_INTEGRITY_082_REPORT.md`
2. `docs/governance/reports/dictionary_multilingual_display_audit_082.csv` (28 satır)
3. `docs/governance/reports/dictionary_popularity_claims_audit_082.csv` (12 satır)
4. `docs/governance/reports/dictionary_counter_contract_082.md`
5. `docs/governance/reports/dictionary_display_082_test_results.md`

## 5. Kalan Küçük Gözlem

Canlı `/api/search` yanıtı `dictionaryEvidence` nesnesini dışarı açmadığı için `псынэ` çekmecesinde `sourceDictionaryCount` (`14`) ile `sourceRecordCount` (`14`) eşit görünür; `16 kaynak kaydı` bilgisi yalnızca `dictionaryEvidence.sourceCount` prop olarak sağlandığında ayrılır (birim test #8 ile doğrulanmıştır). Bu, hatalı bir sayı üretmek yerine mevcut API projeksiyonuna sadık kalan dürüst davranıştır.
