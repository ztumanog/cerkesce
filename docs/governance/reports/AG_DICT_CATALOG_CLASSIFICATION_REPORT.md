# `public/data` Sözlük Tasnifi ve `dictionaries.json` Düzeltme Raporu

**Tarih:** 2026-12-26  
**Kapsam:** `public/data/` altındaki 36 yerel sözlük dosyası + 1 harici katalog kaydı (`ALMATUS_KESHOKOV`) + sözlük dışı korpus/yardımcı dosyalar  
**Durum:** **TAMAMLANDI (YEREL COMMIT — PUSH YAPILMADI)**

## 1. Özet Sınıflandırma

Dosya adlarından lehçe tahmini **yapılmamış**; her dosya gerçek Kiril ortografi sinyalleri (ADY: `шъ, чъ, жъ, шӀо, кӀо, гъо, къо, хъо, цӀыф, гущыӀ` · KBD: `щӀ, къуэ, кӀуэ, хъуэ, гуэ, хуэ, цӀыху, псалъэ, фӀы`), gömülü başlık metadata'sı (`title`, `fromLang`, `toLang`) ve önceki doğrulanmış raporlarla sınıflandırılmıştır:

| Sınıf | Sayı | Katalog `dialect` | Kayıtlar |
|---|---:|---|---|
| **Saf Batı (ADY)** | **13** | `western` | `0`, `2`, `3`, `4`, `7`, `9`, `10`, `23`, `24`, `29`, `30`, `31`, `33` (%98,9–100,0 ADY) |
| **Saf Doğu (KBD)** | **21 yerel + 1 harici** | `DOGU` / `KBD` | `1` (Apaşev 2008), `5` (Kardanov 1957), `6` (Şerdjes/Çerkes 1994), `11–22`, `25` (düzeltildi), `26`, `27` (düzeltildi), `32`, `34`, `36` (%98,6–100,0 KBD) + harici `ALMATUS_KESHOKOV` |
| **Çift Lehçeli (COMMON)** | **2** | `COMMON` | `8.Ady-Tur_Huvaj.json` (%52,4 ADY / %47,6 KBD) ve `28.Tur-Ady_Huvaj.json` (%46,7 ADY / %53,3 KBD) |
| **Toplam** | **36 yerel + 1 harici = 37** | — | — |

## 2. Kanıtla Tespit Edilen ve Düzeltilen 4 Hata

| Dosya | Gömülü Başlık & İçerik Kanıtı | Eski Hata (`public/data`) | Yeni Değer (`public/data` & `src/data`) |
|---|---|---|---|
| `25.Rus-Ady_UASP.json` | `Урыс-адыгэ школ псалъалъэ (1991)`, `Ru->Kbd`, `16 ADY / 2.350 KBD` (**%99,3 KBD**) | `western`, `ru->ady`, `Maykop Eğitim Yayınları` | `DOGU`, `ru->kbd`, doğru KBD başlık + `originalTitle`; doğrulanmamış yayınevi kaldırıldı, kaynak notu eklendi |
| `27.Tur-Ady_Abaze.json` | `Ибрагим Алхаз Абазэ (2005)`, `Tr->Kbd`, `4 ADY / 1.111 KBD` (**%99,6 KBD**) | `DOGU`, `tr->ady` | `DOGU`, `tr->kbd` + kaynak notu |
| `28.Tur-Ady_Huvaj.json` | `Хъуажь - Turkish to Circassian (2007)`, `Tr->Ady/Kbd`, `1.535 ADY / 1.749 KBD` (**%46,7 ADY / %53,3 KBD**) | `DOGU`, `tr->ady` | `COMMON`, `tr->ady/kbd` + kaynak notu |
| `8.Ady-Tur_Huvaj.json` | `Хъуажь - Circassian to Turkish (2007)`, `Ady/Kbd->Tr`, `2.405 ADY / 2.186 KBD` (**%52,4 ADY / %47,6 KBD**) | `western`, `ady->tr` | `COMMON`, `ady/kbd->tr` + kaynak notu |

*Doğrulanıp korunan tarihsel yanlış adlı dosyalar:* `1.Ady-Ady_AP.json` (`DOGU`, `kbd->ru`, Apaşev 2008, %99,4 KBD), `5.Ady-Rus_Qarden.json` (`DOGU`, `kbd->ru`, %100,0 KBD), `6.Ady-Rus_Sherdjes.json` (`DOGU`, `kbd->ru`, %99,1 KBD).

## 3. Tam 36 + 1 Sözlük Tasnif Tablosu

