# Yeni P0 — Urusov (1980) Homonim Kök Ayrımı Raporu (`R-BLE`, `R-BL`, `R-KHY` · Batch 72–73)

**Tarih:** 2026-12-11  
**Kaynak:** Urusov (1980, *Морфемика адыгских языков*, s. 200–201 — *Корневые морфемы-омонимы*)  
**Durum:** **CLOSED / VERIFIED** (`validate:data` **29/29 PASS**, `report:governance` **0 hata**, `test:cert` **92/92 PASS**)

---

## 1. Uygulanan Paketler (`275` Homonim Türevi Ayrıştırıldı)

### Batch 72 (`bf622783`, [_inceleme/urusov_ble_split_b72.py](file:///d:/projeler/Cerkesce/_inceleme/urusov_ble_split_b72.py)) — `R-BLE` + `R-BL` (`67` Kayıt)
| Hedef Kök | Durum | Adet | Kapsam |
|---|---|---:|---|
| **`R-BLE-PASS`** (`блэ-`) | Yeni kök + `WF-BLE-PASS` | **`34`** | *yanından geçmek* preverb türevleri (`блэкӏын`, `блэжын`, `зэблэшын` vb.) |
| **`R-NUM-7`** (`блы`) | Mevcut kök | **`11`** | *yedi (7)* sayı türevleri (`блыщӏ`, `щибл`, `блырыбл`, `хуэдибл`, `еблыщӏанэ` vb.) |
| **`R-BLE-ARM`** (`блэ IV`) | Yeni kök + `WF-BLE-ARM` | **`10`** | *kol, önkol, kürek kemiği* (`ӏэблэ`, `блыпкъ`, `блэгу`, `блэгъу`, `блэдзыгъуэ` vb.) |
| **`R-BLE-BURN`** (`блэ II`) | Yeni kök + `WF-BLE-BURN` | **`7`** | *yanmak, tutuşmak, ışık vermek* (`блэн`, `маблэ`, `къэблэн`, `гъэблэн`, `зэщӏэблэн` vb.) |
| **`R-BLE-BRAID`** (`блэ III`) | Yeni kök + `WF-BLE-BRAID` | **`5`** | *örmek, bağlamak* (`блэр`, `дэблеин`, `зэкӏэрыблэн`, `зэгуэблэн` vb.) |

### Batch 73 ([_inceleme/urusov_khy_split_b73.py](file:///d:/projeler/Cerkesce/_inceleme/urusov_khy_split_b73.py)) — `R-KHY` (`208` Kayıt)
| Hedef Kök | Durum | Adet | Kapsam |
|---|---|---:|---|
| **`R-KHY-VERB`** (`-хы`, `хы IV`) | Yeni kök + `WF-KHY-VERB` | **`169`** | *çıkarmak, almak, indirmek, bitirmek, seçmek* fiil türevleri (`зэхэхын`, `хэхэн`, `ехын`, `къызэӏухын`, `ихын`, `иухын` vb.) |
| **`R-SHKH`** (`шх`) | Mevcut kök | **`25`** | *yemek* türevleri (`шхын`, `гъэшхын`, `ишхащ`, `шхыныгъуэ` vb. — `R-KHY` *deniz* içinden temizlendi) |
| **`R-SHKH-LAUGH`** (`шхы`) | Yeni kök + `WF-SHKH-LAUGH` | **`9`** | *gülmek, kahkaha atmak, alay etmek* (`дыхьэшхын`, `щхын`, `дэхьащхын` vb.) |
| **`R-NUM-6`** (`хы II`) | Mevcut kök | **`5`** | *altı (6)* sayı türevleri (`хыщӏ`, `хыщӏрэ`, `сыхьэтихым` vb.) |

---

## 2. Güncel Taban & Doğrulama

- **Lexeme:** `41.384` (`KBD: 31.814 · COMMON: 7.542 · ADY: 2.028`)
- **Kök (`roots.json`):** `4.670 →` **`4.676`** (`+6` yeni homonim kökü · `0` üyesiz kök · `0` sapma)
- **Kelime Ailesi (`word_families.json` / `families.json`):** `7.941 →` **`7.947`** (`+6` yeni WF · `0` üyesiz WF · `0` sapma)
- **Kavram (`concepts.json`):** `17.995` (`17.992` aktif + `3` whitelist) · `concept-tr.json`: `18.922`
- **Doğrulama:** `report:governance` **0 hata** · `validate:data` **29/29 PASS** · `test:cert` **92/92 PASS**
