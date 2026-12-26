# AG-DICT-GOVERNANCE-ISOLATED-VERIFY-083 — İzole Doğrulama ve Kapanış Raporu

**Tarih:** 2026-12-26  
**Durum:** **PASS / COMPLETED**  
**Çalışma Türü:** İzole Git worktree üzerinde salt-okunur doğrulama (kanonik veri ve ana çalışma ağacı değişikliği: **0**)

## 1. Doğrulanan HEAD ve Uzak Dal

- **HEAD:** `2db1805de2185b6042d72dff52ed1df49e3eaea0`
- **`origin/main`:** `2db1805de2185b6042d72dff52ed1df49e3eaea0`
- Eşleşme: `HEAD == origin/main` (**DOĞRULANDI**)

## 2. İzole Worktree Konumu

- Geçici worktree: `C:\Users\ztuman\.gemini\antigravity\brain\4b42c319-1299-4390-a0b3-072cf90bf3cc\scratch\gov-verify-083` (`detached HEAD 2db1805d`)
- Çalışma sonrası durum: `git worktree remove --force` ile temiz biçimde kaldırıldı.
- Worktree çıktıları ana çalışma ağacına **kopyalanmadı**.
- Depoda önceden var olan iki ilgisiz worktree'ye (`storage/bird_isolation_003/worktree_verify`, `storage/group1_isolation/worktree_verify`) dokunulmadı.

## 3. Çalıştırılan Komut

```powershell
npm run report:governance
# -> node scripts/report-governance.mjs
```

(`scripts/report-governance.mjs` yalnızca yerleşik Node.js modüllerini — `node:fs`, `node:path`, `node:child_process`, `node:url` — kullandığından ek `node_modules` bağlantısı gerekmemiştir.)

## 4. Çıkış Kodu

- **Çıkış kodu:** `0` (**PASS**)
- Süre: `12s`
- Worktree içinde üretilen/güncellenen 7 dosya: `public/admin-reports/{health,data-health,roots-audit,concepts-audit,translations-audit,pos-audit,dialect-audit}.json`

## 5. JSON Doğrulama ve Kriter Sonuçları

| Kriter | Ölçülen Değer | Sonuç |
|---|---|---|
| Geçerli JSON sayısı | **7 / 7** (`concepts-audit`, `data-health`, `dialect-audit`, `health`, `pos-audit`, `roots-audit`, `translations-audit`) | **PASS** |
| Veri Sağlığı V3 bloğu | `data-health.json` → `schemaVersion: "data-health-v2"`, `v3Governance.version: "v3"` | **PASS** |
| ADG kategorisi kontrolü | `byDialect` anahtarları: `['ALL', 'ADY', 'KBD', 'COMMON']`; 7 dosyanın tamamında `ADG` eşleşmesi **0** | **PASS** |
| `ALL = ADY + KBD + COMMON` | `9.292 + 33.242 + 6.195 = 48.729` (`ALL = 48.729`, `otherOrInvalidDialectCount = 0`) | **PASS** |
| Kanonik sayımlar | Lexeme: **48.729** · Kök: **4.673** · WordFamily: **7.950** · Aktif kavram: **17.855** | **PASS** |
| Mükerrer ID & kırık referanslar | `duplicateLexemeIds: 0`, `brokenRootRefs: 0`, `brokenWordFamilyRefs: 0`, `brokenConceptRefs: 0`, `brokenMorphemeRefs: 0`, `duplicateMorphemeIds: 0`, `invalidDerivationLinks: 0`, `totalStructuralErrors: 0` | **PASS** |
| Çeviri & POS denetimi | `trEmpty: 0`, `trCyrillic: 0`, `trArabic: 0`, `trEqualsEn: 0`, `enCyrillic: 0`, `enArabic: 0`, `ruLatinWords: 0`, `posEmpty: 0`, `invalidPos: 0`, `posMismatch: 0` (`enEmpty: 102`, `ruEmpty: 630`, `arEmpty: 1.880`) | **PASS** |
| Lehçe denetimi | `KBD: 33.242`, `ADY: 9.292`, `COMMON: 6.195`, `invalidDialect: 0`, `apazhevAdy: 0` | **PASS** |
| M3 canlı entegrasyon güvenliği | `v1FrozenCount: 373`, `v2Total: 387`, `v2Confirmed: 372`, `v2Proposed: 14`, `v2Hold: 1`, `v1V2DeltaCount: 14`, `liveIntegrationStatus: "NO-GO"`, `brokenDerivationMorphemeRefs: 0`, `inflectionHandlerAuditGuarded: true`, `v2BuilderWriteProtected: true` | **PASS** |

