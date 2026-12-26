# AG-DICT-MASTER-061-072 — WP 062: 24 Miras `derivation.rootIds` Yer Tutucu Temizliği

**Tarih:** 2026-12-26
**Mod:** CONTROLLED DATA FIX (M3 V1/V2 değiştirilmedi; `rootId`/`wordFamilyId` icat edilmedi)
**Başlangıç HEAD / Parent SHA:** `cf39ad858f2d676a71b71415af15e7bb759639d1`
**Yedek:** `storage/backups/ag_dict_062/lexemes.json.gz` (`14.161.728` bayt)
**`lexemes.json` SHA-256 (önce):** `02228BDBE8F8AECD7ED5CE6E510ACE36B5189993D83101951471C65F3287BE48` (`81.855.906` bayt)
**`lexemes.json` SHA-256 (sonra):** `FF7DBDC10048DFC84BA319E88FA9C62263559E8C50347EE37268B9E682145070` (`81.854.224` bayt, `-1.682` bayt)

## 1. Bulgu ve Gerekçe

`rootId` ve `wordFamilyId` alanları boş olan **`24`** kayıtta (`22 × R-BZE`, `1 × R-SHY`, `1 × R-SHHYE`), `derivation.morphemeIds: []` ve `derivation.source: undefined` ile kalmış geçersiz miras yer tutucusu (`{'rootIds': [...], 'morphemeIds': [], 'rule': 'compound'}`) bulunuyordu. `MorphCacheIntegrity.test.ts` de `L-URYS` kaydının `R-BZE`'den ayrıldığını doğrulamaktadır.

Hiçbir `rootId` veya `wordFamilyId` uydurulmadan yalnız bu `24` hatalı `derivation` nesnesi kaldırılmıştır (`placeholderDerivationRootsWithEmptyRootId: 24 → 0`, `derivationRootLinkedLexemes: 6.795 → 6.771`).

## 2. Değiştirilen `24` Kayıt (Önce → Sonra)

