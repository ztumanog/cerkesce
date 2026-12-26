/**
 * @file src/lib/dictionary/sourceEntryLookup.ts
 * @description AG-DICT-SOURCE-STORAGE-HYGIENE-085 — Salt okunur, tembel (lazy),
 * katalog beyaz listeli kaynak sözlük madde çözümleyicisi (SERVER-ONLY).
 *
 * - Büyük kaynak JSON dosyalarını tarayıcıya indirmez.
 * - `dictionaries.json` dışındaki dosya yollarını reddeder (path traversal korumalı).
 * - Önceden doğrulanmış katalog kararlarını korur:
 *     0.Ady-Ady_AIG.json → ADY→ADY, Batı (ADY), AIG, 2006
 *     1.Ady-Ady_AP.json  → KBD→RU, Doğu (KBD), Apaşev, 2008
 */

import fs from 'node:fs';
import path from 'node:path';
import { normalizePalochka } from '@/domain/utils/normalizePalochka';
import { normKey } from '@/lib/lexemeIndex';
import { cleanHtml, isValidYear } from '@/lib/paylasimGorseli';
import { resolveLexemeSources } from '@/lib/normalizers/lexemeProvenanceResolver';

export interface SourceBibliographyDTO {
  sourceId: string | null;
  file: string | null;
  title: string;
  originalTitle: string | null;
  author: string | null;
  editor: string | null;
  publisher: string | null;
  year: string | null;
  sourceLanguage: string | null;
  targetLanguage: string | null;
  dialectLabel: string | null;
  totalWords: number | null;
}

export interface SourceEntryMatch {
  headword: string;
  definitions: string[];
  partOfSpeech?: string;
  synonyms?: string[];
  redirect?: string;
  targetLanguage?: string;
  multiGloss?: { tr?: string; en?: string; ru?: string };
}

export type SourceLookupStatus =
  | 'FOUND'
  | 'ENTRY_NOT_FOUND'
  | 'EXTERNAL_CATALOG_ONLY'
  | 'UNKNOWN_SOURCE';

export interface SourceLookupResult {
  ok: boolean;
  status: SourceLookupStatus;
  queryWord: string;
  bibliography: SourceBibliographyDTO | null;
  matches: SourceEntryMatch[];
  nonCanonicalNotice: string;
  message?: string;
}

interface RawCatalogEntry {
  sourceId?: string;
  file?: string | null;
  title?: string;
  originalTitle?: string;
  author?: string;
  editor?: string;
  publisher?: string;
  year?: string | number;
  sourceLanguage?: string;
  targetLanguage?: string;
  dialect?: string;
  total_words?: number;
}

interface IndexedSourceFile {
  byKey: Map<string, SourceEntryMatch[]>;
}

const NON_CANONICAL_NOTICE =
  'Bu kayıt kaynak sözlüğün özgün tanıklığıdır; kanonik madde otoritesi değildir.';

let cachedCatalog: {
  mtimeMs: number;
  entries: RawCatalogEntry[];
  byFile: Map<string, RawCatalogEntry>;
  bySourceId: Map<string, RawCatalogEntry>;
} | null = null;

const fileIndexCache = new Map<string, { mtimeMs: number; index: IndexedSourceFile }>();

function formatDialectLabel(dialect?: string | null): string | null {
  const d = String(dialect || '').trim().toLowerCase();
  if (!d) return null;
  if (d === 'western' || d === 'ady' || d === 'bati' || d === 'batı') return 'Batı (ADY)';
  if (d === 'dogu' || d === 'doğu' || d === 'kbd' || d === 'eastern') return 'Doğu (KBD)';
  if (d === 'common' || d === 'ortak') return 'Ortak (COMMON)';
  return null;
}

function getCatalog() {
  const catalogPath = path.join(process.cwd(), 'public', 'data', 'dictionaries.json');
  const stat = fs.statSync(catalogPath);
  if (cachedCatalog && cachedCatalog.mtimeMs === stat.mtimeMs) {
    return cachedCatalog;
  }
  const raw = JSON.parse(fs.readFileSync(catalogPath, 'utf-8'));
  const entries: RawCatalogEntry[] = Array.isArray(raw) ? raw : [];
  const byFile = new Map<string, RawCatalogEntry>();
  const bySourceId = new Map<string, RawCatalogEntry>();
  for (const e of entries) {
    if (e.file) byFile.set(e.file.trim().toLowerCase(), e);
    if (e.sourceId) bySourceId.set(e.sourceId.trim().toLowerCase(), e);
  }
  cachedCatalog = { mtimeMs: stat.mtimeMs, entries, byFile, bySourceId };
  return cachedCatalog;
}

