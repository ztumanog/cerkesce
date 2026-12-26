# AG-DICT-UI-SPACING-CONSISTENCY-081S — NİHAİ TESLİMAT RAPORU

**Proje sahipleri:** Zeki Tuman, Yusuf Tuman  
**Sorumlu:** Antigravity  
**Depo:** `D:\projeler\Cerkesce` (`ztumanog/cerkesce`, dal: `main`)  
**Tarih:** 26 Aralık 2026  
**Başlangıç HEAD (`origin/main`):** `5d14c294c8d5ad94e3b113916a8b56b2d8d3755d`  
**Sertifikalı etiket:** `v1.0.0-data-certified` → `26757bbe3caf11bd5774400e226c9e9852c3a6ce` (değiştirilmedi)  
**Kanonik JSON & bağımlılık değişikliği:** **`0` bayt** (`SHA256_MISMATCHES=0`)  
**M3 canlı entegrasyonu:** **`NO-GO`** (korundu)

---

## 1. Merkezi CSS Ölçü Tokenları (`app/globals.css`)

| Token | Değer | Kullanım |
|---|---:|---|
| `--ds-max-w` | `1120px` | `SozlukWorkspaceShell` ve `Footer` ortak ana içerik rayı |
| `--ds-radius-card` | `12px` | Tüm ana sayfa, arama, son aramalar ve araç kartları |
| `--ds-pad-card` | `24px` | Masaüstü kart iç boşluğu (`p-4 sm:p-[var(--ds-pad-card)]`) |
| `--ds-gap` | `16px` | Dikey bölüm ve yatay ızgara boşlukları |
| `--ds-h-search` | `48px` | Arama kutuları (`SearchBox`, `UnifiedSearchField`, fiil girişi) |
| `--ds-h-btn` | `40px` | Birincil butonlar (`Ara`, `Çözümle`, `Çek`, `⇄ Yön`) |
| `--ds-h-filter` | `32px` | Filtreler, mod seçiciler, klavye/yardım/ikincil düğmeler ve örnek çipleri |
| `--ds-h-badge` | `24px` | Küçük etiket ve kod rozetleri (`Alfabe`, `ADY`/`KBD`, `TR`/`EN`/`RU`/`AR`, POS) |

---

## 2. Önce / Sonra Hizalama Karşılaştırması

| Alan | Önce (`081R`) | Sonra (`081S`) |
|---|---|---|
| Ana içerik rayı | `max-w-5xl` (1024px) kabuk, `max-w-6xl` (1152px) footer | Ortak `max-w-[var(--ds-max-w)]` (`1120px`) |
| Arama kartı genişliği | `max-w-4xl` (896px) ortalanmış, başlık/kartlardan dar | `w-full` (`1072px` iç içerik) — başlık, son aramalar ve kartlarla birebir aynı sol/sağ hiza |
| Kart köşe/padding/gap | Karma (`rounded-2xl`/`rounded-xl`, `p-3`..`p-6`, `gap-2.5`..`gap-5`) | Ortak `12px` radius, `24px` masaüstü padding, `16px` gap |
| Kontrol yükseklikleri | Varsayılan tarayıcı/Radix boyları (değişken) | Arama `48px`, birincil `40px`, filtre/ikincil `32px`, küçük etiket `24px` |
| Dört dil & lehçe kartları | Gereksiz dikey boşluk, eşit olmayan panel yükseklikleri | Kompakt iç yapı, eşit yükseklik (`372,25px == 372,25px`), `min-w-0 overflow-hidden` |
| Taşma koruması | Uzun etiket/sorgularda potansiyel taşma | `min-w-0`, `overflow-hidden`, `truncate` / `break-words` |

---

## 3. Canlı Tarayıcı Geometrik Ölçümleri (`http://127.0.0.1:3099`)

> Ölçümler standalone üretim sunucusunda (`PORT=3099`, test sonrası kapatıldı) Playwright `boundingBox()` (`getBoundingClientRect()`) ile alınmıştır (`blocked_origins: none`).

### Masaüstü `1280×800` — `/`
- **Başlık `<header>` kartı:** `left: 96,5` · `right: 1168,5` · `width: 1072px`
- **Arama `<section>` kartı:** `left: 96,5` · `right: 1168,5` · `width: 1072px`
- **Dört Dil & Lehçe bölümü:** `left: 96,5` · `right: 1168,5` · `width: 1072px` (`Panel A: 618,66 × 372,25px`, `Panel B: 437,33 × 372,25px`, boşluk **`16px`**)
- **Öne Çıkan Sözcükler:** `left: 96,5` · `right: 1168,5` · `width: 1072px` (ızgara boşluğu **`16px`**)
- **Korpus Özeti kartı:** `left: 96,5` · `right: 1168,5` · `width: 1072px`
- **Footer iç rayı (`footer > div`):** `left: 72,5` · `right: 1192,5` · **`width: 1120px`** (`1120px - 48px` yan padding = `1072px`)
- **Kontrol yükseklikleri:** Arama `TextField.Root` **`48px`** · `Ara` **`40px`** · POS çipleri / `Latin → Kiril` / `Kiril → Latin` / `Otomatik` / `Arama Modu` / `Çerkesce Klavye` / `Filtreler` / `Yardım` **`32px`** · `Alfabe` / `ADY`/`KBD` / `TR`/`EN`/`RU`/`AR` / lehçe-POS rozetleri **`24px`**
- **Kart iç boşluğu & taşma:** `25px` (`1px` border + `24px` padding), **`0`** kırpılmış alt öğe (`clippedChildren: 0`)