| Dosya | Madde | Gömülü Yön | İçerik ADY/KBD | Sınıf | `dictionaries.json` Yön / Lehçe |
|---|---:|---|---|---|---|
| `0.Ady-Ady_AIG.json` | 15.139 | `Ady->Ru` | 4.180 / 2 (**%100,0 ADY**) | **ADY** | `ady->ady` / `western` |
| `2.Ady-Ara.json` | 12.978 | `Ady->Ar` | 1.218 / 2 (**%99,8 ADY**) | **ADY** | `ady->ar` / `western` |
| `3.Ady-En.json` | 3.821 | `Ady->En` | 1.080 / 6 (**%99,4 ADY**) | **ADY** | `ady->en` / `western` |
| `4.Ady-En_Adam.json` | 6.445 | `Ady->En` | 3.291 / 35 (**%98,9 ADY**) | **ADY** | `ady->en` / `western` |
| `7.Ady-Rus_Tharkaho.json` | 8.636 | `Ady->Ru` | 1.817 / 6 (**%99,7 ADY**) | **ADY** | `ady->ru` / `western` |
| `9.En-Ady.json` | 3.056 | `En->Ady` | 891 / 2 (**%99,8 ADY**) | **ADY** | `en->ady` / `western` |
| `10.En-Ady_Adam.json` | 6.250 | `En->Ady` | 1.436 / 3 (**%99,8 ADY**) | **ADY** | `en->ady` / `western` |
| `23.Rus-Ady_Blaghoj.json` | 3.476 | `Ru->Ady` | 682 / 1 (**%99,9 ADY**) | **ADY** | `ru->ady` / `western` |
| `24.Rus-Ady_UAG.json` | 31.322 | `Ru->Ady` | 1.479 / 0 (**%100,0 ADY**) | **ADY** | `ru->ady` / `western` |
| `29.Tur-Ady_Teshu.json` | 12.117 | `Tr->Ady` | 840 / 7 (**%99,2 ADY**) | **ADY** | `tr->ady` / `western` |
| `30.Ady-Rus_ThreeVolumes.json` | 33.491 | `Ady->Ru` | 6.727 / 1 (**%100,0 ADY**) | **ADY** | `ady->ru` / `western` |
| `31.Tu-Ady_Hilmi.json` | 26.111 | `Tr->Ady` | 3.331 / 2 (**%99,9 ADY**) | **ADY** | `tr->ady` / `western` |
| `33.Ady-Rus-1960.json` | 15.360 | `Ady->Ru` | 6.021 / 16 (**%99,7 ADY**) | **ADY** | `ady->ru` / `western` |
| `1.Ady-Ady_AP.json` | 27.268 | `Kbd->Ru` | 30 / 5.141 (**%99,4 KBD**) | **KBD** | `kbd->ru` / `DOGU` |
| `5.Ady-Rus_Qarden.json` | 19.468 | `Kbd->Ru` | 0 / 926 (**%100,0 KBD**) | **KBD** | `kbd->ru` / `DOGU` |
| `6.Ady-Rus_Sherdjes.json` | 3.812 | `Kbd->Ru` | 25 / 2.806 (**%99,1 KBD**) | **KBD** | `kbd->ru` / `DOGU` |
| `11.En-Kbd-Jonty.json` | 10.757 | `En->Kbd` | 7 / 1.591 (**%99,6 KBD**) | **KBD** | `en->kbd` / `DOGU` |
| `12.En-Kbd-Ziwar.json` | 7.178 | `En->Kbd` | 5 / 887 (**%99,4 KBD**) | **KBD** | `en->kbd` / `DOGU` |
| `13.Kbd-Ar-Jonty.json` | 4.011 | `Kbd->Ar` | 6 / 994 (**%99,4 KBD**) | **KBD** | `kbd->ar` / `DOGU` |
| `14.Kbd-En-2-Jonty.json` | 9.526 | `Kbd->En` | 12 / 1.151 (**%99,0 KBD**) | **KBD** | `kbd->en` / `DOGU` |
| `15.Kbd-En-Jonty.json` | 10.726 | `Kbd->En` | 12 / 1.497 (**%99,2 KBD**) | **KBD** | `kbd->en` / `DOGU` |
| `16.Kbd-En-Ziwar.json` | 7.664 | `Kbd->En` | 8 / 1.092 (**%99,3 KBD**) | **KBD** | `kbd->en` / `DOGU` |
| `17.Kbd-En_Amjad.json` | 17.127 | `Kbd->En` | 8 / 1.056 (**%99,2 KBD**) | **KBD** | `kbd->en` / `DOGU` |
| `18.Kbd-Ru&En.json` | 26.266 | `Kbd->En` | 1 / 1.108 (**%99,9 KBD**) | **KBD** | `kbd->ru` / `DOGU` |
| `19.Kbd-Ru-2-Jonty.json` | 9.524 | `Kbd->Ru` | 16 / 1.685 (**%99,1 KBD**) | **KBD** | `kbd->ru` / `DOGU` |
| `20.Kbd-Ru-Jonty.json` | 10.726 | `Kbd->Ru` | 8 / 998 (**%99,2 KBD**) | **KBD** | `kbd->ru` / `DOGU` |
| `21.Kbd-Tu-Jonty.json` | 4.012 | `Kbd->Tr` | 6 / 994 (**%99,4 KBD**) | **KBD** | `kbd->tr` / `DOGU` |
| `22.Ru-Kbd-Jonty.json` | 12.509 | `Ru->Kbd` | 3 / 729 (**%99,6 KBD**) | **KBD** | `ru->kbd` / `DOGU` |
| `25.Rus-Ady_UASP.json` *(düzeltildi)* | 9.743 | `Ru->Kbd` | 16 / 2.350 (**%99,3 KBD**) | **KBD** | `ru->kbd` / `DOGU` |
| `26.Tu-Kbd-Jonty.json` | 3.931 | `Tr->Kbd` | 8 / 1.351 (**%99,4 KBD**) | **KBD** | `tr->kbd` / `DOGU` |
| `27.Tur-Ady_Abaze.json` *(düzeltildi)* | 12.350 | `Tr->Kbd` | 4 / 1.111 (**%99,6 KBD**) | **KBD** | `tr->kbd` / `DOGU` |
| `32.Rus-Kbd_Nalchik_2013.json` | 20.640 | `Ru->Kbd` | 31 / 2.180 (**%98,6 KBD**) | **KBD** | `ru->kbd` / `DOGU` |
| `34.Kbd-Ru&En&Tr_Sukunov.json` | 2.669 | dizi formatı | 0 / 519 (**%100,0 KBD**) | **KBD** | `kbd->tr` / `DOGU` |
| `36.Kbd-Rus-Aciklamali-LSD.json` | 27.363 | dizi formatı | 53 / 6.404 (**%99,2 KBD**) | **KBD** | `kbd->ru` / `DOGU` |
| `ALMATUS_KESHOKOV` *(harici)* | 11.823 | çevrimiçi | — | **KBD** | `kbd->kbd` / `KBD` |
| `8.Ady-Tur_Huvaj.json` *(düzeltildi)* | 17.858 | `Ady/Kbd->Tr` | 2.405 / 2.186 (**%52,4 ADY**) | **COMMON** | `ady/kbd->tr` / `COMMON` |
| `28.Tur-Ady_Huvaj.json` *(düzeltildi)* | 5.381 | `Tr->Ady/Kbd` | 1.535 / 1.749 (**%46,7 ADY**) | **COMMON** | `tr->ady/kbd` / `COMMON` |

