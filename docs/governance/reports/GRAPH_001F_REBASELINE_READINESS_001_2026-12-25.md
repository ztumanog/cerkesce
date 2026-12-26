# GRAPH-001F REBASELINE-READINESS — Salt Okunur Nihai Rapor

**Görev:** GRAPH-001F REBASELINE-READINESS / STRICT READ-ONLY
**Tarih:** 2026-12-25
**Mod:** Salt okunur (bu rapordan bağımsız olarak veri/kod değişikliği, `--apply`, manifest yeniden üretimi, commit ve push yapılmadı)
**Durum:** Final Handoff — 62 kapsam dışı kenar ve tüm açık kümeler REVIEW durumunda bırakıldı.

---

## 0. Düzeltme — hatalı `185 retype` hesabı

Önceki raporda yer alan "185 retype adayı" ifadesi **GEÇERSİZ** kabul edilmelidir (yanlışlıkla `841 − 656 = 185` yapılmıştır). 841 düz tematik kenar ile 656 morfolojik/anatomik kenar ayrık kümelerdir; toplamları **1.497 `THEMATIC_ONLY`** kenarıdır. Doğru dağılım:

| Grup | Adet | Alt dağılım |
|---|---:|---|
| Eşleşen `THEMATIC_ONLY` — düz tema | **841** | 817 `thematic_group` + 24 `antonym`; 245 lexeme |
| Eşleşen `THEMATIC_ONLY` — morfolojik/anatomik | **656** | 600 morfolojik + 56 anatomik (tamamı `via=EYE`); 7 kırık hedef burada |
| **Toplam `THEMATIC_ONLY`** | **1.497** | |
| Eşleşen `REVIEW_REQUIRED` | 375 | Faz 5 karantina adayı |
| Eşleşen `SEMANTIC_CONFIRMED` | 265 | Faz 4 `related` adayı (insan örneklemi şart) |
| Sözleşmede olmayan (yeni) kenar | **62** | 30 lexeme; 3 self-link; tamamı **REVIEW** |
| **Güncel toplam** | **2.199** | 787 lexeme `same_concept_group` |

Kaynak: `public/data/linguistic/lexemes.json` (SHA-256 `6531e5b7…1aff`), `storage/graph_001e_final_siniflandirma.json` (3.628 kayıt), `scripts/task_graph_001f_apply.py`.

---

## 1. 62 kapsam dışı kenarın tam envanteri

62 kenarın tamamı **30 lexeme** üzerinden gelir; hiçbiri `storage/graph_001e_final_siniflandirma.json` içinde yoktur. 3'ü self-link'tir. Tümü **REVIEW** statüsündedir; **hiçbiri otomatik silinmedi veya yeniden türlendirilmedi.**