### Masaüstü `1280×800` — `/sozluk/morphology` & `/sozluk/converter`
- **`/sozluk/morphology`:** Kartlar `1072px`, `24px` padding, `16px` gap; giriş `48px`; `Çözümle` & `Çek` `40px`; ikincil/select/yardım `32px`; `RadixSelect`, `RadixSwitch`, `RadixHelpDialog`, `SmartKeyboard` `Escape` **PASS**.
- **`/sozluk/converter`:** Header & referans kartı `1072px`, I/O kartları `528px + 16px + 528px`, `24px` padding; `⇄ Yön` `40px`; `Klavye`/`Kopyala`/`Temizle`/`Alfabe & Sesletim`/`Yardım`/örnekler `32px`; `RadixHelpDialog` & `SmartKeyboard` `Escape` **PASS**.

### Tablet `768×1024` & Mobil `390×844`
- **Tablet `768×1024`:** `/`, `/sozluk/morphology`, `/sozluk/converter` tamamında `htmlWidth: 753px <= 768px`, **`0` yatay taşma**.
- **Mobil `390×844`:** `/`, `/sozluk/morphology`, `/sozluk/converter` tamamında `htmlWidth: 375px <= 390px`, **`0` yatay taşma**; `Araçlar` Radix Dropdown Menu `6` öğeyle ekran içinde açıldı (`208×206px`); `/sozluk/converter` referans tablosu `RadixScrollArea` içinde güvenle kaydırıldı.
- **Hatalar:** **`0`** konsol hatası · **`0`** HTTP `>= 400` ağ hatası.

*(Bloklamayan kozmetik not: Tablet `768×1024`'te `/sozluk/converter` `<h1>` başlığı kartı taşırmadan son harfi alt satıra sarmaktadır.)*

---

## 4. Doğrulama Kapıları

| Kapı | Komut | Sonuç |
|---|---|---|
| 1 | `npx tsc --noEmit` | **0 hata** |
| 2 | `rtk npm run validate:data` | **57/57 PASS** |
| 3 | `rtk npm run test:cert` | **23/23 dosya · 103/103 PASS** (`8,09s`) |
| 4 | `rtk npx vitest run` | **284/284 dosya · 1.616/1.616 PASS** (`120,35s`, `uiSpacingConsistency081S.test.ts` dahil) |
| 5 | `npm run build` | **PASS** (`Compiled 19,0s`, `TypeScript 13,8s`, `64/64` statik sayfa) |

---

## 5. Kanonik JSON ve Bağımlılık SHA-256 Bütünlük Doğrulaması (`0` Bayt Değişim)

| Dosya | Bayt | SHA-256 (Başlangıç = Bitiş) |
|---|---:|---|
| `public/data/linguistic/lexemes.json` | 81.854.217 | `CECDA1328AC4FA3E1015EDB5933CE18161313BB59F5ED19C444BEC56E5FFADF8` |
| `public/data/linguistic/roots.json` | 3.263.666 | `98890714A80A28BB4BB6B41183C7563D74A4DDB8C6025EDD677E945185C45B74` |
| `public/data/linguistic/word_families.json` | 2.910.232 | `800A8E913B8C502D5FFE356BB163A5917F2198C682BB6A9C33DF9D71B0F76BA7` |
| `public/data/linguistic/concepts.json` | 2.466.469 | `F70E08BAD7E69E43EF1B26E79016E8FDECDE61DA1E65E15F4B3A667679ADB03C` |
| `public/data/linguistic/morphemes.json` | 176.300 | `A5F976FDAD550AAC1B31102B2582451C554CEC08FA36696A344F7A094BEB9B3C` |
| `public/data/linguistic/morphemes_v2.json` | 448.583 | `6199BC1CA2B35E3C2DFC6A82934DAA2EB2B55F2376E1381FEB60737A00DCD277` |
| `package.json` | 2.546 | `0C129CEC7B2CB7F4B54883F4EED20B7CD6C836AAA5566EA871921CA02F975ABF` |
| `package-lock.json` | 781.416 | `1E5E8FBB4D45EC67DDC78C790FFAA2A4F6AC391792AFCE7E853F3ED78827CB7B` |

---

## 6. Commit / Parent SHA Haritası

| # | Kapsam | Commit SHA | Parent SHA |
|---|---|---|---|
| 1 | Merkezi ölçü tokenları (`--ds-*`) ve `1120px` ray hizalaması | `269420fe9f67248118cd8dcf71c13cde7b69810a` | `5d14c294c8d5ad94e3b113916a8b56b2d8d3755d` |
| 2 | `48px` arama, `40px` buton, `32px` filtre, `24px` etiket & Son Aramalar hizalaması | `e4352c6842c9948fd72b22218708f681aa6f2a31` | `269420fe9f67248118cd8dcf71c13cde7b69810a` |
| 3 | Dört dil, lehçe, öne çıkan ve korpus kartlarında `12px`/`24px`/`16px` kompakt hizalama | `324d046f0fdff9268d728eb2ed848432fe3e83f8` | `e4352c6842c9948fd72b22218708f681aa6f2a31` |
| 4 | Regresyon testleri (`uiSpacingConsistency081S.test.ts`) ve bu rapor | *(bu commit)* | `324d046f0fdff9268d728eb2ed848432fe3e83f8` |

Paralel oturumun 28 kirli/takipsiz dosyasına dokunulmamıştır. Force push, rebase veya etiket değişikliği yapılmamıştır.
