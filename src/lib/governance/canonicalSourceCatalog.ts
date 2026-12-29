/**
 * AG-DICT-139: Kanonik Kaynak Kataloğu çözümleyici ve denetim modülü.
 *
 * - Gerçek bibliyografik kaynakları dahili işleme etiketlerinden (TUM, corpus:,
 *   cefr-, Kitaplar/, wordlist, batch etiketleri vb.) açıkça ayırır.
 * - `source` alanının dolu olması morfolojik doğrulama kanıtı değildir.
 * - M3 canlı entegrasyonu NO-GO durumunda korunur.
 */

import rawCatalog from '@/data/canonicalSourceCatalog.json';

export type SourceCategory =
  | 'dictionaries'
  | 'grammar_morphology'
  | 'academic_studies'
  | 'corpora_texts'
  | 'digital_sources';

export interface CanonicalSourceEntry {
  sourceId: string;
  category: SourceCategory;
  title: string;
  turkishTitle?: string;
  originalTitle?: string;
  transliteratedTitle?: string;
  author?: string;
  editor?: string;
  editorialBoard?: string[];
  publisher?: string;
  year?: string;
  volumes?: string[];
  dialectScope: 'ADY' | 'KBD' | 'COMMON' | 'UNKNOWN';
  sourceLanguage?: string;
  targetLanguage?: string;
  sourceType: string;
  dictionaryFile?: string;
  sourceFamily?: string;
  usageAreas: string[];
  bibliographicVerification: 'verified_entry' | 'partial_unverified' | 'internal_reference';
  citation?: string;
  url?: string;
  morphemeSourceIds?: string[];
  aliases: string[];
  copyrightNote?: string;
  note?: string;
}

export const SOURCE_CATEGORIES: ReadonlyArray<{ id: SourceCategory; label: string }> = [
  { id: 'dictionaries', label: 'Sözlükler' },
  { id: 'grammar_morphology', label: 'Dilbilgisi ve morfoloji' },
  { id: 'academic_studies', label: 'Akademik çalışmalar' },
  { id: 'corpora_texts', label: 'Korpus ve metin koleksiyonları' },
  { id: 'digital_sources', label: 'Dijital veri kaynakları' },
];

export const CANONICAL_SOURCE_CATALOG: CanonicalSourceEntry[] =
  rawCatalog as CanonicalSourceEntry[];

export type SourceTagResolutionKind =
  | 'CATALOG_MATCH'
  | 'INTERNAL_PIPELINE_TAG'
  | 'UNRESOLVED';

export interface SourceTagResolution {
  rawLabel: string;
  kind: SourceTagResolutionKind;
  sourceId?: string;
  category?: SourceCategory;
  matchedBy?: 'exact_id' | 'alias' | 'pattern' | 'dict_object';
}

function normalizeTag(value: string): string {
  return value
    .trim()
    .toLowerCase()
    .replace(/\u04cf/g, '\u04c0')
    .replace(/\u0456/g, '\u04c0')
    .replace(/\u0406/g, '\u04c0')
    .replace(/\s+/g, ' ');
}

const byId = new Map<string, CanonicalSourceEntry>();
const byAlias = new Map<string, CanonicalSourceEntry>();

for (const entry of CANONICAL_SOURCE_CATALOG) {
  byId.set(entry.sourceId, entry);
  byAlias.set(normalizeTag(entry.sourceId), entry);
  if (entry.dictionaryFile) {
    byAlias.set(normalizeTag(entry.dictionaryFile), entry);
    byAlias.set(normalizeTag(entry.dictionaryFile.replace(/\.json$/i, '')), entry);
  }
  for (const alias of entry.aliases ?? []) {
    const key = normalizeTag(alias);
    if (!byAlias.has(key)) {
      byAlias.set(key, entry);
    }
  }
}

