# FAZ A — ADY COVERAGE EXPANSION (ACILIS)

**Faz:** Urun buyumesi fazi, Faz A.
**Oncelik:** P0 (Bas Mimar karari, 2026-12-11).
**Baslangic:** 2026-12-11 (Semantic Normalization Program kapanisi sonrasi).
**Kanit duzeyi:** Kullanici beyani (aksi belirtilmedikce).

## Kapsam

- 1147 eksik ADY (Adige) karsiligi kapatilacak.
- KBD ana form, ADY lehce varyanti olarak eklenecek (dialectVariants).
- Yontem: DRY_RUN -> Snapshot -> Uygula -> validate:data -> Commit -> Push.
- Batch: 50'lik gruplar (yerlesik calisma duzeni).

## Onceki Fazdan Devir

- Semantic Normalization Program (Batch 56-77) kapandi.
- Zorunlu kalite borcu kalmadi.
- Yeni faz urun buyumesi odakli: Coverage Expansion, Corpus Enrichment, Example Generation, Audio Coverage, Dialect Expansion, Knowledge Graph.

## Durum

- Faz A acildi. ADY gap taramasi yapildi (bkz. ady_gap_list.json).
- Uygulama henuz baslamadi — once tarama dogrulanacak.

**Durum:** Faz A ACILDI. Tarama tamam, uygulama bekleniyor.


## Kapsam Tespiti (2026-12-11)

- Ham tarama: ADY eksik 13.129 (WIKT 8.910 dahil). ady_gap_list.json ham liste olarak kayitta.
- Mimar beyanindaki 1.147, mevcut veriden hicbir filtreyle turetilemedi (835 / 1.475 / 4.219 / 13.129 hicbiri 1.147 degil).
- ady-kbd-eslestirme-ozet.csv 51 satir, ADY kolonu yok — 1.147'nin kaynagi degil.
- **Onerilen Faz A kapsami:** Non-WIKT + isLemma + ADY eksik = **835 kayit** (ady_gap_faz_a_ONERILEN.json).
- Mimar 1.147 listesini verirse o liste bu oneriyi ezer.
- Kapsam mimar onayina kadar UYGULAMA YOK — sadece tarama.
