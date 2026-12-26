# MORPHEME-MSD-5-V2-GENERATION-001 — Üretim ve Kabul Raporu

**Tarih:** 2026-12-24
**Mod:** CONTROLLED IMPLEMENTATION
**Sonuç:** **NO-GO — üretim gerçekleştirilmedi.** Görev emri §4.B'nin açık talimatı uyarınca ("Tip sözleşmesi bunu desteklemiyorsa sessizce yeni kimlik uydurma; **NO-GO bildir**") bildirilir.

---

## 1. Başlangıç HEAD ve Git Durumu (Güvenlik Kapısı)

| Kapı | Sonuç |
|---|---|
| HEAD | `7de8cb40be4a6de078cc1cd12fc47c318cca5e44` — referans HEAD ile **eşleşiyor** ✓ |
| Dal | `main` |
| Paralel CEFR çalışması | **Tespit edildi, kapsam çakışması YOK.** Paralel oturum `app/admin/yonetim/*`, `app/api/admin/cefr/*`, `src/lib/linguistic/cefr*`, `src/tests/admin/CefrInventory001.test.ts`, `package.json`/`package-lock.json` ve `public/data/linguistic/cefr_uimap.json` + `storage/cefr_a1_c2_master.json` üzerinde çalışıyor. Benim hedef yollarım (`scripts/build_morphemes_v2.mjs`, `public/data/linguistic/morphemes_v2.json`) ve bağlı referanslarımla (aşağıdaki 4 kanonik dosya) kesişmiyor. |
| Kanonik JSON değişmezliği | `morphemes.json`, `roots.json`, `lexemes.json`, `word_families.json` — **HEAD ile birebir** (diff boş) ✓. (`cefr_uimap.json` değişmiştir; o paralel oturumun kendi dosyasıdır, bu görevin bağlı referansı değildir.) |
| 373 kayıt yeniden sayım | **373** = 358 `M-*` + 15 `R-*` ✓ |
| 15 alias kaydı durumu | MSD-4 defteri doğrulandı: **14 PROPOSED + 1 TEMPORARY_ALIAS** ✓ |
| 14 PROPOSED kesin kabul | **Yapılmadı** — uzman onayı yok ✓ |
| Kapsam çakışması | YOK → güvenlik kapısı geçildi; engel üretim kuralları bölümünde ortaya çıktı (aşağıda) |

Başlangıç kapısı **PASS**; NO-GO kararı kapıdan değil, üretim kuralı B ile tip sözleşmesinin çelişkisinden doğmuştur.

---

## 2. Üretici Dosya

`scripts/build_morphemes_v2.mjs` — **oluşturulmadı.** Gerekçe: üreticinin yazacağı tek doğru tasarım, aşağıdaki kimlik engelinin Mimar kararıyla netleşmesine bağlıdır (üç çözüm yolu, üç farklı üretici tasarımı demektir). Engeli aşmadan üretici yazmak, ya yasağı deler ya da ilk çalıştırmada yeniden yazılacak bir artefakt üretir.

## 3. V2 Envanter Dosyası

`public/data/linguistic/morphemes_v2.json` — **üretilmedi.** İki dosyanın da mevcut olmadığı başlangıçta doğrulandı; hiçbir dosya üzerine kontrolsüz yazılmadı.

---

## 4. Engel Analizi — Neden NO-GO

### 4.1 Kimlik kuralı ile tip sözleşmesinin çelişkisi

Görev emri §4.B aynı anda üç şart koyar:

1. **373 kayıt korunacak** (§4.A) → 15 `R-*` kaydı V2 envanterinde yer almak ZORUNDA.
2. **Onaysız 14 PROPOSED kimlik kalıcılaştırılmayacak**; `R-GE` `TEMPORARY_ALIAS` (proposedV2Id **boş**) korunacak.
3. Kimliği kesinleşmemiş kayıtlar için **V2 sözleşmesine uygun geçici temsil** kullan; sözleşme desteklemiyorsa **NO-GO bildir**.

`MorphemeV2.ts` sözleşmesi 15 `R-*` kaydının bu şartlar altında temsilini **desteklemiyor**:

