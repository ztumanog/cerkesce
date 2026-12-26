# AG-DICT-MASTER-COMPLETION-050-060 — WP 053: ADY Root ve WordFamily Denetimi

**Tarih:** 2026-12-26
**Mod:** CONTROLLED REVIEW CLOSURE (`NO-CHANGE` — Kanonik JSON Değişikliği: YOK)
**Önkoşul / Referanslar:** `ADR-ROOTS-007`, `AG-DICT-ROOT-WF-COMPLETION-033`, `AG-DICT-ADY-ROOT-EVIDENCE-037`, `WP 051`

## 1. Özet ve Karar

Kanonik `lexemes.json` (`48.729` kayıt) içinde boş `rootId` (`6.830`) ve boş `wordFamilyId` (`6.832`) kayıtları yeniden denetlenmiştir. `ADR-ROOTS-007` koruma kalkanı, `IndependentAdy*.test.ts` test kilitleri ve eşseslilik/kök güvenliği sınırları tam olarak korunmuş; kanıtsız veya KBD↔ADY varsayımına dayalı hiçbir otomatik bağlantı kurulmamıştır. Karar: **`NO-CHANGE`**.

## 2. Güncel Boş Bağlantı Dağılımı

| Lehçe | Boş `rootId` | Boş `wordFamilyId` |
|---|---:|---:|
| `ADY` | `6.778` | `6.779` |
| `KBD` | `42` | `42` |
| `COMMON` | `10` | `11` |
| **Toplam** | **`6.830`** | **`6.832`** |

## 3. Koruma Matrisi (`storage/ag_dict_ady_root_037/ady_root_037_candidates.csv`, `6.830` kayıt)

| Kanıt / Koruma Sınıfı | Kayıt Sayısı | Karar | Gerekçe |
|---|---:|---|---|
| `NONE_PROTECTED` (`ADR-ROOTS-007` boş kök kümesi) | `6.257` | `HOLD` | Toplam `6.274` `notes.startsWith("ADY ingestion pipeline")` kaydı koruma altındadır |
| `HIGH_TEST_LOCKED` (`L-ADY-TSUAK1E`, `L-ADY-ULEUN`, `L-ADY-UPCH1E`) | `3` | `HOLD` | `IndependentAdyExpansion*.test.ts` regresyon kilitleri |
| `NONE` (doğrudan kök kanıtı yok) | `515` | `HOLD` | Yeterli doğrudan kök kanıtı yok |
| `OUT_OF_SCOPE` (`KBD` / `COMMON`) | `52` | `HOLD` | ADY kapsamı dışı (`24` miras `derivation.rootIds` yer tutucusu WP 051 defterindedir) |
| `LOW` (`REVIEW`) | `3` | `REVIEW` | Homonim / doğrulanmamış kök riski (aşağıda) |
| **Toplam** | **`6.830`** | **`6.827 HOLD · 3 REVIEW`** | — |

### 3.1 Açık `3 REVIEW` Kaydı

| Lexeme ID | Biçim | Önerilen Kök / WF | Gerekçe |
|---|---|---|---|
| `L-ADY-FEREZEN` | `фэрэзэн` | `R-FE` / `WF-FA` | Eşseslilik: ADY `BE_HAPPY` ↔ KBD `L-KBD-04638` (`BUSTLE`) |
| `L-ADY-UFEN` | `уфэн` | `R-FE` / `WF-FA` | Eşseslilik: ADY `BEND` ↔ KBD `L-UFEN` (`COVER`) |
| `L-ADY-UDE` | `ӏудэ` | `R-ANA` / `WF-ANA` | `L-UDE` (`COMMON`) biçim/kavram eşleşmesi var, ancak `R-ANA` (`анэш`) kökü anlamsal olarak doğrulanmamış |

## 4. Test Kilidi Envanteri

`src/tests/**/*IndependentAdy*.ts` (6 dosya) içinde toplam **`255`** tekil `L-ADY-*` kimliği referanslanmaktadır:
- `IndependentAdyExpansion030.test.ts`: `57`
- `IndependentAdyExpansion031.test.ts`: `58`
- `IndependentAdyExpansion034.test.ts`: `57`
- `IndependentAdyExpansion035.test.ts`: `81`
- `IndependentAdyPilot028.test.ts`: `4`
- `IndependentAdyPilot029.test.ts`: `29`

Hiçbir test-kilitli kayıt ve hiçbir `ADR-ROOTS-007` kaydı değiştirilmemiştir.
