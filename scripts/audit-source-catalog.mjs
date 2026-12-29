#!/usr/bin/env node
/**
 * AG-DICT-139: Salt-okunur kanonik kaynak envanteri ve katalog denetimi.
 * Çalıştırma: npx tsx scripts/audit-source-catalog.mjs
 * Çıktı: docs/governance/reports/AG_DICT_139_SOURCE_AUDIT.json
 */

import fs from 'node:fs';
import path from 'node:path';
import { auditCanonicalSources } from '../src/lib/governance/canonicalSourceCatalog.ts';

const ROOT = process.cwd();
const LING_DIR = path.join(ROOT, 'public', 'data', 'linguistic');
const OUT_PATH = path.join(ROOT, 'docs', 'governance', 'reports', 'AG_DICT_139_SOURCE_AUDIT.json');

function readJson(absPath) {
  return JSON.parse(fs.readFileSync(absPath, 'utf8').replace(/^\uFEFF/, ''));
}

function bump(map, label, field) {
  const clean = String(label ?? '').trim();
  if (!clean) return;
  const key = `${field}||${clean}`;
  const prev = map.get(key);
  if (prev) {
    prev.count += 1;
  } else {
    map.set(key, { label: clean, field, count: 1 });
  }
}

function main() {
  const lexemes = readJson(path.join(LING_DIR, 'lexemes.json'));
  const roots = readJson(path.join(LING_DIR, 'roots.json'));
  const wordFamilies = readJson(path.join(LING_DIR, 'word_families.json'));
  const concepts = readJson(path.join(LING_DIR, 'concepts.json'));
  const morphemesV1 = readJson(path.join(LING_DIR, 'morphemes.json'));
  const morphemesV2 = readJson(path.join(LING_DIR, 'morphemes_v2.json'));
  const morphemeSources = readJson(path.join(LING_DIR, 'morpheme_sources.json'));
  const pubDicts = readJson(path.join(ROOT, 'public', 'data', 'dictionaries.json'));
  const srcDicts = readJson(path.join(ROOT, 'src', 'data', 'dictionaries.json'));

  const counts = new Map();

  for (const lx of lexemes) {
    if (typeof lx.source === 'string') bump(counts, lx.source, 'lexemes.source');
    for (const s of lx.sources ?? []) {
      if (typeof s === 'string') {
        bump(counts, s, 'lexemes.sources');
      } else if (s && typeof s === 'object') {
        bump(counts, s.dictCode || s.file || s.sourceId || s.name || s.title || '', 'lexemes.sources_obj');
      }
    }
    if (lx.derivation?.source) bump(counts, lx.derivation.source, 'derivation.source');
    for (const ex of lx.examples ?? []) {
      if (ex?.source) bump(counts, ex.source, 'examples.source');
    }
    for (const sense of lx.senses ?? []) {
      for (const ex of sense?.examples ?? []) {
        if (ex?.source) bump(counts, ex.source, 'senses.examples.source');
      }
    }
  }

  for (const r of roots) {
    if (r.source) bump(counts, r.source, 'roots.source');
    if (r._source) bump(counts, r._source, 'roots._source');
    for (const s of r.sources ?? []) bump(counts, s, 'roots.sources');
  }

  for (const wf of wordFamilies) {
    if (wf.source) bump(counts, wf.source, 'word_families.source');
    if (wf._source) bump(counts, wf._source, 'word_families._source');
  }

  const conceptList = Array.isArray(concepts) ? concepts : concepts.concepts ?? [];
  for (const c of conceptList) {
    if (c?.source) bump(counts, c.source, 'concepts.source');
    if (c?._source) bump(counts, c._source, 'concepts._source');
    for (const s of c?.sources ?? []) bump(counts, s, 'concepts.sources');
  }

  for (const m of morphemesV1) {
    if (m?.source) bump(counts, m.source, 'morphemes_v1.source');
  }

  for (const m of morphemesV2) {
    for (const s of m?.sources ?? []) {
      if (s?.sourceId) bump(counts, s.sourceId, 'morphemes_v2.sources');
      else if (typeof s === 'string') bump(counts, s, 'morphemes_v2.sources');
    }
  }

  for (const ms of morphemeSources.sources ?? []) {
    if (ms?.sourceId) bump(counts, ms.sourceId, 'morpheme_sources.sourceId');
  }

  for (const d of [...pubDicts, ...srcDicts]) {
    const key = d.file || d.sourceId;
    if (key) bump(counts, key, 'dictionaries_catalog');
  }

  const report = auditCanonicalSources({ labelCounts: Array.from(counts.values()) });
  const enriched = {
    taskId: 'AG-DICT-139',
    generatedAt: new Date().toISOString(),
    ...report,
  };

  fs.mkdirSync(path.dirname(OUT_PATH), { recursive: true });
  fs.writeFileSync(OUT_PATH, JSON.stringify(enriched, null, 2) + '\n', 'utf8');

  console.log('=== AG-DICT-139 KAYNAK KATALOG DENETIMI ===');
  console.log(`Katalog toplam: ${report.catalogTotal} | Kategoriler: ${JSON.stringify(report.byCategory)}`);
  console.log(`İncelenen (alan, etiket) çifti: ${report.uniqueLabelsExamined}`);
  console.log(`Katalogda eşleşen etiket: ${report.catalogMatchedLabels} (${report.catalogMatchedSourceIds.length} benzersiz kaynak kimliği)`);
  console.log(`Dahili işleme etiketi: ${report.internalPipelineLabels.length}`);
  console.log(`Çözümlenemeyen etiket: ${report.unresolvedLabels.length}`);
  console.log(`Mükerrer ID: ${report.duplicateSourceIds.length} | Takma ad çakışması: ${report.aliasCollisions.length}`);
  console.log(`Bibliyografik kapsama oranı: ${(report.coverageRateAmongBibliographic * 100).toFixed(2)}%`);
  if (report.unresolvedLabels.length > 0) {
    console.log('Çözümlenemeyen ilk 20 etiket:');
    for (const u of report.unresolvedLabels.slice(0, 20)) {
      console.log(`  [${u.field}] ${u.count}x | ${u.label}`);
    }
  }
  console.log(`Rapor yazıldı: ${OUT_PATH}`);
}

main();
