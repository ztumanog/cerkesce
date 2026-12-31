# AG-DICT-132 — Metoş Kanonik Devir Paketi (`HEAD 7c7c997d`)

**Tarih:** 2026-12-28
**Hazırlayan:** Gravity / Antigravity
**Referans Canonical HEAD:** `7c7c997d7990b4d68c288d0737b552b5b1ce9dfa`
**Kanonik Dosya Değişikliği (Bu Görevde):** **`0`** (tüm canonical dosyalar salt-okunur bırakıldı)
**M3 Canlı Entegrasyon:** **`NO-GO`** (korundu)
**Sertifikalı Veri Etiketi:** `v1.0.0-data-certified` → `26757bbe3caf11bd5774400e226c9e9852c3a6ce` (dokunulmadı)

---

## 1. Doğrulanmış `7c7c997d` Canonical Durum ve SHA-256 Referansı

Metoş'un `7c7c997d` commit'i (`fix(data): bind 1355 rootless ADY lexemes via dialect variant match`) güncel canonical referans olarak doğrulandı:

| Dosya | SHA-256 (`7c7c997d`) |
|---|---|
| `public/data/linguistic/lexemes.json` | `09C070EEC174EED58185C701D0400BBBEBB7DAD74BA7DF16CC29F39DE4724897` |
| `public/data/linguistic/roots.json` | `DE3A961BA59C77F71E5D028E4495EE545CCD0705E2E7B6B8ED33375A795FF525` |
| `public/data/linguistic/word_families.json` | `E4389C8A536061EA773FEC7748C85A48DACCE05E4D26FE619A9404AB84028C88` |
| `public/data/linguistic/families.json` | `2FEACA094C6D587801637E398C9DB53A669F152DAFC5C355EB89F7B5FE373528` |

| Metrik | `7c7c997d` Değeri |
|---|---:|
| Toplam Lexeme | `49.044` (`KBD: 33.243 · ADY: 9.612 · COMMON: 6.189`) |
| Root / WordFamily / Family | `4.682` / `7.970` / `7.970` |
| Aktif Concept | `17.916` |
| Köksüz Lexeme (`rootId` boş) | **`5.753`** (`ADY: 5.708 · KBD: 37 · COMMON: 8`) |
| Ailesiz Lexeme (`wordFamilyId` boş) | **`5.754`** (`ADY: 5.709 · KBD: 37 · COMMON: 8`) |
| `lexeme.rootId !== wf.rootId` farkı (raporlanan 70 + 3) | `73` (müdahale edilmedi) |

---

## 2. Salt-Okunur Çakışma ve Hijyen Doğrulaması (55 `IMPORT` + 14 `HOLD`)

- **ID çakışması (`L-ADY-132-0001..0055`):** `0`
- **Biçim çakışması (tüm `49.044` lexeme):** `0`
- **Pasif/eksik Concept:** `0` (`55/55` aktif)
- **Morfoloji motoru ön kontrolü (`morphology_check.ts`):** `Checked 55 forms; non-verb with affixes=0`
- **14 `HOLD` kaydı:** `0` tanesi `7c7c997d` canonical'da mevcut; tamamı `HOLD` olarak korundu.
- **`COMMON` eşdeğer düzeltmesi:** Önceki `KBD`-yalnız taramada `NONE` görünen **7** kayıt `COMMON` eşdeğerleriyle eşleştirildi (`арымэ↔арамэ`, `гъунджэ↔гъуджэ`, `гъэбэгъон↔гъэбэгъуэн`, `гые↔гие`, `псыӀушъу↔псыӀуфэ`, `шӀугъэ↔фӀыгъэ` kognat olarak doğrulandı; `шъыпкъэмкӀэ↔пэжу` ise kognat olmadığı için Kural 6 ile engellendi). `шъыпкъэныгъ` kaydı ise `пэжыгъэ` yerine yalnızca gerçek kognatı `L-SHCHYPKQENYGHE: щыпкъэныгъэ` ile eşlendi.

---

## 3. Metoş İçin Kesin Değişiklik Listesi

### A. Varsayılan Canonical Ekleme (`lexemes.json` — Root/WF bağlı değil)

