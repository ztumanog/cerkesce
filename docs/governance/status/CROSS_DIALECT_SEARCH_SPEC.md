# Cross-Dialect Search (P1 / S4) — Spec

**Tarih:** 10 Aralık 2026
**Durum:** P1 — Tasarım
**Öncelik:** En yüksek değer üretecek özellik. Yeni veri toplama yok.

## Amaç

Kullanıcı bir kelimeyi (Adyghe veya Kabardian, Kiril veya Latin) aradığında, o kelimenin diğer lehçedeki karşılığını + kök, aile, kavram bilgisini tek ekranda göster.

## Kullanıcı Senaryosu

Girdi: `бжэ` (Kabardian)

Çıktı:
- KBD: бжэ
- ADY: пчъэ
- COMMON: ...
- Root: ...
- Family: ...
- Concept: ...

## Girdi

- Kiril (Adyghe / Kabardian) veya Latin.
- Lehçe otomatik algılanır (veya kullanıcı seçer).
- Normalizasyon: Palochka (Ӏ) varyantları, büyük/küçük harf, Latin/Kiril dönüşümü.

## Arama Mantığı

1. Girdiyi normalize et.
2. lexemes.json'da form / dialectVariants / synonyms içinde ara.
3. Eşleşen lexeme'i bul.
4. O lexeme'in dialectVariants'ından ADY ve KBD formlarını al.
5. Root (roots.json), Family (word_families.json), Concept bilgisini al.
6. dialectVariants yoksa, dialectConverter.ts ile çevir (fallback).

## Çıktı (Gösterilecek)

- Aranan kelime + lehçesi
- Diğer lehçedeki karşılığı
- COMMON (ortak form, varsa)
- Root
- Word Family
- Concept + Concept açıklaması
- Eş anlamlılar (varsa)
- Örnek cümle (varsa)

## Veri Kaynakları (Mevcut, Yeni Veri Yok)

- lexemes.json (41.248 lexeme, 28.273+ dialectVariants)
- roots.json (4.669 root)
- word_families.json (7.941 family)
- src/lib/dialectConverter.ts (mevcut çevirici, tek kaynak)
- 11.152+ doğrulanmış çift

## Kapsam Dışı

- Yeni veri toplama yok.
- Otomatik çeviri yok (sadece mevcut dialectVariants + dialectConverter fallback).
- Telaffuz / ses yok.

## Kabul Kriterleri

- `бжэ` araması ADY karşılığını gösterir.
- `пчъэ` araması KBD karşılığını gösterir.
- Latin girdisi (örn. `bzhe`) Kiril karşılığı bulur.
- Bulunamayan kelime için "bulunamadı" + öneri gösterilir.
