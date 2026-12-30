'use client';

import React from 'react';

export type DialectFilterValue = 'ALL' | 'ADY' | 'KBD';

export interface DialectFilterProps {
  value: DialectFilterValue;
  onChange: (value: DialectFilterValue) => void;
  counts?: Record<DialectFilterValue, number>;
}

export function DialectFilter({ value, onChange, counts }: DialectFilterProps) {
  const options: Array<{ id: DialectFilterValue; label: string; short: string }> = [
    { id: 'ALL', label: 'Tümü', short: 'Tümü' },
    { id: 'ADY', label: 'Batı', short: 'Batı' },
    { id: 'KBD', label: 'Doğu', short: 'Doğu' },
  ];

  return (
    <div role="tablist" aria-label="Lehçe Filtresi" className="flex flex-wrap items-center gap-1.5">
      <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mr-1">
        Lehçe:
      </span>
      {options.map((opt) => {
        const isActive = value === opt.id;
        const count = counts?.[opt.id];

        return (
          <button
            key={opt.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(opt.id)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ds-accent)] ${
              isActive
                ? 'bg-[var(--ds-accent)] text-[var(--ds-accent-fg)] shadow-sm ring-2 ring-[var(--ds-accent)]/40'
                : 'bg-[var(--ds-surface)] text-[var(--ds-text)] border border-[var(--ds-border)] hover:border-[var(--ds-accent)] hover:text-[var(--ds-accent)]'
            }`}
          >
            {isActive && <span aria-hidden="true">✓</span>}
            <span className="hidden sm:inline">{opt.label}</span>
            <span className="sm:hidden">{opt.short}</span>
            {typeof count === 'number' && (
              <span
                className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                  isActive
                    ? 'bg-black/15 text-[var(--ds-accent-fg)]'
                    : 'bg-[var(--ds-surface-muted)] text-[var(--ds-text-muted)]'
                }`}
              >
                {count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}

export default DialectFilter;