Tüm 55 kayıt `rootId`/`wordFamilyId` **içermeden** (`UNLINKED_INDEPENDENT_ADY`, `ADR-ROOTS-007` uyumlu) hazırlandı. Her kayıtta `>=2` gerçek yayımlanmış saf-ADY sözlük kanıtı, deterministik `alphabet-ady-016` IPA ve temiz `tr`/`en`/`ru` (yalnızca 13 kayıtta kanıtlı temiz `ar`) mevcuttur.

| Parti | Hazır JSON Paketi | Kayıt | ID Aralığı | Kaynaklı `ar` | `ar` Yok | Etki |
|---|---|---:|---|---:|---:|---|
| Batch 1 (`STRICT_NEW`) | `output/AG_DICT_132_RECOVERY/batch1_strict_new.json` | `22` | `L-ADY-132-0001..0022` | `6` | `16` | `49.044 → 49.066` (`ADY: 9.634`) |
| Batch 2 (`DV_COMPANION`) | `output/AG_DICT_132_RECOVERY/batch2_dv_companion.json` | `33` | `L-ADY-132-0023..0055` | `7` | `26` | `49.066 → 49.099` (`ADY: 9.667`) |
| **Toplam** | **`docs/governance/reports/AG_DICT_132_SOURCE_POOL_DECISIONS.csv`** | **`55`** | **`L-ADY-132-0001..0055`** | **`13`** | **`42`** | **`49.099` (`ADY: 9.667`)** |

> Makine-okunur manifest: `output/AG_DICT_132_RECOVERY/metos_handoff_manifest_7c7c997d.json`

### B. İsteğe Bağlı Kök/Aile Bağlama Adayları (**21 Kayıt** — Otomatik Bağlanmadı)

Yeni Root oluşturulmaz (Kural 8). Yalnızca fonolojik kognatlığı veya morfolojik gövdesi doğrulanan adaylar Metoş'un incelemesine sunulur:

#### B1. Fonolojik Kognat Adayları (20 Batch 2 Kaydı)

