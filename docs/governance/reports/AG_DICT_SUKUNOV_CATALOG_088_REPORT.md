# AG-DICT-SUKUNOV-CATALOG-088 — Teslimat Raporu

**Tarih:** 2026-12-27  
**Görev:** `34.Kbd-Ru&En&Tr_Sukunov.json` kaydının `src/data/dictionaries.json` kataloğuna şema uyumlu eklenmesi  
**Kapsam Commit'i:** `f6a33bc66ff605eaa9f123b807ef1becae9a11c0`  
**Önceki (Parent) SHA:** `1d8e48aa163421c977c88c99f3b3cbbe8c29efb7`  
**Sertifikalı Etiket:** `v1.0.0-data-certified` → `26757bbe3caf11bd5774400e226c9e9852c3a6ce` (değiştirilmedi)

---

## 1. Yapılan Değişiklik

1. **`src/data/dictionaries.json`** (`+18 / -0` satır):
   - `public/data/dictionaries.json` içindeki `34.Kbd-Ru&En&Tr_Sukunov.json` kaydı, `36.Kbd-Rus-Aciklamali-LSD.json` öncesine eklendi.
   - Tüm çekirdek alanlar birebir korundu: `file`, `title`, `originalTitle`, `dialect: "DOGU"`, `author: "H. H. Sukunov, I. H. Sukunova"`, `editor: "A. N. Baskakov"`, `publisher: "Эль-Фа, Nalçik"`, `year: "1998"`, `total_words: 2669`, `sourceLanguage: "kbd"`, `targetLanguage: "tr"`, `confidence: "VERIFIED"`, `shortLabel: "Sukunov (1998)"`, `shortLabelKiril: "Сукунов (1998)"`, `note`.
   - `src/data/dictionaries.json` şemasına uygun `displayName` alanı eklendi:
     `"displayName": "\"Kabardeyce-Rusça-İngilizce-Türkçe Resimli Sözlük\", Sukunov, H. H. & Sukunova, I. H., Эль-Фа Nalçik, 1998"`
   - Toplam kayıt sayısı: **37 → 38** (mükerrer `file`/`sourceId`: **0**).
   - Mevcut hiçbir kayıt değiştirilmedi veya silinmedi.
2. **`src/tests/dictionary/sukunovCatalog088.test.ts`** (3 test):
   - Her iki katalogda tekil varlık, sıfır mükerrer anahtar ve alan eşliği.
   - `resolveSourceMetadata` (`.json` ve uzantısız), `resolveLexemeSources` (`Doğu (KBD)`, `1998`) ve `lookupSourceEntry` (`Вагъуэц1у` → `FOUND`, `multiGloss.tr === 'Ak Yıldız'`).
   - Jonty sürüm tarihlerinin (`2018` ve `2023`) ve özel katalog kayıtlarının (`Cerkes_Alfabeleri_2015.pdf`, `ALMATUS_KESHOKOV`) korunması.

---

## 2. Korunan Kayıtlar

- **Jonty `2018` (8 kayıt):** `11.En-Kbd-Jonty.json`, `13.Kbd-Ar-Jonty.json`, `15.Kbd-En-Jonty.json`, `19.Kbd-Ru-2-Jonty.json`, `20.Kbd-Ru-Jonty.json`, `21.Kbd-Tu-Jonty.json`, `22.Ru-Kbd-Jonty.json`, `26.Tu-Kbd-Jonty.json` (değiştirilmedi).
- **Jonty `2023` (1 kayıt):** `14.Kbd-En-2-Jonty.json` (değiştirilmedi).
- **Ham sözlük dosyaları & `public/data/dictionaries.json`:** değiştirilmedi.
- **Paralel oturum dosyaları:** dokunulmadı / stage edilmedi.

---

## 3. Doğrulama Sonuçları

| Kontrol | Sonuç |
|---|---|
| `npx tsc --noEmit` | **0 hata** |
| Hedefli Vitest (7 dosya) | **7/7 dosya · 30/30 test PASS** (`7.65s`) |
| `npm run validate:data` | **57/57 PASS** |
| `npm run test:cert -- --maxWorkers=2` | **23/23 dosya · 103/103 test PASS** (`16.35s`) |
| Tam Vitest (`npx vitest run --maxWorkers=4`) | **294/294 dosya · 1.679/1.679 test PASS** (`183.23s`) |
| `npm run build` | **65/65 rota PASS** |

### Kanonik Dosya Bütünlüğü (SHA-256 — Değişmedi)

- `lexemes.json`: `CECDA1328AC4FA3E1015EDB5933CE18161313BB59F5ED19C444BEC56E5FFADF8`
- `roots.json`: `98890714A80A28BB4BB6B41183C7563D74A4DDB8C6025EDD677E945185C45B74`
- `word_families.json`: `800A8E913B8C502D5FFE356BB163A5917F2198C682BB6A9C33DF9D71B0F76BA7`
- `concepts.json`: `F70E08BAD7E69E43EF1B26E79016E8FDECDE61DA1E65E15F4B3A667679ADB03C`
- `morphemes.json`: `A5F976FDAD550AAC1B31102B2582451C554CEC08FA36696A344F7A094BEB9B3C`
- `morphemes_v2.json`: `6199BC1CA2B35E3C2DFC6A82934DAA2EB2B55F2376E1381FEB60737A00DCD277`
