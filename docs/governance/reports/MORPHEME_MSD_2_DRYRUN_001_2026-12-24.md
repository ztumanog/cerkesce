# MORPHEME-MSD-2-DRYRUN-001 — DENETİM RAPORU

**Tarih:** 2026-12-24
**Mod:** STRICT READ-ONLY / DRY-RUN — tüm hesaplama bellekte yapıldı; repoya hiçbir şey yazılmadı, `morphemes_v2.json` üretilmedi, commit/push yapılmadı.
**Referans HEAD:** `7de8cb40`
**Hesaplama aracı:** repo dışı geçici betik (`%TEMP%\perf002\msd2_dryrun.cjs`) — yalnızca `morphemes.json` (373), `roots.json` (4.673), `lexemes.json` (48.690) dosyalarını OKUR.

---

## 1. HEAD ve Git Durumu

- **HEAD:** `7de8cb40` — referans ile aynı, doğrulandı.
- **Çalışma ağacı:** yalnızca paralel CEFR oturumunun dosyaları (`app/admin/yonetim/*`, `package.json`, `src/lib/linguistic/cefr*.ts`, `app/api/admin/cefr/`) ve bu zincirin önceki iki untracked raporu. Hiçbirine dokunulmadı.
- Dry-run sırasında hiçbir repo dosyası değişmedi (kanıt: `git status` çıktısı görev öncesi/sonrası özdeş).

## 2. Dönüşüm Yöntemi

373 kaydın her biri için bellekte `MorphemeV2` görünümü kuruldu:

1. `legacy = derin kopya(V1 kaydı)` — yorumlanmadan, eksiksiz.
2. Beş boyut (`role`, `autonomy`, `attachment`, `wordClass`, `dialectScope`) yalnızca **kurallı, açık uçlu olmayan** eşlemelerle dolduruldu; her atama KESİN (birebir kopya / deterministik), ÖNERİ (çıkarımsal) veya BELİRSİZ (eşleme yok → açık belirsizlik değeri) olarak sınıflandırıldı.
3. Belirsiz vakalara **değer ataması yapılmadı**: `role: 'unclassified'`, `autonomy: 'unknown'`, `attachment: 'unspecified'`, `dialectScope: 'unspecified'` açık belirsizlik değerleriyle bırakıldı.
4. `R-*` kayıtlarına öneri kimliği hesaplandı; çakışan aday **otomatik çözülmedi** (aşağıda).
5. Alomorf ve not-içi provenans **ayrıştırılmadan** `notes`/`legacy` içinde kayıpsız taşındı; yalnız 2 kayıtlık alomorf önerisi `certainty: 'belirsiz'` işaretiyle üretildi.
6. **Gidiş-dönüş denetimi:** her kayıtta `JSON.stringify(legacy)` ile özgün kayıt karşılaştırıldı (kayıt düzeyi + alan sayısı düzeyi).

## 3. Alan Dönüşüm Matrisi (ölçümlü sınıflandırmayla)

| Boyut | KESİN | ÖNERİ | BELİRSİZ | YOK | Kurallar |
|---|---|---|---|---|---|
| `role` | 2 | 352 | **19** | 0 | `root`→lexical_root, `derivational`→derivational (KESİN, 2) · `grammatical`→inflectional (233) + `lexical`→lexical_word (109) + POS→lexical_word (10) (ÖNERİ, 352) · 14 çelişkili `lexical`+affix + 5 `prefix`-tipli (BELİRSİZ, 19) |
| `autonomy` | 67 | 142 | **164** | 0 | `attachment:'free'`→free (KESİN) · affix bağlanma→bound (ÖNERİ, çıkarım) · veri yok→unknown (BELİRSİZ, açık değer) |
| `attachment` | 209 | 0 | **164** | 0 | birebir kopya (prefix 47 + suffix 92 + infix 3 + free 67 = 209, KESİN) · veri yok→unspecified (BELİRSİZ, açık değer) |
| `wordClass` | 10 | 0 | 0 | 363 | POS-değerli `type` → birebir kopya (KESİN, 10; tamamı `R-*`) · kalan 363 kayıtta uygulanmaz — atanmaz |
| `dialectScope` | 282 | 8 | **83** | 0 | `kabardian`/`adyghe`/`both` birebir (KESİN, 282) · `common`→both yorumu (ÖNERİ, 8) · alan yok→unspecified (BELİRSİZ, 83) |

