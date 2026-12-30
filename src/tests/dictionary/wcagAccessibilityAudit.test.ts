import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

const read = (relPath: string) =>
  fs.readFileSync(path.resolve(process.cwd(), relPath), 'utf8');

describe('WCAG accessibility audit fixes and skill installation', () => {
  it('saves ts-wcag-accessibility-auditor skill with valid frontmatter', () => {
    const skill = read('.agents/skills/ts-wcag-accessibility-auditor/SKILL.md');
    expect(skill).toContain('name: ts-wcag-accessibility-auditor');
    expect(skill).toContain('description:');
    expect(skill).toContain('# ts-wcag-accessibility-auditor');
  });

  it('adds skip link and main-content target in app/layout.tsx', () => {
    const layout = read('app/layout.tsx');
    expect(layout).toContain('href="#main-content"');
    expect(layout).toContain('Ana içeriğe geç');
    expect(layout).toContain('<main id="main-content"');
    expect(layout).not.toContain('role="main"');
  });

  it('defines --ds-accent-fg contrast tokens and applies them on accent buttons', () => {
    const css = read('app/globals.css');
    expect(css).toMatch(/:root\s*\{[\s\S]*--ds-accent-fg:\s*#FFFFFF;/);
    expect(css).toMatch(/html\.dark\s*\{[\s\S]*--ds-accent-hover:\s*#2DD4BF;/);
    expect(css).toMatch(/html\.dark\s*\{[\s\S]*--ds-accent-fg:\s*#042F2E;/);
    expect(css).toMatch(/html\[data-contrast="high"\]\s*\{[\s\S]*--ds-accent-fg:\s*#FFFFFF;/);
    expect(css).toMatch(/html\.dark\[data-contrast="high"\]\s*\{[\s\S]*--ds-accent-fg:\s*#000000;/);

    for (const file of [
      'src/components/dictionary/DialectConverter.tsx',
      'src/components/dictionary/SozlukEkrani.tsx',
      'src/components/dictionary/SozlukWorkspaceShell.tsx',
      'src/components/dictionary/UnifiedSearchField.tsx',
    ]) {
      const content = read(file);
      expect(content).toContain('text-[var(--ds-accent-fg)]');
    }
  });

  it('fixes Ctrl+C hijack, focus-visible rings, target sizes, and active contrast in UnifiedHeader', () => {
    const header = read('src/components/layout/UnifiedHeader.tsx');

    expect(header).toContain("e.altKey && e.shiftKey && (e.key === 'c' || e.key === 'C')");
    expect(header).toContain("target.tagName === 'INPUT'");
    expect(header).toContain('target.isContentEditable');
    expect(header).toContain('(Alt + Shift + C)');
    expect(header).not.toContain('(Ctrl + C)');
    expect(header).not.toMatch(/if \(e\.key === 'c' \|\| e\.key === 'C'\)/);

    expect(header).toContain('focus-visible:ring-2');
    expect(header).toContain('min-h-8 min-w-8');
    expect(header).toContain('bg-amber-800 text-white');
    expect(header).toContain('bg-sky-700 text-white');
    expect(header).toContain('bg-purple-700 text-white');
    expect(header).toContain('bg-blue-700 text-white');
    expect(header).toContain('Alt + Shift + V');
    expect(header).not.toContain('bg-amber-500 text-white');
    expect(header).not.toContain('bg-amber-700 text-white');
    expect(header).not.toContain('bg-sky-500 text-white');
    expect(header).not.toContain('bg-purple-500 text-white');

    const css = read('app/globals.css');
    expect(css).toContain('html[data-cvd="on"]');
    expect(css).toContain('html.dark[data-cvd="on"]');

    const tercih = read('src/contexts/TercihContext.tsx');
    expect(tercih).toContain('colorBlind');
    expect(tercih).toContain('document.documentElement.dataset.cvd = colorBlind');
  });

  it('implements useDialogFocusTrap and wires it into KelimeDetayDrawer', () => {
    const hook = read('src/hooks/useDialogFocusTrap.ts');
    expect(hook).toContain('export function useDialogFocusTrap');
    expect(hook).toContain('previousFocusRef');
    expect(hook).toContain("event.key !== 'Tab'");
    expect(hook).toContain("event.key === 'Escape'");
    expect(hook).toContain('previousFocusRef.current?.focus()');

    const drawer = read('src/components/dictionary/KelimeDetayDrawer.tsx');
    expect(drawer).toContain("import { useDialogFocusTrap } from '@/hooks/useDialogFocusTrap';");
    expect(drawer).toContain('useDialogFocusTrap({');
    expect(drawer).toContain('containerRef: drawerRef');
    expect(drawer).toContain('initialFocusRef: kapatBtnRef');
  });

  it('remediates forms, accessible labels, semantic controls, and table scopes', () => {
    const oneri = read('app/sozluk/oneri/page.tsx');
    expect(oneri).toContain('<form');
    expect(oneri).toContain('id="oneri-form-error"');
    expect(oneri).toContain('aria-invalid={Boolean(error)');
    expect(oneri).toContain('aria-describedby={error ? "oneri-form-error" : undefined}');
    expect(oneri).toContain('type="submit"');
    expect(oneri).toContain('aria-live="polite"');

    const giris = read('app/admin/giris/page.tsx');
    expect(giris).toContain('id="admin-login-error"');
    expect(giris).toContain('aria-invalid={Boolean(error)}');
    expect(giris).toContain("aria-describedby={error ? 'admin-login-error' : undefined}");

    const kaynaklar = read('src/components/layout/Kaynaklar.tsx');
    expect(kaynaklar).toContain('aria-label="Kaynaklarda ara"');
    expect(kaynaklar).toContain('focus-visible:ring-2');

    const explorer = read('app/explorer/page.tsx');
    expect(explorer).toContain('aria-label="Kavram ve anlamsal ağda ara"');
    expect(explorer).toContain('bg-emerald-700');

    const kaydedilenler = read('app/kaydedilenler/page.tsx');
    expect(kaydedilenler).toContain('aria-label="Kaydedilen kelimelerde ara"');
    expect(kaydedilenler).toContain('aria-hidden="true"');

    const kavramlar = read('src/components/dictionary/KavramlarExplorer.tsx');
    expect(kavramlar).toContain('aria-label="Kavramlarda ara"');
    expect(kavramlar).toContain('aria-label="Kavram sıralama düzeni"');

    const csv = read('app/admin/curation/csv/page.tsx');
    expect(csv).toContain('aria-pressed={isActive}');
    expect(csv).toContain('aria-label="CSV veri alanı"');

    const moderasyon = read('app/admin/moderasyon/page.tsx');
    expect(moderasyon.match(/scope="col"/g)?.length).toBe(6);
  });

  it('prevents duplicate main landmark in app/page.tsx, traps focus in AdminShell, and exposes maskable manifest icons', () => {
    const page = read('app/page.tsx');
    expect(page).not.toContain('<main');
    expect(page).not.toContain('id="main-content"');

    const adminShell = read('app/admin/AdminShell.tsx');
    expect(adminShell).toContain('useDialogFocusTrap');
    expect(adminShell).toContain('bg-[var(--ds-bg)]');
    expect(adminShell).toContain('ref={drawerRef}');

    const manifest = read('app/manifest.ts');
    expect(manifest).toContain("purpose: 'any'");
    expect(manifest).toContain("purpose: 'maskable'");
  });
});
