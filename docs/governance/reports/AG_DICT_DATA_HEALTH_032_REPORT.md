# AG-DICT-DATA-HEALTH-032 — Final Raporu
## Veri Sağlığı Panelinin Kanıt Temelli Veri Yönetişimi Merkezine Dönüştürülmesi

**Durum:** **`CLOSED`** (2026-12-26)
**Önkoşul:** `AG-DICT-ADY-MORPH-EVIDENCE-031` (`CLOSED`, `0f61f8cf5dd838aabd687757540799e4da817aad`)
**Sertifikalı Etiket:** `v1.0.0-data-certified` → `26757bbe3caf11bd5774400e226c9e9852c3a6ce` *(değiştirilmedi)*
**Kanonik Veri Değişikliği:** **0** *(6 kanonik JSON dosyasının SHA-256 değeri byte-for-byte aynı)*
**M3 Canlı Entegrasyonu:** **`NO-GO`** *(korundu)*
**Commit'ler:**
- Commit 1 (`data-health-v2` üretici + TS sözleşmesi + rapor): `4dacbfc87b5a03acf135eecff569329da2b4c88e`
- Commit 2 (`VeriSagligiClient` + `/admin/yonetim/veri-sagligi` + 10 regresyon testi): `2d7b28ab059133fc867e66604e7a0089c7eee8c4`
- Ek Talimat — `ADG` lehçe desteği (`800e52628f91fb0bc7f3d0075886b7db3202fdb8`): Merkezi `LexemeDialect` (`'KBD' | 'ADY' | 'COMMON'`) ve `@/types/dictionary` (`DialectCode = 'west' | 'east' | 'kabardian' | 'adyghe' | string`) içinde `ADG` tanımlı olmadığından ve `lexemes.json`'da `dialect === 'ADG'` kaydı `0` bulunduğundan, `ADG` **bağımsız bir kategori** (`isAliasOfAdy: false`, çift sayım yok) olarak eklendi; rapor kaynağı yüklenemezse **`Veri mevcut değil`** gösterilir.
- Son cilalama — `uniqueOpenDecisionKeys` + M3 V1/V2 ayrım testi: 031 CSV'lerinden dinamik **`25`** tekil açık karar anahtarı üretimi eklendi; `output: 'export'` kullanılmadığı, importların `@/...` üzerinden yapıldığı ve sayfa düzeyinde `metadata` export'u bulunmadığı doğrulandı.

---

## 1. Önceki ve Yeni Panel Farkları

| Özellik | Önceki (`health.json` legacy) | Yeni (`data-health-v2` / 032) |
|---|---|---|
| Rapor kaynağı | Yalnız `public/admin-reports/health.json` | Öncelikli `public/admin-reports/data-health.json` + eksik/geçersizse `health.json` güvenli geri dönüş |
| Üst meta bilgiler | Son rapor tarihi | Son rapor tarihi, **Git commit**, **JSON şema durumu** (`data-health-v2` / legacy / eksik), salt okunur rozeti, `StaleReportBanner` |
| Bölüm A — Yapısal Bütünlük | 3 kontrol (`duplicateIds`, `brokenRootRefs`, `brokenWordFamilyRefs`) | **7 sıfır-hedefli kontrol** (`duplicateLexemeIds`, `brokenRootRefs`, `brokenWordFamilyRefs`, `brokenConceptRefs`, `brokenMorphemeRefs`, `duplicateMorphemeIds`, `invalidDerivationLinks`) + **boş Root/WF ≠ hata** ayrımı |
| Bölüm B — Alan Doluluğu | 5 alan (WF, Root, AR, Concept, Examples) | **8 alan** (+ TR, EN, RU) + IPA özeti; her alanda **`filled` / `absent` (alan yok) / `empty` (boş değer)** ayrımı ve açık payda |
| Bölüm C — Lehçe Bazlı Veri Sağlığı | Yok | Klavye erişilebilir **`ALL` / `ADY` / `ADG` / `KBD` / `COMMON`** sekmeleri (`role="tablist"`, Arrow/Home/End) — **KBD/ADY kayıtları ADG kapsamına kopyalanmaz (çift sayım yok)** |
| Bölüm D — Kanıt ve Doğrulama | Yok | Kaynak/sözlük tanıklığı vs kanonik morfem bağı ayrımı, M3 V2/V1 envanteri (`NO-GO`), 031 ADY morfolojik kanıt özeti (`PROPOSED`/`REVIEW`/`HOLD`), `globalSourceConflictLedger: null → "Veri mevcut değil"` |
| Erişilebilirlik & tema | Temel açık/koyu tema | Mobil uyumlu ızgara, ARIA `tablist`/`tabpanel`/`progressbar`, klavye navigasyonu, açık/koyu tema uyumu |
| Tarayıcı yükü | Sunucuda JSON okur | Sunucuda pre-computed JSON okur; **48.729 lexeme istemcide yeniden hesaplanmaz** |

---

## 2. Lehçe Bazlı Güncel Göstergeler (2026-12-26)

