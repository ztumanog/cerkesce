# GÖREV 127 — Kalan Sözlük Verileri ve Teknik Borçlar Nihai Raporu (`AG_DICT_127_FINAL_REPORT.md`)

**Tarih:** 2026-12-28
**Depo / Dal:** `D:\projeler\Cerkesce` (`ztumanog/cerkesce`, `main`)
**Başlangıç HEAD:** `27fe2f36c128437d20c664ba9f7c74e2c862009c`
**Sertifikalı etiket:** `v1.0.0-data-certified` → `26757bbe3caf11bd5774400e226c9e9852c3a6ce` (değişmedi)
**Kapsam dışı / Dokunulmayan:** Root–Family normalizasyonu, M3 morfem sınıflandırması (`NO-GO` korundu), Claude 121 (`output/p2_121/`), diğer oturumlara ait çalışma ağacı dosyaları.

---

## 1. Özet Metrik Tablosu

| Alan | Başlangıç | Uygulanan / Düzeltilen | Kalan | Durum |
|---|---:|---:|---:|---|
| Concept EN (`concepts.json`) | `3.919` boş (`13.963` dolu) | **`+2.685`** (`E3: 1.249 · E2: 1.277 · E1: 159`) | **`1.234`** boş (`16.648` dolu) | **`IMPROVED`** |
| Concept AR (`concepts.json`) | `4.478` boş (`13.404` dolu) | **`+2.051`** (`A3: 1.608 · A2: 233 · A1: 210`) | **`2.427`** boş (`15.455` dolu) | **`IMPROVED`** |
| RU `: см.` güdükleri (`lexemes.json`) | `65` güdük | **`22`** anlam doğrulamalı onarım | `43` HOLD (anlam uyuşmazlığı / kaynaksız) | **`PARTIAL_FIXED`** |
| Root IPA (`roots.json`) | `117` boş | **`+8`** bileşik/ikili/vurgulu Kiril kök | **`109`** boş (`90 R-LOAN-*` + `19` Latin) | **`IMPROVED_WITH_HOLD`** |
| Root Meaning (`R-FYKH`, `R-UUTS1`, `R-PYL1E`) | `3` boş | `0` (kaynaksız/türemiş) | `3` | **`HOLD`** |
| ADY Harvest (121 koordinasyonu) | `storage/locks` boş | `0` çakışma / müdahale | 121 tamamlanmadı (bağımsız ilerliyor) | **`COORDINATED_SAFE`** |
| ESLint 9 (`eslint.config.mjs`) | Yapılandırma yok | `FlatCompat` + `next/core-web-vitals` eklendi | `next/typescript` (bundled `@typescript-eslint@6.15.0` ESLint 8 sınırı) | **`CONFIGURED`** |
| Eski yazıcı betikleri (`scripts/`) | `41` tespit | Tamamı sınıflandırıldı (`legacy_scripts_audit.csv`) | `34` tarihsel tekil migration | **`AUDITED`** |
| Büyük JSON (`lexemes.json`) | `78,47 MiB` | Node.js performans ölçümü yapıldı | Tek dosya korundu (NO-SHARD / NO-LFS) | **`BENCHMARKED_KEEP`** |

---

## 2. Aşama Detayları

### A. Concept EN/AR Kurtarma (`concepts.json`)
- **Türkçe kopya yasağı:** Her EN aday `tr` alanıyla birebir eşleşmeden arındırıldı; her AR adayda Arap alfabesi zorunlu tutuldu, Latin/Kiril yasaklandı.
- **Doğrulama:** `20/20` rastgele EN ve `20/20` rastgele AR örneği denetlendi.
- **Kalan `HOLD`:** `1.234` EN ve `2.427` AR (yeni bağımsız çok dilli kaynak gerektirir).

### B. Çeviri HOLD (`RU ': см.'` Güdükleri — `lexemes.json`)
- `65` `: см.` güdüğünün `31`'i yerel sözlüklerde başlık eşleşmesi verdi; insan gözüyle yapılan anlam denetiminde `8` eşsesli/uyuşmaz (`L-PSEKHUP1E`, `L-K1UE-IMP`, `L-SHXE`, `L-UEIM`, `L-KBD-01912`, `L-KBD-03488`, `L-KBD-03726`, `L-KBD-05585`) ve `1` kaynak yazım hatalı (`L-KBD-05011` `жерту`) kayıt `HOLD` bırakıldı.
- Kalan **`22`** temiz, anlam uyumlu Rusça karşılık yalnızca `translations.ru` alanına uygulandı (eski üst düzey alanlar korundu).

