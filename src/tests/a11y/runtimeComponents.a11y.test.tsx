import React, { useRef, useState } from 'react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Theme } from '@radix-ui/themes';
import { runAxe } from './setup';

import UnifiedHeader from '@/components/layout/UnifiedHeader';
import { TercihProvider } from '@/contexts/TercihContext';
import { useDialogFocusTrap } from '@/hooks/useDialogFocusTrap';
import { UnifiedSearchField } from '@/components/dictionary/UnifiedSearchField';
import { FeaturedLexemeGrid } from '@/components/homepage/FeaturedLexemeGrid';
import GununKelimesiKart from '@/components/dictionary/GununKelimesiKart';
import { DialectFilter } from '@/components/dictionary/DialectFilter';
import { RelationFilterBar } from '@/ui/components/discovery/RelationFilterBar';
import { DiscoveryRelationType } from '@/domain/discovery/types/DiscoveryRelationType';
import KelimeOnerPage from '../../../app/sozluk/oneri/page';
import AdminGirisPage from '../../../app/admin/giris/page';
import type { GununKelimesi, HomepageFeaturedLexeme } from '@/types/dictionary';

const pushMock = vi.fn();
const refreshMock = vi.fn();

vi.mock('next/navigation', () => ({
  usePathname: () => '/sozluk',
  useRouter: () => ({ push: pushMock, replace: vi.fn(), back: vi.fn(), refresh: refreshMock }),
  useSearchParams: () => new URLSearchParams(),
}));

vi.mock('next/link', () => ({
  default: ({
    href,
    children,
    ...rest
  }: React.AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) => (
    <a href={href} {...rest}>
      {children}
    </a>
  ),
}));

vi.mock('next/image', () => ({
  default: ({
    src,
    alt,
    fill: _fill,
    priority: _priority,
    ...rest
  }: React.ImgHTMLAttributes<HTMLImageElement> & {
    src: string;
    alt: string;
    fill?: boolean;
    priority?: boolean;
  }) => {
    void _fill;
    void _priority;
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={src} alt={alt} {...rest} />;
  },
}));

vi.mock('sonner', () => ({
  toast: {
    success: vi.fn(),
    error: vi.fn(),
    info: vi.fn(),
  },
}));

function FocusTrapHarness() {
  const [open, setOpen] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useDialogFocusTrap({
    open,
    containerRef: dialogRef,
    initialFocusRef: closeRef,
    onClose: () => setOpen(false),
  });

  return (
    <div>
      <button type="button" onClick={() => setOpen(true)}>
        Çekmeceyi Aç
      </button>
      {open && (
        <div role="dialog" aria-modal="true" aria-labelledby="test-dialog-title">
          <div ref={dialogRef}>
            <h2 id="test-dialog-title">Test Detay</h2>
            <button ref={closeRef} type="button" onClick={() => setOpen(false)}>
              Kapat
            </button>
            <button type="button">Kopyala</button>
            <button type="button">Paylaş</button>
          </div>
        </div>
      )}
    </div>
  );
}

