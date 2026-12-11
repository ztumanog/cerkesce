# P2_EXEC + P3_EXEC + P4_EXEC — Tek Kapanış Raporu

**Tarih:** 2026-12-11  
**Durum:** **CLOSED / VERIFIED** (Baş Mimar onaylı karar revizyonu doğrultusunda `P2` iki aşamalı commit, `P3` ve `P4` ayrı commitlerle uygulandı; tüm doğrulamalar tam geçiş)

---

## 1. Uygulanan Commit Zinciri (4 Atomik Commit)

| Faz | Commit | Kapsam | Sonuç |
|---|---|---|---|
| **P2_EXEC — Paket A** | `f80503dd` | **22 birebir tam eşleşme** (`TR + EN + semantik` %100 uyumlu 0-lexeme relink) | `concept-tr.json` temizlendi + `concept_mapping.json` iz bırakıldı (`18.970`) |
| **P2_EXEC — Paket B** | `11b385b6` | **9 yakın anlam / varyant / uzun ID** 0-lexeme relink + `START_CRYING` TR etiketi (`topraktan çıkmak → ağlamaya başlamak`) | `concept-tr.json` (`18.961`) + `concepts.json` senkron |
| **P3_EXEC** | `ab71da98` | **`AGIT → FUNERAL`** (`L-GHYBZE` `гъыбзэ` taşındı, `FUNERAL` TR → `cenaze, ağıt`, `AGIT` kaldırıldı) + **`BROOM → BROOM_SORGHUM`** (0-lexeme) | `concepts.json` `18.028` aktif + `3` whitelist = `18.031`; `word_families.json` senkron; `conceptRegistryCoverage.test.ts` güncellendi |
| **P4_EXEC** | `8fe87d9a` | **`ABADZEKHI → ABADZEKH`** (0-lexeme ghost kayıt; lexeme taşıması yok) | `ABADZEKHI` `concept-tr.json`'dan kaldırıldı (`18.958`), `concept_mapping.json`'a yönlendirildi |

---

## 2. `SAFE-34` İçinden Son Kapıda Bloklanan 3 Kayıt (Güvenlik Koruması)

`P2_EXEC` öncesi son satır bazlı kontrolde `SAFE-34` içindeki **3 kayıt** gizli hedef uyuşmazlığı nedeniyle **kasten hariç tutulmuştur**:
1. `BREAK_OFF_VERB` (*koparmak, kırmak*) → `TEAR` (`tgt_tr='gözyaşı'` — İngilizce *tear* homonimi!)
2. `EXCHANGE_WITH_BENEFIT` (*peki*) → `GOOD` (*iyi* — birebir değil)
3. `NOVEL` (*roman*) → `ASK` (*sormak, danışmak* — yanlış hedef!)

**Toplam P2 Uygulama:** `22` (Paket A) + `9` (Paket B) = **`31` güvenli relink** (`3` gizli hata bloklandı).

### Paket A (22 Tam Eşleşme)
`BIRD_TYPE→BIRD`, `C_SUCK_OUT→SUCK_OUT`, `EXIST→EXISTENCE`, `FOOTBALLPLAYER→FOOTBALL_PLAYER`, `GATHER_SB_OR_STH_TOGETHER_IN_ONE_PLACE→GATHER_TOGETHER`, `GEOG_1_TROPIC→TROPIC`, `HERITAGE→INHERITANCE`, `HONEY_CLOVER→SWEET_CLOVER`, `INTENT→INTENTION`, `MED_1_THERAPY→THERAPY`, `MED_CONFERENCE_OF_SPECIALIST_DOCTORS→MEDICAL_CONSILIUM`, `MIN_1_QUARTZ→QUARTZ`, `NEPEREH_CH_BURN→STING_BURN`, `NEPEREH_CH_RELENT→SOFTEN`, `NEPEREH_SCREAM→SCREAM`, `NEPEREH_SIGH→SIGH`, `OBSOLETE_CHARM→ATTRACTIVENESS`, `SPITTLE→SPIT`, `TYPE_ADJECTIVE_DEFINITIONS_1_FULL→FULL`, `TYPE_NOUN_DEFINITIONS_1_CRACK→CRACK`, `TYPE_NOUN_DEFINITIONS_1_SUBTRACTION→SUBTRACTION`, `TYPE_NUMBER_DEFINITIONS_1_SIXTEENTH→SIXTEENTH`.

### Paket B (9 Varyant / Uzun ID)
`BEGIN_CRYING_WHILE_AMIDST_OR_AMONG_SB→START_CRYING` *(+ `START_CRYING` TR düzeltmesi)*, `FOREHEAD_DUTY→DUTY`, `HEAD_COVER→PUT_ON_HEAD`, `JEANS→BLUCIN`, `KUBAN_RIVER→RIVER`, `UPPER_AND_LINING_OF_THE_SAME_MATERIAL→MATCHING_LINING`, `WHITEWASH_OR_SMEAR_STH_FROM_TOP_TO_BOTTOM→SMEAR_COAT`, `ZHY_EMBOSSED_ON_THE_SKIN_IN_THE_FORM_OF_ORNAMENT→LEATHER_EMBOSSING`, `ZHY_MUSICIAN_PLAYING_THE_FLUTE_ADYGSKOJ→FLUTE_PLAYER`.

---

## 3. Doğrulama Sonuçları

| Kontrol | Sonuç |
|---|---|
| `npm run report:governance` | **0 hata** (`Üyesiz root/WF: 0`, `WF asılı concept: 0`) |
| `npm run validate:data` | **29/29 PASS** (`41.384` lexeme, `4.670` kök, `7.941` WF, `0` sapma) |
| `src/tests/conceptRegistryCoverage.test.ts` | **3/3 PASS** (`18.028` aktif + `3` whitelist = `18.031`) |
| `npm run test:cert` | **92/92 PASS** (`22/22` dosya) |

---

## 4. Sonraki Aktif Kalite Hattı (Baş Mimar Yeni Öncelik)

1. **`TASK-ZL-04 Wave 2` kalan duplicate label grupları** (Türkçe-echo birleşme havuzu `~35+` çift + kalan şüpheli gruplar)
2. **Gişev `107` unresolved mismatch** (gerçek homonim / lehçe ayrımı kürasyonu)
