# AG-DICT-ADY-DIALECT-LINK-034 — Final Raporu

**Durum:** **`CLOSED` (REVIEW/HOLD kuyruğu korundu)** (2026-12-26)
**Önkoşul:** `AG-DICT-ROOT-WF-COMPLETION-033` (`f0bdcf79340434e28f23877211fa736c798b0714`)
**Kanonik Değişiklik:** **`105` kök** (`roots.json` → `dialectVariants.adyghe`; **`127` ADY lexeme** kapsandı; `98` birebir + `7` çok-kaynaklı ses-denk kognat)
**Yedek:** `storage/backups/ag_dict_seq_033_036/pre_034/roots.json.gz` + `sha256.txt`

---

## 1. Önce / Sonra Özeti

| Gösterge | Önce (033 sonrası) | Sonra (034) | Fark |
|---|---:|---:|---:|
| `dialectVariants.adyghe` eksik kök (ADY üyeli) | **648** | **543** | **−105 (−%16,2)** |
| Kökü `adyghe` varyantsız ADY lexeme | **1.358** | **1.231** | **−127 (−%9,4)** |

*(Not: 033'te `L-ADY-B108-093` `R-BULK`'a bağlandığı için başlangıç `1.357 → 1.358` ve `647 → 648` olarak yeniden hesaplanmıştır.)*

---

## 2. Kanıt Filtresi ve Uygulanan 7 Düzenli Kognat

**Kurallar:**
- KBD biçimi otomatik ADY karşılığı **olarak kopyalanmadı**.
- Her ADY gövdesi en az 1 yerel ADY sözlüğünde (`D00_AIG`, `D30_THREEVOL`, `D08_HUVAJ_AT`, `D33_1960`) doğrudan doğrulandı.
- Homonim/çok gövdeli kökler (`56 REVIEW_MULTIPLE_STEMS`) ve tam eşleşmeyen/önekli gövdeler (`208 REVIEW_NON_EXACT_STEM`) otomatik uygulanmadı.
- Palochka `U+04CF → U+04C0` normalizasyonu uygulandı; mevcut `kabardian` vb. alanlar korundu.

| Kök ID | `root.form` | `dialectVariants.adyghe` | Doğrulayan Sözlükler |
|---|---|---|---|
| `R-ADAQH` | `адакъэ` | `атакъэ` | `D00_AIG; D30_THREEVOL; D33_1960` |
| `R-BALYJ` | `балыдж` | `бэлыдж` | `D00_AIG; D30_THREEVOL; D33_1960` |
| `R-GIE` | `гие` | `гые` | `D00_AIG; D30_THREEVOL; D33_1960` |
| `R-KHAD` | `хадэ` | `хатэ` | `D00_AIG; D08_HUVAJ_AT; D30_THREEVOL; D33_1960` |
| `R-QUDAN` | `къудан` | `къодан` | `D00_AIG; D08_HUVAJ_AT; D30_THREEVOL; D33_1960` |
| `R-SOKU` | `соку` | `сэку` | `D00_AIG; D30_THREEVOL; D33_1960` |
| `R-UGHU` | `Ӏугъу` | `Ӏогъу` | `D00_AIG; D30_THREEVOL` |

*(Kalan `98` kök birebir ADY sözlük eşleşmesidir; tam liste: `ady_dialect_034_applied.csv`.)*

---

## 3. REVIEW / HOLD Kuyruğu (`543` kök — `ady_dialect_034_review_hold.csv`)

| Durum | Kök Sayısı |
|---|---:|
| `HOLD_NO_SIMPLEX_ATTESTED_STEM` | **264** |
| `REVIEW_NON_EXACT_STEM` | **208** |
| `REVIEW_MULTIPLE_STEMS` | **56** |
| `HOLD_EMPTY_ROOT_FORM` | **15** |

---

## 4. Doğrulama ve Kanıt Dosyaları

- `npm run validate:data`: **57/57 PASS**
- `npx tsc --noEmit`: **0 hata**
- `npm run test:cert`: **23/23 dosya, 103/103 PASS**
- `KavramlarDialectLeak` + `GovernanceIntegrity017`: **PASS**
- CSV çıktıları:
  - [ady_dialect_034_applied.csv](file:///d:/projeler/Cerkesce/storage/ag_dict_ady_dialect_034/ady_dialect_034_applied.csv) (`105` satır)
  - [ady_dialect_034_review_hold.csv](file:///d:/projeler/Cerkesce/storage/ag_dict_ady_dialect_034/ady_dialect_034_review_hold.csv) (`543` satır)
