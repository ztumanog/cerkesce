# AG-DICT-DATA-INTEGRITY-111 — Hedefli POS, Concept ve Yazım Düzeltmeleri Raporu

**Tarih:** 2026-12-27
**Başlangıç HEAD:** `a66db3b3a298841ea082d56321f97db4b6d5d35e` (`HEAD == origin/main`)
**Mod:** Yalnızca kaynakla doğrulanmış hedef alanlar (`14` alan / `5` lexeme)
**M3 Canlı Entegrasyon:** **`NO-GO`** (korundu)
**Sertifikalı Etiket:** `v1.0.0-data-certified` → `26757bbe3caf11bd5774400e226c9e9852c3a6ce` (korundu)

---

## 1. Paralel Çalışma Kontrolü

- `git status --short` başlangıçta `public/data/linguistic/` altında **hiçbir değişiklik göstermedi** (yalnızca başka oturumlara ait `src/components/Footer.tsx`, `output/`, `scripts/*` ve izlenmeyen `100/102/MSD7` belgeleri; hiçbirine dokunulmadı).
- Uygulama betiği `lexemes.json` SHA-256 değerini **yazmadan önce iki kez** beklenen tabanla (`12C78675…087D6A`) karşılaştırdı; eşzamanlı değişiklik tespit edilmedi. Bu nedenle `DEFERRED_PARALLEL_EDIT` gerekmedi.
- Yazım biçimi bayt düzeyinde korunur (kompakt JSON, `ensure_ascii=False`, sondaki satır sonu yok; değişiklik öncesi gidiş-dönüş testi birebir eşleşti). Yedek yalnızca yerel oturum klasöründe tutuldu (commit edilmedi).

---

## 2. Dört Hedefin Kararları

Tam karar tablosu: [`AG_DICT_DATA_INTEGRITY_111_DECISIONS.csv`](AG_DICT_DATA_INTEGRITY_111_DECISIONS.csv) (`15` satır).

| Hedef | Lexeme | Karar | Önce | Sonra | Kaynak kanıtı |
|---|---|---|---|---|---|
| **A. `хы`** | `L-KHY` (COMMON, `SEA`) | **`VERIFIED_FIX`** | `pos` / `partOfSpeech` = `num` | `noun` | `0.Ady-Ady_AIG` (*I море · II пчъ. шесть*), `30.Ady-Rus_ThreeVolumes` (*ХЫ2 Море*), `8.Ady-Tur_Huvaj` (*ХЫ I DENİZ · II ALTI*), `17.Kbd-En_Amjad` (*sea; ocean*) |
| A (not) | `L-NUM-6` (COMMON, `SIX`) | `ALREADY_CORRECT` | `num` | değişmedi | Sayı eşsesli kaydı ayrı tutulur |
| **B. `гъуэ`** | `L-KBD-GHUE-BLEATING`, `-PROSPERITY`, `-RED` (KBD) | **`VERIFIED_FIX`** (`translations.tr/en/ru`) | Üçünde de `L-GHUE` BURROW kopyası: *oyuk, in…* / *warren, den…* / *нора, логово* | Kaydın kendi kaynaklı `senses[0]` + üst düzey değerleri (*meleme (koyun)*, *refah, geçim bolluğu (esk.)*, *açık kızıl; kula (at donu)* ve EN/RU karşılıkları) | `18.Kbd-Ru&En` (*i нора · ii светло-рыжий · iv блеяние · v устар. достаток*), `17.Kbd-En_Amjad` (*burrow · light-yellow/dun · act bleating*), `5.Ady-Rus_Qarden` (*III блеяние*) |
| B (Concept) | aynı üç kayıt + `L-GHUE` | `ALREADY_CORRECT` | `BLEATING` / `PROSPERITY` / `RED_HAIRED` / `BURROW` | değişmedi | Concept atamaları zaten doğruydu; uyuşmazlık `translations.*` kopyasından kaynaklanıyordu (108-IMPL sonrası kanonik alan olarak görünür hâle gelmişti) |
| B (AR) | aynı üç kayıt | `CONFLICT_REQUIRES_REVIEW` | `translations.ar` = *جحر، وكر، حفرة* (yuva) | değişmedi | Yerelde bu anlamlar için KBD–AR kaynağı yok; silme/ boşaltma yapılmadı |
| **C. `гъо`** | `L-BITKI-00054` (ADY, `BURROW`), `L-ADY-GHO-RED` (ADY, `RED_HAIRED`) | `ALREADY_CORRECT` | — | değişmedi | `0.Ady-Ady_AIG`, `33.Ady-Rus-1960`, `30.ThreeVolumes` (*ГЪО1 рыжий · ГЪО2 нора*) |
| C | `L-ADY-GHO-GOAL` (ADY, `SPORTS_GOAL`) | **`INSUFFICIENT_EVIDENCE`** | `conceptId=SPORTS_GOAL`, `translations.*` = RED_HAIRED kopyası | değişmedi | Hiçbir yerel kaynak *гъо = kale (spor)* anlamını tanıklamıyor (AIG, ThreeVolumes, 1960, Adam, Huvaj yalnızca *рыжий / нора / time*). Concept değişikliği açık kanıt gerektirdiğinden kayıt incelemeye bırakıldı |
| **D. `L-AUTO-00516`** | `гъэхуэдэн` (COMMON, `FELT_MAKING`) | **`VERIFIED_FIX`** | `шерcть` (Latin `c`, U+0063) ×3 | `шерсть` (Kiril `с`, U+0441) | Kanonik alan `translations.ru`; aynı değerin birebir kopyaları `ru` ve `senses[0].ru`. Hata `data/corpus/kbdwiktionary-dump.xml` kaynağının kendisinde de bulunuyor; aynı açıklama sözcüğü ilk geçişte doğru yazıyor. Ham döküm değiştirilmedi |

