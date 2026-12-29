# AG-DICT-138 — Kapanış Raporu: Üyesiz Word Family Temizliği ve Doğrulanmış `derivation.morphemeIds` Genişlemesi

**Tarih:** 2026-12-29
**Durum:** CLOSED · `validate:data` PASS · `npx tsc --noEmit` 0 hata · `npm run build` PASS · Ana test 1860/1860 + Cert 103/103 PASS
**Kapsam notu:** AG-DICT-140/ADY-111 keşif bölümü kapalı tutuldu; ADY-111 kayıtları yeniden araştırılmadı, eklenmedi, eşleştirilmedi. Yalnızca eksik kanonik metadata (aşağıda §4) tamamlandı.

---

## 1. Paket A — Üyesiz Word Family Temizliği

- 10 üyesiz Word Family `word_families.json` ve `families.json` kataloglarından kaldırıldı (7970 → **7960**):
  `WF-BEMP`, `WF-SAMP_EIMYH`, `WF-ZEXEP_YK_YN`, `WF-P_AK`, `WF-ZETEP`, `WF-PIE`, `WF-P_ASHCH_ERYSHCH`, `WF-P_ASHCH_ETKHYTKHEU`, `WF-SHCHH`, `WF-SHHYE`
- Korunanlar: `WF-NE*` 46 aile, `WF-BORROWING`.
- `roots-audit.json`: `unusedWordFamilies = 0`, `orphanWordFamilies = []`.
- Karar defteri: `docs/governance/reports/AG_DICT_138_UNUSED_WF_DECISIONS.csv` (10 satır, `REMOVE`/`APPLIED`).
- Uygulama commit'i: `ae1a0712` (paralel oturum).

## 2. Paket B — `derivation.morphemeIds` Genişlemesi (16 → 166)

| Batch | Morfem | Bağlantı | Commit |
|---|---|---|---|
| B1 | `M-GA` (causative öneki) | 50 | `a1f91c3a` |
| B2 | `M-NSHE2` (privative) | 50 | `dc1f9ca5` |
| B3 | `M-SHXUE` / `M-C1YQ1U` / `M-GUEY` | 41 + 9 (aşağıda §3) | `c199adef` + `5c01141` |
| EXISTING_AUDIT | mevcut bağlantılar | 16 | — |
| **Toplam** | | **166** | |

Güncel dağılım (166 lexeme): `M-GA` 56 · `M-NSHE2` 50 · `M-SHXUE` 34 · `M-C1YQ1U` 15 · `M-GUEY` 9 · `M-BZE` 1 · `M-ZHYEY` 1.

Karar defteri: `docs/governance/reports/AG_DICT_138_MORPHEME_DECISIONS.csv` (376 satır: `APPLY` 150 · `EXISTING_AUDIT` 16 · `HOLD` 88 · `REVIEW` 122).

## 3. B3 V1/V2 Mutabakatı (M3 NO-GO kuralı)

- `M-GHUAF1E` (`-гъуафӀэ`) yalnız V2'de (`CONFIRMED`) bulunur; V1 `morphemes.json` (373 kayıt, dondurulmuş) içinde yoktur.
- M3 canlı entegrasyonu NO-GO olduğu sürece `MORPHEME_M3_INTEGRATION_BLOCKERS_001` ve `M3DerivationIntegrity051` kuralı gereği canlı `derivation.morphemeIds` **V1 ∩ V2 CONFIRMED** kesişiminde olmalıdır.
- Bu nedenle `reconcile_b3_v1v2_confirmed.py` ile:
  - 9 `M-GHUAF1E` bağlantısı kaldırıldı (`derivation` silindi; CSV satırları `NONE/HOLD`, gerekçe `v2_only_blocked_while_m3_nogo`),
  - yerine V1+V2 CONFIRMED 9 doğrulanmış `M-SHXUE` rezerv bağlantısı eklendi (engine HIGH, aynı rootId, noun/adj taban):
    `L-NERYPLESHKHUE`, `L-NESHCHKHEYAGHUESHXUE`, `L-NYBESHXUE`, `L-PKHEKHYSHKHUE`, `L-PKHEPSYSHXUE`, `L-PSYKELESHKHUE`, `L-PYRKHUESHKHUE`, `L-T-AT-ESHXUE`, `L-TS-YXUBZYSHXUE`.
- Sonuç: 166 bağlantının tamamı V1 ∩ V2 CONFIRMED; uygulama `5c01141` (18 lexeme diff, SHA `C52A7499B65B → 104745E3DFE8`).

## 4. ADY-111 Metadata Tamamlama (test kapanışı için)

ADY-111'in 79 kaydında (commit `72d63c80`) eksik kanonik alanlar test kapılarını kırıyordu:
- `etymologyType` 79 kayıtta `None` → `native` (ADY-110 içe aktarma hattı varsayılanı) — `/kavramlar` "Ek/diğer (other)" sızıntı testini kapatır.
- `ipa` 7 kayıtta boş (`ADY-111-0037`, `0040`, `0045`, `0047`, `0053`, `0054`, `0056`) → `convert_ady_ipa(form)` ile üretildi, `ipaSource = alphabet-ady-016` (önceki `Çerkesçe Sözlük ... - Batı` değeri bu 7 kayıtta yanıltıcıydı) — boş IPA kuralı testini kapatır.
- Betikler: `scripts/ag_dict_138/complete_ady111_metadata.py`, `fix_ady111_ipasource.py` (canonical safe writer, 79 + 7 diff).
- Kayıt içeriği (form, anlam, concept, çeviri, kaynak) değiştirilmedi; araştırma/ekleme/eşleştirme yapılmadı.

## 5. Test Taban Çizgisi Güncellemeleri

ADY-111 (79) + ADY-109-0158 (1) sonrası kanonik sayılar:
- lexeme **49.179** (KBD 33.243 · ADY 9.747 · COMMON 6.189)
- aktif concept **17.937** · root **4.682** · wordFamily/family **7.960** · morfem V1 373 / V2 440 (433 CONFIRMED · 6 PROPOSED · 1 HOLD)

36 test dosyasında sabit kanonik sayı assertion'ları güncellendi (49099→49179, 9667→9747, 17916→17937; ek olarak `DataQuality090` ruEmpty 609→688, arEmpty 2086→2166). `public/admin-reports/*.json` yeniden üretildi (`npm run report:governance`). Yeni test: `src/tests/governance/MorphemeFamilyCompletion138.test.ts`.

## 6. Doğrulama Kapısı

| Kapı | Sonuç |
|---|---|
| `npm run validate:data` | **TUM KONTROLLER GECTI** |
| `npx tsc --noEmit` | 0 hata |
| `npm run build` | PASS |
| `npx vitest run` | **1860/1860** (320 dosya) PASS |
| `npm run test:cert` | 103/103 (23 dosya) PASS |

## 7. Açık Kalanlar

- CSV'de `HOLD` 88 (9'u B3 v1v2 mutabakatından) ve `REVIEW` 122 satır uzman kararı bekler.
- `M-GHUAF1E` bağlantıları M3 GO / V1 dondurma kararı sonrası yeniden değerlendirilebilir.
