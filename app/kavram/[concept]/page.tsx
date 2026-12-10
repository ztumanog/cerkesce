/**
 * Kavram Detay (Concept Explorer MVP) — TASK-004
 *
 * Kanonik rota: /kavram/[conceptId]
 * Veri kaynağı: ConceptExplorerService (concepts.json SSOT + lexemes.json).
 * Mimari: CONCEPT_EXPLORER_ARCHITECTURE.md (REV-1 stats, REV-2 root/family
 * nesneleri; grafik yok — TASK-005'te Cross-Dialect Section eklenir).
 */
import React from 'react';
import Link from 'next/link';
import { getConceptExplorer } from '@/domain/concept/ConceptExplorerService';
import type { ConceptExplorerDTO, DialectDistributionItem } from '@/domain/concept/ConceptExplorerDTO';

interface PageProps {
  params: Promise<{ concept: string }>;
}

function StatCard({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="rounded-lg border border-slate-800 bg-slate-900/60 px-4 py-3">
      <div className="text-xs uppercase tracking-wide text-slate-400">{label}</div>
      <div className="mt-1 text-lg font-semibold text-slate-100">{value}</div>
    </div>
  );
}

function DialectBar({ item }: { item: DialectDistributionItem }) {
  const pct = Math.round(item.ratio * 100);
  const color =
    item.dialect === 'KBD'
      ? 'bg-sky-500'
      : item.dialect === 'ADY'
        ? 'bg-emerald-500'
        : 'bg-amber-500';
  return (
    <div className="flex items-center gap-3">
      <span className="w-16 shrink-0 text-sm font-medium text-slate-300">{item.dialect}</span>
      <div className="h-2 flex-1 overflow-hidden rounded-full bg-slate-800">
        <div className={`h-full ${color}`} style={{ width: `${pct}%` }} />
      </div>
      <span className="w-28 shrink-0 text-right text-xs text-slate-400">
        {item.lexemeCount} leksem · %{pct}
      </span>
    </div>
  );
}

