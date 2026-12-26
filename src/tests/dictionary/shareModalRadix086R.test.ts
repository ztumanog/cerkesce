// @vitest-environment jsdom
import fs from 'node:fs';
import path from 'node:path';
import React, { act } from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

(globalThis as Record<string, unknown>).IS_REACT_ACT_ENVIRONMENT = true;

vi.mock('@/lib/paylasimGorseli', async () => {
  const actual = await vi.importActual<typeof import('@/lib/paylasimGorseli')>('@/lib/paylasimGorseli');
  return {
    ...actual,
    olusturPaylasimGorseli: vi.fn(async () => new Blob(['png'], { type: 'image/png' })),
  };
});

import PaylasimGorseliModal from '@/components/dictionary/PaylasimGorseliModal';

function readSrc(rel: string): string {
  return fs.readFileSync(path.join(process.cwd(), rel), 'utf8');
}

describe('AG-DICT-RADIX-COMPLIANCE-086R — PaylasimGorseliModal Radix Dialog ve Tailwind uyumu', () => {
  let container: HTMLDivElement;
  let root: Root;

  beforeEach(() => {
    container = document.createElement('div');
    document.body.appendChild(container);
    root = createRoot(container);
    if (!URL.createObjectURL) {
      URL.createObjectURL = vi.fn(() => 'blob:mock-share-preview');
    } else {
      vi.spyOn(URL, 'createObjectURL').mockReturnValue('blob:mock-share-preview');
    }
    if (!URL.revokeObjectURL) {
      URL.revokeObjectURL = vi.fn();
    } else {
      vi.spyOn(URL, 'revokeObjectURL').mockImplementation(() => {});
    }
  });

  afterEach(async () => {
    await act(async () => {
      root.unmount();
    });
    container.remove();
    vi.restoreAllMocks();
  });

  it('1) Statik korumalar: RadixDialog exportu, bozulmuş Tailwind sınıfı yok, kullanıcı tasarımı ve 085A accordion korunur', () => {
    const radixCode = readSrc('src/components/ui/radix.tsx');
    expect(radixCode).toContain('DialogPrimitive as RadixDialog');

    const modalCode = readSrc('src/components/dictionary/PaylasimGorseliModal.tsx');
    expect(modalCode).toContain("from '@/components/ui/radix'");
    expect(modalCode).toContain('<RadixDialog.Root');
    expect(modalCode).toContain('<RadixDialog.Portal>');
    expect(modalCode).toContain('<RadixDialog.Content');
    expect(modalCode).toContain('<RadixDialog.Close asChild>');
    expect(modalCode).toContain('from-sky-200');
    expect(modalCode).toContain('max-h-[92vh]');
    expect(modalCode).toContain('min-h-[44px]');
    expect(modalCode).toContain('min-w-[44px]');
    expect(modalCode).not.toMatch(/\b(?:max-h|min-h|min-w|max-w|w)-[\s"'`]/);

    const viewerCode = readSrc('src/components/dictionary/SourceEntryViewer.tsx');
    expect(viewerCode).toContain('RadixAccordionSection');
  });

  it('2) Radix Dialog açılır, Kare/Story formatları geçiş yapar, Kapat ve Escape onClose tetikler', async () => {
    const onClose = vi.fn();
    const kelime = {
      id: 'L-GUBZHYGE',
      kelime: 'губзыгъэ',
      anlam: 'akıllı, zeki, sağgörülü',
      lehce: 'Doğu (KBD)',
    };

    await act(async () => {
      root.render(
        React.createElement(PaylasimGorseliModal, {
          isOpen: true,
          onClose,
          kelime,
        }),
      );
    });

    const dialog = document.body.querySelector('[role="dialog"]') as HTMLElement | null;
    expect(dialog).not.toBeNull();
    expect(dialog?.getAttribute('aria-modal')).toBe('true');
    expect(dialog?.textContent).toContain('Paylaşım Görseli');

    const buttons = Array.from(dialog!.querySelectorAll('button'));
    const kareBtn = buttons.find((b) => b.textContent?.includes('Kare (1:1)'))!;
    const storyBtn = buttons.find((b) => b.textContent?.includes('Story (9:16)'))!;
    const closeBtn = dialog!.querySelector('button[aria-label="Kapat"]') as HTMLButtonElement;

    expect(kareBtn.getAttribute('aria-pressed')).toBe('true');
    expect(storyBtn.getAttribute('aria-pressed')).toBe('false');

    await act(async () => {
      storyBtn.click();
    });
    expect(kareBtn.getAttribute('aria-pressed')).toBe('false');
    expect(storyBtn.getAttribute('aria-pressed')).toBe('true');

    await act(async () => {
      dialog!.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    });
    expect(onClose).toHaveBeenCalledTimes(1);

    await act(async () => {
      closeBtn.click();
    });
    expect(onClose).toHaveBeenCalledTimes(2);
  });
});
