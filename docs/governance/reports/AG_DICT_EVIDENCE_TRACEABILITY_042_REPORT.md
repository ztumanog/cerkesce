# AG-DICT-EVIDENCE-TRACEABILITY-042 — Kaynak ve Kanıt İzlenebilirliği Raporu

**Tarih:** 2026-12-26
**İş Paketi:** `WP 042` (`AG-DICT-CONSOLIDATED-042-049`)
**Durum:** **CLOSED (salt okunur envanter ve sözleşme — kanonik şema genişletilmedi)**
**Kanonik Değişiklik:** **0**
**M3 Canlı Entegrasyonu:** **NO-GO** (değiştirilmedi)

---

## 1. Üç Bağımsız Kanıt Ekseni ve Durum Ayrımı

| Eksen | Kapsam | Karıştırılamaz Durum Etiketleri |
|---|---|---|
| **Kaynak Tanıklığı** (`SOURCE_ATTESTATION`) | Bir biçimin bir sözlük/korpusta geçmesi | `ATTESTED` / `REVIEW` |
| **Anlam Doğruluğu** (`SEMANTIC_ACCURACY`) | Çeviri/duyu/`conceptId` uyumu | `VERIFIED` / `REVIEW` / `HOLD` |
| **Morfolojik Doğrulama** (`MORPHOLOGICAL_VERIFICATION`) | Kök, türetim, morfem sınırları ve M3 kimlik statüsü | `CONFIRMED` / `PROPOSED` / `HOLD` |

> **Kural:** `source/sources` alanının dolu olması anlam veya morfoloji doğrulaması anlamına **gelmez**. `VERIFIED`, `CONFIRMED`, `PROPOSED`, `REVIEW` ve `HOLD` etiketleri ayrı tutulur.

---

## 2. Yedi Kanonik Kanıt Alanı Özeti (`evidence_traceability_summary_042.csv`)

| Alan | Lehçe / Kapsam | Durum | Kayıt Sayısı | Birincil Referans |
|---|---|---|---:|---|
| **Lexeme** | `KBD` | `ATTESTED` / `REVIEW` / `VERIFIED` | `21.018` / `12.224` / `6` | `lexemes.json` `source`/`sources`/`verified` |
| **Lexeme** | `ADY` | `ATTESTED` / `REVIEW` / `VERIFIED` | `6.698` / `2.594` / `4` | `lexemes.json` `source`/`sources`/`verified` |
| **Lexeme** | `COMMON` | `ATTESTED` / `REVIEW` / `VERIFIED` | `3.167` / `3.028` / `4` | `lexemes.json` `source`/`sources`/`verified` |
| **Root** | `ALL` | `ATTESTED` / `REVIEW` (`no_source`) / `etymology` | `821` / `3.852` / `35` | `roots.json` |
| **Root** (`dialectVariants.adyghe`) | `ADY` | `CONFIRMED` | `504` | `roots.json` *(Task 034 dahil)* |
| **WordFamily** | `ALL` | `ATTESTED` / `CONFIRMED` (`STRUCTURAL_SYNC`) | `1` / `7.949` | `word_families.json` |
| **Concept** | `ALL` | `CONFIRMED` / `VERIFIED` (`concept-verification.json`) | `17.855` / `2` | `concepts.json` + `concept-verification.json` |
| **Morpheme V2** | `ALL` | `CONFIRMED` / `PROPOSED` / `HOLD (R-GE)` | `372` / `14` / `1` | `morphemes_v2.json` |
| **Morpheme Kaynakları** | `ALL` | `REVIEW` (`sources` alanı) / `PROPOSED` (kayıt defteri) | `62` / `1` | `morpheme_sources.json` |
| **Derivation** (`morphemeIds`) | `ADY` | `CONFIRMED` (`derivation.source`: `VERIFIED`) | `15` (`15`) | `lexemes.json` *(Task 038)* |
| **Derivation** (`morphemeIds`) | `KBD` | `CONFIRMED` (`derivation.source`: `REVIEW`) | `1` (`0`) | `lexemes.json` (`L-BZAGUE`) |
| **Örnek Cümleler** | `ALL` | `VERIFIED` (`examplesSource`) / `REVIEW` (`UNSPECIFIED`) | `5.309` / `32.756` | `ThreeVol: 2.792`, `AIG: 1.942`, `AP(◊): 548`, `LSD_36: 26`, `Proverbs PDF: 1` |
| **Çeviri Kaynağı** | `ALL` | `VERIFIED` (`translationSource`) / `REVIEW` (`UNSPECIFIED`) | `232` / `48.497` | `2.Ady-Ara.json: 193`, `literalMeaning-derived: 39` *(Task 040'ın 2.294 kaydı CSV defterinde izlenebilir)* |

---

## 3. Çıktı ve Kapanış

- Yapılandırılmış envanter: `storage/ag_dict_traceability_042/evidence_traceability_summary_042.csv` (`35` satır, `9` zorunlu sütun)
- Denetim betiği: `storage/ag_dict_traceability_042/audit_traceability_042.py`
- Kanonik şema gereksiz yere genişletilmedi; boş commit oluşturulmadı.
