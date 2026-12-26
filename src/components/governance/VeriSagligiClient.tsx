'use client';

import { useState, type KeyboardEvent } from 'react';
import Link from 'next/link';
import type {
  DataHealthV2Report,
  DialectFilterKey,
  FieldFillMetric,
  HealthReport,
} from '@/infra/governance/govReports';
import StaleReportBanner from '@/components/governance/StaleReportBanner';

interface Props {
  dataHealth: DataHealthV2Report | null;
  dataHealthStatus: 'ok' | 'missing' | 'invalid';
  legacyHealth: HealthReport | null;
  stale: boolean;
  formattedGeneratedAt: string | null;
}

const DIALECT_TABS: { key: DialectFilterKey; label: string; hint: string }[] = [
  { key: 'ALL', label: 'ALL', hint: 'Tüm lehçeler' },
  { key: 'ADY', label: 'ADY', hint: 'Batı Adığece' },
  { key: 'ADG', label: 'ADG', hint: 'Ayrı ADG kategorisi' },
  { key: 'KBD', label: 'KBD', hint: 'Doğu / Kabardeyce' },
  { key: 'COMMON', label: 'COMMON', hint: 'Ortak söz varlığı' },
];

const UNAVAILABLE = 'Veri mevcut değil';

function fmtNum(n: number | null | undefined): string {
  if (typeof n !== 'number' || !Number.isFinite(n)) return UNAVAILABLE;
  return n.toLocaleString('tr-TR');
}

function fmtPct(n: number | null | undefined): string {
  if (typeof n !== 'number' || !Number.isFinite(n)) return UNAVAILABLE;
  return `%${n.toLocaleString('tr-TR', { minimumFractionDigits: 1, maximumFractionDigits: 2 })}`;
}

function fmtDate(val: string | null | undefined): string {
  if (!val) return UNAVAILABLE;
  return val;
}

