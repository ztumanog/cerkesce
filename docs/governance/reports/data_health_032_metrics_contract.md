# AG-DICT-DATA-HEALTH-032 — Metrik ve JSON Rapor Sözleşmesi (`data-health-v2`)

**Üretici:** `scripts/report-governance.mjs` → `computeDataHealthV2(...)`
**Çıktı:** `public/admin-reports/data-health.json`
**TypeScript Şema Doğrulayıcı:** `src/infra/governance/govReports.ts` → `DataHealthV2Report` / `isValidDataHealthV2Report`
**Geriye Dönük Uyumluluk:** `public/admin-reports/health.json` ve `computeHealth(...)` **%100 korunmuştur**.

---

## 1. Üst Düzey Alanlar

| Alan | Tip | Açıklama |
|---|---|---|
| `schemaVersion` | `'data-health-v2'` | Şema sürüm sabiti; `isValidDataHealthV2Report` tarafından zorunlu kontrol edilir |
| `generatedAt` | ISO-8601 `string` | Rapor üretim zamanı (`isDataHealthStale` için referans) |
| `gitCommit` | `string \| null` | Rapor üretim anındaki kısa Git commit SHA (`git rev-parse --short HEAD`; yoksa `null`) |
| `lexemes`, `roots`, `wordFamilies` | `number` | Kanonik havuz sayımları |
| `activeConcepts` | `number` | `concepts.json` içindeki `status === 'active'` (veya tanımsız) kavram sayısı |
| `otherOrInvalidDialectCount` | `number` | `ADY`/`KBD`/`COMMON` dışındaki kayıt sayısı (hedef `0`) |

---

## 2. Bölüm A — Yapısal Bütünlük Kuralları (`structuralIntegrity`)

Tüm 7 kontrolde hedef **`0`**. Boş `rootId` / `wordFamilyId` **yapısal hata sayılmaz**:

| Metrik | Formül / Kural |
|---|---|
| `duplicateLexemeIds` | Aynı `x.id` değerinin birden fazla kez görülme sayısı |
| `brokenRootRefs` | Boş olmayan `x.rootId` veya `x.rootIds[]` elemanının `roots.json` içinde bulunmaması |
| `brokenWordFamilyRefs` | Boş olmayan `x.wordFamilyId` değerinin `word_families.json` içinde bulunmaması |
| `brokenConceptRefs` | Boş olmayan `x.conceptId` veya `x.senses[].conceptId` değerinin aktif `concepts.json` içinde bulunmaması |
| `brokenMorphemeRefs` | Boş olmayan `x.derivation.morphemeIds[]` değerinin `morphemes_v2.json` `CONFIRMED` kümesinde bulunmaması |
| `duplicateMorphemeIds` | `morphemes_v2.json` içinde yinelenen `CONFIRMED` `id` sayısı |
| `invalidDerivationLinks` | `derivation.rootIds[]` kırık kök ref + `derivation.morphemeIds[]` `PROPOSED`/`HOLD`/bilinmeyen ID veya lehçe uyumsuzluğu (`KBD` üzerinde `adyghe`-only, `ADY` üzerinde `kabardian`-only) |
| `totalStructuralErrors` | Yukarıdaki 7 metriğin kesin toplamı |
| `emptyRootLinksNotAnError` | `rootId` alanı yok veya boş dizge olan lexeme sayısı *(bilgi amaçlı, toplama dahil değil)* |
| `emptyWordFamilyLinksNotAnError` | `wordFamilyId` alanı yok veya boş dizge olan lexeme sayısı *(bilgi amaçlı, toplama dahil değil)* |

---

## 3. Bölüm B & C — Alan Doluluğu ve Lehçe Dilimleri (`byDialect`)

**Lehçe anahtarları:** `ALL`, `ADY`, `ADG`, `KBD`, `COMMON`.
- Ayrım strictly `x.dialect` kanonik etiketine dayanır; KBD kayıtları ADY dilimine, ADY kayıtları `ADG` dilimine **hiçbir zaman** dahil edilmez (`dialectModelMetadata.adg.isAliasOfAdy = false`).
- `ALL.lexemes = ADY.lexemes + ADG.lexemes + KBD.lexemes + COMMON.lexemes + otherOrInvalidDialectCount`.
- Merkezi `LexemeDialect` (`'KBD' | 'ADY' | 'COMMON'`) içinde `ADG` tanımlı olmadığından güncel kanonik veride `byDialect.ADG.lexemes = 0` döner; rapor kaynağı eksik/geçersizse **`Veri mevcut değil`** gösterilir.
- **Payda:** Seçili dilimdeki toplam `lexemes` sayısı (`total === 0` ise `fillPct = 0`).
- **Yüzde kuralı:** `Math.round((filled / total) * 10000) / 100`, her zaman `[0, 100]` aralığında.

**`absent` vs `empty` ayrımı (`FieldFillMetric`):**
- `filled`: geçerli, boş olmayan değer
- `absent`: anahtar nesnede hiç yok veya değeri `null` / `undefined`
- `empty`: anahtar var ancak `String(v).trim() === ''` veya (örneklerde) boş dizi `[]`
- `totalMissing = absent + empty` ve `filled + totalMissing = slice.lexemes`

İzlenen alanlar: `root` (`rootId`), `wordFamily` (`wordFamilyId`), `concept` (`conceptId`), `tr`/`en`/`ru`/`ar` (`translations.<lang>`), `examples`, `ipa`.

---

## 4. Bölüm D — Kanıt Düzeyi Tanımları (`evidence`)

| Alan | Kanıt Düzeyi | Kural |
|---|---|---|
| `lexemeSourceAttestation` | Sözcüksel / kaynak tanıklığı | `source`, `_source`, `sources[]`, `corroboratingSources[]`, `sourceFamilies[]`, `dictionaryEvidence` alanlarından en az biri doluysa `attested`. **Morfolojik doğrulama sayılmaz.** |
| `canonicalMorphemeLinkedLexemes` | Kanonik morfem bağı | `derivation.morphemeIds` dizisi boş olmayan lexeme sayısı |
| `m3Inventory` | Morfolojik envanter | `morphemes_v2.json` üzerinden dinamik hesaplanır (`v2Confirmed`, `v2Proposed`, `v2Hold`, kapsamlar); `liveIntegrationStatus: 'NO-GO'` sabittir |
| `adyEvidence031` | 031 araştırma/kürasyon CSV özeti | `ady_morph_candidates_classified.csv` ve `ady_explicit_104_affix_headwords.csv` mevcutsa dinamik okunur (`uniqueOpenDecisionKeys` = `(classification, norm(ady_form), existing_m3_id)` tekil kümesi); yoksa `available: false` ve tüm sayaçlar **`null`** |
| `adgEvidence` | Bağımsız ADG kanıt durumu | `canonicalMorphemeLinkedLexemes`, `m3V2ScopeCount` (`dialectScope === 'adg'`), `reviewHoldCount`; 031 ADY sayaçlarından tamamen ayrıdır |
| `globalSourceConflictLedger` | Küresel çelişki defteri | Mevcut olmadığı için açıkça **`null`** üretilir |
| `lastVerificationDate` | Tarih | 031 CSV son doğrulama tarihi (`YYYY-MM-DD`) veya `null` |

> **Eksik veri sözleşmesi:** `null` olan hiçbir alan `0` olarak gösterilmez; arayüzde daima **`Veri mevcut değil`** olarak render edilir.
