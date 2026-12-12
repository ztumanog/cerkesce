# ADR TASLAĞI: Semantic Graph ve Morphology Graph Ayrımı

**Durum:** PROPOSED / KANONİK ONAY BEKLİYOR  
**ADR kimliği:** ADR_INDEX.md kontrolünden sonra atanacak  
**Tarih:** 2026-12-12  
**Kanıt:** Kullanıcı beyanı; repo belgeleri bu oturumda doğrudan incelenmedi.

## Bağlam
TASK-GRAPH-001 Level 1 uygulamasında 342.819 ilişki raporlandı. Sonraki incelemede geçersiz concept hedefleri, kendine bağlantılar ve aynı kök/aileden kaynaklanan semantik gürültü görüldü. Daha sonraki sürümde teknik denetimde geçersiz hedef, kendine bağlantı ve mükerrer ilişki sıfır olarak raporlandı; ancak 157.196 same_word_family bağlantısının semantik yakınlık ifade etmediği anlaşıldı.

## Önerilen karar
1. Semantic Graph ile Morphology Graph ayrı sorumluluklar taşır.
2. same_root ve same_word_family ilişkileri semantik yakınlık olarak sunulmaz. Kök/aile verisi kendi katmanında korunur.
3. relatedConcepts yalnızca kanıtlanmış kavram ilişkilerini taşımalıdır. same_concept_group ve dialect_variant için de semantik ve lehçesel doğrulama gerekir.
4. concept_mapping.json üzerinden kör concept-to-concept bağlantı üretimi yasaktır.
5. Geçersiz hedef, self-link ve mükerrer ilişki sıfır olmalıdır.
6. Concept Explorer UI'da morfolojik yakınlık ve anlamsal ilişki ayrı gösterilir.
7. Level 2 yakın anlam/karşıt anlam ilişkileri ayrı kanıt sözleşmesi ve testlerle ele alınır.

## Sonuçlar
- İlişki sayısı azalabilir; bu başarısızlık sayılmaz.
- Eski 342.819 ve 159.755 bağlantı sayıları tarihsel ölçüm olarak kalır, geçerli son semantik grafik ölçümü olarak kullanılmaz.
- relatedConcepts alanının DTO/lexeme düzeyindeki sözleşmesi kod üzerinden doğrulanacaktır.

## Açık doğrulamalar
- ADR numarası ve mevcut kararlara uyum: BEKLEMEDE
- Son HEAD'de izin verilen ilişki türleri ve gerçek sayıları: BEKLEMEDE
- same_concept_group semantik örneklem: BEKLEMEDE
- dialect_variant kaynak eşleşmesi: BEKLEMEDE
- UI'da morfolojik/semantik ayrımı: BEKLEMEDE

## Karar kapısı
Bu belge ancak ADR_INDEX, DECISIONS, MIMAR_KARARI ve faz belgeleriyle çelişmediği doğrulanınca ACCEPTED olabilir.
