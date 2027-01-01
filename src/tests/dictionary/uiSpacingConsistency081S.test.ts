import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

const ROOT = process.cwd();
const readSrc = (rel: string) => fs.readFileSync(path.join(ROOT, rel), 'utf-8');

describe('AG-DICT-UI-SPACING-CONSISTENCY-081S — Ortak ölçü, genişlik, yükseklik ve boşluk sistemi', () => {
  it('1) Merkezi CSS ölçü tokenları eksiksiz tanımlıdır', () => {
    const css = readSrc('app/globals.css');
    for (const token of [
      '--ds-max-w: 1120px;',
      '--ds-radius-card: 12px;',
      '--ds-pad-card: 24px;',
      '--ds-gap: 16px;',
      '--ds-h-search: 48px;',
      '--ds-h-btn: 40px;',
      '--ds-h-filter: 32px;',
      '--ds-h-badge: 24px;',
    ]) {
      expect(css).toContain(token);
    }
  });

  it('2) Başlık, arama, son aramalar, bilgi kartları ve footer aynı 1120px ana genişliğe hizalanır', () => {
    const shell = readSrc('src/components/dictionary/SozlukWorkspaceShell.tsx');
    const footer = readSrc('src/components/layout/Footer.tsx');
    const sozluk = readSrc('src/components/dictionary/SozlukEkrani.tsx');
    const history = readSrc('src/components/dictionary/AramaGecmisi.tsx');

    expect(shell).toContain('max-w-[var(--ds-max-w)]');
    expect(footer).toContain('max-w-[var(--ds-max-w)]');
    expect(sozluk).not.toContain('max-w-4xl');
    expect(sozluk).toContain('w-full min-w-0 overflow-hidden rounded-[var(--ds-radius-card)]');
    expect(history).toContain('w-full min-w-0 overflow-hidden rounded-[var(--ds-radius-card)]');
  });

  it('3) Arama (48px), birincil buton (40px), filtre (32px) ve küçük etiket (24px) standartları uygulanır', () => {
    const searchBox = readSrc('src/components/dictionary/SearchBox.tsx');
    const unified = readSrc('src/components/dictionary/UnifiedSearchField.tsx');
    const filter = readSrc('src/components/dictionary/FilterDropdown.tsx');
    const scriptBar = readSrc('src/components/dictionary/ScriptConverterBar.tsx');
    const sozluk = readSrc('src/components/dictionary/SozlukEkrani.tsx');
    const morph = readSrc('app/sozluk/morphology/page.tsx');
    const conv = readSrc('src/components/dictionary/DialectConverter.tsx');
    const multi = readSrc('src/components/homepage/MultilingualShowcase.tsx');
    const grid = readSrc('src/components/homepage/FeaturedLexemeGrid.tsx');
    const stats = readSrc('src/components/homepage/CorpusStatsBar.tsx');

    expect(searchBox).toContain('var(--ds-h-search)');
    expect(searchBox).toContain('var(--ds-h-btn)');
    expect(searchBox).toContain('var(--ds-h-filter)');
    expect(unified).toContain('h-[var(--ds-h-search)]');
    expect(unified).toContain('h-[var(--ds-h-btn)]');
    expect(filter).toContain('var(--ds-h-filter)');
    expect(scriptBar).toContain('h-[var(--ds-h-badge)]');
    expect(scriptBar).toContain('h-[var(--ds-h-filter)]');
    expect(sozluk).toContain('h-[var(--ds-h-filter)]');
    expect(morph).toContain('h-[var(--ds-h-search)]');
    expect(morph).toContain('h-[var(--ds-h-btn)]');
    expect(conv).toContain('h-[var(--ds-h-btn)]');
    expect(conv).toContain('h-[var(--ds-h-filter)]');
    expect(conv).toContain('h-[var(--ds-h-badge)]');

    for (const src of [multi, grid, stats]) {
      expect(src).toContain('rounded-[var(--ds-radius-card)]');
      expect(src).toContain('p-[var(--ds-pad-card)]');
      expect(src).toContain('gap-[var(--ds-gap)]');
      expect(src).toContain('overflow-hidden');
    }
    expect(multi).toContain('h-[var(--ds-h-badge)]');
    expect(multi).toContain('h-[var(--ds-h-filter)]');
    expect(grid).toContain('h-[var(--ds-h-badge)]');
    expect(grid).toContain('h-[var(--ds-h-filter)]');
  });

  it('4) Radix erişilebilirliği, satır-içi SmartKeyboard ve M3 NO-GO koruması bozulmamıştır', () => {
    const klavye = readSrc('src/components/features/AkilliKlavye.tsx');
    const shell = readSrc('src/components/dictionary/SozlukWorkspaceShell.tsx');
    const searchBox = readSrc('src/components/dictionary/SearchBox.tsx');

    expect(klavye).toContain('applyNativeElementValue');
    expect(klavye).toContain('onMouseDown={keepFocus}');
    expect(shell).not.toContain('RadixDropdownNav');
    expect(shell).toContain('RadixHelpDialog');
    expect(searchBox).toContain('RadixTooltip');

    for (const rel of [
      'src/components/homepage/MultilingualShowcase.tsx',
      'src/components/homepage/FeaturedLexemeGrid.tsx',
      'src/components/homepage/CorpusStatsBar.tsx',
      'src/components/dictionary/AramaGecmisi.tsx',
    ]) {
      expect(readSrc(rel)).not.toContain('morphemes_v2');
    }
  });
});
