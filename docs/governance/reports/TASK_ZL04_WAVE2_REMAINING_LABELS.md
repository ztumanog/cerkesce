# TASK-ZL-04 Faz 2 — `zl03_label_audit.json` (59 LABEL_REVIEW) Artık Kapanışı

**Tarih:** 2026-12-11  
**Kaynak:** [zl03_label_audit.json](file:///d:/projeler/Cerkesce/docs/governance/status/zl03_label_audit.json) (`59` kayıt)  
**Durum:** Tüm `59/59` kayıt Faz 5 kanonik durumlarına haritalandı.

---

## 1. Dağılım Özeti (`59` Kayıt)

| `zl03` Sınıfı | Adet | Faz 5 Karşılığı | Açıklama |
|---|---:|---|---|
| **`SAFE`** | `22` | `LABEL_CORRECT` | ID ve TR etiketi uyumlu; relink yalnızca `TASK-ZL-05` sonrası değerlendirilecek |
| **`MERGE`** | `2` | `MERGE_REQUIRED` | `AGIT → FUNERAL` (`lex=1`, Amaltus teyitli), `BROOM → BROOM_SORGHUM` (`lex=0`, Amaltus teyitli) |
| **`CORRECT_LABEL`** | `15` | `LABEL_BROKEN` | Etiket veya kavram ID'si bozuk — **`TASK-ZL-05` doğrudan düzeltme/budama listesinde** |
| **`INVESTIGATE`** | `20` | `INVESTIGATE` | `4` adet **Lexeme Yanlış Hedefte** + `14` doğrulanamayan/aşırı genel etiket + `2` mimar `MANUAL_REVIEW` |

---

## 2. `CORRECT_LABEL` → `LABEL_BROKEN` (15 Kayıt — `TASK-ZL-05` Girdisi)

| Concept ID | Mevcut TR | Eski Hedef | Kanıt / Önerilen İşlem (`TASK-ZL-05`) |
|---|---|---|---|
| `LAKE_POND` | `Gömlek` | `OUTER_GARMENT` | TR etiket düzelt → `göl, gölet` (Faz 1 ile ortak) |
| `TO_WET` | `Top` | `HOCKEY_STICK` | TR etiket düzelt → `ıslatmak` (Faz 1 ile ortak) |
| `NEPEREH_CH_BLEND` | `Top` | `HOCKEY_STICK` | Mekanik bozuk ID (`хьэншакъ` = köklü sopa) → budama/etiket düzelt |
| `NEPEREH_CH_FLARE_UP` | `Top` | `HOCKEY_STICK` | Mekanik bozuk ID → budama/etiket düzelt |
| `DARK_KORICHNEY` | `Kırmızı` | `REDDISH` | TR etiket düzelt → `koyu kahverengi` (veya `плъыжьыфэ` *kızımsı* ayrımı) |
| `MEZARLIK` | `Mezar` | `GRAVE` | Türkçe-echo kavram (`кхъащхьэ` = mezar); ayrı veya `CEMETERY` olarak düzelt |
| `DISEASE_IN_HORSES` | `arazî` | `SICK` | Amaltus `сымаджэ` = *hasta*; ID/etiket uyumsuz → bozuk |
| `DRUZHINNIK` | `kim` | `WHO` | Amaltus `хэт` = *кто*; ID çöp → bozuk |
| `IMPORTANT` | `Önemli` | `TAKE` | Amaltus `уэим` = *gönlüne yakın almak*; hedef yanlış |
| `SNIFF_CONTINUOUS` | `abes` | `IDLENESS` | Amaltus `хьэулей` = *başıboş*; etiket/ID bozuk |
| `NOSE_HAIR` | `Burun deliği` | `NOSE` | Amaltus `пэщхъын` = *burun alt kısmı*; etiket uyumsuz |
| `NEPEREH_CH_INTERTWINE` | `Saç` | `HAIR` | Mekanik ID (*örgü/dolanmak*) ↔ `Saç` etiketi bozuk |
| `NEPEREH_CH_WRITE_VERNACULAR` | `Saz` | `CATTAIL` | Mekanik çöp ID (`къамылыхъу` = sazlık bitkisi) |
| `THREE_WHIP` | `Biber` | `PEPPER` | Amaltus `шыбжий` = *перец*; ID çöp (Faz 1 ile ortak) |
| `XABZE` | `Saygı` | `SAYGI` | TR etiket düzelt → `Habze (Adıge töre sistemi)` (bağımsız kavram) |

---

## 3. `INVESTIGATE` (20 Kayıt — Alt Sınıflandırma)

### A. Yüksek Öncelikli "Lexeme Yanlış Hedefte" (4 Kayıt — Amaltus Teyitli)
- `HORSE_RACE` (*at yarışı*, Amaltus `шыгъажэ=скачки`) → lexeme yanlışlıkla `PLANT` hedefinde!
- `SCISSORS` (*makas*, Amaltus `лэныстэ=ножницы`) → lexeme yanlışlıkla `CRAFT` hedefinde!
- `HAWK_NOSED` (*kartal burunlu*, Amaltus `пэкъурш=горбоносый`) → lexeme yanlışlıkla `HAWK` hedefinde!
- `SIKI` (*dar*, Amaltus `бгъузэ=узкий`) → lexeme yanlışlıkla `SURFACE` hedefinde (`NARROW` olmalı)!

### B. Mimar `MANUAL_REVIEW` (2 Kayıt)
- `ALONG_COAST` (`Alt dudak` → `LOWER_LIP`): etiket ID ile tamamen uyumsuz (`LABEL_BROKEN` adayı, mimar onayı bekliyor).
- `ASH_TREE` (`Dişbudak Ağacı` → `MAPLE`): Faz 1'de doğrulandığı üzere `L-K1EY` (`кӏей` = *ясень / ash tree*) `MAPLE`'dan ayrılıp `ASH_TREE`'ye taşınmalıdır.

### C. Aşırı Genel / Doğrulanamayan / Mekanik (14 Kayıt)
`POINTED_NOSED`, `CROTCH`, `GOMLEK`, `TER`, `UPLAND_SLOPE` *(Faz 1'de `LABEL_BROKEN` kesinleşti)*, `SIRA`, `NEEDLES_ARRANGED_IN_A_ROW`, `A_TWENTYSYSTEM_ACCOUNT_SYSTEM`, `MAT_TERM`, `ODD`, `REL_WAKE_WITH_THE_READING_OF_THE_KORAN`, `NEPEREH_CH_BECOME_VISCOUS`, `NEPEREH_SAG`, `VERNACULAR_SOLID` (*zoka* Rusça kalıntı).
