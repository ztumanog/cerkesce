# AG-DICT-AMALTUS-V2-INTEGRATION-109 — Beş Morfemin Kontrollü V2 Entegrasyonu Raporu

**Tarih:** 2026-12-27
**Başlangıç HEAD:** `db87b6b4b18a0f7187930ff2220a39ced9d340b8` (`HEAD == origin/main`)
**M3 Canlı Entegrasyon:** **`NO-GO`** (kesinlikle korundu)
**Sertifikalı Etiket:** `v1.0.0-data-certified` → `26757bbe3caf11bd5774400e226c9e9852c3a6ce` (korundu)
**Tip Sözleşmesi Notu:** Görev emrinde geçen `src/types/MorphemeV2.ts` mevcut değildir; gerçek MSD-1.1 tip sözleşmesi [`src/domain/linguistic/MorphemeV2.ts`](../../../src/domain/linguistic/MorphemeV2.ts) konumundadır.

---

## 1. Özet ve Mimari Karar

- Kanonik [`public/data/linguistic/morphemes_v2.json`](../../../public/data/linguistic/morphemes_v2.json) MSD-1.1 `ProposedMorphemeV2` kayıtlarını (`idStatus: "PROPOSED"`, `id: null`, `expertApproval: "PENDING"`) yerel olarak desteklemektedir; şema gevşetilmemiştir.
- [`src/domain/linguistic/MorphemeReferenceContract.ts`](../../../src/domain/linguistic/MorphemeReferenceContract.ts) `PROPOSED` kayıtları `proposedByKey` içinde tutarak canlı türetimde **`PROPOSED_MORPHEME_FORBIDDEN`** ile engeller; `lexemes.json` (`48.729`) içinde bu 5 ID'ye referans sayısı **`0`**'dır.
- Bu nedenle 5 kayıt ayrı staging dosyasına düşmeden, doğrudan `morphemes_v2.json` sonuna **`PROPOSED` / `PENDING`** olarak eklenmiştir (**hiçbiri `CONFIRMED` işaretlenmedi**, **`ipa` tahmin edilmedi**, **`""`** korundu).

### Önce / Sonra V2 Envanter Sayıları

| Gösterge | Önce (`db87b6b4`) | Sonra (`109`) | Fark |
|---|---:|---:|---:|
| `morphemes_v2.json` toplam | `435` | **`440`** | `+5` |
| `CONFIRMED` | `433` | `433` | `0` |
| `PROPOSED` (`PENDING`) | `1` (`R-SHU`) | **`6`** (`R-SHU` + 5 yeni) | `+5` |
| `HOLD` | `1` (`R-GE`) | `1` (`R-GE`) | `0` |
| `morphemes.json` (V1, dondurulmuş) | `373` | `373` | `0` |
| `v1V2DeltaCount` (`data-health.json`) | `62` | **`67`** | `+5` |
| `morpheme_sources.json` yeni `pageEvidence` | — | `+14` | `+14` |

---

## 2. Entegre Edilen Beş Kayıt (`PROPOSED` / `PENDING`)

Karar tablosu: [`AG_DICT_AMALTUS_109_INTEGRATION_DECISIONS.csv`](AG_DICT_AMALTUS_109_INTEGRATION_DECISIONS.csv) (`5` satır, `16` sütun, `bad=0`).

