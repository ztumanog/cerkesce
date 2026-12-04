# APASEV-LITERAL SERİSİ ÖZET RAPORU (Batch 1-24)

**Tarih:** 2026-12-04
**Seri dönemi:** 2026-11-30 → 2026-12-04 (5 gün, 24 batch)
**Durum:** Seri AKTİF — Batch 24 tamamlandı, tamamı push'ta
**Kapsam:** `lexemes.json` kayıtlarına Apaşev 2008 (Адыгэбзэ псалъалъэ) ana dil (KBD) tanımlarının aktarımı

---

## 1. Amaç ve Kural

Apaşev 2008 sözlüğündeki Kabardca tanımların lexemes.json'a kürasyonu:

- **KISA** (ilk `/.../` tanımı) → `literalMeaning`
- **Tümü** `'; '` ile birleştirilmiş → `meaning`
- Madde madde → `explanations` (`source: "Apaşev 2008"`)
- `senses`, `translations`, kök alanlarına **dokunulmaz**

## 2. Yöntem (her batch aynı disiplin)

1. **Dry-run taraması** — kriter: `explanations` boş + `meaning` dolu + meaning'de `псалъ`/`Зыгуэр` yok + Apashev'de normalleştirilmiş karşılık var; bilinen BOS/HOLD'lar SKIP setinde
2. **Kullanıcı onayı** — tam aday tablosu (eski/yeni değerler, açıklama sayıları) incelenir
3. **Doğrulamalı yazım** — round-trip format kontrolü, kayıt/form eşleşmesi, açıklama sayısı, KISA birebir eşleşme; herhangi biri tutmazsa **yazma olmadan** durur
4. **Snapshot** (`storage/` kökü) → yazım → `validate:data` (TUM KONTROLLER GECTI) → tam test paketi
5. **Commit/push** — yalnız `public/data/linguistic/` veri dosyaları; betikler `_inceleme/`de untracked

## 3. KPI

| Metrik | Değer |
|---|---|
| Tamamlanan batch | 24 |
| Yazılan kayıt | **559** |
| Yazılan açıklama | **1.273** |
| Ortalama açıklama/kayıt | 2,28 |
| Bu oturum (Batch 20-24) | 88 kayıt / 169 açıklama |
| validate:data | 21/21 PASS |
| Test paketi | 1.120 ana + 92 cert = **1.212 PASS**, 0 fail |
| Kritik teknik borç | 0 |

**Bu oturumun batch dağılımı:**

| Batch | Kayıt | Açıklama | Not |
|---|---|---|---|
| 20 | 19 | 41 | шы 14 açıklama; BOS: жэщыбг |
| 21 | 19 | 45 | пхъэ 17 açıklama (seri rekoru) |
| 22 | 15 | 19 | sayı bloğu (4-80); пщӀей=ищӀ=80 kaynak teyitli |
| 23 | 18 | 28 | keder ailesi; мэкъу 6 |
| 24 | 17 | 36 | **ilk eplъ'li batch**: гуиихпсэих→гуиих, къэлэм→къалэм (hedef tanımlarıyla); сыт 8 açıklama |

## 4. Kayıt Sınıflandırması

| Sınıf | Anlamı | İşlem |
|---|---|---|
| DIREKT | Kendi maddesinde `/.../` tanımı var | Yazılır |
| eplъ | Yönlendirme (см./еплъ) | Hedef maddenin tanımı yazılır — kullanıcı onayıyla (emsal: Batch 17 дапщэ→дапхуэдиз; Batch 24'te 2 kayıt) |
| BOS | Apashev'de tanım yok | Atlanır |
| HOLD | Kullanıcı kararıyla askıda | Sonraki batch'e |

## 5. Kalan İş ve Stratejik Notlar

- **Kalan aday havuzu: 26.023 kayıt** (tarama kriterlerine göre; 41.846 lexeme, Apashev 27.268 madde)
- Mevcut hız ~17 kayıt/batch — havuzun tamamı tek tek batch'lerle yıllar sürer; **önceliklendirme** (corpus frekansı, concept örtüşmesi, temel kelime listesi) veya yarı-otomatik genişletme değerlendirilmeli
- Serinin şu ana kadarki kısmı sözlüğün baş bölgesindeki temel kelime hazinesini kapsıyor (frekans açısından en değerli dilim)

## 6. Teknik Notlar ve Riskler

1. **lexemes.json boyutu:** pretty biçimde 63,8 MB (GitHub 50 MB uyarısı, hard limit 100 MB); compact ~51 MB. LFS'e geçiş veya compact'ta kalma kararı bekliyor
2. **Paralel seriwork:** synonyms/ROOTS/MORPH serileri aynı working tree'de yazıyor. Yaz betikleri 4 format varyantını round-trip'ler (compact / indent2 / +sonNL / ×CRLF); biçim dosyada dakikalar içinde değişebiliyor. Commit'ler çoğunlukla paralel oturum tarafından sarılıyor — veri kaybı yaşanmadı (snapshot + doğrulama zinciri sayesinde)
3. **BOS tekrarı:** BOS çıkan kayıtlar (ör. псыхъуэжь) dosya sırası gereği sonraki taramalarda yeniden aday çıkarak slot tüketiyor — SKIP setine eklenmeli
4. **batch10 snapshotı arşivde yok** (batch9→11 arası boşluk; veri etkisi yok, kayıt zinciri snapshotlarla doğrulanabilir)

## 7. Mimara Öneriler

1. Boyut stratejisi kararı (LFS / compact / bölme)
2. 26B'lik kalan havuz için önceliklendirme kriteri (KARAR kaydı olarak)
3. eplъ mekanizmasının GOV dokümanına kural olarak işlenmesi
4. Paralel yazıcılar için ortak serializer/format kararı (biçim salınımını bitirir)

---
*Rapor: 2026-12-04 oturumu (Batch 20-24) tarafından hazırlandı. Seri istatistikleri lexemes.json ve storage/ snapshot arşivinden hesaplandı.*
