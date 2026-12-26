# AG-DICT-SHARE-VISUAL-084 — Paylaşım Görseli İyileştirme Raporu

**Tarih:** 2026-12-26  
**Commit:** `2fc8d82d3340804e3ae9af834ae57b4df725f31d` (parent: `89eee9ef650866239cac45b0cd1801b8aa30b17b`)

## 1. Önceki vs Yeni Tasarım Karşılaştırması

| Özellik | Önceki Durum | Yeni Durum (`084`) |
|---|---|---|
| Arka plan | Düz indigo gradyan (`#6366f1 → #4338ca`) | Mavi-lavanta gradyan (`#3B5BDB → #5C6CE5 → #867CF0 → #B1A5FA`) + yumuşak radyal ışık |
| Motifler | İki soluk daire | Köşe madalyonları ve kart dışındaki geometrik Çerkes eşkenar dörtgen şeritleri (metni örtmez) |
| Logo | `/icons/icon-192.png`, hata olursa sahte `"АП"` monogramı | Gerçek `/icons/icon-192.png` (yedek `/icons/favicon.svg`); **sahte monogram yok** |
| Yerleşim | Sabit yüzdeli Y koordinatları (taşma riski) | Merkezi buzlu beyaz kart içinde dinamik `cursorY` akışı ve `bottomSafeY` sınırı (`Kare 1080×1080`, `Story 1080×1920`) |
| Başlık & Lehçe | `✨ GÜNÜN KELİMESİ` + basit rozet | Dinamik başlık (`GÜNÜN KELİMESİ` / `ÇERKESÇE SÖZLÜK`) + ADY/KBD/COMMON rozeti |
| Örnekler | 45 karakterden kesilen düz liste | Kaynaklı örnek cümle + Türkçe çevirisi (`ornekCiftleri` öncelikli), `(0000)` geçersiz yıl temizliği |
| QR Kod | Her kartta sabit `https://acikmektep.com` | Yalnızca doğrulanmış kanonik Lexeme ID (`resolveVerifiedShareUrl`) varsa `/lexeme/<id>` QR kodu çizilir; yoksa QR gösterilmez |
| Modal & Mobil | Story modunda `aspect-square` kırpma, ölü `paylasimMetni`, `🇨🇿` emoji | `Kare (1:1)` / `Story (9:16)` ayrı önizleme, `max-h-[92vh]`, `min-h-[44px]` dokunma hedefleri, `Escape` desteği, `aria-pressed`, `🇨🇿` kaldırıldı |

## 2. Etkilenen Dosyalar

- `src/lib/paylasimGorseli.ts`
- `src/components/dictionary/PaylasimGorseliModal.tsx`
- `src/components/dictionary/GununKelimesiKart.tsx`
- `src/components/dictionary/KelimeDetayDrawer.tsx`

## 3. Kare / Story ve Canlı Tarayıcı Sonuçları (`http://127.0.0.1:3099`)

- **`псынэ` Kare (`1:1`):** `360×360` blob PNG başarıyla çizildi; mavi-lavanta gradyan, motifler, logo, başlık, anlam, örnek, kaynak ve QR (`QR hedefi: https://acikmektep.com/lexeme/L-PSYNE`) doğrulandı.
- **`псынэ` Story (`9:16`):** `260×368` blob PNG taşmasız çizildi; `Paylaş`, `İndir`, `Metni Kopyala` düğmeleri görünür.
- **Mobil (`390×844` Story modu):** Yatay taşma yok (`375px`), tüm düğmeler `≥ 44px` yüksekliğinde ve görünür alan içinde.
- **`/` `Günün Kelimesi` (`къэгъэчэн` — `çatlatmak`):** Kare paylaşım önizlemesi (`360×360` blob PNG) hatasız oluşturuldu.
