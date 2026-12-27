# AG-DICT-DATA-QUALITY-P2-117 — P2 Veri Kalitesi ve Zenginleştirme Nihai Raporu

**Tarih:** 2026-12-27
**Proje:** D:\projeler\Cerkesce · Dal: `main`
**Başlangıç referansı:** `48bfac33` (oturum başlangıcı), ilk P2 commit öncesi HEAD `2ad4f93e` + paralel 116 P1-C commit'leri
**Kapanış HEAD:** P2-A `1d441750` + doküman/test commit'i

## 1. Özet

Sekiz P2 iş paketi (P2-A … P2-H) tek tek işlendi. Kanonik veriye uygulanan toplam düzeltme:

| Paket | Konu | İncelenen | Uygulanan alan/kayıt | HOLD |
|---|---|---:|---:|---:|
| P2-A | Çift çeviri alanı uyuşmazlığı | 7.349 çakışma | 17 `translations.*` alanı | 5.072 çakışma + 2.260 kanonik doğrulandı (değişiklik yok) |
| P2-B | Concept EN zenginleştirme | 6.843 boş | 2.699 | 4.144 |
| P2-C | Concept AR zenginleştirme | 8.433 boş | 3.832 | 4.601 |
| P2-D | Root IPA | 3.749 boş | 0 | 3.749 |
| P2-E | Root `primaryMeaning` | 9 boş | 6 | 3 |
| P2-F | Lexeme `concept` gösterim alanı | 925 boş | 925 | 0 |
| P2-G | Lexeme örnek cümleleri | 10.838 boş | 593 lexeme (990 örnek) | 10.252 boş kaldı |
| P2-H | V1/V2 zamir ve edat farkı | 13 biçim | 0 (analiz) | 0 yeni V2 kaydı yok |

Toplam kanonik yazım: **4.599 lexeme alanı** (17 çeviri + 925 `concept` + 593 `examples`/`examplesSource`), **6.531 concept alanı** (EN/AR), **6 root `primaryMeaning`**.
Tüm kararlar kayıt düzeyinde `AG_DICT_DATA_QUALITY_P2_117_DECISIONS.csv` (27.914 satır) içindedir.

## 2. Başlangıç / Bitiş Envanteri

| Metrik | Başlangıç (P2 yedekleri) | Bitiş | Fark |
|---|---:|---:|---:|
| Lexeme | 48.899 | 48.906 | +7 (paralel oturum 116 P1-C) |
| `concept` alanı boş | 925 | 0 | −925 |
| `conceptId` boş | 0 | 0 | 0 |
| `examples` boş | 10.838 | 10.252 | −586 (593 P2-G, 7 yeni lexeme) |
| `examples` dolu | 38.061 | 38.654 | +593 |
| Concept | 17.882 | 17.882 | 0 |
| Concept EN boş | 6.843 | 4.144 | −2.699 |
| Concept AR boş | 8.433 | 4.601 | −3.832 |
| Root | 4.671 | 4.671 | 0 |
| Root IPA boş | 3.749 | 3.749 | 0 (HOLD) |
| Root `primaryMeaning` boş | 9 | 3 | −6 |
| Morphemes V1 / V2 | 373 / 440 | 373 / 440 | 0 |

## 3. Paket Özetleri

### P2-A — Çift çeviri alanı uyuşmazlığı
- 108 çeviri sözleşmesi (kanonik `translations.*`, eski üst düzey alanlar silinmez/eşitlenmez) korundu.
- Toplam 7.349 gerçek çakışma (her iki alan dolu ve normalize değerler farklı) kaynak sözlüklerle (`public/data/*.json`, lehçe+hedef dil uyumlu) karşılaştırıldı.
- 2.260 çakışmada kanonik `translations.*` kaynakla desteklendi → değişiklik yapılmadı.
- 17 çakışmada kanonik alan bozuktu (dizin çapraz referansı `къанэ: см.`, biçim yansıması `мэхьанэшхо`, yanlış dil sızması `curtain`) ve eski alan kaynakla doğrulandı → yalnız `translations.{ru,tr}` düzeltildi (16 ru, 1 tr). Eski alanlara dokunulmadı.
- 5.072 çakışma HOLD: kaynakta madde yok (4.535), kaynakta eşleşen token yok (252), kanonik geçersiz değil/çok anlamlı (270), eski alan kirli (15).
- Doğrulayıcılar: alan düzeyinde fark 17/17 yalnız `translations.*`, `unexpected=0`; `validate:data` PASS.