function toBibliographyDTO(entry: RawCatalogEntry): SourceBibliographyDTO {
  const yearVal = isValidYear(entry.year) ? String(entry.year).trim() : null;
  return {
    sourceId: entry.sourceId ? String(entry.sourceId).trim() : null,
    file: entry.file ? String(entry.file).trim() : null,
    title: String(entry.title || entry.sourceId || entry.file || 'Bilinmeyen Kaynak').trim(),
    originalTitle: entry.originalTitle ? String(entry.originalTitle).trim() : null,
    author: entry.author ? String(entry.author).trim() : null,
    editor: entry.editor ? String(entry.editor).trim() : null,
    publisher: entry.publisher ? String(entry.publisher).trim() : null,
    year: yearVal,
    sourceLanguage: entry.sourceLanguage ? String(entry.sourceLanguage).trim().toLowerCase() : null,
    targetLanguage: entry.targetLanguage ? String(entry.targetLanguage).trim().toLowerCase() : null,
    dialectLabel: formatDialectLabel(entry.dialect),
    totalWords: typeof entry.total_words === 'number' ? entry.total_words : null,
  };
}

function resolveCatalogEntry(params: {
  file?: string | null;
  sourceId?: string | null;
  label?: string | null;
}): RawCatalogEntry | null {
  const catalog = getCatalog();

  const tryFile = (rawFile?: string | null): RawCatalogEntry | null => {
    if (!rawFile) return null;
    const trimmed = rawFile.trim();
    // Path traversal kesinlikle reddedilir
    if (!trimmed || trimmed.includes('..') || trimmed.includes('/') || trimmed.includes('\\')) {
      return null;
    }
    return catalog.byFile.get(trimmed.toLowerCase()) || null;
  };

  if (params.file) {
    const direct = tryFile(params.file);
    if (direct) return direct;
    // Dosya parametresi verilmiş ve katalogda yoksa güvenlik için reddet
    if (params.file.includes('..') || params.file.includes('/') || params.file.includes('\\')) {
      return null;
    }
  }

  if (params.sourceId) {
    const byId = catalog.bySourceId.get(params.sourceId.trim().toLowerCase());
    if (byId) return byId;
  }

  if (params.label) {
    const resolved = resolveLexemeSources([params.label]);
    const first = resolved[0];
    if (first?.matched) {
      if (first.file) {
        const hit = tryFile(first.file);
        if (hit) return hit;
      }
      const byKey = catalog.bySourceId.get(first.key.toLowerCase());
      if (byKey) return byKey;
      const byTitle = catalog.entries.find(
        (e) => e.title && e.title.trim().toLowerCase() === first.title.trim().toLowerCase(),
      );
      if (byTitle) return byTitle;
    }
    const exactId = catalog.bySourceId.get(params.label.trim().toLowerCase());
    if (exactId) return exactId;
  }

  return null;
}

function pushMatch(map: Map<string, SourceEntryMatch[]>, headword: string, match: SourceEntryMatch) {
  const key = normKey(normalizePalochka(headword).toLowerCase());
  if (!key) return;
  const arr = map.get(key);
  if (arr) {
    if (arr.length < 12) arr.push(match);
  } else {
    map.set(key, [match]);
  }
}

function extractDefinitionsFromWordObj(val: Record<string, unknown>): string[] {
  const defs: string[] = [];
  const seen = new Set<string>();
  const pushDef = (raw: unknown) => {
    const cleaned = cleanHtml(String(raw ?? '')).trim();
    if (!cleaned) return;
    const norm = cleaned.toLowerCase();
    if (seen.has(norm)) return;
    seen.add(norm);
    defs.push(cleaned);
  };

  if (Array.isArray(val.definitions)) {
    for (const d of val.definitions) {
      if (typeof d === 'string') pushDef(d);
      else if (d && typeof d === 'object') {
        const dObj = d as Record<string, unknown>;
        pushDef(dObj.meaning ?? dObj.definition ?? dObj.tanim ?? dObj.text);
      }
    }
  }
  if (defs.length === 0 && typeof val.full_definition_in_html === 'string') {
    pushDef(val.full_definition_in_html);
  }
  return defs.slice(0, 12);
}

