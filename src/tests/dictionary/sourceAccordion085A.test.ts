// @vitest-environment jsdom
import fs from 'node:fs';
import path from 'node:path';
import React, { act } from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { Theme } from '@radix-ui/themes';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { SourceEntryViewer } from '@/components/dictionary/SourceEntryViewer';
import type { ResolvedLexemeSource } from '@/lib/normalizers/lexemeProvenanceResolver';

(globalThis as Record<string, unknown>).IS_REACT_ACT_ENVIRONMENT = true;

function readSrc(rel: string): string {
  return fs.readFileSync(path.join(process.cwd(), rel), 'utf8');
}

const SAMPLE_SOURCES: ResolvedLexemeSource[] = [
  {
    key: 'aig',
    rawLabel: '0.Ady-Ady_AIG.json',
    title: 'Adığe Açıklamalı Sözlüğü',
    author: 'A. İ. G.',
    year: '2006',
    dialectLabel: 'Batı (ADY)',
    sourceLanguage: 'ady',
    targetLanguage: 'ady',
    file: '0.Ady-Ady_AIG.json',
    matched: true,
    sourceFamily: 'AIG',
    metadataStatus: 'COMPLETE',
    missingMetadataFields: [],
  },
  {
    key: 'apashev',
    rawLabel: '1.Ady-Ady_AP.json',
    title: 'Kabardeyce-Rusça Sözlük',
    author: 'M. L. Apaşev',
    year: '2008',
    dialectLabel: 'Doğu (KBD)',
    sourceLanguage: 'kbd',
    targetLanguage: 'ru',
    file: '1.Ady-Ady_AP.json',
    matched: true,
    sourceFamily: 'APASHEV',
    metadataStatus: 'COMPLETE',
    missingMetadataFields: [],
  },
  {
    key: 'ziwar-invalid-year',
    rawLabel: '16.Kbd-En-Ziwar.json',
    title: 'Ziwar Sözlüğü (0000)',
    author: 'Ziwar',
    year: '0000',
    dialectLabel: 'Doğu (KBD)',
    sourceLanguage: 'kbd',
    targetLanguage: 'en',
    file: '16.Kbd-En-Ziwar.json',
    matched: true,
    sourceFamily: 'ZIWAR',
    metadataStatus: 'REVIEW',
    missingMetadataFields: ['year'],
  },
];