### C. Root IPA ve Meaning (`roots.json`)
- **`8` bileşik/ikili/vurgulu Kiril kök** kullanıcının onayladığı `BASE_IPA_MAP` ile dolduruldu (`0` Kiril karakteri):
  - `R-BEUBAU` (`бэу/бау`) → `/baw/ / /baːw/`
  - `R-MYZHYQH` (`мыˈжьыкъ`) → `/məˈʑəq/`
  - `R-ZHESHX` (`жьэ+шх`) → `/ʑa+ʃx/`
  - `R-ZHELH` (`жьэ+лъ`) → `/ʑa+ɬ/`
  - `R-ZHEPLH` (`жьэ+плъ`) → `/ʑa+pɬ/`
  - `R-BGHESHCH` (`бгъэ+щӀ`) → `/bʁa+ɕʼ/`
  - `R-BEDZU` (`бэдз+у`) → `/badz+w/`
  - `R-GUPSYS` (`гу+псыс`) → `/ɡʷ+psəs/`
- **`3` boş `primaryMeaning` (`R-FYKH`, `R-UUTS1`, `R-PYL1E`):** `circassian_corpus.db` taramasında `adigebze-ber-hikmet` (s.186/250/319) `фыхь` biçiminin bağımsız yalın kök değil `фын + -хь` türevi olduğunu gösterdi; `уцӀ` ve `пылӀэ` için `0` bağımsız kök tanıklığı bulundu. Üç kayıt da **`HOLD`** bırakıldı (`DataQualityP2117` #4 korundu).

### D. Teknik Borçlar
1. **ESLint v9 (`eslint.config.mjs`):**
   - `eslint-config-next@15.5.29` içinde gömülü `@typescript-eslint/eslint-plugin@6.15.0` ESLint 8 API'si (`context.getScope`, `allowShortCircuit`) kullandığından `next/typescript` yerine ESLint 9 uyumlu `next/core-web-vitals` etkinleştirildi (yeni paket kurulmadı; TypeScript denetimi `npx tsc --noEmit` ile 0 hata olarak sürdürülmektedir).
   - `src/` + `app/` genelinde **`814` dosya** çökmeden tarandı (`14` `react/no-unescaped-entities` + `14` mevcut hook/`img` uyarısı `warn` olarak görünür; `npm run lint` temiz çıkış `0` verir). Gelecekte `eslint-config-next@16` yükseltmesiyle `next/typescript` düz kuralları açılabilir.
2. **41 Yazıcı Betiği Denetimi (`output/AG_DICT_127/legacy_scripts_audit.csv`):**
   - `SAFE_118_LOCKED`: `1` (`ady_ingestion_pipeline.py`)
   - `ACTIVE_READ_OR_REPORT`: `2` (`report-governance.mjs`, `validate-linguistic.mjs`)
   - `DERIVED_ARTIFACT_BUILDER`: `4` (`build-gunun-kelimeleri.mjs`, `build_cefr_uimap.mjs`, `build_morphemes_v2.mjs`, `build_taxonomy_v2_uimap.mjs`)
   - `HISTORICAL_ONE_OFF_MIGRATION`: `34` (dokunulmadı).
3. **Büyük JSON Performans Ölçümü (`lexemes.json`, `78,47 MiB`):**
   - Disk okuma: **`43,6 ms`** · `JSON.parse`: **`837,2 ms`** · `Map` indeks kurulumu: **`32,3 ms`** · `10.000` sıcak sorgu: **`0,609 ms`** · RSS artışı: `424,9 MiB`.
   - **Karar:** `KEEP SINGLE FILE` (parçalama veya Git LFS uygulanmadı; sub-second soğuk başlangıç ve sub-mikrosaniye sıcak önbellek erişimi korunuyor).

### E. Claude 121 Koordinasyonu
- `storage/locks` tüm görev boyunca boş doğrulandı; `output/p2_121` dosyalarına ve diğer oturumların kirli dosyalarına müdahale edilmedi.

---

## 3. Commit Haritası ve Geri Dönüş Noktaları

| Sıra | Kapsam | Commit SHA | Geri Dönüş (Parent) |
|---:|---|---|---|
| 1 | `concepts_en` (`+2.685` EN) | `74b3480ed2e3ea57daf4218c397fdbe7ccdf9b2a` | `27fe2f36c128437d20c664ba9f7c74e2c862009c` |
| 2 | `concepts_ar` (`+2.051` AR) | `aceca246ce7b8a3bd142102a79a4eed5d3ce1cdb` | `74b3480ed2e3ea57daf4218c397fdbe7ccdf9b2a` |
| 3 | `ru_stubs` (`+22` RU) | `4f89998baf0d110f4ea01314a5d633f1cb09b3ff` | `aceca246ce7b8a3bd142102a79a4eed5d3ce1cdb` |
| 4 | `root_ipa_8` (`+8` Root IPA) | `774b8174d4b4d67ac481c9e614039925be2a7873` | `4f89998baf0d110f4ea01314a5d633f1cb09b3ff` |
| 5 | ESLint 9 (`eslint.config.mjs`) | `df61a4a444c23cc191cabf4e9ecb2c6216766f3c` | `774b8174d4b4d67ac481c9e614039925be2a7873` |
| 6 | Kapanış raporu, `FinalTechDebt127.test.ts` ve `admin-reports` | *kapanış yanıtında bildirilir* | `df61a4a444c23cc191cabf4e9ecb2c6216766f3c` |
