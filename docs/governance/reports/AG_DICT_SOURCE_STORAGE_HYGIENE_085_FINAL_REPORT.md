# AG-DICT-SOURCE-STORAGE-HYGIENE-085 — Konsolide Final Raporu

**Tarih:** 2026-12-26  
**Durum:** **COMPLETED / VERIFIED**

## 1. Kaynak Erişimi — Önce ve Sonra (WP A)

- **Önce:** `KelimeDetayDrawer` ve `LexemeDetailClient` kaynak sözlükleri yalnızca statik metin olarak listeliyordu; tıklanamıyor ve özgün kaynak maddeleri açılamıyordu.
- **Sonra:** Katalog beyaz listeli, tembel önbellekli `/api/sozluk/source` uç noktası ve tıklanabilir salt okunur `SourceEntryViewer` bileşeni eklendi. Büyük JSON dosyaları tarayıcıya indirilmeden her sözlükteki özgün madde başı, tanım, bibliyografya ve lehçe inline açılır.

## 2. Doğrulanan Katalog Kararları & ADY/KBD Ayrımı

- **`0.Ady-Ady_AIG.json`:** `Batı (ADY)`, `ady→ady`, AIG, `2006`, `15.139` madde (`OK`).
- **`1.Ady-Ady_AP.json`:** Dosya adına rağmen **`Doğu (KBD)`**, `kbd→ru`, Prof. Dr. Mirabil L. Apaşev, `2008`, `27.268` madde (`OK`).
- **`source_catalog_consistency_085.csv`:** 36/37 yerel dosya `OK`, 1/37 `EXTERNAL_CATALOG_ONLY` (`ALMATUS_KESHOKOV`, `11.823` katalog maddesi).

## 3. Public ve Storage Envanteri (WP B)

- **Toplam envanter:** **8.659 dosya · 63.330,35 MB** (`AG_DICT_PUBLIC_STORAGE_INVENTORY_085.csv`)
- **Özel bulgu — `public/data_backup_css/` vs `public/data/`:** **Tam birebir kopya değildir!** 36 dosyanın yalnızca **14'ü (`49,09 MB`)** SHA-256 birebir aynıdır; **21 dosya farklı içeriklidir** ve `dictionaries copy.json` tekildir.
- **`public/data/yedek/`:** Mevcut değildir.
- **`public/admin-reports/`:** 7 aktif yönetişim raporu `ACTIVE_REPORT / KEEP` olarak korundu.

## 4. SHA-256 Eşleşmeleri ve KEEP / MOVE / DELETE Adayları (0 Silme / 0 Taşıma)

- **Doğrulanmış SHA-256 duplikasyon grubu:** **2.212 grup** (teorik geri kazanılabilir alan: `6.607,90 MB`, `AG_DICT_DUPLICATE_CANDIDATES_085.csv`).
- **SHA-256 atlanan (>100 MB benzersiz boyutlu storage dosyası):** `5`.

| Eylem | Dosya Sayısı | Boyut (MB) | Uygulandı mı? |
|---|---:|---:|---|
| `KEEP` | 3.677 | 55.991,00 | Korundu |
| `MOVE_CANDIDATE` | 4.257 | 1.933,38 | **HAYIR** (yalnızca plan) |
| `DELETE_CANDIDATE` | 725 | 5.405,97 | **HAYIR** (yalnızca plan) |

**Bu görevde 0 dosya silindi ve 0 dosya taşındı.**

## 5. Değiştirilen ve Oluşturulan Dosyalar