| Yeni ID | ADY Biçim | Eşdeğer (Lehçe) | Aday `rootId` | Aday `wordFamilyId` | Not |
|---|---|---|---|---|---|
| `L-ADY-132-0023` | `архъожъ` | `архъуэжь` (`KBD`, `L-ARKHUEZH`) | `R-ARKHUEZH` | `WF-ARKHUEZH` | Düzenli ADY↔KBD kognatı |
| `L-ADY-132-0024` | `арымэ` | `арамэ` (`COMMON`, `L-VERIFIED-00168`) | `R-A` | `WF-ARA` | Düzenli kognat (`COMMON`) |
| `L-ADY-132-0025` | `арышъ` | `арыщ` (`KBD`, `L-KBD-00298`) | `R-ARYSHCH` | `WF-ARYSHCH` | **Uyarı:** KBD `conceptId=CART` hatalı görünüyor |
| `L-ADY-132-0026` | `гъунджэ` | `гъуджэ` (`COMMON`, `L-GHUDZHE`) | `R-GHWEDZH` | `WF-GHUNDZH` | Düzenli kognat (`COMMON`) |
| `L-ADY-132-0027` | `гъэбэгъон` | `гъэбэгъуэн` (`COMMON`, `L-GHEBEGHUEN`) | `R-BEG_2` | `WF-BEG` | Düzenli kognat (`COMMON`) |
| `L-ADY-132-0028` | `гъэмэфап` | `гъэмахуэпэ` (`KBD`, `L-WIKT-KBD-28340`) | `R-GHEMAKHUE` | `WF-GHEMAKHUE` | Düzenli ADY↔KBD kognatı |
| `L-ADY-132-0030` | `гые` | `гие` (`COMMON`, `L-GIE-2`) | `R-GIE` | `WF-GIE` | Düzenli kognat (`COMMON`) |
| `L-ADY-132-0031` | `зэутэкӀ` | `зэундэкӀ` (`KBD`, `L-ZEUNDEK1`) | `R-UNDEK1` | `WF-R-UNDEK1` | Düzenli ADY↔KBD kognatı |
| `L-ADY-132-0032` | `зэхегъэшӀыкӀын` | `зэхегъэщӀыкӀын` (`KBD`, `L-WIKT-KBD-34849`) | `R-SH1Y` | `WF-SH1Y` | Düzenli ADY↔KBD kognatı |
| `L-ADY-132-0039` | `лъэгъуныгъэ` | `лъагъуныгъэ` (`KBD`, `L-LHAGHUNYGHE`) | `R-LA_1` | `WF-LA_1` | **Seçim notu:** Motor `R-LHEGHU` (`лъэгъу`) da önerdi |
| `L-ADY-132-0041` | `ныкъогъу` | `ныкъуэгъу` (`KBD`, `L-NYKUEEGHU`) | `R-NYK` | `WF-NYK` | Düzenli ADY↔KBD kognatı |
| `L-ADY-132-0042` | `ныкъотӀэкӀ` | `ныкъуэтӀэщӀ` (`KBD`, `L-NYKUEET-ESHCH`) | `R-NYK` | `WF-NYK` | Düzenli ADY↔KBD kognatı |
| `L-ADY-132-0045` | `псыӀушъу` | `псыӀуфэ` (`COMMON`, `L-PSY1UFE`) | `R-PSY` | `WF-PSY` | Düzenli kognat (`COMMON`) |
| `L-ADY-132-0046` | `тхьаматэ` | `тхьэмадэ` (`KBD`, `L-TKHEMADE`) | `R-THHEMAD` | `WF-TKHEMADE` | Düzenli ADY↔KBD kognatı |
| `L-ADY-132-0047` | `цуе` | `вей` (`KBD`, `L-VEY`) | `R-VYEY` | `WF-VYEY` | Düzenli ADY↔KBD kognatı (`цв↔в`) |
| `L-ADY-132-0049` | `шъыпкъэныгъ` | `щыпкъэныгъэ` (`KBD`, `L-SHCHYPKQENYGHE`) | `R-SHCHYPKQE` | `WF-SHCHYPKQE` | **`пэжыгъэ` (`R-PE`) yerine strictly kognat eşleme** |
| `L-ADY-132-0050` | `шӀои` | `фӀей` (`KBD`, `L-F-EY`) | `R-F` | `WF-F` | Düzenli ADY↔KBD kognatı (`шӀ↔фӀ`) |
| `L-ADY-132-0051` | `шӀошхын` | `фӀэшхын` (`KBD`, `L-WIKT-KBD-32542`) | `R-SHKH` | `WF-SHKHA` | Düzenli ADY↔KBD kognatı |
| `L-ADY-132-0052` | `шӀугъэ` | `фӀыгъэ` (`COMMON`, `L-F-YGHE`) | `R-FIY` | `WF-FIY` | Düzenli kognat (`COMMON`) |
| `L-ADY-132-0054` | `Ӏэбжъанэ` | `Ӏэбжьанэ` (`KBD`, `L-KBD-00129`) | `R-1E` | `WF-1E` | Düzenli ADY↔KBD kognatı |

#### B2. Morfoloji Gövde Adayı (1 Batch 1 Kaydı)

| Yeni ID | ADY Biçim | Gövde | Aday `rootId` | Not |
|---|---|---|---|---|
| `L-ADY-132-0007` | `къэсысын` | `сыс` | `R-SYS_2` | `MorphologyAnalyzer` gövde eşleşmesi; isteğe bağlı inceleme |

---

## 4. Açıkça Engellenen / Bekletilen Kök Bağlantıları

