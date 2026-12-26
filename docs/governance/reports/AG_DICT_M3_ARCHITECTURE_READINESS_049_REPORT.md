# AG-DICT-M3-ARCHITECTURE-READINESS-049 — M3 V1/V2 Mimari Karar Hazırlığı Raporu

**Tarih:** 2026-12-26
**İş Paketi:** `WP 049` (`AG-DICT-CONSOLIDATED-042-049`)
**Mod:** **STRICT READ-ONLY ARCHITECTURAL ASSESSMENT** (sıfır kod/JSON değişikliği)
**Bağlayıcı Hüküm:** **M3 CANLI ENTEGRASYONU = `NO-GO`** · V1 emekliye ayrılmadı · V2 canlı sisteme bağlanmadı · `VerbPrefixDecompiler` etkinleştirilmedi

---

## 1. Canlı Kod ve Envanter Doğrulamaları

| Bileşen | Canlı Durum | Risk / Kanıt |
|---|---|---|
| `src/` içinde `morphemes_v2` tüketimi | **0 çalışma zamanı tüketicisi** | Yalnızca test dosyasında referans var (`KaynaklarMorphemeSources.test.ts` vb.) |
| `src/domain/linguistic/InflectionHandler.ts` | **HIGH RISK #1** | `this.morphemes.get(mid)` eksik ID'yi **sessizce atlıyor** (`projectConfirmedToV1Adapter` olmadan 11 V2-only ID kaybolur) |
| `scripts/build_morphemes_v2.mjs` | **HIGH RISK #2** | V1→V2 üreteci güncel kürasyonlu `morphemes_v2.json` dosyasını (`387` kayıt) üzerine yazma riski taşıyor |
| `scripts/validate-linguistic.mjs` | **0 V2 kontrolü** | Kanonik `validate:data` kapısı `morphemes_v2.json`'ı henüz doğrulamıyor |
| `scripts/sync-satellite-indexes.mjs:205,231` | **V1 yazıcı aktif** | V1 `morphemes.json` dosyasını okuyup yazmaya devam ediyor (dondurma teknik olarak zorlanmıyor) |
| `src/domain/morphology/LemmaBuilderV2.ts:401,501` | **Çifte parser** | Yerel `MorphemeParser` canlı zincirde duruyor |
| `src/domain/morphology/VerbPrefixDecompiler.ts` | **0 V2 bağlantısı** | Etkinleştirilmedi |
| `derivation.morphemeIds` canlı durum | **16 lexeme** (`15 ADY + 1 KBD`) | `invalidDerivationLinks: 0`, `brokenMorphemeRefs: 0` (tümü V1+V2 uyumlu, `CONFIRMED`) |
| M3 V1 / V2 SHA-256 | **Değişmedi** | V1: `A5F976FD...` (`373`) · V2: `6199BC1C...` (`387`: `372 CONFIRMED · 14 PROPOSED · 1 HOLD`) |

---

## 2. Zorunlu 5 Mimari Sorunun Yanıtları

1. **V1 emekliliği için hangi teknik koşullar eksik?**
   - `14 PROPOSED` kimliğin ve `R-GE` (`HOLD`) kaydının uzman kararıyla sonuçlandırılması.
   - `scripts/validate-linguistic.mjs` içine tam V2 şema, kimlik ve referans kapılarının eklenmesi.
   - `InflectionHandler.ts` gibi V1-only tüketicilere `projectConfirmedToV1Adapter` entegrasyonu ve sessiz düşürme yasağının uygulanması.
   - `scripts/sync-satellite-indexes.mjs` V1 yazma yolunun dondurulması veya V2'ye taşınması.
   - ~14+ V1 okuyan Vitest dosyasının V2 uyumlu geçişi.

2. **Hangi tüketiciler V1'e bağımlı?**
   - `storage/ag_dict_m3_consumer_contract_030/m3_v1_v2_consumers.csv` envanterindeki **39** tüketici (`33 LOW`, `4 MEDIUM`, `2 HIGH`).
   - Başlıca aktif V1 bağımlıları: `src/domain/linguistic/InflectionHandler.ts` (**HIGH**), `scripts/build_morphemes_v2.mjs` (**HIGH**), `scripts/sync-satellite-indexes.mjs:205,231`, `IndependentAdyExpansion*.test.ts` ve diğer V1 JSON okuyan test paketleri.

3. **V2 geçişi hangi veri kaybı veya uyumluluk risklerini taşıyor?**
   - **Sessiz ID kaybı:** `V2_ONLY` durumundaki **11+4** (`M-MY-NEG`, `M-SHWO-2PL-ADY`, `M-MA-3SG-ADY`, `M-FE-BEN-ADY` vb.) ID'nin adaptörsüz V1 tüketicilerce sessizce düşürülmesi.
   - **Kürasyon ezme riski:** `scripts/build_morphemes_v2.mjs` yeniden çalıştırılırsa `UNBLOCK-028` ve `031` kürasyonlu rollerinin silinmesi.
   - **Lehçe sızıntısı riski:** `kabardian` (`190`) morfemlerinin `ADY` kayıtlarına yanlışlıkla uygulanması.
   - **Rol belirsizliği:** `371/373` eski kayıtta `role: unclassified` yoğunluğu nedeniyle canlı parser sınıflandırma değerinin sınırlı kalması.

4. **M3 canlı entegrasyonunu engelleyen sorunlar nelerdir?**
   - AÇIK insan kararları (`14 PROPOSED`, `1 HOLD [R-GE]`, `5` rol/alomorf REVIEW, `38` kaynakta PDF sayfa doğrulamasının `claimed` olması).
   - Altyapı eksikleri (`validate:data` V2 körlüğü, çifte `MorphemeParser` [`LemmaBuilderV2.ts:401`], V1 yazıcının aktifliği).
   - ÖNCE/SONRA morfolojik eşdeğerlik referans paketinin henüz üretilmemiş olması.

5. **Hangi testler ve sözleşmeler tamamlanmadan geçiş yapılamaz?**
   - Mevcut testler yeşil (`MorphemeV2.contract`, `MorphemeV2.idContract`, `MorphemeV2.curation027`, `MorphemeV2.adyEvidence031`, `MorphemeReferenceContract030` — **5/5 dosya PASS**).
   - Eksik önkoşul kapıları: (a) `validate:data` V2 şema/referans testleri, (b) `InflectionHandler` V2-only adaptör regresyon testi, (c) ÖNCE/SONRA canlı morfolojik eşdeğerlik test paketi, (d) `MORPHOLOGY_SCOPE_FREEZE.md` Mimar istisnası ve ayrı M3 tasarım belgesi onayı.

---

## 3. Kesin Karar

- M3 V1 (`morphemes.json`, `373`) **emekliye ayrılmayacaktır**.
- M3 V2 (`morphemes_v2.json`, `387`) **canlı sisteme bağlanmayacaktır**.
- `VerbPrefixDecompiler` **etkinleştirilmeyecektir**.
- M3 canlı entegrasyonu: **`NO-GO`**.
