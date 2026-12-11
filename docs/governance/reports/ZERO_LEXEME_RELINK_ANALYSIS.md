# ZERO_LEXEME_RELINK_ANALYSIS (TASK-006)

**Tarih:** 2026-12-11
**Görev:** Baş mimar kararı (P0) — 180 relink adayı için source/target/confidence/reason tablosu
**Veri:** `storage/_zero_lexeme_relink_analizi.json` (180 kayıt, yeniden üretilebilir)
**Yöntem:** Zero-lexeme kavramın `concept-tr` etiketi, lexemes.json `tr` alanlarıyla eşleştirilir (birebir + harf-durumu indirgenmiş); hedef conceptId kümesi çıkarılır.

---

## 1. Mimarinin sorusunun cevabı: `ambiguous_tr` = 0

> "180 adayın kaçında aynı `tr` değeri birden fazla lexeme'e denk geliyor?"

**Hiçbirinde.** Bir tr etiketinin eşleştiği tüm lexeme'ler tek bir conceptId'de toplanıyor; farklı kavramlara dağılan etiket yok. Yani otomatik relink'te "yanlış hedefe düşme" riski belirsizlikten değil, etiket kalitesinden geliyor (§3).

## 2. Güven dağılımı

| Confidence | Adet | Tanım | Önerilen aksiyon |
|---|---:|---|---|
| **medium** | **121** | Etiket lexeme tr'siyle **birebir** eşleşiyor; hedef tek kavram | Relink uygulanabilir (Amaltus teyidi önerilir) |
| **low** | **59** | Yalnızca **harf-durutu** farkıyla eşleşiyor ('Yaşlı'/'yaşlı') **ve/veya** kaynak etiketi şüpheli | Otomatik relink YOK — etiket incelemesi |
| high | 0 | Çok-lexeme tek-hedef birleşik kanıt | — (yok: her aday tek lexeme eşleşmesi) |
| ambiguous_tr | 0 | Çoklu conceptId | — (yok) |

Not: Paralel oturumun koşusu 59'u "NONE" (eşleşme yok) olarak etiketledi — fark tamamen eşleşmenin harf-durumu hassasiyetinden; **iki koşu 121 medium'ta birebir uzlaşıyor.**

## 3. Kritik bulgu: 59'luk kümenin bir kısmı etiketi bozuk kaynaklar

Bunlar relink adayı değil, **kaynak etiketi hatalı** (ct-şüpheli deseni — KILL='bağırtmak' gibi):

| Kaynak kavram | Etiketi (tr) | Sorun |
|---|---|---|
| `LAKE_POND` | 'Gömlek' | göl → gömlek?! |
| `TO_WET` | 'Top' | ıslatmak → top?! |
| `THREE_WHIP` | 'Biber' | kamçı → biber?! |
| `UPLAND_SLOPE` | 'Çizme' | yamaç → çizme?! |
| `SIRA` | 'Satır' | sıra/satır karışması (TURN şüphelisiyle aynı desen) |
| `XABZE` | 'Saygı' | Xabze = Adige töre sistemi; 'Saygı' dar |
| `ATIS` | 'tevdıat' | atmak → tevdıat (FURY'ye bağlanmış lexeme ile) |

Buna karşılık 59'un içinde güvenli olanlar da var: `NINE_HUNDRED`'Dokuz Yüz'→'Dokuz yüz', `BAKIR`'bakır'→'Bakır', `ZOOL_WOODPECKER`'Ağaçkakan'→'ağaçkakan' — bunlar relink edilebilir.

## 4. Hedef dağılımı

121+59 kayıt toplam **157 ayrı hedef kavrama** dağılıyor (yoğunlaşma yok):

- En çok hedef alan: `GOOD` ← 4, `COUNT`/`SPIT`/`OUTER_GARMENT`/`TO_EVAPORATE`/`HOCKEY_STICK` ← 3, gerisi 1–2
- `DOOR` ← 2 (ör. `SIRA`? hayır — satır satır dizilen iğneler)

## 5. Önerilen uygulama sırası

1. **121 medium** → toplu relink betiği (kaynak concept-tr anahtarını düşür, eşleşen lexeme zaten hedefte) — Amaltus teyidi opsiyonel çünkü kanıt birebir etiket eşleşmesi
2. **59 low** → ikiye böl: (a) bariz güvenli harf-durutu farkları (~30-35, Amaltus teyitsiz uygulanmaz), (b) etiket-bozuk şüpheliler (INVESTIGATE kuyruğuna — §3 tablosu)
3. Relink sonrası zero-lexeme sayısı: 965 − ~121-155 → **~810-844** (REMOVE_CANDIDATE havuzu buna göre revize edilir)

## 6. Sayı mutabakatı (mimarın revizyonuyla)

$$933 - 321_{kurtarilabilir} = 612_{silinecek}$$

- Kurtarılabilir: 180 relink + 141 önek (40 çift sayım düzeltmesi mimarca onaylı)
- Bu analiz 180'in **121'inin doğrudan**, kalan 59'unun kısmen uygulanabilir olduğunu gösteriyor → nihai kurtarılabilir ~262-300 bandı

---
*Artefakt: `storage/_zero_lexeme_relink_analizi.json` — alanlar: source, label, target, confidence, reason*