function loadAndIndexSourceFile(entry: RawCatalogEntry): IndexedSourceFile {
  const fileName = String(entry.file || '').trim();
  const dataRoot = path.resolve(process.cwd(), 'public', 'data');
  const fullPath = path.resolve(dataRoot, fileName);
  if (!fullPath.startsWith(dataRoot + path.sep) || !fs.existsSync(fullPath)) {
    return { byKey: new Map() };
  }

  const stat = fs.statSync(fullPath);
  const cacheKey = fileName.toLowerCase();
  const cached = fileIndexCache.get(cacheKey);
  if (cached && cached.mtimeMs === stat.mtimeMs) {
    return cached.index;
  }

  const parsed = JSON.parse(fs.readFileSync(fullPath, 'utf-8'));
  const byKey = new Map<string, SourceEntryMatch[]>();
  const targetLang = entry.targetLanguage ? String(entry.targetLanguage).trim().toLowerCase() : undefined;

  if (Array.isArray(parsed)) {
    for (const row of parsed) {
      if (!row || typeof row !== 'object') continue;
      const r = row as Record<string, unknown>;
      // Schema 3: 36.Kbd-Rus-Aciklamali-LSD.json ({ kbd, rus })
      if (typeof r.kbd === 'string' && 'rus' in r) {
        const hw = r.kbd.trim();
        const def = cleanHtml(String(r.rus || '')).trim();
        if (hw && def) {
          pushMatch(byKey, hw, {
            headword: hw,
            definitions: [def],
            targetLanguage: targetLang || 'ru',
          });
        }
        continue;
      }
      // Schema 2: 34.Kbd-Ru&En&Tr_Sukunov.json ({ kabardeyce, turkce, ingilizce, rusca })
      if (typeof r.kabardeyce === 'string') {
        const hw = r.kabardeyce.trim();
        const tr = cleanHtml(String(r.turkce || '')).trim();
        const en = cleanHtml(String(r.ingilizce || '')).trim();
        const ru = cleanHtml(String(r.rusca || '')).trim();
        const defs = [tr && `TR: ${tr}`, en && `EN: ${en}`, ru && `RU: ${ru}`].filter(Boolean) as string[];
        if (hw && defs.length > 0) {
          pushMatch(byKey, hw, {
            headword: hw,
            definitions: defs,
            targetLanguage: targetLang,
            multiGloss: {
              ...(tr ? { tr } : {}),
              ...(en ? { en } : {}),
              ...(ru ? { ru } : {}),
            },
          });
        }
      }
    }
  } else if (parsed && typeof parsed === 'object') {
    // Schema 1: dict.words (34 files including AIG, Apashev, Huvaj, Yamisha, Lash, etc.)
    const words = (parsed as Record<string, unknown>).words;
    if (words && typeof words === 'object' && !Array.isArray(words)) {
      for (const [key, val] of Object.entries(words as Record<string, unknown>)) {
        if (!val || typeof val !== 'object') continue;
        const w = val as Record<string, unknown>;
        const hw = String(w.spelling || key).trim();
        const definitions = extractDefinitionsFromWordObj(w);
        const redirect = typeof w.redirect === 'string' && w.redirect.trim() ? w.redirect.trim() : undefined;
        const partOfSpeech = typeof w.type === 'string' && w.type.trim() ? w.type.trim() : undefined;
        const synonyms = Array.isArray(w.synonyms)
          ? w.synonyms.map((s) => cleanHtml(String(s || '')).trim()).filter(Boolean).slice(0, 12)
          : undefined;
        pushMatch(byKey, hw, {
          headword: hw,
          definitions: definitions.length > 0 ? definitions : redirect ? [`Bkz. ${redirect}`] : [],
          ...(partOfSpeech ? { partOfSpeech } : {}),
          ...(synonyms && synonyms.length > 0 ? { synonyms } : {}),
          ...(redirect ? { redirect } : {}),
          ...(targetLang ? { targetLanguage: targetLang } : {}),
        });
      }
    }
  }

  const index = { byKey };
  fileIndexCache.set(cacheKey, { mtimeMs: stat.mtimeMs, index });
  return index;
}

export function lookupSourceEntry(params: {
  word: string;
  file?: string | null;
  sourceId?: string | null;
  label?: string | null;
}): SourceLookupResult {
  const queryWord = String(params.word || '').trim();
  const catalogEntry = resolveCatalogEntry(params);

  if (!catalogEntry) {
    return {
      ok: false,
      status: 'UNKNOWN_SOURCE',
      queryWord,
      bibliography: null,
      matches: [],
      nonCanonicalNotice: NON_CANONICAL_NOTICE,
      message: 'İstenen kaynak sözlük katalogda bulunamadı.',
    };
  }

  const bibliography = toBibliographyDTO(catalogEntry);

  if (!catalogEntry.file) {
    return {
      ok: true,
      status: 'EXTERNAL_CATALOG_ONLY',
      queryWord,
      bibliography,
      matches: [],
      nonCanonicalNotice: NON_CANONICAL_NOTICE,
      message: 'Bu kaynak yalnızca bibliyografik katalogda kayıtlıdır; yerel madde dosyası bulunmamaktadır.',
    };
  }

  const index = loadAndIndexSourceFile(catalogEntry);
  const norm = normKey(normalizePalochka(queryWord).toLowerCase());
  let matches = index.byKey.get(norm) || [];

  // е ↔ э yazım varyantı yalnızca tam eşleşme yoksa kontrol edilir
  if (matches.length === 0 && (norm.includes('е') || norm.includes('э'))) {
    const alt = norm.includes('е') ? norm.replace(/е/g, 'э') : norm.replace(/э/g, 'е');
    matches = index.byKey.get(alt) || [];
  }

  if (matches.length === 0) {
    return {
      ok: true,
      status: 'ENTRY_NOT_FOUND',
      queryWord,
      bibliography,
      matches: [],
      nonCanonicalNotice: NON_CANONICAL_NOTICE,
      message: `“${queryWord}” başlığı bu kaynak sözlükte (${bibliography.title}) birebir eşleşmeyle bulunamadı.`,
    };
  }

  return {
    ok: true,
    status: 'FOUND',
    queryWord,
    bibliography,
    matches: matches.slice(0, 10),
    nonCanonicalNotice: NON_CANONICAL_NOTICE,
  };
}