> **Ek gözlem (111-AR ile çözüldü):** İlk 111 çalışmasında `CONFLICT_REQUIRES_REVIEW` olarak bırakılan `L-KHY.translations.ar` = *ستة; بحري* değeri, kullanıcı onayı ve `2.Ady-Ara.json` (Lash 2013: *I البحر / II ستة*) kaynağına dayanılarak aşağıdaki §7 ek düzeltmesiyle `بحر` olarak güncellenmiştir (`L-NUM-6` = *ستة* korundu).

---

## 3. Uygulanan Alan Farkları (`14` alan, diff kalkanı ile doğrulandı)

| Lexeme | Alan(lar) |
|---|---|
| `L-KHY` | `pos`, `partOfSpeech` |
| `L-KBD-GHUE-BLEATING` | `translations.tr`, `translations.en`, `translations.ru` |
| `L-KBD-GHUE-PROSPERITY` | `translations.tr`, `translations.en`, `translations.ru` |
| `L-KBD-GHUE-RED` | `translations.tr`, `translations.en`, `translations.ru` |
| `L-AUTO-00516` | `translations.ru`, `ru`, `senses.0.ru` |

- Uygulama betiği, `48.729` kaydın tümünü alan düzeyinde karşılaştırdı: **beklenmeyen fark `0`**, eksik onaylı fark `0`.
- `canonical-impact-guard.ts --base-ref HEAD`: `modified=5`, `added=0`, `removed=0`, `block=0`, `invariantViolation=0`.

---

## 4. Değişmezlik Kontrolleri

- Lexeme sayısı: `48.729` (değişmedi) · ID'ler değişmedi.
- Lehçe dağılımı: `ADY 9.292 · KBD 33.242 · COMMON 6.195` (değişmedi).
- POS dağılımı: `noun 22.669 → 22.670`, `num 135 → 134` (yalnızca `L-KHY`).
- Tüm Concept referansları geçerli (`SEA`, `SIX`, `BURROW`, `BLEATING`, `PROSPERITY`, `RED_HAIRED`, `SPORTS_GOAL`, `FELT_MAKING` aktif).
- Root, WordFamily, Morfem, Concept dosyaları ve sözlük katalogları değişmedi.

| Dosya | Önce | Sonra |
|---|---|---|
| `public/data/linguistic/lexemes.json` | `12C7867518FB83A30260D16A93B8AFB859C9E5F41F386C49DF9C5B1DC5087D6A` | `D6C8339C2D676A83B56E6C2E2276DAD475C112A48CEA9400125CA72BFD3B041C` |
| `roots.json`, `word_families.json`, `families.json`, `concepts.json`, `morphemes.json`, `morphemes_v2.json`, `morpheme_sources.json`, `public/data/dictionaries.json`, `src/data/dictionaries.json` | — | **`9/9 UNCHANGED`** |

---

## 5. Testler

