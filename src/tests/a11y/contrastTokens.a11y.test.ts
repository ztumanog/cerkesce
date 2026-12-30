import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

function parseCssBlock(css: string, selectorPattern: RegExp): Record<string, string> {
  const match = css.match(selectorPattern);
  if (!match || !match[1]) {
    throw new Error(`CSS block not found for pattern: ${selectorPattern}`);
  }
  const tokens: Record<string, string> = {};
  for (const line of match[1].matchAll(/(--[a-z0-9-]+)\s*:\s*(#[0-9a-fA-F]{3,6})\s*;/g)) {
    tokens[line[1]] = normalizeHex(line[2]);
  }
  return tokens;
}

function normalizeHex(hex: string): string {
  const clean = hex.trim().replace(/^#/, '');
  if (clean.length === 3) {
    return (
      '#' +
      clean
        .split('')
        .map((c) => c + c)
        .join('')
        .toUpperCase()
    );
  }
  return `#${clean.toUpperCase()}`;
}

function relativeLuminance(hex: string): number {
  const clean = normalizeHex(hex).slice(1);
  const channels = [0, 2, 4].map((offset) => {
    const srgb = parseInt(clean.slice(offset, offset + 2), 16) / 255;
    return srgb <= 0.03928 ? srgb / 12.92 : Math.pow((srgb + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2];
}

function contrastRatio(fg: string, bg: string): number {
  const l1 = relativeLuminance(fg);
  const l2 = relativeLuminance(bg);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

describe('WCAG 2.1 token and active control contrast ratios', () => {
  const css = fs.readFileSync(path.resolve(process.cwd(), 'app/globals.css'), 'utf8');
  const rootTokens = parseCssBlock(css, /:root\s*\{([^}]*)\}/);
  const darkTokens = { ...rootTokens, ...parseCssBlock(css, /html\.dark\s*\{([^}]*)\}/) };
  const highLightTokens = {
    ...rootTokens,
    ...parseCssBlock(css, /html\[data-contrast="high"\]\s*\{([^}]*)\}/),
  };
  const highDarkTokens = {
    ...darkTokens,
    ...parseCssBlock(css, /html\.dark\[data-contrast="high"\]\s*\{([^}]*)\}/),
  };

  it('meets WCAG AA (4.5:1) across light :root design tokens and footer', () => {
    expect(contrastRatio(rootTokens['--ds-text'], rootTokens['--ds-bg'])).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio(rootTokens['--ds-text'], rootTokens['--ds-surface'])).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio(rootTokens['--ds-text-muted'], rootTokens['--ds-bg'])).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio(rootTokens['--ds-text-muted'], rootTokens['--ds-surface'])).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio(rootTokens['--ds-text-muted'], rootTokens['--ds-surface-muted'])).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio(rootTokens['--ds-accent'], rootTokens['--ds-surface'])).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio(rootTokens['--ds-accent-fg'], rootTokens['--ds-accent'])).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio(rootTokens['--ds-accent-fg'], rootTokens['--ds-accent-hover'])).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio(rootTokens['--ds-footer-text'], rootTokens['--ds-footer-bg'])).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio(rootTokens['--ds-footer-muted'], rootTokens['--ds-footer-bg'])).toBeGreaterThanOrEqual(4.5);
  });

  it('meets WCAG AA (4.5:1) across html.dark design tokens', () => {
    expect(contrastRatio(darkTokens['--ds-text'], darkTokens['--ds-bg'])).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio(darkTokens['--ds-text'], darkTokens['--ds-surface'])).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio(darkTokens['--ds-text-muted'], darkTokens['--ds-bg'])).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio(darkTokens['--ds-text-muted'], darkTokens['--ds-surface'])).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio(darkTokens['--ds-text-muted'], darkTokens['--ds-surface-muted'])).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio(darkTokens['--ds-accent'], darkTokens['--ds-surface'])).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio(darkTokens['--ds-accent-fg'], darkTokens['--ds-accent'])).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio(darkTokens['--ds-accent-fg'], darkTokens['--ds-accent-hover'])).toBeGreaterThanOrEqual(4.5);
  });

  it('meets WCAG AAA (7.0:1) for primary text in light and dark high-contrast modes', () => {
    expect(contrastRatio(highLightTokens['--ds-text'], highLightTokens['--ds-bg'])).toBeGreaterThanOrEqual(7.0);
    expect(contrastRatio(highLightTokens['--ds-text-muted'], highLightTokens['--ds-surface'])).toBeGreaterThanOrEqual(7.0);
    expect(contrastRatio(highLightTokens['--ds-accent-fg'], highLightTokens['--ds-accent'])).toBeGreaterThanOrEqual(7.0);

    expect(contrastRatio(highDarkTokens['--ds-text'], highDarkTokens['--ds-bg'])).toBeGreaterThanOrEqual(7.0);
    expect(contrastRatio(highDarkTokens['--ds-text-muted'], highDarkTokens['--ds-surface'])).toBeGreaterThanOrEqual(7.0);
    expect(contrastRatio(highDarkTokens['--ds-accent-fg'], highDarkTokens['--ds-accent'])).toBeGreaterThanOrEqual(7.0);
  });

  it('meets WCAG AA (4.5:1) on UnifiedHeader active toggle button colors', () => {
    const header = fs.readFileSync(
      path.resolve(process.cwd(), 'src/components/layout/UnifiedHeader.tsx'),
      'utf8'
    );
    expect(header).toContain('bg-amber-700 text-white');
    expect(header).toContain('bg-sky-700 text-white');
    expect(header).toContain('bg-purple-700 text-white');

    // Tailwind CSS v4 standard 700-shade hex values on #FFFFFF
    expect(contrastRatio('#FFFFFF', '#B45309')).toBeGreaterThanOrEqual(4.5); // amber-700
    expect(contrastRatio('#FFFFFF', '#0369A1')).toBeGreaterThanOrEqual(4.5); // sky-700
    expect(contrastRatio('#FFFFFF', '#7E22CE')).toBeGreaterThanOrEqual(4.5); // purple-700
  });
});
