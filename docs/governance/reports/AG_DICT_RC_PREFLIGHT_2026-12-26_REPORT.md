# ÇERKESÇE SÖZLÜK — RC ÖN-UÇUŞ DOĞRULAMA RAPORU (2026-12-26)

**Referans sürüm adayı (RC) commit:** `6aa3ea3ba73cb0e0e79d5ccf1d89d949081787bb`  
**Sertifikalı veri etiketi:** `v1.0.0-data-certified` → `26757bbe3caf11bd5774400e226c9e9852c3a6ce` (değiştirilmedi)  
**Tarih:** 26 Aralık 2026  
**Yürütme modu:** Salt okunur güvenlik/yapılandırma denetimi + yerel standalone smoke testi + RC belge arşivleme  
**Üretim dağıtım kararı:** **`NO-GO FOR DEPLOYMENT`** (proje sahibi onayı ve üretim ortamı kontrolleri bekleniyor)

---

## 1. Bağlayıcı Kısıt Uyum Kontrolü

| Kısıt | Durum | Kanıt |
|---|---|---|
| Kanonik JSON değişikliği yok | PASS | 6 kanonik dosyanın öncesi/sonrası SHA-256 değerleri birebir eşleşti |
| `npm audit fix` çalıştırılmadı | PASS | Yalnızca salt okunur `npm audit --json` ve `npm audit --omit=dev --json` çalıştırıldı |
| Bağımlılık güncellenmedi | PASS | `package.json` ve `package-lock.json` SHA-256 değerleri değişmedi |
| Yeni sürüm etiketi oluşturulmadı | PASS | `v1.0.0-data-certified` → `26757bbe` korundu |
| Üretime dağıtım / `git push` yapılmadı | PASS | Yalnızca yerel belge commit'i oluşturuldu; `origin/main` `6aa3ea3b` |
| Paralel oturum dosyalarına dokunulmadı | PASS | Mevcut 27 kirli/takipsiz dosya kapsam dışında bırakıldı |

---

## 2. Görev 1 — Bağımlılık Güvenlik Taraması (`npm audit`) ve Yapılandırma Denetimi

### 2.1 `npm audit` Özet Sayıları

Bağımlılık ağacı: `1.523` paket (`prod: 400`, `dev: 1.089`, `optional: 143`).

| Kapsam | Critical | High | Moderate | Low | Info | Toplam | Çıkış Kodu |
|---|---:|---:|---:|---:|---:|---:|---:|
| **Tüm bağımlılıklar** (`npm audit --json`) | 4 | 9 | 23 | 0 | 0 | **36** | 1 |
| **Yalnızca üretim** (`npm audit --omit=dev --json`) | 0 | 2 | 1 | 0 | 0 | **3** | 1 |

Ham JSON çıktıları oturum scratch dizininde saklandı (repo içine eklenmedi, bağımlılık değişikliği yapılmadı):
- `npm_audit_all_2026-12-26.json`
- `npm_audit_prod_2026-12-26.json`

### 2.2 Üretim Bağımlılıkları (`--omit=dev`) Bulguları

| Paket | Önem | Doğrudan? | Kaynak / Advisory | npm Önerisi (UYGULANMADI) |
|---|---|---|---|---|
| `exceljs` | `high` | Evet | `via: unzipper, uuid` | `exceljs@3.4.0` (breaking downgrade) |
| `unzipper` | `high` | Hayır | `GHSA-2756-j7rr-9464` (Zip Slip arbitrary file write, `<=0.12.4`) | `exceljs@3.4.0` (breaking downgrade) |
| `uuid` | `moderate` | Hayır | `GHSA-w5hq-g745-h8pq` (v3/v5/v6 buffer bounds check, `<11.1.1`) | `exceljs@3.4.0` (breaking downgrade) |

**Gerçek kullanım ve risk değerlendirmesi:**
- `exceljs` kod tabanında yalnızca 2 dosyada geçmektedir:
  - `src/lib/linguistic/cefrExport.ts` (yönetici ekranı XLSX dışa aktarma — `exportXlsx()` içinde dinamik `import('exceljs')` ve yalnızca `wb.xlsx.writeBuffer()` istemci tarafı üretimi).
  - `src/tests/admin/CefrXlsxRoundtrip.test.ts` (test).
