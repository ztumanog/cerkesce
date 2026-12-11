# TASK-ZL-04 Faz 4 — Gişev 143 Uyuşmazlık × Label Integrity Çaprazlama Raporu

**Tarih:** 2026-12-11  
**Kaynaklar:** [curation/gishev_diff_concepts.csv](file:///d:/projeler/Cerkesce/curation/gishev_diff_concepts.csv) (`143` çift) × [_inceleme/zl04_lexeme_concept_celiski.json](file:///d:/projeler/Cerkesce/_inceleme/zl04_lexeme_concept_celiski.json) × Güncel `lexemes.json` (Batch 65 & 67 sonrası)  
**Makine-Okunur Çıktı:** [_inceleme/zl04_phase4_gishev_crosscheck.json](file:///d:/projeler/Cerkesce/_inceleme/zl04_phase4_gishev_crosscheck.json)

---

## 1. Çaprazlama Özeti (`143 / 143` Kayıt)

| Durum | Adet | Oran | Açıklama |
|---|---:|---:|---|
| **`RESOLVED_IN_B65_B67`** | **`35`** | `%24,5` | Batch 65 (`da8bf34c`) ve Batch 67 (`80616ddc`) ile ortak kanonik kavramda birleştirildi/çözüldü |
| **`FLAGGED_CELISKI`** *(Öncelik: `YANLIS` / `SUPHELI`)* | **`99`** | `%69,2` | Hem Gişev'de farklı kavramda hem de global lexeme↔kavram çelişki taramasında bayraklı |
| **`REMAINING_DIFF`** | **`9`** | `%6,3` | Çelişki bayrağı olmayan meşru yakın anlam / alt-kavram ayrımı |
| **TOPLAM** | **`143`** | **`%100,0`** | **Tüm 143 Gişev uyuşmazlığı çaprazlandı** |

---

## 2. Öncelikli `FLAGGED_CELISKI` Kümesinden Kritik Örnekler (`TASK-ZL-05` / Kürasyon Hedefleri)

1. **`L-ASHCH-2` (`ащ`)**: `conceptId=FLOUR` (*un*), `tr='O / Ona / Onun (Ergatif)'`; Gişev: `ащ ↔ абы` (*тот, того*) → **`HIM` olmalı** (Kategori C kesin yanlış atama).
2. **`L-ARYTI` (`Арыти`)**: `conceptId=ONCE`, `tr='öyleki'`; CSV notu (Bağ): *итак / таким образом / следовательно* → **`THEREFORE` olmalı**.
3. **`L-VERIFIED-00519` (`Къащ`)**: `conceptId=VETCH` (*fiğ bitkisi*) vs Gişev `Къащ ↔ жор` (*крест / haç*) → homonim ayrımı gerekir.
4. **`L-PLHYR` (`Плъыр`)**: `conceptId=GUARD` (*bekçi*) vs Gişev `Плъыр ↔ пщтыр` (*горячий / sıcak*) → Doğu *bekçi* vs Batı *sıcak* homonim ayrımı.
5. **`L-KU` (`ку`)**: `conceptId=CART` (*kağnı*) vs Gişev `Гузэгу ↔ ку` (*середина / orta*) → homonim ayrımı.
6. **`L-KUESHCHHE` (`къущхьэ`)**: `conceptId=OSSETIAN` vs Gişev `Бэлъкъар ↔ къущхьэ` (*балкарец / dağlı*) → etnonim/dağlı ayrımı.
7. **`L-BYBYN` (`быбын`) & `L-AUTO-00507` (`гъэбыбын`)**: `FLUTTER` vs KBD `лъэтэн` (`FLY`) → Batı'da birincil anlam *uçmak* (`FLY` ile çapraz eşleme).

---

## 3. Batch 65 & 67 İle Zaten Çözülen 35 Çift (Kapananlar)

`чэнджэщэгъу`/`джэнджэшэгъу` (`ADVISOR`), `онджэкъ`/`уэнжакъ` (`CHIMNEY`), `чатэ`/`джатэ` (`SWORD`), `бий`/`пыи` (`ENEMY`), `ӏэнтэгъу`/`ӏэфракӏэ` (`ELBOW`), `гущыӏэгъу`/`псалъэгъу` (`INTERLOCUTOR`), `щылыч`/`жыр` (`STEEL`), `гъэхъагъэ`/`ехъулӏэныгъэ` (`SUCCESS`), `мамун`/`номин` (`MONKEY`), `ӏэзэгъу`/`хущхъуэ` (`MEDICINE`), `икъун`/`ирикъун` (`ENOUGH`), `сэхъ`/`сытхъу` (`FROST`), `разэ`/`арэзы` (`CONTENT`), `лые`/`лей` (`EXCESSIVE`), `мары`/`мис` (`HERE_IS`), `пае`/`папщӏэ` (`PURPOSE`) ve ilişkili kayıtlar artık `lexemes.json` içinde ortak kanonik kavramlarda birleşmiştir.
