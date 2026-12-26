# AG-DICT-MASTER-061-072 — WP 067: Katmanlar Arası Kaynak İzlenebilirliği

**Tarih:** 2026-12-26
**Mod:** READ-ONLY AUDIT (Kanonik şema genişletilmedi; değişiklik: YOK)

## 1. Sekiz Kanonik Katman Kaynak Kapsamı

| Katman | Kaynaklı | Toplam | Oran |
|---|---:|---:|---:|
| `lexemes.json` (genel kaynak alanı) | `31.003` | `48.729` | `%63,62` |
| `roots.json` | `834` | `4.673` | `%17,85` |
| `word_families.json` | `1` | `7.950` | `%0,01` |
| `families.json` | `0` | `7.950` | `%0,00` |
| `concepts.json` | `0` | `17.855` | `%0,00` |
| `morphemes.json` (V1, dondurulmuş) | `38` | `373` | `%10,19` |
| `morphemes_v2.json` (V2, korumalı) | `62` | `387` | `%16,02` |
| `taxonomy_v2.json` (kenarlar) | `1.534` | `1.534` | `%100,00` |

## 2. Lexeme Alt Alanları (Bağımsız Eksenler)

- `lexemes.sources` / `source` / tanıklık (`Data Health` formülü): `31.959 / 48.729` (`%65,59`) — **morfolojik doğrulama anlamına gelmez**.
- `lexemes.derivation.source`: **`15`** · `derivation.morphemeIds`: **`16`** · `derivation.rootIds`: **`6.771`** (`WP 062` sonrası; `24` miras yer tutucu temizlendi).
- `lexemes.examplesSource`: **`5.395`** · `lexemes.translationSource`: **`232`** · `lexemes.ipaSource`: **`9.574`**.
- `taxonomy_v2.json`: `1.523 VERIFIED_LEXICAL_AND_CONCEPT` / `11 MANUAL_REVIEW_REQUIRED`.