| # | Lexeme | Form | Lehçe | Kaynak → Hedef | via | Not / anlam |
|---:|---|---|---|---|---|---|
| 1 | L-GHUABZHE | гъуабжэ | COMMON | GREY → CRY | COLOR | gri, boz |
| 2 | L-GHUABZHE | гъуабжэ | COMMON | GREY → NUMB_LIPS | COLOR | gri, boz |
| 3 | L-NEKHRE | нэхърэ | KBD | THAN → MORE | COMPARISON | kıyasla daha |
| 4 | L-NEUZHYM | нэужым | ADY | AFTER → MORE | COMPARISON | sonradan, daha sonra |
| 5 | L-NEKHRI | нэхъри | KBD | MORE → MORE | COMPARISON | **SELF** — daha da çok |
| 6 | L-NEKHAPE | нэхъапэ | KBD | BEFORE → MORE | COMPARISON | daha önce |
| 7 | L-NEKHEY | нэхъей | KBD | WORSE → MORE | COMPARISON | daha kötü |
| 8 | L-KEECHEN | къэчэн | COMMON | CRACK → JOY | EMOTION | çatlamak, patlamak; öfkelenmek |
| 9 | L-KEECHEN | къэчэн | COMMON | CRACK → SOUL_DEPTH | EMOTION | aynı |
| 10 | L-KEECHEN | къэчэн | COMMON | CRACK → DREAM | EMOTION | aynı |
| 11 | L-KEECHEN | къэчэн | COMMON | CRACK → CALM | EMOTION | aynı |
| 12 | L-NEKHUEINSHEU | нэхъуеиншэу | KBD | GREEDY → MORE | COMPARISON | açgözlüce |
| 13 | L-KEELYBYN | къэлыбын | KBD | ANGER → JOY | EMOTION | öfkelenmek, köpürmek |
| 14 | L-KEELYBYN | къэлыбын | KBD | ANGER → SOUL_DEPTH | EMOTION | aynı |
| 15 | L-KEELYBYN | къэлыбын | KBD | ANGER → DREAM | EMOTION | aynı |
| 16 | L-KEELYBYN | къэлыбын | KBD | ANGER → CALM | EMOTION | aynı |
| 17 | L-NEXULHE | нэхулъэ | KBD | DAWN → BLIND | LIGHT | şafak öncesi alacakaranlık |
| 18 | L-NEXULHE | нэхулъэ | KBD | DAWN → DAWN | LIGHT | **SELF** |
| 19 | L-HELSHCHEN | хьэлщэн | COMMON | BEHAVIOR → TRAIT | CHARACTER_HABIT | davranışsal |
| 20 | L-UNK-YBZE | ӀункӀыбзэ | COMMON | LOCK → CAULDRON | TOOL | kilit, kapı kilidi |
| 21 | L-UPKHUE | Ӏупхъуэ | KBD | CURTAIN → TOY | OBJECT | perde |
| 22 | L-UPKHUE | Ӏупхъуэ | KBD | CURTAIN → HARSH | OBJECT | perde |
| 23 | L-VERIFIED-00157 | хьэлыншэу | KBD | MANNER → ILL_MANNERED | BEHAVIOR | kaba saba, terbiyesizce |
| 24 | L-VERIFIED-00671 | мэзэхэ | COMMON | DARKNESS → DARKNESS | DARKNESS | **SELF** — zifiri karanlık |
| 25 | L-VERIFIED-00794 | щыпхъуэн | KBD | BLINDFOLD → TAKE_OFF_CLOTHES | ACTION | gözlerini örtüp kapamak |
| 26 | L-VERIFIED-00794 | щыпхъуэн | KBD | BLINDFOLD → PLAY | ACTION | aynı |
| 27 | L-VERIFIED-00794 | щыпхъуэн | KBD | BLINDFOLD → ERROR | ACTION | aynı |
| 28 | L-VERIFIED-00794 | щыпхъуэн | KBD | BLINDFOLD → SMEAR | ACTION | aynı |
| 29 | L-VERIFIED-00794 | щыпхъуэн | KBD | BLINDFOLD → COUNT | ACTION | aynı |
| 30 | L-VERIFIED-01529 | гуадзэ | ADY | ANNEX → WHEAT | WHEAT | yan ek, ilave parça |
| 31 | L-VERIFIED-01954 | хьэлыншэн | COMMON | ILL_MANNERED → MANNER | BEHAVIOR | kaba ve terbiyesiz olmak |
| 32 | L-VERIFIED-01954 | хьэлыншэн | COMMON | ILL_MANNERED → BE_GREEDY | BEHAVIOR | aynı |
| 33 | L-VERIFIED-01954 | хьэлыншэн | COMMON | ILL_MANNERED → FUSS | BEHAVIOR | aynı |
| 34 | L-KBD-00055 | ӀумэцӀэн | KBD | BE_GREEDY → ILL_MANNERED | BEHAVIOR | açgözlü olmak |
| 35 | L-KBD-00084 | Ӏурылъын | KBD | HOLD_IN_MOUTH → STAND | POSITION | ağzında tutmak |
| 36 | L-KBD-00084 | Ӏурылъын | KBD | HOLD_IN_MOUTH → FORMER | POSITION | aynı |
| 37 | L-KBD-00084 | Ӏурылъын | KBD | HOLD_IN_MOUTH → SIT | POSITION | aynı |
| 38 | L-KBD-00084 | Ӏурылъын | KBD | HOLD_IN_MOUTH → LIE_ON | POSITION | aynı |
| 39 | L-KBD-04087 | пэмэн | KBD | SNIFF → FAINT | SENSE | koklamak |
| 40 | L-KBD-04867 | хьэжэпхъэжэн | KBD | FUSS → ILL_MANNERED | BEHAVIOR | telaşlanmak |
| 41 | L-KBD-04894 | хьэмыгъашхэ | KBD | SHELF → INHOSPITABLE | GREED | tarla kulübesinde raf |
| 42 | L-PAKET | пакет | KBD | THE_ENVELOPE → PACKAGE | polysemy:paket-koli | paket, koli; zarf |
| 43 | L-PEMENYGHE | пэмэныгъэ | KBD | SMELLING → NOSE_SMELL | SMELL_SENSE | koklama |
| 44 | L-PELASHCH1E | пэлъащӀэ | KBD | PHILTRUM → NASAL_SEPTUM | NOSE_PART | burun ile üst dudak arası |
| 45 | L-PELASHCH1E | пэлъащӀэ | KBD | PHILTRUM → NOSE_BRIDGE | NOSE_PART | aynı |
| 46 | L-PELASHCH1E | пэлъащӀэ | KBD | PHILTRUM → NOSTRIL | NOSE_PART | aynı |
| 47 | L-KBDNEW-40906 | ириинын | KBD | PROUD → JOY | EMOTION | gurur duymak |
| 48 | L-KBDNEW-40906 | ириинын | KBD | PROUD → SOUL_DEPTH | EMOTION | aynı |
| 49 | L-KBDNEW-40906 | ириинын | KBD | PROUD → DREAM | EMOTION | aynı |
| 50 | L-KBDNEW-40906 | ириинын | KBD | PROUD → CALM | EMOTION | aynı |
| 51 | L-ADY-SHCHYNA1 | щынаӀ | ADY | FEAR → JOY | EMOTION | korku, kaygı |
| 52 | L-ADY-SHCHYNA1 | щынаӀ | ADY | FEAR → SOUL_DEPTH | EMOTION | aynı |
| 53 | L-ADY-SHCHYNA1 | щынаӀ | ADY | FEAR → DREAM | EMOTION | aynı |
| 54 | L-ADY-SHCHYNA1 | щынаӀ | ADY | FEAR → CALM | EMOTION | aynı |
| 55 | L-ADY-SHCHTEK1AY | щтэкӀай | ADY | FEAR → JOY | EMOTION | korku, kaygı |
| 56 | L-ADY-SHCHTEK1AY | щтэкӀай | ADY | FEAR → SOUL_DEPTH | EMOTION | aynı |
| 57 | L-ADY-SHCHTEK1AY | щтэкӀай | ADY | FEAR → DREAM | EMOTION | aynı |
| 58 | L-ADY-SHCHTEK1AY | щтэкӀай | ADY | FEAR → CALM | EMOTION | aynı |
| 59 | L-ADY-SHCHTE-2 | щтэ | ADY | FEAR → JOY | EMOTION | korku, kaygı |
| 60 | L-ADY-SHCHTE-2 | щтэ | ADY | FEAR → SOUL_DEPTH | EMOTION | aynı |
| 61 | L-ADY-SHCHTE-2 | щтэ | ADY | FEAR → DREAM | EMOTION | aynı |
| 62 | L-ADY-SHCHTE-2 | щтэ | ADY | FEAR → CALM | EMOTION | aynı |

