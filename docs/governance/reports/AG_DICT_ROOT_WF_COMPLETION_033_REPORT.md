# AG-DICT-ROOT-WF-COMPLETION-033 — Final Raporu

**Durum:** **`CLOSED` (REVIEW/HOLD kuyruğu korundu)** (2026-12-26)
**Önkoşul:** `AG-DICT-DATA-HEALTH-032` (`0a85d7740addf766762150c7d1ca0470a77a3614`)
**Kanonik Değişiklik:** **1 doğrulanmış kayıt** (`L-ADY-B108-093 булк → R-BULK / WF-BULK`, tam 4 dosya senkronize)
**Yedek:** `storage/backups/ag_dict_seq_033_036/pre_033/` (gzip + `sha256.txt`)

---

## 1. Güncel Eksiklik Sayımı (Önce / Sonra)

| Gösterge | Önce | Sonra | Fark |
|---|---:|---:|---:|
| Boş `rootId` (tümü) | **6.831** | **6.830** | **−1** |
| Boş `rootId` (ADY) | **6.779** | **6.778** | **−1** |
| Boş `wordFamilyId` (tümü) | **6.833** | **6.832** | **−1** |
| `validate:data` bağımsız ADY | 6.258 | **6.257** | **−1** |

*(Dağılım: `rootId` boş → ADY `6.778`, KBD `42`, COMMON `10`; `wordFamilyId` boş → ADY `6.779`, KBD `42`, COMMON `11`.)*

---

## 2. Uygulanan Kanıtlı Bağlantı

| Lexeme ID | Lehçe | Biçim | Kavram | Atanan Kök | Atanan WordFamily | Kanıt |
|---|---|---|---|---|---|---|
| `L-ADY-B108-093` | `ADY` | `булк` | `BUN` | `R-BULK` | `WF-BULK` | Birebir kök eşleşmesi (`булк`) + `WF-BULK.conceptIds` içinde `BUN` paylaşımı (`L-BULKE` ile aynı aile) + `ADR-ROOTS-007` test kilidi dışı |

4 kanonik dosya tam senkronize edildi (`lexemes.json`, `roots.json`, `word_families.json`, `families.json` — `validate:data` **0 sapma**).

---

## 3. REVIEW / HOLD Kuyruğu (`6.832` kayıt — `root_wf_033_review_hold.csv`)

| Durum | Adet | Gerekçe |
|---|---:|---|
| `HOLD_NO_UNAMBIGUOUS_ROOT` | **6.751** | Yüzeysel benzerlik reddedildi; paylaşımlı kavram + benzersiz kök kanıtı bulunamadı |
| `HOLD_ADR_ROOTS_007` | **77** | Mevcut `*Ady*.test.ts` test kilitleri ve `ADR-ROOTS-007` kapsamında korunan bağımsız ADY kayıtları |
| `REVIEW_AMBIGUOUS_OR_NO_WF` | **4** | `L-ADY-COV-013` (`R-TETE` → 3 WF), `L-KBD-COV-001` (`R-QHU` → 23 WF), `L-ADY-COV-357` (`R-YERAGH` → 2 WF), `L-XEDEN-2` (`R-D` → 23 WF) |

---

## 4. Doğrulama ve Kanıt Dosyaları

- `npm run validate:data`: **57/57 PASS** (`0` senkron sapması)
- `npx tsc --noEmit`: **0 hata**
- `npm run test:cert`: **23/23 dosya, 103/103 PASS**
- `DataHealth032` + `GovernanceIntegrity017`: **26/26 PASS** (`report:governance` yenilemesi sonrası)
- CSV çıktıları:
  - [root_wf_033_applied.csv](file:///d:/projeler/Cerkesce/storage/ag_dict_root_wf_033/root_wf_033_applied.csv)
  - [root_wf_033_review_hold.csv](file:///d:/projeler/Cerkesce/storage/ag_dict_root_wf_033/root_wf_033_review_hold.csv)
