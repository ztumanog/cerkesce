import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

const ROOT = process.cwd();

function collectSourceFiles(dir: string, acc: string[] = []): string[] {
  if (!fs.existsSync(dir)) return acc;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      collectSourceFiles(full, acc);
    } else if (/\.(ts|tsx|js|jsx|mjs|cjs)$/.test(entry.name)) {
      acc.push(full);
    }
  }
  return acc;
}

describe('AG-DICT-FINAL-INTEGRATION-089 (Batch A2) — Unified AdminShell layout', () => {
  it('1) app/admin/layout.tsx AdminShell kullanır ve eski curation/layout.tsx ile CurationShell.tsx kaldırılmıştır', () => {
    const adminLayoutPath = path.join(ROOT, 'app', 'admin', 'layout.tsx');
    const oldLayoutPath = path.join(ROOT, 'app', 'admin', 'curation', 'layout.tsx');
    const oldShellPath = path.join(ROOT, 'app', 'admin', 'curation', 'CurationShell.tsx');

    expect(fs.existsSync(adminLayoutPath)).toBe(true);
    expect(fs.existsSync(oldLayoutPath)).toBe(false);
    expect(fs.existsSync(oldShellPath)).toBe(false);

    const layoutSrc = fs.readFileSync(adminLayoutPath, 'utf8');
    expect(layoutSrc).toContain("import AdminShell from './AdminShell'");
    expect(layoutSrc).toContain('<AdminShell>{children}</AdminShell>');
  });

  it('2) AdminShell /admin/giris rotasını atlar, erişilebilir dialog + Escape ve CurationSidebar içerir', () => {
    const shellSrc = fs.readFileSync(path.join(ROOT, 'app', 'admin', 'AdminShell.tsx'), 'utf8');

    expect(shellSrc).toContain("const ADMIN_LOGIN_PATH = '/admin/giris';");
    expect(shellSrc).toContain('if (pathname === ADMIN_LOGIN_PATH)');
    expect(shellSrc).toContain('role="dialog"');
    expect(shellSrc).toContain('aria-modal="true"');
    expect(shellSrc).toContain('useDialogFocusTrap');
    const trapSrc = fs.readFileSync(path.join(ROOT, 'src', 'hooks', 'useDialogFocusTrap.ts'), 'utf8');
    expect(trapSrc).toContain("event.key === 'Escape'");
    expect(shellSrc).toContain("import CurationSidebar from './curation/CurationSidebar'");
    expect(shellSrc).toContain('<CurationSidebar />');
  });

  it('3) app/ ve src/ içinde CurationShell referansı kalmamıştır', () => {
    const files = [
      ...collectSourceFiles(path.join(ROOT, 'app')),
      ...collectSourceFiles(path.join(ROOT, 'src')),
    ];
    const dangling = files.filter((file) => {
      if (file.endsWith('AdminShell089.test.ts')) return false;
      const src = fs.readFileSync(file, 'utf8');
      return src.includes('CurationShell');
    });
    expect(dangling).toEqual([]);
  });
});
