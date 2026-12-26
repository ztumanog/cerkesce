# MORPHEME-MSD-4-ALIAS-REGISTRY-001 — Mimari Karar Raporu

**Tarih:** 2026-12-24
**Mod:** CONTROLLED DESIGN / READ-ONLY DATA
**Görev:** MorphemeV2 geçişi için 15 `R-*` morfem kimliğinin izlenebilir alias defterinin hazırlanması
**Bağlayıcı kararlar:** Görev emri bölüm 2'deki 10 madde (MSD-1/MSD-2 CLOSED, MSD-3 kabul, ad uzayları ayrı, `R-GE` Seçenek C, M3 NO-GO dâhil) aynen uygulanmıştır.
**Önceki raporlar:** MSD-1/2/3 + `MORPHEME_MSD_3_REVIEW_RESOLUTION_001` · `MORPHEME_SCHEMA_DESIGN_001`

---

## 1. HEAD ve Git Durumu

- **HEAD:** `7de8cb40be4a6de078cc1cd12fc47c318cca5e44` — görev emrindeki referans HEAD ile **eşleşiyor**.
- **Dal:** `main`
- **Çalışma ağacı:** Paralel CEFR oturumu değişiklikleri mevcut (`app/admin/yonetim/*`, `src/lib/linguistic/cefr*`, `package.json`, `app/admin/curation/single/page.tsx`) — **dokunulmadı**.
- **Kanonik JSON:** `morphemes.json` / `roots.json` / `word_families.json` / `lexemes.json` — **hiçbiri değiştirilmedi**. Tüm denetimler bellek-içi okumayla yapıldı (`%TEMP%\perf002\msd4_alias_registry.cjs` — repo dışı, salt-okunur).
- **Commit/push:** Yok.
- **Bu görevin teslimatları (untracked):** `MORPHEME_MSD_4_ALIAS_REGISTRY_001.csv` + bu rapor. Defter **hiçbir runtime tüketicisine bağlanmamıştır** ve tasarım gereği bağlanmayacaktır.

---

## 2. 15 Kimliğin Envanteri

morphemes.json'daki `R-*` kayıtları tam liste (doğrulandı: 15/15):

| # | Legacy ID | Biçim | Tür | İşlev (function) | roots.json aynı-ID kökü | Önerilen V2 ID | Durum |
|---|---|---|---|---|---|---|---|
| 1 | `R-GE` | гъэ | prefix | causative (ettirgen) | **R-GE** (гэ, "testis, hayâ") | — (yok) | HOLD |
| 2 | `R-DZHY` | джы | adverb | temporal | — | `M-DZHY` | PROPOSED_KEEP |
| 3 | `R-KHET` | хэт | pronoun | interrogative | **R-KHET** (хъэтӀ, handwriting) | `M-KHET` | PROPOSED_KEEP |
| 4 | `R-ARY` | ары | particle | affirmative | — | `M-ARY` | PROPOSED_KEEP |
| 5 | `R-SYD` | сыда | pronoun | interrogative | — | `M-SYD` | PROPOSED_KEEP |
| 6 | `R-ARA` | аращ | particle | affirmative | — | `M-ARA` | PROPOSED_KEEP |
| 7 | `R-EZY` | езы | pronoun | reflexive | — | `M-EZY` | PROPOSED_KEEP |
| 8 | `R-SER` | сэры | pronoun | emphatic | **R-SER** (ser, Nane) | `M-SER` | PROPOSED_KEEP |
| 9 | `R-ZYR` | зыри | pronoun | negative | — | `M-ZYR` | PROPOSED_KEEP |
| 10 | `R-AUE` | ауэ | conjunction | contrast | **R-AUE** (ауэ) | `M-AUE` | PROPOSED_KEEP |
| 11 | `R-SI` | си- | prefix | possessive (1sg) | — | `M-SI` | PROPOSED_KEEP |
| 12 | `R-UI` | уи- | prefix | possessive (2sg) | — | `M-UI` | PROPOSED_KEEP |
| 13 | `R-ZI` | зи- | prefix | possessive (dönüşlü) | — | `M-ZI` | PROPOSED_KEEP |
| 14 | `R-DI` | ди- | prefix | possessive (1pl) | — | `M-DI` | PROPOSED_KEEP |
| 15 | `R-SHU` | шу | noun | agent (atlı) | **R-SHU** (шу, şölen) | `M-SHU` | PROPOSED_KEEP |