export default function VeriSagligiClient({
  dataHealth,
  dataHealthStatus,
  legacyHealth,
  stale,
  formattedGeneratedAt,
}: Props) {
  const [selectedDialect, setSelectedDialect] = useState<DialectFilterKey>('ALL');

  function handleTabKeyDown(e: KeyboardEvent<HTMLButtonElement>, idx: number) {
    let nextIdx = idx;
    if (e.key === 'ArrowRight') nextIdx = (idx + 1) % DIALECT_TABS.length;
    else if (e.key === 'ArrowLeft') nextIdx = (idx - 1 + DIALECT_TABS.length) % DIALECT_TABS.length;
    else if (e.key === 'Home') nextIdx = 0;
    else if (e.key === 'End') nextIdx = DIALECT_TABS.length - 1;
    else return;
    e.preventDefault();
    const nextKey = DIALECT_TABS[nextIdx].key;
    setSelectedDialect(nextKey);
    const el = document.getElementById(`dialect-tab-${nextKey}`);
    el?.focus();
  }

  const hasAnyReport = Boolean(dataHealth || legacyHealth);
  const activeSlice = dataHealth ? dataHealth.byDialect[selectedDialect] : null;
  const si = dataHealth?.structuralIntegrity ?? null;
  const ev = dataHealth?.evidence ?? null;

  const fillRows: { key: string; label: string; color: string; metric: FieldFillMetric }[] = activeSlice
    ? [
        { key: 'wf', label: 'Word Family (wordFamilyId)', color: '#059669', metric: activeSlice.fill.wordFamily },
        { key: 'root', label: 'Kök (rootId)', color: '#d97706', metric: activeSlice.fill.root },
        { key: 'concept', label: 'Kavram (conceptId)', color: '#0d9488', metric: activeSlice.fill.concept },
        { key: 'tr', label: 'Türkçe karşılık (translations.tr)', color: '#2563eb', metric: activeSlice.fill.tr },
        { key: 'en', label: 'İngilizce karşılık (translations.en)', color: '#4f46e5', metric: activeSlice.fill.en },
        { key: 'ru', label: 'Rusça karşılık (translations.ru)', color: '#0284c7', metric: activeSlice.fill.ru },
        { key: 'ar', label: 'Arapça karşılık (translations.ar)', color: '#e11d48', metric: activeSlice.fill.ar },
        { key: 'examples', label: 'Örnek cümle (examples)', color: '#7c3aed', metric: activeSlice.fill.examples },
      ]
    : [];

  return (
    <div className="min-h-[calc(100vh-64px)] bg-slate-100 dark:bg-slate-950 px-4 pt-24 pb-10 sm:px-6">
      <div className="mx-auto max-w-5xl space-y-6">

        {/* Üst bölüm */}
        <header className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-sm">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
                ADR-GOV-016 · AG-DICT-DATA-HEALTH-032 / V3 (WP 057)
              </p>
              <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">Veri Sağlığı</h1>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                Yapısal bütünlük, alan doluluğu, lehçe bazlı dağılım ve kanıt/doğrulama durumu.{' '}
                <strong className="text-slate-800 dark:text-slate-200">Alan doluluğu ≠ veri doğruluğu.</strong>
              </p>
            </div>
            <Link
              href="/admin/yonetim"
              className="text-sm font-medium text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300"
            >
              &larr; Yönetim
            </Link>
          </div>

          {hasAnyReport && (
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-1 text-xs font-semibold text-slate-600 dark:text-slate-300">
                Son rapor: {formattedGeneratedAt ?? UNAVAILABLE}
              </span>
              <span className="rounded-full border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-1 font-mono text-xs font-semibold text-slate-700 dark:text-slate-200">
                Git commit: {dataHealth?.gitCommit ?? UNAVAILABLE}
              </span>
              {dataHealthStatus === 'ok' ? (
                <>
                  <span className="rounded-full border border-emerald-200 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/50 px-3 py-1 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                    JSON: data-health-v2
                  </span>
                  {dataHealth?.v3Governance?.version === 'v3' && (
                    <span className="rounded-full border border-indigo-200 dark:border-indigo-800 bg-indigo-50 dark:bg-indigo-950/50 px-3 py-1 text-xs font-semibold text-indigo-700 dark:text-indigo-300">
                      V3 Yönetişim
                    </span>
                  )}
                </>
              ) : (
                <span className="rounded-full border border-amber-300 dark:border-amber-700 bg-amber-50 dark:bg-amber-950/50 px-3 py-1 text-xs font-semibold text-amber-800 dark:text-amber-300">
                  {dataHealthStatus === 'invalid' ? 'data-health.json geçersiz — legacy yedek' : 'Yalnızca legacy health.json'}
                </span>
              )}
              <span className="rounded-full border border-slate-200 dark:border-slate-700 px-3 py-1 text-xs font-medium text-slate-500 dark:text-slate-400">
                Salt okunur
              </span>
            </div>
          )}
        </header>

        {!hasAnyReport ? (
          <div className="rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 py-12 px-4 text-center">
            <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">
              Rapor bulunamadı (public/admin-reports/data-health.json ve health.json)
            </p>
            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
              Üretmek için:{' '}
              <code className="rounded bg-slate-100 dark:bg-slate-800 px-2 py-0.5 font-mono text-xs">
                npm run report:governance
              </code>
            </p>
          </div>
        ) : (
          <>
            <StaleReportBanner stale={stale} />

            {dataHealthStatus !== 'ok' && (
              <div
                role="alert"
                className="rounded-2xl border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-900 dark:border-amber-700 dark:bg-amber-950/40 dark:text-amber-200"
              >
                <strong>Genişletilmiş rapor ({dataHealthStatus === 'invalid' ? 'geçersiz' : 'eksik'}):</strong>{' '}
                <code>public/admin-reports/data-health.json</code> okunamadı. Genişletilmiş bölümler için{' '}
                <strong>{UNAVAILABLE}</strong> gösterilir; aşağıda mevcut <code>health.json</code> göstergeleri korunmuştur.
              </div>
            )}

            {/* Özet kartları */}
            {dataHealth && si ? (
              <section aria-label="Özet göstergeler" className="grid grid-cols-2 gap-3 lg:grid-cols-4">
                {[
                  { label: 'Lexeme', value: dataHealth.lexemes, desc: 'Sözlükteki tüm kayıt', ok: true, sub: '✓ Kayıt havuzu' },
                  { label: 'Kök', value: dataHealth.roots, desc: 'Tanımlı kök havuzu', ok: true, sub: '✓ Kök havuzu' },
                  { label: 'Word Family', value: dataHealth.wordFamilies, desc: 'Tanımlı aile', ok: true, sub: '✓ Aile havuzu' },
                  {
                    label: 'Yapısal Bütünlük',
                    value: si.totalStructuralErrors,
                    desc: '7 yapısal kontrol (boş bağlantılar hariç)',
                    ok: si.totalStructuralErrors === 0,
                    sub: si.totalStructuralErrors === 0 ? '✓ 0 hata' : '✗ Dikkat gerektiriyor',
                  },
                ].map((c) => (
                  <article
                    key={c.label}
                    className={`rounded-2xl border bg-white p-4 shadow-sm dark:bg-slate-900 ${
                      c.ok ? 'border-slate-200 dark:border-slate-800' : 'border-rose-300 dark:border-rose-700'
                    }`}
                    style={c.ok ? undefined : { borderLeft: '5px solid #e11d48' }}
                  >
                    <p className="text-[13px] font-semibold text-slate-800 dark:text-slate-100">{c.label}</p>
                    <p className="mt-2 font-mono text-3xl font-semibold tracking-tight text-slate-900 dark:text-slate-50">
                      {fmtNum(c.value)}
                    </p>
                    <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{c.desc}</p>
                    <p
                      className={`mt-2 border-t border-slate-100 dark:border-slate-800 pt-2 text-[11px] font-medium ${
                        c.ok ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'
                      }`}
                    >
                      {c.sub}
                    </p>
                  </article>
                ))}
              </section>
            ) : (
              legacyHealth && (
                <section aria-label="Özet göstergeler (legacy)" className="grid grid-cols-2 gap-3 lg:grid-cols-4">
                  {[
                    { label: 'Lexeme', value: legacyHealth.lexemes, desc: 'Sözlükteki tüm kayıt', ok: true },
                    { label: 'Kök', value: legacyHealth.roots, desc: 'Tanımlı kök havuzu', ok: true },
                    { label: 'Word Family', value: legacyHealth.wordFamilies, desc: 'Tanımlı aile', ok: true },
                    {
                      label: 'Bütünlük',
                      value: legacyHealth.duplicateIds + legacyHealth.brokenRootRefs + legacyHealth.brokenWordFamilyRefs,
                      desc: 'Mükerrer ID + kırık kök/WF referansı',
                      ok: legacyHealth.duplicateIds + legacyHealth.brokenRootRefs + legacyHealth.brokenWordFamilyRefs === 0,
                    },
                  ].map((c) => (
                    <article
                      key={c.label}
                      className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 shadow-sm"
                    >
                      <p className="text-[13px] font-semibold text-slate-800 dark:text-slate-100">{c.label}</p>
                      <p className="mt-2 font-mono text-3xl font-semibold tracking-tight text-slate-900 dark:text-slate-50">
                        {fmtNum(c.value)}
                      </p>
                      <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{c.desc}</p>
                    </article>
                  ))}
                </section>
              )
            )}

            {/* Bölüm A: Yapısal Bütünlük */}
            <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">1. Yapısal Bütünlük</h2>
                  <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                    Tüm kırık referans, mükerrer kimlik ve geçersiz türetim kontrollerinde hedef <strong>0</strong> hatadır.
                  </p>
                </div>
                {si && (
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      si.totalStructuralErrors === 0
                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-200 dark:bg-emerald-950/50 dark:text-emerald-300 dark:border-emerald-800'
                        : 'bg-rose-50 text-rose-700 border border-rose-200 dark:bg-rose-950/50 dark:text-rose-300 dark:border-rose-800'
                    }`}
                  >
                    Toplam hata: {fmtNum(si.totalStructuralErrors)}
                  </span>
                )}
              </div>

              {si ? (
                <>
                  <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                    {[
                      { label: 'Mükerrer Lexeme ID', value: si.duplicateLexemeIds },
                      { label: 'Kırık Root referansı', value: si.brokenRootRefs },
                      { label: 'Kırık WordFamily referansı', value: si.brokenWordFamilyRefs },
                      { label: 'Kırık Concept referansı', value: si.brokenConceptRefs },
                      { label: 'Kırık Morpheme referansı', value: si.brokenMorphemeRefs },
                      { label: 'Mükerrer Morpheme ID', value: si.duplicateMorphemeIds },
                      { label: 'Geçersiz Derivation bağlantısı', value: si.invalidDerivationLinks },
                    ].map((item) => {
                      const ok = item.value === 0;
                      return (
                        <div
                          key={item.label}
                          className={`rounded-xl border p-3 ${
                            ok
                              ? 'border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/40'
                              : 'border-rose-300 dark:border-rose-700 bg-rose-50/60 dark:bg-rose-950/30'
                          }`}
                        >
                          <p className="text-xs font-medium text-slate-600 dark:text-slate-300">{item.label}</p>
                          <p
                            className={`mt-1 font-mono text-2xl font-semibold ${
                              ok ? 'text-emerald-700 dark:text-emerald-400' : 'text-rose-700 dark:text-rose-400'
                            }`}
                          >
                            {fmtNum(item.value)}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                  <p className="mt-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 p-3 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    <strong>Boş bağlantı ≠ yapısal hata:</strong> Boş Root (
                    <strong className="font-mono">{fmtNum(si.emptyRootLinksNotAnError)}</strong>) ve boş WordFamily (
                    <strong className="font-mono">{fmtNum(si.emptyWordFamilyLinksNotAnError)}</strong>) bağlantıları yapısal
                    hata olarak sayılmaz; aşağıda Alan Doluluğu bölümünde izlenir.
                  </p>
                </>
              ) : (
                <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">{UNAVAILABLE}</p>
              )}
            </section>

            {/* Bölüm B & C: Lehçeye Göre Alan Doluluğu */}
            <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-sm">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                    2. Alan Doluluğu &amp; 3. Lehçeye Göre Dağılım
                  </h2>
                  <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                    Payda: seçili lehçedeki toplam Lexeme sayısı. <strong>Alan yok (absent)</strong> ile{' '}
                    <strong>boş değer (empty)</strong> ayrı izlenir.
                  </p>
                </div>

                {dataHealth && (
                  <div
                    role="tablist"
                    aria-label="Lehçe filtresi"
                    className="inline-flex rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 p-1"
                  >
                    {DIALECT_TABS.map((t, idx) => {
                      const active = selectedDialect === t.key;
                      return (
                        <button
                          key={t.key}
                          id={`dialect-tab-${t.key}`}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          aria-controls="dialect-health-panel"
                          tabIndex={active ? 0 : -1}
                          onClick={() => setSelectedDialect(t.key)}
                          onKeyDown={(e) => handleTabKeyDown(e, idx)}
                          title={t.hint}
                          className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 ${
                            active
                              ? 'bg-white dark:bg-slate-900 text-emerald-700 dark:text-emerald-300 shadow-sm'
                              : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                          }`}
                        >
                          {t.label}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              {dataHealth && activeSlice ? (
                <div
                  id="dialect-health-panel"
                  role="tabpanel"
                  aria-labelledby={`dialect-tab-${selectedDialect}`}
                  className="mt-5"
                >
                  {/* Lehçe karşılaştırma özeti */}
                  <div className="mb-5 grid grid-cols-2 gap-2 sm:grid-cols-5">
                    {DIALECT_TABS.map((t) => {
                      const sl = dataHealth.byDialect[t.key];
                      const active = selectedDialect === t.key;
                      return (
                        <div
                          key={t.key}
                          className={`rounded-xl border px-3 py-2 text-xs ${
                            active
                              ? 'border-emerald-300 dark:border-emerald-700 bg-emerald-50/70 dark:bg-emerald-950/40'
                              : 'border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30'
                          }`}
                        >
                          <p className="font-semibold text-slate-700 dark:text-slate-200">{t.label}</p>
                          <p className="mt-0.5 font-mono text-base font-bold text-slate-900 dark:text-slate-50">
                            {fmtNum(sl.lexemes)}
                          </p>
                          <p className="text-[11px] text-slate-500 dark:text-slate-400">
                            {t.hint} · kırık: {fmtNum(sl.brokenRefs)}
                          </p>
                        </div>
                      );
                    })}
                  </div>

                  <p className="mb-5 text-xs text-slate-500 dark:text-slate-400">
                    Kanonik etiket ayrımı: <strong>ALL</strong> ({fmtNum(dataHealth.byDialect.ALL.lexemes)}) ={' '}
                    <strong>ADY</strong> ({fmtNum(dataHealth.byDialect.ADY.lexemes)}) +{' '}
                    <strong>ADG</strong> ({fmtNum(dataHealth.byDialect.ADG.lexemes)}) +{' '}
                    <strong>KBD</strong> ({fmtNum(dataHealth.byDialect.KBD.lexemes)}) +{' '}
                    <strong>COMMON</strong> ({fmtNum(dataHealth.byDialect.COMMON.lexemes)})
                    {dataHealth.otherOrInvalidDialectCount > 0
                      ? ` + diğer (${fmtNum(dataHealth.otherOrInvalidDialectCount)})`
                      : ''}
                    . KBD ve ADY kayıtları ADG kapsamına kopyalanmaz (çift sayım yok).
                  </p>

                  {selectedDialect === 'ADG' && activeSlice.lexemes === 0 && (
                    <div className="mb-5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 p-3 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                      <strong>ADG durumu (0 kayıt):</strong> Merkezi <code>LexemeDialect</code> tipi{' '}
                      (<code>&apos;KBD&apos; | &apos;ADY&apos; | &apos;COMMON&apos;</code>) içinde <code>ADG</code> tanımlı
                      değildir ve kanonik <code>lexemes.json</code> dosyasında <code>dialect === &apos;ADG&apos;</code> kaydı
                      bulunmamaktadır. Çift sayımı önlemek için ADY kayıtları ADG altında tekrarlanmaz.
                    </div>
                  )}

                  {/* Doluluk çubukları */}
                  <div className="space-y-5">
                    {fillRows.map((row) => (
                      <div key={row.key}>
                        <div className="flex flex-wrap items-end justify-between gap-2">
                          <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">{row.label}</p>
                          <p className="font-mono text-sm text-slate-600 dark:text-slate-300">
                            <span className="text-xl font-semibold">{fmtPct(row.metric.fillPct)}</span>{' '}
                            · {fmtNum(row.metric.filled)} dolu
                          </p>
                        </div>
                        <div
                          className="mt-2 h-3 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800"
                          role="progressbar"
                          aria-label={`${row.label} (${selectedDialect})`}
                          aria-valuenow={row.metric.fillPct}
                          aria-valuemin={0}
                          aria-valuemax={100}
                        >
                          <div
                            className="h-full rounded-full transition-all"
                            style={{ width: `${Math.min(Math.max(row.metric.fillPct, 0), 100)}%`, background: row.color }}
                          />
                        </div>
                        <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400">
                          Eksik toplam:{' '}
                          <strong className="text-slate-700 dark:text-slate-200">{fmtNum(row.metric.totalMissing)}</strong>{' '}
                          (alan yok: <strong className="font-mono">{fmtNum(row.metric.absent)}</strong> · boş değer:{' '}
                          <strong className="font-mono">{fmtNum(row.metric.empty)}</strong>) · payda:{' '}
                          {fmtNum(activeSlice.lexemes)}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-6 rounded-xl bg-slate-50 dark:bg-slate-800/50 p-4 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                    <strong>Ek göstergeler ({selectedDialect}):</strong> IPA boş{' '}
                    {fmtNum(activeSlice.fill.ipa.totalMissing)} (alan yok {fmtNum(activeSlice.fill.ipa.absent)} · boş{' '}
                    {fmtNum(activeSlice.fill.ipa.empty)}) · POS boş{' '}
                    {legacyHealth ? fmtNum(legacyHealth.posEmpty) : UNAVAILABLE}
                  </div>
                </div>
              ) : legacyHealth ? (
                <div className="mt-5 space-y-5">
                  {[
                    { label: 'Word Family doluluk', pct: legacyHealth.fill.wordFamilyFillPct, filled: legacyHealth.lexemes - legacyHealth.fill.wordFamilyEmpty, empty: legacyHealth.fill.wordFamilyEmpty, color: '#059669' },
                    { label: 'Kök (rootId) doluluk', pct: legacyHealth.fill.rootFillPct, filled: legacyHealth.lexemes - legacyHealth.fill.rootEmpty, empty: legacyHealth.fill.rootEmpty, color: '#d97706' },
                    { label: 'Arapça karşılık doluluk', pct: legacyHealth.fill.arabicFillPct, filled: legacyHealth.lexemes - legacyHealth.fill.arabicEmpty, empty: legacyHealth.fill.arabicEmpty, color: '#e11d48' },
                    { label: 'Kavram (conceptId) doluluk', pct: legacyHealth.fill.conceptFillPct, filled: legacyHealth.lexemes - legacyHealth.fill.conceptEmpty, empty: legacyHealth.fill.conceptEmpty, color: '#0d9488' },
                    { label: 'Örnek (example) doluluk', pct: legacyHealth.fill.exampleCoveragePct, filled: legacyHealth.fill.withExamples, empty: legacyHealth.lexemes - legacyHealth.fill.withExamples, color: '#7c3aed' },
                  ].map((row) => (
                    <div key={row.label}>
                      <div className="flex flex-wrap items-end justify-between gap-2">
                        <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">{row.label}</p>
                        <p className="font-mono text-sm text-slate-600 dark:text-slate-300">
                          <span className="text-xl font-semibold">{fmtPct(row.pct)}</span> · {fmtNum(row.filled)} dolu
                        </p>
                      </div>
                      <div
                        className="mt-2 h-3 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800"
                        role="progressbar"
                        aria-label={row.label}
                        aria-valuenow={row.pct}
                        aria-valuemin={0}
                        aria-valuemax={100}
                      >
                        <div className="h-full rounded-full" style={{ width: `${Math.min(row.pct, 100)}%`, background: row.color }} />
                      </div>
                      <p className="mt-1.5 text-xs text-slate-500">
                        Kalan: <strong>{fmtNum(row.empty)}</strong> kayıt boş
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="mt-4 text-sm text-slate-500">{UNAVAILABLE}</p>
              )}
            </section>

            {/* Bölüm D: Kanıt ve Doğrulama Durumu */}
            <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">4. Kanıt ve Doğrulama Durumu</h2>
                  <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                    Son doğrulama tarihi: <strong>{fmtDate(ev?.lastVerificationDate)}</strong>
                  </p>
                </div>
                <span className="rounded-full border border-amber-300 dark:border-amber-700 bg-amber-50 dark:bg-amber-950/50 px-3 py-1 text-xs font-semibold text-amber-800 dark:text-amber-300">
                  M3 Canlı Entegrasyon: {ev?.m3Inventory.liveIntegrationStatus ?? UNAVAILABLE}
                </span>
              </div>

              <div className="mt-4 rounded-xl border border-blue-200 dark:border-blue-800 bg-blue-50/70 dark:bg-blue-950/30 p-3 text-xs leading-relaxed text-blue-900 dark:text-blue-200">
                <strong>Kritik ilke:</strong> Bir sözlükte sözcük başlığı veya kaynak alanı bulunması,{' '}
                <strong>morfolojik doğrulama anlamına gelmez.</strong> Hesaplanamayan veya kaynağı bulunmayan göstergeler{' '}
                <code>0</code> yerine <strong>&ldquo;{UNAVAILABLE}&rdquo;</strong> olarak gösterilir.
              </div>

              {ev ? (
                <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
                  {/* Kaynak / sözlük tanıklığı */}
                  <div className="rounded-xl border border-slate-200 dark:border-slate-800 p-4">
                    <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100">Kaynak / Sözlük Tanıklığı (Lexeme)</h3>
                    <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
                      {ev.lexemeSourceAttestation.disclaimer}
                    </p>
                    <dl className="mt-3 space-y-2 text-xs">
                      <div className="flex justify-between">
                        <dt className="text-slate-600 dark:text-slate-400">Kaynak alanı dolu (tanıklı)</dt>
                        <dd className="font-mono font-semibold text-slate-900 dark:text-slate-100">
                          {fmtNum(ev.lexemeSourceAttestation.attested)} ({fmtPct(ev.lexemeSourceAttestation.attestationPct)})
                        </dd>
                      </div>
                      <div className="flex justify-between">
                        <dt className="text-slate-600 dark:text-slate-400">Kaynak alanı boş (doğrulama bekleyen)</dt>
                        <dd className="font-mono font-semibold text-slate-900 dark:text-slate-100">
                          {fmtNum(ev.lexemeSourceAttestation.unattested)}
                        </dd>
                      </div>
                      <div className="flex justify-between border-t border-slate-100 dark:border-slate-800 pt-2">
                        <dt className="text-slate-600 dark:text-slate-400">Kanonik morfem bağlı lexeme (derivation.morphemeIds)</dt>
                        <dd className="font-mono font-semibold text-slate-900 dark:text-slate-100">
                          {fmtNum(ev.canonicalMorphemeLinkedLexemes)}
                        </dd>
                      </div>
                    </dl>
                  </div>

                  {/* M3 morfolojik envanter */}
                  <div className="rounded-xl border border-slate-200 dark:border-slate-800 p-4">
                    <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100">M3 Morfolojik Envanter Durumu</h3>
                    <dl className="mt-3 space-y-2 text-xs">
                      <div className="flex justify-between">
                        <dt className="text-slate-600 dark:text-slate-400">V2 CONFIRMED (doğrulanmış)</dt>
                        <dd className="font-mono font-semibold text-emerald-700 dark:text-emerald-400">
                          {fmtNum(ev.m3Inventory.v2Confirmed)} / {fmtNum(ev.m3Inventory.v2Total)}
                        </dd>
                      </div>
                      <div className="flex justify-between">
                        <dt className="text-slate-600 dark:text-slate-400">V2 PROPOSED (onay bekleyen)</dt>
                        <dd className="font-mono font-semibold text-amber-700 dark:text-amber-400">
                          {fmtNum(ev.m3Inventory.v2Proposed)}
                        </dd>
                      </div>
                      <div className="flex justify-between">
                        <dt className="text-slate-600 dark:text-slate-400">V2 HOLD (dondurulmuş çakışma)</dt>
                        <dd className="font-mono font-semibold text-rose-700 dark:text-rose-400">
                          {fmtNum(ev.m3Inventory.v2Hold)}
                        </dd>
                      </div>
                      <div className="flex justify-between">
                        <dt className="text-slate-600 dark:text-slate-400">ADY / Both kapsam · ADY eşdeğer</dt>
                        <dd className="font-mono font-semibold text-slate-900 dark:text-slate-100">
                          {fmtNum(ev.m3Inventory.v2AdygheScope + ev.m3Inventory.v2BothScope)} ({fmtNum(ev.m3Inventory.v2AdygheScope)}+{fmtNum(ev.m3Inventory.v2BothScope)}) · {fmtNum(ev.m3Inventory.v2AdygheEquivalents)}
                        </dd>
                      </div>
                      <div className="flex justify-between border-t border-slate-100 dark:border-slate-800 pt-2">
                        <dt className="text-slate-600 dark:text-slate-400">V1 dondurulmuş envanter</dt>
                        <dd className="font-mono font-semibold text-slate-900 dark:text-slate-100">
                          {fmtNum(ev.m3Inventory.v1FrozenCount)}
                        </dd>
                      </div>
                    </dl>
                  </div>

                  {/* 031 ADY Morfolojik Kanıt */}
                  <div className="rounded-xl border border-slate-200 dark:border-slate-800 p-4">
                    <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100">
                      031 ADY Morfolojik Kanıt Özeti
                    </h3>
                    <dl className="mt-3 space-y-2 text-xs">
                      <div className="flex justify-between">
                        <dt className="text-slate-600 dark:text-slate-400">İncelenen 453 aday / 104 açık ek</dt>
                        <dd className="font-mono font-semibold text-slate-900 dark:text-slate-100">
                          {fmtNum(ev.adyEvidence031.candidates453Total)} / {fmtNum(ev.adyEvidence031.explicit104Total)}
                        </dd>
                      </div>
                      <div className="flex justify-between">
                        <dt className="text-slate-600 dark:text-slate-400">Yeni doğrulanmış ADY morfemi</dt>
                        <dd className="font-mono font-semibold text-emerald-700 dark:text-emerald-400">
                          {fmtNum(ev.adyEvidence031.confirmedNewAdygheMorphemes)}
                        </dd>
                      </div>
                      <div className="flex justify-between">
                        <dt className="text-slate-600 dark:text-slate-400">PROPOSED / REVIEW / HOLD</dt>
                        <dd className="font-mono font-semibold text-amber-700 dark:text-amber-400">
                          {fmtNum(ev.adyEvidence031.proposedCount)} / {fmtNum(ev.adyEvidence031.reviewCount)} /{' '}
                          {fmtNum(ev.adyEvidence031.holdCount)}
                        </dd>
                      </div>
                      <div className="flex justify-between">
                        <dt className="text-slate-600 dark:text-slate-400">Açık ADY morfem karar anahtarı (tekil)</dt>
                        <dd className="font-mono font-semibold text-amber-700 dark:text-amber-400">
                          {fmtNum(ev.adyEvidence031.uniqueOpenDecisionKeys ?? null)}
                        </dd>
                      </div>
                      <div className="flex justify-between">
                        <dt className="text-slate-600 dark:text-slate-400">Homonim / parçacık ayrımı (453↔104)</dt>
                        <dd className="font-mono font-semibold text-slate-900 dark:text-slate-100">
                          {fmtNum(ev.adyEvidence031.homonymConflictsCount)}
                        </dd>
                      </div>
                      <div className="flex justify-between">
                        <dt className="text-slate-600 dark:text-slate-400">M3 V2 ADG kapsamı · morfem bağlı</dt>
                        <dd className="font-mono font-semibold text-slate-900 dark:text-slate-100">
                          {fmtNum(ev.adgEvidence?.m3V2ScopeCount ?? ev.m3Inventory.v2AdgScope ?? null)} ·{' '}
                          {fmtNum(ev.adgEvidence?.canonicalMorphemeLinkedLexemes ?? null)}
                        </dd>
                      </div>
                      <div className="flex justify-between border-t border-slate-100 dark:border-slate-800 pt-2">
                        <dt className="text-slate-600 dark:text-slate-400">ADG REVIEW/HOLD (031 ADY&apos;den ayrı)</dt>
                        <dd className="font-mono font-semibold text-slate-700 dark:text-slate-300">
                          {fmtNum(ev.adgEvidence?.reviewHoldCount ?? null)}
                        </dd>
                      </div>
                      <div className="flex justify-between border-t border-slate-100 dark:border-slate-800 pt-2">
                        <dt className="text-slate-600 dark:text-slate-400">453 içinde yanlış pozitif (NOT_MORPHEME)</dt>
                        <dd className="font-mono font-semibold text-slate-700 dark:text-slate-300">
                          {fmtNum(ev.adyEvidence031.falsePositives453)}
                        </dd>
                      </div>
                    </dl>
                  </div>

                  {/* Küresel kaynak çelişki defteri */}
                  <div className="rounded-xl border border-dashed border-slate-300 dark:border-slate-700 p-4">
                    <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100">Küresel Kaynak Çelişki Defteri</h3>
                    <p className="mt-3 font-mono text-2xl font-semibold text-slate-500 dark:text-slate-400">
                      {fmtNum(ev.globalSourceConflictLedger)}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                      Tüm sözlük genelinde birleşik bir kaynak çelişki defteri henüz üretilmemiştir. Yanlış güven
                      oluşturmamak için bu gösterge <code>0</code> yerine <strong>{UNAVAILABLE}</strong> olarak raporlanır.
                    </p>
                  </div>
                </div>
              ) : (
                <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">{UNAVAILABLE}</p>
              )}
            </section>

            {/* Bölüm E: WP 057 Data Health V3 Yönetişim Özeti */}
            <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                    5. Yönetişim, Kaynak İzlenebilirliği ve M3 Güvenlik Özeti (V3)
                  </h2>
                  <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                    WP 057 salt-okunur V3 katmanı: kaynak izlenebilirliği, üç bağımsız kanıt düzeyi, REVIEW/HOLD kuyrukları ve M3 V1/V2 tüketici güvenliği.
                  </p>
                </div>
                <span className="rounded-full border border-indigo-200 dark:border-indigo-800 bg-indigo-50 dark:bg-indigo-950/50 px-3 py-1 text-xs font-semibold text-indigo-700 dark:text-indigo-300">
                  {dataHealth?.v3Governance ? 'V3 Aktif' : UNAVAILABLE}
                </span>
              </div>

              {dataHealth?.v3Governance ? (() => {
                const v3 = dataHealth.v3Governance;
                return (
                  <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
                    <div className="rounded-xl border border-slate-200 dark:border-slate-800 p-4">
                      <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100">Kaynak İzlenebilirliği &amp; Grafik</h3>
                      <dl className="mt-3 space-y-2 text-xs">
                        <div className="flex justify-between">
                          <dt className="text-slate-600 dark:text-slate-400">Kaynaklı lexeme (sources/source)</dt>
                          <dd className="font-mono font-semibold text-slate-900 dark:text-slate-100">
                            {fmtNum(v3.sourceTraceability.lexemesWithSources)} ({fmtPct(v3.sourceTraceability.lexemesWithSourcesPct)})
                          </dd>
                        </div>
                        <div className="flex justify-between">
                          <dt className="text-slate-600 dark:text-slate-400">Türetim kaynaklı (derivation.source)</dt>
                          <dd className="font-mono font-semibold text-slate-900 dark:text-slate-100">
                            {fmtNum(v3.sourceTraceability.lexemesWithDerivationSource)} ({fmtPct(v3.sourceTraceability.lexemesWithDerivationSourcePct)})
                          </dd>
                        </div>
                        <div className="flex justify-between">
                          <dt className="text-slate-600 dark:text-slate-400">Örnek kaynak alanı (examplesSource / nesne)</dt>
                          <dd className="font-mono font-semibold text-slate-900 dark:text-slate-100">
                            {fmtNum(v3.sourceTraceability.lexemesWithExamplesSource)} · {fmtNum(v3.sourceTraceability.examplesWithSource)} / {fmtNum(v3.sourceTraceability.totalExamples)}
                          </dd>
                        </div>
                        <div className="flex justify-between border-t border-slate-100 dark:border-slate-800 pt-2">
                          <dt className="text-slate-600 dark:text-slate-400">Canlı Graph / Taksonomi V2 kenarı</dt>
                          <dd className="font-mono font-semibold text-slate-900 dark:text-slate-100">
                            {fmtNum(v3.sourceTraceability.relatedConceptsLiveEdges)} / {fmtNum(v3.sourceTraceability.taxonomyV2Edges)}
                          </dd>
                        </div>
                      </dl>
                    </div>

                    <div className="rounded-xl border border-slate-200 dark:border-slate-800 p-4">
                      <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100">Üç Bağımsız Kanıt Düzeyi</h3>
                      <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
                        {v3.evidenceLevels.multilingualFill.disclaimer}
                      </p>
                      <dl className="mt-3 space-y-2 text-xs">
                        <div className="flex justify-between">
                          <dt className="text-slate-600 dark:text-slate-400">1) Kaynak tanıklığı</dt>
                          <dd className="font-mono font-semibold text-slate-900 dark:text-slate-100">
                            {fmtNum(v3.evidenceLevels.sourceAttestation.count)} ({fmtPct(v3.evidenceLevels.sourceAttestation.pct)})
                          </dd>
                        </div>
                        <div className="flex justify-between">
                          <dt className="text-slate-600 dark:text-slate-400">2) Morfem / türetim kökü bağlı</dt>
                          <dd className="font-mono font-semibold text-slate-900 dark:text-slate-100">
                            {fmtNum(v3.evidenceLevels.morphologicalEvidence.morphemeLinkedLexemes)} / {fmtNum(v3.evidenceLevels.morphologicalEvidence.derivationRootLinkedLexemes)}
                          </dd>
                        </div>
                        <div className="flex justify-between border-t border-slate-100 dark:border-slate-800 pt-2">
                          <dt className="text-slate-600 dark:text-slate-400">3) Çok dilli doluluk (EN / RU / AR / Örnek)</dt>
                          <dd className="font-mono font-semibold text-slate-900 dark:text-slate-100">
                            {fmtPct(v3.evidenceLevels.multilingualFill.enPct)} · {fmtPct(v3.evidenceLevels.multilingualFill.ruPct)} · {fmtPct(v3.evidenceLevels.multilingualFill.arPct)} · {fmtPct(v3.evidenceLevels.multilingualFill.examplesPct)}
                          </dd>
                        </div>
                      </dl>
                    </div>

                    <div className="rounded-xl border border-slate-200 dark:border-slate-800 p-4">
                      <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100">REVIEW / HOLD ve Eksik Kuyruk Özeti</h3>
                      <dl className="mt-3 space-y-2 text-xs">
                        <div className="flex justify-between">
                          <dt className="text-slate-600 dark:text-slate-400">M3 V2 PROPOSED / HOLD</dt>
                          <dd className="font-mono font-semibold text-amber-700 dark:text-amber-400">
                            {fmtNum(v3.reviewHoldSummary.m3V2Proposed)} / {fmtNum(v3.reviewHoldSummary.m3V2Hold)}
                          </dd>
                        </div>
                        <div className="flex justify-between">
                          <dt className="text-slate-600 dark:text-slate-400">031 ADY açık karar anahtarı</dt>
                          <dd className="font-mono font-semibold text-slate-900 dark:text-slate-100">
                            {fmtNum(v3.reviewHoldSummary.ady031UniqueOpenKeys)}
                          </dd>
                        </div>
                        <div className="flex justify-between">
                          <dt className="text-slate-600 dark:text-slate-400">Boş Root / WF / Örnek</dt>
                          <dd className="font-mono font-semibold text-slate-900 dark:text-slate-100">
                            {fmtNum(v3.reviewHoldSummary.emptyRootLinks)} / {fmtNum(v3.reviewHoldSummary.emptyWordFamilyLinks)} / {fmtNum(v3.reviewHoldSummary.emptyExamples)}
                          </dd>
                        </div>
                        <div className="flex justify-between">
                          <dt className="text-slate-600 dark:text-slate-400">Boş çeviri (EN / RU / AR)</dt>
                          <dd className="font-mono font-semibold text-slate-900 dark:text-slate-100">
                            {fmtNum(v3.reviewHoldSummary.emptyTranslations.en)} / {fmtNum(v3.reviewHoldSummary.emptyTranslations.ru)} / {fmtNum(v3.reviewHoldSummary.emptyTranslations.ar)}
                          </dd>
                        </div>
                        <div className="flex justify-between border-t border-slate-100 dark:border-slate-800 pt-2">
                          <dt className="text-slate-600 dark:text-slate-400">Boş rootId + dolu derivation.rootIds</dt>
                          <dd className="font-mono font-semibold text-amber-700 dark:text-amber-400">
                            {fmtNum(v3.reviewHoldSummary.placeholderDerivationRootsWithEmptyRootId)}
                          </dd>
                        </div>
                      </dl>
                    </div>

                    <div className="rounded-xl border border-amber-200 dark:border-amber-800 bg-amber-50/40 dark:bg-amber-950/20 p-4">
                      <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100">M3 V1/V2 Tüketici Güvenlik Durumu</h3>
                      <dl className="mt-3 space-y-2 text-xs">
                        <div className="flex justify-between">
                          <dt className="text-slate-600 dark:text-slate-400">Canlı entegrasyon kapısı</dt>
                          <dd className="font-mono font-bold text-amber-800 dark:text-amber-300">
                            {v3.m3SafetyStatus.liveIntegrationStatus}
                          </dd>
                        </div>
                        <div className="flex justify-between">
                          <dt className="text-slate-600 dark:text-slate-400">V1 / V2 toplam / delta</dt>
                          <dd className="font-mono font-semibold text-slate-900 dark:text-slate-100">
                            {fmtNum(v3.m3SafetyStatus.v1FrozenCount)} / {fmtNum(v3.m3SafetyStatus.v2Total)} / {fmtNum(v3.m3SafetyStatus.v1V2DeltaCount)}
                          </dd>
                        </div>
                        <div className="flex justify-between">
                          <dt className="text-slate-600 dark:text-slate-400">Kırık morfem / geçersiz derivation</dt>
                          <dd className="font-mono font-semibold text-emerald-700 dark:text-emerald-400">
                            {fmtNum(v3.m3SafetyStatus.brokenDerivationMorphemeRefs)} / {fmtNum(v3.m3SafetyStatus.invalidDerivationLinks)}
                          </dd>
                        </div>
                        <div className="flex justify-between border-t border-amber-200/70 dark:border-amber-800/60 pt-2">
                          <dt className="text-slate-600 dark:text-slate-400">InflectionHandler / Builder yazım kalkanı</dt>
                          <dd className="font-mono font-semibold text-emerald-700 dark:text-emerald-400">
                            {v3.m3SafetyStatus.inflectionHandlerAuditGuarded ? 'AKTİF' : 'PASİF'} / {v3.m3SafetyStatus.v2BuilderWriteProtected ? 'KORUMALI' : 'AÇIK'}
                          </dd>
                        </div>
                      </dl>
                    </div>
                  </div>
                );
              })() : (
                <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">{UNAVAILABLE}</p>
              )}
            </section>
          </>
        )}
      </div>
    </div>
  );
}
