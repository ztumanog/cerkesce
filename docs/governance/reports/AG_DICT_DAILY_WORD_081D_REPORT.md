# AG-DICT-DAILY-WORD-081D — NİHAİ TESLİMAT RAPORU

**Bağlı görev:** `AG-DICT-RELEASE-MASTER-081-087`  
**Proje sahipleri:** Zeki Tuman, Yusuf Tuman  
**Sorumlu:** Antigravity  
**Depo:** `D:\projeler\Cerkesce` (`ztumanog/cerkesce`, dal: `main`)  
**Tarih:** 26 Aralık 2026  
**Başlangıç HEAD (`origin/main`):** `5f3557ce6649407cca995612a6411dc10b29a988`  
**Sertifikalı etiket:** `v1.0.0-data-certified` → `26757bbe3caf11bd5774400e226c9e9852c3a6ce` (değiştirilmedi)  
**Kanonik JSON & bağımlılık değişikliği:** **`0` bayt** (`SHA256_MISMATCHES=0`)  
**M3 canlı entegrasyonu:** **`NO-GO`** (korundu)

---

## 1. Yapılan Görsel ve İşlevsel İyileştirmeler

Mevcut `GununKelimesiKart` bileşeni sıfırdan yazılmadan, mevcut `dailyWordEngine` ve Radix Themes altyapısı korunarak geliştirildi:

1. **Açık lavanta/beyaz tasarım & soluk Çerkes motifi:**
   - `bg-gradient-to-br from-[#F4F2FB] via-[#FAF9FE] to-[var(--ds-surface)]`, `border-indigo-200/80`.
   - Arka planda `aria-hidden="true"` soluk geometrik Çerkes baklava motifi SVG (`text-indigo-600/[0.07]`).
   - Merkezi `--ds-radius-card` (`12px`), `--ds-pad-card` (`24px`), `--ds-gap` (`16px`) ve `--ds-h-btn` (`40px`) / `--ds-h-badge` (`24px`) tokenlarıyla `1072px` ana rayla birebir hizalı.
2. **Kanonik lehçe & kaynak izlenebilirliği (`src/utils/dailyWordEngine.ts`, `src/types/dictionary.ts`):**
   - `normalizeDailyWordDialect`: `Adigece`/`ADY` → `Batı (ADY)`, `Kabardeyce`/`KBD` → `Doğu (KBD)`, `Çerkesçe`/`COMMON` → `Ortak (COMMON)`, bilinmeyen → `null` (sahte etiket üretilmez).
   - `formatDailyWordSource`: `ssot` → `Kanonik Sözlük (SSOT)`, `abaze` → `Abaze İbrahim Korpusu`.
   - `GununKelimesi` tipine isteğe bağlı `lehceKodu` ve `kaynak` alanları eklendi.
3. **Sahte yedek sözcüklerin kaldırılması ve dürüst hata/boş veri durumları:**
   - Eski sabit yedek liste (`y1`/`y2`/`y3` — `СиIэшIу`, `адыгэ`, `адыгабзэ`) tamamen silindi.
   - Kaynak yüklenemediğinde `role="alert"` hata kartı + **`Tekrar Dene`** düğmesi; boş havuzda `role="status"` bilgi mesajı (`"Günün kelimesi verisi şu anda mevcut değil."`) gösterilir.
   - **Sahte seslendirme düğmesi (`<audio>`/`Volume2`) ve sahte görüntülenme/beğeni sayacı eklenmedi.**
4. **Yerel tarih & otomatik gün değişimi:**
   - `getTodayDateString()` UTC yerine yerel takvim tarihini (`YYYY-MM-DD`) üretir.
   - Yerel gece yarısı zamanlayıcısı (`msUntilNextLocalMidnight`) ve `visibilitychange` dinleyicisi ile sekme açıkken gün değiştiğinde kelime otomatik yenilenir.
