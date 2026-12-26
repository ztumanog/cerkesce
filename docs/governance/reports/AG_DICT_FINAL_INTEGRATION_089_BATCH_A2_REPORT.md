# AG-DICT-FINAL-INTEGRATION-089 — Batch A2 Raporu (`AdminShell`)

**Tarih:** 2026-12-27  
**Commit SHA:** `143fe4c1143c53c177d298d640af2bc857b68aec`  
**Parent SHA:** `a4a9b01107f8933b51e8c270f7c7416658ef03ce`  
**Dosyalar:**
- `app/admin/{curation/CurationShell.tsx => AdminShell.tsx}` (`91%` rename)
- `app/admin/curation/layout.tsx` (silindi — çift shell önlendi)
- `app/admin/layout.tsx` (oluşturuldu — `AdminShell` sarmalayıcı)
- `src/tests/auth/AdminShell089.test.ts` (3 regresyon testi)

## Özet
- `CurationShell` bileşeni üst dizine `AdminShell` olarak taşındı ve `/admin/giris` bypass desteği (`pathname === '/admin/giris'`) ile tüm `/admin/*` rotalarında tekil layout hâline getirildi.
- `CurationSidebar`, `role="dialog"`, `aria-modal="true"` ve `Escape` kapatma davranışı korundu; `app/` ve `src/` içinde kırık `CurationShell` referansı yok.
- Doğrulama:
  - `src/tests/auth/AdminShell089.test.ts` + `src/tests/auth/AuthGuard.test.ts` → **2/2 dosya · 14/14 test PASS**
  - `npx tsc --noEmit` → **0 hata**
