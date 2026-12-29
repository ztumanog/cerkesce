import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

const read = (relPath: string) =>
  fs.readFileSync(path.resolve(process.cwd(), relPath), 'utf8');

describe('Dark mode and accessibility propagation across UnifiedHeader and page surfaces', () => {
  it('defines html.dark and high-contrast --ds-* overrides in app/globals.css while keeping light :root tokens', () => {
    const css = read('app/globals.css');

    // Light :root tokens stay intact
    expect(css).toContain('--ds-bg: #FAF9F6;');
    expect(css).toContain('--ds-surface: #FFFFFF;');
    expect(css).toContain('--ds-text: #292929;');

    // Dark mode overrides for --ds-* tokens
    expect(css).toMatch(/html\.dark\s*\{[\s\S]*--ds-bg:\s*#0B1120;/);
    expect(css).toMatch(/html\.dark\s*\{[\s\S]*--ds-surface:\s*#111827;/);
    expect(css).toMatch(/html\.dark\s*\{[\s\S]*--ds-text:\s*#F1F5F9;/);
    expect(css).toMatch(/html\.dark\s*\{[\s\S]*--ds-border:\s*#334155;/);

    // High contrast overrides for light and dark themes
    expect(css).toMatch(/html\[data-contrast="high"\]\s*\{[\s\S]*--ds-bg:\s*#FFFFFF;/);
    expect(css).toMatch(/html\[data-contrast="high"\]\s*\{[\s\S]*--ds-border:\s*#000000;/);
    expect(css).toMatch(/html\.dark\[data-contrast="high"\]\s*\{[\s\S]*--ds-bg:\s*#000000;/);
    expect(css).toMatch(/html\.dark\[data-contrast="high"\]\s*\{[\s\S]*--ds-border:\s*#FFFFFF;/);
    expect(css).toMatch(/html\[data-contrast="high"\]\s*\*\s*\{[\s\S]*border-color:\s*var\(--ds-border\)\s*!important;/);

    // Root rem scaling without double-scaling body
    expect(css).toMatch(/html\s*\{[\s\S]*font-size:\s*calc\(16px\s*\*\s*var\(--font-scale\)\);/);
    expect(css).toMatch(/body\s*\{[\s\S]*font-size:\s*1rem;/);

    // Radix Theme container inherits --ds-* tokens
    expect(css).toMatch(/\.radix-themes\s*\{[\s\S]*background-color:\s*var\(--ds-bg\);[\s\S]*color:\s*var\(--ds-text\);/);

    // Line-height and letter-spacing propagate inside main past Tailwind utilities
    expect(css).toContain('html[data-line="tight"] main');
    expect(css).toContain('html[data-line="loose"] main');
    expect(css).toContain('line-height: var(--line-height) !important;');
    expect(css).toContain('html[data-letter="wide"] main');
    expect(css).toContain('letter-spacing: var(--letter-spacing) !important;');
  });

  it('binds RootLayout body to central --ds-bg and --ds-text tokens', () => {
    const layout = read('app/layout.tsx');
    expect(layout).toContain('bg-[var(--ds-bg)]');
    expect(layout).toContain('text-[var(--ds-text)]');
  });

  it('guards TercihContext persistence until initial localStorage hydration finishes', () => {
    const ctx = read('src/contexts/TercihContext.tsx');
    expect(ctx).toContain('const [hydrated, setHydrated] = useState(false);');
    expect(ctx).toContain('setHydrated(true);');
    expect(ctx).toContain('if (!hydrated) return;');
  });

  it('aligns UnifiedHeader with --ds-* tokens, brand subtitle, progressive font buttons, and accessible controls', () => {
    const header = read('src/components/layout/UnifiedHeader.tsx');

    expect(header).toContain('max-w-[var(--ds-max-w)]');
    expect(header).toContain('bg-[var(--ds-surface)]/90');
    expect(header).toContain('border-[var(--ds-border)]');
    expect(header).toContain('Адыгэ Псэлъалъэ');
    expect(header).not.toContain('Адыгэбзэ Псалъалъэ');

    // Progressive font size buttons
    expect(header).toContain("cls: 'text-[10px]'");
    expect(header).toContain("cls: 'text-xs'");
    expect(header).toContain("cls: 'text-sm'");
    expect(header).toContain("cls: 'text-base'");

    // Accessible labels and dark-readable options
    expect(header).toContain('aria-pressed={font === size}');
    expect(header).toContain('aria-label="Satır aralığı"');
    expect(header).toContain('className="bg-[var(--ds-surface)] text-[var(--ds-text)]"');
    expect(header).toContain("aria-pressed={letter === 'wide'}");
    expect(header).toContain("aria-pressed={contrast === 'high'}");
    expect(header).toContain("aria-pressed={theme === 'dark'}");
  });

  it('provides dark-mode surface overrides throughout GununKelimesiKart', () => {
    const card = read('src/components/dictionary/GununKelimesiKart.tsx');

    expect(card).toContain('dark:from-[#161B30]');
    expect(card).toContain('dark:border-indigo-800/60');
    expect(card).toContain('dark:bg-slate-900/75');
    expect(card).toContain('dark:bg-slate-900/85');
    expect(card).toContain('dark:text-indigo-200');
    expect(card).toContain('dark:bg-amber-950/60');
    expect(card).toContain('dark:bg-sky-950/60');
    expect(card).toContain('dark:bg-emerald-950/60');
    expect(card).toContain('dark:bg-rose-950/40');
    expect(card).toContain('dark:bg-slate-900 dark:text-rose-200');
  });
});
