# AG-DICT-139 — Kanonik Kaynak Kataloğu, Kaynaklar Sayfası Entegrasyonu, Amaltus/KCHYA (2013) Düzeltmesi ve Footer Bağlantı Onarımı

**Tarih:** 2026-12-29 · **Sorumlu:** Gravity · **Dal:** `main` · **Referans HEAD (başlangıç):** `c199adef`
**M3 Canlı Entegrasyon:** **NO-GO** (korundu) · **Kanonik JSON Değişikliği:** **0** (`public/data/linguistic/*`, `public/data/dictionaries.json`, `src/data/dictionaries.json` değiştirilmedi) · **Korumalı Etiketler:** `v12.1.1-rc.1`, `v12.1.0`, `v1.0.0-data-certified` dokunulmadı.

---

## 1. İncelenen Kaynak Sayısı

Salt-okunur denetim betiği (`scripts/audit-source-catalog.mjs` → `docs/governance/reports/AG_DICT_139_SOURCE_AUDIT.json`) şu katmanları taradı:
`lexemes.json` (`sources`, `source`, `derivation.source`, `examples.source`, `senses[].examples[].source`), `roots.json`, `word_families.json`, `concepts.json`, `morphemes.json` (V1), `morphemes_v2.json` (V2), `morpheme_sources.json`, `public/data/dictionaries.json` ve `src/data/dictionaries.json`.

- İncelenen `(alan, etiket)` çifti: **715**
- Katalogda eşleşen etiket: **308** (**61** benzersiz aktif kaynak kimliği; `ARKADIEV_MAISAK_2018` morfoloji referansı ve `CIRCASSIAN_CORPUS_FTS5` iç OCR indeksi dâhil toplam **63** katalog kaydı)
- Dahili işleme etiketi olarak ayrılanlar (`TUM`, `tum:*`, `corpus:*`, `cefr-*`, `Kitaplar/`, `wordlist`, `lexemes-sync-*`, `mixed-batch-*`, `loanword-batch*`, `AG-DICT-*`, `ocr:*`, vb.): **395**
- Çözümlenemeyen etiket: **12**

> **İlke:** Kaynak alanının dolu olması morfolojik doğrulama kanıtı değildir. Dahili işleme etiketleri akademik kaynak sayılmaz.

## 2. Mevcut Kaynaklar Sayfasındaki Kaynak Sayısı (Önce / Sonra)

| Katman | Önce | Sonra (`AG-DICT-139`) |
|---|---:|---:|
| `src/data/dictionaries.json` | 38 (36 JSON + `ALMATUS_KESHOKOV` + `Cerkes_Alfabeleri_2015.pdf`) | 38 *(dokunulmadı)* |
| `public/data/linguistic/morpheme_sources.json` | 14 akademik morfoloji kaynağı | 14 *(dokunulmadı)* |
| `Kaynaklar.tsx` birleşik katalog | 2 ayrı liste (mükerrer/eksik) | **63 benzersiz kaynak (5 kategori)** |

Kategori dağılımı:
1. **Sözlükler (`dictionaries`):** 42
2. **Dilbilgisi ve morfoloji (`grammar_morphology`):** 13
3. **Akademik çalışmalar (`academic_studies`):** 3
4. **Korpus ve metin koleksiyonları (`corpora_texts`):** 3
5. **Dijital veri kaynakları (`digital_sources`):** 2

## 3. Eklenen Gerçek ve Doğrulanabilir Kaynaklar

Mevcut katalogda bulunmayan ve kanonik veride kullanılan gerçek eserler tekilleştirilerek `src/data/canonicalSourceCatalog.json` içine eklendi:

- **Sözlükler (5):** `TOPCU_TDK` (Muhtar Topçu, *Çerkesçe Sözlük*, TDK Yayınları; `cerkessozluk.com` / `Murat Topçu` ve `Çerkesçe Sözlük (TDK Yayınları) - Batı` takma adlarıyla), `BAGHY_ADIGABZE` (П. М. Багъы, *Адыгэбзэ Псалъалъэ*, `adigabze.ru`), `HAKUNOV_1992` (Б. Ю. Хьэкун, *Адыгэ къэкӀыгъэцӀэхэр*, 1992), `BRATOV_2007` (Х. С. Братов, *Фауна в лексике черкесов, Т. 1: Мир птиц*, 2007), `GUTOVA_PROVERBS` (Л. А. Гутова, *Адыгэ псалъэжьхэмрэ псалъэ шэрыуэхэмрэ*, ИГИ КБНЦ РАН).
- **Dilbilgisi ve morfoloji (3 ek + 9 `morpheme_sources.json` + `KCHYA_2VOL`):** `MATASOVIC_2010` (Ranko Matasović, 2010), `KUIPERS_1960` (Aert H. Kuipers, 1960), `AYDIN_2015` (Şamil Emre Aydın, *Çerkes Alfabeleri*, 2015 — `Cerkes_Alfabeleri_2015.pdf` yalnızca bu kategoride tek kez).
- **Akademik çalışmalar (3):** `KUMAKHOV_VAMLING_1995`, `ARKADIEV_MAISAK_2018`, `KMOKSY_CINAR_2010`.
- **Korpus ve metin koleksiyonları (3):** `ADYGE_MAQ_CORPUS`, `MASHBASH_ISHAK`, `CIRCASSIAN_CORPUS_FTS5` (erişime kapalı yerel referans).
- **Dijital veri kaynakları (2):** `WIKTIONARY_KBD`, `ADIGEBZE_ORG`.