**Ölçülen çelişki listeleri (MSD-3 kürasyon girdisi):**
- `lexical` + affix bağlanma role çelişkisi — **14 kayıt:** `M-GHE`, `M-SH1ON`, `M-F1EN`, `M-K1UED`, `M-1UX`, `M-BYDE`, `M-1UV`, `M-XU`, `M-SHXUE`, `M-C1YQ1U`, `M-ZHAN`, `M-K1YH`, `M-K1U`, `M-L1` (bunlar büyük olasılıkla türetim ekleri — örn. büyüklük/küçüklük çifti `M-SHXUE`↔`M-C1YQ1U` — ama ZORLANMAZ, kürasyon kararidir)
- `dialect: 'common'` → `both` önerisi — **8 kayıt:** `M-ZERE`, `M-ZERY`, `M-ZY`, `M-GUE`, `M-ZEBGYRY`, `M-SHCHY`, `M-ZHYEY`, `M-PKHE`

## 4. Kimlik ve Eşseslilik Bulguları

**15 `R-*` kaydı:**

| Bulgu | Sonuç |
|---|---|
| `roots.json` ile aynı-ID çakışması | **5:** `R-GE`, `R-KHET`, `R-SER`, `R-AUE`, `R-SHU` (3'ünde biçim de farklı: гъэ/гэ, хэт/хъэтӀ, сэры/ser) |
| Sorunsuz `M-*` adayı | **14:** `R-DZHY→M-DZHY`, `R-KHET→M-KHET`, `R-ARY→M-ARY`, `R-SYD→M-SYD`, `R-ARA→M-ARA`, `R-EZY→M-EZY`, `R-SER→M-SER`, `R-ZYR→M-ZYR`, `R-AUE→M-AUE`, `R-SI→M-SI`, `R-UI→M-UI`, `R-ZI→M-ZI`, `R-DI→M-DI`, `R-SHU→M-SHU` |
| **`R-GE → M-GE` çakışması** | **OTOMATİK ÇÖZÜLMEDİ** — mevcut `M-GE` (`гэ`, sıfat soneği) dolu; `R-GE`'nin V2 kimliği `null` (çözüm bekliyor), `legacyIds: ["R-GE"]` ile izlenebilir. Karar MSD-4'te (aday: `гъэ` form ailesinde homonim numaralandırma, ör. `M-GHE4`). |

**Eşseslilik:** V1'de 12 form grubunda 25 kayıt → V2'de **12 grup / 25 kayıt — birebir korundu** (hiçbir birleştirme yapılmadı; `гъэ` grubunun `M-GHE` + `R-GE` üyeliği, `R-GE`'nin yeni kimliği almasıyla da ayrı kalır).

## 5. Kayıpsızlık Sonuçları

| Ölçüm | Sonuç |
|---|---|
| Toplam kayıt | **373** |
| V2'de temsil edilen kayıt | **373/373 (%100)** |
| Gidiş-dönüş kayıp **kayıt** | **0** — 373/373'te `legacy` projeksiyonu özgün kayıtla JSON-düzeyinde özdeş |
| Gidiş-dönüş kayıp **alan** | **0** — alan sayıları 373/373'te birebir |
| `gloss` fallback (`meaning`→`gloss`) | **0** — tüm kayıtlarda `gloss` mevcut (category ailesi `meaning`'i de ayrıca `legacy`'de taşır) |
| Alomorf notları | kayıpsız — `notes` + `legacy` içinde verbatim; 2 kayıtta (`M-ZEKHE`, `M-ZEPY`) toplam **3 alomorf önerisi**, tamamı `certainty: 'belirsiz'` |
| Kaynak notları | kayıpsız — not-içi provenans **ayrıştırılmadan** taşınır; yapılandırılmış `source` alanı (38 kayıt) öneriyle açılır: Matasović 2010 **20** (sayfa konumlu), Kuipers 1960 **2**, `amaltus-morf` **16** — tamamı `verification: 'claimed'` (doğrulanmış gösterilmez) |

**KBS/ADY:** V2 `dialectScope` dağılımı — `kabardian` 181 · `adyghe` 7 · `both` 102 (94 birebir + 8 `common` önerisi) · `unspecified` 83 (zorlanmadı).

## 6. Referans Bütünlüğü

- `exampleLexemeIds`: **1.435 referansın 1.435'i geçerli (%100,0)** — 48.690 kayıtlık lexeme envanteri karşı yeniden doğrulandı; V2'de verbatim kopyalanır, hiçbiri düşürülmez.

## 7. Belirsizlikler ve Riskler

**Belirsizlik envanteri (MSD-3 kürasyon kapsamı):**

| Kategori | Adet | Nitelik |
|---|---|---|
| `role` belirsiz (14 çelişki + 5 `prefix`-tipli) | 19 | insan kararı gerekir |
| `autonomy` bilinmiyor (bağlanma verisi yok) | 164 | çoğu `grammatical` çekim eki — bağlanma bilgisi eklenebilir ama ZORLANMAZ |
| `attachment` yok → `unspecified` | 164 | aynı küme (açık değer, veri eksiği) |
| `dialectScope` yok → `unspecified` | 83 | açık değer |
| `common` → `both` yorumu | 8 | ÖNERİ — teyit ister |
| `R-GE` kimliği | 1 | MSD-4 kararı |
| Alomorf önerileri | 3 (2 kayıt) | `belirsiz` — koşul tipleri kaynakta yok |
| Not-içi provenans | **91** kayıt | otomatik ayrıştırma YASAK — MSD-3/5 kürasyonu |

**Ölçüm tutarlılığı (önceki raporlarla):**
- Kaynak izi taşıyan not sayısı bu çalışmada **91** ölçüldü; TASK-MORPHEME-DATA-CONTRACT-001'de **85** idi. Fark, veri değişikliğinden DEĞİL, bu çalışmanın daha geniş kapsamlı deseni (kaynak/Huvaj/Amaltus/üretilmiş kelimeleri birlikte yakalayan) kullanmasından kaynaklanıyor — iki ölçüm de doğrudur, kapsamları farklı. Açıkça bildirilir.
- Diğer tüm sayılar önceki raporlarla birebir tutarlı: 373 kayıt, 15 `R-*`, 5 çakışma, 12 eşsesli grup, 1.435 referans, 67 `free` bağlanma, 83 eksik lehçe, 8 `common`.

**Riskler:** (i) 164 kayıtlı `attachment`/`autonomy` eksiği gerçek veri boşluğudur — MSD-3'te doldurulamazsa V2 bu kayıtlarda açık belirsizlikle yaşar (kabul edilebilir, tasarım gereği); (ii) `common`→`both` önerisi yanlışsa lehçe filtreleme davranışı etkilenir (8 kayıt, kürasyonla çözülür); (iii) `R-GE` çözümü gecikirse MSD-5 üretiminde 1 kayıt `legacyIds`'li ara kimlikle geçici yaşamak zorunda kalabilir — bu durumda üretim kuralı netleşmelidir (öneri: MSD-4 kapısı kapanmadan MSD-5 açılmaz).

## 8. MSD-3 için GO/NO-GO Önerisi

**GO** — dönüşümün kayıpsızlığı 373/373 kayıtta ölçüldü (0 kayıt, 0 alan kaybı); MSD-3 kürasyonuna girdi olarak tam, ölçülmüş ve kayıt bazında listelenmiş belirsizlik envanteri hazırdır:

1. 19 `role` belirsizi (14 çelişki kaydı adıyla listeli),
2. 8 `common` lehçe kaydı (adıyla listeli),
3. 164 bağlanma/serbestlik eksiği kümesi (sayısal sınır),
4. 91 not-içi provenans kaydı (otomatik ayrıştırılmaz),
5. 3 alomorf önerisi (belirsiz kesinlikle).

MSD-3 bu listeleri insan kararıyla işler; kapatılamayanlar V2'de açık belirsizlik değerleriyle meşru biçimde kalabilir (kayıpsızlık bundan etkilenmez).

---

**Teslim:** Bu rapor. Kod/JSON değişmedi, migrasyon çalıştırılmadı, commit/push yok. Duruyorum — MSD-3 için Baş Mimar onayı bekleniyor.