- **WP A Kod:** `src/lib/dictionary/sourceEntryLookup.ts`, `app/api/sozluk/source/route.ts`, `src/components/dictionary/SourceEntryViewer.tsx`, `src/components/dictionary/KelimeDetayDrawer.tsx`, `app/lexeme/[id]/LexemeDetailClient.tsx`
- **Testler:** `src/tests/dictionary/sourceAccessAndHygiene085.test.ts` (10/10 PASS)
- **Raporlar:** `source_catalog_consistency_085.csv`, `AG_DICT_PUBLIC_STORAGE_INVENTORY_085.csv`, `AG_DICT_DUPLICATE_CANDIDATES_085.csv`, `AG_DICT_STORAGE_CLASSIFICATION_085.md`, `AG_DICT_STORAGE_CLEANUP_PLAN_085.md`, `AG_DICT_SOURCE_ACCESS_085_REPORT.md`, `source_access_regression_085.md`, `AG_DICT_SOURCE_STORAGE_HYGIENE_085_FINAL_REPORT.md`

## 6. Test ve Doğrulama Sonuçları

- **`report:governance` (izole worktree):** **PASS (`exit 0`, 7/7 JSON, `ALL=48.729`, `0` yapısal hata, `M3: NO-GO`)**
- **`validate:data`:** **57/57 PASS**
- **`npx tsc --noEmit`:** **0 hata**
- **`test:cert`:** **23/23 dosya · 103/103 PASS**
- **Tam Vitest (`npx vitest run`):** **288/288 dosya · 1.655/1.655 PASS (%100, 0 hata/flake)**
- **`npm run build`:** **65/65 PASS** (yeni `ƒ /api/sozluk/source` dahil)
- **Canlı Tarayıcı (`http://127.0.0.1:3099`):** Apaşev (`KBD→RU`), AIG (`ADY→ADY`), Huvaj (`ADY→TR`) inline açıldı; 0 ham `/data/0.*`/`/data/1.*` indirmesi; 0 konsol / HTTP ≥ 400 hata.
- **Kanonik SHA-256:** 6 dosyanın tamamı **0 bayt değişiklik**.
- **Sertifikalı Etiket:** `v1.0.0-data-certified` → `26757bbe3caf11bd5774400e226c9e9852c3a6ce` (değişmedi).

## 7. Commit / Parent SHA Haritası

| Sıra | Commit SHA | Parent SHA | Kapsam |
|---|---|---|---|
| 1 | `a469653d78ad153166233e51f290ce86008266f5` | `aa2491db6fcbf13f4b1b7ee1d5a092b4170298ae` | WP A kaynak erişim API'si ve tıklanabilir görüntüleyici |
| 2 | `a86558b53a8c633f085c35bf2f22cef39c516f52` | `a469653d78ad153166233e51f290ce86008266f5` | WP A regresyon testleri (10/10 PASS) |
| 3 | `a91c2e2195794d636447151e1d0c64e5c3606310` | `a86558b53a8c633f085c35bf2f22cef39c516f52` | WP B katalog denetimi, envanter, SHA-256 duplikasyon ve temizlik planı |
| 4 | *(bu commit)* | `a91c2e2195794d636447151e1d0c64e5c3606310` | WP A ve konsolide final raporları |

## 8. Geri Dönüş Yöntemi (Rollback)

Kanonik JSON ve depolama dosyaları değiştirilmediğinden:

```powershell
git revert --no-edit aa2491db6fcbf13f4b1b7ee1d5a092b4170298ae..HEAD
git push origin main
```

## 9. Kalan REVIEW / HOLD Konuları

- `ALMATUS_KESHOKOV` yerel dosyası bulunmadığından `EXTERNAL_CATALOG_ONLY` olarak listelenir.
- `public/data_backup_css/` içindeki 21 farklı dosya ve `dictionaries copy.json` proje sahibi incelemesi olmadan silinmemelidir.
- `storage/bird_isolation_003/` ve `storage/group1_isolation/` kayıtlı Git worktree'leridir; yalnızca `git worktree remove` ile yönetilmelidir.
- 5 adet >100 MB benzersiz boyutlu storage dosyasında performans için tam SHA-256 atlandı (benzersiz boyutlu olduklarından duplikasyon adayı değildirler).
- `M3` canlı entegrasyonu **`NO-GO`** olarak korunuyor; 28 paralel oturum dosyasına dokunulmadı.