## 4. Birleştirilen Mükerrer Kayıtlar ve `Amaltus` → `Кабардино-черкесский язык (2013)` Düzeltmesi

### A. Kritik Düzeltme: `KCHYA_2VOL` (eski `Amaltus` / `AMALTUS_MORF`)
- **Doğru Rusça başlık:** *Кабардино-черкесский язык*
- **Türkçe karşılık:** *Kabardey-Çerkes Dili*
- **Yıl:** `2013`
- **Proje sahibi ve baş editör:** М. А. Кумахов
- **Yayın kurulu:** М. Л. Апажев, Б. Ч. Бижоев, Н. Н. Зекореев, Х. Т. Таов
- **Yayın kurumu:** Институт гуманитарных исследований Правительства КБР и КБНЦ РАН
- **İki ciltlik kapsam:**
  - *Cilt I:* Yazı tarihi, fonetik, fonoloji, morfoloji, sözdizimi.
  - *Cilt II:* Söz varlığı, deyimbilim, diyalektoloji, sözlü şiir dili, onomastik.
- **Geriye dönük uyumluluk:** `Amaltus`, `AMALTUS_MORF`, `amaltus-morf`, `Amaltus MORFEM Sözlüğü`, `amaltus.com`, `Amaltus kabru capraz ref` takma ad olarak **`KCHYA_2VOL`** altında korundu. `Kaynaklar.tsx` çıktısında tek bir `data-source-id="KCHYA_2VOL"` kartı vardır (`data-source-id="AMALTUS_MORF"` mükerrer kartı yoktur); her iki `morpheme_sources.json` kaydının `pageEvidence` listeleri tek kartta birleştirilir.
- **Ayrı tutulan eserler:** `ALMATUS_KESHOKOV` (*Алим Къэщокъ и бзэр*, БищӀо Б.Ч. derlemesi) ve `GUTOVA_PROVERBS` yanlışlıkla birleştirilmedi, ayrı kartlarda korundu.
- **Telif hakkı koruması:** Telif hakkı korumalı PDF dosyaları (`kabardino_cherkesskiy_yazyk.pdf` vb.) `public/` altında barındırılmaz; testle doğrulandı.

### B. Diğer Birleştirilen Takma Ad Grupları
- **Topçu:** `TOPCU_TDK`, `Murat Topçu (cerkessozluk.com)`, `Çerkesçe Sözlük (TDK Yayınları) - Batı`, `cerkessozluk.com` → `TOPCU_TDK`
- **Fahri Huvaj:** Yönler korunarak ADY→TR (`DICT_08_HUVAJ_ADY_TR_2007`) ve TR→ADY/KBD (`DICT_28_HUVAJ_TR_ADY_2007`)
- **Apazhev / Kokov / LSD:** `1.Ady-Ady_AP.json`, `18.Kbd-Ru&En.json`, `36.Kbd-Rus-Aciklamali-LSD.json` (aynı `sourceFamily: APAZHEV_KOKOV_2008`)
- **Odəždəqo / Gethanoko:** `Одэжьдэкъо (1960)`, `Odezhdeko (1960)`, `UAG (1960)` → `DICT_24_ODEZHDEKO_1960`
- **Abaze:** `abaze_p*` desenleri → `DICT_27_ABAZE_2005`
- **Wiktionary:** Tüm Wiktionary varyantları → `WIKTIONARY_KBD`
- **Urusov (1980):** `urusov-1980-b68/b72/b73` → `URUSOV_1980`
- **Bijoev:** `КӀыщокъуэ Алим (БищӀо Б.Ч.)` vb. → `ALMATUS_KESHOKOV`

## 5. Çözümlenemeyen Etiketler (12 Adet — Tahmin Edilmeden Raporlandı)