- Güvenilmeyen ZIP/XLSX yükleme veya açma (`unzipper` okuma/çıkarma) yolu üretim sunucusunda **kullanılmamaktadır**. `npm audit` tarafından önerilen `exceljs@3.4.0` sürüm düşürmesi breaking change olduğundan uygulanmamıştır.

### 2.3 Geliştirme / Derleme (`devDependencies`) Kritik ve Yüksek Bulguları

Üretim çalışma zamanında (`--omit=dev`) **bulunmayan** bulgular (yalnızca bilgilendirme amaçlı):

| Paket | Önem | Doğrudan? | Not / Advisory | npm Önerisi (UYGULANMADI) |
|---|---|---|---|---|
| `cross-spawn` | `critical` | Hayır | Windows batch komut/argüman enjeksiyonu (`<=6.0.7 \|\| 7.0.0-7.1.0`) | `fix=True` |
| `form-data` | `critical` | Hayır | Boundary random / CRLF injection (`<=2.5.5`, `jest@25` zinciri) | `jest@30.5.2` (breaking) |
| `request` | `critical` | Hayır | SSRF (`<=2.88.2`, `jest@25` / `jsdom` zinciri) | `jest@30.5.2` (breaking) |
| `vite` | `critical` | Hayır | Ağdan erişilen geliştirme sunucusu RCE (`8.3.0-8.3.6`) | `fix=True` |
| `braces` | `high` | Hayır | Kaynak tüketimi (`<3.0.3`, `jest@25` zinciri) | `jest@30.5.2` (breaking) |
| `micromatch` | `high` | Hayır | ReDoS (`<=4.0.7`, `jest@25` zinciri) | `jest@30.5.2` (breaking) |
| `decode-uri-component` | `high` | Hayır | DoS (`<=0.5.0`) | `fix=True` |
| `source-map-resolve` | `high` | Hayır | `via: decode-uri-component` | `fix=True` |
| `minimatch` | `high` | Hayır | Wildcard derleme / cache bellek (`7.4.0-11.0.7`) | `fix=True` |
| `parse5` | `high` | Hayır | Low-surrogate DoS (`7.0.0-8.1.0`) | `fix=True` |
| `tar` | `high` | Hayır | Symlink containment bypass / sync extract (`<=8.0.1`) | `fix=True` |