export default async function KavramDetailPage({ params }: PageProps) {
  const { concept } = await params;
  const conceptId = decodeURIComponent(concept).trim();
  const dto: ConceptExplorerDTO = getConceptExplorer(conceptId);

  return (
    <main className="mx-auto max-w-4xl px-4 py-8">
      {/* Geri dönüş */}
      <Link href="/kavramlar" className="text-sm text-slate-400 transition-colors hover:text-amber-300">
        ← Kavramlar
      </Link>

      {/* Başlık */}
      <header className="mt-4 border-b border-slate-800 pb-6">
        <div className="flex flex-wrap items-baseline gap-3">
          <h1 className="text-3xl font-bold text-slate-100">{dto.title}</h1>
          {dto.status === 'fallback' ? (
            <span className="rounded border border-amber-600/50 bg-amber-900/40 px-2 py-0.5 text-xs text-amber-300">
              kayıt bulunamadı — kavram kataloğu kapsam genişletiliyor
            </span>
          ) : (
            <span className="rounded border border-emerald-600/40 bg-emerald-900/30 px-2 py-0.5 text-xs text-emerald-300">
              aktif
            </span>
          )}
        </div>
        <p className="mt-1 font-mono text-sm text-slate-500">{dto.conceptId}</p>
      </header>

      {/* İstatistikler (REV-1) */}
      <section className="mt-6" aria-label="Kavram istatistikleri">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          <StatCard label="Leksem" value={dto.stats.lexemeCount} />
          <StatCard label="Kök" value={dto.stats.rootCount} />
          <StatCard label="Aile" value={dto.stats.familyCount} />
          <StatCard label="Örnek" value={dto.stats.exampleCount} />
          <StatCard label="Eş anlamlı" value={dto.stats.synonymCount} />
          <StatCard label="Açıklama" value={`%${Math.round(dto.stats.explanationCoverage * 100)}`} />
        </div>
      </section>

      {/* Leksemler */}
      <section className="mt-8" aria-label="Leksemler">
        <h2 className="mb-3 text-lg font-semibold text-slate-200">
          Leksemler <span className="text-sm font-normal text-slate-500">({dto.lexemes.length})</span>
        </h2>
        {dto.lexemes.length === 0 ? (
          <p className="rounded-lg border border-slate-800 bg-slate-900/40 px-4 py-6 text-center text-sm text-slate-500">
            Bu kavram için henüz eşleştirilmiş kelime kaydı bulunamadı.
          </p>
        ) : (
          <ul className="space-y-2">
            {dto.lexemes.map((lx) => (
              <li key={lx.id} className="rounded-lg border border-slate-800 bg-slate-900/40 px-4 py-3">
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <Link
                    href={`/lexeme/${lx.id}`}
                    className="text-lg font-semibold text-slate-100 hover:text-amber-300"
                  >
                    {lx.lemma}
                  </Link>
                  {lx.pos && (
                    <span className="rounded bg-slate-800 px-1.5 py-0.5 text-xs text-slate-400">{lx.pos}</span>
                  )}
                  {lx.dialects.map((d) => (
                    <span
                      key={d}
                      className={`rounded px-1.5 py-0.5 text-xs ${
                        d === 'KBD'
                          ? 'bg-sky-950 text-sky-300'
                          : d === 'ADY'
                            ? 'bg-emerald-950 text-emerald-300'
                            : 'bg-amber-950 text-amber-300'
                      }`}
                    >
                      {d}
                    </span>
                  ))}
                </div>
                {lx.explanation && <p className="mt-1 text-sm text-slate-400">{lx.explanation}</p>}
                {lx.example && <p className="mt-1 text-sm italic text-slate-500">{lx.example}</p>}
              </li>
            ))}
          </ul>
        )}
      </section>

      {/* Kökler (REV-2) */}
      <section className="mt-8" aria-label="Kökler">
        <h2 className="mb-3 text-lg font-semibold text-slate-200">
          Kökler <span className="text-sm font-normal text-slate-500">({dto.roots.length})</span>
        </h2>
        {dto.roots.length === 0 ? (
          <p className="text-sm text-slate-500">Kayıt bulunamadı.</p>
        ) : (
          <div className="flex flex-wrap gap-2">
            {dto.roots.map((r) => (
              <span
                key={r.id}
                className="rounded-full border border-slate-700 bg-slate-900/60 px-3 py-1 text-sm text-slate-300"
                title={r.id}
              >
                {r.label}
              </span>
            ))}
          </div>
        )}
      </section>

      {/* Kelime Aileleri (REV-2) */}
      <section className="mt-8" aria-label="Kelime aileleri">
        <h2 className="mb-3 text-lg font-semibold text-slate-200">
          Kelime Aileleri <span className="text-sm font-normal text-slate-500">({dto.families.length})</span>
        </h2>
        {dto.families.length === 0 ? (
          <p className="text-sm text-slate-500">Kayıt bulunamadı.</p>
        ) : (
          <div className="flex flex-wrap gap-2">
            {dto.families.map((f) => (
              <span
                key={f.id}
                className="rounded-full border border-slate-700 bg-slate-900/60 px-3 py-1 text-sm text-slate-300"
                title={f.id}
              >
                {f.label}
              </span>
            ))}
          </div>
        )}
      </section>

      {/* Lehçe Dağılımı */}
      <section className="mt-8" aria-label="Lehçe dağılımı">
        <h2 className="mb-3 text-lg font-semibold text-slate-200">Lehçe Dağılımı</h2>
        {dto.dialectDistribution.length === 0 ? (
          <p className="text-sm text-slate-500">Kayıt bulunamadı.</p>
        ) : (
          <div className="space-y-2">
            {dto.dialectDistribution.map((item) => (
              <DialectBar key={item.dialect} item={item} />
            ))}
          </div>
        )}
      </section>

      {/* Eş anlamlılar */}
      {dto.synonyms.length > 0 && (
        <section className="mt-8" aria-label="Eş anlamlılar">
          <h2 className="mb-3 text-lg font-semibold text-slate-200">
            Eş Anlamlılar <span className="text-sm font-normal text-slate-500">({dto.synonyms.length})</span>
          </h2>
          <div className="flex flex-wrap gap-2">
            {dto.synonyms.map((s) => (
              <span
                key={s}
                className="rounded-full border border-slate-700 bg-slate-900/60 px-3 py-1 text-sm text-slate-300"
              >
                {s}
              </span>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