| Kural / Durum | Kayıtlar | Gerekçe |
|---|---|---|
| **Kural 7 — `R-GU` Engeli (`1`)** | `L-ADY-132-0033` `кушъхьаӀыгъ` | KBD eşdeğeri `гущхьэӀыгъ` (`L-KBD-00610`) `R-GU`/`WF-GU` üzerinde; etimoloji şablonu `R-GU` iddiaları kanıt kabul edilmez |
| **Kural 6 — Non-Kognat Engeli (`3`)** | `L-ADY-132-0037` `кӀосагъэ` (`ункӀыфӀа`), `L-ADY-132-0038` `лъымыӀэс` (`зэблэмыкӀ`), `L-ADY-132-0048` `шъыпкъэмкӀэ` (`пэжу`) | Yalnızca `conceptId` ortaklığı var; kök eşitliği yok (`dialectVariants.kabardian` alanı da boş bırakıldı) |
| **Metoş İncelemesine Bekletilen (`9`)** | `къуаджэ` / `къоджэдэс` (KBD `R-KU`=`къулей`), `гъэшӀожьын` (`R-GHE` önek), `къэгубжын` (`R-ZHY`), `мыӀупкӀ` (`R-PE`), `ныожъы` (`R-ZH`), `осэнчъ` (`R-SHE2`), `Ӏущэ` (`R-SHE2`), `зэхэшӀыкӀыныгъэ` (`R-SHCH`) | KBD mevcut `rootId` ataması anlam/kök uyumu açısından Metoş onayı gerektirir |
| **Motor Yanlış Bölünme Uyarısı (`1`)** | `L-ADY-132-0008` `къэущыжьын` | `MorphologyAnalyzer` `-жь` sonekini `R-ZH` olarak böldü; **bağlanmayacak** |
| **Kalan Batch 1 Bağımsız (`20`)** | `L-ADY-132-0001..0006`, `0009..0022` | `UNLINKED_INDEPENDENT_ADY` |

---

## 5. Korunan Sınırlar ve Kurallar (Kurallar 6–10)

- `conceptId` eşitliğinden **0** Root bağlantısı üretildi (**Kural 6**).
- `гу` / `R-GU` etimoloji şablonlarından **0** kanıt kabul edildi (**Kural 7**).
- Yeni Root önerisi: **`0`** (**Kural 8**).
- `WF-NE*` alt ailelerine ve bilinçli `70` (toplam `73`) aile–kök farkına dokunulmadı (**Kural 9**).
- `WF-BORROWING` kayıtlarına dokunulmadı (**Kural 10**).
- M3 canlı entegrasyon: **`NO-GO`**.

## 6. Uygulama Sonrası Metoş İçin Test/Rapor Etkisi

