# AG-DICT-RADIX-DESIGN-SYSTEM-081R — NİHAİ TESLİMAT RAPORU

**Proje sahipleri:** Zeki Tuman, Yusuf Tuman  
**Sorumlu:** Antigravity  
**Bağlı görev:** `AG-DICT-RELEASE-MASTER-081-087`  
**Depo:** `D:\projeler\Cerkesce` (`ztumanog/cerkesce`, dal: `main`)  
**Tarih:** 26 Aralık 2026  
**Başlangıç HEAD (`origin/main`):** `673d32495ce17237b12067e18c40fb35b02684a6`  
**Sertifikalı etiket:** `v1.0.0-data-certified` → `26757bbe3caf11bd5774400e226c9e9852c3a6ce` (değiştirilmedi)  
**Yeni npm bağımlılığı:** **`0`** (`package.json` ve `package-lock.json` bayt-birebir değişmedi)  
**Kanonik JSON değişikliği:** **`0` bayt** (`SHA256_MISMATCHES=0`)  
**M3 canlı entegrasyonu:** **`NO-GO`** (korundu)  
**Üretim dağıtımı:** Yapılmadı

---

## 1. Radix UI Kullanılan Bileşenler ve Primitifler

Tüm sarmalayıcılar zaten kurulu olan Radix paketleriyle (`@radix-ui/themes`, `@radix-ui/react-dialog`, `@radix-ui/react-dropdown-menu`, `@radix-ui/react-tooltip`, `@radix-ui/react-scroll-area`, `@radix-ui/react-select`) **`src/components/ui/radix.tsx`** altında merkezîleştirildi ve **`src/components/ThemeSync.tsx`** kök `TooltipPrimitive.Provider` ile sarmalandı.

| Bileşen / Dosya | Kullanılan Radix Primitifi | Sağladığı Somut Fayda |
|---|---|---|
| `src/components/ThemeSync.tsx` | `TooltipPrimitive.Provider` | Uygulama genelinde tek gecikme ve odak yönetimli tooltip sağlayıcı |
| `src/components/ui/radix.tsx` | `Dialog`, `DropdownMenu`, `Popover`, `Select`, `Switch`, `ScrollArea`, `Tooltip`, `Tabs` | Ekran taşma korumalı (`collisionPadding={10}`), `Esc` ile kapanan, ARIA uyumlu ortak sarmalayıcılar |
| `src/components/dictionary/SozlukWorkspaceShell.tsx` | `RadixDropdownNav` (`DropdownMenu`), `RadixHelpDialog` (`Dialog`) | Mobilde (`< sm`) taşmasız araçlar menüsü ve sayfa içi yardım penceresi |
| `src/components/dictionary/ScriptConverterBar.tsx` | `RadixTooltip` | `ADY` (`шъ/жъ/чъ`) ↔ `KBD` (`щ/ж/ч`) ve dönüştürme yönü açıklamaları |
| `src/components/dictionary/SearchBox.tsx` | `RadixTooltip` (+ mevcut `FilterDropdown` `Popover`, `Select`) | Klavye düğmesi açıklaması; odak toggle düğmesindeyken de `Esc` kapatma |
| `src/components/dictionary/SozlukEkrani.tsx` | `RadixHelpDialog` (`SozlukWorkspaceShell` üzerinden) | *Sözlük Kullanım Rehberi* erişilebilir dialog penceresi |
| `app/sozluk/morphology/page.tsx` | `RadixSelect`, `RadixSwitch`, `RadixTooltip`, `RadixHelpDialog` | Native `<select>` / checkbox yerine erişilebilir zaman/kip, lehçe, olumsuz ve ettirgen kontrolleri |
| `src/components/dictionary/DialectConverter.tsx` | `RadixScrollArea`, `RadixTooltip`, `RadixHelpDialog` | Referans çiftleri tablosu için taşmasız kaydırma alanı, yön/klavye ipuçları ve yardım dialog'u |

---

## 2. Radix Kullanılmayan Bileşenler ve Gerekçeleri

- **`SmartKeyboard` (`src/components/features/AkilliKlavye.tsx`):** `Popover` içine **alınmadı**; satır-içi (inline) konumlandırma korundu. Gerekçe: `applyNativeElementValue` ile `<input>` / `<textarea>` imleç konumu takibi, `onMouseDown={keepFocus}` odak koruması ve mobil dokunmatik kullanımın bozulmaması.
- **Basit metin girişleri (`<input>` / `<textarea>`), statik bilgi/sözcük kartları (`FeaturedLexemeGrid`, `CorpusStatsBar`, `MultilingualShowcase`) ve standart bağlantılar (`<Link>` / `<a>`):** Radix etkileşim katmanı eklenmesi ek odak/DOM karmaşıklığı yaratacağından yerel semantik HTML olarak korundu.
- **Yönetim / Admin ekranları:** Görev kapsamı gereği toplu yeniden tasarıma alınmadı.

