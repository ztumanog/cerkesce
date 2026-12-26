'use client';

import React from 'react';
import { Globe2, Languages, Search } from 'lucide-react';
import type { HomepageCorpusStats } from '@/types/dictionary';

export interface MultilingualShowcaseProps {
  stats?: HomepageCorpusStats | null;
  onSampleSearch: (query: string) => void;
}

const formatCount = (n: number): string => n.toLocaleString('tr-TR');

/**
 * AG-DICT-HOMEPAGE-DESIGN-081 — Dört dilli karşılık tanıtımı ve ayrı Çerkesçe lehçe kapsamı.
 * Karşılık dilleri (TR / EN / RU / AR) ile Çerkesçe lehçe ayrımı (ADY / KBD / COMMON)
 * birbirine karıştırılmadan iki ayrı panelde gösterilir.
 */
export function MultilingualShowcase({ stats, onSampleSearch }: MultilingualShowcaseProps) {
  const languages = stats?.languages ?? [];
  const dialects = stats?.dialects ?? [];

  if (languages.length === 0 && dialects.length === 0) return null;

  return (
    <section
      aria-label="Dört dilli sözlük ve Çerkesçe lehçe kapsamı"
      className="grid grid-cols-1 lg:grid-cols-12 gap-4"
    >
      {/* Panel A: Dört Karşılık Dili (TR / EN / RU / AR) */}
      <div className="lg:col-span-7 rounded-2xl border border-stone-200/90 dark:border-slate-800 bg-white/95 dark:bg-slate-900 p-4 sm:p-5 shadow-sm space-y-3.5">
        <div className="flex items-start justify-between gap-2">
          <div className="space-y-0.5">
            <p className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-widest text-emerald-700 dark:text-emerald-400">
              <Globe2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Karşılık Dilleri (4 Dil)</span>
            </p>
            <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-50">
              Dört Dilde Aranabilir Sözlük
            </h2>
          </div>
        </div>

        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
          Türkçe, İngilizce, Rusça ve Arapça karşılıklarla doğrudan arama yapabilirsiniz.
          Örnek sözcüklere tıklayarak canlı sonuçları görüntüleyin.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {languages.map((lang) => (
            <div
              key={lang.code}
              className="flex flex-col justify-between gap-2 rounded-xl border border-stone-200/80 dark:border-slate-800 bg-[#faf8f4] dark:bg-slate-950/60 p-3"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="inline-flex items-center rounded bg-emerald-700/10 px-1.5 py-0.5 font-mono text-[11px] font-bold text-emerald-800 dark:bg-emerald-500/15 dark:text-emerald-300">
                      {lang.code}
                    </span>
                    <span className="text-sm font-bold text-slate-900 dark:text-slate-100">
                      {lang.label}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5" dir="auto">
                    {lang.nativeLabel}
                  </p>
                </div>
                <span className="text-right font-mono text-xs font-semibold tabular-nums text-slate-700 dark:text-slate-300 shrink-0">
                  %{lang.fillPct.toFixed(1).replace('.', ',')}
                </span>
              </div>

              <div className="flex items-center justify-between gap-2 pt-1 border-t border-stone-200/70 dark:border-slate-800/80">
                <span className="text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                  {formatCount(lang.filled)} kayıt
                </span>
                <button
                  type="button"
                  onClick={() => onSampleSearch(lang.sampleQuery)}
                  className="inline-flex items-center gap-1 rounded-lg border border-stone-300/80 dark:border-slate-700 bg-white dark:bg-slate-900 px-2 py-0.5 text-[11px] font-semibold text-slate-700 dark:text-slate-200 hover:border-emerald-600 hover:text-emerald-800 dark:hover:text-emerald-300 transition focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
                  aria-label={`${lang.label} örnek arama: ${lang.sampleLabel}`}
                >
                  <Search className="h-3 w-3 shrink-0" aria-hidden="true" />
                  <span dir="auto">{lang.sampleLabel}</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Panel B: Çerkesçe Lehçe Kapsamı (ADY / KBD / COMMON — Ayrı Sınıflandırma) */}
      <div className="lg:col-span-5 rounded-2xl border border-stone-200/90 dark:border-slate-800 bg-white/95 dark:bg-slate-900 p-4 sm:p-5 shadow-sm space-y-3.5">
        <div className="space-y-0.5">
          <p className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-widest text-amber-800 dark:text-amber-400">
            <Languages className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Çerkesçe Lehçe Kapsamı</span>
          </p>
          <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-50">
            ADY, KBD ve Ortak Kayıtlar
          </h2>
        </div>

        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
          Çerkesçe lehçe ayrımı karşılık dillerinden bağımsızdır. Her kanonik kayıt yalnızca
          ait olduğu lehçe veya ortak kategori altında sayılır.
        </p>

        <ul className="space-y-2.5">
          {dialects.map((dialect) => {
            const badgeCls =
              dialect.code === 'ADY'
                ? 'border-amber-200 bg-amber-50 text-amber-900 dark:border-amber-800/60 dark:bg-amber-950/50 dark:text-amber-200'
                : dialect.code === 'KBD'
                  ? 'border-sky-200 bg-sky-50 text-sky-900 dark:border-sky-800/60 dark:bg-sky-950/50 dark:text-sky-200'
                  : 'border-emerald-200 bg-emerald-50 text-emerald-900 dark:border-emerald-800/60 dark:bg-emerald-950/50 dark:text-emerald-200';
            const note =
              dialect.code === 'ADY'
                ? 'Batı Çerkesçesi (Adıgece) kayıtları'
                : dialect.code === 'KBD'
                  ? 'Doğu Çerkesçesi (Kabardeyce) kayıtları'
                  : 'İki lehçede ortak biçimli kayıtlar';

            return (
              <li
                key={dialect.code}
                className="flex items-center justify-between gap-3 rounded-xl border border-stone-200/80 dark:border-slate-800 bg-[#faf8f4] dark:bg-slate-950/60 p-3"
              >
                <div className="min-w-0 space-y-0.5">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className={`inline-flex items-center rounded border px-1.5 py-0.5 font-mono text-[11px] font-bold ${badgeCls}`}>
                      {dialect.shortLabel}
                    </span>
                    <span className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                      {dialect.label}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    {note}
                  </p>
                </div>
                <span className="text-sm sm:text-base font-extrabold tabular-nums text-slate-900 dark:text-slate-50 shrink-0">
                  {formatCount(dialect.count)}
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

export default MultilingualShowcase;
