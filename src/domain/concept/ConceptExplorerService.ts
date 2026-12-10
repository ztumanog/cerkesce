/**
 * File: src/domain/concept/ConceptExplorerService.ts
 * Layer: Domain (Service)
 *
 * ConceptExplorerService — CONCEPT_EXPLORER_ARCHITECTURE.md (TASK-003).
 * concepts.json (SSOT) + lexemes.json üzerinden ConceptExplorerDTO üretir.
 *
 * Performans notu: lexemes.json (~64 MB) STATİK import edilmez; ilk sorguda
 * fs üzerinden okunup Map<conceptId, Lexeme[]> indeksine alınır (tek geçiş).
 * DTO'lar conceptId anahtarıyla önbelleklenir; clearConceptExplorerCache()
 * indeks + önbelleği sıfırlar.
 */
import fs from 'node:fs';
import path from 'node:path';
import { getConceptCatalogEntry, getConceptDisplayNameTr } from './ConceptRegistry';
import type {
  ConceptEtymologySummary,
  ConceptExplorerDTO,
  ConceptLexemeSummary,
  ConceptStats,
  DialectDistributionItem,
  RelatedFamily,
  RelatedRoot,
} from './ConceptExplorerDTO';

interface RawLexeme {
  id?: unknown;
  form?: unknown;
  pos?: unknown;
  partOfSpeech?: unknown;
  conceptId?: unknown;
  rootId?: unknown;
  wordFamilyId?: unknown;
  dialect?: unknown;
  synonyms?: unknown;
  examples?: unknown;
  explanations?: unknown;
  dialectVariants?: unknown;
}

interface RawRoot {
  id?: unknown;
  form?: unknown;
}

interface RawFamily {
  id?: unknown;
  headword?: unknown;
  primaryMeaning?: unknown;
}

const LINGUISTIC_DIR = path.join(process.cwd(), 'public', 'data', 'linguistic');

let lexemeIndex: Map<string, RawLexeme[]> | null = null;
let rootLabels: Map<string, string> | null = null;
let familyLabels: Map<string, string> | null = null;
const dtoCache = new Map<string, ConceptExplorerDTO>();

function readJsonArray(fileName: string): unknown[] {
  const raw = fs.readFileSync(path.join(LINGUISTIC_DIR, fileName), 'utf8').replace(/^﻿/, '');
  const parsed = JSON.parse(raw);
  return Array.isArray(parsed) ? parsed : [];
}

function asString(value: unknown): string | undefined {
  return typeof value === 'string' && value.trim().length > 0 ? value.trim() : undefined;
}

function ensureLexemeIndex(): Map<string, RawLexeme[]> {
  if (lexemeIndex) return lexemeIndex;
  const index = new Map<string, RawLexeme[]>();
  for (const raw of readJsonArray('lexemes.json')) {
    const lx = raw as RawLexeme;
    const conceptId = asString(lx.conceptId);
    if (!conceptId) continue;
    const bucket = index.get(conceptId);
    if (bucket) bucket.push(lx);
    else index.set(conceptId, [lx]);
  }
  lexemeIndex = index;
  return index;
}

function ensureRootLabels(): Map<string, string> {
  if (rootLabels) return rootLabels;
  const map = new Map<string, string>();
  for (const raw of readJsonArray('roots.json')) {
    const r = raw as RawRoot;
    const id = asString(r.id);
    if (id) map.set(id, asString(r.form) ?? id);
  }
  rootLabels = map;
  return map;
}

function ensureFamilyLabels(): Map<string, string> {
  if (familyLabels) return familyLabels;
  const map = new Map<string, string>();
  for (const raw of readJsonArray('word_families.json')) {
    const f = raw as RawFamily;
    const id = asString(f.id);
    if (id) map.set(id, asString(f.headword) ?? asString(f.primaryMeaning) ?? id);
  }
  familyLabels = map;
  return map;
}