Doğrudan bağımlılıklar arasında yalnızca `exceljs` (`high`, üretim) ve `jest` (`moderate`, devDependency `^25.1.0` — proje ana test koşucusu Vitest'tir) görünmektedir.

### 2.4 Yapılandırma ve M3 `NO-GO` Statik Kontrolü

- **M3 `NO-GO` izolasyonu:** `app/` ve `src/components/` altında `morphemes_v2` / `morphemes_v2.json` referansı: **0**.
- **`proxy.ts`:** Tek merkezli fail-closed `AUTH_SECRET` HMAC-SHA256 oturum doğrulaması; `/admin/:path*`, `/yonetim/:path*`, `/api/admin/:path*`, `/api/curation/:path*`, `/api/governance/:path*`, `/api/moderasyon` korumalı.
- **`next.config.ts`:** `output: 'standalone'`, `staticPageGenerationTimeout: 1000`, `/data/:path*` JSON başlığı ve yönetim yönlendirmeleri aktif.
- **`Dockerfile`:** 3 aşamalı `node:24-alpine` derleme, root olmayan `nextjs:1001` kullanıcısı, port `3000`.
- **`.env.example`:** Gerçek gizli anahtar içermiyor; tüm sırlar yer tutucu şablon (`<buraya-guclu-bir-secret>`, vb.).

---

## 3. Görev 2 — Yerel Standalone Üretim Smoke Testi (Masaüstü + Mobil)

- **Sunucu:** `PORT=3099 HOSTNAME=127.0.0.1 node scripts/start-standalone.mjs` (mevcut port `3000` sürecine dokunulmadı; test tamamlanınca süreç temiz şekilde sonlandırıldı).
- **Kapsam:** Yalnızca `http://127.0.0.1:3099` (`blocked_origins: none`).

| Rota | Görünüm | HTTP / Yönlendirme | Yatay Taşma (`scrollWidth/innerWidth`) | Konsol Hatası | 4xx/5xx Ağ Hatası | Sonuç |
|---|---|---|---|---:|---:|---|
| `/sozluk` | Masaüstü `1280×800` | `200 OK` | Yok | 0 | 0 | **PASS** — Ortak başlık; `"псы"` araması 40 sonuç + `Batı (ADY)`/`Doğu (KBD)` rozetleri; akıllı klavye açıldı, `"кӀ"` eklendi (`"псыкӀ"`), `Escape` kapattı; Latin–Kiril çubuğu çalıştı (`"псы"` ↔ `"psy"` / `"псй"`). |
| `/sozluk` | Mobil `390×844` | `200 OK` | `375 / 390` (Yok) | 0 | 0 | **PASS** — Başlık ve arama alanı mobil ekrana temiz sığdı. |
| `/sozluk/morphology` | Masaüstü `1280×800` | `200 OK` | Yok | 0 | 0 | **PASS (UX notu)** — Ortak açık tema (`#070b14` değil); akıllı klavye ve Latin–Kiril çubuğu aktif; `"сыкӀуагъ"` çözümlendi (`сы-` + `[кӀуагъ]`, `VERB`, `%85`); `"zzz999"` çökmeden HTTP 200 fallback yanıtı verdi. |
| `/sozluk/morphology` | Mobil `390×844` | `200 OK` | `375 / 390` (Yok) | 0 | 0 | **PASS** — Taşan bileşen yok (`0`). |
| `/sozluk/converter` | Masaüstü `1280×800` | `200 OK` | Yok | 0 | 0 | **PASS (UX notu)** — Ortak kabuk; akıllı klavye **varsayılan kapalı**, düğme/textarea `Escape` ile kapanıyor; `"псы"`→`"псы"` (`Ortak`), `"машӀуэ"`→`"мафӏэ"` (`EXACT`), KBD→ADY `"мафӏэ"`→`"машӏо"` (`REV`). |
| `/sozluk/converter` | Mobil `390×844` | `200 OK` | `375 / 390` (Sayfa taşması yok) | 0 | 0 | **PASS** — `464,5px` referans tablosu kendi `overflow-auto` (`349px`) kutusu içinde kaydırılıyor. |
| `/admin/yonetim/veri-sagligi` | Masaüstü `1280×800` (girişsiz) | Yönlendirme → `/admin/giris?next=%2Fadmin%2Fyonetim%2Fveri-sagligi` (`200 OK`) | `1265 / 1280` (Yok) | 0 | 0 | **PASS** — Fail-closed koruma çalıştı; yalnızca `"Yönetici Girişi"` ekranı göründü, panel içeriği açığa çıkmadı. |

### Gözlenen Küçük UX Notları (Dağıtım Engelleyici Değil — Kod Değiştirilmedi)

1. `/sozluk/converter`: Odak klavye açma/kapama düğmesindeyken (`"Kapat"`) `Escape` klavyeyi kapatmıyor; odak metin alanındayken kapatıyor.
2. `/sozluk/morphology`: `"zzz999"` için eşleşme yok uyarısı yerine sentetik `NOUN` (`%80`, `dictionaryEntry: null`) fallback sonucu dönüyor; boş gönderim sessiz no-op.
3. Görsel ince ayar adayları: `/sozluk` üzerinde uzun `"Bunu mu demek istediniz?"` öneri çipinde hafif taşma/kırpılma ve `/sozluk/converter` `"Temizle"` düğmesinin sade metin görünümü.
4. Bilinen mimari davranış: `proxy.ts` girişsiz yönlendirmesi Türkçe `/admin/giris?next=...` yolunu kullanmaktadır.

---

## 4. Görev 3 — Arşivlenen RC Belgeleri

Bu görev kapsamında aşağıdaki 4 belge `docs/governance/reports/` altında sürüm kaydı olarak arşivlenmiştir:

1. `docs/governance/reports/RC_2026-12-26_DEPLOYMENT_APPROVAL_CHECKLIST.md` (`NO-GO FOR DEPLOYMENT`, `Onay durumu: Bekleniyor`)
2. `docs/governance/reports/RC_2026-12-26_ROLLBACK_PLAN.md` (`TASLAK / HENÜZ TEST EDİLMEDİ`)
3. `docs/governance/reports/RC_2026-12-26_RELEASE_NOTES.md` (`RELEASE-CANDIDATE READY`)
4. `docs/governance/reports/AG_DICT_RC_PREFLIGHT_2026-12-26_REPORT.md` (bu rapor)

---

## 5. Kanonik JSON ve Bağımlılık SHA-256 Bütünlük Kaydı

| Dosya | Bayt | Başlangıç SHA-256 | Değişim |
|---|---:|---|---|
| `public/data/linguistic/lexemes.json` | 81.854.217 | `CECDA1328AC4FA3E1015EDB5933CE18161313BB59F5ED19C444BEC56E5FFADF8` | `0` bayt |
| `public/data/linguistic/roots.json` | 3.263.666 | `98890714A80A28BB4BB6B41183C7563D74A4DDB8C6025EDD677E945185C45B74` | `0` bayt |
| `public/data/linguistic/word_families.json` | 2.910.232 | `800A8E913B8C502D5FFE356BB163A5917F2198C682BB6A9C33DF9D71B0F76BA7` | `0` bayt |
| `public/data/linguistic/concepts.json` | 2.466.469 | `F70E08BAD7E69E43EF1B26E79016E8FDECDE61DA1E65E15F4B3A667679ADB03C` | `0` bayt |
| `public/data/linguistic/morphemes.json` | 176.300 | `A5F976FDAD550AAC1B31102B2582451C554CEC08FA36696A344F7A094BEB9B3C` | `0` bayt |
| `public/data/linguistic/morphemes_v2.json` | 448.583 | `6199BC1CA2B35E3C2DFC6A82934DAA2EB2B55F2376E1381FEB60737A00DCD277` | `0` bayt |
| `package.json` | 2.546 | `0C129CEC7B2CB7F4B54883F4EED20B7CD6C836AAA5566EA871921CA02F975ABF` | `0` bayt |
| `package-lock.json` | 781.416 | `1E5E8FBB4D45EC67DDC78C790FFAA2A4F6AC391792AFCE7E853F3ED78827CB7B` | `0` bayt |

*(Bitiş SHA-256 doğrulaması yerel commit öncesinde çalıştırılarak birebir eşitlik teyit edilmiştir.)*

---

## 6. Üretim Öncesi Kalan Açık Kalemler (Proje Sahibi / Altyapı Gerektirir)

Yerel ön-uçuş kontrolleri tamamlanmıştır; üretim dağıtımı için aşağıdaki operasyonel kalemler beklenmektedir:

1. Hedef üretim platformu/sunucusu ve alan adı doğrulaması.
2. Üretimde şu an çalışan canlı sürümün commit SHA'sının kaydedilmesi.
3. Geri dönüş planının gerçek üretim altyapısında test edilip kesinleştirilmesi.
4. Üretim ortam değişkenleri (`AUTH_SECRET`, `ADMIN_EMAIL`, `ADMIN_PASSWORD_HASH`), HTTPS, erişim yetkileri ve log/izleme doğrulaması.
5. `npm audit` bulgularının (`--omit=dev`: `exceljs`→`unzipper`/`uuid`, yalnızca export yolunda) dağıtım öncesi risk kabulü veya ayrı bakım planı kararı.
6. Dağıtım sonrası canlı smoke testi ve proje sahipleri (**Zeki Tuman, Yusuf Tuman**) açık **`GO`** onayı.
