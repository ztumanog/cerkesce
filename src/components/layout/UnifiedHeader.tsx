'use client';

/**
 * BİRLEŞİK ÜST ÇUBUK (Parti 2-C).
 * Eski Navbar (menü) + eski Header (erişilebilirlik kontrolleri) tek bileşende birleşti.
 * - Sol: logo + başlık
 * - Orta: menü (Sözlük ▾ · Morfoloji · Converter; Yönetim yalnızca /admin sayfalarında)
 * - Sağ: erişilebilirlik (yazı boyutu, satır aralığı, harf aralığı, kontrast,
 *        favoriler, tema düğmesi)
 * Tema değiştirme yalnızca useTheme hook'u üzerinden (Parti 3-B).
 */

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import * as DropdownMenu from '@radix-ui/react-dropdown-menu';
import { Star } from 'lucide-react';
import { useTercih } from '@/contexts/TercihContext';
import { useTheme } from '@/hooks/useTheme';

export default function UnifiedHeader() {
  const pathname = usePathname();
  const [mounted, setMounted] = useState(false);
  const { font, setFont, line, setLine, letter, setLetter, contrast, setContrast, colorBlind, setColorBlind } = useTercih();
  const { theme, toggleTheme, ready: themeReady } = useTheme();

  // Sözlük dropdown'u: hover köprüsü (Portal + onMouseLeave titremesi çözümü,
  // eski Navbar'dan korundu — 160ms gecikmeli kapanma)
  const [open, setOpen] = useState(false);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const handleEnter = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setOpen(true);
  };
  const handleLeave = () => {
    closeTimerRef.current = setTimeout(() => setOpen(false), 160);
  };

  useEffect(() => {
    setMounted(true);
  }, []);

  // Klavye kısayolları: Ctrl+= büyüt, Ctrl=- küçült, Ctrl+0 sıfırla, Alt+Shift+C kontrast, Alt+Shift+V renk körlüğü dostu palet
  // (Ctrl+C / Cmd+C tarayıcı kopyalama kısayoluna ayrılır; metin alanlarında tetiklenmez.)
  useEffect(() => {
    if (!mounted) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }
      if (e.altKey && e.shiftKey && (e.key === 'c' || e.key === 'C')) {
        e.preventDefault();
        setContrast(contrast === 'high' ? 'normal' : 'high');
        return;
      }
      if (e.altKey && e.shiftKey && (e.key === 'v' || e.key === 'V')) {
        e.preventDefault();
        setColorBlind(colorBlind === 'on' ? 'off' : 'on');
        return;
      }
      if (!e.ctrlKey && !e.metaKey) return;
      const fontSizes: Array<'sm' | 'md' | 'lg' | 'xl'> = ['sm', 'md', 'lg', 'xl'];
      if (e.key === '=' || e.key === '+') {
        e.preventDefault();
        const idx = fontSizes.indexOf(font);
        setFont(fontSizes[Math.min(idx + 1, 3)]);
      }
      if (e.key === '-') {
        e.preventDefault();
        const idx = fontSizes.indexOf(font);
        setFont(fontSizes[Math.max(idx - 1, 0)]);
      }
      if (e.key === '0') {
        e.preventDefault();
        setFont('md');
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [font, contrast, colorBlind, mounted, setFont, setContrast, setColorBlind]);

  const isSozlukGroup =
    pathname === '/sozluk' ||
    [
      '/sozluk/alfabe',
      '/sozluk/favoriler',
      '/sozluk/family',
      '/sozluk/oneri',
      '/sozluk/root',
      '/kavramlar',
      '/kavram',
      '/concepts',
      '/explorer',
      '/dialect-search',
      '/lexeme',
      '/favoriler',
    ].some((route) => pathname === route || pathname?.startsWith(`${route}/`));

  const topLink =
    'px-2.5 py-1.5 rounded-lg select-none transition-colors text-[var(--ds-text)] hover:text-emerald-600 dark:hover:text-emerald-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ds-accent)] focus-visible:ring-offset-1';
  const activeLink = 'text-[var(--ds-accent)] font-bold underline underline-offset-4 decoration-2';
  const itemCls =
    'flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-[var(--ds-text)] transition-colors hover:bg-[var(--ds-surface-muted)] hover:text-emerald-600 dark:hover:text-emerald-400 focus:bg-[var(--ds-surface-muted)] focus:text-emerald-600 dark:focus:text-emerald-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ds-accent)] focus-visible:ring-offset-1';

  if (!mounted) {
    // İskelet yükleme durumu (eski Header'dan korundu)
    return (
      <header className="border-b border-[var(--ds-border)] px-3 py-2.5 sm:px-8 sm:py-4 bg-[var(--ds-surface)]/90 backdrop-blur-md relative z-10">
        <div className="max-w-[var(--ds-max-w)] mx-auto flex flex-wrap items-center justify-between gap-2 sm:gap-4">
          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            <div className="relative h-9 w-9 sm:h-11 sm:w-11 flex items-center justify-center rounded-lg sm:rounded-xl overflow-hidden shrink-0 border border-[var(--ds-border)] bg-[var(--ds-surface-muted)]">
              <div className="w-full h-full bg-[var(--ds-border)] animate-pulse" />
            </div>
            <div className="min-w-0">
              <div className="h-5 w-32 bg-[var(--ds-border)] rounded animate-pulse" />
            </div>
          </div>
          <div className="h-10 w-36 sm:w-48 bg-[var(--ds-border)] rounded animate-pulse" />
        </div>
      </header>
    );
  }

  return (
    <header className="border-b border-[var(--ds-border)] px-3 py-2.5 sm:px-8 sm:py-4 bg-[var(--ds-surface)]/90 backdrop-blur-md relative z-10 transition-colors duration-300">
      <div className="max-w-[var(--ds-max-w)] mx-auto flex flex-wrap items-center justify-between gap-2 sm:gap-4">
        {/* SOL: logo + başlık */}
        <div className="flex items-center gap-2 sm:gap-3 min-w-0">
          <div className="relative h-9 w-9 sm:h-11 sm:w-11 flex items-center justify-center rounded-lg sm:rounded-xl overflow-hidden shrink-0 border border-[var(--ds-border)] bg-[var(--ds-surface-muted)] transition-colors duration-300">
            <Image
              src="/icons/icon-192.png"
              alt="Çerkesce Sözlük Logosu"
              fill
              sizes="(min-width: 640px) 44px, 36px"
              className="object-cover"
              priority
              onError={(e) => {
                const img = e.target as HTMLImageElement;
                img.style.display = 'none';
                const parent = img.parentElement;
                if (parent) parent.textContent = '📚';
              }}
            />
          </div>
          <div className="min-w-0">
            <Link
              href="/sozluk"
              className="text-base sm:text-lg font-bold text-[var(--ds-text)] leading-tight truncate transition-colors duration-300 hover:text-emerald-600 dark:hover:text-emerald-400"
              title="Çerkesce Sözlük"
            >
              Çerkesce Sözlük
            </Link>
            <p className="hidden sm:block text-xs text-[var(--ds-text-muted)] transition-colors duration-300">
              Адыгэ Псэлъалъэ
            </p>
          </div>
        </div>

        {/* ORTA: menü (eski Navbar'dan) */}
        <nav className="flex flex-wrap items-center gap-0.5 sm:gap-2 text-sm font-medium order-3 sm:order-2 w-full sm:w-auto">
          <div onMouseEnter={handleEnter} onMouseLeave={handleLeave}>
            <DropdownMenu.Root modal={false} open={open} onOpenChange={setOpen}>
              <DropdownMenu.Trigger asChild>
                <button
                  type="button"
                  aria-label="Sözlük menüsünü aç"
                  className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 select-none transition-colors hover:bg-[var(--ds-surface-muted)] hover:text-emerald-600 dark:hover:text-emerald-400 text-[var(--ds-text)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ds-accent)] focus-visible:ring-offset-1 ${
                    isSozlukGroup ? 'bg-[var(--ds-surface-muted)] text-[var(--ds-accent)] font-bold underline underline-offset-4 decoration-2' : ''
                  }`}
                >
                  <span>Sözlük</span>
                  <span aria-hidden="true">▾</span>
                </button>
              </DropdownMenu.Trigger>
              <DropdownMenu.Portal>
                <DropdownMenu.Content
                  align="start"
                  sideOffset={6}
                  onMouseEnter={handleEnter}
                  onMouseLeave={handleLeave}
                  onCloseAutoFocus={(e) => e.preventDefault()}
                  className="z-50 min-w-56 rounded-xl border border-[var(--ds-border)] bg-[var(--ds-surface)] p-1.5 text-sm text-[var(--ds-text)] shadow-xl shadow-black/10 dark:shadow-black/40"
                >
                  <DropdownMenu.Group>
                    <DropdownMenu.Label className="px-3 pt-2 pb-1 text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                      Ara
                    </DropdownMenu.Label>
                    <DropdownMenu.Item asChild onSelect={() => setOpen(false)}>
                      <Link href="/sozluk" className={itemCls}>Sözlük Arama</Link>
                    </DropdownMenu.Item>
                    <DropdownMenu.Item asChild onSelect={() => setOpen(false)}>
                      <Link href="/dialect-search" className={itemCls}>Lehçeler Arası Arama</Link>
                    </DropdownMenu.Item>
                  </DropdownMenu.Group>
                  <DropdownMenu.Separator className="my-1 h-px bg-[var(--ds-border)]" />
                  <DropdownMenu.Group>
                    <DropdownMenu.Label className="px-3 pt-2 pb-1 text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                      Keşfet
                    </DropdownMenu.Label>
                    <DropdownMenu.Item asChild onSelect={() => setOpen(false)}>
                      <Link href="/kavramlar" className={itemCls}>Kavramlar</Link>
                    </DropdownMenu.Item>
                    <DropdownMenu.Item asChild onSelect={() => setOpen(false)}>
                      <Link href="/sozluk/family" className={itemCls}>Kelime Aileleri</Link>
                    </DropdownMenu.Item>
                    <DropdownMenu.Item asChild onSelect={() => setOpen(false)}>
                      <Link href="/explorer" className={itemCls}>Kavram Ağı</Link>
                    </DropdownMenu.Item>
                  </DropdownMenu.Group>
                  <DropdownMenu.Separator className="my-1 h-px bg-[var(--ds-border)]" />
                  <DropdownMenu.Group>
                    <DropdownMenu.Label className="px-3 pt-2 pb-1 text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                      Öğrenme
                    </DropdownMenu.Label>
                    <DropdownMenu.Item asChild onSelect={() => setOpen(false)}>
                      <Link href="/sozluk/alfabe" className={itemCls}>Alfabe &amp; Sesletim</Link>
                    </DropdownMenu.Item>
                  </DropdownMenu.Group>
                  <DropdownMenu.Separator className="my-1 h-px bg-[var(--ds-border)]" />
                  <DropdownMenu.Group>
                    <DropdownMenu.Label className="px-3 pt-2 pb-1 text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                      Kişisel ve Katkı
                    </DropdownMenu.Label>
                    <DropdownMenu.Item asChild onSelect={() => setOpen(false)}>
                      <Link href="/sozluk/favoriler" className={itemCls}>Favoriler</Link>
                    </DropdownMenu.Item>
                    <DropdownMenu.Item asChild onSelect={() => setOpen(false)}>
                      <Link href="/sozluk/oneri" className={itemCls}>Kelime Öner</Link>
                    </DropdownMenu.Item>
                  </DropdownMenu.Group>
                </DropdownMenu.Content>
              </DropdownMenu.Portal>
            </DropdownMenu.Root>
          </div>
          <Link
            href="/sozluk/morphology"
            className={`${topLink} ${pathname?.startsWith('/sozluk/morphology') ? activeLink : ''}`}
          >
            Morfoloji
          </Link>
          <Link
            href="/sozluk/converter"
            className={`${topLink} ${pathname?.startsWith('/sozluk/converter') ? activeLink : ''}`}
          >
            Converter
          </Link>
          {pathname?.startsWith('/admin') && pathname !== '/admin/giris' && (
            <Link
              href="/admin/yonetim"
              className={`${topLink} ${activeLink}`}
            >
              Yönetim
            </Link>
          )}
        </nav>

        {/* SAĞ: erişilebilirlik (eski Header'dan) */}
        <div className="flex flex-wrap items-center justify-end gap-0.5 sm:gap-1 max-w-full min-w-0 bg-[var(--ds-surface-muted)] p-1 rounded-lg sm:rounded-xl border border-[var(--ds-border)] transition-colors duration-300 order-2 sm:order-3">
          <div className="flex items-center" role="group" aria-label="Yazı boyutu">
            {([
              { size: 'sm', label: 'Küçük', cls: 'text-[10px]' },
              { size: 'md', label: 'Normal', cls: 'text-xs' },
              { size: 'lg', label: 'Büyük', cls: 'text-sm' },
              { size: 'xl', label: 'Çok Büyük', cls: 'text-base' },
            ] as const).map(({ size, label, cls }) => (
              <button
                key={size}
                type="button"
                aria-pressed={font === size}
                aria-label={`Yazı boyutu: ${label}`}
                onClick={() => setFont(size)}
                className={`min-h-8 min-w-8 inline-flex items-center justify-center px-1.5 sm:px-2 py-1 ${cls} leading-none font-semibold rounded-lg transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ds-accent)] ${
                  font === size
                    ? 'bg-amber-800 text-white ring-2 ring-offset-1 ring-slate-900 dark:ring-white underline underline-offset-2'
                    : 'text-[var(--ds-text)] hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
                title={`Yazı boyutu: ${label}`}
              >
                A
              </button>
            ))}
          </div>

          <select
            aria-label="Satır aralığı"
            value={line}
            onChange={(e) => setLine(e.target.value as 'tight' | 'normal' | 'loose')}
            className="px-1.5 sm:px-2 py-1 text-[11px] sm:text-xs font-semibold text-[var(--ds-text)] bg-transparent border border-[var(--ds-border)] rounded-lg cursor-pointer focus:outline-none focus:ring-2 focus:ring-amber-500"
            title="Satır aralığı"
          >
            <option value="tight" className="bg-[var(--ds-surface)] text-[var(--ds-text)]">Sıkı</option>
            <option value="normal" className="bg-[var(--ds-surface)] text-[var(--ds-text)]">Normal</option>
            <option value="loose" className="bg-[var(--ds-surface)] text-[var(--ds-text)]">Geniş</option>
          </select>

          <button
            type="button"
            aria-pressed={letter === 'wide'}
            aria-label={`Harf aralığı: ${letter === 'wide' ? 'Geniş' : 'Normal'}`}
            onClick={() => setLetter(letter === 'wide' ? 'normal' : 'wide')}
            className={`min-h-8 min-w-8 inline-flex items-center justify-center px-1.5 sm:px-2 py-1 text-[11px] sm:text-xs font-semibold rounded-lg transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ds-accent)] ${
              letter === 'wide'
                ? 'bg-sky-700 text-white ring-2 ring-offset-1 ring-slate-900 dark:ring-white underline underline-offset-2'
                : 'text-[var(--ds-text)] hover:bg-slate-200 dark:hover:bg-slate-700'
            }`}
            title={`Harf aralığı: ${letter === 'wide' ? 'Geniş' : 'Normal'}`}
          >
            Harf
          </button>

          <button
            type="button"
            aria-pressed={contrast === 'high'}
            aria-label={`Kontrast modu: ${contrast === 'high' ? 'Yüksek' : 'Normal'}`}
            onClick={() => setContrast(contrast === 'high' ? 'normal' : 'high')}
            className={`min-h-8 min-w-8 inline-flex items-center justify-center px-1.5 sm:px-2 py-1 text-[11px] sm:text-xs font-semibold rounded-lg transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ds-accent)] ${
              contrast === 'high'
                ? 'bg-purple-700 text-white ring-2 ring-offset-1 ring-slate-900 dark:ring-white underline underline-offset-2'
                : 'text-[var(--ds-text)] hover:bg-slate-200 dark:hover:bg-slate-700'
            }`}
            title={`Kontrast modu (Alt + Shift + C) - Şu an: ${contrast === 'high' ? 'Yüksek' : 'Normal'}`}
          >
            🌓
          </button>

          <button
            type="button"
            aria-pressed={colorBlind === 'on'}
            aria-label={`Renk körlüğü dostu palet: ${colorBlind === 'on' ? 'Açık' : 'Kapalı'}`}
            onClick={() => setColorBlind(colorBlind === 'on' ? 'off' : 'on')}
            className={`min-h-8 min-w-8 inline-flex items-center justify-center px-1.5 sm:px-2 py-1 text-[11px] sm:text-xs font-semibold rounded-lg transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ds-accent)] ${
              colorBlind === 'on'
                ? 'bg-blue-700 text-white ring-2 ring-offset-1 ring-slate-900 dark:ring-white underline underline-offset-2'
                : 'text-[var(--ds-text)] hover:bg-slate-200 dark:hover:bg-slate-700'
            }`}
            title={`Renk körlüğü dostu palet (Okabe-Ito, Alt + Shift + V) - Şu an: ${colorBlind === 'on' ? 'Açık' : 'Kapalı'}`}
          >
            {colorBlind === 'on' ? '✓ CVD' : 'CVD'}
          </button>

          <Link
            href="/sozluk/favoriler"
            className="min-h-8 min-w-8 inline-flex items-center justify-center gap-1 px-1.5 sm:px-2 py-1 text-[11px] sm:text-xs font-semibold text-yellow-700 dark:text-yellow-300 hover:bg-yellow-500/20 rounded-lg transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ds-accent)]"
            title="Favoriler"
            aria-label="Favoriler"
          >
            <Star size={14} className="text-yellow-500" fill="currentColor" aria-hidden="true" />
          </Link>

          <button
            type="button"
            aria-pressed={theme === 'dark'}
            aria-label={`Tema değiştir: şu an ${theme === 'dark' ? 'Karanlık' : 'Aydınlık'}`}
            onClick={toggleTheme}
            disabled={!themeReady}
            className="min-h-8 min-w-8 inline-flex items-center justify-center px-1.5 sm:px-2 py-1 text-[11px] sm:text-xs font-semibold text-amber-700 dark:text-amber-300 hover:bg-amber-500/20 rounded-lg transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ds-accent)] disabled:opacity-40"
            title={`Tema: ${theme === 'dark' ? 'Karanlık' : 'Aydınlık'}`}
          >
            {theme === 'dark' ? '☀️' : '🌙'}
          </button>
        </div>
      </div>
    </header>
  );
}