**Özet:**
- **30 lexeme**, 62 kenar.
- **3 self-link:** `L-NEKHRI (MORE→MORE)`, `L-NEXULHE (DAWN→DAWN)`, `L-VERIFIED-00671 (DARKNESS→DARKNESS)`.
- `via` dağılımı: EMOTION 24, COMPARISON 6, BEHAVIOR 6, ACTION 5, POSITION 4, NOSE_PART 3, COLOR 2, LIGHT 2, OBJECT 2, diğer 8 × 1.
- 0 kırık hedef; tüm hedefler `concepts.json`'da mevcut.
- Desen, 2026-12-13 sınıflandırma anlık görüntüsünden sonra eklenen lexeme'lere otomatik hub üreticisinin tekrar bağ eklediğini göstermektedir (çıkarım). Sınıflandırma/kanıt kaydı olmadığından karar üretilemez.
- **Karar: tamamı `REVIEW` — otomatik silme veya retype yok.**

---

## 2. 656 morfolojik/anatomik kenar — sözleşme uyumsuzluğu

- **600`morfolojik`** (276 lexeme; `kanit.morfolojik`: "R-… baskın kökü — morfolojik ilişki, anlamsal yakınlık kanıtı değil") + **56 `anatomik`** (21 lexeme; tamamı `via=EYE`, R-NE kök ailesi).
- `scripts/task_graph_001f_apply.py` bu kenarları `kenar_fazi()` içinde `"2_KARANTINA"` olarak etiketler; ancak `GECERLI_FAZ_ETIKETLERI = {"1","2c","2c1","3","4","5"}` ve `FAZ_AKSIYON` içinde `2_KARANTINA` yoktur. Bu nedenle 656 kenar ne kaldırılır ne de retype edilir.
- `storage/graph_001f_faz0_manifest.json` yalnız Faz 1 (805 kenar) ve Faz 2C-1 (637 kenar) uygulandığını kaydeder; Faz 2 (1.302 morfolojik/anatomik) uygulanmamıştır.
- **7 kırık hedef bu 656'nın içindedir.**

