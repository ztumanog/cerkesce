# P2-A — Çift çeviri alanı uyuşmazlığı (kısa rapor)

- İncelenen: 7.349 gerçek çakışma (translations.* vs eski tr/en/ru/ar, iki alan da dolu ve farklı).
- Kaynak doğrulama: 27 ADY/KBD kaynak sözlüğü, form + lehçe + hedef dil uyumu, token örtüşme skoru.
- Kanonik doğrulandı (değişiklik yok): 2.260.
- Uygulanan düzeltme: 17 (16 ru, 1 tr). Örnekler: L-KEANE (ru, dizin çapraz referansı → 'без остатка, полностью'), L-MEHANESHXO (form yansıması → 'большое значение, важность'), L-UPKHUE (tr, 'curtain' → 'perde').
- Eski üst düzey alanlar silinmedi, toplu eşitleme yapılmadı; yalnız bozuk kanonik alan düzeltildi.
- HOLD: 5.072 (kaynak maddesi yok 4.535; token eşleşmesi yok 252; kanonik geçersiz değil/çok anlamlı 270; eski alan kirli 15).
- Doğrulama: alan diff 17/17 yalnız translations.*, unexpected=0; npm run validate:data PASS.
- Commit: 1d441750.
