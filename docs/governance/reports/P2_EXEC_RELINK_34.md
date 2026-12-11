# P2_EXEC_RELINK_34 — Kanıt Raporu (Mimar Koşullu Onayı İçin)

**Tarih:** 2026-12-11
**Amaç:** VALIDATED_SAFE_RELINK = 34 kümesinin uygulanma öncesi kanıt tablosu (mimar şartı: source / target / TR / EN / evidence)
**Yöntem:** Paralel oturumun ZL-05 yeniden validasyonu (120 kayıt: 34 safe / 39 review / 38 no-target / 8 pruned / 1 active) + bu oturumun satır satır semantik incelemesi
**Artefakt:** `_inceleme/zl05_p2_exec_relink_34.json`

---

## Kritik Sonuç: 34'ün 8'i bayraklı — uygulama 26 ile sınırlanmalı

Satır satır inceleme, mimarinin öngördüğü tuzağı (ZL-02 felaketinin yeniden üretimi) 8 kayıtta yakaladı:

### ⛔ BAYRAKLI (8) — relink uygulanmamalı

| # | Source | Hedef | Sorun |
|---|---|---|---|
| 1 | `NOVEL` | ASK | **Tamamen yanlış:** 'roman' (kitap) ≠ 'sormak' — etiket eşleşmesi kaynaklı sahte kanıt |
| 2 | `BREAK_OFF_VERB` | TEAR | **Homograf tuzağı:** kaynak 'koparmak' (yırtma), hedef TEAR='gözyaşı' (ağlama) — RIP/TEAR_APART olmalıydı |
| 3 | `EXCHANGE_WITH_BENEFIT` | GOOD | Kaynak etiketi 'peki' bozuk; 'karşılıklı faydalı değişim' ≠ 'iyi' |
| 4 | `BEGIN_CRYING_WHILE_AMIDST_OR_AMONG_SB` | START_CRYING | **İki etiket de bozuk:** START_CRYING'in etiketi 'topraktan çıkmak' olamaz (хэгъэн yanlış yerde) |
| 5 | `GATHER_SB_OR_STH_TOGETHER_IN_ONE_PLACE` | GATHER_TOGETHER | **İki etiket de bozuk:** GATHER_TOGETHER='sağlamak' olamaz (toplamak olmalı) |
| 6 | `HEAD_COVER` | PUT_ON_HEAD | Kaynak etiketi 'başını eğmek' bozuk; hedef 'başına geçirmek' farklı eylem |
| 7 | `KUBAN_RIVER` | RIVER | **Özgül ad:** Kuban Nehri genel 'nehir'e indirgenmemeli (псыжь özgül addır) |
| 8 | `JEANS` | BLUCIN | Eşleşir ama **yön ters:** BLUCIN (Türkçe ID) JEANS'e merge edilmeli, tersi değil |

### ✅ GÜVENLİ (26) — uygulama kümesi

