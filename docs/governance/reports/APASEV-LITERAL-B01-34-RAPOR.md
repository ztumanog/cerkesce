# APASEV-LITERAL SERİSİ DETAYLI RAPORU (Batch 1-34)

**Tarih:** 2026-12-05
**Seri dönemi:** 2026-11-30 → 2026-12-05 (6 gün, 34 batch)
**Rapor kapsamı:** Seri geneli + son oturum (Batch 20-34) detayı + GOV envanteri
**Durum:** Seri AKTİF — tüm batch'ler push'ta; KARAR-17 taslağı mimar onayında
**Bu rapor,** `APASEV-LITERAL-B01-24-RAPOR.md` dosyasının yerini alır (kapsam B34'e uzatıldı).

---

## 1. Yönetici Özeti

Apaşev 2008 (Адыгэбзэ псалъалъэ) sözlüğündeki Kabardca tanımların `lexemes.json`'a
kürasyonu sürüyor. **34 batch'te 735 kayıt, 1.622 açıklama** yazıldı (HEAD'de
doğrulanmış). Kalite güvencesi eksiksiz: her batch validate:data (21/21) + tam test
paketi (1.212 PASS) ile doğrulandı; tek bir fail olmadan commit'lendi.

Son oturum (Batch 20-34, 15 batch) sırasında seriye **KARAR-17 (homonim ayırma
kuralı)** eklendi ve uygulandı: 30 homonim kuyruk girdisi, 2 HOLD, 11 concept
düzeltme notu birikti — hepsi bu raporun EK-A ve EK-B'sinde.

**Kalan iş:** ~26.000 adaylık havuz (tarama kriterlerine göre); mevcut hızla
(~17 kayıt/batch) yıllar sürecektir — önceliklendirme kararına ihtiyaç var (§6).

## 2. Yöntem — Her Batch Aynı Disiplin

1. **Dry-run taraması** — kriterler: `explanations` boş + `meaning` dolu +
   meaning'de `псалъ`/`Зыгуэр` yok + Apashev'de normalleştirilmiş karşılık var;
   bilinen BOS/HOLD'lar SKIP setinde. Tarama önceki batch'in son adayından devam eder.
2. **KARAR-17 incelemesi** — her adayın `concept`'i tanımlarla karşılaştırılır;
   homonim karışan tanımlar filtrelenir, kimlik çatışan kayıtlar HOLD'a alınır,
   concept etiket hataları not edilir. Kullanıcı kaynak sözlükten teyit sağlar.
3. **Kullanıcı onayı** — tam tablo üzerinde.
4. **Doğrulamalı yazım** — round-trip format kontrolü (4 varyant), kayıt/form
   eşleşmesi, açıklama sayısı, KISA birebir; herhangi biri tutmazsa yazma olmadan durur.
5. **Snapshot** (`storage/` kökü) → yazım → `validate:data` → tam test paketi.
6. **Commit/push** — yalnız `public/data/linguistic/` dosyaları; betikler
   `_inceleme/`'de untracked.

**Aktarım kuralı:** KISA → `literalMeaning`, tümü `'; '` ile → `meaning`,
madde madde → `explanations` (`source: "Apaşev 2008"`). `senses`, `translations`,
kök alanlarına dokunulmaz.

## 3. Seri KPI'ları

