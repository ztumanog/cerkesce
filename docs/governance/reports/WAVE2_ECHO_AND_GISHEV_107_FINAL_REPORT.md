# TASK-ZL-04 Wave 2 (36 Türkçe-Echo Birleştirme) + Gişev 107 Unresolved Kapanış Raporu

**Tarih:** 2026-12-11  
**Durum:** **CLOSED / VERIFIED** (`validate:data` **29/29 PASS**, `report:governance` **0 hata**, `conceptRegistryCoverage.test.ts` **3/3 PASS**, `test:cert` **92/92 PASS**)

---

## 1. TASK-ZL-04 Wave 2 — 36 Türkçe-Echo Duplikat Birleştirmesi (`905e7e25`)

**Script:** [_inceleme/wave2_echo_merges_b72.py](file:///d:/projeler/Cerkesce/_inceleme/wave2_echo_merges_b72.py)

Aynı anlam, aynı referent ve aktif kanonik İngilizce kavram şartını `%100` sağlayan **36 Türkçe-echo duplikat kavram** (`46` lexeme, `38` WF senkron) kanonik İngilizce kavramlarıyla birleştirildi ve `concept_mapping.json`'a kalıcı yönlendirme izi bırakıldı:

- `AKTRIS→ACTRESS`, `AGLAMAK→CRY`, `BAKLA→BEAN`, `BEZELYE→PEA`, `BESINCI→FIFTH`, `BRONSIT→BRONCHITIS`, `CAM→WINDOWPANE`, `CAY→TEA`, `CEHENNEM→HELL`, `CINSEL→SEXUAL`, `DESTAN→EPIC`, `DUSMAN→ENEMY`, `ELMAS→DIAMOND`, `EVCIL→DOMESTICATED`, `EYLEM→ACTION`, `GAZETE→NEWSPAPER`, `HINDI→TURKEY`, `IRKCI→RACIST`, `KALEM→PEN`, `KAZMA→PICKAXE`, `KESER→ADZE`, `KILIC→SWORD`, `MART→MARCH`, `NABIZ→PULSE`, `OGRENCI→STUDENT`, `ULUSLARARASI→INTERNATIONAL`, `URETIM→PRODUCTION`, `VAZO→VASE`, `YUMURTA→EGG`, `KUVET→BATH`, `CIDDIYET→SEVERITY`, `HURDA→SALVAGE`, `IZGARA→GRILL`, `YAYIN→PUBLICATION`, `TESEKKURLER→BLESSING`, `MELEK→REL_ANGEL`.
- **Kasten Hariç Tutulan 4 Çift:** `ALISMAK` (içinde `есэп` *hesap* karışık), `CIZME→FOOTWEAR` (aşırı genel hedef), `YAG→OIL` (*tereyağı* vs *sıvı yağ*), `TUKETMEK→EXHAUST` (*harcamak* vs *bitkinleştirmek*).
- **Güncel Taban:** `concepts.json` `17.992` aktif + `3` whitelist = **`17.995`**, `concept-tr.json` **`18.922`**.

---

## 2. Gişev 143 Uyuşmazlık Tam Kapanış Tablosu (`143 / 143`)

**Makine-Okunur Çıktı:** [_inceleme/gishev_107_classified.json](file:///d:/projeler/Cerkesce/_inceleme/gishev_107_classified.json)

| Kapanış Sınıfı | Adet | Oran | Karar |
|---|---:|---:|---|
| **`ALREADY_RESOLVED`** | **`36`** | `%25,2` | Batch 65 (`da8bf34c`), Batch 67 (`80616ddc`) ve `TASK-ZL-05` (`456e66f8`) ile ortak kanonik kavramda birleştirildi |
| **`FALSE_DIFF_MULTIWORD_KBD`** | **`12`** | `%8,4` | **CLOSED (İşlem Yok):** Gişev'deki çok kelimeli KBD ifadesi ilk kelimeye kesildiği için sahte uyuşmazlık (`абы щыгъуэ`, `псы ӏуфэ` vb.) |
| **`HOMONYM_OR_DIALECT_SENSE_DIFF`** | **`56`** | `%39,2` | **CLOSED (Ayrı Tutulur):** Gerçek lehçe-arası homonim veya farklı birincil anlam (`псынэ`, `лъэтэн`, `ку`, `дэ`, `плъыр`, `щхъуэ` vb.) |
| **`NEAR_SYNONYM_GRANULARITY`** | **`39`** | `%27,3` | **CLOSED (Granülarite Farkı):** Meşru yakın anlam / alt-kavram ayrımı (`FLY↔PASS_BY`, `BARN↔SHED`, `COLUMN↔POST_SUPPORT`, `SPLIT↔BREAK`, `HOOK↔WELL_HOOK` vb.) |
| **TOPLAM** | **`143`** | **`%100,0`** | **Gişev 143 kuyruğu tamamen kapatıldı** |

---

## 3. Doğrulama

- `npm run report:governance`: **0 hata** (`Üyesiz root/WF: 0`, `WF asılı concept: 0`)
- `npm run validate:data`: **29/29 PASS** (`41.384` lexeme, `4.670` kök, `7.941` WF, `0` sapma)
- `src/tests/conceptRegistryCoverage.test.ts`: **3/3 PASS** (`17.992` aktif + `3` whitelist = `17.995`)
- `npm run test:cert`: **92/92 PASS** (`22/22` dosya)
