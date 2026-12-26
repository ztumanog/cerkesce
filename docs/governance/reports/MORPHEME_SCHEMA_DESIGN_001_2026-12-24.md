# MORPHEME-SCHEMA-DESIGN-001 — Mimari Tasarım ve Uygulama Planı

**Tarih:** 2026-12-24
**Mod:** STRICT READ-ONLY — kod/JSON değiştirilmedi, veri migrasyonu çalıştırılmadı, parser'a dokunulmadı, commit/push yapılmadı.
**Girdi rapor:** `docs/governance/reports/TASK_MORPHEME_DATA_CONTRACT_001_2026-12-24.md`
**Referans HEAD:** `d643c38b` (görev emrindeki referans)

---

## 1. Güncel HEAD ve Git Durumu

- **HEAD:** `d643c38ba63269e2a84756eef0f1e6d11787242d` (`d643c38b`) — görev emrindeki referans ile **aynı**, doğrulandı.
- **Çalışma ağacı:** paralel oturuma ait değişiklikler mevcut (`public/data/linguistic/cefr_uimap.json`, `concept-tr.json`, `taxonomy_v2_uimap.json` değişmiş; `src/tests/CefrUimapConsistency405.test.ts` ve `storage/cefr_a1_c2_master.json` index'te). Bunlara bu görev kapsamında **dokunulmadı** (Paralel Oturum Sahipliği kuralı).
- Bu görevin tek çıktıları: bu rapor dosyası ve önceki denetim raporu (izlenebilirlik için her ikisi de commit'siz).

---

## 2. Doğrulanmış Mevcut Veri Modeli

Tüm sayılar bu oturumda `morphemes.json` (373 kayıt), `roots.json` (4.673 kayıt), `lexemes.json` (48.690 kayıt) ve `word_families.json` üzerinden doğrudan ölçülmüştür. Kaynak dosya: `public/data/linguistic/morphemes.json` (top-level array).

### 2.1 Kayıt dağılımı

| Ölçüm | Değer |
|---|---|
| Toplam kayıt | **373** = 358 `M-*` + 15 `R-*` |
| Eşsesli (aynı `form`) morfem | 12 form ailesi (ör. `гъэ` → `M-GHE` + `R-GE`; `лъэ` → `M-LHE` + `M-LHE2` + `M-LHE-ROOT`) |
| ID biçim kalıbı | 11 çeşit; kalıntılar: `M-PSE_2`, `M-DYG_1`, `M-GU_3`, `M-PSY_1`, `M-F1E-PREV` |

### 2.2 `type` değerleri (373/373'ü mevcut TS sözleşmesi dışında)

| Değer | Adet | Doğası |
|---|---|---|
| `grammatical` | 233 | morfolojik rol (çekim eki/başlangıcı) |
| `lexical` | 123 | morfolojik rol (sözcük değeri taşıyan morfem) — **ancak** `M-GHE` örneğinde (`lexical` + `attachment: suffix` + "tut-, iste-") görüldüğü gibi homojen değil |
| `prefix` | 5 | bağlanma konumu (hepsi `R-*`) |
| `pronoun` | 5 | sözcük sınıfı (hepsi `R-*`) |
| `adverb`/`particle`/`conjunction`/`noun`/`root`/`derivational` | 1+2+1+1+1+1 | sözcük sınıfı / morfolojik rol karışımı |

**Sonuç:** `type` alanı tek alanda **beş farklı boyutu** (morfolojik işlev, serbestlik, bağlanma konumu, sözcük sınıfı, —) taşıyor. `root` ve `derivational` değerli `M-LHE-ROOT`/`M-LHE-SFX` çifti, boyut ayrımının veride halihazırda denendiğinin kanıtı.

### 2.3 `dialect` ve `attachment`

- `dialect`: `kabardian` 181 · `both` 94 · `adyghe` 7 · **alan yok 83** · **tip dışı `common` 8** → 91/373 sözleşme dışı.
- `attachment`: `suffix` 92 · `prefix` 47 · `infix` 3 · **tip dışı `free` 67**.

### 2.4 Alan aileleri (şema nesilleri)

16 farklı alan kümesi, ~5 ailede kümelenir: temel `notes` ailesi (8 küme), `category·meaning` ailesi (2 küme, 20 kayıt), `function·meaningEn·meaningTr` ailesi (3 küme, 23 kayıt — **tamamı `R-*`**), `source·productivity` zenginleştirmesi, `antonymMorphemeId·semanticShift` uzantısı (2 kayıt: `M-SHXUE` ↔ `M-C1YQ1U`).

### 2.5 Referans bütünlüğü (geriye uyumluluk kanıtının temeli)

| Referans yüzeyi | Sayım | Sonuç |
|---|---|---|
| `exampleLexemeIds` (morfem → lexeme) | 1.435 referans | **%100 geçerli** (0 askıda) |
| `lexemes.json derivation.morphemeIds` (lexeme → morfem) | 4 referans | 1 geçerli `M-*`, **0 `R-*` morfeme**, 3 askıda (görev kapsamı dışı ayrı bilet) |
| `word_families.json morphemeIds` (WF → morfem) | 36 referans | **%100 geçerli, 0 `R-*` morfeme** |

**Kritik sonuç:** `R-*` morfem kimliklerine **hiçbir dış referans yok**. Kimlik geçişinin referans yüzeyi sıfır; risk yalnızca araç/rapor tarafında.

### 2.6 Kimlik çakışmaları (roots.json ↔ morphemes.json)

15 `R-*` morfemden 5'i `roots.json`'da aynı ID'li bir köğe karşılık geliyor: `R-GE` (morfem `гъэ` ↔ kök `гэ`), `R-KHET` (`хэт` ↔ `хъэтӀ`), `R-SER` (`сэры` ↔ `ser`), `R-AUE` (`ауэ` ↔ `ауэ`), `R-SHU` (`шу` ↔ `шу`). Üçünde biçim de farklı — **eşdeğer kabul edilemezler, birleştirilmezler**.

Ek: `R-GE → M-GE` ataması **çakışır** (mevcut `M-GE` = `гэ` "yükseklik/nitelik sıfat soneki"). `гъэ` form ailesinde zaten 13 kayıt var (`M-GHE`, `M-GHE2`, `M-GHE3`, `M-GA`, `R-GE`...).

### 2.7 Provenans envanteri

| Kanıt türü | Kayıt | Ölçüm |
|---|---|---|
| Yapılandırılmış `source` alanı | 38 | Matasović 2010: 20 (sayfa konumlu), Kuipers 1960: 2, `amaltus-morf`: 16 |
| Not-içi bibliyografik atıf (`Kaynak:`) | 4 | `M-TETE`, `M-DADE` (Huvaj 2007), `M-F1E-PREV`, `M-TEME` (Amaltus MORFEM Sözlüğü) |
| Not-içi türetim provenansı (`...taramasindan uretildi; kaynak: ...`) | 87 | boru hattı üretimi, iç kanıt (lexeme sayısı ile) |
| Alomorf bilgisi serbest metin | ≥2 | `M-ZEKHE` ("зэха- allomorfuyla"), `M-ZEPY` ("зэпэ-/зэпа- varyantları") — ikisi de `amaltus-morf` kaynaklı, ikisi de birleşik önek (зэ- + хэ-, зэ- + пы-) |

Not: kategoriler örtüşebilir (tek kayıt hem türetim notu hem kaynak izi taşıyabilir). Bibliyografik doğrulama (eserin ilgili sayfasının kontrolü) bu görevde **yapılamadı** — tüm bibliyografik atıflar kayıt içi **iddia** düzeyindedir.

### 2.8 Yazıcı envanteri

`scripts/sync-satellite-indexes.mjs` `morphemes.json`'ı okuyup yazan (palochka düzeltme + askıda `exampleLexemeIds` temizliği) bilinen tek betik yazıcı. "Kanonik JSON tek yazıcı ilkesi" yeni sözleşmede sözleşsel hale getirilmelidir (bkz. §11 SD-5).

---

## 3. Önerilen Morfem Veri Sözleşmesi (MorphemeV2)

**Tasarım örneği — kaynak dosyalara yazılmaz.** Temel ilke: beş boyut ayrıştırılır, eski değerler `legacy` bloğunda **aynen** korunur, yeni alanlar öneri (proposed) düzeyinde taşınır ve kürasyon onayı olmadan otoriter olmaz.

```ts
// --- Kimlik ---
/** Yalnızca 'M-*' ad uzayı. 'R-*' köklere rezervedir (§5). */
type MorphemeId = `M-${string}`;

// --- 1) Morfolojik rol: morfemin sistemdeki işlevi ---
type MorphologicalRole =
  | 'inflectional'      // çekim (durum, çoğul, kişi, olumsuzluk...)
  | 'derivational'      // türetim (исимлештirme, küçültme, -ныгъэ...)
  | 'lexical_root'      // sözcük değeri taşıyan kök morfemi (лъэ 'ayak')
  | 'lexical_word'      // bağımsız sözcük olarak yaşayan morfem (фӀэ 'iyi')
  | 'compound_prefix'   // birleşik önek (зэхэ = зэ- + хэ-)
  | 'unclassified';     // kürasyon bekliyor — ZORLA SINIFLANDIRILMAZ

// --- 2) Serbestlik statüsü: sözcük olma yetisi ---
type Autonomy = 'free' | 'bound' | 'clitic' | 'unknown';

// --- 3) Bağlanma konumu: morfotaktik konum ---
type Attachment =
  | 'prefix' | 'suffix' | 'infix' | 'circumfix'
  | 'free'           // bağımsız morfem — eski sözleşmede yoktu, meşrulaştırılır
  | 'unspecified';   // veri yok — 'free' sanılmaz

// --- 4) Sözcük sınıfı davranışı: yalnız free/lexical morfemlerde anlamlı ---
type WordClass =
  | 'noun' | 'verb' | 'adjective' | 'adverb' | 'pronoun' | 'numeral'
  | 'particle' | 'conjunction' | 'postposition' | 'interjection';

// --- 5) Lehçe kapsamı ---
type DialectScope = 'kabardian' | 'adyghe' | 'both' | 'unspecified';

interface MorphemeV2 {
  id: MorphemeId;
  form: string;
  ipa?: string;
  gloss: string;                        // kanonik kısa anlam (eski gloss/meaning)

  // Ayrıştırılmış boyutlar (kürasyon önerisi olarak doldurulur)
  role?: MorphologicalRole;             // proposed — onaya kadar legacy.type otoriter
  autonomy?: Autonomy;
  attachment?: Attachment;
  wordClass?: WordClass;                // yalnız lexical kayıtlarda
  dialectScope?: DialectScope;          // proposed — 83 kayıtta 'unspecified'

  // Çok dilli anlamlar (function/meaningEn/meaningTr ailesinden)
  translations?: { tr?: string; en?: string };
  morphFunction?: string;               // 'causative', 'temporal', 'interrogative'...
  functionCategory?: string;            // 'plural', 'conjunction'... (category ailesinden)

  // Lehçe karşılıkları
  dialectEquivalents?: { adyghe?: string; kabardian?: string };

  // Alomorf modeli (§6)
  allomorphs?: Allomorph[];
  components?: MorphemeId[];            // compound_prefix için atomik bileşenler

  // İlişkiler
  antonymMorphemeId?: MorphemeId;
  semanticShift?: string[];
  exampleLexemeIds?: string[];          // aynen korunur (1.435 geçerli referans)

  // Provenans (§7)
  sources?: SourceRef[];
  productivity?: 'high' | 'medium' | 'low';
  notes?: string;                       // serbest metin korunur

  // --- Geriye uyumluluk: eski kayıt aynen, yorumlanmadan ---
  legacy: {
    type: string;                       // eski değer ham haliyle
    dialect?: string;
    attachment?: string;
    category?: string;
    function?: string;
    meaning?: string;
    meaningEn?: string;
    meaningTr?: string;
    source?: string;
    [k: string]: unknown;
  };
  legacyIds?: string[];                 // R-* geçişinde eski kimlik (§5)
}
```

**`type` alanının ele alınışı:** yeni sözleşmede `type` **kaldırılır**; yerini `role` + `autonomy` + `attachment` + `wordClass` dörtlüsü alır. Eski `type` değeri **asla sessizce yeniden yorumlanmaz** — `legacy.type`'ta ham korunur, yeni alanlar `proposed` işaretle taşınır ve kürasyon onayıyla otoriterleşir (onaysız kayıtlar `role: 'unclassified'` kalır).

---

## 4. Alan Dönüşüm Matrisi

| Eski alan/değer | Yeni alan | Kesinlik | Not |
|---|---|---|---|
| `type: 'grammatical'` (233) | `role: 'inflectional'` | **ÖNERİ** (yüksek güven, kayıt bazında teyit gerekir) | çekim ekleri/başlangıçları |
| `type: 'lexical'` (123) | `role: 'lexical_word'` \| `'lexical_root'` | **BELİRSİZ** — kayıt bazında | `M-GHE` (lexical + suffix) gibi çelişkili kayıtlar var |
| `type: 'prefix'` (5, R-*) | `attachment: 'prefix'` + role kürasyonu | ÖNERİ | değer zaten bağlanma konumu |
| `type: 'root'` (1) | `role: 'lexical_root'` | KESİN | `M-LHE-ROOT` |
| `type: 'derivational'` (1) | `role: 'derivational'` | KESİN | `M-LHE-SFX` |
| `type: 'noun'/'adverb'/'pronoun'/'particle'/'conjunction'` (10, R-*) | `wordClass` + `role: 'lexical_word'` + `autonomy: 'free'` | ÖNERİ | POS-benzeri değerler |
| `attachment: 'free'` (67) | `attachment: 'free'` + `autonomy: 'free'` | KESİN | yeni sözleşmede meşru değer |
| `attachment` yok + grammatical | `attachment: 'unspecified'` | KESİN | zorla tahmin edilmez |
| `dialect` yok (83) | `dialectScope: 'unspecified'` | KESİN | `'both'` sanılmaz |
| `dialect: 'common'` (8) | `dialectScope: 'unspecified'` + öneri `'both'` | **BELİRSİZ** | yorum kürasyonda |
| `dialect: 'kabardian'/'adyghe'/'both'` | `dialectScope` (aynı değer) | KESİN | birebir |
| `gloss` \| `meaning` | `gloss` (boşsa `meaning`'den) | KESİN | category ailesi |
| `meaningEn`/`meaningTr` | `translations.{en,tr}` | KESİN | |
| `function` | `morphFunction` | KESİN | |
| `category` | `functionCategory` | KESİN | değerler `type` sözlüğüyle örtüşür — ayrıştırma şart |
| `equivalent` | `dialectEquivalents` | KESİN | |
| `source` (38) | `sources[]` (§7 modeline açılım) | ÖNERİ | sayfa/sözlük ayrıştırması kürasyon ister |
| not-içi provenans (87+4) | `sources[]` + `notes` korunur | ÖNERİ | otomatik ayrıştırma YASAK — yalnız insân kürasyon |
| `productivity` | `productivity` | KESİN | aynen |
| `antonymMorphemeId`/`semanticShift` | aynı adlarla | KESİN | |
| `exampleLexemeIds` | aynen | KESİN | 1.435 referans, %100 geçerli |
| `notes` | `notes` | KESİN | serbest metin korunur |

**Dönüşümün kayıpsızlık koşulu:** matris yalnızca (a) birebir taşımalar, (b) alan yeniden adlandırmaları, (c) `unclassified`/`unspecified` ile açık belirsizlik işaretlemeleri içerir. Hiçbir birleştirme, silme veya zorla sınıflandırma yoktur.

---

## 5. Root/Morpheme Kimlik Modeli

### 5.1 İlke

**Kök ve morfem ad uzayları ayrı ve ayrık olmalıdır:** `R-*` ⟶ `roots.json`, `M-*` ⟶ morfem envanteri. Aynı ad uzayının iki varlık türünce kullanılması (mevcut 5 çakışma) referans çözümlemesinde bağlam bağımlılığı yaratır ve M3 için kesin engeldir.

### 5.2 Geçiş modeli (15 `R-*` kaydı)

1. **Atama kuralı:** yeni kimlik, form ailesindeki **homonim numaralama geleneğiyle** (M-GHE2, M-NE2, M-PE3...) ayrılır. 15 kayıttan 14'ünde `M-<aynı sonek>` boştur (ör. `R-KHET → M-KHET`); yalnız `R-GE → M-GE` **çakışır** (mevcut `M-GE` = `гэ` sıfat soneki) → `R-GE` için `гъэ` ailesinde sonraki boş numara önerilir (`M-GHE4` adayı) — **karar kürasyon biletiyle, otomatik değil**.
2. **İzlenebilirlik:** her geçen kayda `legacyIds: ["R-GE"]` yazılır; ayrıca salt-okunur **alias kayıt defteri** (`morpheme_id_aliases.json`: eski→yeni) araç ve raporlar için çözümleme katmanı sağlar.
3. **Referans korunumu:** ölçülen referans yüzeyi sıfırdır (§2.5) — `lexemes.derivation.morphemeIds` ve `word_families.morphemeIds` içinde `R-*` morfem referansı yok. Geçiş öncesi yine de kilitli doğrulama kapısı olarak yeniden ölçülür (savunma derinliği).
4. **Otomatik geçiş yok:** kimlik atamaları tek tek insan onaylı biletlerle uygulanır; betik yalnızca dry-run öneri üretir.
5. **Biçimi farklı kayıtlar eşdeğer sayılmaz:** `R-GE`(мorfem `гъэ`) ile kök `R-GE`(`гэ`), `R-KHET`(`хэт`) ile `хъэтӀ`, `R-SER`(`сэры`) ile `ser` — hiçbiri birleştirilmez; kök kaydı `R-*` kimliğini korur, morfem tarafı yeni `M-*` alır.
6. **Kalıntı kimlikler** (`M-PSE_2`, `M-F1E-PREV`): kararlar ayrı bilet — sessiz yeniden adlandırma yasak; `legacyIds` mekanizması hazır olduğunda isteğe bağlı taşınırlar.

---

## 6. Alomorf Modeli

`M-ZEKHE`/`M-ZEPY` örneklerinden hareketle (ikisi de birleşik önek + serbest metin alomorf notu):

```ts
interface Allomorph {
  surfaceForm: string;        // 'зэха-' | 'зэпэ-' | 'зэпа-'
  dialect?: DialectScope;     // varsayılan: temel morfemin kapsamı
  condition?: string;         // 'geçişli/ettirgen çekimde' (önce serbest metin)
  conditionType?: 'phonological' | 'morphological' | 'morphosyntactic' | 'unknown';
  sources?: SourceRef[];      // alomorf özgül kanıt
  certainty: 'attested' | 'inferred' | 'belirsiz';
}
```

**Üçlü ayrım korunur:**

1. **Atomik morfem** — tek `M-*` kaydı (ör. `M-ZE` зэ-, `M-KHE` хэ-).
2. **Birleşik önek** — `role: 'compound_prefix'` + `components: ['M-ZE', 'M-KHE']`; kendi kimliği ve anlamıyla yaşar (`M-ZEKHE`).
3. **Alomorf** — temel morfemin kaydına bağlı `allomorphs[]` girdisi; bağımsız kimliği **yoktur** (kimlik patlamasını önler), `M-ZEKHE.allomorphs = [{surfaceForm:'зэха-', conditionType:'morphological', certainty:'attested', sources:[AMALTUS]}]`.

**Kural:** alomorf üretimi otomatikleştirilmez; yalnızca kaynakta açıkça geçen yüzey biçimleri kürasyonla eklenir. Kaynakta yalnız "зэха- allomorfuyla görülür" diyen bir not varsa bile koşul tipi belirsiz kalabilir (`conditionType: 'unknown'`) — zorlanmaz.

---

## 7. Provenans Modeli

### 7.1 Temel ayrım

- **Kayıt içi kaynak iddiası** (claim): kaydın `source`/`notes` alanında yazan atıf — veri olarak kesin, doğrulanabilir.
- **Bibliyografik doğrulama** (verification): eserin ilgili sayfasının Yetkili bir oturumca (PDF erişimi olan) kontrolü — bu görevde **yapılamadı**, tüm atıflar `claimed` düzeyindedir.

### 7.2 Sözleşme

```ts
type EvidenceType =
  | 'bibliographic'        // yayınlanmış eser
  | 'internal_derivation'  // boru hattı üretimi (derivation.components taraması)
  | 'corpus'               // lexeme envanteri tanıklığı (exampleLexemeIds)
  | 'unverified';

type VerificationStatus =
  | 'claimed'      // kayıt iddia ediyor, sayfa kontrolü yapılmadı (BELİRSİZ)
  | 'verified_entry'   // eser maddesi düzeyinde doğrulandı
  | 'verified_page'    // sayfa konumuyla doğrulandı
  | 'unverified';

interface SourceRef {
  sourceId: SourceRegistryId;   // 'MATASOVIC_2010' | 'KUIPERS_1960' | 'HUVAJ_2007'
                                // | 'AMALTUS_MORF' | 'WIKTIONARY' | 'PIPELINE_DERIVATION'
  work?: string;                // eser künyesi — kayıt defterinden
  locator?: string;             // 's. 18' | 'bl. 5'
  evidenceType: EvidenceType;
  verification: VerificationStatus;
  reviewNote?: string;          // inceleme notu
}
```

### 7.3 Kaynak kimliği kayıt defteri

Ayrı bir `morpheme_sources.json` defteri kararlı `sourceId` → künye eşlemesini tutar (tek yazıcı ilkesi kapsamında). Mevcut veriden tespit edilen defter tohumu:

| sourceId | Eser | Verideki iz | Doğrulama |
|---|---|---|---|
| `MATASOVIC_2010` | Matasović 2010 | 20 kayıt, sayfa konumlu | **BELİRSİZ** (claimed) |
| `KUIPERS_1960` | Kuipers, Phoneme and Morpheme in Kabardian (1960) | 2 kayıt | **BELİRSİZ** (claimed) |
| `HUVAJ_2007` | Huvaj 2007 | 3 kayıt (M-TETE, M-DADE, M-OS) | **BELİRSİZ** (claimed) |
| `AMALTUS_MORF` | Amaltus MORFEM Sözlüğü | 18 kayıt | **BELİRSİZ** (claimed) |
| `WIKTIONARY` | Wiktionary | 1 kayıt (M-DADE, not içinde) | **BELİRSİZ** (claimed) |
| `PIPELINE_DERIVATION` | iç türetim hattı (derivation.components taraması) | 87 kayıt | kanıt türü `internal_derivation` — lexeme sayıları notta |

PDF/kitap okuma yasağı nedeniyle hiçbir bibliyografik iddia bu görevde doğrulanmış gibi gösterilmez.

---

## 8. Parser Mimarisi Değerlendirmesi

### 8.1. Sorumluluklar

| | `src/domain/morphology/MorphemeParser.ts` | `LemmaBuilderV2.ts:401` yerel `MorphemeParser` |
|---|---|---|
| Sorumluluk | veri odaklı morfem ayrıştırma (`MorphemeParserInput → ParsedMorpheme[]`, confidence, method: dictionary/split/fallback) | lemma kurma; NounCase/VerbSuffix/VerbPrefix decompiler'ları arasında POS skorlaması (`nounScore`/`verbScore`) |
| Veri kaynağı | kurucuda `Morpheme[]` alır — **JSON envanterini tüketir**; ama kendi içinde de `STRUCTURAL_PREFIXES`/`MULTI_LETTER_SUFFIXES` hardcoded tabloları taşır | yalnızca **kod içi sabit tablolar** (decompiler sınıfları) |
| Canlı analiz zincirinde mi | **HAYIR** — sınıf yalnızca 4 test dosyasında; canlı kodda yalnızca `norm()` yardımcı fonksiyonu 3 decompiler'a import ediliyor (`NominalDerivationDecompiler`, `NounCaseParser`, `PossessivePrefixDecompiler`) | **EVET** — `LemmaBuilderV2` kurucusunda kullanılır |
| JSON envanterini tüketen | **bu** (yalnızca test bağlamında) | hayır |

Canlı zincir: `MorphologyAnalyzer` → 10 decompiler + `RootExtractor`(roots.json) + `InflectionHandler`(GENERIC_INFLECTIONS sabiti) → `LemmaBuilderV2` → yerel `MorphemeParser`. **`morphemes.json` bu zincirde hiç okunmaz** (MORPHEME-DATA-CONTRACT-001 bulgusu; `Morpheme.ts:11` "Runtime bu tipe DOĞRUDAN erişmez").

### 8.2. Tek parser mimarisine geçiş önkoşulları

1. Veri sözleşmesi uygulanmış ve kürasyon onaylı (bu raporun SD-1…SD-6 aşamaları kapalı).
2. **Kapsam dondurması istisnası:** `MORPHOLOGY_SCOPE_FREEZE.md` uyarınca parser değişikliği/konsolidasyon yalnızca **Mimar onayıyla** (istisna maddesi). Birleştirme ayrı bir tasarım belgesi ister.
3. Eşdeğerlik kanıtı: SEARCH-PREFIX-INDEX-001 örüntüsü — ÖNCE/SONRA referans çıktılarla birebir eşdeğerlik sorguları (lemma üretimi, morpheme parse çıktıları, güven skorları).
4. Hardcoded tabloların JSON envanteriyle **eşleme belgesi** (hangi tablo girdisi hangi `M-*` kaydına karşılık gelir; karşılığı olmayanlar açıkça listelenir — sessiz eşleme yasak).
5. M3 GO kararı (Baş Mimar, ayrı ve açık).

### 8.3. M1A/M2 davranışlarının korunumu

M1A (`825cb78d`) ve M2 (`d643c38b`) düzeltmeleri canlı zincirin decompiler/öncelik mantığındadır. Bu tasarım **veri katmanıyla** sınırlıdır ve canlı zincire dokunmaz; SD-1…SD-6 boyunca `LemmaBuilderV2`/`MorphologyAnalyzer` değişmez → M1A/M2 davranışları yapısal olarak korunur. Tek parser konsolidasyonu ancak M3 aşamasında, kendi eşdeğerlik kapılarıyla gelir.

---

## 9. A/B/C Seçenek Karşılaştırması

| Ölçüt | **A: Adaptör** (JSON aynen, uyumluluk katmanı) | **B: Sürümlü yeni sözleşme** (`morphemes_v2.json` + kontrollü geçiş) | **C: Tipleri genişlet** (union'ları aç, veriyi kademeli uyumla) |
|---|---|---|---|
| Veri kaybı riski | yok | düşük (dry-run + SHA-256 yedek + gidiş-dönüş kanıtı ile kontrol altında) | yok (başlangıçta) |
| Geriye uyumluluk | mükemmel | iyi — `legacy` bloğu + alias defteri; eski dosya dondurulmuş tarihçe olarak kalır (ADR-GOV-002 örüntüsü) | iyi |
| Mimari sürdürülebilirlik | **zayıf** — 16 alan kümesi, R-* çakışması, yapılandırılmamış provenans yerinde kalır | **en iyi** — tek kurallı sözleşme, tek yazıcı, yapılandırılmış provenans | orta — geniş union'lar iki paradigmayı süresiz meşrulaştırır |
| KBD/ADY etkisi | iyileşme yok | `dialectScope` açık; 83 belirsiz kayıt görünür hale gelir | kısmi |
| Test ihtiyacı | en az | en çok (validator, migrasyon, tüketici, gidiş-dönüş) | orta |
| Uygulama karmaşıklığı | düşük | yüksek | orta |
| M3 hazırlığı | **zayıf** — kimlik çakışması ve tip uyuşmazlığı sürer → M3 NO-GO kalır | **en güçlü** — tüm veri önkoşullarını kapatır | orta — tip genişletme adlandırma çakışmasını çözer ama karışımı kalıcılaştırır; "sessiz yeniden yorumlama" riski en yüksek burada |
| Risk karakteri | kısa vadeli en düşük, teknik borç büyür | orta (migrasyon hataları) — repo'nun yerleşik geçiş örüntüleriyle (001F SHA-256 kilitli apply, ADR-GOV-002) hafifletilir | kirli veriyi meşrulaştırma riski |

**Gerekçeli öneri: B** — A ve C, M3'ün kesin önkoşulları olan (i) ad uzayı çakışması ve (ii) tip sözleşmesi ihlalini çözmez; C ayrıca korunacak karar #4'ün ("sessiz yeniden yorumlama yasak") ruhuna en aykırı seçenektir (genişletilmiş union'lar yanlış değeri sessizce kabul eder). B, repo'nun kanıtlanmış kontrollü geçiş altyapısını kullanır ve **A'yı geçiş dönemi uyumluluk katmanı olarak içine alır** (v2 üretilirken v1 okuyucular alias/adaptör üzerinden yaşar).

---

## 10. Önerilen Mimari Karar

**MORPHEME-SCHEMA-V2:** sürümlü yeni sözleşme (Seçenek B) — `MorphemeV2` beş-boyutlu tip ayrıştırması, `legacy` bloğu, ayrık `M-*` ad uzayı + alias defteri, yapılandırılmış allomorph ve provenans modelleri; geçiş kürasyon biletiyle, dry-run ve kilitli doğrulama kapılarıyla; canlı parser entegrasyonu (M3) ayrı ve sonraki aşama.

Korunan 12 mimari kararın hepsi bu tasarımla uyumludur: M1A/M2 dokunulmaz (§8.3), M3 NO-GO sürer (yalnız önkoşul kapanışı planlanır), runtime izolasyonu korunur (veri katmanı değişikliği), 18 parser dondurması korunur (parser değişikliği yalnız M3'te Mimar istisnasıyla), sertifikalı etiketlere dokunulmaz, kaynaksız morfem silinmez/birleştirilmez/yeniden sınıflandırılmaz (matris yalnızca öneri + BELİRSİZ işaretleme üretir).

---

## 11. Bağımlılık Sıralı Uygulama Planı

Her aşama kendi GO/NO-GO kapısıyla kapanır; bir sonraki ancak GO ile açılır. **Hiçbir aşama otomatik veri yazmaz** — yalnız SD-5 uygular ve o da kürasyon onaylı girdiyle.

| # | Görev Kimliği | Amaç | Dosya Kapsamı | Beklenen Değişiklik | Kabul Kriterleri | Testler | Riskler | Geri Alma | Kapı |
|---|---|---|---|---|---|---|---|---|---|
| 0 | MSD-0 | Bu tasarımın onayı | — | — | Baş Mimar GO | — | — | — | **Baş Mimar** |
| 1 | MSD-1 | `MorphemeV2` TS tipleri + `morpheme_sources.json` şeması kararı | `src/domain/linguistic/MorphemeV2.ts` (yeni), tip testleri | yeni tip dosyası; mevcut `Morpheme.ts` DOKUNULMAZ | `tsc --noEmit` 0 hata; runtime import yok (ADR-ROOT-001 izolasyon kontrolü) | tip düzey test | düşük | dosya silme (commit öncesi) / revert commit | Mimar incelemesi |
| 2 | MSD-2 | Eşleme tablosu üretimi (dry-run) | `storage/morpheme_schema_design/mapping_proposals.json` | 373 kayıtlık öneri tablosu (yeni alanlar + BELİRSİZ işaretler); **morphemes.json'a YAZMAZ** | kayıt sayısı 373; her kayıtta `legacy` tam; exampleLexemeIds birebir; öneride kayıp yok (gidiş-dönüş: öneri → eski projeksiyon == mevcut kayıt) | dry-run betik self-test + bağımsız kontrol | öneri hataları → kürasyonda düzeltilir | artefakt silme | sayısal kapılar |
| 3 | MSD-3 | İnsan kürasyonu (BELİRSİZ kayıtlar) | mapping_proposals güncellemeleri | öneri → onaylı değer | tüm `lexical` çelişkileri (M-GHE tipi), 8 `common` lehçe, `R-*` rol atamaları tek tek karara bağlanır; karara bağlanamayan `unclassified` kalır | kapsam raporu: karar/ertelenme sayısı | — | kürasyon kaydı geri alma (yeni tur) | Mimar |
| 4 | MSD-4 | Kimlik geçişi kararı (15 `R-*`) | `morpheme_id_aliases.json` (yeni) | eski→yeni atama tablosu; `R-GE` için homonim numarası kararı | 0 referans kırılması (lexemes + word_families yeniden taranır); 5 çakışma çözümü belgeli | referans tarama testi | kimlik atama tartışmalı → bilet bazlı erteleme | tablo maddesi silme | Mimar |
| 5 | MSD-5 | `morphemes_v2.json` üretimi + tek yazıcı | `public/data/linguistic/morphemes_v2.json` (yeni), `scripts/` geçiş betiği | kürasyon onaylı tabloyla v2 üretimi; `morphemes.json` DONDURULUR (tarihçe, ADR-GOV-002 örüntüsü); `sync-satellite-indexes.mjs` v2'ye geçer | 373 kayıt; gidiş-dönüş kanıtı; SHA-256 yedek zinciri; idempotent yeniden koşu == aynı çıktı | migrasyon testi + `validate:data` genişletmesi | migrasyon hatası | SHA-256 yedekten geri yükleme / revert commit (geçmiş yeniden yazma YASAK) | tüm kapılar + Mimar |
| 6 | MSD-6 | Validator + tüketici güncellemesi | `src/` validate zinciri, etkilenen testler | `validate:data` v2 şema denetimi; testler v2'ye | mevcut test tablanc korunduğu gibi geçer; yeni validator kuralları PASS | tam Vitest + cert + build | tüketici kaçışı → tarama | revert commit | tam kapı seti |
| 7 | **MSD-7 (M3)** | Canlı parser entegrasyonu + tek parser | `src/domain/morphology/**` | **ÖNKOŞULLAR: MSD-1…6 CLOSED + Baş Mimar ayrıca M3 GO.** Ayrı tasarım belgesi ister (§8.2) | eşdeğerlik sorguları birebir; kapsam dondurma istisnası onaylı | SEARCH-PREFIX-INDEX-001 örüntüsü eşdeğerlik paketi | en yüksek — davranış değişimi | revert commit | **Baş Mimar, açık ve ayrı** |

---

## 12. Kabul Kriterleri ve Test Stratejisi

**MSD-5 çıkış kapıları (sabit sayısal kriterler):**

1. Kayıt sayısı: **373 → 373** (ekleme/silme yok).
2. Eski kimlik izlenebilirliği: her kayıt `legacy` bloğunda tam eski alan setini taşır; `R-*` geçenlerde `legacyIds` dolu; alias defteri 15 girdi.
3. `exampleLexemeIds`: 1.435 referansın tamamı birebir korunur ve `%100` geçerliliği yeniden ölçülür.
4. Eşsesli kayıtlar: 12 form ailesinin tüm üyeleri ayrı kayıt olarak kalır (birleştirme yok).
5. KBD/ADY: `kabardian` 181 + `adyghe` 7 + `both` 94 sayıları aynen; 83 kayıt `unspecified` + 8 `common` kaydı karara bağlanmış ya da açık `unspecified`.
6. Eski alan anlamları: gidiş-dönüş projeksiyonu (v2 → eski alan görünümü) mevcut dosyayla alan-düzeyinde özdeş.
7. Belirsiz kayıtlar: `unclassified`/BELİRSİZ işaretli kayıtlar zorla sınıflandırılmamış (sayısı raporlanır, 0'a düşürme zorunluluğu YOK).
8. Parser davranışı: canlı zincir dosyaları (MorphologyAnalyzer, LemmaBuilderV2, decompiler'lar) diff'te yok → mevcut morfoloji testleri değişikliksiz geçer.

**Test stratejisi:** her aşamada `npx tsc --noEmit` + hedefli Vitest; MSD-5/6'da ek olarak `npm run validate:data`, `npm run test:cert`, `npm run build`; MSD-2/5'te bağımsız gidiş-dönüş doğrulaması; MSD-7'de (M3) ÖNCE/SONRA referans eşdeğerlik paketi. Kanonik taban: `docs/governance/status/CURRENT_TEST_BASELINE.md`.

---

## 13. Riskler ve Geri Alma Yaklaşımı

| Risk | Olasılık | Etki | Azaltım | Geri Alma |
|---|---|---|---|---|
| Eşleme önerisinde yanlış sınıflandırma | orta | orta | MSD-3 insan kürasyonu; onaysız öneri asla uygulanmaz; `unclassified` güvenli liman | kürasyon turu düzeltir; v2'de alan düzeyinde düzeltme commit'i |
| `R-*` kimlik geçişinde tartışmalı atama (`R-GE`/`M-GHE4`) | orta | düşük (0 dış referans) | bilet bazlı karar; ertelenen kayıt v1 donmuş kimliğiyle yaşamaya devam eder | alias defteri maddesinin geri alınması |
| Migrasyon betiği hatası | düşük | yüksek | dry-run + idempotensi + SHA-256 yedek zinciri (001F örüntüsü) | yedekten geri yükleme; geçmiş yeniden yazma YASAK — ileri yönlü revert commit |
| Paralel oturum çakışması (morphemes.json eşzamanlı yazım) | orta | yüksek | MSD-5 öncesi sahiplik kontrolü + dondurma duyurusu; geçiş penceresi paralel oturum durulduğunda | yarış yaşanırsa hangi pakete girdiği dokümante edilir (yerleşik kural) |
| Test tabanının kırılması | düşük | orta | tüketici taraması + kademeli test geçişi | revert commit |
| M3'te davranış sapması | — | yüksek | MSD-7 ayrı GO + eşdeğerlik paketi; bu planda yalnız önkoşul | M3 planı bu raporda BAŞLATILMAMIŞ durumda |

---

## 14. SCHEMA DESIGN için GO/NO-GO Önerisi

**GO** — tasarım, denetim raporundaki tüm doğrulanmış bulguları (373 kayıt, 16 alan kümesi, 15 `R-*`, 5 çakışma, 38+89 provenans izi, alomorf notları, çifte parser) adreslemekte ve korunacak 12 mimari kararın hiçbirini ihlal etmemektedir. Kayıpsızlık, ölçülebilir kapılarla (sayı korunumu + gidiş-dönüş projeksiyonu + referans bütünlüğü) kanıtlanabilir kılınmıştır.

**Koşullar:**
1. Uygulama (MSD-1 ve sonrası) ancak Baş Mimar'ın bu raporu onaylamasıyla açılır.
2. **M3 (MSD-7) bu GO'ya DAHİL DEĞİLDİR** — ayrı ve açık bir GO ister; mevcut NO-GO hükmü aynen yürürlüktedir.
3. MSD-3 (kürasyon) ve MSD-4 (kimlik) insan kararlıdır; otomasyon yalnızca öneri üretir.

---

**Teslim edilen:** Bu rapor (yalnızca tasarım + plan). Kod, JSON, parser, veri ve Git durumu değiştirilmedi. Uygulama yetkisi bekleniyor.