## 6. Ana Çalışma Ağacının Önceki / Sonraki Durumu

- **`git status -s`:** İşlem öncesi ve sonrası **birebir aynı 28 dosya** (12 modified/deleted, 16 untracked — `.gitignore`, `app/admin/*`, `public/admin-reports/*.json`, `public/data/linguistic/audit_log.jsonl`, `src/components/Footer.tsx`, `src/components/layout/UnifiedHeader.tsx`, `docs/MSD7_Review5_Karar_Eki.docx`, `docs/governance/reports/{GRAPH_001F_*,MORPHEME_*,TASK_MORPHEME_*}`). Hiçbirine dokunulmadı, stash/reset yapılmadı, commit'e alınmadı.
- **Ana çalışma ağacı `public/admin-reports/*.json` SHA-256 karşılaştırması (Önce == Sonra):**

| Dosya | SHA-256 (Önce = Sonra) | Durum |
|---|---|---|
| `health.json` | `A2F38771F9CCFE485E366EFC64E7838512E695B13BED6687C49A37DB6F8D1978` | **DEĞİŞMEDİ** |
| `roots-audit.json` | `2748141FBBEFD508B4C72339F91D9D390447E1EF0AD62BE93653AA95CFD4CC4E` | **DEĞİŞMEDİ** |
| `concepts-audit.json` | `31CBCC7BDF1AFD61592F2EF0D30F5DF291C94689FDD04B15CF4445CE7F561154` | **DEĞİŞMEDİ** |
| `translations-audit.json` | `7CB877C75C3181AFAC76F5C9C7C4F46F58F96EC9E59F5B96CF26BE9B6E2723A2` | **DEĞİŞMEDİ** |
| `pos-audit.json` | `DA461DAFB9813D15F2EFA4AD18C07F12C801D147C36C1B0D55F38A47964DEB3B` | **DEĞİŞMEDİ** |
| `dialect-audit.json` | `FA570A3574089AC7C33FF003DDD0E2923DA73718B45E9AD6D8A3D69646AF10E5` | **DEĞİŞMEDİ** |
| `data-health.json` | `3BEABE556E4095CB3B860E6A7FE5DDC67AA9363D94787733F85905A4966300CA` | **DEĞİŞMEDİ** |

## 7. Kullanıcının Tam Vitest Sonucu

Görev emrinde bildirilen ve yeniden çalıştırılmayan sonuç:

- Test dosyaları: **286 / 286 PASS**
- Testler: **1.631 / 1.631 PASS**
- Başarısızlık: **0**

## 8. Açık Kalan Gerçek Sorunlar ve Gözlemler

1. **Şema sürüm adı:** `data-health.json` üst düzey `schemaVersion` alanı `"data-health-v2"` iken gömülü `v3Governance.version` alanı `"v3"` değerindedir (veri tutarsızlığı değildir; yalnızca adlandırma notu).
2. **`adyEvidence031.available: false`:** İzole worktree içinde `storage/` dizini takip edilmediğinden `ady031` özeti bu koşuda `available: false` olarak raporlanmıştır.
3. **Mevcut izlenen bakım kalemleri (değiştirilmedi):**
   - `roots-audit.json`: `unusedRoots: 2`, `unusedWordFamilies: 1`, `rootIdMissing: 6.830`, `wordFamilyEmpty: 6.832`.
   - `concepts-audit.json`: `conceptFieldMismatch: 215`, `legacyConceptIdRecords: 3` (`wfDanglingConceptRefs: 0`).
   - `translations-audit.json`: `enEmpty: 102`, `ruEmpty: 630`, `arEmpty: 1.880`.
   - `pos-audit.json`: `formDuplicateGroups: 65` (`139` kayıt).
4. **Paralel oturum dosyaları:** Ana çalışma ağacındaki 28 kirli/takipsiz dosya bu görev kapsamında bırakılmıştır.

## 9. Sertifikalı Etiket Durumu

- **`v1.0.0-data-certified`:** `26757bbe3caf11bd5774400e226c9e9852c3a6ce` (**DEĞİŞTİRİLMEDİ**)
