# AG-DICT-SEMANTIC-REVIEW-043 — Anlamsal REVIEW Çözüm Raporu

**Tarih:** 2026-12-26
**İş Paketi:** `WP 043` (`AG-DICT-CONSOLIDATED-042-049`)
**Durum:** **CLOSED**
**Kanonik Değişiklik:** `public/data/linguistic/lexemes.json` (`29` doğrulanmış `senses[0].tr` düzeltmesi)
**M3 Canlı Entegrasyonu:** **NO-GO** (değiştirilmedi)

---

## 1. İncelenen Havuz ve Sonuçlar (`2.138` kalan `REVIEW` satırı)

Önceden kapatılmış `65` tekrar grubu ve Task 039'un `17` düzeltmesi hariç tutularak, Huvaj tek otorite yapılmadan (`15.Kbd-En-Jonty`, `17.Kbd-En_Amjad`, `21.Kbd-Tu-Jonty`, `3.Ady-En`, `4.Ady-En_Adam`, `27.Tur-Ady_Abaze`, `36.Kbd-Rus-Aciklamali-LSD`, `30.Ady-Rus_ThreeVolumes` ve `concepts.json` çapraz doğrulamasıyla):

| Sınıf | Sayı | Karar | Not |
|---|---:|---|---|
| `APPLY_SENSE0_CORROB` | **29** | **APPLY** | Tek-duyulu (`senses.length === 1`) kayıtlarda İngilizce sızıntı (`written`, `line`, `those`, `people`, `future`, `both`, `aid`, `over`, `expert`, `turn off`, `openly`, `underline`, `homeless`, `palace`, `fist`, `christmas`, `jaw`, `lawn tennis`) ve bozuk/ilgisiz değerler (`eldekı`, `duruk`, `sayilamak`, `naıl`, `kasıt,`, `kiracak`, `artik`, `iz`, `delıbozuk`, `emrivaki`, `ekstra`) `EN + TU` sözlükleri doğrulamasıyla düzeltildi |
| `REVIEW_POSSIBLE_HOMONYM` | **12** | **REVIEW** | `senses[0].tr` yerel Türkçe sözlükte tanıklı (olası eşsesli/ikincil anlam) — ezilmedi |
| `REVIEW_SENSE0_DISJOINT` | **2.018** | **REVIEW** | Oybirliğiyle çok-kaynaklı çelişki yok — korundu |
| `REVIEW_TR_EQ_EN` | **79** | **REVIEW** | Uluslararası kognat veya yetersiz doğrulama — korundu *(bilinçli elenen: `L-GUMANIST` çünkü `'humanist'` doğru İngilizcedir; `L-SHCH1ALETS1YK1U` çünkü `'bastıbacak, sübyan, yumurcak'` geçerli Türkçedir)* |
| **Toplam** | **2.138** | **`29 APPLY · 2.109 REVIEW`** | — |

---

## 2. Çıktı ve Doğrulama

- Karar defteri: `storage/ag_dict_semantic_043/semantic_043_decisions.csv` (`2.138` satır)
- Yedek: `storage/backups/ag_dict_cons_042_049/pre_043/lexemes.json.gz`
- Doğrulama kapıları: `report:governance` **PASS**, `validate:data` **57/57 PASS**, `tsc --noEmit` **0 hata**, `test:cert` **23/23 (103/103 PASS)**, `DataHealth032 + GovernanceIntegrity017` **2/2 (26/26 PASS)**.
