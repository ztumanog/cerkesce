# AG-DICT-STORAGE-CLASSIFICATION-085 — Public ve Storage Sınıflandırması

**Tarih:** 2026-12-26  
**Durum:** SALT-OKUNUR ENVANTER (0 dosya silindi, 0 dosya taşındı)

## 1. Genel Sınıf Özeti

| Sınıf | Dosya Sayısı | Toplam Boyut (MB) | Önerilen İşlem |
|---|---:|---:|---|
| `ROLLBACK` | 1,446 | 47,641.02 | Koru |
| `DUPLICATE_CANDIDATE` | 725 | 5,405.97 | İncele / Aday |
| `CORPUS` | 26 | 3,531.74 | Koru |
| `EVIDENCE` | 1,468 | 3,154.90 | Koru |
| `UNKNOWN` | 680 | 2,047.85 | İncele / Aday |
| `TEMP_CANDIDATE` | 4,225 | 1,230.31 | İncele / Aday |
| `ACTIVE_SOURCE` | 38 | 222.72 | Koru |
| `CANONICAL` | 28 | 92.12 | Koru |
| `ARCHIVE` | 16 | 3.68 | Koru |
| `ACTIVE_REPORT` | 7 | 0.03 | Koru |

**Toplam envanter satırı:** 8,659 dosya · 63,330.35 MB  
**SHA-256 hesaplanmayan (>100 MB benzersiz boyutlu storage dosyası):** 5

## 2. Özel Kontroller

### A. `public/admin-reports/` (7 Rapor)

7 aktif yönetişim raporunun tamamı (`concepts-audit.json`, `data-health.json`, `dialect-audit.json`, `health.json`, `pos-audit.json`, `roots-audit.json`, `translations-audit.json`) `ACTIVE_REPORT / KEEP` olarak sınıflandırılmış ve korunmuştur.

### B. `public/data_backup_css/` vs `public/data/` Karşılaştırması

- `public/data_backup_css/` toplam dosya: **36** (`212.16 MB`)
- `public/data/` ile SHA-256 birebir eşleşen dosya: **14**
- `public/data/` ile aynı yolda olup farklı içerikli dosya: **21**
- Yalnızca `public/data_backup_css/` içinde bulunan ek dosya: **1** (`dictionaries copy.json`)
- **ÖNEMLİ BULGU:** `public/data_backup_css/`, `public/data/` dizininin **tam birebir kopyası değildir** — yalnızca **14 dosya (`49.09 MB`)** SHA-256 birebir aynıdır; **21 dosya farklı içeriklidir** ve `dictionaries copy.json` tekildir. Hiçbir dosya silinmemiştir (`14` birebir kopya `DELETE_CANDIDATE`, `22` farklı/ek dosya `MOVE_CANDIDATE`).

### C. `public/data/yedek/` Kontrolü

`public/data/yedek/` dizini mevcut değildir.

### D. Doğrulanmış Birebir Kopya Grupları (`AG_DICT_DUPLICATE_CANDIDATES_085.csv`)

- Toplam benzersiz SHA-256 duplikasyon grubu: **2,212**
- Teorik geri kazanılabilir alan (hiçbir silme yapılmadı): **6,607.90 MB**

## 3. Önerilen Eylem Özeti

| Eylem | Dosya Sayısı | Toplam Boyut (MB) | Bu Görevde Uygulandı mı? |
|---|---:|---:|---|
| `KEEP` | 3,677 | 55,991.00 | HAYIR (Yalnızca plan) |
| `DELETE_CANDIDATE` | 725 | 5,405.97 | HAYIR (Yalnızca plan) |
| `MOVE_CANDIDATE` | 4,257 | 1,933.38 | HAYIR (Yalnızca plan) |