- **`id: MorphemeId` zorunludur** (`MorphemeV2.ts:270-272`) ve `MorphemeId = \`M-${string}\`` (`MorphemeV2.ts:36`) — `R-*` değerleri tip düzeyinde **reddedilir**. 15 kaydın mevcut kimliğiyle V2 kaydı yazılamaz.
- **Kimlik için açık belirsizlik değeri YOKTUR.** Beş boyutun aksine (`unclassified` / `unknown` / `unspecified`, `MorphemeV2.ts:60-124`) kimlik alanında "kürasyon bekliyor" temsili tasarlanmamıştır.
- **`legacyIds?: LegacyMorphemeId[]`** (`MorphemeV2.ts:339-344`) bağımsız bir geçici temsil DEĞİLDİR: ancak bir `M-*` kimliğinin **altında** izlenebilirlik alanı olarak yaşar. Yani `R-*` kaydını V2'ye taşımak için ya onaylı bir `M-*` kimliği gerekir, ya da kayıt tamamen dışarıda kalır.

### 4.2 Üç yolun üçü de kapalı

| Yol | Durum |
|---|---|
| (a) 15 kaydı `R-*` kimliğiyle yazmak | Tip sözleşmesi reddeder; MSD-6 validator da reddederdi |
| (b) 14 PROPOSED kimliği / yeni ara kimlik uydurup yazmak ("geçici" bile olsa) | Görev emri §4.B: "sessizce yeni kimlik uydurma" + "kalıcılaştırılmayacak" — üretilen JSON'a yazılan kimlik maddileşir ve kalıcılaşır |
| (c) 15 kaydı atıp 358'lik üretim | §4.A "373 kayıt korunacak" ihlali; doğrulama #1 (373/373) baştan geçilemez |

### 4.3 Bu engel öngörülmüştü

- **MSD-2 dry-run raporu, Risk (iii):** "R-GE çözümü gecikirse MSD-5 üretiminde 1 kayıt `legacyIds`'li ara kimlikle geçici yaşamak zorunda kalabilir — bu durumda üretim kuralı netleşmelidir (öneri: **MSD-4 kapısı kapanmadan MSD-5 açılmaz**)." MSD-4 kimlik katmanı kapanmadan kapandı (14 PROPOSED onaysız, R-GE kimliksiz) — engel yalnız R-GE'yi değil, onaysız 14 kaydı da kapsayacak şekilde büyüdü.
- **SCHEMA_DESIGN §5.2:** geçiş modeli, yeni `M-*` kimlik atamasını MSD-4 kürasyon kararına bağlar ("karar kürasyon biletiyle, otomatik değil"). MSD-4 bu kararı bilinçli olarak erteledi (bağlayıcı karar 6-8).
- **MSD-3-RR Bölüm 5.3 / MSD-4 raporu:** `R-GE` için kimlik ataması uzman kararına bağlı; `M-GA` ikizliği doğrulanmadıkça (`UNVERIFIED`) kimlik basılamaz.

---

## 5. Kimlik/Alias Kararları (üretim dışı, durum kaydı)

- **358 `M-*` kaydı:** kimlikleri değişmez, üretim hazır (kimlik engeli yoktur).
- **14 PROPOSED (`R-DZHY`→`M-DZHY` … `R-SHU`→`M-SHU`):** MSD-4 defterinde PROPOSED; **uzman onayı beklemededir** — bu görevde kesinleştirilmedi.
- **`R-GE`:** TEMPORARY_ALIAS, proposedV2Id boş, relatedMorphemeId `M-GA`, equivalence `UNVERIFIED` — **olduğu gibi korundu**; `M-GA` ile birleştirilmedi, `M-GE` ile eşleştirilmedi, kayıt silinmedi.
- **Kök kimlikleri:** hiçbir `R-*` kök kimliği değişmedi; `word_families.json` kök referanslarına dokunulmadı.

## 6. Belirsizliklerin Korunması (tasarım hazır, uygulanmadı)