describe('AG-DICT-SOURCE-ACCORDION-085A — Radix UI Accordion regression tests', () => {
  let container: HTMLDivElement;
  let root: Root;

  beforeEach(() => {
    container = document.createElement('div');
    document.body.appendChild(container);
    root = createRoot(container);
  });

  afterEach(async () => {
    await act(async () => {
      root.unmount();
    });
    container.remove();
  });

  async function renderViewer(word = 'псынэ', attestationCount = 5) {
    await act(async () => {
      root.render(
        React.createElement(
          Theme,
          null,
          React.createElement(SourceEntryViewer, {
            word,
            resolvedSources: SAMPLE_SOURCES,
            attestationCount,
            sectionTitle: 'Sözlük Tanıklıkları',
          }),
        ),
      );
    });
  }

  it('1-2) Varsayılan durum kapalıdır ve başlıkta gerçek kaynak ile tanıklık sayıları gösterilir', async () => {
    await renderViewer('псынэ', 5);

    const trigger = container.querySelector('button[aria-expanded]') as HTMLButtonElement | null;
    expect(trigger).not.toBeNull();
    expect(trigger?.getAttribute('aria-expanded')).toBe('false');
    expect(trigger?.getAttribute('data-state')).toBe('closed');
    expect(trigger?.textContent).toContain('Sözlük Tanıklıkları');
    expect(trigger?.textContent).toContain('3 kaynak sözlük');
    expect(trigger?.textContent).toContain('5 tanıklık');

    // Kaynak satırları kapalıyken görünür olmamalı
    expect(container.textContent).not.toContain('Kabardeyce-Rusça Sözlük');
    expect(container.textContent).not.toContain('M. L. Apaşev');
  });

  it('3-4) Tıklanınca tüm kaynaklar açılır, tekrar tıklanınca kapanır', async () => {
    await renderViewer('псынэ', 5);

    const trigger = container.querySelector('button[aria-expanded]') as HTMLButtonElement;
    await act(async () => {
      trigger.click();
    });

    expect(trigger.getAttribute('aria-expanded')).toBe('true');
    expect(trigger.getAttribute('data-state')).toBe('open');
    expect(container.textContent).toContain('Adığe Açıklamalı Sözlüğü');
    expect(container.textContent).toContain('A. İ. G.');
    expect(container.textContent).toContain('2006');
    expect(container.textContent).toContain('Batı (ADY)');
    expect(container.textContent).toContain('Kabardeyce-Rusça Sözlük');
    expect(container.textContent).toContain('M. L. Apaşev');
    expect(container.textContent).toContain('2008');
    expect(container.textContent).toContain('Doğu (KBD)');

    // Tekrar tıklanınca kapanmalı
    await act(async () => {
      trigger.click();
    });

    expect(trigger.getAttribute('aria-expanded')).toBe('false');
    expect(trigger.getAttribute('data-state')).toBe('closed');
    expect(container.textContent).not.toContain('Kabardeyce-Rusça Sözlük');
  });

  it('5-6) Geçerli yıllar korunur, 0000 gibi geçersiz yıllar kesinlikle gösterilmez', async () => {
    await renderViewer('псынэ', 5);

    const trigger = container.querySelector('button[aria-expanded]') as HTMLButtonElement;
    await act(async () => {
      trigger.click();
    });

    expect(container.textContent).toContain('(2006)');
    expect(container.textContent).toContain('(2008)');
    expect(container.textContent).toContain('Ziwar Sözlüğü');
    expect(container.textContent).not.toContain('0000');
  });

  it('7) Klavye ve ekran okuyucu erişilebilirliği: header/trigger/region ARIA bağlantıları mevcuttur', async () => {
    await renderViewer('псынэ', 5);

    const trigger = container.querySelector('button[aria-expanded]') as HTMLButtonElement;
    expect(trigger.tagName).toBe('BUTTON');
    expect(trigger.parentElement?.tagName).toBe('H3');

    await act(async () => {
      trigger.click();
    });

    const controlsId = trigger.getAttribute('aria-controls');
    expect(controlsId).toBeTruthy();

    const region = container.querySelector(`#${CSS.escape(controlsId!)}`);
    expect(region).not.toBeNull();
    expect(region?.getAttribute('role')).toBe('region');
    expect(region?.getAttribute('aria-labelledby')).toBe(trigger.id);
    expect(region?.getAttribute('data-state')).toBe('open');
  });

  it('8) Kelime değiştiğinde açık accordion yeniden varsayılan kapalı duruma döner', async () => {
    await renderViewer('псынэ', 5);

    const trigger = container.querySelector('button[aria-expanded]') as HTMLButtonElement;
    await act(async () => {
      trigger.click();
    });
    expect(trigger.getAttribute('aria-expanded')).toBe('true');

    await renderViewer('псэ', 3);
    const updatedTrigger = container.querySelector('button[aria-expanded]') as HTMLButtonElement;
    expect(updatedTrigger.getAttribute('aria-expanded')).toBe('false');
    expect(updatedTrigger.getAttribute('data-state')).toBe('closed');
  });

  it('9-10) Statik korumalar: Radix Accordion kullanımı, mobil taşma önlemi ve dört dilli alanların korunması', () => {
    const radixCode = readSrc('src/components/ui/radix.tsx');
    expect(radixCode).toContain('@radix-ui/react-accordion');
    expect(radixCode).toContain('RadixAccordionSection');
    expect(radixCode).toContain('collapsible');

    const viewerCode = readSrc('src/components/dictionary/SourceEntryViewer.tsx');
    expect(viewerCode).toContain('RadixAccordionSection');
    expect(viewerCode).toContain('defaultOpen = false');
    expect(viewerCode).toContain('min-w-0');
    expect(viewerCode).toContain('overflow-hidden');
    expect(viewerCode).toContain('break-words');

    const drawerCode = readSrc('src/components/dictionary/KelimeDetayDrawer.tsx');
    expect(drawerCode).toContain('lexemeLangCards');
    expect(drawerCode).toContain('<SourceEntryViewer');
    expect(drawerCode).toContain('sectionTitle="Sözlük Tanıklıkları"');
  });
});
