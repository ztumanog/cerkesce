# TASK-ZL-05B + P1 (Gişev 143) + P2 (`RELINK_CANDIDATE 120` Yeniden Validasyon) Raporu

**Tarih:** 2026-12-11  
**Durum:**
- **TASK-ZL-05B (`51a9401d`):** ✅ **UYGULANDI & DOĞRULANDI** (`validate:data` **29/29 PASS**, `report:governance` **0 hata**, `conceptRegistryCoverage.test.ts` **3/3 PASS**)
- **P1 (Gişev 143):** `36 / 143` çözüldü (`+1` `L-ASHCH-2 → HIM` ile), `107` kalan çift (çoğu homonim / lehçe-özel yakın anlam ayrımı)
- **P2 (`RELINK_CANDIDATE 120` Yeniden Validasyon):** ✅ **TAMAMLANDI (Uygulama yok — Relink dondurma kuralı korunmaktadır)**

---

## 1. TASK-ZL-05B — Wave 2 Kritik `LABEL_BROKEN` Temizliği (`51a9401d`)

- **Script:** [_inceleme/task_zl05b_wave2_fixes.py](file:///d:/projeler/Cerkesce/_inceleme/task_zl05b_wave2_fixes.py)
- **20 bozuk TR kavram etiketi düzeltildi:** `CITY` (*kalem → şehir, kent*), `HUMBLE` (*ısıtmak → alçakgönüllü, mütevazı*), `STOOPED` (*örgüt → kambur, eğik*), `DISACCUSTOM_VERB` (*tuzlamak → alışkanlıktan vazgeçmek*), `UNLEARN_HABIT_VERB` (*tuzlamak → alışkanlığı bırakmak*), `BEEHIVE` (*bal → arı kovanı*), `BOLUM` (*aktris → bölüm*), `CENNET` (*Baştankara → cennet*), `SPEECH_STYLE` (*bahis → konuşma üslubu, deyim*), `DASH_FORWARD` (*doğru → ileri atılmak, fırlamak*), `BE_EXTREMELY_BUSY` (*düz → aşırı meşgul olmak*), `EXCEPTION` (*düz → istisna, kural dışı*), `LACK` (*adalet → eksiklik, yokluk, kusur*), `SMOOTHNESS` (*adalet → düzlük, pürüzsüzlük*), `LIVELY` (*çalıkuşu → canlı, hareketli*), `ENTER_MOUTH` (*önüne katıp sürmek → ağıza girmek, yenmek*), `POOR_LIVING` (*yaşamak → hayat tecrübesi zayıf, uyumsuz*), `TAKE_AFTER_SEARCH` (*Ayakkabılar → ayakkabı/çorap çıkarttırmak*), `EXHALE_SMELL` (*bayılmak → koku yaymak*), `NALOBNIK` (*alın → alınlık kayışı (koşum)*).
- **10 lexeme düzeltildi/taşındı:** `L-GHEPLHYN → MAKE_HOT`, `L-UXUA → ORGUT`, `L-FOCHAUE → RIFLEMAN`, `L-GRAZHDAN → CITIZEN`, `L-VERIFIED-01147 → ACTRESS`, `L-DZHENET-ADY` (`tr: 'Baştankara'→'cennet'`), `L-KBD-00085 → FAINT`, `L-SHAUK → EXCREMENT`, `L-KEEBASKE → CABBAGE`, `L-EPERYPS → EAUDECOLOGNE`.
- **3 mekanik/çöp anahtar budandı:** `BESLEY_DIAL_CM`, `CUBANOZELENCHUKSKIE_SPIRITS`, `CAL`.
- **Güncel `concepts.json`:** `18.029` aktif + `3` whitelist = **`18.032`** (`WF asılı concept: 0`).

---

## 2. P1 — Gişev 143 Uyuşmazlık Güncel Durumu

- **`RESOLVED` (`36 / 143`):** Batch 65, Batch 67 ve `TASK-ZL-05` (`L-ASHCH-2 → HIM`) ile ortak kanonik kavramda birleştirildi.
- **`STILL_DIFF` (`107 / 143`):** Kalan çiftlerin ana gövdesi gerçek lehçe-arası homonim / yakın anlam farklarıdır (örn. ADY `псынэ` *kuyu* vs KBD `псынэ` *pınar*; ADY `лъэтэн` *sıçramak* vs KBD `лъэтэн` *uçmak*; ADY `щэлам` vs KBD `лэкъум`); zorla birleştirme yapılmamıştır.

---

## 3. P2 — `RELINK_CANDIDATE 120` Yeniden Validasyon Sonucu

**Makine-Okunur Çıktı:** [_inceleme/zl05_p2_relink_120_revalidation.json](file:///d:/projeler/Cerkesce/_inceleme/zl05_p2_relink_120_revalidation.json)

| Yeniden Validasyon Sınıfı | Adet | Eylem Önerisi |
|---|---:|---|
| **`VALIDATED_SAFE_RELINK`** | **`34`** | Hem birebir TR hem İngilizce semantik kök örtüşmesi tam — **yalnızca bu 34 kayıt relink onayı için güvenlidir** |
| **`NEEDS_SEMANTIC_REVIEW`** | **`39`** | **BLOKLA** — gizli bozuk etiket / yanlış hedef yakalandı (`GORUMCE→DEATH`, `EMBER→JUMP`, `DIL→FISH`, `BRIGHT_TOE→MYOPIC`, `BOS→CERTAIN`, `EX_CORK_FROM_THE_BOTTLE→DOOR` vb.) |
| **`NO_EXACT_TARGET_NOW`** | **`38`** | Son temizlikler sonrası birebir TR hedefi kalmamış (0-lexeme budama havuzu) |
| **`ALREADY_PRUNED_IN_ZL05`** | **`8`** | `TASK-ZL-05`'te zaten temizlendi |
| **`NOW_ACTIVE_IN_LEXEMES`** | **`1`** | Artık aktif lexeme'i var (relink dışı) |
| **TOPLAM** | **`120`** | — |

---

## 4. Baş Mimar Onayına Hazır Sonraki Paketler

1. **`P2-EXEC` (Opsiyonel):** Yalnızca semantik doğrulamalı **`34` `VALIDATED_SAFE_RELINK`** kaydının relink'i (`39` `NEEDS_SEMANTIC_REVIEW` kesinlikle hariç).
2. **`P3` (`MERGE_APPROVED_CANDIDATE`):** `AGIT → FUNERAL` ve `BROOM → BROOM_SORGHUM`.
3. **`P4`:** `ABADZEKHI → ABADZEKH` uygulama paketi.