| # | `proposedId` | Biçim | Rol / Konum | Lehçe | `idStatus` / `id` / `expertApproval` | `ipa` | Bileşen | Doğrulanan Kaynak Kanıtları (`pageEvidence` çift yönlü) |
|---:|---|---|---|---|---|---|---|---|
| 1 | `M-GHEY` | `-гъей` | `derivational` / `suffix` | `kabardian` | `PROPOSED` / `null` / `PENDING` | `""` | — | `AMALTUS_MORF: гъей` (`verified_entry`); `KUMAKHOV_1989: gl1 s. 71 (PDF s. 62)` (`verified_page`); `URUSOV_1980: dizin s. 245` (`verified_entry`) |
| 2 | `M-XXE` | `-ххэ` | `inflectional` / `suffix` | `kabardian` | `PROPOSED` / `null` / `PENDING` | `""` | — | `AMALTUS_MORF: ххэ` (`verified_entry`); `URUSOV_1980: s. 270-271 (PDF s. 136)` (`verified_page`); `YAKOVLEV_1948: s. 301` (`verified_page`) |
| 3 | `M-VEKH` | `-вэх` | `derivational` / `suffix` | `kabardian` | `PROPOSED` / `null` / `PENDING` | `""` | — | `AMALTUS_MORF: вэх` (`verified_entry`); `URUSOV_1980: dizin s. 267; gövde PDF s. 134-135` (`verified_entry`) |
| 4 | `M-ZEGUY` | `зэгуэ-` | `compound_prefix` / `prefix` | `kabardian` | `PROPOSED` / `null` / `PENDING` | `""` | `["M-ZA", "M-GUE"]` | `AMALTUS_MORF: зэгуы` (`verified_entry`); `URUSOV_1980: s. 216-217 (PDF s. 109)` (`verified_page`); `KCHYA_2VOL: s. 258 (PDF s. 276)` (`verified_page`) |
| 5 | `M-RIZE` | `-ризэ` | `derivational` / `suffix` | `kabardian` | `PROPOSED` / `null` / `PENDING` | `""` | — | `AMALTUS_MORF: ризэ` (`verified_entry`); `URUSOV_1980: s. 308-309 (PDF s. 155)` (`verified_page`); `KCHYA_2VOL: s. 251 (PDF s. 269)` (`verified_page`) |

**Kapsam Dışı (kesinlikle işlenmedi):** `M-GHYM` (`-гъым`), `EK17`'nin 2 yeni adayı (`M-1ER`, `M-ZE3`), mevcut `37` Amaltus morfemi, `roots.json`, `lexemes.json`, `concepts.json`, `word_families.json`, `families.json`, `morphemes.json`, sözlük katalogları, `108` çeviri sözleşmesi ve Claude `106` Harvest adayları.

---

## 3. Şema, Test ve Build Sonuçları

| Kapı | Sonuç |
|---|---|
| `npm run validate:data` | **`57/57 PASS`** (`48.729` lexeme, `4.671` kök, `7.949` WF) |
| `npx tsc --noEmit` | **`0 hata`** |
| `npm run test:cert -- --maxWorkers=2` | **`23/23 dosya · 103/103 PASS`** (`14,91 sn`) |
| `npx vitest run --maxWorkers=2` (tek temiz koşu) | **`302/302 dosya · 1.713/1.713 PASS`** (`222,46 sn`) |
| `npm run build` (Next.js 16.4.6 Turbopack) | **`65/65` sayfa PASS** |
| `git diff --check` | **`0 hata`** |
| Hijyen (`AG_DICT_AMALTUS_109_*`) | `CSV bad=0`, `REAL_PRIVACY_LEAKS=0`, `TRAILING_WS=0` |

### Önceki Taban Test Senkronizasyonu Notu
- V2 `PROPOSED` sayısının `1 → 6` (`435 → 440`) olması nedeniyle `6` tarihsel V2 taban testi tam eşitlikle güncellenmiştir (`M3ConsumerSafety050.test.ts`, `MorphemeV2.adyEvidence031.test.ts`, `MorphemeV2.adyMorpheme101.test.ts`, `MorphemeV2.amaltusImport099.test.ts`, `MorphemeV2.decision092.test.ts`, `MorphemeV2.decision093.test.ts`).
- Ayrıca `105` (`AG-DICT-HARVEST-ENRICHMENT-105`) sonrasında güncellenmeden kalmış **`2`** önceden mevcut çeviri taban eşiği ([`src/tests/governance/DataQuality090.test.ts`](../../../src/tests/governance/DataQuality090.test.ts): `ruEmpty: 615 → 609`, `arEmpty: 1842 → 1763`) tam Vitest koşusunun temiz geçmesi için plan onayıyla gerçek kanonik değerlere eşitlenmiştir.
- Yeni regresyon paketi: [`src/tests/domain/linguistic/MorphemeV2.amaltusIntegration109.test.ts`](../../../src/tests/domain/linguistic/MorphemeV2.amaltusIntegration109.test.ts) (`5/5 PASS`).

---

## 4. SHA-256 Karşılaştırması (`10` Korumalı Dosya)

