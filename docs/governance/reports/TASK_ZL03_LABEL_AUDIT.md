# TASK-ZL-03 — Label Integrity Audit (59 Kümesi)

**Tarih:** 2026-12-11
**Kapsam:** TASK-ZL-02'de relink dışı bırakılan 59 case-only eşleşme kaydı
**Yöntem:** ID↔etiket anlamsal hizası + hedef kavram incelemesi + **Amaltus teyidi** (23 kelime, `_scripts/Almatus_Sozlukleri_Yedek.py kabru`)
**Artefakt:** `docs/governance/status/zl03_label_audit.json` (source/label/target/class/reason)

---

## Özet Dağılım

| Sınıf | Adet | Anlamı |
|---|---:|---|
| **SAFE** | 22 | Etiket ID ile uyumlu, hedef doğru → relink uygulanabilir |
| **MERGE** | 2 | Kaynak ↔ hedef aynı kavram (Amaltus teyitli) → relink uygulanabilir |
| **CORRECT_LABEL** | 15 | Kaynak etiketi bozuk/uydurma → etiket düzeltilmeli, relink sonra |
| **INVESTIGATE** | 20 | Doğrulanamadı veya lexeme yanlış hedefte → derin inceleme |

**Toplam relink uygulanabilir: 24 (SAFE + MERGE)** · Etiket düzeltme kuyruğu: 15 · Açık inceleme: 20

## Kritik Bulgu: 5 Lexeme Yanlış Kavrama Bağlı (Amaltus kanıtlı)

Bu kayıtlarda sorun kaynakta değil, **eşleşen lexeme'in conceptId'sinde** — relink değil, lexeme taşıması gerekiyor (KARAR-16 deseni):

| Kelime | Amaltus kanıtı | Şu anki kavram | Olması gereken |
|---|---|---|---|
| шыгъажэ | скачки (at yarışı) | `PLANT` | `HORSE_RACE` |
| лэныстэ | ножницы (makas) | `CRAFT` | `SCISSORS` |
| пэкъурш | горбоносый (kartal burunlu) | `HAWK` | `HAWK_NOSED` |
| бгъузэ | узкий (dar) | `SURFACE` | `NARROW` (yoksa açılmalı) |
| кӀыӀутелъ | Amaltus'ta yok | `OUTER_GARMENT` | doğrulanamadı |

## SAFE (22) — örnekler

`AGED→ELDERLY`, `BAKIR→COPPER`, `NINE_HUNDRED→NUM_900` (щибгъу=девятьсот), `NEPEREH_1_DRY_PLACES→DRY` (Amaltus: гъущэ=сухой, ADY), `EG_THE_HAIR→HAIR` (щхьэц=волосы), `ZOOL_WOODPECKER→WOODPECKER` (пхъэуӀу=дятел), `SNUB_NOSED→TURNED_UP_NOSE`...

Not: `BATI→WEST` güvenli ama lexeme formu `запад` Rusça — ayrı veri kalitesi notu.

## MERGE (2)

- `AGIT→FUNERAL` — Amaltus: хьэдагъэ = обряд оплакивания (matem ağıtı töreni)
- `BROOM→BROOM_SORGHUM` — Amaltus: жыхапхъэ = сорго веничное (süpürge darısı)

## CORRECT_LABEL (15) — öne çıkanlar

| Kaynak | Bozuk etiket | Önerilen |
|---|---|---|
| `LAKE_POND` | 'Gömlek' | 'Göl, Gölet' |
| `TO_WET` | 'Top' | 'Islatmak' |
| `XABZE` | 'Saygı' | 'Хабзе — Adige töre sistemi' (kendi başına kavram) |
| `DISEASE_IN_HORSES` | 'arazî' | ID çöp; сымаджэ='Hasta' hedefe ait |
| `DRUZHINNIK` | 'kim' | ID çöp; хэт='kim' hedefe ait |
| `IMPORTANT` | 'Önemli' | 'Önemsemek, gönüne dokunmak' (уэим) |
| `THREE_WHIP` | 'Biber' | шыбжий=перец doğru ama kaynak ID çöp |

**Desen:** cw/ct öneri zincirinden gelen 'ID çöp + doğru kelime etiketi' vakaları — etiket kelimeye ait, kavram kimliğine değil.

## INVESTIGATE (20)

Doğrulanamayanlar (Amaltus'ta yok): кӀыӀутелъ, Ӏуэгу, лъейшырыкъу, ТХЫГЪЭДЫЗЭ (büyük harf formu ayrıca şüpheli), ӀувыпӀэ, пэцӀурэ, пытэ · Çok genel 'Sayı' etiketlileri: A_TWENTYSYSTEM_ACCOUNT_SYSTEM, MAT_TERM, ODD · Mimarın MANUAL_REVIEW ikilisi: ALONG_COAST, ASH_TREE (кӀей=клён=akçaağaç; 'Dişbudak' etiketi şüpheli) · Diğer: CROTCH, SIRA, NEEDLES_ARRANGED_IN_A_ROW, REL_WAKE_WITH_THE_READING_OF_THE_KORAN, NEPEREH_SAG, VERNACULAR_SOLID, POINTED_NOSED

## Önerilen Uygulama Sırası

1. **24 relink** (SAFE 22 + MERGE 2) — TASK-ZL-02 betiği genişletilerek
2. **5 lexeme taşıması** — KARAR-16 tarzı düzeltme betiği (Amaltus kanıtı bu raporda)
3. **15 CORRECT_LABEL** — etiket düzeltmeleri (öneriler yukarıda; XABZE özel: kendi kavramı olarak korunmalı)
4. **20 INVESTIGATE** — kelime listesiyle ikinci tur Amaltus/wiktionary taraması

## Zero-Lexeme Sayı Motoru (güncel)

$$\underbrace{965}_{\text{başlangıç}} - \underbrace{120}_{\text{ZL-02}} - \underbrace{24}_{\text{ZL-03 relink}} = \underbrace{821}_{\text{kalan}}$$

Kalan 821 = 15 CORRECT_LABEL + 20 INVESTIGATE + 612 REMOVE_CAND (donuk) − çakışmalar.