describe('Runtime vitest-axe, keyboard shortcuts, and focus-order verification', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    localStorage.clear();
    document.documentElement.className = '';
    delete document.documentElement.dataset.font;
    delete document.documentElement.dataset.line;
    delete document.documentElement.dataset.letter;
    delete document.documentElement.dataset.contrast;
    delete document.documentElement.dataset.cvd;
  });

  it('UnifiedHeader passes axe, keeps Ctrl+C free, supports Alt+Shift+C, and is keyboard navigable', async () => {
    const user = userEvent.setup();
    const { container } = render(
      <Theme>
        <TercihProvider>
          <UnifiedHeader />
        </TercihProvider>
      </Theme>
    );

    // Wait for mounted state
    const contrastBtn = await screen.findByRole('button', { name: /Kontrast modu/i });
    expect(await runAxe(container)).toHaveNoViolations();

    // Ctrl+C must NOT toggle contrast (preserve browser copy)
    fireEvent.keyDown(window, { key: 'c', ctrlKey: true });
    expect(document.documentElement.dataset.contrast).toBe('normal');
    expect(contrastBtn.getAttribute('aria-pressed')).toBe('false');

    // Alt+Shift+C toggles high contrast
    fireEvent.keyDown(window, { key: 'C', altKey: true, shiftKey: true });
    expect(document.documentElement.dataset.contrast).toBe('high');
    expect(contrastBtn.getAttribute('aria-pressed')).toBe('true');

    // Alt+Shift+V and button toggle Okabe-Ito color-blind safe mode (data-cvd)
    const cvdBtn = screen.getByRole('button', { name: /Renk körlüğü dostu palet/i });
    expect(cvdBtn.getAttribute('aria-pressed')).toBe('false');
    fireEvent.keyDown(window, { key: 'V', altKey: true, shiftKey: true });
    expect(document.documentElement.dataset.cvd).toBe('on');
    expect(cvdBtn.getAttribute('aria-pressed')).toBe('true');
    await user.click(cvdBtn);
    expect(document.documentElement.dataset.cvd).toBe('off');
    expect(cvdBtn.getAttribute('aria-pressed')).toBe('false');

    // Font size button updates dataset and aria-pressed
    const largeBtn = screen.getByRole('button', { name: 'Yazı boyutu: Büyük' });
    await user.click(largeBtn);
    expect(document.documentElement.dataset.font).toBe('lg');
    expect(largeBtn.getAttribute('aria-pressed')).toBe('true');

    // Sequential Tab traversal reaches brand link, nav items, and toolbar controls
    const brandLink = screen.getByRole('link', { name: 'Çerkesce Sözlük' });
    brandLink.focus();
    expect(document.activeElement).toBe(brandLink);
    await user.tab();
    expect(document.activeElement).toBe(screen.getByRole('button', { name: 'Sözlük menüsünü aç' }));
    await user.tab();
    expect(document.activeElement).toBe(screen.getByRole('link', { name: 'Morfoloji' }));
  });

  it('useDialogFocusTrap passes axe, cycles Tab/Shift+Tab inside dialog, and restores focus on Escape', async () => {
    const user = userEvent.setup();
    const { container } = render(<FocusTrapHarness />);

    const trigger = screen.getByRole('button', { name: 'Çekmeceyi Aç' });
    await user.click(trigger);

    const closeBtn = await screen.findByRole('button', { name: 'Kapat' });
    const copyBtn = screen.getByRole('button', { name: 'Kopyala' });
    const shareBtn = screen.getByRole('button', { name: 'Paylaş' });

    await waitFor(() => {
      expect(document.activeElement).toBe(closeBtn);
    });
    expect(await runAxe(container)).toHaveNoViolations();

    await user.tab();
    expect(document.activeElement).toBe(copyBtn);
    await user.tab();
    expect(document.activeElement).toBe(shareBtn);
    // Wrap from last back to first
    await user.tab();
    expect(document.activeElement).toBe(closeBtn);
    // Wrap backwards from first to last
    await user.tab({ shift: true });
    expect(document.activeElement).toBe(shareBtn);

    // Escape closes dialog and restores focus to trigger
    await user.keyboard('{Escape}');
    expect(screen.queryByRole('dialog')).toBeNull();
    expect(document.activeElement).toBe(trigger);
  });

  it('KelimeOnerPage passes axe initially and links validation errors with aria-invalid/aria-describedby', async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ proposals: [] }),
    });
    vi.stubGlobal('fetch', fetchMock);

    const user = userEvent.setup();
    const { container } = render(<KelimeOnerPage />);
    await waitFor(() => expect(fetchMock).toHaveBeenCalledTimes(1));

    expect(await runAxe(container)).toHaveNoViolations();

    await user.click(screen.getByRole('button', { name: /Öneriyi Gönder/i }));

    const alert = await screen.findByRole('alert');
    expect(alert.getAttribute('id')).toBe('oneri-form-error');
    expect(document.getElementById('oner-word')?.getAttribute('aria-invalid')).toBe('true');
    expect(document.getElementById('oner-word')?.getAttribute('aria-describedby')).toBe('oneri-form-error');
    expect(document.getElementById('oner-meaning')?.getAttribute('aria-invalid')).toBe('true');
    expect(document.getElementById('oner-author')?.getAttribute('aria-invalid')).toBe('true');

    expect(await runAxe(container)).toHaveNoViolations();
    vi.unstubAllGlobals();
  });

  it('AdminGirisPage passes axe initially and exposes login error via aria-invalid/aria-describedby', async () => {
    const fetchMock = vi.fn().mockImplementation(async (url: string) => {
      if (url === '/api/auth/session') {
        return { ok: true, json: async () => ({ authenticated: false }) };
      }
      return { ok: false, json: async () => ({ error: 'E-posta veya şifre hatalı' }) };
    });
    vi.stubGlobal('fetch', fetchMock);

    const user = userEvent.setup();
    const { container } = render(<AdminGirisPage />);
    await waitFor(() => expect(fetchMock).toHaveBeenCalledWith('/api/auth/session', { cache: 'no-store' }));

    expect(await runAxe(container)).toHaveNoViolations();

    await user.type(screen.getByLabelText('E-posta'), 'admin@cerkesce.org');
    await user.type(screen.getByLabelText('Şifre'), 'yanlis');
    await user.click(screen.getByRole('button', { name: /Giriş yap/i }));

    const alert = await screen.findByRole('alert');
    expect(alert.getAttribute('id')).toBe('admin-login-error');
    expect(document.getElementById('email')?.getAttribute('aria-invalid')).toBe('true');
    expect(document.getElementById('email')?.getAttribute('aria-describedby')).toBe('admin-login-error');
    expect(document.getElementById('password')?.getAttribute('aria-invalid')).toBe('true');
    expect(document.getElementById('password')?.getAttribute('aria-describedby')).toBe('admin-login-error');

    expect(await runAxe(container)).toHaveNoViolations();
    vi.unstubAllGlobals();
  });

  it('UnifiedSearchField, FeaturedLexemeGrid (keyboard Enter/Space), and GununKelimesiKart pass axe', async () => {
    const user = userEvent.setup();

    const searchRender = render(
      <UnifiedSearchField
        id="a11y-search"
        value=""
        onChange={() => {}}
        onSubmit={() => {}}
        ariaLabel="Sözlükte kelime ara"
        submitLabel="Ara"
        dialect="KBD"
        onDialectChange={() => {}}
        showScriptBar={false}
      />
    );
    expect(await runAxe(searchRender.container)).toHaveNoViolations();
    searchRender.unmount();

    const sampleItems: HomepageFeaturedLexeme[] = [
      {
        id: 'L-PSY',
        form: 'псы',
        dialect: 'COMMON',
        partOfSpeech: 'noun',
        posCategory: 'noun',
        tr: 'su',
        en: 'water',
        ipa: 'psə',
        latin: 'psy',
      },
    ];
    const onSelect = vi.fn();
    const gridRender = render(<FeaturedLexemeGrid items={sampleItems} onSelect={onSelect} />);
    expect(await runAxe(gridRender.container)).toHaveNoViolations();

    const card = screen.getByRole('button', { name: /псы — su/i });
    card.focus();
    await user.keyboard('{Enter}');
    await user.keyboard(' ');
    expect(onSelect).toHaveBeenCalledTimes(2);
    gridRender.unmount();

    const sampleDaily: GununKelimesi = {
      id: 'L-PSY',
      kelime: 'псы',
      anlam: 'su',
      lehce: 'Ortak',
      lehceKodu: 'COMMON',
      tarih: '2026-12-30',
      kaynak: 'Huvaj',
      ornekler: ['Псы къабзэ.'],
    };
    const dailyRender = render(
      <Theme>
        <GununKelimesiKart veri={sampleDaily} />
      </Theme>
    );
    expect(await runAxe(dailyRender.container)).toHaveNoViolations();
  });

  it('DialectFilter and RelationFilterBar pass axe and expose non-color indicators + aria-pressed', async () => {
    const dialectRender = render(
      <DialectFilter
        value="ADY"
        onChange={() => {}}
        counts={{ ALL: 10, ADY: 4, KBD: 6 }}
      />
    );
    expect(await runAxe(dialectRender.container)).toHaveNoViolations();
    const activeTab = screen.getByRole('tab', { name: /Batı/i });
    expect(activeTab.getAttribute('aria-selected')).toBe('true');
    expect(activeTab.textContent).toContain('✓');
    dialectRender.unmount();

    const relRender = render(
      <RelationFilterBar
        selectedTypes={[DiscoveryRelationType.ROOT, DiscoveryRelationType.SYNONYM]}
        onChange={() => {}}
      />
    );
    expect(await runAxe(relRender.container)).toHaveNoViolations();
    const rootBtn = screen.getByRole('button', { name: /Kök/i });
    const antonymBtn = screen.getByRole('button', { name: /Zıt Anlam/i });
    expect(rootBtn.getAttribute('aria-pressed')).toBe('true');
    expect(rootBtn.textContent).toContain('✓ ◆');
    expect(antonymBtn.getAttribute('aria-pressed')).toBe('false');
    expect(antonymBtn.textContent).toContain('≠');
  });
});