Yeni regresyon paketi: [`src/tests/governance/DataIntegrity111.test.ts`](../../../src/tests/governance/DataIntegrity111.test.ts) (`6/6 PASS`) — sayı/lehçe/ID korunumu, `хы` eşsesli POS ayrımı, `гъуэ` kanonik çevirileri, `meleme` / `нора` arama sızıntı kontrolü, `гъо` Concept korunumu, `шерсть` Kiril yazımı.

| Kapı | Sonuç |
|---|---|
| `npm run validate:data` | **`57/57 PASS`** |
| `npx tsc --noEmit` | **`0` hata** |
| `npm run test:cert -- --maxWorkers=2` | **`23/23` · `103/103 PASS`** |
| `npx vitest run --maxWorkers=2` | Commit sonrası tek temiz koşu (sonuç teslim özetinde) |
| `npm run build` | **`65/65` sayfa PASS** |
| `git diff --check` | **`0` hata** |

> `CanonicalIntegrityGuard046` testi #9, çalışma ağacını `HEAD` ile karşılaştırır; onaylı veri değişikliği commit edilmeden önce doğal olarak `REVIEW` döner (`block=0`, `invariantViolation=0`). Bu nedenle tam Vitest koşusu commit sonrası, push öncesi temiz ağaç üzerinde yeniden çalıştırıldı.

---

## 6. Git

- Commit: `fix(data): apply verified POS, translation and orthography fixes for хы, гъуэ, L-AUTO-00516 (AG-DICT-DATA-INTEGRITY-111)`
- Kapsam: `lexemes.json`, `public/admin-reports/*.json` (yenilenen yönetişim raporları), `DataIntegrity111.test.ts`, bu rapor ve karar CSV'si. Başka ajan dosyaları stage edilmedi; force push / rebase / etiket değişikliği yok.

---

## 7. Onaylı Ek Düzeltme — `L-KHY` Arapça Karşılığı (`111-AR`)

- **Tarih / Taban HEAD:** `2026-12-27` · `db01c426b17cef3799f186b93840aa162a722378` (`HEAD == origin/main`)
- **Kullanıcı kararı:** `хы` eşseslileri birleştirilmeden ayrı tutulacak; `L-KHY` (`COMMON`, `noun`, `SEA`, tek anlam) Arapça karşılığı **`بحر`** yapılacak, sayı eşseslisi `L-NUM-6` (`COMMON`, `num`, `SIX`, **`ستة`**) değiştirilmeyecek.
- **Kaynak kanıtı:** `2.Ady-Ara.json` (Lash 2013: *I البحر / II ستة*) iki eşsesliyi ayırır; önceki `ستة; بحري` değeri `13.Kbd-Ar-Jonty` birleşik kaydından sızmış sayı (`ستة`) ve sıfat (`بحري`, "denize ait") biçimlerini taşıyordu.
- **Uygulanan alan farkları (`4` alan / `1` lexeme, `48.729` kayıtta beklenmeyen fark `0`):**
  - `L-KHY.translations.ar`: `ستة; بحري` → `بحر`
  - `L-KHY.ar`: `ستة; بحري` → `بحر`
  - `L-KHY.senses[0].ar`: `ستة; بحري` → `بحر`
  - `L-KHY.senses[0].translations.ar`: `ستة; بحري` → `بحر`
- **SHA-256 doğrulaması:**
  - `public/data/linguistic/lexemes.json`: `D6C8339C2D676A83B56E6C2E2276DAD475C112A48CEA9400125CA72BFD3B041C` → `9394DE985CBDC3B316B9CEB5E9A0DF954E178BDB9421D50F376F0AA3E156782C`
  - Diğer `9/9` korunan dosya (`roots.json`, `word_families.json`, `families.json`, `concepts.json`, `morphemes.json`, `morphemes_v2.json`, `morpheme_sources.json`, `public/data/dictionaries.json`, `src/data/dictionaries.json`): **değişmedi**.
- **Regresyon testi:** [`src/tests/governance/DataIntegrity111.test.ts`](../../../src/tests/governance/DataIntegrity111.test.ts) test `7)` eklendi (`7/7 PASS` — `L-KHY` → `بحر`, `L-NUM-6` → `ستة` ayrımı).
- **Commit:** `fix(data): set L-KHY (хы, SEA) Arabic translation to بحر per user approval and Lash 2013 (111-AR)`
- **M3 canlı entegrasyon:** `NO-GO` (korundu).
