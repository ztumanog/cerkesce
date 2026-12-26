# AG-DICT-MASTER-COMPLETION-050-060 — WP 052: ADY Morfolojik Kanıt İncelemesi

**Tarih:** 2026-12-26
**Mod:** CONTROLLED REVIEW CLOSURE (`NO-CHANGE` — Kanonik JSON Değişikliği: YOK)
**Önkoşul / Referanslar:** `AG-DICT-ADY-MORPH-EVIDENCE-031`, `035`, `038`, `045`, `WP 051` (`e927b950`)
**M3 Canlı Entegrasyon Durumu:** `NO-GO` (korundu)

## 1. Özet ve Karar

Önceki görevlerde (`031`, `035`, `038`, `045`) taranmış yerel sözlük kaynakları dışında yeni bir bağımsız Batı Adığece (ADY) morfoloji kaynağı depoya eklenmemiştir (`public/data/*.json` = `40` dosya, değişiklik yok). Mevcut `112` ADY morfoloji `REVIEW` adayı ve `40` M3 morfem `REVIEW/PROPOSED/HOLD` kaydı yeniden kanıtsız eşleştirmeye zorlanmamış; karar **`NO-CHANGE`** olarak kapatılmıştır.

## 2. Havuz Dağılımı

### 2.1 `112` ADY Morfoloji `REVIEW` Havuzu (`storage/ag_dict_morph_045/morph_045_decisions.csv`)

| Gerekçe | Kayıt Sayısı | Karar |
|---|---:|---|
| `M-GA` ettirgen eki için taban fiil/sıfatla ortak kanonik `rootId` gereksinimi | `87` | `KEEP_REVIEW` |
| Morfolojik biçim eşleşmesi var, ancak anlam şeffaflık kapısını geçemedi | `21` | `KEEP_REVIEW` |
| Ortak `rootId` yok ve taban lexeme ile TR/EN/RU gövde örtüşmesi yok | `4` | `KEEP_REVIEW` |
| **Toplam** | **`112`** | **`REVIEW` (korundu)** |

### 2.2 `40` M3 Morfem İnceleme Defteri (`storage/ag_dict_morph_review_035/morph_review_035_decisions.csv`)

| Karar | Sayı |
|---|---:|
| `KEEP_PROPOSED` | `27` |
| `KEEP_REVIEW` | `12` |
| `KEEP_HOLD` (`R-GE`) | `1` |
| **Toplam** | **`40`** |

## 3. Regresyon Kontrolü

- `038` kapsamında eklenen **`15`** ADY `derivation.morphemeIds` bağlantısı (`L-GHEPSHTEN`, `L-MEHANESHXO`, `L-GHEPYTEN`, `L-K-ELETS-YK-U`, `L-VERIFIED-01388`, `L-VERIFIED-01409`, `L-BZYUTS-YK-U`, `L-AUTO-00039`, `L-MEZTS1YK1U`, `L-GISHEV-014`, `L-ADY-COV-031`, `L-ADY-COV-090`, `L-ADY-M80-1210`, `L-ADY-S81-0349`, `L-ADY-T87-024`) WP 051 kalıcı regresyon testi (`M3DerivationIntegrity051.test.ts`) ile doğrulandı: **0 kırık, 0 `PROPOSED`/`HOLD`, 0 lehçe uyumsuzluğu**.
- Yeni bağımsız kaynak (ör. akademik ADY gramer/ek sözlüğü veya uzman onayı) gelene kadar `112` aday `REVIEW` havuzunda tutulacaktır.