| Lehçe | Lexeme | Kırık Ref | Root Doluluk | WF Doluluk | Concept | TR | EN | RU | AR | Örnek |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| **ALL** | **48.729** | **0** | %85,98 (6.830 yok / 1 boş) | %85,98 (6.832 yok / 1 boş) | %100 | %100 | %98,62 (671 boş) | %98,68 (121 yok / 521 boş) | %92,26 (3.773 yok / 1 boş) | %68,35 (15.320 yok / 105 boş) |
| **ADY** | **9.292** | **0** | **%27,04** (6.779 yok) | **%27,03** (6.780 yok) | %100 | %100 | %92,78 (671 boş) | %94,32 (7 yok / 521 boş) | **%59,45** (3.767 yok / 1 boş) | **%19,31** (7.496 yok / 2 boş) |
| **ADG** | **0** | **0** | %0 | %0 | %0 | %0 | %0 | %0 | %0 | %0 |
| **KBD** | **33.242** | **0** | %99,87 (42 yok) | %99,87 (42 yok) | %100 | %100 | %100 | %99,68 (108 yok) | %99,99 (4 yok) | %77,42 (7.418 yok / 88 boş) |
| **COMMON** | **6.195** | **0** | %99,84 (9 yok / 1 boş) | %99,82 (10 yok / 1 boş) | %100 | %100 | %100 | %99,90 (6 yok) | %99,97 (2 yok) | %93,20 (406 yok / 15 boş) |

> `ALL (48.729) = ADY (9.292) + ADG (0) + KBD (33.242) + COMMON (6.195)` · `otherOrInvalidDialectCount = 0`. `ADG` ayrı kanonik kategori olarak izlenir (`isAliasOfAdy: false`).
> **Başlangıç ekranı değerlerinin korunumu:** `48.729` lexeme, `4.673` root, `7.950` WF, `0` mükerrer ID, `0` kırık root/WF ref, `6.831` boş root, `6.833` boş WF, `3.774` eksik AR, `15.425` eksik örnek — tamamı dinamik olarak korunmuş ve sabit kodlanmamıştır.

---

## 3. Kanıt ve Doğrulama Özeti

- **Kaynak / sözlük tanıklığı (lexeme düzeyi):** `31.959 / 48.729` (**%65,59**); kaynak alanı boş: `16.770`. *Not: sözlük tanıklığı morfolojik doğrulama anlamına gelmez.*
- **Kanonik morfem bağlı lexeme (`derivation.morphemeIds`):** **`1`** (M3 canlı entegrasyonu **`NO-GO`**).
- **M3 envanteri:** V1 dondurulmuş **`373`** · V2 **`387`** (`372 CONFIRMED`, `14 PROPOSED`, `1 HOLD` `R-GE`; `adyghe: 10`, `both: 99`, `kabardian: 190`, `unspecified: 73`; ADY eşdeğer dolu: `58`).
- **031 ADY morfolojik kanıt:** `453` aday / `104` açık ek · `3` yeni doğrulanmış ADY morfemi · `21 PROPOSED` / `14 REVIEW` / `0 HOLD` (ham satır) · **`25` tekil açık karar anahtarı (`uniqueOpenDecisionKeys`, dinamik)** · `4` homonim/parçacık ayrımı · `413` yanlış pozitif (`NOT_MORPHEME`). Son doğrulama: `2026-12-26`.
- **Küresel kaynak çelişki defteri:** **`Veri mevcut değil`** (`null` — yanlış güven oluşturmamak için `0` olarak gösterilmez).

---

## 4. Açık Kalan Sorunlar

- Küresel `48.729`-lexeme birleşik kaynak çelişki defteri henüz üretilmemiştir (`null → Veri mevcut değil`).
- ADY lehçesinde yapısal doluluk açıkları (`6.779` köksüz, `6.780` WF'siz, `3.768` eksik AR, `7.498` örneksiz) kapsam dışıdır (`ADR-ROOTS-007`).
- M3 envanterinde `14 PROPOSED + 1 HOLD (R-GE)` ve 031 kuyruğunda `21 PROPOSED + 14 REVIEW` (tekilleştirilmiş `25` anahtar) uzman kararı beklemektedir.
- `M3` canlı parser entegrasyonu **`NO-GO`** durumundadır.

---

## 5. Teslimat Dizini

- [AG_DICT_DATA_HEALTH_032_REPORT.md](file:///d:/projeler/Cerkesce/docs/governance/reports/AG_DICT_DATA_HEALTH_032_REPORT.md)
- [data_health_032_metrics_contract.md](file:///d:/projeler/Cerkesce/docs/governance/reports/data_health_032_metrics_contract.md)
- [data_health_032_test_results.md](file:///d:/projeler/Cerkesce/docs/governance/reports/data_health_032_test_results.md)
- [data_health_032_change_manifest.md](file:///d:/projeler/Cerkesce/docs/governance/reports/data_health_032_change_manifest.md)
- [data-health.json](file:///d:/projeler/Cerkesce/public/admin-reports/data-health.json)
