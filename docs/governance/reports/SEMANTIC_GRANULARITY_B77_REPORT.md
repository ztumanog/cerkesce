# Backlog #3 — Semantic Granularity & ADY↔KBD İnce Ayar Raporu (Batch 77)

**Tarih:** 2026-12-11  
**Script:** [_inceleme/semantic_granularity_b77.py](file:///d:/projeler/Cerkesce/_inceleme/semantic_granularity_b77.py)  
**Durum:** **CLOSED / VERIFIED** (`validate:data` **29/29 PASS**, `report:governance` **0 hata**, `conceptRegistryCoverage.test.ts` **3/3 PASS**, `test:cert` **92/92 PASS**)

---

## 1. Uygulanan Değişiklikler

### A. 7 Kesin ADY↔KBD Kavram Hizalaması (`ACTION_MOTION` Çöp Kavramı Budandı)
- `L-DETSOKHOEN` (`Дэцохъоен` *tırmanmak*): `ACTION_MOTION → CLIMB` (KBD `дэпщеин` ile birleşti; `ACTION_MOTION` budandı)
- `L-VERIFIED-01388` (`Гъэунэзэн` *başını döndürmek*): `ROTATE_OR_SPIN → DIZZY` (KBD `гъэщхьэунэзэн` ile birleşti)
- `L-GHEZESHCH-EN` (`гъэзэщӏэн` *yerine getirmek*): `MAKE → FULFILL` (ADY `Гъэцэкӏэн` ile birleşti)
- `L-VERIFIED-02483` (`Гъэджэгун` *eğlendirmek*): `PLAY → ENTERTAIN` (KBD `тегъэун` ile birleşti)
- `L-WIKT-KBD-31079` (`гъэсэбэпын` *kullanmak*): `SUITABLE → USE` (ADY `Гъэфедэн` ile birleşti)
- `L-VERIFIED-00050` (`Дысы` *dik, sarp*): `STUBBORN → STEEP` (KBD `задэ` ile birleşti)
- `L-ZEOL` (`Зэолӏ` *savaşçı, asker*): `FIGHTER → SOLDIER` (KBD `сэлэт` ile birleşti)

### B. 10 Yakın-Anlamlı Kavram Çiftinde (`19` TR Etiket) Granülarite Netleştirmesi
`BARN` (*ahır, samanlık*) vs `SHED` (*sundurma, çardak, baraka*) · `COLUMN` (*direk, sütun*) vs `POST_SUPPORT` (*kazık, payanda, destek direği*) · `HOOK` (*kanca, çengel*) vs `WELL_HOOK` (*kuyu kancası, çıkrık kancası*) · `SPLIT` (*yarmak, bölmek*) vs `BREAK` (*kırmak, parçalamak*) · `TEAR_APART` (*yırtmak, paralamak*) vs `SHRED` (*didiklemek, parça parça etmek*) · `SPRINKLE` (*üzerine serpmek, saçmak*) vs `SPREAD` (*yaymak, sermek*) · `PROTECT` (*korumak, esirgemek*) vs `RESCUE` (*kurtarmak*) · `ROTATE` (*kendi etrafında dönmek*) vs `SPIN` (*fırıl fırıl dönmek, eğirmek*) · `SOWING` (*tohum ekmek, saçmak*) vs `PLANT` (*bitki; dikmek, ekmek*) · `IMMEDIATELY` (*hemen, derhal*) vs `NOW` (*şimdi, şu an*).

### C. 56 Lehçe-Arası Homonim / Anlam Ayrımı (`KEEP_SEPARATE` Kapanışı)
`гу` (*kalp* vs *kağnı*), `дэ` (*biz* vs *ceviz*), `кӏэ` (*kuyruk* vs *tohum*), `плъыр` (*bekçi* vs *sıcak*), `псынэ` (*pınar* vs *kuyu*), `лъэтэн` (*uçmak* vs *sıçramak*), `щхъуэ` (*gri* vs *zehir*) vb. 56 kayıt gerçek lehçe/homonim ayrımı olarak korundu.

---

## 2. Ana Backlog Kapanış Durumu (Baş Mimar 3 Maddelik Yeni Backlog)

1. ✅ **Gişev ADY Gap Closure:** Batch 69 (`+108`) + Batch 74 (`+361`) + Batch 76 (`+8`) = **`+477` doğrulanmış `ADY` lexeme** (`ADY: 1.920 → 2.397`)
2. ✅ **Şagirov Loanword Yönetişimi (Bölüm 1–4 + KAT/IRN):** Batch 66 (`45`) + Batch 75 (`22` + `R-BORROWED-KAT`/`R-BORROWED-IRN`) + Bölüm 1 OCR (`54` sf.)
3. ✅ **Semantic Granularity:** Batch 77 (`7` ADY↔KBD hizalama + `19` TR granülarite netleştirmesi + `ACTION_MOTION` budaması)
