# MORPHEME-MSD-3-CURATION-001 — KÜRASYON DEĞERLENDİRME RAPORU

**Tarih:** 2026-12-24
**Mod:** CONTROLLED CURATION / READ-ONLY DATA — kanonik JSON'a dokunulmadı; morfem eklenmedi/silinmedi/birleştirilmedi; otomatik ID yeniden adlandırma yapılmadı; commit/push yok.
**Referans HEAD:** `7de8cb40`

**Teslimat A (bu raporla birlikte):** `docs/governance/reports/MORPHEME_MSD_3_CURATION_MATRIX_001.csv` — 373 kayıtlık karar matrisi (11 sütun; UTF-8 BOM'lu, Excel uyumlu).

---

## 1. HEAD ve Git Durumu

- **HEAD:** `7de8cb40` — referans ile aynı, doğrulandı.
- **Çalışma ağacı:** paralel CEFR oturumu dosyaları ve zincirin önceki raporları dışında değişiklik yok. Bu görevin ürettikleri: CSV matrisi + bu rapor (docs/governance/reports/ altında, kanonik değil).
- Üretim aracı repo dışında (`%TEMP%\perf002\msd3_curation.cjs`); `morphemes.json` ve `roots.json` yalnızca OKUNDU.

## 2. 373 Kaydın Karar Dağılımı

| Karar | Adet | Anlamı |
|---|---|---|
| **KEEP** | **334** | mevcut bilgi korunabilir; kurallı eşlemeler, eksikler açık belirsizlik değeriyle temsil edilir |
| **REVIEW** | **38** | uzman incelemesi gerekiyor (çelişki / kimlik geçişi / yorum önerisi / alomorf teyidi) |
| **HOLD** | **1** | kanıt yetersiz, karar ertelendi (`R-GE`) |

REVIEW neden dağılımı (bir kayıtta birden fazla neden birikebilir; **benzersiz REVIEW∪HOLD kayıt sayısı: 39**):

| Neden | Adet |
|---|---|
| `lexical` type + affix bağlanma role çelişkisi | 14 |
| `M-*` kimlik geçişi onayı (R-* kayıtları, `R-GE` hariç) | 14 |
| `dialect: 'common'` → `both` önerisi teyidi | 8 |
| Alomorf önerisi belirsiz kesinlikte | 2 |

## 3. Belirsiz Alanlar

| Boyut | KESİN | ÖNERİ | BELİRSİZ | Not |
|---|---|---|---|---|
| `role` | 2 | 352 | **19** | 14 çelişki (`M-GHE`, `M-SH1ON`, `M-F1EN`, `M-K1UED`, `M-1UX`, `M-BYDE`, `M-1UV`, `M-XU`, `M-SHXUE`, `M-C1YQ1U`, `M-ZHAN`, `M-K1YH`, `M-K1U`, `M-L1`) + 5 `prefix`-tipli `R-*` |
| `autonomy` | 67 | 175 | **131** | MSD-2'den iyileşme: bağlanma kanıtı genişledi (aşağıda) |
| `attachment` | 242 | 0 | **131** | MSD-2 ölçümünden farklı — **rafinman** (aşağıda) |
| `dialectScope` | 282 | 8 | **83** | zorlanmadı; `common` 8 kayıt ÖNERİ `both` |
| `wordClass` | 10 | 0 | 0 | 363 kayıtta uygulanmaz |

**MSD-2'deki ölçüme göre rafinman (çelişki değil, kanıt genişletmesi):** MSD-2 `attachment`'ı yalnızca açık alandan ölçmüştü (KESİN 209 / BELİRSİZ 164). Bu kürasyon taraması iki ek deterministik kanıt kaynağı devreye aldı: (i) **biçim tire gösterimi** (`-р` → suffix, `къы-` → prefix; MorphemeParser'ın `stripAffixDashes` gösterim kuralıyla aynı) — **28 kayıt**; (ii) `type: 'prefix'` değeri zaten bağlanma bilgisi taşır — **5 kayıt**. Sonuç: KESİN **242** (209+33), BELİRSİZ **164 → 131**. Açık kalan 131 kayıtta biçimde tire yok ve bağlanma alanı yok — bunlar gerçek veri eksiğidir, `unspecified` ile temsil edilir, ZORLANMAZ.

**Kaynak doğrulama durumu:** hiçbir bibliyografik atıf doğrulanmadı (PDF/kitap erişimi yasak) — tüm `claimed`; kaynaksız akademik kesin karar VERİLMEDİ.

## 4. Kimlik Çakışmaları

**5 Root/Morpheme aynı-ID çakışması (ayrıntılı):**

| Morfem | Morfem formu | roots.json kök formu | Biçim farkı | Matris kararı |
|---|---|---|---|---|
| `R-GE` | `гъэ` (ettirgen öneki) | `гэ` | **VAR** | **HOLD** — ek olarak `M-GE` de dolu (çifte çakışma); yeni kimlik Mimar kararı (aday: `гъэ` form ailesinde homonim numaralandırma, ör. `M-GHE4`); otomatik çözüm YASAK |
| `R-KHET` | `хэт` (kim?) | `хъэтӀ` | **VAR** | REVIEW — `M-KHET` adayı boş; geçiş onayı bekler |
| `R-SER` | `сэры` | `ser` | **VAR** | REVIEW — `M-SER` adayı boş |
| `R-AUE` | `ауэ` (ama) | `ауэ` | yok | REVIEW — `M-AUE` adayı boş |
| `R-SHU` | `шу` (atlı) | `шу` | yok | REVIEW — `M-SHU` adayı boş |

- Eski kimlikler ve özgün biçimler korunur: her `R-*` kaydının `legacyIds`'i ve `legacy` bloğu özgün haliyiyle taşınır.
- Kalan 10 `R-*` kaydı sorunsuz ada sahip: `R-DZHY→M-DZHY`, `R-ARY→M-ARY`, `R-SYD→M-SYD`, `R-ARA→M-ARA`, `R-EZY→M-EZY`, `R-ZYR→M-ZYR`, `R-SI→M-SI`, `R-UI→M-UI`, `R-ZI→M-ZI`, `R-DI→M-DI` — yine de geçiş INSAN onaylıdır (REVIEW).
- Biçimi farklı kayıtlar eşdeğer kabul EDİLMEZ; hiçbir birleştirme önerilmedi.

## 5. Eşseslilik

12 form grubunda 25 kayıt — tamamı ayrı kayıt olarak korunur (birleştirme yok). Matriste `Kimlik riski` sütunu bu kayıtları `eşsesli form (X; N kayıt)` olarak işaretler (bilgi amaçlı; KEEP engeli değil). Kayıt bazında: `гъэ`(2: `M-GHE`, `R-GE`), `лъэ`(3), `пэ`(2), `гу`(2), `нэ`(2), `-гъэ`(2), `-щ`(2), `-щӀэ`(2), `-жь`(2), `-кӀэ`(2), `зэ`(2), `Ӏуэ`(2). `гъэ` grubunun `R-GE` üyesi yeni kimliğini alınca da ayrışma korunur.

## 6. Alomorf Önerileri

| Kayıt | Öneri | Kesinlik | Gerekçe |
|---|---|---|---|
| `M-ZEKHE` | 1 alomorf: `зэха-` | **belirsiz** | not: "Geçişli/ettirgen çekimde зэха- allomorfuyla da görülür" — koşul tipi kaynakta yok (`conditionType: 'unknown'`) |
| `M-ZEPY` | 2 alomorf: `зэпэ-`, `зэпа-` | **belirsiz** | not: "зэпэ- ve зэпа- varyantlarını kapsar" — koşul yok |

İkisi de `role: 'compound_prefix'` önerisiyle birlikte değerlendirilmeli (bileşen adayları: `M-ZE`+`M-KHE` ve `M-ZE`+`M-PY` — gerçek envanterde mevcut). Alomorflara bağımsız kimlik VERİLMEZ.

## 7. Kaynak Belirsizlikleri

| Kategori | Adet | Durum |
|---|---|---|
| Yapılandırılmış `source` (Matasović 2010: 20, Kuipers 1960: 2, `amaltus-morf`: 16) | **38** | `claimed` — sayfa/eser düzeyinde doğrulama yapılmadı (BELİRSİZ) |
| Not-içi provenans izi | **92** | otomatik ayrıştırma YASAK — `notes` içinde kayıpsız taşınır; MSD-3 uzmanı isteyirse yapılandırır |
| Hiç kaynak izi yok | **243** | kanıtsız — akademik iddia üretilemez |

Ölçüm tutarlılığı: not-içi provenans bu taramada **92** (desen: kaynak/Huvaj/Amaltus/amaltus/üretilmiş/Matasović/Kuipers/Wiktionary/GÖREV); MSD-2'de **91**, DATA-CONTRACT'ta **85** ölçülmüştü — farklar desen kapsamı farklarıdır, **veri değişmedi** (HEAD aynı, JSON'a dokunulmadı).

## 8. Uzman Kararı Gerektiren Kayıtlar (REVIEW 38 + HOLD 1)

1. **14 role çelişkisi:** `M-GHE`, `M-SH1ON`, `M-F1EN`, `M-K1UED`, `M-1UX`, `M-BYDE`, `M-1UV`, `M-XU`, `M-SHXUE`, `M-C1YQ1U`, `M-ZHAN`, `M-K1YH`, `M-K1U`, `M-L1` — `lexical` etiketli ama affix bağlanmalı; muhtemel türetim ekleri (örn. büyüklük/küçüklük çifti), fakat ZORLANMAZ.
2. **14 kimlik geçişi:** `R-DZHY`, `R-KHET`, `R-ARY`, `R-SYD`, `R-ARA`, `R-EZY`, `R-SER`, `R-ZYR`, `R-AUE`, `R-SI`, `R-UI`, `R-ZI`, `R-DI`, `R-SHU` — `M-*` adayları hazır, onay bekler (4'ünde kök çakışması da var).
3. **8 lehçe yorumu:** `M-ZERE`, `M-ZERY`, `M-ZY`, `M-GUE`, `M-ZEBGYRY`, `M-SHCHY`, `M-ZHYEY`, `M-PKHE` — `common`→`both` teyidi.
4. **2 alomorf teyidi:** `M-ZEKHE`, `M-ZEPY`.
5. **1 HOLD:** `R-GE` — yeni kimlik ataması Mimar kararı (MSD-4).

(Kayıt bazında tam liste ve gerekçeler CSV matrisinde; her satırda öneri + etiket + karar + gerekçe mevcuttur.)

## 9. MSD-4 için GO/NO-GO Önerisi

**GO (koşullu)** — MSD-4'ün girdisi hazırdır:

1. Karar matrisi 373/373 kaydı kesinlik etiketleriyle kapsıyor; hiçbir kayıt sınıflandırmasız kalmadı.
2. Kimlik geçişi adayları 14/15 kayıt için kesin (boş `M-*` kimliği); tek istisna `R-GE` — MSD-4'ün asıl gündemi budur.
3. Ön koşul önerisi: MSD-4 yalnızca **kimlik katmanını** (alias defteri + `R-GE` kararı) karara bağlamalıdır; MSD-3'ün 38 REVIEW kaydının dilbilimsel kararları (role/lehçe/alomorf) uzman turuyla MSD-5 öncesi ayrıca kapanmalıdır — bu ikisi ayrı işlerdir ve MSD-4'ü bunlara bağlamamak gerekir.
4. `R-GE` için Mimar'a sunulacak seçenekler: (a) `M-GHE4` (homonim numaralandırma geleneği), (b) anlamsal son ekli yeni kimlik (ör. `M-GE-CAUS`), (c) `R-GE`'nin V2 üretiminde ara kimlikle (`legacyIds` taşıyarak) bekletilmesi. Otomatik seçim YAPILMADI.

---

**Teslim:** CSV matrisi (373 satır) + bu rapor. Kanonik JSON değişmedi, commit/push yok. Duruyorum — MSD-4 için Baş Mimar onayı bekleniyor.
