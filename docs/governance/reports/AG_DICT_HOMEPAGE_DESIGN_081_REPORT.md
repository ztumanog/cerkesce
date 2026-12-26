# AG-DICT-HOMEPAGE-DESIGN-081 — NİHAİ TESLİMAT RAPORU

**Proje sahipleri:** Zeki Tuman, Yusuf Tuman  
**Sorumlu:** Antigravity  
**Depo:** `D:\projeler\Cerkesce` (`ztumanog/cerkesce`, dal: `main`)  
**Tarih:** 26 Aralık 2026  
**Başlangıç HEAD (`origin/main`):** `f41c204f1bbb8270f8437ababd528d424eb4d539` (RC `6aa3ea3b` üzerinde `0ce9fdb4` ve `f41c204f` commit'leriyle)  
**Sertifikalı etiket:** `v1.0.0-data-certified` → `26757bbe3caf11bd5774400e226c9e9852c3a6ce` (değiştirilmedi)  
**M3 canlı entegrasyonu:** **`NO-GO`** (korundu)  
**Kanonik JSON değişikliği:** **`0` bayt** (`SHA256_MISMATCHES=0`)

---

## 1. Önceki ve Yeni Tasarım Farkları

| Alan | Önceki Durum | Yeni Durum (`081`) |
|---|---|---|
| Zemin ve görsel dil | `bg-slate-50/70` soğuk gri kabuk | Kırık beyaz akademik palet (`bg-[#faf8f4]`, sıcak `border-stone-200/90`, koyu tema tam uyumlu) |
| Görsel motif | Yok | Minimal geometrik Çerkes baklava motifi ayırıcısı (`CircassianMotifDivider`, `aria-hidden="true"`) |
| Sayfa mimarisi | `app/page.tsx` ve `app/sozluk/page.tsx` `'use client'` | Next.js 16 Server Component (`getHomepageInitialData()` build-time yükleme; `○` statik prerender; metadata yalnızca `app/layout.tsx`'te) |
| Arama ve filtre | Merkezi arama kutusu, sonuç sonrası lehçe/dil filtresi | Merkezi arama kartı + anlık sözcük türü filtre çipleri (`Tümü`, `İsim`, `Fiil`, `Sıfat`, `Zarf`, `Diğer`) hem öne çıkan kartları hem canlı sonuçları filtreler |
| Dört dilli tanıtım | Kısa açıklama metni | Ayrı **Karşılık Dilleri (TR/EN/RU/AR)** ve **Çerkesçe Lehçe Kapsamı (ADY/KBD/COMMON)** panelleri + tıklanabilir gerçek örnek aramalar |
| Öne çıkan kartlar | Yalnızca Günün Kelimesi | 6 gerçek kanonik kayıtlı ızgara (`FeaturedLexemeGrid`) + Günün Kelimesi korundu |
| Veri göstergeleri | Ana sayfada yok | `data-health.json`'dan canlı okunan `Lexeme`, `Root`, `WordFamily`, `Aktif Kavram` kartları (sıfır sabit/sahte sayaç) |
| Footer | Koyu zemin, eski telif satırı | Kırık beyaz/sıcak taş tonlu ortak `src/components/layout/Footer.tsx`; masaüstünde dengeli yatay, mobilde alt alta zorunlu künye |

---

## 2. Yeniden Kullanılan Mevcut Bileşenler ve Yeni Modüller

**Korunan / yeniden kullanılan bileşenler (073/075 sözleşmesi bozulmadı):**
- `src/components/dictionary/SozlukWorkspaceShell.tsx` (`aria-current`, `/sozluk/morphology`, `/sozluk/converter`, `overflow-x-hidden`)
- `src/components/dictionary/SearchBox.tsx` (`SmartKeyboard`, `ScriptConverterBar`, `aria-expanded`, `Escape` kapatma; ayrıca `externalQuery` senkronizasyonu ve öneri çipi taşma iyileştirmesi eklendi)
- `src/components/dictionary/GununKelimesiKart.tsx`, `KelimeKarti.tsx`, `KelimeDetayDrawer.tsx`, `FilterDropdown.tsx`, `AramaGecmisi.tsx`
- `src/components/layout/Footer.tsx` (`FooterWrapper.tsx` üzerinden tek merkezden paylaşılır; sayfalarda kopyalanmadı)
- `src/lib/linguistic/canonicalLexemesCache.ts`, `src/lib/scriptConverter.ts`, `src/infra/governance/govReports.ts` (`loadDataHealthV2Report`)

**Yeni eklenen modüller:**
- `src/types/dictionary.ts` (yeni merkezi ana sayfa tipleri)
- `src/lib/homepage/posUtils.ts` (istemci-güvenli POS sınıflandırma)
- `src/lib/homepage/homepageData.ts` (`getHomepageInitialData()` — canlı `data-health.json` + kanonik örnek seçimi)
- `src/components/homepage/CircassianMotifDivider.tsx`
- `src/components/homepage/CorpusStatsBar.tsx`
- `src/components/homepage/FeaturedLexemeGrid.tsx`
- `src/components/homepage/MultilingualShowcase.tsx`
- `src/tests/dictionary/homepageDesign081.test.ts`

---

## 3. Dört Dilli Sözlük Tanıtımı ve Lehçe Ayrımı

Karşılık dilleri ve Çerkesçe lehçe kapsamı `MultilingualShowcase` içinde iki bağımsız panelde sunulmuştur (birbirine karıştırılmaz):

- **Panel A — Karşılık Dilleri (4 Dil, tamamında canlı `/api/search` doğrulandı):**
  - `TR` — Türkçe: `48.729` kayıt (`%100,0`) · örnek: `su`
  - `EN` — İngilizce (`English`): `48.627` kayıt (`%99,8`) · örnek: `water`
  - `RU` — Rusça (`Русский`): `48.099` kayıt (`%98,7`) · örnek: `вода`
  - `AR` — Arapça (`العربية`): `46.849` kayıt (`%96,1`) · örnek: `ماء`
- **Panel B — Çerkesçe Lehçe Kapsamı (ayrı sınıflandırma):**
  - `ADY` — Batı Adığece: `9.292`
  - `KBD` — Doğu Çerkesçesi / Kabardeyce: `33.242`
  - `COMMON` — Ortak (ADY + KBD): `6.195`

---

## 4. Öne Çıkan Sözcük Kartları ve Gerçek Veri Göstergeleri

- **Seçim kaynağı:** Doğrudan `getCanonicalLexemes()` üzerinden (doğrulanmış, `status !== 'uncertain'`, gerçek `form`, `dialect`, `partOfSpeech`, `ipa`, `tr`, `en`/`ru`/`ar` ve varsa gerçek `examples` metni; örnek yoksa alan gösterilmez).
- **Sahte içerik yasağı:** Sahte seslendirme düğmesi, sahte görüntülenme sayacı veya `12.480+` / `3.2M+` gibi doğrulanmamış sayaçlar **eklenmedi**.
- **Doğrulanmış korpus göstergeleri (`public/admin-reports/data-health.json` üzerinden dinamik):**
  - Lexeme: `48.729`
  - Root: `4.673`
  - WordFamily: `7.950`
  - Aktif Kavram: `17.855`

---

## 5. Footer Uygulaması

Tek ortak bileşen olan `src/components/layout/Footer.tsx` güncellendi:
- **Masaüstü:** Dengeli yatay satır (`flex-col md:flex-row md:items-center md:justify-between`)
- **Mobil:** Alt alta sade yığın
- **Zorunlu künye satırları (birebir):**
  - `© 2026 Çerkesçe Sözlük ve Dil Korpusu`
  - `Proje Sahibi ve Tasarım: Zeki Tuman`
  - `Geliştirme ve Katkı: Yusuf Tuman`
- **Korunan bağlantılar:** `Açık Mektep`, `CC BY-SA 4.0`, `Kaynaklar`, `Gizlilik Politikası`, `APK İndir (Android)`, `acikmektep@gmail.com`, Facebook, Instagram, GitHub (`ztumanog/cerkesce`).

---

## 6. Masaüstü, Tablet, Mobil ve Erişilebilirlik Doğrulaması

Standalone üretim sunucusunda (`http://127.0.0.1:3099`, port `3000`'e dokunulmadı; test sonrası süreç sonlandırıldı; `blocked_origins: none`) gerçekleştirilen canlı tarayıcı denetimi:

| Kontrol | Sonuç | Kanıt |
|---|---|---|
| Görsel tasarım & kırık beyaz tema | **PASS** | `#faf8f4` editoryal zemin, geometrik Çerkes motifi ayırıcı, sahte sayaç/ses düğmesi yok |
| Taşma kontrolü — Masaüstü `1280×800` (`/`) | **PASS** | `1265 / 1280` (taşma yok) |
| Taşma kontrolü — Tablet `768×1024` (`/`) | **PASS** | `753 / 768` (taşma yok) |
| Taşma kontrolü — Mobil `390×844` (`/` & `/sozluk`) | **PASS** | `375 / 390` (taşma yok) |
| 4 dil & lehçe ayrımı + korpus göstergeleri | **PASS** | `TR/EN/RU/AR` (%100/%99,8/%98,7/%96,1), `ADY/KBD/COMMON` (9.292/33.242/6.195), `48.729 / 4.673 / 7.950 / 17.855` |
| Öne çıkan kartlar, POS filtresi & çekmece | **PASS** | 6 kart (`аргъой`, `бгъэдэтын`, `Ӏуэху`, `губзыгъэ`, `чӀэтӀэн`, `армырауэ`); `Fiil` → 2 kart, `Tümü` → 6 kart; `аргъой` çekmecesi açıldı ve `Escape` kapattı |
| Canlı 4 dil arama, temizleme & akıllı klavye | **PASS** | `AR` (`ماء`) → `Sonuçlar (1)` (`псы`), `EN` (`water`) → `Sonuçlar (5)`; `Aramayı temizle` ana sayfa durumuna döndürdü; klavye açıldı ve `Escape` kapattı |
| Footer (masaüstü yatay + mobil alt alta) | **PASS** | Tüm 3 zorunlu satır ve bağlantılar doğrulandı |
| Konsol & 4xx/5xx ağ hatası | **PASS** | `0` konsol hatası, `0` 4xx/5xx ağ hatası |

**Bloklamayan UX notları:**
- Arama kutusu metni `Aramayı temizle` düğmesi yerine doğrudan silinirse (`fill("")`) önceki sonuç listesi görünür kalabiliyor.
- Klavye toggle düğmesine odak kalmışken `Escape` klavyeyi kapatmıyor (arama kutusu odaktayken kapatıyor).

---

## 7. Altı Doğrulama Kapısı Sonucu

| Kapı | Komut | Sonuç |
|---|---|---|
| 1 | `npm run report:governance` | **PASS** |
| 2 | `rtk npm run validate:data` | **57/57 PASS** |
| 3 | `npx tsc --noEmit` | **0 hata** |
| 4 | `rtk npm run test:cert` | **23/23 dosya · 103/103 PASS** (`8,70s`) |
| 5 | `rtk npx vitest run` | **282/282 dosya · 1.608/1.608 PASS** (`113,92s`) |
| 6 | `npm run build` | **PASS** (`Compiled 29,8s`, `TypeScript 11,7s`, `64/64` statik sayfa) |

---

## 8. Kanonik JSON Bütünlük Doğrulaması (`0` Bayt Değişim)

| Dosya | Bayt | SHA-256 (Başlangıç = Bitiş) |
|---|---:|---|
| `public/data/linguistic/lexemes.json` | 81.854.217 | `CECDA1328AC4FA3E1015EDB5933CE18161313BB59F5ED19C444BEC56E5FFADF8` |
| `public/data/linguistic/roots.json` | 3.263.666 | `98890714A80A28BB4BB6B41183C7563D74A4DDB8C6025EDD677E945185C45B74` |
| `public/data/linguistic/word_families.json` | 2.910.232 | `800A8E913B8C502D5FFE356BB163A5917F2198C682BB6A9C33DF9D71B0F76BA7` |
| `public/data/linguistic/concepts.json` | 2.466.469 | `F70E08BAD7E69E43EF1B26E79016E8FDECDE61DA1E65E15F4B3A667679ADB03C` |
| `public/data/linguistic/morphemes.json` | 176.300 | `A5F976FDAD550AAC1B31102B2582451C554CEC08FA36696A344F7A094BEB9B3C` |
| `public/data/linguistic/morphemes_v2.json` | 448.583 | `6199BC1CA2B35E3C2DFC6A82934DAA2EB2B55F2376E1381FEB60737A00DCD277` |

---

## 9. Commit / Parent SHA Haritası

| # | Kapsam | Commit SHA | Parent SHA |
|---|---|---|---|
| 1 | Ana sayfa tasarımı, POS filtreleri, canlı korpus verileri | `a7976b9d02f1fa4492d0220b5bf6d08b6797d317` | `f41c204f1bbb8270f8437ababd528d424eb4d539` |
| 2 | Dört dilli sözlük tanıtımı ve ayrı lehçe kapsamı | `f8e0bc49a5a0de87834d4e8bb6d16431820b8305` | `a7976b9d02f1fa4492d0220b5bf6d08b6797d317` |
| 3 | Ortak footer düzenlemesi ve künye satırları | `62ccce76d221f48b443cdf81ac89cea50726aff7` | `f8e0bc49a5a0de87834d4e8bb6d16431820b8305` |
| 4 | Regresyon testleri (`homepageDesign081.test.ts`), güncel `data-health.json` ve bu rapor | *(bu commit)* | `62ccce76d221f48b443cdf81ac89cea50726aff7` |

Paralel oturumun dokunulmamış 28 kirli/takipsiz dosyası (`UnifiedHeader.tsx`, `src/components/Footer.tsx`, 6 eski `public/admin-reports/*.json`, `MORPHEME_*`, vb.) kapsam dışında bırakılmıştır. Force push, rebase veya etiket değişikliği yapılmamıştır.
