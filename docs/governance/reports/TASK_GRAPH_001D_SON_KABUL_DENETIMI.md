# TASK-GRAPH-001D — Semantic Graph MVP Son Kabul Denetimi

**Tarih:** 2026-12-12
**Denetlenen HEAD:** `eb298eb2` (B22 uygulaması sonrası)
**Kanıt düzeyi:** Yerel repo üzerinde doğrudan çalıştırılmış ölçüm + Amaltus teyidi
**Artefakt:** `storage/graph_001d_kenarlar.json` (3.628 kenarın tamamı)

---

## 1. Kontrol Matrisi Sonuçları

| Kontrol | Kabul kriteri | Ölçüm | Durum |
|---|---|---|---|
| Geçersiz concept hedefi | 0 | **0** (17.990 SSOT kaydına göre) | ✅ PASS |
| Kendine bağlantı | 0 | **0** | ✅ PASS |
| Mükerrer ilişki | 0 | **0** | ✅ PASS |
| `same_root` | 0 | **0** | ✅ PASS |
| `same_word_family` | 0 | **0** | ✅ PASS |
| `dialect_variant` | 0 | **0** (B22: 104 kenar eb298eb2 ile kaldırıldı) | ✅ PASS |
| `concept_mapping` kenarı | 0 | **0** | ✅ PASS |
| `same_concept_group` | doğrulanmış | **örneklemede %40-60 gürültü — aşağıda** | ❌ **FAIL** |
| Concept Explorer başlıkları | doğru | concepts.json tr kaynaklı; coverage testi 3/3 PASS | ✅ PASS |
| Morphology Graph | korunmuş | roots/word_families dokunulmadı; validate sapma kontrolleri 0 | ✅ PASS |
| Build | PASS | Next.js build tamam (statik + dinamik sayfalar) | ✅ PASS |
| Veri doğrulama | 29/29 | **PASS** | ✅ PASS |

## 2. same_concept_group (3.628) Semantik Örneklemi — BLOKLAYICI BULGU

**Yöntem:** Rastgele 30 kenar (seed 20261212) + en çok bağlı 20 lexeme + 6 şaşırtan formun Amaltus/kayıt teyidi.

### Dağılım

| Sınıf | Adet (30'da) | Örnek |
|---|---:|---|
| Savunulabilir (yakın anlamlar) | ~12 | OVER_FLY→OVER_TEAR (щхьэры- ailesi), LIE_ON→SIT, пэжу→ACTUALLY, псэкӀуэд→DISHONESTY |
| Kaba kategori arkadaşı (zayıf) | ~8 | WORM→CUB (via ANIMAL), Ӏухьэн→HAMMER (via MOVEMENT) |
| **Anlamsal olarak yanlış** | ~10 | aşağıda |

### Yanlış bağlar (lexeme kayıtlarıyla teyitli)

| Lexeme | Kayıt anlamı | Hedef | Sorun |
|---|---|---|---|
| джэнджей (CHICK) | 'piliç yavrusu, civciv' (ru: цыплёнок) | **CALM** | civciv → sakin?! |
| лыжэежэх (SKI) | 'kayak yapma' (ru: катание на лыжах) | **CALM** | kayak → sakin |
| уэрамдэкӀ (SIDE_STREET) | 'ara sokak' (ru: переулок) | **CALM** | sokak → sakin |
| ӀупкӀэу (CLEARLY) | 'anlatımlı' (ru: ясно, живо) | **LIP_CORNER** | belirginlik → dudak köşesi |
| дзэлэшхэн (ANGER) | 'öfke' | **JOY** | **antonimler bağlanmış** |
| ӀугъэкӀыжын (REMOVE) | 'çıkarmak' | **APPROACH** | zıt yönlü eylemler |

### Kök neden

Kenarlar **kaba tematik kategorilerden** üretilmiş (via: EMOTION, MANNER, MOVEMENT, ANIMAL...). `EMOTION` kategorisi CALM/JOY/SOUL_DEPTH gibi **hub kavramlara her şeyi bağlıyor** — kaynak lexeme'in anlamı ile hedefin ilgisi denetlenmemiş. Örneklemdeki EMOTION-via kenarlarının 6'sından 4'ü lexeme'in kendi kavramıyla çelişiyor.

Not: bazı şaşırtan bağların ikinci-anlam açıklaması olabilir (ищӀыӀум 'yukarıdan' + 'sevinçle' — KBD'de радостно anlamı var); ancak джэнджей/лыжэежэх/уэрамдэкӀ için kayıt anlamlarıyla hiçbir köprü yok.

## 3. En Çok Bağlı 20 Lexeme

Hepsi 5 bağ taşıyor; iki küme: (a) щыкъу ailesi (IN_LAWS ↔ WIFE_MOTHER/SISTER/BROTHER/FATHER) — **doğru** hısımlık öbeği; (b) гу- türevleri (JOY ↔ SOUL_DEPTH/DREAM/CALM/GRIEF/HOPE) — кalp-kökü morfolojik yakınlık, "anlamsal" etiketi tartışmalı ama savunulabilir.

## 4. Hüküm ve Öneri

**Semantic Graph MVP kapanışı ÖNERİLMEZ** — mekanik kontrollerin tamamı geçerken `same_concept_group` kümesi semantik doğruluk testini geçemiyor (%40-60 gürültü).

Önerilen düzeltme yolları (mimar seçimi):
1. **Filtre:** via=EMOTION/MANNER/STATE gibi hub-kategorili kenarları çıkar; yalnız lexeme-düzeyi kanıtlı kalsın (щхьэры- ailesi gibi morfolojik öbekler + hısımlık öbekleri) — tahmini kalan: ~1.500-2.000 kenar
2. **Retype:** kalanları `thematic_group` olarak yeniden adlandır ve UI'da "Anlamsal İlişkiler" değil "Tema Grubu" olarak göster
3. **Yeniden üretim:** kenarları lexeme çevirilerinin kelime örtüşmesiyle doğrula (benim P2 granülarite yöntemimin grafa uygulanması)

## 5. B22 Yönetişim Kaydı (kapanış belgesine işlenecek)

`dialect_variant` tipindeki 104 kenar, B22 hükmüyle eşsesli (homonim) çarpışma olarak tanımlandı ve `eb298eb2` ile 86 lexeme kaydından kaldırıldı. Silinmedi: tam liste `storage/_archive/dialect_variant_104_*_B22-esli.json` arşivinde korundu (geri alınabilir). Kaldırma gerekçesi: kenarlar aynı yüzey biçimini paylaşan **farklı kelimeleri** (тырку: TURK/TUMOR; шхэн: EAT/PLASTER/SCRATCH) lehçe varyantı olarak yanlış bağlamıştı; gerçek lehçe varyantları `dialectVariants` alanında (ADY≠KBD biçim farkıyla) taşınıyor olmalıdır.

---
*Salt-okunur denetim: yeni veri üretilmedi, veri dosyalarına yazılmadı. Build + validate + testler bu HEAD'de PASS.*