5. **Örnek cümleler, eylemler ve Radix erişilebilirliği:**
   - Örnek cümleler (`ornekCiftleri` veya `ornekler`) ve gerçek kaynak etiketi doğrudan kart üzerinde görünür.
   - `Paylaş` (`PaylasimGorseliModal` görsel paylaşım), `Metni Paylaş` (`handleShare` metin/kopyala), `Kaydet`/`Kaydedildi` (`kayitToggle`, `aria-pressed`), `Kaydedilenler` (`/kaydedilenler`) ve açılır `Diğer Kelimeler` (`aria-expanded`, `min-h-[44px]`).
   - Mevcut Radix Themes `Button` bileşenleri ve `RadixTooltip` kullanıldı; gereksiz yeni bağımlılık eklenmedi.

---

## 2. Canlı Tarayıcı Doğrulaması (`http://127.0.0.1:3099/`)

> Standalone üretim sunucusu (`PORT=3099`, test sonrası kapatıldı), `blocked_origins: none`.

| Kontrol | Sonuç | Kanıt |
|---|---|---|
| Görsel & içerik | **PASS** | Lavanta/beyaz yüzey, soluk Çerkes motifi, `26 Aralık 2026`, `Batı (ADY)`, `<h2>` `къэгъэчэн`, `çatlatmak`, `Kaynak: Abaze İbrahim Korpusu`, `camı çatlattım: абджыр къэзгъэчащ.` |
| Sahte kontrol/sayaç yasağı | **PASS** | `0` `<audio>` / ses düğmesi, `0` görüntülenme/beğeni sayacı |
| Masaüstü `1280×800` hizalama | **PASS** | `left: 96,5 · right: 1168,5 · width: 1072px · height: 385,75px` (ana sayfa rayıyla birebir eşit) |
| Mobil `390×844` taşma & dokunmatik | **PASS** | `htmlWidth: 375px <= 390px` (`0` yatay taşma); kart `343px`; butonlar `40px`, `Diğer Kelimeler` `44px` |
| `Kaydet` / `Kaydedildi` | **PASS** | `aria-pressed="false"` → `"true"` → `"false"` |
| `Paylaş` modalı | **PASS** | `PaylasimGorseliModal` açıldı (`416×416` önizleme, `Kare`/`Story`, `Paylaş`/`İndir`/`Metni Kopyala`/`Kapat`) ve temiz kapandı |
| `Diğer Kelimeler` açılır liste | **PASS** | 4 kayıt listelendi; `bot. къэхьэуэ` (`aria-expanded="false"` → `"true"` → `"false"`) kaynaklı örneği açıp kapattı |
| Konsol & ağ hataları | **PASS** | `0` konsol hatası · `0` HTTP `>= 400` ağ hatası |

---

## 3. Doğrulama Kapıları

| Kapı | Komut | Sonuç |
|---|---|---|
| 1 | `npx tsc --noEmit` | **0 hata** |
| 2 | `rtk npm run validate:data` | **57/57 PASS** |
| 3 | `rtk npm run test:cert` | **23/23 dosya · 103/103 PASS** (`7,68s`) |
| 4 | `rtk npx vitest run` | **285/285 dosya · 1.620/1.620 PASS** (`118,93s`, `dailyWordEngine.test.ts` + `dailyWord081D.test.ts` dahil) |
| 5 | `npm run build` | **PASS** (`Compiled 20,5s`, `TypeScript 12,9s`, `64/64` statik sayfa) |

---

## 4. Kanonik JSON ve Bağımlılık SHA-256 Bütünlük Doğrulaması (`0` Bayt Değişim)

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

## 5. Commit / Parent SHA Haritası

| # | Kapsam | Commit SHA | Parent SHA |
|---|---|---|---|
| 1 | Kanonik ADY/KBD lehçe normalizasyonu, kaynak izlenebilirliği ve yerel tarih | `c89472dc1f2b973479450f18698289164723c007` | `5f3557ce6649407cca995612a6411dc10b29a988` |
| 2 | `GununKelimesiKart` lavanta motif tasarımı, dürüst hata/boş veri durumu ve gün değişimi | `d5469db8b8713660538450c8c33c21adfbed0d01` | `c89472dc1f2b973479450f18698289164723c007` |
| 3 | Regresyon testleri (`dailyWord081D.test.ts`) ve bu rapor | *(bu commit)* | `d5469db8b8713660538450c8c33c21adfbed0d01` |

Paralel oturumun 28 kirli/takipsiz dosyasına dokunulmamıştır. Force push, rebase veya etiket değişikliği yapılmamıştır.