**Çözüm seçenekleri (Mimar kararı; bu raporda uygulanmadı):**
- **A (önerilen):** `2_KARANTINA` fazını koda/sözleşmeye ekle; 656 kenarı `same_concept_group`'dan çıkarıp arşivle (morfolojik bilgi roots/word_families katmanında zaten var).
- **B:** 600'ü `morphological_family`, 56'yı `anatomical_domain` tipine retype et (DTO/UI/validator/test değişikliği gerekir).
- **C:** Kenarlara dokunmadan yeni bir karantina bayrağı/kaydı ekle; UI'da "Doğrulanmamış" bölümünde kalır.
- **D:** Faz 2'yi kalıcı iptal et, kenarlar `same_concept_group` kalsın (001D negatif hükmüyle çelişir).

---

## 3. Ayrı inceleme listeleri

### 3a. 7 geçersiz hedef (concepts.json registry'de yok)

| Lexeme | Form | Kaynak → Hedef (eksik) | via | Sınıf / kanıt |
|---|---|---|---|---|
| L-KHEZYR1UPE | хьэзырӀупэ | CARTRIDGE_CAP → ANTIQUE_BARREL_LOADING_SHOTGUNS | WEAPON_PART | THEMATIC_ONLY / morfolojik |
| L-NEKH | нэхъ | MORE → COMPARISON | COMPARISON | THEMATIC_ONLY / morfolojik |
| L-NEKHAPEM | нэхъапэм | BEFORE → COMPARISON | COMPARISON | THEMATIC_ONLY / morfolojik |
| L-NEHESYN | нэхьэсын | REACH → COMPARISON | COMPARISON | THEMATIC_ONLY / morfolojik |
| L-VERIFIED-02045 | нэхъыбэж | EVEN_MORE → COMPARISON | COMPARISON | THEMATIC_ONLY / morfolojik |
| L-KBD-04930 | хьэщӀэмыгъашхэ | INHOSPITABLE → A_SHELF | GREED | THEMATIC_ONLY / morfolojik |
| L-AUTO-00974 | пэрыузэд | HARQUEBUS → ANTIQUE_BARREL_LOADING_SHOTGUNS | WEAPON_PART | THEMATIC_ONLY / morfolojik |

