'use client';

import React from 'react';
import { HelpCircle } from 'lucide-react';
import { RadixHelpDialog } from '@/components/ui/radix';

export interface SozlukWorkspaceShellProps {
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

/**
 * AG-DICT-UI-UNIFICATION-073 — `/sozluk`, `/sozluk/morphology` ve `/sozluk/converter`
 * sayfaları için ortak tema, başlık ve ekosistem kabuğu.
 *
 * Tek gezinme menüsü global `UnifiedHeader`'dadır (Sözlük ▾ · Morfoloji · Converter).
 * Kabuk içinde ikinci bir menü tekrarlanmaz; burada yalnızca sayfa başlığı, sayfaya
 * özel eylemler ve Yardım penceresi bulunur.
 */
export function SozlukWorkspaceShell({
  eyebrow,
  title,
  description,
  actions,
  helpTitle,
  helpDescription,
  helpContent,
  children,
  maxWidthClass = 'max-w-[var(--ds-max-w)]',
}: SozlukWorkspaceShellProps) {
  return (
    <div className="min-h-[calc(100vh-64px)] w-full overflow-x-hidden bg-[var(--ds-bg)] text-[var(--ds-text)]">
      <div className={`mx-auto w-full ${maxWidthClass} px-4 sm:px-6 pt-5 pb-12 space-y-[var(--ds-gap)]`}>
        {/* Ortak sayfa başlığı & yardım */}
        <header className="w-full min-w-0 overflow-hidden rounded-[var(--ds-radius-card)] border border-[var(--ds-border)] bg-[var(--ds-surface)] p-4 sm:p-[var(--ds-pad-card)] shadow-sm">
          <div className="flex flex-wrap items-start justify-between gap-[var(--ds-gap)]">
            <div className="min-w-0 flex-1 space-y-1">
              <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-[var(--ds-accent)]">
                {eyebrow}
              </p>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[var(--ds-text)]">
                {title}
              </h1>
              <p className="text-xs sm:text-sm text-[var(--ds-text-muted)] max-w-3xl leading-relaxed">
                {description}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {actions}
              {helpTitle && helpContent && (
                <RadixHelpDialog
                  title={helpTitle}
                  description={helpDescription}
                  trigger={
                    <button
                      type="button"
                      aria-label={`${helpTitle} yardım penceresini aç`}
                      className="inline-flex h-[var(--ds-h-filter)] items-center gap-1.5 rounded-lg bg-[var(--ds-accent)] px-2.5 text-xs font-semibold text-[var(--ds-accent-fg)] shadow-sm transition hover:bg-[var(--ds-accent-hover)] focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
                    >
                      <HelpCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>Yardım</span>
                    </button>
                  }
                >
                  {helpContent}
                </RadixHelpDialog>
              )}
            </div>
          </div>
        </header>

        <div className="w-full min-w-0 space-y-[var(--ds-gap)]">{children}</div>
      </div>
    </div>
  );
}

export default SozlukWorkspaceShell;