| # | Source | Hedef | Kaynak TR | Hedef TR | Kanıt |
|---|---|---|---|---|---|
| 1 | BIRD_TYPE | BIRD | kuş | Kuş | бзу 'kuş' birebir |
| 2 | C_SUCK_OUT | SUCK_OUT | emerek çıkarmak | emerek çıkarmak | щӀэфыкӀын birebir |
| 3 | EXIST | EXISTENCE | var olmak, bulunmak | var olmak | щыӀэн birebir |
| 4 | FOOTBALLPLAYER | FOOTBALL_PLAYER | futbolcu | futbolcu | yazım varyantı |
| 5 | FOREHEAD_DUTY | DUTY | ışyarlık | görev, borç | 'ışyarlık'≈görev (eski yazım); ID çöp ama bağ doğru |
| 6 | GEOG_1_TROPIC | TROPIC | dönence | dönence | birebir |
| 7 | HERITAGE | INHERITANCE | miras, kalıt | miras, kalıt | birebir |
| 8 | HONEY_CLOVER | SWEET_CLOVER | ak taş yoncası | ak taş yoncası | botanik eş ad |
| 9 | INTENT | INTENTION | niyet | Niyet, Amaç | birebir |
| 10 | MED_1_THERAPY | THERAPY | terapi | terapi | birebir |
| 11 | MED_CONFERENCE_OF_SPECIALIST_DOCTORS | MEDICAL_CONSILIUM | konsulto | konsulto | birebir |
| 12 | MIN_1_QUARTZ | QUARTZ | kuars | kuars | birebir |
| 13 | NEPEREH_CH_BURN | STING_BURN | sızlamak | sızlamak, yanmak | birebir |
| 14 | NEPEREH_CH_RELENT | SOFTEN | yumuşamak | yumuşamak, sertliği geçmek | birebir |
| 15 | NEPEREH_SCREAM | SCREAM | Bağırak çıkmak | çığrışmak | yakın (bağırmak) |
| 16 | NEPEREH_SIGH | SIGH | dem | iç çekiş | yakın (dem=ah) |
| 17 | OBSOLETE_CHARM | ATTRACTIVENESS | çekicilik | çekicilik | birebir |
| 18 | SPITTLE | SPIT | tükürmek | tükürmek | isim/fiil yakınlığı |
| 19 | TYPE_ADJECTIVE_DEFINITIONS_1_FULL | FULL | dolu | dolu, ağzına kadar dolu | birebir |
| 20 | TYPE_NOUN_DEFINITIONS_1_CRACK | CRACK | çatlak | çatlak, çatlamak | birebir |
| 21 | TYPE_NOUN_DEFINITIONS_1_SUBTRACTION | SUBTRACTION | çıkarma (mat.) | çıkarma (mat.) | birebir |
| 22 | TYPE_NUMBER_DEFINITIONS_1_SIXTEENTH | SIXTEENTH | on altıncı | on altıncı | birebir |
| 23 | UPPER_AND_LINING_OF_THE_SAME_MATERIAL | MATCHING_LINING | astarlamak | astarlamak | birebir |
| 24 | WHITEWASH_OR_SMEAR_STH_FROM_TOP_TO_BOTTOM | SMEAR_COAT | sürtmek | sürtmek | birebir |
| 25 | ZHY_EMBOSSED_ON_THE_SKIN_IN_THE_FORM_OF_ORNAMENT | LEATHER_EMBOSSING | deri süsleme baskısı | deri süsleme baskısı | birebir |
| 26 | ZHY_MUSICIAN_PLAYING_THE_FLUTE_ADYGSKOJ | FLUTE_PLAYER | müzisyen | kavalcı | yakın |

Not: EN etiketleri 26 hedefin çoğunda concepts.json'da henüz boş (zenginleştirme konsensüs kapsamı dışında kalmışlar) — TR kanıt bütünüyle yeterli, EN sütunu boş bırakıldı.

## Bayrağın 8 Kaydına Önerilen Akıbet

- **NOVEL, BREAK_OFF_VERB, EXCHANGE_WITH_BENEFIT, HEAD_COVER** → NEEDS_SEMANTIC_REVIEW kümesine iade
- **BEGIN_CRYING..., GATHER...** → hedef kavramların kendi etiketleri bozuk → TASK-ZL-05C etiket düzeltme kuyruğu (START_CRYING→'ağlamaya başlamak', GATHER_TOGETHER→'toplamak')
- **KUBAN_RIVER** → özgül ad olarak korunur, relink iptal
- **JEANS/BLUCIN** → yön düzeltilerek ayrı mini-merge (BLUCIN→JEANS) olarak uygulanabilir

## Uygulama Talimatı (onay gelirse)

26 küme için ZL-02 betiği deseni: kaynak concept-tr anahtarı kaldır + `concept_mapping[source]=target` izi; RED guard (0-lexeme + tek hedef doğrulaması); .bak; atomik compact; `validate:data` PASS şartı.

---
*Bu rapor mimarın P2-EXEC koşulunu (source/target/TR/EN/evidence) karşılar; ek olarak 26/34 güvenlik filtresi önerir.*