| Alan | Adet | Ham Etiket | Neden |
|---|---:|---|---|
| `lexemes.source` | 24 | `Botanik Terimleri Sözlüğü (s. 8-10)` | Yazar/yıl doğrulanmadı |
| `lexemes.source` | 2 | `Ber Hikmet 2005 + Amaltus + native` | Bileşik etiket |
| `lexemes.sources` | 2 | `Circassian_Family_Names_and_Emblems.pdf` | Dosya adı; künye doğrulanmadı |
| `roots.source` | 2 | `shagirov-1989-b75` | Eser künyesi doğrulanmadı |
| `word_families._source` | 2 | `shagirov-1989-b75` | Eser künyesi doğrulanmadı |
| `lexemes.source` | 1 | `bitki sözlüğü s.34 (Gemoş Bölüm I)` | Yazar/yıl doğrulanmadı |
| `lexemes.sources` | 1 | `DANEF Sözlük` | Künye doğrulanmadı |
| `lexemes.sources` | 1 | `Унарокова 2007 / Шоров 1993` | Bileşik etiket |
| `lexemes.sources` | 1 | `Берсиров Б.М.` | Eser adı/yılı doğrulanmadı |
| `roots.source` | 1 | `vikisozluk + aparsev-2008 + colarusso` | Bileşik etiket |
| `roots.source` | 1 | `Abaze (2005), Huvaj (2007), Vikisozluk` | Bileşik etiket |
| `word_families._source` | 1 | `Vikisözlük / Адыгэбзэ псалъалъэ` | Bileşik etiket |

## 6. Katalog Kapsama Oranı

- Bibliyografik kaynaklar arasında kapsama oranı: **`308 / (308 + 12) = 96.25%`**
- Mükerrer `sourceId`: **0**
- Takma ad çakışması: **0**

## 7. Değiştirilen ve Eklenen Dosyalar (Yalnızca `AG-DICT-139`)

1. `src/data/canonicalSourceCatalog.json` (yeni — 63 benzersiz kaynak, 5 kategori)
2. `src/lib/governance/canonicalSourceCatalog.ts` (yeni — çözümleyici, dahili etiket ayrımı, denetim)
3. `scripts/audit-source-catalog.mjs` (yeni — salt-okunur kanonik kaynak denetimi)
4. `src/components/layout/Kaynaklar.tsx` (güncellendi — 5 kategori, filtreleme, tek `KCHYA_2VOL` kartı, `pageEvidence` birleşimi, telif notu)
5. `src/components/layout/Footer.tsx` (güncellendi — `onKaynaklarAc` yoksa `<Link href="/kaynaklar">` olarak yönlenir)
6. `src/components/layout/FooterWrapper.tsx` (güncellendi — footer altında görünmez `<Kaynaklar />` açma hatası giderildi)
7. `app/kaynaklar/page.tsx` (güncellendi — eski `// TASLAK:` yorumu kaldırıldı)
8. `src/tests/governance/CanonicalSourceCatalog139.test.ts` (yeni — 6 regresyon testi)
9. `docs/governance/reports/AG_DICT_139_SOURCE_AUDIT.json` (yeni — denetim çıktısı)
10. `docs/governance/reports/AG_DICT_139_SOURCE_CATALOG_REPORT.md` (bu rapor)

## 8. Footer `Kaynaklar` Bağlantı Onarımı

- **Sorun:** `FooterWrapper.tsx` bileşeni `<Kaynaklar />` sayfasını `<footer>` etiketinin altında görünüm alanı dışında normal akışta render ediyor, kullanıcı "Kaynaklar" bağlantısına tıkladığında sayfa geçişi veya kaydırma olmadığı için açılmıyordu.
- **Çözüm:** `Footer.tsx` içinde `onKaynaklarAc` opsiyonel olarak korundu (mevcut `homepageDesign081.test.ts` uyumluluğu için); verilmediğinde `<Link href="/kaynaklar">` render edilir. `FooterWrapper.tsx` artık doğrudan `<Footer />` döndürür; tıklamada `/kaynaklar` sayfası normal rota geçişiyle açılır.

## 9. Doğrulama ve Test Sonuçları

| Kapı | Sonuç |
|---|---|
| `npx tsx scripts/audit-source-catalog.mjs` | **PASS** — 63 katalog, %96,25 kapsama, 0 mükerrer, 0 çakışma |
| `npx tsc --noEmit` | **PASS** — 0 hata |
| `npm run lint` | **PASS** — 0 hata (31 mevcut uyarı, yeni uyarı yok) |
| Hedefli 15 kaynak / Kaynaklar / Footer / M3 testi | **15/15 dosya (72/72 PASS)** |
| `npm run build` | **PASS** — 65/65 statik sayfa (`/kaynaklar` dahil) |
| Tam Vitest (önceki sıralı koşu, `output/AG_DICT_139/vitest_full.json`) | **277/320 dosya (1.814/1.859 PASS, 45 FAIL)** — **0 `AG-DICT-139` hatası**. 43 başarısız dosyanın tamamı kapsam dışıdır: **39** dosya paralel `AG-DICT-137` ajanının commitlenmemiş `lexemes.json` (`49.099 → 49.179`) kayması, **2** dosya (`M3DerivationIntegrity051`, `MorphemeV2.curation027`) `AG-DICT-138` `B3-v1v2` uzlaştırması beklemesi, **2** dosya (`CanonicalIntegrityGuard046`, `KavramlarDialectLeak`) yine commitlenmemiş `AG-DICT-137` `lexemes.json` etkisi. |

*Commit SHA ve push sonucu teslim mesajında bildirilmiştir.*