## 4. `public/data` Altındaki Sözlük Dışı Dosyalar

- `Bakov-Cumleler.json` (`1.952` kayıt, `89 ADY / 4.819 KBD` — **%98,2 KBD** örnek cümle korpusu)
- `Cerkes-Aliy-Entries.json` (`3.807` kayıt, `27 ADY / 3.209 KBD` — **%99,2 KBD**, `6.Ady-Rus_Sherdjes.json` türevi)
- `gunun-kelimeleri.json` (`291,6 KB` UI veri dosyası), `atasozleri_01..14.txt`, CSV analiz dosyaları — sözlük kataloğuna eklenmedi.

## 5. `public/data/dictionaries.json` vs `src/data/dictionaries.json` Karşılaştırması

İki katalog **körlemesine eşitlenmedi**; yalnızca kanıtlanmış 4 lehçe/yön hatası her iki dosyada ve `src/constants/dictionarySources.ts` içinde hizalandı. Korunan meşru farklar ve kanıtsız bırakılan maddeler:

- `src/data/dictionaries.json` tüketicisi `src/lib/normalizers/sourceMetadataResolver.ts` olduğundan `displayName` alanları ve `Cerkes_Alfabeleri_2015.pdf` kaydı korundu.
- `public/data/dictionaries.json` içinde `34.Kbd-Ru&En&Tr_Sukunov.json` mevcutken `src/data/dictionaries.json` içinde yoktur (mevcut tüketiciler etkilenmediği için kör ekleme yapılmadı).
- `src/data/dictionaries.json` içinde Jonty Yamisha sözlüklerinde `2018`/`2023` yılları yer alırken `public/data/dictionaries.json` içinde bu yıllar bağımsız doğrulanmadığı için `REVIEW` bırakıldı (`auditDictionariesRegistry().reviewCount === 14`).
- `0.Ady-Ady_AIG.json` (`Hatanov, A.` vs `AIG`), `29.Tur-Ady_Teshu.json` (`Çelikkıran, M.` vs `Tharkaho, Teshu Hasan`), `30.Ady-Rus_ThreeVolumes.json` (`1991` vs `2011`) gibi ikincil `displayName` bibliyografik farkları raporlandı, kanıtsız değiştirilmedi.
- `18.Kbd-Ru&En.json`: gömülü başlık `fromLang: Kbd, toLang: En`, katalog `kbd->ru` (çok dilli RU&EN sözlük; değiştirilmedi, raporlandı).