### P2-B / P2-C — Concept EN / AR zenginleştirme
- Yöntem: `translations.tr` değeri, ilgili conceptId'ye bağlı lexeme'lerde birebir (normalize) eşleşen ve tek kesin hedef-dil değeri veren kayıtlar kanıt olarak alındı. TR gloss kopyalanmadı; EN için Latin harf zorunlu, Kiril/Arapça yasak; AR için Arapça harf zorunlu; değer TR ile aynı olamaz.
- Uygulanan: EN 2.699, AR 3.832 (toplam 6.531 alan). Her kararın Concept ID, dil, özgün karşılık ve kanıt lexeme ID'leri (`evidenceIds`) `bc_fill.json` ve karar CSV'sindedir.
- HOLD: EN 4.144 (3.787 birebir TR eşleşmesi yok, 338 çelişkili değer, 18 üye yok, 1 kalite kalkanı); AR 4.601 (3.743 birebir TR eşleşmesi yok, 419 çelişki, 439 üye yok).
- Batch'ler 900/958'lik dilimler halinde uygulandı; her batch sonrası `validate:data` PASS.

### P2-D — Root IPA
- Kalan 3.749 root IPA'sı için bağımsız root-düzeyi kaynak bulunamadı. Kalan root'ların 3.613'ünde üye lexeme IPA'sı var; ancak bunların 3.357'si kaynaksız (`NONE`), 256'sı `form-derived`/`form-derived-repair` — "Lexeme IPA'sını otomatik Root IPA'sı kabul etme" ve "IPA tahmini üretme" kuralları gereği kopyalanmadı.
- 136 root'ta hiç lexeme IPA'sı yok. Tamamı gerekçeli HOLD; `AG_DICT_DATA_QUALITY_P2_117_P2D_ROOT_IPA_HOLD.csv`.

### P2-E — Root `primaryMeaning`
- 9 boş root incelendi; 6'sı kanıta dayalı dolduruldu: 4'ü `wordFamily.primaryMeaning`'den (`R-HAE-2`, `R-SHCH-2`, `R-KA-2`, `R-BE-2`); `R-LHE-2` = "soy, kabile, ulus; cins, tür, çeşit" (AIG/AP/ThreeVolumes/1960/Tharkaho/18.Kbd-Ru&En/Ady-Ara); `R-MYSYR-DZHED` = "Kafkas tetrası (yaban tavuğu) — Lyrurus mlokosiewiczi" (lexeme anlam/senses).
- HOLD 3: `R-FYKH`, `R-UUTS1`, `R-PYL1E` (sözlüklerde bağımsız başlık/kanıt bulunamadı). Root/WordFamily bağlantıları korundu.

### P2-F — Lexeme `concept` gösterim alanı
- Veri sözleşmesi incelendi: dolu `concept` alanı bulunan tüm lexeme'lerde `concept === conceptId` (0 mismatch); tüketiciler `conceptDeepLink.ts`, `drawerContent.ts`, `DataQuality090` testidir.
- 925 boş kayıtta `conceptId` korunarak `concept = conceptId` türetilmiş gösterim değeri yazıldı (L-GISHEV 464, L-ADY-COV 354, L-KBD-COV 82, L-BRATOV 22, diğer 3). Fark 925/925 yalnız `concept`, unexpected=0.

### P2-G — Lexeme örnek cümleleri
- Kaynaklar: `4.Ady-En_Adam.json`, `14.Kbd-En-2-Jonty.json`, `19.Kbd-Ru-2-Jonty.json` ve `0.Ady-Ady_AIG.json` (HTML `margin-left:3em` örnek satırları; ≥4 kelime, ◊ yok, Rusça çeviri token örtüşmesi).
- 593 lexeme (ADY 471, KBD 102, COMMON 20), 990 örnek cümle; her kayda `examplesSource` yazıldı. Mevcut `examples` dolu lexeme'lere dokunulmadı. Uydurma cümle/çeviri yok.

