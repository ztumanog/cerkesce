# AG-DICT-DATA-QUALITY-090 — Batch 2 Raporu (`unusedRoots: 2 → 0`, `unusedWordFamilies: 1 → 0`)

**Tarih:** 2026-12-27
**Commit SHA:** `468c8a298860a3b87f9e7d28894dc1cfa4676efe`
**Parent SHA:** `5c3528bc6fe487a32fad4dcac35dd94bf89f20ad`
**Sınıf:** `CONFIRMED_ERROR` (3/3 üyesiz kayıt)

## Özet
- Sıfır lexeme referansına sahip doğrulanmış artık kayıtlar silindi:
  - `R-PSHCHTE` (`roots.json`, `form: "пщтэ"`, `primaryMeaning: "?"`)
  - `R-KOMANDIROVK` (`roots.json`, `form: "командировк"`, eski `productivity.lexemeCount: 1`, var olmayan `WF-KOMANDIROVK`)
  - `WF-PSHCHTE` (`word_families.json` ve `families.json`, tüm diziler boş)
- Sabit baz sayaçlı 20 regresyon testinde `4673 → 4671` ve `7950 → 7949` eşitlendi (test kapsamı gevşetilmedi; `src/tests/` içinde eski sayaç `0`).
- Yedek/döküm: `storage/ag_dict_data_quality_090/batch2_orphan_removed_3.json`.

## Kanonik SHA-256 (Önce → Sonra)
- `roots.json`: `98890714A80A28BB4BB6B41183C7563D74A4DDB8C6025EDD677E945185C45B74` → `4A19F755A617994B7AC7F6260C5F7A60AD93F2795B8E3329FF3474ECD1B41023`
- `word_families.json`: `800A8E913B8C502D5FFE356BB163A5917F2198C682BB6A9C33DF9D71B0F76BA7` → `E168D057547B88F7895908C150A0ED811585C96691BB805622318E5E8622ABFC`
- `families.json`: `0D9E4C149A50F32B7913B1ED7DF50C69E6E361E895237AE6BF8BF0582C486060` → `F050922AB1FBFBFA819193B950E370D37C6456CCD3CEB81A7B476A609B8DBC90`

## Doğrulama
- `npm run report:governance` → `roots: 4.671`, `wordFamilies: 7.949`, `unusedRoots: 0`, `unusedWordFamilies: 0`
- `npm run validate:data` → **57/57 PASS**
- Hedefli Vitest (20 güncellenen + 4 yönetişim testi) → **24/24 dosya · 131/131 test PASS**
- `npx tsc --noEmit` → **0 hata**
