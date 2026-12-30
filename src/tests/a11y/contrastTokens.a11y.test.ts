import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { RELATION_META_MAP } from '@/ui/components/discovery/relationMapper';

type Rgb = [number, number, number];
type CvdType = 'normal' | 'protanopia' | 'deuteranopia' | 'tritanopia';

// Viénot (1999) / Machado (2009) linear-sRGB simulation matrices for dichromacy
const CVD_MATRICES: Record<Exclude<CvdType, 'normal'>, number[][]> = {
  protanopia: [
    [0.152286, 1.052583, -0.204868],
    [0.114503, 0.786281, 0.099216],
    [-0.003882, -0.048116, 1.051998],
  ],
  deuteranopia: [
    [0.367322, 0.860646, -0.227968],
    [0.280085, 0.672501, 0.047413],
    [-0.01182, 0.04294, 0.968881],
  ],
  tritanopia: [
    [1.255528, -0.076749, -0.178779],
    [-0.078411, 0.930809, 0.147602],
    [0.004733, 0.691367, 0.3039],
  ],
};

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

function hexToLinearRgb(hex: string): Rgb {
  const clean = normalizeHex(hex).slice(1);
  const channels = [0, 2, 4].map((offset) => {
    const srgb = parseInt(clean.slice(offset, offset + 2), 16) / 255;
    return srgb <= 0.04045 ? srgb / 12.92 : Math.pow((srgb + 0.055) / 1.055, 2.4);
  });
  return [channels[0], channels[1], channels[2]];
}

function simulateCvd(rgb: Rgb, type: CvdType): Rgb {
  if (type === 'normal') return rgb;
  const m = CVD_MATRICES[type];
  return [
    Math.max(0, Math.min(1, m[0][0] * rgb[0] + m[0][1] * rgb[1] + m[0][2] * rgb[2])),
    Math.max(0, Math.min(1, m[1][0] * rgb[0] + m[1][1] * rgb[1] + m[1][2] * rgb[2])),
    Math.max(0, Math.min(1, m[2][0] * rgb[0] + m[2][1] * rgb[1] + m[2][2] * rgb[2])),
  ];
}

function luminance(rgb: Rgb): number {
  return 0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2];
}

