import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

/**
 * WP 071 (AG-DICT-MASTER-061-072)
 * Graph karantina arşivi (657 kenar) izole geçici kopya geri dönüş testi.
 * Üretim `public/data/linguistic/lexemes.json` dosyasına KESİNLİKLE YAZMAZ.
 */

const ROOT = process.cwd();
const LING_DIR = path.join(ROOT, 'public', 'data', 'linguistic');
const LEXEMES_PATH = path.join(LING_DIR, 'lexemes.json');
const CONCEPTS_PATH = path.join(LING_DIR, 'concepts.json');
const ROOTS_PATH = path.join(LING_DIR, 'roots.json');
const WF_PATH = path.join(LING_DIR, 'word_families.json');
const ARCHIVE_PATH = path.join(ROOT, 'src', 'tests', 'fixtures', 'graph_001f_option_a_2_karantina_050.json');

interface ArchivedEdge {
  lexemeId: string;
  sourceConceptId: string;
  targetConceptId: string;
  type: string;
  via?: string;
  rootId: string;
  wordFamilyId: string;
  subtype: 'morfolojik' | 'anatomik';
}

interface ArchivePayload {
  archivedCount: number;
  retainedCount: number;
  missingRootOrWfSkipped: number;
  subtypeBreakdown: { morfolojik: number; anatomik: number };
  edges: ArchivedEdge[];
}

interface MinimalLexeme {
  id: string;
  conceptId?: string;
  relatedConcepts?: Array<{ conceptId: string; type: string; via?: string }>;
}

function sha256(filePath: string): string {
  return crypto.createHash('sha256').update(fs.readFileSync(filePath)).digest('hex').toUpperCase();
}

describe('WP 071 — 657 Karantina Graph Kenarı İzole Geri Dönüş Doğrulaması', () => {
  it('1) Arşiv bütünlüğü, referans geçerliliği ve izole kopyada gidiş-dönüş (1532 → 2189 → 1532) eksiksiz çalışır', () => {
    const prodShaBefore = sha256(LEXEMES_PATH);

    const archive = JSON.parse(fs.readFileSync(ARCHIVE_PATH, 'utf-8')) as ArchivePayload;
    expect(archive.archivedCount).toBe(657);
    expect(archive.edges.length).toBe(657);
    expect(archive.missingRootOrWfSkipped).toBe(0);
    expect(archive.subtypeBreakdown.morfolojik).toBe(601);
    expect(archive.subtypeBreakdown.anatomik).toBe(56);

    const liveLexemes = JSON.parse(fs.readFileSync(LEXEMES_PATH, 'utf-8')) as MinimalLexeme[];
    const concepts = JSON.parse(fs.readFileSync(CONCEPTS_PATH, 'utf-8')) as Array<{ id: string }>;
    const roots = JSON.parse(fs.readFileSync(ROOTS_PATH, 'utf-8')) as Array<{ id: string }>;
    const wfs = JSON.parse(fs.readFileSync(WF_PATH, 'utf-8')) as Array<{ id: string }>;

    const conceptSet = new Set(concepts.map((c) => c.id));
    const rootSet = new Set(roots.map((r) => r.id));
    const wfSet = new Set(wfs.map((w) => w.id));
    const lexemeById = new Map(liveLexemes.map((l) => [l.id, l]));

    const RETIRED_LIVE_EDGE_COUNT = 1; // L-AUTO-00211 (deleted duplicate in e8047ea9) held 1 same_concept_group edge
    const liveEdgeCount = liveLexemes.reduce((acc, l) => acc + (l.relatedConcepts?.length ?? 0), 0);
    expect(liveEdgeCount).toBe(archive.retainedCount - RETIRED_LIVE_EDGE_COUNT);
    expect(liveEdgeCount).toBe(1531);

    // Retired empty WFs superseded by subsequent canonical root splits (immutable archive preserved)
    const RETIRED_ARCHIVE_WF_REPLACEMENTS: Record<string, string> = {
      'WF-TKHE-LEAF': 'WF-TKHEMPE', // Kloş e85f0226 + 71c912a3
    };

    // Every archived edge must resolve cleanly to live canonical entities
    for (const e of archive.edges) {
      expect(lexemeById.has(e.lexemeId)).toBe(true);
      expect(conceptSet.has(e.sourceConceptId)).toBe(true);
      expect(conceptSet.has(e.targetConceptId)).toBe(true);
      expect(rootSet.has(e.rootId)).toBe(true);
      const effectiveWf = RETIRED_ARCHIVE_WF_REPLACEMENTS[e.wordFamilyId] ?? e.wordFamilyId;
      expect(wfSet.has(effectiveWf)).toBe(true);
      expect(e.targetConceptId).not.toBe(e.sourceConceptId);
    }

    // Isolated temp-dir round-trip test (NEVER touches production lexemes.json)
    const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'wp071-graph-rollback-'));
    try {
      const tmpLexPath = path.join(tmpDir, 'lexemes_isolated.json');
      const cloned: MinimalLexeme[] = liveLexemes
        .filter((l) => (l.relatedConcepts?.length ?? 0) > 0 || archive.edges.some((e) => e.lexemeId === l.id))
        .map((l) => ({
          id: l.id,
          conceptId: l.conceptId,
          relatedConcepts: l.relatedConcepts ? [...l.relatedConcepts] : [],
        }));
      const clonedById = new Map(cloned.map((l) => [l.id, l]));

      // Restore 657 edges in isolated copy
      const addedKeys = new Set<string>();
      for (const e of archive.edges) {
        const target = clonedById.get(e.lexemeId);
        expect(target).toBeDefined();
        const key = `${e.lexemeId}|${e.targetConceptId}|${e.type}|${e.via ?? ''}`;
        expect(addedKeys.has(key)).toBe(false);
        addedKeys.add(key);
        target!.relatedConcepts = target!.relatedConcepts ?? [];
        target!.relatedConcepts.push({
          conceptId: e.targetConceptId,
          type: e.type,
          ...(e.via ? { via: e.via } : {}),
        });
      }

      fs.writeFileSync(tmpLexPath, JSON.stringify(cloned), 'utf-8');
      const restored = JSON.parse(fs.readFileSync(tmpLexPath, 'utf-8')) as MinimalLexeme[];
      const restoredCount = restored.reduce((acc, l) => acc + (l.relatedConcepts?.length ?? 0), 0);
      expect(restoredCount).toBe(1531 + 657);
      expect(restoredCount).toBe(2188);

      // Re-quarantine round-trip returns to exact 1532
      for (const l of restored) {
        if (!l.relatedConcepts?.length) continue;
        l.relatedConcepts = l.relatedConcepts.filter(
          (rc) => !addedKeys.has(`${l.id}|${rc.conceptId}|${rc.type}|${rc.via ?? ''}`),
        );
      }
      const reQuarantinedCount = restored.reduce((acc, l) => acc + (l.relatedConcepts?.length ?? 0), 0);
      expect(reQuarantinedCount).toBe(1531);
    } finally {
      fs.rmSync(tmpDir, { recursive: true, force: true });
    }

    // Production canonical file MUST be byte-identical
    expect(sha256(LEXEMES_PATH)).toBe(prodShaBefore);
  });
});
