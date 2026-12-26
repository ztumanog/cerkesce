'use client';

import React from 'react';
import Link from 'next/link';
import { BookOpen, HelpCircle, Languages, Layers } from 'lucide-react';
import { RadixDropdownNav, RadixHelpDialog } from '@/components/ui/radix';

export type SozlukTabKey = 'sozluk' | 'morphology' | 'converter';

export interface SozlukWorkspaceShellProps {
  activeTab: SozlukTabKey;
  eyebrow: string;
  title: string;
  description: string;
  actions?: React.ReactNode;
  helpTitle?: string;
  helpDescription?: string;
  helpContent?: React.ReactNode;
  children: React.ReactNode;
  maxWidthClass?: string;
}

const MOBILE_MORE_NAV: ReadonlyArray<{ href: string; label: string }> = [
  { href: '/sozluk', label: 'Sözlük Arama' },
  { href: '/sozluk/morphology', label: 'Morfoloji & Sentaks' },
  { href: '/sozluk/converter', label: 'Lehçe Dönüştürücü' },
  { href: '/sozluk/alfabe', label: 'Alfabe & Sesletim' },
  { href: '/sozluk/family', label: 'Kelime Aileleri' },
  { href: '/sozluk/favoriler', label: 'Favoriler' },
];

const NAV_ITEMS: ReadonlyArray<{
  key: SozlukTabKey;
  href: string;
  label: string;
  shortLabel: string;
  Icon: React.ComponentType<{ className?: string; 'aria-hidden'?: boolean }>;
}> = [
  { key: 'sozluk', href: '/sozluk', label: 'Sözlük', shortLabel: 'Sözlük', Icon: BookOpen },
  { key: 'morphology', href: '/sozluk/morphology', label: 'Morfoloji & Sentaks', shortLabel: 'Morfoloji', Icon: Layers },
  { key: 'converter', href: '/sozluk/converter', label: 'Lehçe Dönüştürücü', shortLabel: 'Dönüştürücü', Icon: Languages },
];

/**
 * AG-DICT-UI-UNIFICATION-073 — `/sozluk`, `/sozluk/morphology` ve `/sozluk/converter`
 * sayfaları için ortak tema, başlık ve ekosistem navigasyon kabuğu.
 */
export function SozlukWorkspaceShell({
  activeTab,
  eyebrow,
  title,
  description,
  actions,
  helpTitle,
  helpDescription,
  helpContent,
  children,
  maxWidthClass = 'max-w-5xl',
}: SozlukWorkspaceShellProps) {
  const mobileItems = MOBILE_MORE_NAV.map((item) => ({
    ...item,
    active:
      (activeTab === 'sozluk' && item.href === '/sozluk') ||
      (activeTab === 'morphology' && item.href === '/sozluk/morphology') ||
      (activeTab === 'converter' && item.href === '/sozluk/converter'),
  }));

  return (
    <div className="min-h-[calc(100vh-64px)] w-full overflow-x-hidden bg-[#faf8f4] text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <div className={`mx-auto w-full ${maxWidthClass} px-3 sm:px-4 md:px-6 pt-5 pb-12 space-y-5`}>
        {/* Ortak Ekosistem Navigasyonu & Başlık */}
        <header className="rounded-2xl border border-stone-200/90 dark:border-slate-800 bg-white/95 dark:bg-slate-900 p-4 sm:p-5 shadow-sm space-y-4">
          <nav
            aria-label="Sözlük araçları"
            className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-100 dark:border-slate-800 pb-3"
          >
            <div className="flex flex-wrap items-center gap-1.5">
              {NAV_ITEMS.map(({ key, href, label, shortLabel, Icon }) => {
                const active = key === activeTab;
                return (
                  <Link
                    key={key}
                    href={href}
                    aria-current={active ? 'page' : undefined}
                    className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs sm:text-sm font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 ${
                      active
                        ? 'bg-emerald-700 text-white shadow-sm dark:bg-emerald-500 dark:text-slate-950'
                        : 'border border-stone-200 dark:border-slate-700 bg-[#faf8f4] dark:bg-slate-800/70 text-slate-700 dark:text-slate-200 hover:border-emerald-600 hover:text-emerald-800 dark:hover:text-emerald-300'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden />
                    <span className="hidden sm:inline">{label}</span>
                    <span className="sm:hidden">{shortLabel}</span>
                  </Link>
                );
              })}
            </div>

            <div className="flex items-center gap-1.5">
              <div className="sm:hidden">
                <RadixDropdownNav label="Araçlar" items={mobileItems} />
              </div>
              {helpTitle && helpContent && (
                <RadixHelpDialog
                  title={helpTitle}
                  description={helpDescription}
                  trigger={
                    <button
                      type="button"
                      aria-label={`${helpTitle} yardım penceresini aç`}
                      className="inline-flex items-center gap-1 rounded-xl border border-stone-200 dark:border-slate-700 bg-[#faf8f4] dark:bg-slate-800/70 px-2.5 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 transition hover:border-emerald-600 hover:text-emerald-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
                    >
                      <HelpCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span className="hidden sm:inline">Yardım</span>
                    </button>
                  }
                >
                  {helpContent}
                </RadixHelpDialog>
              )}
            </div>
          </nav>

          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="min-w-0 flex-1 space-y-1">
              <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-emerald-700 dark:text-emerald-400">
                {eyebrow}
              </p>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-slate-50">
                {title}
              </h1>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 max-w-3xl leading-relaxed">
                {description}
              </p>
            </div>
            {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
          </div>
        </header>

        <div className="space-y-6">{children}</div>
      </div>
    </div>
  );
}

export default SozlukWorkspaceShell;