**Referans bütünlüğü (15/15):** lexemes.json'da `morphemeIds` kullanan kayıt sayısı **0**'dır — morfem ad uzayında 15 kimliğin de dış referansı sıfırdır. Her kaydın `exampleLexemeIds` referansları %100 geçerlidir (MSD-3-RR'de 39 kayıt üzerinden 97/97 ölçüldü; kapsama aynı).

**Kaynak/provenans (15/15):** 14 kayıt ve `R-GE` morfem kaydı **kayıtsız** (yapılandırılmış `source` alanı yok). Tek istisna ilişkili morfem tarafında: `M-GA` → Matasović 2010: 46 (**claimed**).

**Kesinlik düzeyi:** 14 öneri **ÖNERİ** (iç kanıt: `type` + `function` alanları; dış kaynak yok). `R-GE` **BELİRSİZ** (uzman kararı bekliyor).

---

## 3. 14 Önerilen V2 Kimliğinin Benzersizlik Kontrolü

- **Kendi içinde benzersizlik:** 14 hedef kimlik (`M-DZHY`, `M-KHET`, `M-ARY`, `M-SYD`, `M-ARA`, `M-EZY`, `M-SER`, `M-ZYR`, `M-AUE`, `M-SI`, `M-UI`, `M-ZI`, `M-DI`, `M-SHU`) birbirinden **tektir** (14/14; mükerrer yok).
- **Envanter boşluğu:** 14 hedef kimliğin **tamamı** mevcut morphemes.json envanterinde **boş** olarak doğrulandı (çakışma 0).
- **Ad uzayı ayrımı notu:** `M-KHET`, `M-SER`, `M-AUE`, `M-SHU` dizgileri roots.json'daki `R-KHET`/`R-SER`/`R-AUE`/`R-SHU` kökleriyle aynı kök-iskeletini taşır, ancak kök tarafı `R-*` biçimini koruduğu için bu bir kimlik çakışması **değildir** — `MorphemeId` (`M-${string}`) ve `RootId` (`R-${string}`) template tipleri ad uzaylarını derleme zamanında ayırır (MorphemeV2.ts, MSD-1).

---

## 4. Beş Root/Morpheme Çakışması

morphemes.json `R-*` ↔ roots.json aynı-ID kökleri (MSD-3'ten devralınan 5 çakışma, bu oturumda yeniden doğrulandı):

| Dizgi | Morfem tarafı (morphemes.json) | Kök tarafı (roots.json) | Biçim farkı |
|---|---|---|---|
| `R-GE` | гъэ, ettirgen öneki | гэ, "testis, hayâ" | **VAR** (гъэ ≠ гэ) |
| `R-KHET` | хэт, sorul zamiri | хъэтӀ, handwriting | **VAR** |
| `R-SER` | сэры, vurgulu zamir | ser, Nane | **VAR** |
| `R-AUE` | ауэ, karşıtlık bağlacı | ауэ, "постепенно…" | yok (dizgi aynı) |
| `R-SHU` | шу, atlı/suvari | шу, şölen | yok (dizgi aynı, anlam farklı) |

- 5'in 3'ünde biçim de farklıdır — iki kayıt tamamen ayrı varlıklardır.
- `R-AUE` ve `R-SHU`'da dizgi aynıdır; ayrım alan semantiğiyle (`rootId` = kök ad uzayı) ve tip sözleşmesiyle çözülür.
- **Bağlayıcı karar 4-5 uyarınca:** roots.json'daki `R-*` kimlikleri ve word_families.json kök referansları **olduğu gibi korunur** — bu görevde ve MSD-5'te kök tarafına hiçbir dokunuş önerilmez.

---

## 5. WordFamily Referans Bütünlüğü

word_families.json'da `R-*` dizgileri geçen kayıtlar (7 referans, 6 WF) — **hepsinin kök ad uzayına ait olduğu `rootForm` kanıtıyla doğrulandı**:

| WF | Alanlar | rootForm | Bağlandığı kayıt |
|---|---|---|---|
| WF-GE | rootId | гэ | roots.json R-GE |
| WF-KHET | rootId, rootIds | хъэтӀ | roots.json R-KHET |
| WF-SER | rootId, rootIds | ser | roots.json R-SER |
| WF-AUE | rootId, rootIds | ауэ | roots.json R-AUE |
| WF-ISA | rootIds | иса | roots.json R-AUE (rootIds içinde) |
| WF-SHUM | rootIds | шум | roots.json R-SHU (rootIds içinde) |
| WF-SHU | rootId | шу | roots.json R-SHU |

**Sonuç:** WF'lerdeki `R-*` dizgileri `rootId`/`rootIds` alanlarındadır ve `rootForm` değerleri roots.json kayıtlarıyla eşleşir — morphemes.json'daki 15 morfeme **hiçbir WF doğrudan referans vermez**. Dolayısıyla 14 kimlik geçişi (ve `R-GE`'nin gelecekteki çözümü) word_families.json tarafında **sıfır referans kırılımı** üretir. Bağlayıcı karar 5 gereği bu referanslara zaten dokunulmayacaktır.

---

## 6. R-GE Geçici Alias Kararı (Seçenek C)

Bağlayıcı kararlar 6-8 uyarınca uygulanan kayıt:

| Alan | Değer |
|---|---|
| Legacy ID | `R-GE` |
| Durum (aliasStatus) | `TEMPORARY_ALIAS` |
| Çözüm (proposedV2Id) | — (kalıcı `M-*` kimliği **atanmadı**) |
| Aday ilişkili morfem (relatedMorphemeId) | `M-GA` (гъэ-, ettirgen öneki, prefix, /ɣa/, Matasović 2010: 46 claimed) |
| Eşdeğerlik (equivalenceStatus) | `UNVERIFIED` — **kesin eşdeğerlik olarak kodlanmadı** |
| Uzman kararı | `REQUIRED` |
| collisionType | `ROOT_ID_COLLISION` + `NAIVE_M_ID_COLLISION` |

**Yapılanlar / yapılmayanlar:**
- Kalıcı `M-*` kimliği **atanmadı**; `M-GA` ile **birleştirilmedi**; `M-GE` ile **eşleştirilmedi**; kayıt **silinmedi**.
- Kanıt temeli (MSD-3-RR'den): `M-GE` (гэ, sıfat soneki, /ɡa/) farklı biçim/işlev/IPA taşıdığından `R-GE` ile eşdeğerliği söz konusu değildir. `M-GA` ise aynı biçim ailesi, işlev, bağlanma ve IPA taşıyan **fonksiyonel ikizdir**; ancak R-GE kaynaksız olduğundan ve PDF erişimi yasak olduğundan eşdeğerlik iddiası doğrulanamaz → `UNVERIFIED`.
- İlerisi: uzman/kaynak turunda (i) ikizlik teyit edilirse birleştirme `R-GE`→`M-GA` alias'ı olarak yalnız Mimar istisnasıyla; (ii) ayrı morfem kararlanırsa `M-GHE4` adayı (MSD-3-RR Bölüm 5.3) devreye girer.
- MSD-5 üretiminde `R-GE`, `legacyIds: ['R-GE']` ile `TEMPORARY_ALIAS` durumunda taşınır; kesin kimlik alanı boş kalır.

---

## 7. Kaynak Belirsizlikleri

- **15 kaydın tamamı kayıksızdır** (yapılandırılmış `source` alanı yok) — alias defterinde `sourceStatus: kayıtsız`.
- Tek istisna ilişkili kayıt `M-GA`'nın kaynağıdır (Matasović 2010: 46) ve o da **claimed** düzeyindedir; sayfa doğrulaması yapılmadı (PDF erişimi görev emirleriyle yasak). Bu nedenle `R-GE`↔`M-GA` eşdeğerliği `UNVERIFIED` olarak işaretlendi ve **kesin akademik iddia üretilmedi**.
- Rol önerileri (10 `lexical_word`, 4 `inflectional` iyelik, `R-GE` causative) iç kanıta (`type`/`function` alanları, biçim gösterimi) dayanır ve **ÖNERİ** düzeyindedir; MSD-3-RR'deki uzman turu önerileri geçerliliğini korur.
- MSD-3 raporlarındaki ölçüm farkları (not-içi provenans 85/91/92; attachment KESİN 209→242) desen kapsamı farklarıdır; veri bu görevde de değişmedi.

---

## 8. MSD-5 için GO/NO-GO Önerisi

**GO (koşullu).** Koşullar:

1. **Alias defteri onayı:** 14 `PROPOSED` kaydın uzman onayı (MSD-3-RR'de tanımlanan toplu kimlik geçiş turu) verilmiş sayılmalı ya da MSD-5 öncesi tek turda teyit edilmelidir.
2. **R-GE taşıma kuralı:** MSD-5 üreticisi `TEMPORARY_ALIAS` kaydını `legacyIds: ['R-GE']` + boş kesin kimlikle taşır; `M-GA` ile otomatik birleştirme ve `M-GE` ile eşleştirme üretim katmanında da **yasak** kalır.
3. **Tek yazıcı ilkesi:** `morphemes_v2.json` yalnız MSD-5'in tek yazıcı betiğiyle, SHA-256 manifest ile üretilir (SCHEMA_DESIGN Seçenek B); bu defter girdi olarak bağlanır ama runtime tüketicisi olmaz.
4. **Bekleyen dilbilimsel kararlar bloklamaz:** M-GHE/M-SH1ON/M-F1EN (kuramsal) ve M-ZEKHE/M-ZEPY (alomorf) alanları BELİRSİZ değeriyle üretime girebilir; bunlar MSD-5 sonrası kürasyonla güncellenir.
5. **Doğrulama kapısı:** MSD-5 çıktısında 373→373 kayıpsızlık, `legacy` gidiş-dönüş, 12 eşsesli grubun korunması ve referans %100'lüğü (MSD-2 ölçümleri) yeniden ölçülür.

**Uygulama yapılmadı:** kimlik migrasyonu çalıştırılmadı, kanonik JSON'a yazılmadı, runtime alias çözümleyici eklenmedi, parser'a dokunulmadı, `morphemes_v2.json` üretilmedi, commit/push yapılmadı. Baş Mimar onayı bekleniyor.
