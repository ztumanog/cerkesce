'use client';

import React, { useRef, useState } from 'react';
import { Keyboard, Search, X } from 'lucide-react';
import { SmartKeyboard } from '@/components/dictionary/SmartKeyboard';
import { ScriptConverterBar } from '@/components/dictionary/ScriptConverterBar';
import type { OrthographyDialect } from '@/lib/scriptConverter';

export interface UnifiedSearchFieldProps {
  id: string;
  value: string;
  onChange: (nextValue: string) => void;
  onSubmit?: () => void;
  placeholder?: string;
  ariaLabel: string;
  submitLabel?: string;
  submitLoading?: boolean;
  submitLoadingLabel?: string;
  multiline?: boolean;
  rows?: number;
  dialect: OrthographyDialect;
  onDialectChange: (d: OrthographyDialect) => void;
  keyboardOpen?: boolean;
  onKeyboardOpenChange?: (open: boolean) => void;
  externalRef?: React.RefObject<HTMLInputElement | HTMLTextAreaElement | null>;
  showScriptBar?: boolean;
  footerSlot?: React.ReactNode;
}

/**
 * AG-DICT-UI-UNIFICATION-073 — Ortak arama/giriş kabuğu.
 * Sağda küçük satır-içi klavye düğmesi, hemen altında açılır/kapanır `SmartKeyboard`
 * ve ADY/KBD uyumlu `ScriptConverterBar` içerir. Modal kullanılmaz.
 */
export function UnifiedSearchField({
  id,
  value,
  onChange,
  onSubmit,
  placeholder,
  ariaLabel,
  submitLabel,
  submitLoading = false,
  submitLoadingLabel,
  multiline = false,
  rows = 4,
  dialect,
  onDialectChange,
  keyboardOpen: controlledOpen,
  onKeyboardOpenChange,
  externalRef,
  showScriptBar = true,
  footerSlot,
}: UnifiedSearchFieldProps) {
  const [internalOpen, setInternalOpen] = useState(false);
  const internalRef = useRef<HTMLInputElement | HTMLTextAreaElement | null>(null);
  const fieldRef = externalRef ?? internalRef;

  const isOpen = controlledOpen ?? internalOpen;
  const setOpen = (next: boolean) => {
    setInternalOpen(next);
    onKeyboardOpenChange?.(next);
  };

  const keyboardPanelId = `${id}-smart-keyboard`;

  return (
    <div className="w-full space-y-2.5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3 sm:p-4 shadow-sm">
      <div className={`flex gap-2 ${multiline ? 'items-start' : 'items-center'}`}>
        <div className="relative flex-1 min-w-0">
          {!multiline && (
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
          )}

          {multiline ? (
            <textarea
              ref={fieldRef as React.RefObject<HTMLTextAreaElement | null>}
              id={id}
              value={value}
              rows={rows}
              spellCheck={false}
              onChange={(e) => onChange(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Escape' && isOpen) setOpen(false);
              }}
              placeholder={placeholder}
              aria-label={ariaLabel}
              className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 py-2.5 pr-20 text-base sm:text-lg font-mono text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/40"
            />
          ) : (
            <input
              ref={fieldRef as React.RefObject<HTMLInputElement | null>}
              id={id}
              type="text"
              value={value}
              onChange={(e) => onChange(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && onSubmit) onSubmit();
                if (e.key === 'Escape' && isOpen) setOpen(false);
              }}
              placeholder={placeholder}
              aria-label={ariaLabel}
              className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 py-2.5 pl-9 pr-20 text-sm sm:text-base text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/40"
            />
          )}

          <div
            className={`absolute right-2 flex items-center gap-1 ${
              multiline ? 'top-2' : 'top-1/2 -translate-y-1/2'
            }`}
          >
            {value && (
              <button
                type="button"
                onClick={() => onChange('')}
                aria-label="Metni temizle"
                className="inline-flex h-7 w-7 items-center justify-center rounded-lg text-slate-400 transition hover:bg-slate-200 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
            <button
              type="button"
              onClick={() => setOpen(!isOpen)}
              aria-expanded={isOpen}
              aria-controls={keyboardPanelId}
              aria-label={isOpen ? 'Akıllı klavyeyi kapat' : 'Akıllı klavyeyi aç'}
              title={isOpen ? 'Klavyeyi kapat' : 'Akıllı klavye'}
              className={`inline-flex h-7 w-7 items-center justify-center rounded-lg border transition focus:outline-none focus:ring-2 focus:ring-emerald-500 ${
                isOpen
                  ? 'border-emerald-500 bg-emerald-600 text-white dark:bg-emerald-500 dark:text-slate-950'
                  : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:border-emerald-500 hover:text-emerald-700 dark:hover:text-emerald-300'
              }`}
            >
              <Keyboard className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {submitLabel && onSubmit && (
          <button
            type="button"
            onClick={onSubmit}
            suppressHydrationWarning
            disabled={Boolean(submitLoading)}
            className="shrink-0 rounded-xl bg-emerald-600 px-4 sm:px-6 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-500 disabled:opacity-50"
          >
            {submitLoading ? (submitLoadingLabel ?? submitLabel) : submitLabel}
          </button>
        )}
      </div>

      {showScriptBar && (
        <ScriptConverterBar
          value={value}
          onConvert={onChange}
          dialect={dialect}
          onDialectChange={onDialectChange}
          compact
        />
      )}

      {footerSlot}

      <SmartKeyboard
        open={isOpen}
        panelId={keyboardPanelId}
        inputRef={fieldRef}
        sorgu={value}
        setSorgu={onChange}
        selectedLang="circassian"
        onClear={() => onChange('')}
        onSubmit={onSubmit}
        submitLabel={submitLabel}
        showSubmit={Boolean(submitLabel && onSubmit)}
      />
    </div>
  );
}

export default UnifiedSearchField;