### P2-H — V1/V2 zamir ve edat farkı
- 13 V1 biçimi için `AG_DICT_DATA_QUALITY_P2_117_P2H_V1_V2_MORPHEME_MATRIX.csv` üretildi: her biçim için V2 eşdeğeri (`legacyIds` bağı), V2 durumu (`CONFIRMED`), morfolojik rol/sınıf, lehçe kapsamı ve eşdeğerleri, kaynaklar (`sources`), lexeme ilişkisi (`exampleLexemeIds`, 0 eksik).
- 13/13 biçimin V2 karşılığı mevcut; yeni V2 kaydı gerekmiyor. Özel durum: `сыда` (R-SYD), V2 `M-SYD` (`сыд`) kaydına bağlı çekimli biçim olarak değerlendirildi; `аращ` → `M-ARA`.
- V2'ye yazım yapılmadı; `CONFIRMED` etiketleri değiştirilmedi; M3 canlı entegrasyonu NO-GO. Ek bağlam: R-GE (HOLD) ve R-SHU (PROPOSED) 13 listesi dışındadır ve dokunulmadı.

## 4. Commit'ler (bu oturum)

| Paket | Commit | Kapsam |
|---|---|---|
| P2-F | `28033b75` | 925 `concept` |
| P2-E | `ace1552b` | 6 root `primaryMeaning` |
| P2-B | `6b8cb6bd`, `074315e4`, `b65dfeda` | 2.699 EN (900+900+899) |
| P2-C | `97d32f78`, `bfe7dfc8`, `1798b2a9`, `96d191ba` | 3.832 AR (958×4) |
| P2-G | `a039f8a3`, `ef18305e`, `6ca59b50`, `d4a9dc30` | 593 lexeme (400+71 ADY, 102 KBD, 20 COMMON) |
| P2-A | `1d441750` | 17 translations düzeltmesi |

Paralel oturumun push edilmemiş 116 P1 commit'leri ve `src/components/Footer.tsx` değişikliği etkilenmedi; başka ajan dosyaları stage edilmedi.

## 5. Teslimatlar

- `AG_DICT_DATA_QUALITY_P2_117_DECISIONS.csv` (27.914 karar satırı)
- `AG_DICT_DATA_QUALITY_P2_117_REPORT.md` (bu dosya)
- `AG_DICT_DATA_QUALITY_P2_117_P2D_ROOT_IPA_HOLD.csv`
- `AG_DICT_DATA_QUALITY_P2_117_P2H_V1_V2_MORPHEME_MATRIX.csv`
- Paket bazlı kısa raporlar: `AG_DICT_DATA_QUALITY_P2_117_P2A_REPORT.md` … `_P2H_REPORT.md`
- Regresyon testi: `src/tests/governance/DataQualityP2117.test.ts` (7 test)

## 6. Nihai Doğrulama

| Kapı | Sonuç |
|---|---|
| `npx tsc --noEmit` | PASS — 0 hata |
| `npm run validate:data` | PASS — "SONUC: TUM KONTROLLER GECTI" |
| `npm run test:cert -- --maxWorkers=2` | PASS — 23/23 dosya, 103/103 test |
| `npx vitest run --maxWorkers=2` | PASS — 309/309 dosya, 1769/1769 test (tek temiz koşu) |
| `npm run build` | PASS |
| `git diff --check` | PASS |

Not: Paralel oturum (AG-DICT-116) 539fcc4c ve 6f0220d5 commit'leriyle 116 P1-C kaynaklı 48.906/9.474 lexeme taban güncellemelerini ve `DataQualityP2117.test.ts` dosyasını commitlemiştir; bu oturumun P2 verisi ve testi ile uyumludur.
Push: tüm P2 commit'leri normal fast-forward ile `origin/main`'e gönderilmiştir (force push/rebase yok).