function toLexemeSummary(lx: RawLexeme): ConceptLexemeSummary {
  const explanations = Array.isArray(lx.explanations) ? lx.explanations : [];
  const firstExplanation = explanations[0] as { kbd?: unknown } | undefined;
  const examples = Array.isArray(lx.examples) ? lx.examples : [];
  const dialects: string[] = [];
  const dialect = asString(lx.dialect);
  if (dialect) dialects.push(dialect);
  return {
    id: asString(lx.id) ?? '',
    lemma: asString(lx.form) ?? '',
    pos: asString(lx.pos) ?? asString(lx.partOfSpeech),
    rootId: asString(lx.rootId),
    familyId: asString(lx.wordFamilyId),
    dialects,
    hasExplanation: explanations.length > 0,
    explanation: firstExplanation ? asString(firstExplanation.kbd) : undefined,
    example: examples.length > 0 && typeof examples[0] === 'string' ? examples[0] : undefined,
  };
}

function buildDto(conceptId: string): ConceptExplorerDTO {
  const index = ensureLexemeIndex();
  const catalogEntry = getConceptCatalogEntry(conceptId);
  const lexemes = index.get(conceptId) ?? [];

  const lexemeSummaries = lexemes.map(toLexemeSummary);

  const rootIds = new Set<string>();
  const familyIds = new Set<string>();
  const dialectCounts = new Map<string, { lexemeCount: number; variantCount: number }>();
  const synonyms = new Set<string>();
  const examples: string[] = [];

  lexemes.forEach((lx, i) => {
    const summary = lexemeSummaries[i];
    if (summary.rootId) rootIds.add(summary.rootId);
    if (summary.familyId) familyIds.add(summary.familyId);
    if (summary.dialects.length > 0) {
      const dialect = summary.dialects[0];
      const entry = dialectCounts.get(dialect) ?? { lexemeCount: 0, variantCount: 0 };
      entry.lexemeCount += 1;
      if (lx.dialectVariants && typeof lx.dialectVariants === 'object') entry.variantCount += 1;
      dialectCounts.set(dialect, entry);
    }
    if (Array.isArray(lx.synonyms)) {
      for (const s of lx.synonyms) {
        const v = asString(s);
        if (v) synonyms.add(v);
      }
    }
    if (Array.isArray(lx.examples)) {
      for (const e of lx.examples) {
        if (typeof e === 'string' && e.trim()) examples.push(e.trim());
      }
    }
  });

  const roots: RelatedRoot[] = [...rootIds].map((id) => ({ id, label: ensureRootLabels().get(id) ?? id }));
  const families: RelatedFamily[] = [...familyIds].map((id) => ({
    id,
    label: ensureFamilyLabels().get(id) ?? id,
  }));

  const total = lexemes.length;
  const withExplanation = lexemeSummaries.filter((s) => s.hasExplanation).length;
  const stats: ConceptStats = {
    lexemeCount: total,
    rootCount: roots.length,
    familyCount: families.length,
    exampleCount: examples.length,
    synonymCount: synonyms.size,
    explanationCoverage: total > 0 ? withExplanation / total : 0,
  };

  const dialectDistribution: DialectDistributionItem[] = [...dialectCounts.entries()].map(([dialect, c]) => ({
    dialect,
    lexemeCount: c.lexemeCount,
    variantCount: c.variantCount,
    ratio: total > 0 ? c.lexemeCount / total : 0,
  }));

  const etymology: ConceptEtymologySummary = { roots, families };

  return {
    conceptId,
    title: catalogEntry?.tr?.trim() || getConceptDisplayNameTr(conceptId) || conceptId,
    status: catalogEntry ? 'active' : 'fallback',
    stats,
    roots,
    families,
    lexemes: lexemeSummaries,
    dialectDistribution,
    synonyms: [...synonyms],
    examples,
    etymology,
    // REV-4: relatedConcepts — Semantic Graph fazında doldurulacak
  };
}

/** Bir kavramın ConceptExplorerDTO'sini üretir/önbellekten döner. */
export function getConceptExplorer(rawConceptId: string): ConceptExplorerDTO {
  const key = (rawConceptId ?? '').trim();
  const cached = dtoCache.get(key);
  if (cached) return cached;
  const dto = buildDto(key);
  dtoCache.set(key, dto);
  return dto;
}

/** Önbellekteki DTO sayısı (test/gözlem amaçlı). */
export function getConceptExplorerCacheSize(): number {
  return dtoCache.size;
}

/** İndeks ve DTO önbelleğini sıfırlar (test hook'u / veri güncellemesi). */
export function clearConceptExplorerCache(): void {
  lexemeIndex = null;
  rootLabels = null;
  familyLabels = null;
  dtoCache.clear();
}