const INTERNAL_PIPELINE_PATTERNS: RegExp[] = [
  /^tum$/i,
  /^tum:/i,
  /^corpus:/i,
  /^cefr[-_]/i,
  /^kitaplar[\\/]/i,
  /wordlist/i,
  /^ocr:/i,
  /^manuel:/i,
  /^manuel split/i,
  /^sozluk_ara2_manuel_dogrulama$/i,
  /^lexemes-sync-\d+/i,
  /^notebooklm-curation-/i,
  /^curation-paket/i,
  /^mixed-batch/i,
  /^loan-batch/i,
  /^native-batch/i,
  /^auto-batch/i,
  /^orphan-root-sync-/i,
  /^faz\d/i,
  /^migration-/i,
  /^p[23]-/i,
  /^ady\d+_parca\d+/i,
  /^ady-?core|^adyghe core lexicon/i,
  /^ag-dict-/i,
  /^wikt:huvaj_v\d+/i,
  /^ady_source_attestations\.csv$/i,
  /^eksik_adaylar_temiz\.csv$/i,
  /^lexemes\(\d+\)\.csv$/i,
  /^mini_dictionary\.xlsx$/i,
  /^roots\.json$/i,
  /^word_families\.json$/i,
  /^shagash_en_ady_2020_rev$/i,
  /^ady_en$/i,
  /^ru_ady_parallel$/i,
  /^ady_expl_2006$/i,
  /^pipeline_derivation$/i,
  /^berik|^batch\b/i,
  /^latin-orphan-\d{4}-\d{2}-\d{2}$/i,
  /^cyr-to-lat-\d{4}-\d{2}-\d{2}$/i,
  /^loanword-batch/i,
  /^loan-group-roots$/i,
  /^loan-merge$/i,
  /^loan-final$/i,
  /^borrowed-ar-group-/i,
  /^kue99-/i,
  /^kue-temizlik$/i,
  /^asama-3c$/i,
  /^grup-h-/i,
  /^stem-match-/i,
  /^wf-1e-paket/i,
  /^wf_rebuild_/i,
  /^temkinli_/i,
  /^cleanup(?:_batch\d+)?_\d{4}-\d{2}-\d{2}$/i,
  /^manual-add$/i,
  /^manual-fix$/i,
  /^merge-fix$/i,
  /^reconcile_wf$/i,
  /^imla-fix$/i,
  /^karar\d+-/i,
  /^p0-drift-fix-/i,
  /^p1-manual-/i,
  /^sprint-r-tashih-/i,
  /^dil kurasyonu\s*\//i,
  /^curation-adim\d+$/i,
  /^task-plha-wf-completion-/i,
  /^ag_dict_\d+/i,
];

export function isInternalPipelineTag(rawLabel: string): boolean {
  const s = (rawLabel || '').trim();
  if (!s) return false;
  return INTERNAL_PIPELINE_PATTERNS.some((re) => re.test(s));
}