---

## 3. Merkezi Tasarım Değişkenleri ve Koyu Footer

**`app/globals.css` `:root` tasarım tokenları:**
- `--ds-bg: #FAF9F6`
- `--ds-surface: #FFFFFF`
- `--ds-surface-muted: #F3F1EC`
- `--ds-border: #E5E1D8`
- `--ds-text: #292929`
- `--ds-text-muted: #5C5B57`
- `--ds-accent: #0F766E` / `--ds-accent-hover: #115E59`
- `--ds-footer-bg: #18191F`
- `--ds-footer-border: #2A2C36`
- `--ds-footer-text: #F3F4F6`
- `--ds-footer-muted: #AEB4BF`

**Ortak Koyu Footer (`src/components/layout/Footer.tsx`):**
- Arka plan: `var(--ds-footer-bg)` (`#18191F`), ana metin: `var(--ds-footer-text)` (`#F3F4F6`), ikincil metin: `var(--ds-footer-muted)` (`#AEB4BF`).
- Masaüstünde yatay 3 sütun + yatay alt künye (`flex-col md:flex-row`), mobilde alt alta düzenli yerleşim.
- Zorunlu metinler (birebir):
  - `© 2026 Çerkesçe Sözlük ve Dil Korpusu`
  - `Proje Sahibi ve Tasarım: Zeki Tuman`
  - `Geliştirme ve Katkı: Yusuf Tuman`
- Gerçek çalışan bağlantılar: `/sozluk`, `/sozluk/morphology`, `/sozluk/converter`, `/sozluk/alfabe`, `Kaynaklar` (`onKaynaklarAc`), `/privacy-policy.html`, `/cerkesce-sozluk-v1.0.apk`, `https://acikkitap.com.tr`, `https://creativecommons.org/licenses/by-sa/4.0/`, `mailto:acikmektep@gmail.com`, `https://github.com/ztumanog/cerkesce`. **Facebook ve Instagram bağlantıları kaldırıldı.**

---

## 4. Değişen Dosyalar

1. **Commit 1 (Radix Altyapısı):** `src/components/ThemeSync.tsx`, `src/components/ui/radix.tsx`
2. **Commit 2 (Ortak Etkileşimler):** `src/components/dictionary/SozlukWorkspaceShell.tsx`, `src/components/dictionary/ScriptConverterBar.tsx`, `src/components/dictionary/SearchBox.tsx`, `src/components/dictionary/SozlukEkrani.tsx`, `app/sozluk/morphology/page.tsx`, `src/components/dictionary/DialectConverter.tsx`
3. **Commit 3 (Tokenlar & Koyu Footer):** `app/globals.css`, `app/sozluk/morphology/page.tsx`, `app/sozluk/oneri/page.tsx`, `src/components/dictionary/SozlukWorkspaceShell.tsx`, `src/components/dictionary/SozlukEkrani.tsx`, `src/components/dictionary/UnifiedSearchField.tsx`, `src/components/dictionary/DialectConverter.tsx`, `src/components/homepage/CorpusStatsBar.tsx`, `src/components/homepage/FeaturedLexemeGrid.tsx`, `src/components/homepage/MultilingualShowcase.tsx`, `src/components/layout/Footer.tsx`
4. **Commit 4 (Testler):** `src/tests/dictionary/radixDesignSystem081R.test.ts`
5. **Commit 5 (Rapor & güncel rapor özeti):** `docs/governance/reports/AG_DICT_RADIX_DESIGN_SYSTEM_081R_REPORT.md`, `public/admin-reports/data-health.json`

Paralel oturumun 28 kirli/takipsiz dosyası (`UnifiedHeader.tsx`, `src/components/Footer.tsx`, 6 eski `public/admin-reports/*.json`, `MORPHEME_*`, vb.) kapsam dışında bırakılmıştır.

---

## 5. Erişilebilirlik, Görsel Uyum ve Canlı Tarayıcı Sonuçları