Metoş `55` lexeme'i `lexemes.json`'a eklediğinde:
- `npm run validate:data` → yeniden doğrulanmalı
- `npm run report:governance` → `public/admin-reports/*.json` yenilenmeli
- Sabit sayı testleri (37 dosya): `49044 → 49099`, `9612 → 9667`
- `DataQuality090.test.ts`: `arEmpty` (`+42` yeni `ar`'sız kayıt) ve `lexemes` (`49099`) güncellenmeli

---

## 7. EK — Son Geliştirilen Yöntem ve Usuller (A–F)

> Eklenme tarihi: 2026-12-31 (başa sarmamak için proje sahibi/Metoş devir eki; mevcut 1–6. bölümlere dokunulmamıştır).

```text
EK — SON GELİŞTİRİLEN YÖNTEM VE USULLER (başa sarmamak için)

A) CONVERTER KURAL DENEME USULÜ
1. Ölçüm kümesi: lexemes.json dialectVariants adyghe!=kabardian,
   tekilleştirilmiş 11.553 çift. Script: _scripts/249_conv.ts
2. Palochka normalize (ӏ->Ӏ) sadece ölçümde.
3. Kayıp desenleri: _scripts/254_conv.ts
   (ilk fark noktasından 3 harf, sıklık sıralı)
4. Kural önce SİMÜLASYONDA ölçülür, koda yazılmaz:
   kazanç = tutmayan->tutan, kayıp = tutan->tutmayan, net = kazanç-kayıp
   Net pozitif değilse kural girmez.
5. Daraltma sırası: genel -> konum (baş/son) -> komşu harf -> ADY aslı şartı
   Örnekler:
   - ты->ды sadece гъ/жь/хь/м/пӀ önünde: net +28
   - ADY aslı -жьын ise -жын: net +28 (ADY -жын ise KBD -жьын, tersi)
   - -пӀ->-пӀэ: net +6, diğer final э kuralları net negatif
6. Kural koda girince: 249 tekrar + converter testleri 45/45 şartı.
7. Ölçülüp REDDEDİLENLER (tekrar deneme):
   sonda ж->жь, о->уэ lookahead genişletme, genel final э ekleme,
   кӀ->щӀ (her konum), ьын->ын, хуэ->фэ, щын->шын, хун->фын,
   son ху->ф, акӀ->экӀ, чэт->джэт
   Sebep: bunlar ses kuralı değil ek/sözlük işi, ayrım ADY yazımında
   silinmiş (ш/шъ, ж/жь) veya morfem bazlı (-кӀэ- -> -щӀэ-).

B) KÖKSÜZ ADAY ÜRETİMİ
1. _scripts/268_koksuz.py: köksüz lexeme TR anlamı (;, ile böl, parantez at,
   küçük harf) köklü KBD/COMMON anlamıyla birebir + tek rootId şartı.
   fnorm ile kaba benzerlik >=0.6. Çıktı output/koksuz_aday2.csv
   (CSV Excel'de açıksa PermissionError verir, aday2/aday3 diye yaz)
2. _scripts/273a.py: CSV -> output/koksuz_aday2.json
3. _scripts/273_analyzer.ts: ID temelli, her aday için
   converted=convertAdyToKbd(ady_form),
   MorphologyAnalyzer(DictionaryProvider+roots+lexemes) ile
   converted ve kbd_form çözümlemesi -> output/koksuz_analyzer.json
4. _scripts/275_analyzer.py: score=SequenceMatcher(converted,kbd_form),
   rootForm=roots.json form, rootInConv/rootInKbd, sources
   -> output/koksuz_analyzer2.json

C) KANIT KADEMELERİ
- score sadece sıralama, asla tek başına bağlama sebebi değil
- Bağlama şartı üçü birden:
  score bandı + rootInConv (rootForm >=3 harf) + sources çok tanıklı
- Bantlar sırayla işlendi: >=0.75, 0.70-0.75, 0.65-0.70, <0.65
  Scriptler: 276, 278, 280, 282_analyzer.py
  Çıktılar: output/koksuz_guvenli1..4.json
- Her bantta liste gözle okunur, şüpheli HOLD'a ayrılır:
  genel ek kökleri (пӀэ, щӀэ, кӀэ), anlam-kök uyumsuzları
  (джэдыгу->джэд, ныбгъу->бгъу, налышъу->нал)
- R-GU her zaman elenir, kısa kök (<3) kanıt sayılmaz
- Analyzer convRootId eşleşmesi zayıf (261'de 8), sadece destek

D) YAZMA USULÜ (her parti)
1. DRY liste: id, form, mevcut rootId, hedef rootId+wordFamilyId
2. Yedek: storage/snapshots/lexemes.json.bak_<ts>
3. Sadece rootId, rootIds=[rootId], wordFamilyId yazılır, ID ile,
   rootId zaten doluysa dokunulmaz (tekrar çalıştırma güvenli)
4. python -B _scripts\158_onarim2.py
5. python -B _scripts\205_lemma.py
6. npm run validate:data -> SONUC: TUM KONTROLLER GECTI şartı
7. python -B _scripts\214_tablo.py ile köksüz sayısı doğrulanır
8. Commit sadece 4 canonical JSON, push, SHA raporlanır
9. Yazıcı scriptler: 277, 279, 281, 283_bagla.py (aynı desen, kopyala-uyarla)
10. lexemes.json tek satır canonical, indent yok, ensure_ascii=False

E) SÜRÜM USULÜ
1. validate:data + npx tsc --noEmit
2. npx vitest run --maxWorkers=2 (uzun, ~270 sn)
3. Tek fail admin-reports ise: npm run report:governance,
   sonra GovernanceIntegrity017 testi, raporları ayrı commit
4. npm run build (kilit hatası verirse bekleyip tekrar)
5. Tag: git tag -a vX.Y.Z -m "..." + git push origin vX.Y.Z
6. Çalışma ağacındaki başkalarının işi (Footer, docs, matcher)
   ayrı commit, sürüm commit'ine karıştırılmaz

F) ÇALIŞMA USULÜ
- Kullanıcı PowerShell bloğunu çalıştırır, çıktıyı yapıştırır
- Eski çıktı tekrarı sık olur: beklenen çıktıyla karşılaştır,
  uymuyorsa sadece o bloğu tekrar iste
- Başkaları (Claude/Gravity) aynı ağaçta commit atabilir:
  commit öncesi git log --oneline -3 ve git status kontrol et,
  HEAD değişmişse önce onu oku, üstüne yazma
- Commit'siz dosya build'i kırıyorsa önce git status ile
  tracked mı bak, minimal düzelt, sahibinin işini silme
```
