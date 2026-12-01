'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import {
  BookOpen,
  History,
  ArrowLeftRight,
  Volume2,
  Search,
  ExternalLink,
  Info,
} from 'lucide-react';
import {
  EASTERN_ALPHABET,
  WESTERN_ALPHABET,
  WESTERN_EXTRA_CLUSTERS,
  DIALECT_SOUND_CORRESPONDENCES,
  ALPHABET_TIMELINE,
  type AlphabetLetter,
  type LetterCategory,
} from '@/data/alphabetGuide';

type ActiveTab = 'eastern' | 'western' | 'compare' | 'history';
type CategoryFilter = 'all' | LetterCategory;

const CATEGORY_LABELS: Record<CategoryFilter, string> = {
  all: 'Tümü',
  vowel: 'Ünlüler',
  consonant: 'Ünsüzler',
  ejective: 'Sıkmalı (Ӏ)',
  digraph: 'İkili (2)',
  trigraph: 'Üçlü (3)',
  quadgraph: 'Dörtlü (4)',
  sign: 'İşaretler',
};

const CATEGORY_BADGES: Record<LetterCategory, string> = {
  vowel: 'bg-sky-100 text-sky-800 dark:bg-sky-950/60 dark:text-sky-300',
  consonant: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300',
  ejective: 'bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300',
  digraph: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300',
  trigraph: 'bg-teal-100 text-teal-800 dark:bg-teal-950/60 dark:text-teal-300',
  quadgraph: 'bg-purple-100 text-purple-800 dark:bg-purple-950/60 dark:text-purple-300',
  sign: 'bg-rose-100 text-rose-800 dark:bg-rose-950/60 dark:text-rose-300',
};

const SCRIPT_BADGES: Record<'Kiril' | 'Arap' | 'Latin' | 'Karma', string> = {
  Kiril: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300',
  Arap: 'bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300',
  Latin: 'bg-sky-100 text-sky-800 dark:bg-sky-950/60 dark:text-sky-300',
  Karma: 'bg-purple-100 text-purple-800 dark:bg-purple-950/60 dark:text-purple-300',
};

function matchesLetterQuery(item: AlphabetLetter, query: string): boolean {
  if (!query) return true;
  const q = query.toLowerCase();
  return (
    item.upper.toLowerCase().includes(q) ||
    item.lower.toLowerCase().includes(q) ||
    item.ipa.toLowerCase().includes(q) ||
    item.trHint.toLowerCase().includes(q) ||
    item.examples.some(
      (ex) =>
        ex.form.toLowerCase().includes(q) ||
        ex.meaning.toLowerCase().includes(q)
    )
  );
}

