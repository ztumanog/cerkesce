# AG-DICT-ADY-ROOT-DIALECT-047 — ADY Lehçe ve Kök Kanıtları Raporu

**Tarih:** 2026-12-26
**İş Paketi:** `WP 047` (`AG-DICT-CONSOLIDATED-042-049`)
**Durum:** **CLOSED**
**Kanonik Değişiklik:** `public/data/linguistic/roots.json` (**+12** doğrulanmış KBD↔ADY düzenli fonolojik kognat `dialectVariants.adyghe` varyantı)
**M3 Canlı Entegrasyonu:** **NO-GO** (değiştirilmedi)

---

## 1. Yöntem (037 Tekrarlanmadan Bağımsız Fonolojik Kognat Kanalı)

- `ADR-ROOTS-007` korumalı `6.257` bağımsız ADY kaydı ve `254` test-kilitli kayıt **değiştirilmedi**; boş `rootId` (`6.830`) ve boş `wordFamilyId` (`6.832`) korundu.
- Task 034'ten sonra `dialectVariants.adyghe` eksik kalan kökler üzerinde düzenli **KBD→ADY fonolojik ses denklikleri** (`уэ→о`, `щӀ→чӀ`, `жь→жъ`, `щ→ш` vb.) arandı; yalnızca **≥2 bağımsız ADY sözlük ailesi** (`AIG`, `ThreeVol`, `Tharkaho`, `Huvaj`) tanıklı **ve** kökün `wordFamily.conceptIds` kümesiyle **birebir `conceptId` örtüşmeli** `12` kök uygulandı.

---

## 2. Uygulanan 12 Doğrulanmış Fonolojik Kognat

| Root ID | KBD Biçimi | Eklenen ADY (`dialectVariants.adyghe`) | Kural | Sözlük Aileleri + Ortak `conceptId` |
|---|---|---|---|---|
| `R-GA_1` | `гъащӀэ` | **`гъашӀэ`** | `щ→ш` | `AIG, THREEVOL, THARKAHO, HUVAJ` (`LIFE`) |
| `R-LA` | `лъащӀэ` | **`лъачӀэ`** | `щӏ→чӏ` | `THREEVOL, HUVAJ` (`BOTTOM`) |
| `R-SESH` | `сэшхуэ` | **`сэшхо`** | `уэ→о` | `AIG, THREEVOL, THARKAHO, HUVAJ` (`SWORD`) |
| `R-UER_1` | `уэрэд` | **`орэд`** | `уэ→о` | `AIG, THREEVOL, THARKAHO, HUVAJ` (`SONG`) |
| `R-ZAU` | `зауэ` | **`зао`** | `уэ→о` | `AIG, THREEVOL, THARKAHO, HUVAJ` (`BATTLE`) |
| `R-KWA` | `кӀуэ` | **`кӀо`** | `уэ→о` | `AIG, THREEVOL, THARKAHO` (`GO`) |
| `R-DESHXWE` | `дэшхуэ` | **`дэшхо`** | `уэ→о` | `AIG, THREEVOL, THARKAHO, HUVAJ` (`WALNUT`) |
| `R-BZHYE` | `бжьэ` | **`бжъэ`** | `жь→жъ` | `THREEVOL, THARKAHO, HUVAJ` (`HORN`) |
| `R-UECHYL` | `уэчыл` | **`очыл`** | `уэ→о` | `THREEVOL, THARKAHO` (`LAWYER`) |
| `R-QHUANSHCH` | `къуанщӀ` | **`къуанчӀ`** | `щӏ→чӏ` | `AIG, THREEVOL, THARKAHO` (`JACKDAW`) |
| `R-UEGU` | `уэгу` | **`огу`** | `уэ→о` | `AIG, THREEVOL, THARKAHO, HUVAJ` (`SKY`) |
| `R-NASHCH` | `нащ` | **`наш`** | `щ→ш` | `AIG, THREEVOL` (`CUCUMBER`) |

---

## 3. REVIEW / HOLD ve Doğrulama

- Karar defteri: `storage/ag_dict_ady_root_dialect_047/ady_root_dialect_047_decisions.csv` (`4.169` taranan `dialectVariants.adyghe` boş kök: `12 APPLY`, `5 REVIEW_MULTI_PHON`, `4.017 REVIEW_NO_PHON_EVIDENCE`, `135 HOLD_EMPTY_OR_SHORT`)
- Yedek: `storage/backups/ag_dict_cons_042_049/pre_047/roots.json.gz`
- Doğrulama kapıları: `report:governance` **PASS**, `validate:data` **57/57 PASS**, `tsc --noEmit` **0 hata**, `test:cert` **23/23 (103/103 PASS)**, `KavramlarDialectLeak + DataHealth032 + GovernanceIntegrity017` **PASS**.
