# AG-DICT-ADY-EXPANSION-121 — Checkpoint (PAUSED_SAFE)

**Tarih:** 2026-12-28
**Durum:** `PAUSED_SAFE` — kanonik yazma kilidi yok, canonical dosyalar temiz, bekleyen veri yazımı yok.
**Mola nedeni:** Gravity, Görev 128-B kapsamında 5 Word Family + 13 Lexeme bağlantısını `main` üzerinde uygulayacak. 121 yazma yapmayacak; Gravity tamamlandıktan sonra güncel `main` üzerinden kaldığı yerden devam edilecek.

## Kaldığım Yer

- **Veri aktarımı tamamlandı:** 490 kalan HOLD adayının tamamı incelendi; **122 kaynak-doğrulanmış ADY lexeme** ve **34 yeni concept** 3 partide (41 + 41 + 40) kanonik sözlüğe eklendi, commit + fast-forward push edildi.
- **368 aday gerekçeli HOLD:** `gloss_unverified` 291, `sense_unconfirmed` 39, `source_conflict` 17, `pos_mismatch` 14, `canonical_duplicate` 7. Kalan veri işi yoktur; HOLD adaylar yeni kaynak kanıtı olmadan eklenmeyecek.
- **Devam eden tek iş:** 121 kapanış (governance) commit'i — raporlar, karar CSV'si, regresyon testleri ve baseline güncellemeleri.

## Tamamlanan Kayıtlar

| Parti | Lexeme | Yeni concept | Commit | Push |
|---|---:|---:|---|---|
| BATCH 1 | 41 | 19 | `a20419da` | `a20419da` → origin/main (fast-forward) |
| BATCH 2 | 41 | 8 | `5a1db379` | `5a1db379` → origin/main (fast-forward) |
| BATCH 3 | 40 | 7 | `12a42f4f` | `12a42f4f` → origin/main (fast-forward) |
| **Toplam** | **122** | **34** | | |

- **Envanter:** lexemes `48.906 → 49.028`, ADY `9.474 → 9.596` (+122), concepts `17.882 → 17.916` (+34).
- **AR:** 122 lexeme'nin 24'ünde kaynak (`2.Ady-Ara.json`, Lash 2013) attestasyonlu AR alanı vardır; 34 yeni concept'in 13'ü AR etiketi taşır.
- **Karar kaydı:** `docs/governance/reports/AG_DICT_ADY_EXPANSION_121_DECISIONS.csv` (490 satır, commit SHA'ları dolu).
- **Parti raporları:** `AG_DICT_ADY_EXPANSION_121_BATCH_{1,2,3}_REPORT.md`.
- **Nihai rapor:** `AG_DICT_ADY_EXPANSION_121_REPORT.md`.

## Canonical Dosya Durumu (mola anında)

- `public/data/linguistic/lexemes.json` — `C0C8657B9201CC0FF18CF33070E63EB67A53237D10C731630C4A1DD38C16EB45` (HEAD `12a42f4f` ile birebir, working tree temiz)
- `public/data/linguistic/concepts.json` — `057E6934A19DA4013DC85DCFEFE5600751CEE34D001F9DDB2ADB0B6B022CF0B4` (HEAD `12a42f4f` ile birebir, working tree temiz)
- `storage/locks/` — boş; `safeWriteCanonicalJson` kilitleri her yazım sonunda serbest bırakıldı.
- Diğer canonical dosyalar (`families.json`, `roots.json`, `word_families.json`, `morphemes*.json`, `concept-tr.json`) 121 kapsamında değiştirilmedi.

## Sıradaki Adım (Gravity sonrası)

1. `git fetch origin` → `main` üzerinde Gravity'nin 5 WF + 13 Lexeme commit'ini doğrula; 121 kapanış governance commit'ini güncel `main` üzerine fast-forward uygula (çakışma varsa yalnız kendi dosyalarını yeniden üret: CSV, raporlar, baseline testleri).
2. `npx tsc --noEmit`, `npm run validate:data`, `npm run test:cert -- --maxWorkers=2`, `npx vitest run --maxWorkers=2`, `npm run build`, `git diff --check` kapılarını Gravity sonrası envanter sayılarına göre tazele (lexemes/concepts sayıları değişirse baseline testlerini güncelle).
3. Kapanış commit'ini push et ve nihai raporu sun. Yeni veri partisi yoktur; HOLD adaylar gerekçeli olarak kapalıdır.
