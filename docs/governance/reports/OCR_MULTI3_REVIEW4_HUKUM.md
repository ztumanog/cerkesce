# OCR MULTI 3 + REVIEW 4 — Hukum (Karar Dosyasi)

**Mimar hukmu:** HUKUM HAZIR, onay bekliyor. Otomatik uygulama YOK. (Klos kanit paketi, 2026-12-11)

**Kaynak:** Gishev ham girdileri (Amaltus'ta hicbiri yok — ADY formlari).

## Kararlar

### 1. маркӀӀо І -> маркӀӀо (KALDIR) — ONAY BEKLIYOR
- Gishev: "Маркїӏо І ↔ мамкъут" = малина (ahududu)
- Gerekce: Sondaki "І" Roma rakami (anlam numarasi 1), palochka degil. Ayri token (bosluk + І).
- Ikinci anlam: "Маркӏо П ↔ тутей" (П = II, anlam numarasi 2).
- Hedef: KBD мамкъут lexeme'ine ADY form маркӀӀо (onay sonrasi).

### 2. П хъацӀӀэ -> пхъацӀӀэ (BIRLESTIR) — ONAY BEKLIYOR
- Gishev: "↔ гъуанэдэс" = клоп (tahtakurusu)
- Gerekce: Bosluk OCR artifact'i, Cerkesce sozcukte bosluk olmaz.
- Hedef: KBD гъуанэдэс lexeme'ine ADY form пхъацӀӀэ (onay sonrasi).

### 3. осхъот -> осхъот (KABUL) — ONAY BEKLIYOR
- Gishev: "(ос борэн) ↔ уэс" = пурга, буран (tipi)
- Gerekce: Mesru ADY formu.
- Hedef: BLIZZARD kavrami (KBD уэс).

### 4. зэпэзэладж -> зэпэзэладж (KABUL, not ile) — ONAY BEKLIYOR
- Gishev: "(зэпэзэладжэ хъун) ↔ зэхэкъутэн" = разрушено до основания (yikilmis)
- Gerekce: Mesru ADY formu. Tam bicim "зэпэзэладжэ хъун" not olarak eklenir.
- Hedef: KBD зэхэкъутэн lexeme'ine ADY form (onay sonrasi).

### 5. нэпчы -> BEKLEMEDE (incelemede kalsin)
- Gishev: "'нэпчы рефы' ↔ псэупӀэ", ru gloss parse hatasi ('емытын преследовать'?)
- Gerekce: Girdi bozuk, anlam belirsiz. Uygulanmaz.

### 6. П хъэшэкъомашӀӀу -> BEKLEMEDE (kaynak baglam gerekli)
- Gishev/Amaltus'ta yok.
- Gerekce: OCR kaynak baglami (hangi lexeme, hangi satir) bulunamadi. Uygulanmaz.

### 7. екӀын -> YENIDEN TARA
- Kanit dosyasinda VAR denmis ama bu taramada yakalanamadi.
- Gerekce: Gishev girdisi yeniden taranmali. Uygulanmaz.

## Roma Rakami Kurali (Governance Notu)

- Gishev ham verisinde sondaki ayri token "І" (I) ve "П" (II) Roma rakami = anlam numarasi, palochka DEGIL.
- OCR zincirinde: "bosluk + І/П" deseni once anlam-numarasi olarak test edilmeli, palochka sanilmamali.
- 116'lik OCR-artifact kumesinde "bosluk + І/П" deseni tasiyan satirlar bu kurala gore yeniden degerlendirilmeli (ayri gorev, onay bekliyor).
- 64 CLEAN form etkilenmedi: Onlar birlesik formlardi (bosluk + ayri І/П deseni yoktu), sondaki palochkalar "іІ/їІ" gibi bitisik desenlerdendi. U+0456 duzeltmesi (5bf51b88) gecerli.

## Sonraki Adim

- Bu 7 hukum mimar onayi bekliyor. Onay gelmeden DB yazma YOK.
- Onaylanan 4 form (маркӀӀо, пхъацӀӀэ, осхъот, зэпэзэладж) icin hedef lexeme tespiti + apply scripti ayri adimda verilecek.


## Ek Kanit — cerkessozluk.com (2026-12-11, Klos taramasi)

Kaynak: cerkessozluk.com /api/search?q= (TR + Kiril, alt-dizgi eslesme).

### осхъот — KABUL guclendi (iki bagimsiz kaynak)
- cerkessozluk: west, slug=oskhot, "tipi, kar firtinasi" (is.)
- Gishev: пурга, буран (tipi).
- Hüküm: KABUL — iki bagimsiz kaynak BLIZZARD kavramina ADY lexeme/IPA adayi. (Hâlâ mimar onayi bekliyor, DB yazma yok.)

### екӀын — Head-word adayligi RET
- cerkessozluk: 4 sonuc ama hepsi turemish (текIын, егъэлыекӏын).
- Hüküm: Head-word DEGIL — alt-dizgi / muhtemel infinitif morfolojisi. Head-word adayligi RET.
- Sonraki adim: morpheme_builder ile kontrol (ayri gorev). Bu form head-word olarak eklenmeyecek.

### Diger 5 form — Gishev kaniti gecerli
- нэпчы, маркӀӀо, пхъацӀӀэ, зэпэзэладж, пхъэшэкъомашӀӀу: cerkessozluk'ta yok (ADY/nadir). Gishev kaniti gecerli kalmaya devam.

### 835 kapsam olcumu (orneklem)
- Amaltus (kabru): 6/20 (%30)
- cerkessozluk: 5/25 (%20)
- 835 formlarin cogu nadir/bilesik ADY kelimeleri — iki sozlukte de yok. Kurasyon kaynagi Gishev'in kendi girdileri olacak.
- 835 uc-kaynak taramasi (Gishev -> cerkessozluk -> Amaltus) Klos tarafindan arka planda baslatildi (826 temiz aday, nazik hizda). Bu oturum ayni taramayi tekrar calistirmayacak (cift yazma onlenir).
