# AG-DICT-MASTER-COMPLETION-050-060 — WP 059: M3 V1→V2 Geçiş Hazırlığı (Mimari Plan)

**Tarih:** 2026-12-26
**Mod:** READ-ONLY ARCHITECTURAL READINESS PLAN
**Bağlayıcı Hüküm:** **M3 Canlı Entegrasyon = `NO-GO`**

## 1. Bağlayıcı Kısıtlar (Korundu)

- `public/data/linguistic/morphemes.json` (V1, `373` kayıt, SHA-256 `A5F976FD...`) **emekli edilmemiştir** ve dondurulmuş durumdadır.
- `public/data/linguistic/morphemes_v2.json` (V2, `387` kayıt: `372 CONFIRMED · 14 PROPOSED · 1 HOLD [R-GE]`, SHA-256 `6199BC1C...`) **canlı çalışma zamanına bağlanmamıştır**.
- `VerbPrefixDecompiler` canlı akışta **etkinleştirilmemiştir**.
- `9.451` `HIGH` aday kümesi kanonik `lexemes.json` verisine **toplu uygulanmamıştır**.

## 2. WP 050 / WP 051 / WP 057 ile Kapatılan Riskler

| Risk / Alan | 049 Durumu | Güncel Durum (WP 059) | Kanıt |
|---|---|---|---|
| `InflectionHandler` V2-only ID sessiz düşürme (`HIGH`) | AÇIK | **KAPATILDI (guard hazır)** | WP 050 (`5f1a2376`): `unresolvedMorphemeIds`, `contractIssues`, `auditMorphemeIds()`, `withV2ReadOnlyAdapter()` + 8 regresyon testi |
| `scripts/build_morphemes_v2.mjs` küratörlü V2 üzerine yazma (`HIGH`) | AÇIK | **KAPATILDI (yazım korumalı)** | WP 050 (`5f1a2376`): varsayılan `DRY_RUN`, `--write` için `--allow-overwrite-curated` + `--expected-existing-sha256` zorunlu |
| Canlı `lexemes.json` `derivation.morphemeIds` / `rootIds` bütünlüğü | Tekil denetim | **KALICI KORUMADA** | WP 051 (`e927b950`): `M3DerivationIntegrity051.test.ts` (6/6 PASS: 0 kırık, 0 `PROPOSED`/`HOLD`, 0 lehçe uyumsuzluğu) |
| M3 güvenlik görünürlüğü | Raporlarda dağınık | **PANELDE İZLENİYOR** | WP 057 (`44620aa5`): Data Health V3 `m3SafetyStatus` (`NO-GO`, V1/V2 delta `14`, kalkan bayrakları) |

## 3. Gelecekteki Olası `GO` Kararı İçin Kalan Zorunlu Engeller

1. **`14 PROPOSED` kayıt için uzman onayı:** `R-DZHY`, `R-KHET`, `R-ARY`, `R-SYD`, `R-ARA`, `R-EZY`, `R-SER`, `R-ZYR`, `R-AUE`, `R-SI`, `R-UI`, `R-ZI`, `R-DI`, `R-SHU` kimlikleri onaylanmadan `CONFIRMED` yapılamaz.
2. **`R-GE` (`HOLD`) çözümlemesi:** `M-GA` veya `M-GE` ile otomatik birleştirme yasaktır; uzman kararı gerektirir.
3. **`14` V2-only `CONFIRMED` ID uyumluluk penceresi:** Tüketiciler `withV2ReadOnlyAdapter` üzerinden V1/V2 paralel koşu kabulünden geçirilmelidir.
4. **`VerbPrefixDecompiler` çevrimdışı kabulü:** ADY/KBD ayrılmış örneklemde yanlış pozitif eşiği ve `rootId` gerileme kontrolü geçmelidir.
5. **`9.451` `HIGH` adayın seçmeli doğrulaması:** Toplu uygulama yasaktır; partili, kaynak kanıtlı ve geri alınabilir protokol gerekir.
6. **`112` ADY morfoloji `REVIEW` ve `40` M3 inceleme defteri:** Yeni bağımsız ADY akademik kaynağı/uzman kararı olmadan kanonik bağlama yapılmaz.

## 4. Aşamalı Geçiş Yol Haritası (İleriki Fazlar İçin)

| Aşama | Kapsam | Çıkış Kriteri | Durum |
|---|---|---|---|
| Faz 0 (Tamamlandı) | Referans sözleşmesi + tüketici güvenlik kalkanı + kalıcı test | WP 050, 051, 057 PASS | **TAMAMLANDI** |
| Faz 1 | Uzman kurulu: `14 PROPOSED` + `R-GE` (`HOLD`) karara bağlama | `0 PROPOSED`, `0` çözülmemiş `HOLD` | **BEKLİYOR** |
| Faz 2 | Salt-okunur V2 gölge modu (`withV2ReadOnlyAdapter` + metrik toplama) | `0` sessiz düşürme, `0` lehçe sapması | **BEKLİYOR** |
| Faz 3 | `VerbPrefixDecompiler` çevrimdışı benchmark & küçük partili ADY/KBD pilot | Baş Mimar yazılı `GO` | **NO-GO** |
| Faz 4 | Kontrollü V1 emeklilik penceresi ve dokümantasyon | Tam Vitest + Cert + Build + yeni sürüm etiketi | **NO-GO** |
