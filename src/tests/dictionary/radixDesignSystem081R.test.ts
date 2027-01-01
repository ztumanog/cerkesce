import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { convertDialectTextDetailed } from '@/lib/dialectConverter';
import { cyrillicToLatin, latinToCyrillic } from '@/lib/scriptConverter';

const ROOT = process.cwd();
const readSrc = (rel: string) => fs.readFileSync(path.join(ROOT, rel), 'utf-8');

describe('AG-DICT-RADIX-DESIGN-SYSTEM-081R — Radix UI, ortak tasarım değişkenleri ve koyu footer', () => {
  it('1) Merkezi tasarım değişkenleri (#FAF9F6/#FFFFFF/#292929 ve koyu footer #18191F/#F3F4F6/#AEB4BF) tanımlı ve kullanılır', () => {
    const css = readSrc('app/globals.css');
    expect(css).toContain('--ds-bg: #FAF9F6;');
    expect(css).toContain('--ds-surface: #FFFFFF;');
    expect(css).toContain('--ds-text: #292929;');
    expect(css).toContain('--ds-footer-bg: #18191F;');
    expect(css).toContain('--ds-footer-text: #F3F4F6;');
    expect(css).toContain('--ds-footer-muted: #AEB4BF;');
    expect(css).toContain('background-color: var(--ds-bg);');
    expect(css).toContain('color: var(--ds-text);');

    const shell = readSrc('src/components/dictionary/SozlukWorkspaceShell.tsx');
    expect(shell).toContain('var(--ds-bg)');
    expect(shell).toContain('var(--ds-surface)');
    expect(shell).toContain('var(--ds-text)');

    const footer = readSrc('src/components/layout/Footer.tsx');
    expect(footer).toContain('var(--ds-footer-bg)');
    expect(footer).toContain('var(--ds-footer-text)');
    expect(footer).toContain('var(--ds-footer-muted)');
  });

  it('2) ThemeSync TooltipProvider sarmalar ve merkezi Radix sarmalayıcıları collisionPadding içerir', () => {
    const themeSync = readSrc('src/components/ThemeSync.tsx');
    expect(themeSync).toContain('TooltipPrimitive.Provider');

    const radix = readSrc('src/components/ui/radix.tsx');
    for (const sym of [
      'export function RadixTooltip',
      'export function RadixHelpDialog',
      'export function RadixInfoPopover',
      'export function RadixSelect',
      'export function RadixSwitch',
      'export function RadixScrollArea',
      'export function RadixDropdownNav',
      'RadixTabs',
    ]) {
      expect(radix).toContain(sym);
    }
    expect(radix).toContain('collisionPadding={10}');
    expect(radix).toContain('aria-label="Pencereyi kapat"');
  });

  it('3) Sözlük, Morfoloji ve Dönüştürücü Radix bileşenlerini kullanır; SmartKeyboard ve ADY/KBD doğruluğu korunur', () => {
    const shell = readSrc('src/components/dictionary/SozlukWorkspaceShell.tsx');
    const scriptBar = readSrc('src/components/dictionary/ScriptConverterBar.tsx');
    const searchBox = readSrc('src/components/dictionary/SearchBox.tsx');
    const sozluk = readSrc('src/components/dictionary/SozlukEkrani.tsx');
    const morph = readSrc('app/sozluk/morphology/page.tsx');
    const conv = readSrc('src/components/dictionary/DialectConverter.tsx');
    const klavye = readSrc('src/components/features/AkilliKlavye.tsx');

    expect(shell).not.toContain('RadixDropdownNav');
    expect(shell).toContain('RadixHelpDialog');
    expect(scriptBar).toContain('RadixTooltip');
    expect(searchBox).toContain('RadixTooltip');
    expect(searchBox).toContain("e.key === 'Escape' && klavyeAcik");
    expect(sozluk).toContain('helpTitle="Sözlük Kullanım Rehberi"');
    expect(morph).toContain('RadixSelect');
    expect(morph).toContain('RadixSwitch');
    expect(morph).toContain('RadixTooltip');
    expect(conv).toContain('RadixScrollArea');
    expect(conv).toContain('RadixTooltip');

    // Akıllı klavye satır-içi ve imleç korumalı kalmalı
    expect(klavye).toContain('applyNativeElementValue');
    expect(klavye).toContain('onMouseDown={keepFocus}');

    // ADY/KBD dönüşüm ve ortografi ayrımı korunmalı
    expect(latinToCyrillic('shw', 'ADY')).toBe('шъ');
    expect(cyrillicToLatin('шъ', 'ADY')).toBe('shw');
    expect(latinToCyrillic('shch', 'KBD')).toBe('щ');
    expect(cyrillicToLatin('щ', 'KBD')).toBe('shch');
    expect(convertDialectTextDetailed('мафэ', 'W2E').output.length).toBeGreaterThan(0);
    expect(convertDialectTextDetailed('махуэ', 'E2W').output.length).toBeGreaterThan(0);
  });

  it('4) Koyu footer zorunlu metinleri, gerçek rotaları, teknik sınırlar ve M3 NO-GO korunur', () => {
    const footer = readSrc('src/components/layout/Footer.tsx');
    expect(footer).toContain('© 2026 Çerkesçe Sözlük ve Dil Korpusu');
    expect(footer).toContain('Proje Sahibi ve Tasarım:');
    expect(footer).toContain('Zeki Tuman');
    expect(footer).toContain('Geliştirme ve Katkı:');
    expect(footer).toContain('Yusuf Tuman');
    expect(footer).toContain('flex-col md:flex-row');
    expect(footer).toContain('href="/sozluk"');
    expect(footer).toContain('href="/sozluk/morphology"');
    expect(footer).toContain('href="/sozluk/converter"');
    expect(footer).toContain('href="/sozluk/alfabe"');
    expect(footer).not.toMatch(/facebook\.com|instagram\.com/i);
    expect(footer).toContain('https://play.google.com/store/apps/details?id=org.cerkesce.sozluk');
    expect(footer).not.toContain('/cerkesce-sozluk-v1.0.apk');

    const nextConfig = readSrc('next.config.ts');
    expect(nextConfig).not.toContain("output: 'export'");
    expect(nextConfig).toContain("output: 'standalone'");

    for (const rel of [
      'src/components/ui/radix.tsx',
      'src/components/dictionary/SozlukWorkspaceShell.tsx',
      'src/components/dictionary/ScriptConverterBar.tsx',
      'src/components/layout/Footer.tsx',
    ]) {
      expect(readSrc(rel)).not.toContain('morphemes_v2');
    }
  });

  it('5) ScriptConverterBar RadixTooltip butonları native disabled yerine aria-disabled ve onClick guard kullanır', () => {
    const scriptBar = readSrc('src/components/dictionary/ScriptConverterBar.tsx');
    expect(scriptBar).not.toMatch(/(?<!aria-)disabled=\{disabled\}/);
    expect(scriptBar.match(/aria-disabled=\{disabled\}/g)?.length).toBe(3);
    expect(scriptBar.match(/if \(disabled\) return;/g)?.length).toBe(3);
    expect(scriptBar).toContain('aria-disabled:opacity-45');
  });
});