NO-GO kararı üretimi durdursa da, üretimin belirsizlik kuralları çözülmüş durumdadır ve MSD-5'in yeniden açılışında aynen uygulanacaktır: beş boyutta kanıtsız değerler yazılmaz (alanlar atlanır ya da açık belirsizlik değeriyle yazılır: `unclassified`/`unknown`/`unspecified`); `M-GHE`, `M-SH1ON`, `M-F1EN` `unclassified` kalır; `M-ZEKHE`/`M-ZEPY` alomorf önerileri doğrulanmış veri olarak yazılmaz (yazılacaksa `certainty: 'belirsiz'` ile); tüm bibliyografik atıflar `claimed` düzeyinde kalır; `legacy` bloğu 373 kaydın özgün V1 içeriğini alan düzeyinde kayıpsız taşır.

## 7. SHA-256 Sonuçları

Üretim gerçekleşmediği için yeniden-üretim özdeşliği (doğrulama #10) ölçülebilir değildir. Bilgi kaydı olarak: bu görevde hiçbir kanonik veya kod dosyası değişmedi; `git diff` boş (yalnız bu rapor dosyası eklendi).

## 8. Test ve Build Sonuçları

Kod ve veri değişmediği için test/build kapıları (doğrulama #11-14: `validate:data`, TypeScript, regresyon testleri, production build) **tetiklenmedi** — çalıştırılmaları anlamsızdır, taban çizgi zaten kanıtlanmıştır (MSD-1: 1306/1306, tsc 0, build 64/64). Kanonik V1 JSON değişmezliği (doğrulama #15) ise §1'de kanıtlandı: 4 dosya HEAD ile birebir.

## 9. Değişen Dosyalar

**Yalnızca bu rapor** (`docs/governance/reports/MORPHEME_MSD_5_V2_GENERATION_001_2026-12-24.md`, untracked). Üretici ve V2 envanteri oluşturulmadı; kanonik JSON'lara, parser'a, CEFR dosyalarına, sertifikalı etiketlere dokunulmadı; commit/push yapılmadı.

---

## 10. Çözüm Seçenekleri (Baş Mimar Kararı) ve MSD-6 Önerisi

Engelin aşılması için üç yol — hangisi seçilirse MSD-5 o tasarımla yeniden açılır:

| Seçenek | İçerik | Maliyet | Not |
|---|---|---|---|
| **1 (önerilen)** | **Uzman turu + MSD-4 kapanışı:** 14 PROPOSED kimliği uzman onayıyla APPROVED yap; `R-GE` için nihai karar ver (`M-GHE4` ataması ya da `M-GA` alias'ı — Mimar istisnası). | Tek uzman turu | Referans yüzeyi sıfır olduğu için kimlik riski ölçülmüş olarak düşük; MSD-2/MSD-3-RR/MSD-4 kanıt zinciri hazır. Seçenek 1 ile üretici, MSD-4 defterini doğrudan girdi olarak okur. |
| **2** | **Tip sözleşmesi genişletmesi (MSD-1.1):** `id`'siz, `legacy` + `legacyIds` taşıyan `PendingMorphemeV2` tipi ya da zarf düzeyinde `unresolved` bölümü ekle. | Sözleşme değişikliği + yeni sözleşme testleri | Bekleyen kayıtları süresiz meşrulaştırır; MSD-6 validator'ı da iki kayıt tipini desteklemek zorunda kalır. Yalnız kimlik kararının uzun süre ertelenmesi kaçınılmazsa önerilir. |
| **3 (önerilmez)** | 358 `M-*` üret + 15 `R-*` için ayrı bekleme dosyası | Düşük | 373 tek-dosya bütünlüğü ihlali; doğrulama #1 (373/373) geçilemez; iki kaynaklı envanter M3 öncesi yeni birleşme işi doğurur. |

**MSD-6 için öneri: NO-GO.** Validator'ın doğrulayacağı `morphemes_v2.json` artefaktı bu görevde üretilmedi; MSD-6 ancak MSD-5'in (Seçenek 1 veya 2 ile) tamamlanmasından sonra açılmalıdır. M3 canlı entegrasyon NO-GO aynen geçerlidir.

**Duruyorum — Baş Mimar kararı bekleniyor.**