| # | Lexeme ID | Lehçe | Biçim | Kaldırılan `derivation` | Yeni Değer |
|---:|---|---|---|---|---|
| 1 | `L-URYS` | COMMON | `урыс` | `{'rootIds': ['R-BZE'], 'morphemeIds': [], 'rule': 'compound'}` | *(alan kaldırıldı)* |
| 2 | `L-ESHCHH` | COMMON | `ещхь` | `{'rootIds': ['R-BZE'], 'morphemeIds': [], 'rule': 'compound'}` | *(alan kaldırıldı)* |
| 3 | `L-ESHCHHU` | COMMON | `ещхьу` | `{'rootIds': ['R-BZE'], 'morphemeIds': [], 'rule': 'compound'}` | *(alan kaldırıldı)* |
| 4 | `L-URYSXEM` | KBD | `урысхэм` | `{'rootIds': ['R-BZE'], 'morphemeIds': [], 'rule': 'compound'}` | *(alan kaldırıldı)* |
| 5 | `L-ESHCHHSHCH` | COMMON | `ещхьщ` | `{'rootIds': ['R-BZE'], 'morphemeIds': [], 'rule': 'compound'}` | *(alan kaldırıldı)* |
| 6 | `L-ADYRE` | ADY | `адырэ` | `{'rootIds': ['R-BZE'], 'morphemeIds': [], 'rule': 'compound'}` | *(alan kaldırıldı)* |
| 7 | `L-ADYRER` | ADY | `адырэр` | `{'rootIds': ['R-BZE'], 'morphemeIds': [], 'rule': 'compound'}` | *(alan kaldırıldı)* |
| 8 | `L-URYSEY` | COMMON | `урысей` | `{'rootIds': ['R-BZE'], 'morphemeIds': [], 'rule': 'compound'}` | *(alan kaldırıldı)* |
| 9 | `L-XEBLYHAN` | ADY | `хэблыхьан` | `{'rootIds': ['R-BZE'], 'morphemeIds': [], 'rule': 'compound'}` | *(alan kaldırıldı)* |
| 10 | `L-SYBYR` | COMMON | `сыбыр` | `{'rootIds': ['R-BZE'], 'morphemeIds': [], 'rule': 'compound'}` | *(alan kaldırıldı)* |
| 11 | `L-MYK-ODYZH` | ADY | `мыкӀодыжь` | `{'rootIds': ['R-BZE'], 'morphemeIds': [], 'rule': 'compound'}` | *(alan kaldırıldı)* |
| 12 | `L-VERIFIED-00350` | COMMON | `тебэ` | `{'rootIds': ['R-BZE'], 'morphemeIds': [], 'rule': 'compound'}` | *(alan kaldırıldı)* |
| 13 | `L-VERIFIED-01340` | ADY | `урым` | `{'rootIds': ['R-BZE'], 'morphemeIds': [], 'rule': 'compound'}` | *(alan kaldırıldı)* |
| 14 | `L-VERIFIED-01374` | ADY | `хьантхъупс` | `{'rootIds': ['R-SHY'], 'morphemeIds': [], 'rule': 'compound'}` | *(alan kaldırıldı)* |
| 15 | `L-VERIFIED-02394` | ADY | `къытехьан` | `{'rootIds': ['R-SHHYE'], 'morphemeIds': [], 'rule': 'compound'}` | *(alan kaldırıldı)* |
| 16 | `L-KBD-00006` | KBD | `Ӏубыгъуэ` | `{'rootIds': ['R-BZE'], 'morphemeIds': [], 'rule': 'compound'}` | *(alan kaldırıldı)* |
| 17 | `L-KBD-00071` | KBD | `Ӏуричын` | `{'rootIds': ['R-BZE'], 'morphemeIds': [], 'rule': 'compound'}` | *(alan kaldırıldı)* |
| 18 | `L-KBD-03542` | KBD | `мыкъут` | `{'rootIds': ['R-BZE'], 'morphemeIds': [], 'rule': 'compound'}` | *(alan kaldırıldı)* |
| 19 | `L-KBD-04019` | KBD | `пыбгъыкӀ` | `{'rootIds': ['R-BZE'], 'morphemeIds': [], 'rule': 'compound'}` | *(alan kaldırıldı)* |
| 20 | `L-KBD-04148` | KBD | `сагъындакъ` | `{'rootIds': ['R-BZE'], 'morphemeIds': [], 'rule': 'compound'}` | *(alan kaldırıldı)* |
| 21 | `L-KBD-04249` | KBD | `тебгъэн` | `{'rootIds': ['R-BZE'], 'morphemeIds': [], 'rule': 'compound'}` | *(alan kaldırıldı)* |
| 22 | `L-KBD-04253` | KBD | `тебэкъукӀын` | `{'rootIds': ['R-BZE'], 'morphemeIds': [], 'rule': 'compound'}` | *(alan kaldırıldı)* |
| 23 | `L-KBD-04254` | KBD | `тебэтэн` | `{'rootIds': ['R-BZE'], 'morphemeIds': [], 'rule': 'compound'}` | *(alan kaldırıldı)* |
| 24 | `L-KBD-05010` | KBD | `шабий` | `{'rootIds': ['R-BZE'], 'morphemeIds': [], 'rule': 'compound'}` | *(alan kaldırıldı)* |

## 3. Doğrulama & Geri Dönüş

- `rtk npm run validate:data`: **57/57 PASS**
- `npx tsc --noEmit`: **0 hata**
- `rtk npm run test:cert`: **23/23 · 103/103 PASS** (`10.18s`)
- Hedefli testler: `M3DerivationIntegrity051` (6/6) + `MorphCacheIntegrity` (13/13) + `SemanticCrossLanguageIntegrity045` (8/8) = **27/27 PASS** (`5.66s`)
- **Geri dönüş:** `git revert <WP062_SHA>` veya `storage/backups/ag_dict_062/lexemes.json.gz` yedeğini açma (`WP 066` sonrası geri alınacaksa önce `WP 066` geri alınmalıdır).