export function AlphabetGuide() {
  const [tab, setTab] = useState<ActiveTab>('eastern');
  const [category, setCategory] = useState<CategoryFilter>('all');
  const [query, setQuery] = useState('');
  const [selectedUpper, setSelectedUpper] = useState<string>('А');
  const [playingId, setPlayingId] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  const activeLetters = tab === 'western' ? WESTERN_ALPHABET : EASTERN_ALPHABET;

  const filteredLetters = useMemo(() => {
    const q = query.trim();
    return activeLetters.filter((item) => {
      if (category !== 'all' && item.category !== category) return false;
      return matchesLetterQuery(item, q);
    });
  }, [activeLetters, category, query]);

  const selectedLetter = useMemo(() => {
    return (
      filteredLetters.find((l) => l.upper === selectedUpper) ??
      activeLetters.find((l) => l.upper === selectedUpper) ??
      filteredLetters[0] ??
      activeLetters[0]
    );
  }, [filteredLetters, activeLetters, selectedUpper]);

  const handlePlayAudio = (exampleId: string, url: string | null) => {
    if (!url) return;
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current = null;
    }
    const audio = new Audio(url);
    audioRef.current = audio;
    setPlayingId(exampleId);
    audio.onended = () => setPlayingId(null);
    audio.onerror = () => setPlayingId(null);
    audio.play().catch(() => setPlayingId(null));
  };

  const handleTabChange = (nextTab: ActiveTab) => {
    setTab(nextTab);
    if (nextTab === 'eastern' || nextTab === 'western') {
      const target = nextTab === 'eastern' ? EASTERN_ALPHABET : WESTERN_ALPHABET;
      if (!target.some((l) => l.upper === selectedUpper)) {
        setSelectedUpper(target[0].upper);
      }
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-6">
        {/* Üst Başlık */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300 mb-3">
              <BookOpen className="w-3.5 h-3.5" />
              <span>Alfabe &amp; Sesletim Rehberi</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Çerkes Alfabeleri ve Ses Sistemi
            </h1>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 mt-1 max-w-2xl">
              Doğu (Kabardey/Besleney — <span className="font-semibold text-slate-800 dark:text-slate-200">59 harf</span>) ve Batı (Adıge —{' '}
              <span className="font-semibold text-slate-800 dark:text-slate-200">66 harf + 8 bileşik ses</span>) düzenleri, IPA karşılıkları ve sözlükten canlı örnekler.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link
              href="/sozluk/converter"
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-medium border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-emerald-500 transition-colors"
            >
              <ArrowLeftRight className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              <span>Lehçe Dönüştürücü</span>
            </Link>
            <Link
              href="/sozluk"
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-medium bg-emerald-600 hover:bg-emerald-700 text-white transition-colors"
            >
              <span>Sözlükte Ara</span>
            </Link>
          </div>
        </div>

        {/* Ana Sekmeler */}
        <div className="flex flex-wrap gap-2">
          {[
            { id: 'eastern' as const, label: 'Doğu Alfabesi (59)' },
            { id: 'western' as const, label: 'Batı Alfabesi (66 + 8)' },
            { id: 'compare' as const, label: 'Karşılaştırmalı Farklar' },
            { id: 'history' as const, label: 'Tarihçe (1840–2012)' },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleTabChange(item.id)}
              className={`px-4 py-2 rounded-xl text-sm font-semibold transition-colors border ${
                tab === item.id
                  ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm'
                  : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-emerald-400'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Doğu / Batı Harf Izgarası + Detay Paneli */}
        {(tab === 'eastern' || tab === 'western') && (
          <div className="space-y-6">
            {/* Arama & Kategori Filtreleri */}
            <div className="flex flex-col lg:flex-row gap-3 lg:items-center justify-between bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800">
              <div className="relative flex-1 max-w-sm">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Harf, IPA veya örnek kelime ara..."
                  className="w-full pl-9 pr-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>
              <div className="flex flex-wrap gap-1.5">
                {(Object.keys(CATEGORY_LABELS) as CategoryFilter[]).map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategory(cat)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-colors ${
                      category === cat
                        ? 'bg-slate-900 text-white dark:bg-emerald-600'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                    }`}
                  >
                    {CATEGORY_LABELS[cat]}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Harf Kartları */}
              <div className="lg:col-span-7 bg-white dark:bg-slate-900 p-4 sm:p-5 rounded-2xl border border-slate-200 dark:border-slate-800">
                <div className="flex items-center justify-between mb-3">
                  <h2 className="text-sm font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                    {tab === 'eastern' ? 'Doğu (KBD)' : 'Batı (ADY)'} Harf Tablosu · {filteredLetters.length} / {activeLetters.length}
                  </h2>
                </div>
                {filteredLetters.length === 0 ? (
                  <p className="text-sm text-slate-500 py-8 text-center">
                    Filtreye uygun harf bulunamadı.
                  </p>
                ) : (
                  <div className="grid grid-cols-4 sm:grid-cols-6 gap-2">
                    {filteredLetters.map((item) => {
                      const active = selectedLetter?.upper === item.upper;
                      return (
                        <button
                          key={item.upper}
                          type="button"
                          onClick={() => setSelectedUpper(item.upper)}
                          className={`p-2.5 rounded-xl border text-center transition-all ${
                            active
                              ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 ring-2 ring-emerald-500/30'
                              : 'border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/50 hover:border-emerald-400'
                          }`}
                        >
                          <div className="text-lg font-bold tracking-tight">
                            {item.upper}
                            <span className="text-sm font-normal text-slate-500 dark:text-slate-400 ml-1">
                              {item.lower}
                            </span>
                          </div>
                          <div className="text-[11px] font-mono text-emerald-700 dark:text-emerald-400 truncate mt-0.5">
                            {item.ipa}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Seçili Harf Detay Paneli */}
              <div className="lg:col-span-5 bg-white dark:bg-slate-900 p-5 sm:p-6 rounded-2xl border border-slate-200 dark:border-slate-800 lg:sticky lg:top-6 space-y-5">
                {selectedLetter && (
                  <>
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <span
                          className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold mb-2 ${
                            CATEGORY_BADGES[selectedLetter.category]
                          }`}
                        >
                          {CATEGORY_LABELS[selectedLetter.category]}
                        </span>
                        <div className="flex items-baseline gap-4">
                          <span className="text-4xl font-bold">{selectedLetter.upper}</span>
                          <span className="text-2xl text-slate-500 dark:text-slate-400">
                            {selectedLetter.lower}
                          </span>
                          <span className="text-2xl italic text-slate-400 dark:text-slate-500 font-serif">
                            {selectedLetter.upper} {selectedLetter.lower}
                          </span>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-xs text-slate-400 uppercase">IPA</div>
                        <div className="text-lg font-mono font-semibold text-emerald-600 dark:text-emerald-400">
                          {selectedLetter.ipa}
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2 text-sm">
                      <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200/80 dark:border-slate-800">
                        <span className="font-semibold text-slate-700 dark:text-slate-200">
                          Yaklaşık Okunuş:{' '}
                        </span>
                        <span className="text-slate-600 dark:text-slate-300">
                          {selectedLetter.trHint}
                        </span>
                      </div>
                      {selectedLetter.dialectNote && (
                        <div className="p-3 rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200/80 dark:border-amber-900/50 text-amber-900 dark:text-amber-200 flex gap-2">
                          <Info className="w-4 h-4 shrink-0 mt-0.5" />
                          <span>{selectedLetter.dialectNote}</span>
                        </div>
                      )}
                    </div>

                    <div className="space-y-2.5">
                      <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        Sözlükten Örnek Kelimeler
                      </h3>
                      <div className="space-y-2">
                        {selectedLetter.examples.map((ex) => (
                          <div
                            key={`${selectedLetter.upper}-${ex.id}`}
                            className="flex items-center justify-between gap-2 p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-950/60"
                          >
                            <Link
                              href={`/lexeme/${encodeURIComponent(ex.id)}`}
                              className="min-w-0 flex-1 group"
                            >
                              <div className="font-semibold text-base group-hover:text-emerald-600 dark:group-hover:text-emerald-400 flex items-center gap-1.5">
                                <span>{ex.form}</span>
                                <ExternalLink className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
                              </div>
                              <div className="text-xs text-slate-500 dark:text-slate-400 truncate">
                                {ex.meaning}
                              </div>
                            </Link>
                            {ex.audioUrl && (
                              <button
                                type="button"
                                onClick={() => handlePlayAudio(ex.id, ex.audioUrl)}
                                aria-label={`${ex.form} sesini çal`}
                                className={`p-2 rounded-lg border transition-colors ${
                                  playingId === ex.id
                                    ? 'bg-emerald-600 text-white border-emerald-600'
                                    : 'border-slate-200 dark:border-slate-700 hover:border-emerald-500 text-slate-600 dark:text-slate-300'
                                }`}
                              >
                                <Volume2 className="w-4 h-4" />
                              </button>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  </>
                )}
              </div>
            </div>

            {/* Batı Alfabesindeki 8 Dudaksıl-Damaksıl Bileşik Ses */}
            {tab === 'western' && (
              <div className="bg-white dark:bg-slate-900 p-5 sm:p-6 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-4">
                <div>
                  <h2 className="text-lg font-bold">
                    Batı Çerkesçesinde 8 Yuvarlaklaşmış (Dudaksıl) Ses Çifti
                  </h2>
                  <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                    Resmî 66 harflik Batı alfabesinde <code className="px-1 py-0.5 rounded bg-slate-100 dark:bg-slate-800">жъу, цу, шъу, шӀу</code> harf olarak sayılırken, bunların <code className="px-1 py-0.5 rounded bg-slate-100 dark:bg-slate-800">-о</code> ile birleşen <code className="px-1 py-0.5 rounded bg-slate-100 dark:bg-slate-800">жъо, цо, шъо, шӀо</code> karşılıkları alfabede ayrı harf gösterilmeyip bileşim hâlinde yazılır.
                  </p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  {WESTERN_EXTRA_CLUSTERS.map((cl) => (
                    <div
                      key={cl.upper}
                      className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-950/60 space-y-2"
                    >
                      <div className="flex items-baseline justify-between">
                        <span className="text-lg font-bold">
                          {cl.upper} <span className="text-sm font-normal text-slate-500">{cl.lower}</span>
                        </span>
                        <span className="text-xs font-mono text-emerald-600 dark:text-emerald-400">
                          {cl.ipa}
                        </span>
                      </div>
                      <div className="text-xs font-medium text-slate-700 dark:text-slate-300">
                        Okunuş: {cl.trHint}
                      </div>
                      <p className="text-xs text-slate-500 dark:text-slate-400">{cl.note}</p>
                      <div className="pt-1 flex flex-wrap gap-1.5">
                        {cl.examples.slice(0, 1).map((ex) => (
                          <Link
                            key={cl.upper + ex.id}
                            href={`/lexeme/${encodeURIComponent(ex.id)}`}
                            className="text-xs px-2 py-0.5 rounded bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:border-emerald-500"
                          >
                            {ex.form} ({ex.meaning})
                          </Link>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Karşılaştırmalı Doğu-Batı Farkları */}
        {tab === 'compare' && (
          <div className="bg-white dark:bg-slate-900 p-5 sm:p-6 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h2 className="text-lg font-bold">Doğu (KBD) ↔ Batı (ADY) Temel Ses Denklikleri</h2>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  İki yazı dili arasındaki düzenli ses karşılıkları ve aynı harfin lehçeye göre değişen telaffuzları.
                </p>
              </div>
              <Link
                href="/sozluk/converter"
                className="text-sm font-medium text-emerald-600 dark:text-emerald-400 hover:underline"
              >
                Kelime Dönüştürücüde Dene →
              </Link>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-800 text-left text-xs uppercase text-slate-500">
                    <th className="py-2.5 pr-4">Doğu (KBD)</th>
                    <th className="py-2.5 pr-4">Batı (ADY)</th>
                    <th className="py-2.5 pr-4">Ses Açıklaması</th>
                    <th className="py-2.5">Örnek Çift</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800/70">
                  {DIALECT_SOUND_CORRESPONDENCES.map((row) => (
                    <tr key={row.kbd + row.ady}>
                      <td className="py-3 pr-4 font-bold text-base whitespace-nowrap">{row.kbd}</td>
                      <td className="py-3 pr-4 font-bold text-base text-emerald-700 dark:text-emerald-400 whitespace-nowrap">{row.ady}</td>
                      <td className="py-3 pr-4 text-slate-600 dark:text-slate-300">{row.soundNote}</td>
                      <td className="py-3 font-medium whitespace-nowrap">{row.pairLabel}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Alfabe Tarihçesi (1840–2012) */}
        {tab === 'history' && (
          <div className="bg-white dark:bg-slate-900 p-5 sm:p-6 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-5">
            <div className="flex items-center gap-2">
              <History className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
              <h2 className="text-lg font-bold">Çerkes Alfabe Girişimleri Kronolojisi (1840–2012)</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {ALPHABET_TIMELINE.map((ev) => (
                <div
                  key={`${ev.year}-${ev.region}-${ev.script}`}
                  className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-950/60 space-y-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-bold text-base text-emerald-700 dark:text-emerald-400">
                      {ev.year}
                    </span>
                    <div className="flex gap-1.5">
                      <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                        {ev.region}
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded-full text-xs font-semibold ${
                          SCRIPT_BADGES[ev.script]
                        }`}
                      >
                        {ev.script}
                      </span>
                    </div>
                  </div>
                  <div className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                    {ev.author}
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                    {ev.note}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Akademik Kaynakça */}
        <footer className="text-xs text-slate-500 dark:text-slate-400 border-t border-slate-200 dark:border-slate-800 pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            Alfabe envanteri ve tarihçe kaynakçası:{' '}
            <span className="font-medium text-slate-700 dark:text-slate-300">
              Şamil Emre Aydın (Жыкъуэ Щамил), <em>Çerkes Alfabeleri</em>, Adana, 2015 (ISBN 978-605-65691-0-4)
            </span>
            . Örnek maddeler sözlüğümüzün canlı veritabanından bağlanmaktadır.
          </div>
          <Link href="/kaynaklar" className="text-emerald-600 dark:text-emerald-400 hover:underline shrink-0">
            Tüm Kaynaklar →
          </Link>
        </footer>
      </div>
    </div>
  );
}
