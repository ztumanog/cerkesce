# TASK-ZL-04 Faz 3 — 927 Duplicate Label Grubu Sınıflandırma Raporu (D1–D4)

**Tarih:** 2026-12-11  
**Girdi:** [_inceleme/zl04_wave2_duplicate_labels.json](file:///d:/projeler/Cerkesce/_inceleme/zl04_wave2_duplicate_labels.json) (`927` grup · `2.066` kavram)  
**Makine-Okunur Çıktı:** [_inceleme/zl04_phase3_d1_d4_classified.json](file:///d:/projeler/Cerkesce/_inceleme/zl04_phase3_d1_d4_classified.json)

---

## 1. D1–D4 Sınıflandırma Özeti (`927 / 927` Grup)

| Sınıf | Karar | Grup Sayısı | Oran | Tanım & Eylem |
|---|---|---:|---:|---|
| **D1** | **`VALID_DUPLICATE`** | **`492`** | `%53,1` | Meşru eşanlamlı / Türkçe gloss granülarite farkı (acil işlem yok, P3) |
| **D2** | **`DIALECT_VARIANT`** | **`12`** | `%1,3` | Aynı TR etikette `ADY`-only ve `KBD`-only ayrı kavramlar (lehçe birleştirme adayı) |
| **D3** | **`SUSPECT_DUPLICATE`** | **`365`** | `%39,4` | Farklı İngilizce kavramlar + lexeme-kavram çelişkisi veya Türkçe-echo çakışması (`INVESTIGATE`) |
| **D4** | **`BROKEN_LABEL`** | **`58`** | `%6,3` | Mekanik/bozuk kavram ID (`CH_*`, `NEPEREH_*`, `EG_*`) veya hatalı etiket (`TASK-ZL-05` girdisi) |
| **TOPLAM** | — | **`927`** | **`%100,0`** | **Tüm 927 grup eksiksiz sınıflandırıldı** |

---

## 2. D2 — `DIALECT_VARIANT` (12 Grup Tam Liste)

Aynı TR etiketi taşıyan ve bir tarafı `ADY`-only, diğer tarafı `KBD`-only aktif kavramlara bölünmüş 12 grup:

| TR Etiket | Aktif Kavramlar | Tüm Grup Üyeleri |
|---|---|---|
| `pencere camı` | `CAM`, `WINDOWPANE` | `CAM`, `WINDOWPANE` |
| `baştankara` | `CENNET`, `TITMOUSE` | `CENNET`, `TITMOUSE` *(not: `CENNET` etiketi bozuk, `TITMOUSE` kanonik)* |
| `satır` | `CLEAVER`, `ROW`, `SATIR`, `TURN` | `CLEAVER`, `NEEDLES_ARRANGED_IN_A_ROW`, `ROW`, `SATIR`, `SIRA`, `TURN` |
| `tatlı` | `DESSERT`, `VERY_SWEET` | `DESSERT`, `VERY_SWEET` |
| `düşman` | `DUSMAN`, `HATE` | `DUSMAN`, `HATE` |
| `safra kesesi` | `GALLBLADDER`, `GALL_BURSA` | `GALLBLADDER`, `GALL_BURSA` |
| `ışıldamak` | `GLIMMER`, `LIGHT_UP` | `GLIMMER`, `GLOW_THROUGH`, `LIGHT_UP`, `POINTED_NOSE_VERB`, `SHINE_FORWARD`, `SHINE_FROM_BEHIND_STH`, `SNIFFLE` |
| `eskiden` | `IN_ANCIENT_TIMES`, `IN_OLD_TIMES` | `IN_ANCIENT_TIMES`, `IN_OLD_TIMES` |
| `ırkçı` | `IRKCI`, `RACIST` | `IRKCI`, `RACIST` |
| `adalet` | `JUDGMENT`, `LACK`, `SMOOTHNESS` | `JUDGMENT`, `LACK`, `SMOOTHNESS` *(not: `LACK`/`SMOOTHNESS` etiket çakışması)* |
| `nabız` | `NABIZ`, `PULSE` | `NABIZ`, `PULSE` |
| `üretim` | `PRODUCTION`, `URETIM` | `PRODUCTION`, `URETIM` |

---

## 3. D4 — `BROKEN_LABEL` (58 Grup — Öne Çıkan 20 Örnek)

Mekanik önekli (`NEPEREH_CH_*`, `CH_*`, `EG_*`) veya tamamen bozuk etiketli 58 grubun tamamı [_inceleme/zl04_phase3_d1_d4_classified.json](file:///d:/projeler/Cerkesce/_inceleme/zl04_phase3_d1_d4_classified.json) içinde kayıtlıdır. Örnekler:

- `'sonbahar'`: `AUTUMN`, `NEPEREH_CH_SLIDE_OVER_HEELS_WITH_ANYTHING_L`
- `'oynamak'`: `BARGAIN`, `NEPEREH_CH_GO_WADDLING`, `NEPEREH_CH_ILL_KEEP_YOUR_FEET`, `NEPEREH_CH_JOKE`, `NEPEREH_CH_PERK_UP`
- `'vermek'`: `GIVE`, `NEPEREH_CH_CM_BZHE_BYNHEM_TEPSCHIYKIASCH`
- `'kıkırdak'`: `CARTILAGE`, `NEPEREH_CH_SWISH`
- `'erkek arı'`: `DRONE_BEE`, `NEPEREH_CH_ZAGUDET`
- `'sürgün'`: `EXILE`, `NEPEREH_CH_SPLASH_UP`
- `'saç'`: `EG_THE_HAIR`, `NEPEREH_CH_INTERTWINE`
- `'merak'`: `CURIOSITY`, `NEPEREH_CH_PONIKNUT`
- `'acı'`: `ACI`, `GRIEF`, `NEPEREH_CH_GRIEVE`
- `'boşanmak'`: `DIVORCE`, `NEPEREH_CH_DIVORCE`

---

## 4. D3 — `SUSPECT_DUPLICATE` (365 Grup) & 15 Leksik-Doğrulanmış Birleşme Çifti

- `365` şüpheli gruptan **15 çift** ([TASK_ZL04_WAVE2_DUPLICATE_LABELS.md](file:///d:/projeler/Cerkesce/docs/governance/reports/TASK_ZL04_WAVE2_DUPLICATE_LABELS.md)) kök/form örtüşmesiyle gerçek yinelenme olarak doğrulanmıştır (`EGG~YUMURTA`, `BAKLA~BEAN`, `ADZE~KESER`, `BURGER~HAMBURGER`, `ADVISER~ADVISOR` vb.).
- Relink dondurulduğu için birleştirmeler `TASK-ZL-05` (`LABEL_BROKEN` temizliği) sonrasında yeniden açılacaktır.