function contrastRatio(fg: string, bg: string, cvd: CvdType = 'normal'): number {
  const l1 = luminance(simulateCvd(hexToLinearRgb(fg), cvd));
  const l2 = luminance(simulateCvd(hexToLinearRgb(bg), cvd));
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

const ALL_VISION_MODES: CvdType[] = ['normal', 'protanopia', 'deuteranopia', 'tritanopia'];

function expectMinContrastAllCvd(fg: string, bg: string, minRatio: number, label: string) {
  for (const mode of ALL_VISION_MODES) {
    const ratio = contrastRatio(fg, bg, mode);
    expect(ratio, `${label} (${fg} on ${bg}) under ${mode} was ${ratio.toFixed(2)}:1`).toBeGreaterThanOrEqual(minRatio);
  }
}

describe('WCAG 2.1 and Color Vision Deficiency (CVD) token contrast verification', () => {
  const css = fs.readFileSync(path.resolve(process.cwd(), 'app/globals.css'), 'utf8');
  const rootTokens = parseCssBlock(css, /:root\s*\{([^}]*)\}/);
  const darkTokens = { ...rootTokens, ...parseCssBlock(css, /html\.dark\s*\{([^}]*)\}/) };
  const cvdLightTokens = { ...rootTokens, ...parseCssBlock(css, /html\[data-cvd="on"\]\s*\{([^}]*)\}/) };
  const cvdDarkTokens = { ...darkTokens, ...parseCssBlock(css, /html\.dark\[data-cvd="on"\]\s*\{([^}]*)\}/) };
  const highLightTokens = {
    ...rootTokens,
    ...parseCssBlock(css, /html\[data-contrast="high"\]\s*\{([^}]*)\}/),
  };
  const highDarkTokens = {
    ...darkTokens,
    ...parseCssBlock(css, /html\.dark\[data-contrast="high"\]\s*\{([^}]*)\}/),
  };

  it('meets WCAG AA (4.5:1) under normal, protanopia, deuteranopia, and tritanopia in light :root', () => {
    expectMinContrastAllCvd(rootTokens['--ds-text'], rootTokens['--ds-bg'], 4.5, 'light text/bg');
    expectMinContrastAllCvd(rootTokens['--ds-text'], rootTokens['--ds-surface'], 4.5, 'light text/surface');
    expectMinContrastAllCvd(rootTokens['--ds-text-muted'], rootTokens['--ds-bg'], 4.5, 'light muted/bg');
    expectMinContrastAllCvd(rootTokens['--ds-text-muted'], rootTokens['--ds-surface-muted'], 4.5, 'light muted/surface-muted');
    expectMinContrastAllCvd(rootTokens['--ds-accent'], rootTokens['--ds-surface'], 4.5, 'light accent/surface');
    expectMinContrastAllCvd(rootTokens['--ds-accent-fg'], rootTokens['--ds-accent'], 4.5, 'light accent-fg/accent');
    expectMinContrastAllCvd(rootTokens['--ds-accent-fg'], rootTokens['--ds-accent-hover'], 4.5, 'light accent-fg/accent-hover');
    expectMinContrastAllCvd(rootTokens['--ds-footer-text'], rootTokens['--ds-footer-bg'], 4.5, 'footer text/bg');
    expectMinContrastAllCvd(rootTokens['--ds-footer-muted'], rootTokens['--ds-footer-bg'], 4.5, 'footer muted/bg');
  });

  it('meets WCAG AA (4.5:1) under all CVD modes in html.dark', () => {
    expectMinContrastAllCvd(darkTokens['--ds-text'], darkTokens['--ds-bg'], 4.5, 'dark text/bg');
    expectMinContrastAllCvd(darkTokens['--ds-text'], darkTokens['--ds-surface'], 4.5, 'dark text/surface');
    expectMinContrastAllCvd(darkTokens['--ds-text-muted'], darkTokens['--ds-surface'], 4.5, 'dark muted/surface');
    expectMinContrastAllCvd(darkTokens['--ds-accent'], darkTokens['--ds-surface'], 4.5, 'dark accent/surface');
    expectMinContrastAllCvd(darkTokens['--ds-accent-fg'], darkTokens['--ds-accent'], 4.5, 'dark accent-fg/accent');
    expectMinContrastAllCvd(darkTokens['--ds-accent-fg'], darkTokens['--ds-accent-hover'], 4.5, 'dark accent-fg/accent-hover');
  });

  it('meets WCAG AA (4.5:1) under all CVD modes for Okabe-Ito data-cvd="on" light and dark palettes', () => {
    expectMinContrastAllCvd(cvdLightTokens['--ds-accent'], cvdLightTokens['--ds-surface'], 4.5, 'cvd-light accent/surface');
    expectMinContrastAllCvd(cvdLightTokens['--ds-accent-fg'], cvdLightTokens['--ds-accent'], 4.5, 'cvd-light accent-fg/accent');
    expectMinContrastAllCvd(cvdLightTokens['--ds-cvd-ok'], cvdLightTokens['--ds-surface'], 4.5, 'cvd-light ok/surface');
    expectMinContrastAllCvd(cvdLightTokens['--ds-cvd-warn'], cvdLightTokens['--ds-surface'], 4.5, 'cvd-light warn/surface');
    expectMinContrastAllCvd(cvdLightTokens['--ds-cvd-danger'], cvdLightTokens['--ds-surface'], 4.5, 'cvd-light danger/surface');

    expectMinContrastAllCvd(cvdDarkTokens['--ds-accent'], cvdDarkTokens['--ds-surface'], 4.5, 'cvd-dark accent/surface');
    expectMinContrastAllCvd(cvdDarkTokens['--ds-accent-fg'], cvdDarkTokens['--ds-accent'], 4.5, 'cvd-dark accent-fg/accent');
    expectMinContrastAllCvd(cvdDarkTokens['--ds-cvd-ok'], cvdDarkTokens['--ds-surface'], 4.5, 'cvd-dark ok/surface');
    expectMinContrastAllCvd(cvdDarkTokens['--ds-cvd-warn'], cvdDarkTokens['--ds-surface'], 4.5, 'cvd-dark warn/surface');
    expectMinContrastAllCvd(cvdDarkTokens['--ds-cvd-danger'], cvdDarkTokens['--ds-surface'], 4.5, 'cvd-dark danger/surface');
  });

  it('meets WCAG AAA (7.0:1) for primary text in light and dark high-contrast modes', () => {
    expectMinContrastAllCvd(highLightTokens['--ds-text'], highLightTokens['--ds-bg'], 7.0, 'hc-light text/bg');
    expectMinContrastAllCvd(highLightTokens['--ds-text-muted'], highLightTokens['--ds-surface'], 7.0, 'hc-light muted/surface');
    expectMinContrastAllCvd(highLightTokens['--ds-accent-fg'], highLightTokens['--ds-accent'], 7.0, 'hc-light accent-fg/accent');

    expectMinContrastAllCvd(highDarkTokens['--ds-text'], highDarkTokens['--ds-bg'], 7.0, 'hc-dark text/bg');
    expectMinContrastAllCvd(highDarkTokens['--ds-text-muted'], highDarkTokens['--ds-surface'], 7.0, 'hc-dark muted/surface');
    expectMinContrastAllCvd(highDarkTokens['--ds-accent-fg'], highDarkTokens['--ds-accent'], 7.0, 'hc-dark accent-fg/accent');
  });

  it('meets WCAG AA (4.5:1) under all CVD modes on UnifiedHeader active toggle buttons', () => {
    const header = fs.readFileSync(
      path.resolve(process.cwd(), 'src/components/layout/UnifiedHeader.tsx'),
      'utf8'
    );
    expect(header).toContain('bg-amber-800 text-white');
    expect(header).toContain('bg-sky-700 text-white');
    expect(header).toContain('bg-purple-700 text-white');
    expect(header).toContain('bg-blue-700 text-white');

    expectMinContrastAllCvd('#FFFFFF', '#92400E', 4.5, 'UnifiedHeader amber-800');
    expectMinContrastAllCvd('#FFFFFF', '#0369A1', 4.5, 'UnifiedHeader sky-700');
    expectMinContrastAllCvd('#FFFFFF', '#7E22CE', 4.5, 'UnifiedHeader purple-700');
    expectMinContrastAllCvd('#FFFFFF', '#1D4ED8', 4.5, 'UnifiedHeader blue-700');
  });

  it('meets WCAG AA (4.5:1) under all CVD modes and provides non-color symbols for all 14 RELATION_META_MAP entries', () => {
    const entries = Object.entries(RELATION_META_MAP);
    expect(entries.length).toBe(14);
    for (const [key, meta] of entries) {
      expect(meta?.symbol, `${key} missing non-color symbol`).toBeTruthy();
      expectMinContrastAllCvd(meta!.color, meta!.bgColor, 4.5, `RELATION_META_MAP.${key}`);
    }
  });
});