const BIBLIO_PATTERNS: Array<{ re: RegExp; sourceId: string }> = [
  { re: /^abaze_p\d+$/i, sourceId: 'DICT_27_ABAZE_2005' },
  { re: /^matasovi[cć]\s*2010\b/i, sourceId: 'MATASOVIC_2010' },
  { re: /^kuipers\s*1960\b/i, sourceId: 'KUIPERS_1960' },
  { re: /^urusov-1980-b\d+$/i, sourceId: 'URUSOV_1980' },
  { re: /^apazhev-(?:44|50)\b/i, sourceId: 'DICT_01_APAZHEV_2008' },
  { re: /^hakunov\s*1992\b/i, sourceId: 'HAKUNOV_1992' },
  { re: /^къэкӀыгъэхэр\s*\(bitkiler sözlüğü/i, sourceId: 'HAKUNOV_1992' },
  { re: /^адыгэ-урыс псалъалъэ\s*\+/i, sourceId: 'DICT_01_APAZHEV_2008' },
  { re: /^дыгэбзэ\s*\+\s*адыгэ-урыс псалъалъэ/i, sourceId: 'DICT_01_APAZHEV_2008' },
  { re: /32\.rus-kbd_nalchik_2013\.json/i, sourceId: 'DICT_32_NALCHIK_2013' },
  { re: /^ady sozlukleri\b/i, sourceId: 'DICT_00_AIG_2006' },
  { re: /^1\.\s*27\.08\.11г\.\s*изучаем адыгейский язык/i, sourceId: 'GUNCHOKOVA_TERCHUKOVA_2010' },
];

export function resolveSourceTag(rawInput: string | Record<string, unknown>): SourceTagResolution {
  if (rawInput && typeof rawInput === 'object') {
    const code = String(rawInput.dictCode ?? rawInput.file ?? rawInput.sourceId ?? '').trim();
    if (code) {
      const hit = byAlias.get(normalizeTag(code));
      if (hit) {
        return {
          rawLabel: code,
          kind: 'CATALOG_MATCH',
          sourceId: hit.sourceId,
          category: hit.category,
          matchedBy: 'dict_object',
        };
      }
    }
    return {
      rawLabel: code || JSON.stringify(rawInput),
      kind: 'UNRESOLVED',
    };
  }

  const raw = String(rawInput ?? '').trim();
  if (!raw) {
    return { rawLabel: '', kind: 'UNRESOLVED' };
  }

  if (byId.has(raw)) {
    const entry = byId.get(raw)!;
    return {
      rawLabel: raw,
      kind: 'CATALOG_MATCH',
      sourceId: entry.sourceId,
      category: entry.category,
      matchedBy: 'exact_id',
    };
  }

  const norm = normalizeTag(raw);
  const direct = byAlias.get(norm);
  if (direct) {
    return {
      rawLabel: raw,
      kind: 'CATALOG_MATCH',
      sourceId: direct.sourceId,
      category: direct.category,
      matchedBy: 'alias',
    };
  }

  if (isInternalPipelineTag(raw)) {
    return { rawLabel: raw, kind: 'INTERNAL_PIPELINE_TAG' };
  }

  for (const pat of BIBLIO_PATTERNS) {
    if (pat.re.test(norm) || pat.re.test(raw)) {
      const entry = byId.get(pat.sourceId);
      if (entry) {
        return {
          rawLabel: raw,
          kind: 'CATALOG_MATCH',
          sourceId: entry.sourceId,
          category: entry.category,
          matchedBy: 'pattern',
        };
      }
    }
  }

  return { rawLabel: raw, kind: 'UNRESOLVED' };
}

export interface SourceCatalogAuditInput {
  labelCounts: Array<{ label: string; count: number; field: string }>;
}

export interface SourceCatalogAuditReport {
  note: string;
  catalogTotal: number;
  byCategory: Record<string, number>;
  uniqueLabelsExamined: number;
  catalogMatchedLabels: number;
  catalogMatchedSourceIds: string[];
  unusedCatalogSourceIds: string[];
  internalPipelineLabels: Array<{ label: string; count: number; field: string }>;
  unresolvedLabels: Array<{ label: string; count: number; field: string }>;
  duplicateSourceIds: string[];
  aliasCollisions: Array<{ alias: string; sourceIds: string[] }>;
  coverageRateAmongBibliographic: number;
}

export function checkCatalogInternalIntegrity(): {
  duplicateSourceIds: string[];
  aliasCollisions: Array<{ alias: string; sourceIds: string[] }>;
} {
  const seenIds = new Set<string>();
  const duplicateSourceIds: string[] = [];
  const aliasMap = new Map<string, Set<string>>();

  for (const entry of CANONICAL_SOURCE_CATALOG) {
    if (seenIds.has(entry.sourceId)) {
      duplicateSourceIds.push(entry.sourceId);
    }
    seenIds.add(entry.sourceId);
    for (const a of entry.aliases ?? []) {
      const k = normalizeTag(a);
      if (!aliasMap.has(k)) aliasMap.set(k, new Set());
      aliasMap.get(k)!.add(entry.sourceId);
    }
  }

  const aliasCollisions: Array<{ alias: string; sourceIds: string[] }> = [];
  for (const [alias, ids] of aliasMap.entries()) {
    if (ids.size > 1) {
      aliasCollisions.push({ alias, sourceIds: Array.from(ids).sort() });
    }
  }

  return { duplicateSourceIds, aliasCollisions };
}

export function auditCanonicalSources(input: SourceCatalogAuditInput): SourceCatalogAuditReport {
  const byCategory: Record<string, number> = {};
  for (const entry of CANONICAL_SOURCE_CATALOG) {
    byCategory[entry.category] = (byCategory[entry.category] ?? 0) + 1;
  }

  const matchedSourceIds = new Set<string>();
  const internalPipelineLabels: Array<{ label: string; count: number; field: string }> = [];
  const unresolvedLabels: Array<{ label: string; count: number; field: string }> = [];
  let catalogMatchedLabels = 0;

  for (const row of input.labelCounts) {
    const res = resolveSourceTag(row.label);
    if (res.kind === 'CATALOG_MATCH' && res.sourceId) {
      catalogMatchedLabels += 1;
      matchedSourceIds.add(res.sourceId);
    } else if (res.kind === 'INTERNAL_PIPELINE_TAG') {
      internalPipelineLabels.push(row);
    } else {
      unresolvedLabels.push(row);
    }
  }

  const allCatalogIds = CANONICAL_SOURCE_CATALOG.map((e) => e.sourceId);
  const unusedCatalogSourceIds = allCatalogIds.filter((id) => !matchedSourceIds.has(id));
  const { duplicateSourceIds, aliasCollisions } = checkCatalogInternalIntegrity();

  const biblioTotal = catalogMatchedLabels + unresolvedLabels.length;
  const coverageRateAmongBibliographic =
    biblioTotal === 0 ? 1 : Number((catalogMatchedLabels / biblioTotal).toFixed(4));

  return {
    note: 'Kaynak alanının dolu olması morfolojik doğrulama kanıtı değildir. Dahili işleme etiketleri (TUM, corpus:, cefr-, Kitaplar/, batch etiketleri vb.) akademik kaynak sayılmaz.',
    catalogTotal: CANONICAL_SOURCE_CATALOG.length,
    byCategory,
    uniqueLabelsExamined: input.labelCounts.length,
    catalogMatchedLabels,
    catalogMatchedSourceIds: Array.from(matchedSourceIds).sort(),
    unusedCatalogSourceIds,
    internalPipelineLabels: internalPipelineLabels.sort((a, b) => b.count - a.count),
    unresolvedLabels: unresolvedLabels.sort((a, b) => b.count - a.count),
    duplicateSourceIds,
    aliasCollisions,
    coverageRateAmongBibliographic,
  };
}