## 6. Destekleyici Kod Güncellemeleri ve Regresyon Testi

- [lexemeProvenanceResolver.ts](file:///d:/projeler/Cerkesce/src/lib/normalizers/lexemeProvenanceResolver.ts): `formatDialectLabel` içine `common/ortak/both -> 'Ortak (COMMON)'` desteği eklendi (`sourceEntryLookup.ts` ile uyumlu).
- [ady_ingestion_pipeline.py](file:///d:/projeler/Cerkesce/scripts/ady_ingestion_pipeline.py): `classify_pure_ady_dicts` içinde `8.Ady-Tur_Huvaj.json` (`ady/kbd`, `COMMON`, `tr`) çift yönlü tekilleştirmesiyle korundu; `AdyPipelineHuvajIndexing102.test.ts` tam `8.231` ADY madde başı sayısını korudu.
- [sourceAccessAndHygiene085.test.ts](file:///d:/projeler/Cerkesce/src/tests/dictionary/sourceAccessAndHygiene085.test.ts): `8.Ady-Tur_Huvaj.json` beklentisi `Ortak (COMMON)` / `ady/kbd->tr` olarak güncellendi.
- [dictionaryCatalogClassification087.test.ts](file:///d:/projeler/Cerkesce/src/tests/dictionary/dictionaryCatalogClassification087.test.ts): 36+1 envanter, 5 kritik dosya, provenance/lookup çözümlemesi ve `auditDictionariesRegistry().reviewCount === 14` için 4 regresyon testi eklendi.

## 7. Doğrulama Sonuçları

| Kontrol | Sonuç | Not |
|---|---|---|
| `npx tsc --noEmit` | **0 hata** | PASS |
| 9 hedefli test dosyası | **9/9 dosya · 39/39 PASS** | `dictionaryCatalogClassification087`, `sourceAccessAndHygiene085`, `SourceProvenanceIntegrity051`, `SourceMetadataIntegrity057`, `SourceMetadataAndDocLinks`, `FinalClosure067_070`, `LexemeSourceProvenance041`, `AdyPipelineHuvajIndexing102`, `KaynaklarMorphemeSources` |
| `npm run validate:data` | **57/57 PASS** | Kanonik veri bütünlüğü korundu |
| `npm run test:cert` | **23/23 dosya · 103/103 PASS** | PASS |
| Tam Vitest (`npx vitest run`) | **289/291 dosya · 1.670/1.672 test PASS (2 FAIL)** | `SearchCacheConsistency047.test.ts`: paralel CPU yükünde `124.86ms` (tekil koşuda **3/3 PASS**). `shareCopy084.test.ts` Test 14: dokunulmayan [PaylasimGorseliModal.tsx](file:///d:/projeler/Cerkesce/src/components/dictionary/PaylasimGorseliModal.tsx) (`max-h-`/`min-h-`) kaynaklı FAIL |
| `npm run build` | **65/65 statik sayfa PASS** | Turbopack üretim derlemesi temiz |

## 8. Commit Haritası, Push Kararı ve Bütünlük

- **Kod + Katalog + Test:** `cb2d69db2adb315581e7afeb08d65520543a3a82` (parent: `74487e92c2da0b5b43eedb49ff898e2da09fc1c8`) — `fix(catalog): classify public/data dictionaries by true ADY/KBD/COMMON content` (`7` dosya)
- **Rapor:** *(bu rapor commit'i)* (parent: `cb2d69db2adb315581e7afeb08d65520543a3a82`)
- **Push kararı:** **PUSH YAPILMADI** (`origin/main = 0f1a46aa`). Güvenli test kapılarından `shareCopy084.test.ts` Test 14 (dokunulmayan `PaylasimGorseliModal.tsx` kaynaklı) başarısız olduğu için push yapılmamıştır.
- **Kanonik JSON SHA-256:** 6/6 dosya bayt düzeyinde değişmedi; `v1.0.0-data-certified` → `26757bbe3caf11bd5774400e226c9e9852c3a6ce` değişmedi.
