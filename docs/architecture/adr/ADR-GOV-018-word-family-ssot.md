# ADR-GOV-018 — SINGLE SOURCE OF TRUTH FOR WORDFAMILY SYNCHRONIZATION

- **Durum:** ACCEPTED
- **Tarih:** 2026-12-06
- **Karar Türü:** Governance / Data Integrity
- **İlgili ADR'ler:** ADR-GOV-017, ADR-ROOTS-007, ADR-GOV-016

## Bağlam

`word_families.json` şu anda iki farklı mekanizma tarafından etkilenmektedir:

- **Mekanizma A:** `POST /api/admin/curation/lexeme` içinde yer alan doğrudan `readFile(word_families.json) -> modify() -> writeFile(word_families.json)` akışı.
- **Mekanizma B:** `syncWordFamiliesFromLexemes(...)` çağrısı.

Bu durum teorik olarak aşağıdaki riskleri doğurur:
- Çift yazım hattı
- Yarış durumu (race condition)
- Farklı kaynaklardan farklı sonuç üretimi
- Senkron sapması
- Audit zorluğu

Her ne kadar mevcut durumda senkron sapması görünmese de sistem davranışı gereği aynı veri iki farklı yerden türetilmeye çalışılmaktadır.

## Problem

Aynı veri kümesi için `word_families.json` hem manuel güncelleniyor hem de `lexemes.json` kaynağından yeniden türetiliyor olamaz. Tek doğruluk kaynağı tanımlanmalıdır.

## Karar

- **Tek doğruluk kaynağı:** `lexemes.json` olacaktır.
- **Türetilmiş veri (Derived Artifact):** `word_families.json` bundan sonra türetilmiş veri olarak kabul edilir.

### Yeni Akış

```text
Lexeme Güncellemesi
  ↓
lexemes.json yazılır
  ↓
syncWordFamiliesFromLexemes()
  ↓
word_families.json yeniden türetilir
  ↓
validate:data
```

### Yasaklanan Desenler

Aşağıdaki kullanım mimari ihlal sayılır:
- `writeFile(wordFamiliesPath, ...)` veya `saveWordFamily(...)` şeklinde doğrudan aile yazımı.

### İzin Verilen Desenler

```text
updateLexeme() -> syncWordFamiliesFromLexemes() -> persist()
```

## Beklenen Sonuçlar

- Tek yazım hattı
- Audit kolaylığı
- Senkron sapmasının önlenmesi
- UI / Script / API tutarlılığı
- ADR-GOV-017 ile uyum

## Geçiş Planı

- **Faz 1:** `route.ts` içindeki doğrudan yazım blokları işaretlenir. *(Tamamlandı)*
- **Faz 2:** `wordFamily` güncellemeleri yalnız sync fonksiyonuna taşınır. *(Tamamlandı)*
- **Faz 3:** `validate:data` içerisine **Derived Artifact Check** eklenir. *(Tamamlandı — `validate-linguistic.mjs`)*
- **Faz 4:** Doğrudan family yazımı yasaklanır. *(Tamamlandı — `ADR-GOV-018 dogrudan WF yazim ihlali`)*