Hepsi 656 kümesi içindedir. Şu an canlı veride kırık hedef olarak duruyor; `validate:data` bu alanı denetlemiyor.

### 3b. 3 self-link

| Lexeme | Form | Kavram | via | Sınıflandırma |
|---|---|---|---|---|
| L-NEKHRI | нэхъри | MORE → MORE | COMPARISON | yok (62'lik) |
| L-NEXULHE | нэхулъэ | DAWN → DAWN | LIGHT | yok (62'lik) |
| L-VERIFIED-00671 | мэзэхэ | DARKNESS → DARKNESS | DARKNESS | yok (62'lik) |

### 3c. 3 eski tip (string) kayıt

| Lexeme | Form | Kayıt | Kavram |
|---|---|---|---|
| L-SANE | санэ | `"SARAP"` | RIBES |
| L-SANE | санэ | `"GRAPE"` | RIBES |
| L-WIKT-KBD-28512 | зэкъуэшыныгъэ | `"BROTHERHOOD"` | COMMUNITY |

Structured `{type, conceptId, via}` değil; `ConceptExplorerService.collectSemanticRelated` bunları atlar; ancak `scripts/task_graph_001f_apply.py` `canli_indeks()` içinde `iliski.get(...)` çağırdığı için string kayıtlar scripti çalıştırmaz hale getirir.

---

## 4. Manifest yenileme önkoşulları

1. 62 kenar için karar: yeni sınıflandırma kaydı veya açıkça "kapsam dışı → REVIEW/karantina" listesi (bu raporda REVIEW bırakıldı).
2. 656 kenar için sözleşme/faz kararı (Seçenek A/B/C/D) ve `TASK_GRAPH_001F_FAZ3A_CLASSIFICATION_CONTRACT.md` güncellemesi.
3. 7 kırık hedef + 3 self-link + 3 string kayıt temizliği; string kayıtlar script çökmesini önlemek için zorunlu.
4. `lexemes.json` üzerindeki paralel çalışma değişikliklerinin sahibi tarafından kapatılması (temiz sahiplik/baseline).
5. Tüm dosyaların SHA-256'sının yeniden hesaplanması (`lexemes.json`, `concepts.json`, `word_families.json`, `families.json`, `roots.json`).
6. Manifest geçmişi zincirinin ezilmeden yeni rebaseline kaydıyla uzatılması; `onayliArtefaktlar` SHA-256 kilitlerinin planlanması.
7. Faz 4 insan örneklemi, Faz 5 ayrı kabul, faz başına yedek/arşiv/txn ve `--beklenen-*` kapıları; `--dogrula` `gecerli=true` için tüm kümelerin kapanması.
8. Mimar onayı ve sahiplik protokolü.

---

## 5. Karar

- **Uygulama (`--apply`): NO-GO** — manifest hash sapması (`dfd9d236…` vs `6531e5b7…`), 62 kapsam dışı kenar, 656 uygulanamaz karantina kenarı, 7 kırık hedef, 3 self-link, 3 string kayıt ve paralel çalışma ağacı değişikliği.
- **Rebaseline: HAZIRLIK GEREKLİ** — §4 kapatılmadan manifest yenilenmemelidir.
- **62 kenar:** tamamı **REVIEW**; otomatik silme/retype yapılmadı.
- **`185 retype` hesabı:** geçersiz.

*Salt okunur teslim: kanonik veri, manifest, kod, git index'i değiştirilmedi; commit/push yapılmadı.*
