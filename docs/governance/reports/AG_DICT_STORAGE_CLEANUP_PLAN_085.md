# AG-DICT-STORAGE-CLEANUP-PLAN-085 — Güvenli ve Geri Alınabilir Düzenleme Planı

**Tarih:** 2026-12-26  
**Durum:** **PLAN / UYGULANMADI** (Bu görevde **0 dosya silindi, 0 dosya taşındı**)

## 1. KEEP (Korunacaklar)

- **3,677 dosya (55,991.00 MB)**
- Kanonik dil verisi (`public/data/linguistic/*.json`), 36 aktif kaynak sözlük + `dictionaries.json`, 7 aktif yönetişim raporu (`public/admin-reports/`), Wiktionary/morfoloji korpusları (`storage/ag_dict_wiktionary_morph_025/`, `storage/ag_dict_morph_corpus_026/`), tarihsel arşiv (`storage/_archive/`), araştırma kanıtları (`storage/ady_*`, `storage/ag_dict_*`) ve benzersiz geri dönüş yedekleri.

## 2. MOVE_CANDIDATE (Taşınması Önerilenler — Uygulanmadı)

- **4,257 dosya (1,933.38 MB)**
- `public/` altında kalması gerekmeyen eski yedek/geçici kopyalar ve `storage/` altındaki izolasyon worktree kopyaları (`storage/bird_isolation_003/`, `storage/group1_isolation/` — `git worktree list` ile ayrıca yönetilmelidir).
- `public/data_backup_css/dictionaries copy.json` gibi eşleşmeyen tekil dosyalar silinmeden önce arşiv alanına taşınmalıdır.

## 3. DELETE_CANDIDATE (Silme Adayları — Uygulanmadı)

- **725 dosya (5,405.97 MB)**
- **Yalnızca SHA-256 ile birebir eşitliği kanıtlanmış** kopyaları içerir (`AG_DICT_DUPLICATE_CANDIDATES_085.csv`):
  1. `public/data_backup_css/` içindeki `public/data/` ile SHA-256 birebir aynı **14** dosya (`49.09 MB`) — kalan **21 farklı** ve **1 ek** (`dictionaries copy.json`) dosya **silinmemeli**, `MOVE_CANDIDATE` olarak korunmalıdır.
  2. `storage/backups*` ve `storage/lexemes_pre*` içinde birebir aynı SHA-256 değerine sahip fazla kopyalar (her benzersiz SHA-256 grubundan **en az 1 kopya** korunur).

## 4. Güvenli Uygulama Prosedürü (Gelecek Görev İçin)

1. Proje sahibi onayı sonrası önce `MOVE_CANDIDATE` grubu kod referansı taramasıyla tek tek doğrulanır.
2. `DELETE_CANDIDATE` grubu için her dosya silinmeden önce kalan birincil kopyanın varlığı ve SHA-256 eşitliği yeniden kontrol edilir.
3. Git worktree olan dizinler (`bird_isolation_003`, `group1_isolation`) **asla** `rm` ile değil `git worktree remove` ile yönetilir.
4. Her adımdan sonra `validate:data`, `tsc --noEmit`, `test:cert`, `vitest run` ve `npm run build` yeniden çalıştırılır.
5. Hiçbir kanonik JSON veya sertifikalı etiket (`v1.0.0-data-certified`) değiştirilmez.