Standalone üretim sunucusunda (`http://127.0.0.1:3099`, port `3000`'e dokunulmadı; test sonrası kapatıldı; `blocked_origins: none`):

| Kontrol | Sonuç | Kanıt |
|---|---|---|
| Tasarım tokenları & açık/koyu uyum | **PASS** | `--ds-bg: #faf9f6`, `--ds-surface: #fff`, `--ds-text: #292929`, `--ds-footer-bg: #18191f`, `--ds-footer-text: #f3f4f6`, `--ds-footer-muted: #aeb4bf` doğrulandı |
| Koyu Footer içerik & yerleşim | **PASS** | 3 zorunlu künye satırı; masaüstünde 3 yatay sütun, mobilde alt alta; `0` Facebook/Instagram bağlantısı |
| `/` (`1280×800` & `390×844`) | **PASS** | `Yardım` Dialog açılıp `Esc` ile kapandı; `Filtreler` Popover ekran içinde kaldı; klavye `кӀ` ekledi (`"псы"`→`"пкӀсы"`); odak `Klavyeyi Kapat`'tayken `Esc` klavyeyi kapattı |
| `/sozluk/morphology` (`1280×800` & `390×844`) | **PASS** | `RadixSelect` (7 zaman/kip, 2 lehçe) ve `RadixSwitch` (`aria-checked` `"false"`→`"true"`) çalıştı; `Yardım` Dialog `Esc` ile kapandı |
| `/sozluk/converter` (`1280×800` & `390×844`) | **PASS** | `RadixScrollArea` tablosunda taşma yok (`464,5px` tablo `349px` alanda kaydırıldı); `"Temizle"` kenarlıklı düğme; odak `Kapat`'tayken `Esc` klavyeyi kapattı; `машӀуэ`→`мафӏэ` |
| Mobil `390×844` `DropdownMenu` & yatay taşma | **PASS** | `Araçlar` menüsü 6 öğeyle ekran içinde açılıp `Esc` ile kapandı; tüm 3 rota ve 3 viewport'ta (`1265/1280`, `753/768`, `375/390`) `0` taşma |
| Konsol ve ağ hataları | **PASS** | `0` konsol hatası, `0` HTTP `>= 400` ağ hatası |

**Bloklamayan kozmetik notlar:**
- Tablet `768×1024`'te `/sozluk/converter` `<h1>` başlığı tipografik olarak son harfi alt satıra sarıyor (yatay taşma yok).
- `<body>` Tailwind sınıfında hâlen `bg-white text-slate-900` bulunuyor; `#FAF9F6`/`#292929` tokenları `<main>` sayfa sarmalayıcıları üzerinden uygulanıyor.

---

## 6. Altı Doğrulama Kapısı Sonucu

| Kapı | Komut | Sonuç |
|---|---|---|
| 1 | `npm run report:governance` | **PASS** |
| 2 | `rtk npm run validate:data` | **57/57 PASS** |
| 3 | `npx tsc --noEmit` | **0 hata** |
| 4 | `rtk npm run test:cert` | **23/23 dosya · 103/103 PASS** (`9,24s`) |
| 5 | `rtk npx vitest run` | **283/283 dosya · 1.612/1.612 PASS** (`123,33s` — ilk koşudaki bilinen `SearchCacheConsistency047` `108ms` paralel CPU dalgalanması temiz yeniden koşuda geçti) |
| 6 | `npm run build` | **PASS** (`Compiled 31,1s`, `TypeScript 13,0s`, `64/64` statik sayfa) |

---

## 7. Kanonik JSON ve Bağımlılık SHA-256 Bütünlük Doğrulaması (`0` Bayt Değişim)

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

## 8. Git Commit / Parent SHA Haritası

| # | Kapsam | Commit SHA | Parent SHA |
|---|---|---|---|
| 1 | Radix UI sarmalayıcıları ve `TooltipProvider` altyapısı | `fbcd0bc4badb54ed0e7d34c9f35ca7ad5b84764e` | `673d32495ce17237b12067e18c40fb35b02684a6` |
| 2 | Sözlük, Morfoloji ve Dönüştürücü ortak Radix bileşenleri | `81de9badd0e4509622e33d6ac6b13032a0663357` | `fbcd0bc4badb54ed0e7d34c9f35ca7ad5b84764e` |
| 3 | Merkezi tasarım değişkenleri (`--ds-*`) ve koyu footer | `b728d78bdf13fd71bfaa236c6f6a4a19a442127a` | `81de9badd0e4509622e33d6ac6b13032a0663357` |
| 4 | Regresyon testleri (`radixDesignSystem081R.test.ts`) | `2f40166ec02b9ca5fd58e45047256d757a890441` | `b728d78bdf13fd71bfaa236c6f6a4a19a442127a` |
| 5 | Bu nihai rapor ve güncel `data-health.json` | *(bu commit)* | `2f40166ec02b9ca5fd58e45047256d757a890441` |

---

## 9. Geri Dönüş Yöntemi

Git geçmişi yeniden yazılmadan yalnızca ileri yönlü `git revert` uygulanır (ters sırayla):

```bash
git revert <commit-5-sha> 2f40166ec02b9ca5fd58e45047256d757a890441 b728d78bdf13fd71bfaa236c6f6a4a19a442127a 81de9badd0e4509622e33d6ac6b13032a0663357 fbcd0bc4badb54ed0e7d34c9f35ca7ad5b84764e
```

Force push, rebase veya `v1.0.0-data-certified` etiketi değişikliği yapılmamıştır. Üretim dağıtımı yapılmamıştır.
