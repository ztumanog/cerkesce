# ADR-GOV-019: Semantic Productization Phase Initiation

## Durum
Kabul Edildi — 2026-12-10
Karar verici: Baş Mimar

## Bağlam

Data Governance Phase boyunca hedeflenen bütünlük katmanları kapanmıştır.

### Veri Katmanı
- Lexeme: 41.248
- Root: 4.669
- WordFamily: 7.941
- Concept: 12.735

### Yönetişim Katmanı
- Broken Root: 0
- Broken WordFamily: 0
- Duplicate ID: 0
- Blank rootId: 0
- Blank wordFamilyId: 0
- concept != conceptId: 0

### Çeviri Katmanı
- TR boş: 0
- EN boş: 0
- RU boş: 0
- TR == EN: 0

### Etimoloji Katmanı
- EtymologyType: 41.248 / 41.248 (%100)
- Etymology Summary: 39.778 / 41.248 (%96,44)

### Test Katmanı
- validate:data: 22/22
- test:cert: 92/92
- vitest: 1120/1120
- Toplam: 1212/1212 PASS

### Kalan Açıklar
- Examples: 33.331 (%80,81)
- Explanations: 29.231 (%70,87)
- Synonyms: 3.255 (%7,89)

Veri artık temizlenmekten çok kullanıcıya gösterilmeyi bekleyen bir dil bilgi grafı görünümündedir. En yüksek getiri yeni veri temizliğinden değil, bu bilgi ağını ürün özelliklerine dönüştürmekten gelecektir.

## Karar

DATA GOVERNANCE PHASE = KAPANDI.
SEMANTIC PRODUCTIZATION PHASE = BAŞLAMAYA HAZIR.

Öncelik sıralaması:

- **P0 — KARAR-16 Concept Audit.** İnsan uzmanlığı gerektiren son büyük doğrulama hattı. ~1090 kayıt incelendi, ~1785 kayıt bekliyor. Birinci sırada kalır.
- **P1 — LANGUAGE_GRAPH_STATUS_2026.md.** Lexeme, Root, WordFamily, Concept, Dialect, Etymology, Explanation, Example, Synonym istatistiklerini içeren referans belge yazılır. Gelecek sprintlerin referansı olur.
- **P2 — Cross-Dialect Search.** 11.152+ doğrulanmış lehçe çifti artık bunu mümkün kılıyor. Örnek: пчъэ aranınca бжэ, гукӀэгъу aranınca гущӀэгъу çıksın.
- **P3 — Concept Explorer.** Veri modeli hazır (Concept → Lexemes, Roots, Word Families, Examples, Synonyms, Dialect Variants, Etymology) ama arayüz henüz bunun gücünü göstermiyor.
- **P4 — Explanation Programı.** %70,87 → %80+ hedeflenir.
- **P5 — Synonym Network.** 3255 → 8000+ uzun vadeli program.

## Sonuçlar

- Yeni iş, temizlik değil ürün özelliği üretmektir.
- KARAR-16 dışındaki doğrulama hatları kapatılmıştır; yeni doğrulama ihtiyacı ürün özellikleri üzerinden tanımlanır.
- Bu ADR, sonraki sprintlerin ve ADR'lerin referans çerçevesidir.
