# AG-DICT-M3-CONSUMER-SAFETY-050 — M3 Tüketici Güvenliği ve Builder Koruması Raporu

**Tarih:** 2026-12-26
**Görev:** `AG-DICT-GRAPH-M3-RESOLUTION-050` / **İş Paketi B**
**Durum:** **CLOSED — İKİ HIGH RİSK GİDERİLDİ**
**M3 V1 Freeze (`morphemes.json`, 373):** Değiştirilmedi (`A5F976FDAD550AAC1B31102B2582451C554CEC08FA36696A344F7A094BEB9B3C`)
**M3 V2 (`morphemes_v2.json`, 387):** Değiştirilmedi (`6199BC1CA2B35E3C2DFC6A82934DAA2EB2B55F2376E1381FEB60737A00DCD277`)
**M3 Canlı Entegrasyonu:** **NO-GO** (kesin olarak korundu)

---

## 1. İki HIGH Riskin Önce / Sonra Karşılaştırması

| Risk | Dosya | Önce (WP 049) | Sonra (WP B / 050) |
|---|---|---|---|
| **HIGH #1** | `src/domain/linguistic/InflectionHandler.ts` | `this.morphemes.get(mid)` eksik/V2-only kimlikleri **sessizce atlıyordu**; `PROPOSED`/`HOLD`/`DIALECT_MISMATCH` kontrolü yoktu | Geriye uyumlu opsiyonel `unresolvedMorphemeIds[]` ve `contractIssues[]` eklendi; opsiyonel 4. parametre `referenceRegistry` + `auditMorphemeIds()` + bellek-içi `withV2ReadOnlyAdapter()` eklendi. **`morphemes_v2.json` doğrudan import edilmedi**; KBD/ADY ayrımı ve mevcut V1 canlı davranışı birebir korundu |
| **HIGH #2** | `scripts/build_morphemes_v2.mjs` | Her çalıştırmada mevcut kürasyonlu `morphemes_v2.json` (`387` kayıt) dosyasını **koşulsuz eziyordu** | Varsayılan kip salt-okunur **`DRY_RUN`** (`0` disk yazımı). Mevcut dosyanın üzerine `--write` yapabilmek için **hem** `--allow-overwrite-curated` **hem** mevcut dosya SHA-256'sıyla eşleşen `--expected-existing-sha256=<64-hex>` kilidi zorunlu kılındı; izole test için `--out=<path>` eklendi |

---

## 2. Kalıcı Regresyon Testleri (`src/tests/domain/linguistic/M3ConsumerSafety050.test.ts`)

1. Mevcut V1 `InflectionHandler` çekim davranışı birebir korunur (`form`, `components`, `rule`, `confidence`).
2. Eksik morfem kimliği registry olmadan da `unresolvedMorphemeIds` içinde görünür kılınır.
3. V2-only ADY morfemleri (`M-MY-NEG`, `M-SHWO-2PL-ADY`, `M-MA-3SG-ADY`, `M-FE-BEN-ADY`) V1-only handler üzerinde `V1_CONSUMER_WOULD_DROP_V2_ID` + `unresolvedMorphemeIds` üretir.
4. `PROPOSED` ve `HOLD` (`R-GE`) kimlikleri `PROPOSED_MORPHEME_FORBIDDEN` / `HOLD_MORPHEME_FORBIDDEN` ile engellenir.
5. `kabardian` ↔ `adyghe` lehçe uyumsuzluğu `DIALECT_MISMATCH` üretir ve uygulanmaz.
6. `InflectionHandler.withV2ReadOnlyAdapter` onaylı V2-only morfemi bellek-içinde çözer; kanonik V1 dosyasına dokunmaz.
7. `build_morphemes_v2.mjs` varsayılan `DRY_RUN` kipinde exit `0` verir ve kanonik `morphemes_v2.json` (`387` kayıt) SHA-256 değerini değiştirmez.
8. `--write` modu `--allow-overwrite-curated` eksik, `--expected-existing-sha256` eksik veya SHA-256 yanlışken exit `!= 0` ile engellenir; yalnızca geçici test dosyasında çift kilit doğrulandığında yazar.

---

## 3. Değişen Dosyalar

- `src/domain/linguistic/InflectionHandler.ts`
- `scripts/build_morphemes_v2.mjs`
- `src/tests/domain/linguistic/M3ConsumerSafety050.test.ts`
- `docs/governance/reports/AG_DICT_M3_CONSUMER_SAFETY_050_REPORT.md`