| Dosya | Önce | Sonra | Durum |
|---|---|---|---|
| `public/data/linguistic/lexemes.json` | `12C7867518FB83A30260D16A93B8AFB859C9E5F41F386C49DF9C5B1DC5087D6A` | aynı | `UNCHANGED` |
| `public/data/linguistic/roots.json` | `4A19F755A617994B7AC7F6260C5F7A60AD93F2795B8E3329FF3474ECD1B41023` | aynı | `UNCHANGED` |
| `public/data/linguistic/word_families.json` | `E168D057547B88F7895908C150A0ED811585C96691BB805622318E5E8622ABFC` | aynı | `UNCHANGED` |
| `public/data/linguistic/families.json` | `F050922AB1FBFBFA819193B950E370D37C6456CCD3CEB81A7B476A609B8DBC90` | aynı | `UNCHANGED` |
| `public/data/linguistic/concepts.json` | `F70E08BAD7E69E43EF1B26E79016E8FDECDE61DA1E65E15F4B3A667679ADB03C` | aynı | `UNCHANGED` |
| `public/data/linguistic/morphemes.json` | `A5F976FDAD550AAC1B31102B2582451C554CEC08FA36696A344F7A094BEB9B3C` | aynı | `UNCHANGED` |
| `public/data/dictionaries.json` | `02BFE9691896B1E80FE6E0AAD8C6A50684D92078938F18287D6B256DC853C8AC` | aynı | `UNCHANGED` |
| `src/data/dictionaries.json` | `D0DBA40FA9A057C25DDE640AA1E52615C7AFACD1F32B826B69FD0C06F638B8A6` | aynı | `UNCHANGED` |
| `public/data/linguistic/morphemes_v2.json` | `AE8B8C3C2E35620E22BBF86806C4A0F0126537E109D1D516AFAC93BACB9C218B` | `84D0779D82013287B5E6806CF44D730910388185B2D08340027BCC5F33BEF3DE` | `CHANGED (expected: +5 PROPOSED)` |
| `public/data/linguistic/morpheme_sources.json` | `70B8CBC5EBF3CEAFE8853C51B6679082CC74D4C616AE71AA3D14875A7F2DC322` | `D849D7BCF568881ADB1A36CA7893FE1AE8CCAD3F572270D1680B9DB2C38D9239` | `CHANGED (expected: +14 pageEvidence)` |

---

## 5. Değiştirilen ve Eklenen Dosyalar (`109` Kapsamı)

- Veri: `public/data/linguistic/morphemes_v2.json` (`+307/-0`), `public/data/linguistic/morpheme_sources.json` (`+98/-0`)
- Yönetişim raporları (`npm run report:governance`): `public/admin-reports/data-health.json`, `concepts-audit.json`, `dialect-audit.json`, `health.json`, `pos-audit.json`, `roots-audit.json`, `translations-audit.json`
- Testler: `src/tests/domain/linguistic/MorphemeV2.amaltusIntegration109.test.ts` (yeni), `M3ConsumerSafety050.test.ts`, `MorphemeV2.adyEvidence031.test.ts`, `MorphemeV2.adyMorpheme101.test.ts`, `MorphemeV2.amaltusImport099.test.ts`, `MorphemeV2.decision092.test.ts`, `MorphemeV2.decision093.test.ts`, `src/tests/governance/DataQuality090.test.ts`
- Belgeler: `docs/governance/reports/AG_DICT_AMALTUS_109_INTEGRATION_DECISIONS.csv` (yeni), `docs/governance/reports/AG_DICT_AMALTUS_109_REPORT.md` (yeni)

Paralel oturum dosyalarına (`src/components/Footer.tsx`, `output/`, `scripts/*`, izlenmeyen `100/102/MSD7` dosyaları) dokunulmamıştır.

---

## 6. Git Teslimatı

- **Commit mesajı:** `feat(morphology): integrate five ProposedMorphemeV2 records (AG-DICT-AMALTUS-V2-INTEGRATION-109)`
- **Dal / Push:** `main` → `origin/main` normal fast-forward push (`force push`, `rebase` ve etiket değişikliği yapılmadı).
- **Kapanış SHA:** Commit SHA aşağıda Git özetinde doğrulanır (`HEAD == origin/main`).
