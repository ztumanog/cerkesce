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


## Iki Hat Iliskisi (2026-12-11, Duzeltme)

- 835 listesi CALISTIRILDI ve commitlendi (23781317). Onceki "calistirilmadi" ifadesi hataliydi — duzeltildi.
- **Hat 1 — Onerilen kapsam (835):** lexemes.json taramasi, Non-WIKT + isLemma + ADY eksik. Oneri durumunda, UYGULANMADI, mimar onayi bekliyor.
- **Hat 2 — Gishev hatti (1.147 havuz):** Paralel oturum. Pilot 42 (f6bb7c1c) + OCR kurtarma 1 = 43 uygulandi. Kalan ~1.283 ikinci es anlamli, adygheAlt sema kararinda takili (5a0234fb).
- **Kural:** Hat 1 uygulanmadan once Hat 2 havuzuyla ortusme kontrolu zorunlu — ayni kayda iki kez ADY yazilmaz.
- **Oncelik:** Mimar adygheAlt sema karari. Karar cikmadan Hat 1'e uygulama yok.


## ADY Gap Programi Tamamlandi (2026-12-11, efa0d91b)

- **Pilot (f6bb7c1c + 5a0234fb):** 43 yeni adyghe varyanti.
- **Dalga 3 (efa0d91b):** 702 ek es anlamli, 624 lexeme (560 tek, 64 iki+, en fazla 6).
- **Toplam:** 745 yeni Adige karsiligi.
- **Sema:** dialectVariants.adygheAlt: string[] — geriye donuk uyumlu, mevcut adyghe tek dizge kaliyor.
- **Yapi karari:** Veri dagilimina gore belirlendi (64 lexeme 2+ ek form tasidigi icin tek dizge yetmezdi, dizi secildi).
- **Dogrulama:** stabilite kontrolu + .bak + atomik compact, validate:data 29/29 PASS, service testleri PASS.
- **Not:** 1.283 ham satir -> 702 uygulanan. Fark, paralel oturum beyanina gore uygulanabilir olmayan satirlar (tekrar + kurtarilamayan OCR). Mutabakat teyidi paralel oturumda.
- **Sayfa tarafi:** Lehceler Arasi bolumu artik dialectVariants.adygheAlt dizisini de gosterebilir.
- **Hat 1 (835 onerilen kapsam):** Hala oneri durumunda, uygulanmadi. Gishev hatti kapandigi icin 835 ile Gishev havuzu ortusme kontrolu yapildiktan sonra degerlendirilecek.


## OCR Duzeltme: U+0406 -> U+0456 Bugi (2026-12-11)

- Ilk uygulamada (5aaa60b2, lexemes.json ICERIYOR) SAFE_MAP'ta U+0406 (Kiril I) eksikti; circ_lower onu U+0456'ya cevirdi.
- 17 formun son harfi U+0456 (і) olarak yazildi; dogrusu U+04C0 (Ӏ, palochka). Takip commitinde duzeltildi.
- Kok neden cozumu: Gelecek scriptlerde SAFE_MAP'a U+0406 -> U+04C0 eklenecek, U+0406 OCR_CHARS'a eklenecek.
