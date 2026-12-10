# LANGUAGE_GRAPH_STATUS_2026

**Tarih:** 2026-12-10
**Durum:** KANONİK SNAPSHOT — 2027 başlangıç referansı
**Kaynak:** Metrikler `public/data/linguistic/*` verisinden doğrudan ölçüldü (2026-12-10); test referansı `CURRENT_TEST_BASELINE.md` (SSOT).

---

## 1. Dil Grafiği Envanteri

| Katman | Adet | Not |
|---|---:|---|
| **Lexeme** | **41.248** | KBD: 31.786 · COMMON: 7.542 · ADY: 1.920 |
| **Root** | **4.669** | Üyesiz root: 0 |
| **Word Family** | **7.941** | `families.json` ↔ `word_families.json` eşit; üyesiz WF: 0 |
| **Concept (registry)** | **16.313** | `concept-tr.json` anahtar sayısı; eksik kavram: 0 |
| **Dialect Variants köprüsü** | **28.274 kayıt** (%68,55) | Her iki lehçe köprüsü taşıyan: 28.103 · İzole ADY: **2** (1.066'dan) |

## 2. Kapsama Oranları (alan doluluğu, 41.248 kayıt üzerinden)

| Alan | Dolu | Oran | Hedef |
|---|---:|---:|---|
| `rootId` / `wordFamilyId` / `conceptId` | 41.248 | **%100,00** | ✅ kapandı |
| `etymologyType` + `etymology` (detay) | 41.248 | **%100,00** | ✅ kapandı (E1–E3 + Batch 55) |
| `ipa` | 41.248 | **%100,00** | ✅ kapandı |
| `examples` | 33.331 | **%80,81** | — |
| `literalMeaning` | 31.543 | %76,47 | — |
| `explanations` | 29.231 | **%70,87** | 🎯 **%80+** (P2; ~3.800 kayıt) |
| `synonyms` | 3.255 | **%7,89** | 🎯 **8.000+** (P4) |
| TR/EN/RU/AR çeviri tekilliği & kalitesi | — | 0 sapma | ✅ (TR exact/ci dups: 0 · TR==EN: 0 · TR İngilizce: 0) |

**Doğrulama:** `validate:data` **22/22 PASS** (2026-12-10) · `npm test` + `test:cert` **1212/1212 PASS** (kanonik baseline 2026-12-06; kapanış döneminde çoklu doğrulama)

## 3. Açık Borçlar (bakım havuzu)

| # | Borç | Ölçü | Öncelik |
|---|---|---|---|
| 1 | Explanation coverage | %70,87 → %80+ (~3.800 kayıt) | **P2** — ürünleşmeyle paralel |
| 2 | Synonym Network v2 | 3.255 → 8.000+ | P4 |
| 3 | Form duplikasyon grupları | 40 form / 86 kayıt | düşük |
| 4 | Çoklu-lehçe form | 3 kayıt (ADY+COMMON) | düşük |
| 5 | Repo kökü JSON artıkları | ~50 untracked `*_inspect/*_applied_log` dosyası + pilot betikleri | temizlik |
| 6 | İzole ADY | 2 kayıt | bitiş çizgisinde |

## 4. Kapanan Kararlar (2026-12-06 → 2026-12-10 dönemi özeti)

- **KARAR-16 Concept Denetimi — TAMAMLANDI:** Batch 1–55; ~2.875 kayıtlık denetim havuzu iki oturum tarafından baştan sona tarandı (son: `26cee85a` — kalan 1.844 kayıt turu 30–46; `a5ae1265` — global concept-tr kapsama 16.083 anahtar/0 eksik + 825+ bozuk kayıt temizliği). Amaltus KR-40k teyitli ~600+ concept düzeltmesi, ~100 yeni kavram, ~50 registry değer düzeltmesi.
- **KARAR-17 Homonim Ayrımı:** 30+26 eşsesli kayıt, тэрэз ayrımı, eksik EN/RU/AR çevirileri — 0 borç.
- **Temizlik Paketleri 1–11:** şablon-kopya ("virüs") kümeleri, size=2/3/4 TR tekrarları (0'a indirildi), birleşik nokta anomalileri, gizli Kiril `І`/`ӏ` çiftlenmeleri (Palochka U+04C0 tek tipe), ADY/dialectVariants mutabakatı (92/92 çapraz doğrulama), izole ADY 1.066 → 2.
- **Explanations mega-serisi:** Apashev tam havuz (+12.296), KLOS, Wiktionary, KBD yerel, Keshokov — 905 → 29.231.
- **Synonyms otomasyonu:** Batch 72–178, EOF (3.255).
- **Etymology genişletmesi:** E1–E3 (%96,44) + Batch 55 ile %100.
- **dialectConverter:** ADY→KBD %91,4 · KBD→ADY %94,7 (11.152 çift üzerinde); REV tablosu çift aynalama tamam.
- **Yazım protokolü (kullanıcı talimatı, 2026-12-10):** `public/data/linguistic/*` yalnızca compact atomik yazım (indent yasak; 20 sn hash stabilite kontrolü + `.bak` yedeği + `.tmp`→`os.replace` + validate PASS zorunlu).
- **Tarihsel:** Faz 1–15, MVP-1/1.1/2, ADR-GOV-016/017/018, ROOTS-007.

## 5. 2027 Başlangıç Referansı

**Yeni ana yol haritası (mimar kararı, 2026-12-10):**

| Öncelik | İş | Gerekçe |
|---|---|---|
| **P0** | LANGUAGE_GRAPH_STATUS_2026.md (bu belge) | Stabil çekirdek metriklerin kurumsallaştırılması |
| **P1** | **Cross-Dialect Search (S4)** | En yüksek kullanıcı değeri; veri hazır (28.273 dv, 11.152+ doğrulanmış çift) — yeni veri toplamadan görünür fayda |
| **P2** | Explanation Coverage %80+ | İçerik tarafının en büyük boşluğu; ürünleşmeyle paralel |
| **P3** | **Concept Explorer (S3)** | Mevcut bilgi ağını (concept→lexeme→root→WF→etymology→örnek→eşanlam→dv) görünür kılmak |
| **P4** | Synonym Network v2 (3.255 → 8.000+) | S1/P3 sonrası |
| **P5** | KARAR-16 kapanış dokümantasyonu | Doğrulama işi (bu belge + KARAR-17 doküman kayıtları) |
| **P6** | Etymology maintenance | %100'e ulaştı — kalan sapmalar bakım havuzunda |

**Darboğaz değişimi:** Veri kalitesi değil, **verinin keşfedilebilirliği ve kullanılabilirliği**. Sıradaki yatırım: Cross-Dialect Search + Concept Explorer ikilisi.

---

*Bu belge 2027 başında projeye dönüleceğinde ilk okunacak referanstır. Metrikler veri dosyalarından doğrudan ölçülmüştür; test kanonu için `CURRENT_TEST_BASELINE.md`, kavram denetim kayıtları için `docs/KARAR-17-Homonim-Ayrim-Kurali.md`, mimar kararları için `docs/governance/` ADR dizinine bakınız.*
