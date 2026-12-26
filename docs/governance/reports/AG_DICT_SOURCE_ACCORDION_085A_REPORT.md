# AG-DICT-SOURCE-ACCORDION-085A Raporu

**Tarih:** 2026-12-26  
**Görev:** Sözlük detay panelindeki **Sözlük Tanıklıkları** bölümünün Radix UI Accordion ile açılır/kapanır hâle getirilmesi  
**Durum:** **CLOSED / VERIFIED / PUSHED**

## 1. Özet

Mevcut kurulu `@radix-ui/react-accordion` (`v1.3.1`, yeni npm bağımlılığı eklenmedi) kullanılarak merkezi `RadixAccordionSection` sarmalayıcısı oluşturuldu ve [SourceEntryViewer.tsx](file:///d:/projeler/Cerkesce/src/components/dictionary/SourceEntryViewer.tsx) içindeki **Sözlük Tanıklıkları** (ve `LexemeDetailClient` içindeki **Kaynaklar**) bölümü varsayılan kapalı olacak şekilde güncellendi. 085 kapsamında eklenen `/api/sozluk/source` salt okunur madde görüntüleyicisi korundu.

## 2. 10 Gereksinim Kontrol Listesi

| # | Gereksinim | Durum | Kanıt |
|---|---|---|---|
| 1 | Varsayılan durum kapalı | PASS | `defaultOpen = false`, `aria-expanded="false"`, `data-state="closed"`; kelime değişiminde (`useEffect([word, defaultOpen])`) yeniden kapanır. |
| 2 | Başlıkta gerçek kaynak sayısı | PASS | `{resolvedSources.length} kaynak sözlük` (ve `attestationCount > resolvedSources.length` olduğunda `{attestationCount} tanıklık`); canlıda `псынэ` için `14 kaynak sözlük`. |
| 3 | Tıklanınca tüm kaynaklar açılır | PASS | jsdom testi + canlı doğrulama (`14` satır görünür; Apaşev 2008 inline viewer HTTP `200`). |
| 4 | Tekrar tıklanınca kapanır | PASS | jsdom testi + canlı doğrulama (`aria-expanded="false"`, `data-state="closed"`). |
| 5 | Başlık, yazar, yıl ve lehçe korunur | PASS | `cleanTitle`, `src.author`, geçerli `validYear`, `src.dialectLabel` (`Batı (ADY)` / `Doğu (KBD)`) korundu. |
| 6 | `0000` gibi geçersiz yıllar gizlenir | PASS | `isValidYear` ve `stripInvalidYearLabels` aktif; jsdom ve canlı DOM testinde `0000` sayısı `0`. |
| 7 | Klavye ve ekran okuyucu erişilebilirliği | PASS | Native `<button>` trigger, `<h3>` header, `aria-expanded`, açıldığında `aria-controls` → `role="region"` + `aria-labelledby`, focus ring. |
| 8 | Mobilde yatay taşma yok | PASS | `min-w-0`, `overflow-hidden`, `break-words`; `390×844` mobilde hem kapalı hem açıkken `0` taşma (`scrollWidth <= clientWidth`, tüm butonlar `318px` / `342px` akordeon içinde). |
| 9 | Mevcut dört dilli karşılıklar değişmez | PASS | `KelimeDetayDrawer.tsx` içindeki `lexemeLangCards` dokunulmadı; canlıda `TR` (`pınar, kaynak`), `EN` (`well, spring, source`), `RU` (`колодец, родник, источник`), `AR` (`عين الماء، الينبوع/ البئر`). |
| 10 | Kanonik JSON dosyalarına dokunulmaz | PASS | 6 kanonik dosyanın SHA-256 özeti bayt düzeyinde değişmedi. |

## 3. Değiştirilen Dosyalar ve Commit Haritası

| Commit | Parent | Mesaj | Dosyalar |
|---|---|---|---|
| `6d48434042f8e65b59facb8cd639844dabb57a73` | `731d790e04d443f0b2e3096f4fbd9bb714f12197` | `feat(ui): make dictionary sources collapsible with Radix Accordion (085A)` | `src/components/ui/radix.tsx`, `src/components/dictionary/SourceEntryViewer.tsx`, `src/tests/dictionary/sourceAccordion085A.test.ts` |
| *(bu rapor commit'i)* | `6d48434042f8e65b59facb8cd639844dabb57a73` | `docs(governance): add AG-DICT-SOURCE-ACCORDION-085A report` | `docs/governance/reports/AG_DICT_SOURCE_ACCORDION_085A_REPORT.md` |

Not: `package.json` ve `package-lock.json` değiştirilmemiştir.

## 4. Doğrulama Matrisi

| Kontrol | Ortam | Sonuç |
|---|---|---|
| `npx tsc --noEmit` | Ana depo ve temiz `6d484340` worktree | **0 hata** |
| `sourceAccordion085A.test.ts` | Ana depo | **6/6 PASS** |
| `sourceAccessAndHygiene085.test.ts` | Ana depo | **10/10 PASS** |
| `dictionaryDisplayIntegrity082.test.ts` | Ana depo | **10/10 PASS** |
| `npm run validate:data` | Ana depo | **57/57 PASS** |
| `npm run test:cert` | Ana depo | **23/23 dosya · 103/103 PASS** |
| Tam Vitest (birleşik kanıt, `6d484340`) | Ana depo (`287/289`) + temiz `6d484340` worktree (`shareCopy084.test.ts` `14/14 PASS`) + tekil `SearchCacheConsistency047.test.ts` (`3/3 PASS`) | **289/289 dosya · 1.661/1.661 test PASS** |
| `npm run build` | Ana depo (Turbopack) | **65/65 statik sayfa PASS** |
| Canlı standalone tarayıcı (`http://127.0.0.1:3099/sozluk`, `псынэ` / `L-PSYNE`) | Masaüstü `1280×800` & Mobil `390×844` | **PASS** — kapalı başlar (`14 kaynak sözlük`), açılır (`14` satır, `0` adet `0000`), Apaşev `1.Ady-Ady_AP.json` HTTP `200` Rusça tanım döner, yeniden kapanır, `0` konsol hatası, `0` HTTP ≥ `400`, `0` yatay taşma |

*Temiz worktree notu:* `verify-085a` (`6d484340`) üzerinde tam Vitest koşusunda `shareCopy084.test.ts` **14/14 PASS** verdi (bozuk dış değişikliklerin commit'e girmediğini kanıtladı); aynı worktree'de başarısız olan diğer 9 dosya (`dialectHuvajBulk`, `dialectHuvajGeneralization`, `dialectHuvajMulti`, `ConceptExplorerService`, `sourceAccessAndHygiene085` test 4, `DataHealth032`, `GovernanceIntegrity017`, `GraphQuarantineRollback071`, `M3ConsumerSafety050`) yalnızca `.gitignore` / untracked yerel veri dosyalarının (`storage/`, güncel kirli `public/admin-reports/*.json`, `MORPHEME_MSD_4_ALIAS_REGISTRY_001.csv`, ham sözlük/fixture dosyaları) taze worktree'de bulunmamasından kaynaklandı ve ana depoda tamamı **PASS** verdi.

*Turbopack build notu:* `verify-085a` içindeki junction `node_modules` Turbopack tarafından reddedildiği için `npm run build` ana depoda çalıştırılmış ve **65/65 PASS** ile tamamlanmıştır.

## 5. Kanonik Veri SHA-256 ve Sertifikalı Etiket

- `lexemes.json`: `CECDA1328AC4FA3E1015EDB5933CE18161313BB59F5ED19C444BEC56E5FFADF8` (değişmedi)
- `roots.json`: `98890714A80A28BB4BB6B41183C7563D74A4DDB8C6025EDD677E945185C45B74` (değişmedi)
- `word_families.json`: `800A8E913B8C502D5FFE356BB163A5917F2198C682BB6A9C33DF9D71B0F76BA7` (değişmedi)
- `concepts.json`: `F70E08BAD7E69E43EF1B26E79016E8FDECDE61DA1E65E15F4B3A667679ADB03C` (değişmedi)
- `morphemes.json`: `A5F976FDAD550AAC1B31102B2582451C554CEC08FA36696A344F7A094BEB9B3C` (değişmedi)
- `morphemes_v2.json`: `6199BC1CA2B35E3C2DFC6A82934DAA2EB2B55F2376E1381FEB60737A00DCD277` (değişmedi)
- `v1.0.0-data-certified` → `26757bbe3caf11bd5774400e226c9e9852c3a6ce` (tag nesnesi `d4d57b4fce10336dbd39a938f6d51e87b4904610`, değişmedi)

## 6. Dokunulmayan Paralel Oturum / Dış Dosyalar (30 Dosya)

- Önceki paralel oturuma ait **28** dosya (`.gitignore`, `app/admin/curation/{CurationShell,layout}.tsx`, `public/admin-reports/*.json`, `public/data/linguistic/audit_log.jsonl`, `src/components/Footer.tsx`, `src/components/layout/UnifiedHeader.tsx` ve 16 untracked dosya) dokunulmadan korundu.
- Buna ek olarak görev sırasında çalışma ağacında dışarıdan değiştirilmiş **2** dosya tespit edildi ve kesinlikle dokunulmadı / stage edilmedi:
  - `src/components/dictionary/PaylasimGorseliModal.tsx` (uyarı: `max-h-[92vh]`, `min-h-[44px]`, `max-h-[46vh]` gibi köşeli parantezli Tailwind sınıfları bozulmuş `max-h-` / `min-h-` biçiminde duruyor; ana depoda `shareCopy084.test.ts` test 14'ün düşmesine neden olan tek kaynak).
  - `src/lib/paylasimGorseli.ts`
