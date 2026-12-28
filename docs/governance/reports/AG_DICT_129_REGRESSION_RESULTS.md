# AG-DICT-129 — Regresyon ve Doğrulama Sonuçları

**Tarih:** 2026-12-28
**Görev:** `AG-DICT-129` (M3 Fonolojik ve Morfofonolojik Doğrulama)
**Taban HEAD:** `3d3f1c31c2928f6db9db702e42f94612ccb69e0a`
**Kod Sonu HEAD:** `b7d5efd2f0127744c43d7d2463094deb5ea662e5`

---

## 1. TDD Fazı Karşılaştırması (`PhonologyMorphophonology129.test.ts`)

| Faz | Sonuç | Not |
|---|---|---|
| Taban morfoloji paketi (değişiklik öncesi) | **38/38 dosya, 401/401 PASS** (`11.36s`) | Mevcut kurallar yeşil |
| Yeni regresyon testi (kırmızı faz, değişiklik öncesi) | **15 FAILED / 2 PASSED (17)** (`1.76s`) | E01–E13 hatalarının tamamı yeniden üretildi |
| Düzeltme sonrası `PhonologyMorphophonology129.test.ts` | **17/17 PASS** (`31ms`, yeniden doğrulama `36ms`) | Tüm negatif ve pozitif fonolojik testler yeşil |
| Düzeltme sonrası tam morfoloji + `RootIntegrity112` | **40/40 dosya, 423/423 PASS** *(422 ilk + `госын`/`гуэсын` `-сы` beklenti hizalaması)* | 39/39 mevcut dosya ilk koşuda **0** regresyon |

---

## 2. Tam Kapı Sonuçları (Uygulama Sonrası)

| Kapı | Sonuç | Not |
|---|---|---|
| Kanonik 7 JSON SHA-256 (kapı anı, `task-49959`) | **7/7 birebir SAME** | `3d3f1c31..b7d5efd2` içinde **0** kanonik dosya değişikliği |
| `npx tsc --noEmit` | **0 hata (PASS)** | Tip sözleşmesi tam uyumlu |
| `npm run lint` | **exit 0 (0 hata)** | Yalnızca önceden var olan uyarılar |
| `npm run validate:data` | **PASS** (`49.028` lexeme, `4.671` root, `SONUC: TUM KONTROLLER GECTI`) | `0` sapma |
| `npm run test:cert -- --maxWorkers=2` | **23/23 dosya, 103/103 PASS** (`12.68s`) | Sertifikasyon tam yeşil |
| `npm run build` | **65/65 static page PASS** (`2.1min`) | Üretim derlemesi tam yeşil |
| Tam Vitest (`npx vitest run --maxWorkers=2`) | **313/315 dosya PASS, 1.802/1.803 test PASS** (`288.58s`) | **2 hata paralel oturumun canlı kanonik JSON yazımından kaynaklandı** (aşağıya bkz.) |

---

## 3. Tam Vitest'teki 2 Dış Kaynaklı Hatanın Kanıtı

Tam Vitest (`task-49963`) çalışırken eşzamanlı bir paralel oturum `public/data/linguistic/{roots,lexemes,families,word_families}.json` dosyalarını diske yazdı (`roots.json: 4671 → 4670`, çalışma ağacında commit'lenmemiş `M` durumu):

1. `src/tests/domain/morphology/PhonologyMorphophonology129.test.ts`: `SyntaxError: Unexpected end of JSON input` (`lexemes.json` tam o anda yazılırken okundu). Yazım bittikten hemen sonra tekil yeniden koşuda **17/17 PASS (`36ms`)** verdi.
2. `src/tests/governance/RootIntegrity112.test.ts`: `expected 4671 but got 4670` (paralel oturumun commit'lenmemiş `roots.json` değişikliğine ait; görevimizin 4 commit'i `public/data/linguistic/` altında **0** dosya değiştirdi).

**İlke gereği:** Paralel oturumun kirli 4 kanonik JSON dosyasına dokunulmadı, stage edilmedi, `RootIntegrity112.test.ts` gevşetilmedi.

---

## 4. Kod Düzeltme Commit'leri Kapsamı (`git diff --stat 3d3f1c31..b7d5efd2`)

- **Toplam:** `11` dosya (`10` kaynak + `1` test), **`436 insertions(+), 34 deletions(-)`**.
- **Kanonik veri (`public/data/linguistic/`):** **`0` dosya** (birebir dokunulmadı).
- **Mevcut testler:** Hiçbir mevcut test silinmedi veya gevşetilmedi.
