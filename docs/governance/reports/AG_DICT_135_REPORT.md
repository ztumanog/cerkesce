# AG-DICT-135 — ADY–KBD Fonolojik Eşleştirme ve Morfolojik Kök Adaylarının Doğrulanması

**Görev:** AG-DICT-135 (P1) · **Sorumlu:** Claude · **Tarih:** 2026-12-29
**Kapsam:** Root bağlantısı bulunmayan ADY lexeme'ler için mevcut KBD/COMMON lexeme + Root + Word Family adaylarının üretimi ve doğrulanması.
**Yetki sınırı:** Bu görev canonical veri yazmaz. `lexemes.json`, `roots.json`, `word_families.json`, `families.json`, `public/admin-reports/*.json` ve Gravity'nin AG-DICT-134 test dosyalarına dokunulmadı. Tüm çıktılar `docs/governance/reports/` altındaki karar paketleri ile `src/lib/linguistic/adyKbdRootMatcher.ts` eşleştirme modülüdür; Metoş'un uygulaması için karar paketleri teslim edilmiştir.

## 1. Güncel köksüz ADY sayısı ve snapshot

| Ölçüm | Değer |
|---|---|
| Çalışma snapshot'ı | `4c5eea68601b8abeb2a3a725c8fe73da4dc8c978` (sabit kopya: `output/AG_DICT_135/snapshot_4c5eea68/`) |
| Snapshot toplam lexeme | 49.099 (ADY 9.667) |
| Snapshot köksüz ADY (`rootId` boş, `rootIds` boş) | **5.341** |
| Teslim anı güncel HEAD köksüz ADY | **5.322** (snapshot'tan sonra Metoş 19 kaydı bağladı) |
| Snapshot köksüzlerinin güncel HEAD'de bağlanan kısmı | 19 / 5.341 |

Tüm 5.341 kayıt scan edildi; 19'unun snapshot sonrası bağlandığı güncel HEAD'den doğrulandı. **Bu 60 doğrulanmış kaydın hiçbiri** güncel HEAD'de bağlı değildir (`alreadyBoundAtHead = 0`, hepsi `currentHeadRootless = true`).

## 2. Yöntem

Yeni modül: `src/lib/linguistic/adyKbdRootMatcher.ts` (saf fonksiyonlar; yan etkisiz).

- **ID temelli eşleştirme:** Eski `270_conv.ts`/`271_conv.py` çıktısındaki satır sırasına bağlı `zip()` kaldırıldı. Tüm index'ler `Lexeme ID` anahtarlıdır ve aynı forma sahip kayıtlar ID'ye göre deterministik sıralanır.
- **Normalizasyon:** Karşılaştırma katmanında küçük harf + `Ӏ/ӏ/1/|` → U+04C0 palochka; canonical forma dokunulmaz (`normalizeMatchForm`).
- **Aday sinyalleri:** `CONVERSION_EXACT` (`convertAdyToKbd(ADY) == KBD form`), `DIALECT_VARIANT` (ADY `dialectVariants.kabardian`), `REVERSE_DIALECT_VARIANT` (KBD `dialectVariants.adyghe`), `MEANING_SIMILARITY` (TR/EN/RU token örtüşmesi + Levenshtein benzerliği ≥ 0.60). Biçim benzerliği puanı yalnızca sıralama içindir, kök kanıtı değildir.
- **Çoklu aday:** Aynı ADY lexeme için tüm KBD adayları korunur (5.837 satır / 3.704 lexeme; en fazla 68 aday) ve öncelik sırası ile değerlendirilir.
- **Kök kanıtı kapıları:** Kök formu ≥ 3 grafem; kök formu `convertedForm` içinde **grafem sınırında** (`splitsCircassianGrapheme`); `R-GU` engeli (`isBlockedRoot`); eşsesli kök formu (aynı forma sahip >1 Root) → REVIEW; kök konumu başta / bilinen önek sonrası / başka kök formu bileşiği değilse REVIEW; bileşik kökte kök anlamı doğrulanmadıysa REVIEW; anlam alanı (TR/EN/RU) token örtüşmesi zorunlu.
- **Kaynak tanıklığı:** `scripts/ag_dict_135/attest_sources.py` ile 10.725 form için: disk sözlük (`disk_adigabze_dictionary.sqlite`, tier2/tier3 kaynak adları), Amaltus/Kumakhov morfem CSV (`AMALTUS_KUMAHOV_TUMU.csv`), corpus FTS5 (`circassian_corpus.db`, `pages_fts` + `pages`, 3.794 form sorgusu). VERIFIED sınıflarında ADY ve KBD tarafı için en az bir adlandırılmış gerçek kaynak zorunludur; auto-generated kaynak adları reddedilir.
- **Mimari sınırlar:** `conceptId` eşitliği kök kanıtı sayılmaz (yalnız VERIFIED_FAMILY için aile-üyelik uyum kontrolüdür; kök kanıtı yine biçimsel dönüşüm + kök formu + kaynak tanıklığıdır). `гу`/`R-GU` şablonları elenmiştir. `WF-NE*` birleştirilmedi. `WF-BORROWING` kayıtlarına dokunulmadı. Lehçe kimlikleri korunur (aday KBD/COMMON hedef lexeme'dir).

## 3. İncelenen kayıt ve aday sayıları

| Ölçüm | Değer |
|---|---|
| İncelenen köksüz ADY lexeme | **5.341** (tamamı) |
| Aday üretilen lexeme | 3.704 |
| Üretilen toplam aday satırı | **5.837** |
| Sinyal dağılımı (satır) | CONVERSION_EXACT 450 · DIALECT_VARIANT 2.571 · MEANING_SIMILARITY 2.857 · REVERSE_DIALECT_VARIANT 84 |
| Adayı olmayan lexeme (HOLD) | 1.637 |

Karar dağılımı (lexeme bazlı):

| Karar | Lexeme |
|---|---:|
| **VERIFIED_FAMILY** | **45** |
| **VERIFIED_ROOT** | **15** |
| CANDIDATE | 1.265 |
| REVIEW | 386 |
| HOLD | 1.637 |
| REJECTED | 1.993 |
| **Toplam** | **5.341** |

Aday satırı bazlı verdict: VERIFIED_FAMILY 46 · VERIFIED_ROOT 16 · CANDIDATE 1.768 · REVIEW 443 · REJECTED 3.564.

REVIEW gerekçeleri: FORM_IDENTITY_MEANING_CONFLICT 223 · HOMONYM_ROOT_FORM 92 · ROOT_FORM_NOT_IN_CONVERTED_FORM 39 · COMPOUND_ROOT_MEANING_UNCONFIRMED 28 · ROOT_PREFIX_UNRECOGNIZED 3 · MULTIPLE_VERIFIED_ROOTS 1.
CANDIDATE gerekçeleri: SHORT_ROOT_NOT_EVIDENCE 1.055 · NEAR_COGNATE_NEEDS_LINGUISTIC_REVIEW 184 · KBD_SOURCE_ATTESTATION_MISSING 25 · ADY_SOURCE_ATTESTATION_MISSING 1.
REJECTED gerekçeleri: ROOT_FORM_NOT_IN_CONVERTED_FORM 1.565 · CONCEPT_ONLY_NO_MEANING 144 · BLOCKED_ROOT_R_GU 96 (158 satır) · NON_COGNATE 63 · DIALECT_SYNONYM_NOT_COGNATE 54 · ROOT_PREFIX_UNRECOGNIZED 44 · ROOT_NOT_AT_BOUNDARY 16 · NO_MEANING_OVERLAP 11.

## 4. VERIFIED_ROOT / VERIFIED_FAMILY kaynak kanıtı özeti

- 60 VERIFIED kaydın tamamında ADY ve KBD tarafında ≥ 1 adlandırılmış kaynak vardır.
- Sinyal: 59 `CONVERSION_EXACT`, 15 `DIALECT_VARIANT`, 8 `REVERSE_DIALECT_VARIANT` (bir kayıt birden çok sinyal taşıyabilir).
- Anlam alanı örtüşmesi: 12 kayıt TR+EN+RU, 48 kayıt en az TR/EN/RU'dan biri (tek alanlılar dahil).
- Amaltus/Kumakhov kök morfem tanıklığı: 22 / 60 (destekleyici sinyal).
- Corpus FTS5 sayfa tanıklığı bulunan: 40 / 60.
- Aile uyumu gerekçeleri (45 VERIFIED_FAMILY): FAMILY_CONCEPT 35 · FAMILY_MEMBER_MEANING 9 · ROOT_MEANING 1.
- 47 farklı Root, 49 farklı Word Family; 40 kayıtta birden çok KBD adayı vardı.
- En sık ADY kaynakları: Enstitüsü (2011) 32 · Lash (2013) 30 · Tharkaho (1991) 27 · AIG (2006) 16 · Şıgaje (1960) 15 · Shagash (2020) 14 · Huvaj (2007) 9.
- En sık KBD kaynakları: ALMATUS_KESHOKOV 24 · Wiktionary (2023) 22 · dictionary.db Хъуажь TR→Circ 13 · Хъуажь Circ→TR 12 · lexemes(2).csv 12 · corpus:kbdwiktionary_entries 6.

## 5. Teslim dosyaları (Metoş'a uygulanabilir karar paketleri)

| Dosya | İçerik |
|---|---|
| `docs/governance/reports/AG_DICT_135_HANDOFF_PACKAGE.json` | VERIFIED_FAMILY (45) + VERIFIED_ROOT (15) tam paket (uygulama alanları + kanıt) |
| `docs/governance/reports/AG_DICT_135_VERIFIED_PACKAGE.json` | Aynı kayıtların düz liste hali (60) |
| `docs/governance/reports/AG_DICT_135_VERIFIED_FAMILY_PACKAGE.csv` | 45 VERIFIED_FAMILY satırı (applyMode `rootId+rootIds+wordFamilyId`) |
| `docs/governance/reports/AG_DICT_135_VERIFIED_ROOT_PACKAGE.csv` | 15 VERIFIED_ROOT satırı (applyMode `rootId+rootIds`) |
| `docs/governance/reports/AG_DICT_135_DECISIONS.csv` | 5.341 köksüz ADY'nin tam karar tablosu |
| `docs/governance/reports/AG_DICT_135_REVIEW_AND_CANDIDATES.csv` | 386 REVIEW + 1.265 CANDIDATE inceleme listesi |
| `src/lib/linguistic/adyKbdRootMatcher.ts` | Yeniden kullanılabilir ID-temelli eşleştirme/sınıflandırma modülü |
| `scripts/ag_dict_135/generate_candidates.ts`, `attest_sources.py`, `decide.ts`, `export_packages.ts` | Salt-okunur üretim hattı (`npx tsx` / `python -I`) |
| `src/tests/governance/AgDict135AdyKbdRootMatcher.test.ts` | 11 Vitest senaryosu |

**Uygulama kuralı (Metoş):** yalnızca `rootId` boşsa yaz; `rootIds = [rootId]`; `wordFamilyId` yalnız `VERIFIED_FAMILY` satırlarında yazılır (VERIFIED_ROOT'ta gözlemlenen aile bilinçli olarak yazılmaz); başka alana dokunulmaz. `alreadyBoundAtHead` alanı tüm 60 kayıt için `false`'tur.

## 6. Danışma niteliğinde risk notları (uygulama engeli değil)

Aşağıdaki VERIFIED kayıtlarında KBD lexeme'in kanonik `rootId` anlamı, kelime anlamıyla zayıf uyumludur (upstream kök bağlama kalitesi; AG-DICT-135 kapsamı dışında, Metoş incelemesine önerilir):

- `L-ADY-M80-0634 тепхъо → тепхъуэ` (R-PKHU пхъу "kuzen" — kelime anlamı "örtü")
- `L-ADY-M80-1848 епхъон → епхъуэн` (R-PKHU пхъу — kelime anlamı "yakalamak")
- `L-ADY-COV-326 пщыгъо → пщыгъуэ` (R-PSHCHY_1; not: "P3 auto-generated from orphan root")
- `L-ADY-M80-0210 лъэпшъ → лъэпщ` (R-LHE лъэ "ayak" — kelime anlamı "demir/Tlepsh")

Biçimsel akrabalık tanımlıdır (conversion exact + kök formu + kaynak); söz konusu kökün semantik doğruluğu canonical `roots.json`'daki hatalı bağlamadan kaynaklanıyor olabilir. Bu 4 kayıt paketten çıkarılmadı; gerekirse Metoş uygulamadan önce tek tek ele alabilir.

## 7. Test sonuçları

`npx vitest run src/tests/governance/AgDict135AdyKbdRootMatcher.test.ts` → **11/11 PASS**. Zorunlu senaryolar: (1) satır sırası değişince ID eşleşmesi aynı, (2) Ӏ/ӏ/1 normalizasyonu canonical forma dokunmaz, (3) yanlış pozitif reddi (anlam çelişkili biçim eşleşmesi REVIEW, anlamsız yaklaşma REJECTED), (4) eşsesli Root ayrımı → REVIEW, (5) ADY/KBD lehçe koruması, (6) çoklu KBD adayların korunması, (7) R-GU engeli → REJECTED, (8) Word Family anlam ayrımı VERIFIED_FAMILY/VERIFIED_ROOT, (9) kaynak tanıklığı olmadan VERIFIED verilmez + kısa kök, (10) grafem sınırı ve anlam alanı, (11) conceptId eşitliğinin tek başına kök kanıtı olmaması + çoklu farklı kök → REVIEW.

## 8. Sayısal özet

1. Güncel köksüz ADY: **5.322** (snapshot 5.341) 2. İncelenen: **5.341** 3. Üretilen aday satırı: **5.837** (3.704 lexeme) 4. VERIFIED_ROOT: **15** 5. VERIFIED_FAMILY: **45** 6. CANDIDATE **1.265** · REVIEW **386** · HOLD **1.637** · REJECTED **1.993** 7. Kaynak: 60/60 ADY+KBD adlandırılmış kaynak; 22 Amaltus/Kumakhov; 40 corpus sayfa tanıklığı 8. Karar paketi: `AG_DICT_135_HANDOFF_PACKAGE.json` + 4 CSV/JSON 9. Test: 11/11 PASS 10. Commit SHA ve push sonucu teslim mesajında bildirilmiştir.