| Metrik | Değer |
|---|---|
| Tamamlanan batch | 34 |
| Yazılan kayıt | **735** |
| Yazılan açıklama | **1.622** (HEAD'de sayıldı) |
| Ortalama açıklama/kayıt | 2,21 |
| validate:data | 21/21 PASS (her batch) |
| Test paketi | 1.120 ana + 92 cert = **1.212 PASS** |
| Kritik teknik borç | 0 |
| Snapshot arşivi | 33 dosya (`storage/`, batch10 hariç) |

## 4. Son Oturum Detayı (Batch 20-34) — 264 kayıt, 522 açıklama

| Batch | Kayıt | Açıklama | Öne çıkanlar |
|---|---|---|---|
| 20 | 19 | 41 | шы 14 açıklama; ilk 4-format round-trip |
| 21 | 19 | 45 | пхъэ 17 (seri rekoru); параллел yazım yarışı çözüldü |
| 22 | 15 | 19 | sayı bloğu; пщӀей=ищӀ=80 kullanıcı kaynak teyidi |
| 23 | 18 | 28 | keder ailesi; мэкъу 6 |
| 24 | 17 | 36 | **ilk eplъ'li batch** (гуиихпсэих, къэлэм — hedef tanımlarıyla); сыт 8 |
| 25 | 19 | 45 | **KARAR-17 doğdu**: хьэ (DOG) ve шхэн (EAT) homonim filtreli |
| 26 | 18 | 38 | лъэпкъ (NATION) 2/4, кӀэщӀ (SHORT) 2/3 filtre; лъэ eplъ |
| 27 | 20 | 33 | serinin ilk tam-DIREKT batch'i; дуней/щхьэпс filtre |
| 28 | 18 | 37 | **L-KHUN-3 HOLD** (7 homonim, tek kayıt); къуэ 1/5; ащ-2 çorba kimliği |
| 29 | 17 | 27 | kimlik yoğun: щых/хуей atlandı, дауэ/щыгъуэ/шыр filtre; AlphabetGuide yarışı çözüldü |
| 30 | 14 | 21 | **L-KHU HOLD** (harf/самец/FORTY çatışması); 4 filtre; dosya kilidi + retry |
| 31 | 17 | 30 | MYSYR ve ZERAN kullanıcı kaynak teyidiyle HOLD'dan çözüldü |
| 32 | 18 | 34 | еуэн 5/7, тын 1/2 filtre; мо (THAT) teyit; ExecutiveView yarışı çözüldü |
| 33 | 17 | 47 | шу 6/8, лъабжьэ 6/7, бзаджэ 3/4 filtre; щапхъэ/къалэн teyit |
| 34 | 18 | 41 | дамыгъэ 4/5, уасэ 2/3 filtre; псалъэуха 10 (dilbilgisi); хъумэ teyit |

## 5. Paralel Çalışma (Gemini/"gemoş" oturumu) — Yarışlar ve Çözümler

Aynı working tree'de ikinci bir oturum (kullanıcının Gemini oturumu) synonyms/
ROOTS/MORPH/dedup serilerini yürütüyor. Yaşanan yarış türleri ve kalıcı çözümler:

| Yarış türü | Örnek | Çözüm |
|---|---|---|
| Biçim salınımı | lexemes.json compact ↔ pretty (CRLF/LF) dakikalar içinde değişti | Yaz betikleri 4 format varyantını round-trip'ler (compact / indent2 / +sonNL / ×CRLF) |
| Yazma kilidi | Batch 30'da Errno 22 (Gemini dosyayı tutuyordu) | Yazma atomik değil; betik dosyaya dokunmadan durur, retry güvenli |
| Commit sarma | Batch 22, 24-25, 29, 31, 34 bizim değişiklikleri Gemini commit'lerine sarıldı | Push öncesi HEAD'de açıklama sayısı doğrulaması (ör. B34: 1.581+41=1.622 ✓) |
| Test yarışı | AlphabetGuide (L-SHE-FAT-ADY dedup ortası), ExecutiveView (rapor yazımı) | Tekil yeniden koşu + Gemini baseline kontrolüyle anlık yarış ayrıştırılır |
| Veri etkileşimi | Gemini dedup 4 Apashev açıklamasını birleştirdi (net +1.618→1.622 değil) | Sayım mutabakatı raporlandı; kayıp birleştirilen kayıtlardan |

**Sonuç:** 15 batch'te tek bir kalıcı veri kaybı yaşanmadı. Yarış penceresi
küçük olduğundan (saniyeler) taze okuma + doğrulama + snapshot zinciri yeterli.

## 6. Stratejik Değerlendirme ve Öneriler

1. **Kalan havuz:** ~26.000 aday. Seri şu ana kadar sözlüğün ilk ~1.100 kaydını
   (temel kelime hazinesi — frekans açısından en değerli dilim) işledi.
   **Öneri:** devam için önceliklendirme kriteri (corpus frekansı / concept
   örtüşmesi / temel kelime listesi) KARAR olarak konulsun; ya da hızlandırma
   için kullanıcı onaylı toplu iş (batch başına 50-100 kayıt) değerlendirilsin.
2. **lexemes.json boyutu:** compact 51,6 MB — GitHub 50 MB uyarısı sürüyor.
   LFS veya bölme kararı.
3. **Homonim kayıt kuyruğu (EK-A):** 30 girdi ayrı lexeme kaydı açılmasını
   bekliyor — bu, KARAR-17 kapsamı dışında ayrı bir kürasyon iş paketidir.
4. **Concept düzeltmeleri (EK-B):** 11 kaydın `concept` etiketi hatalı; tekil
   düzeltmeler KARAR-16 gereği ikinci onaya tabi — toplu düzeltme paketi önerilir.
5. **Geriye dönük uyum:** L-GUASHCH1E (Batch 19, гуащӀэ, 6 karışık açıklama)
   KARAR-17'ye göre gözden geçirilmeli.

## EK-A — Homonim Kayıt Kuyruğu (30 girdi, KARAR-17)

хьэ II (arpa/BARLEY) · шхэн II (alçı) · шхэн III (kaşınma) · лъэпкъ III (biyoloji
tür) · лъэпкъ IV (partikül) · кӀэщӀ (kadın giysisi) · дуней (pekiştirme partikülü) ·
щхьэпс (akılsız kişi nitesi) · къуэ II (овраг) · къуэ- (fiil öneki) · дауэ II
(tartışma/dedikodu) · щыгъуэ (zaman) · шыр (бабыщ sesi) · щыщ (ses sözcüğü) ·
хуей II (orman açıklığı) · къару (ordu) · бэ I (çok) · зэи (bağlaç) · гуп
(selamlaşma kalıbı) · нэс (uygun) · лей II (acımasız) · мысыр джэд (Kafkas tetrası) ·
еуэн II (bitki bitmek) · тын (radyo) · лъабжьэ (mülк) · шу (dokuma ipliği) ·
шу (kuş sesi) · бзаджэ (böcek larvası) · дамыгъэ (gümüş) · уасэ (калым)

**HOLD (2):** L-KHUN-3 (хъун — 7 homonim, tek kayıt, concept WORM/pos verb/literal
dokuma üçlü çatışma) · L-KHU (хъу — alfabenin 46. harfi / самец / concept FORTY)

## EK-B — Concept Düzeltme Notları (11 kayıt)

| Kayıt | Mevcut | Önerilen |
|---|---|---|
| L-FAE (фае) | FOR | WHITE? |
| L-DAUE (дауэ) | MORNING | HOW? |
| L-SHCHYGHUE (щыгъуэ) | TIME | MOURNING? |
| L-MYSYR (мысыр) | MAN | EGYPTIAN? |
| L-ZERAN (зэран) | LOVE | SEPARATE/DIFFERENT? |
| L-UEBLEME (уеблэмэ) | WATER_SNAKE | EVEN? |
| L-TEPLHE (теплъэ) | WAIT | APPEARANCE? |
| L-KEABZE (къабзэ) | BOS | CLEAN? |
| L-KEALEN (къалэн) | CITY | DUTY/TASK |
| L-SHCHAPKHE (щапхъэ) | PLANT_KINGDOM | MEASURE |
| L-KHUME (хъумэ) | SPARE | IF/CONDITIONAL |

## EK-C — Süreç Varlıkları

- Yaz/dry-run betikleri: `_inceleme/klos_literal_batch{N}_{dryrun,yaz}.py` (N=14-34)
- Snapshot'lar: `storage/lexemes_pre-apasev-lit-batch{N}_*.json` (33 adet)
- Kural taslağı: `docs/KARAR-17-Homonim-Ayrim-Kurali.md` (mimar onayında)
- Önceki rapor: `docs/governance/reports/APASEV-LITERAL-B01-24-RAPOR.md` (yerini bu rapor alır)

---
*Rapor: 2026-12-05, Batch 34 sonrası hazırlandı. Tüm sayılar lexemes.json (HEAD)
ve snapshot arşivinden hesaplandı; yarış analizleri oturum kayıtlarındandır.*
