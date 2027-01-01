import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { InflectionHandler } from '@/domain/linguistic/InflectionHandler';
import type { MorphemeV2Record } from '@/domain/linguistic/MorphemeV2';

/**
 * WP 051 (AG-DICT-MASTER-COMPLETION-050-060)
 * Kalıcı M3 Referans ve Derivation Bütünlüğü Regresyon Koruması.
 *
 * Not: `lexemes.json` (~80 MB) V8 statik import string sınırına takılmaması için
 * `fs.readFileSync` + `JSON.parse` ile okunur.
 */

const LING_DIR = path.join(process.cwd(), 'public', 'data', 'linguistic');

interface MinimalLexeme {
  id: string;
  dialect?: string;
  rootId?: string;
  derivation?: {
    rootIds?: string[];
    morphemeIds?: string[];
    source?: string;
  };
}

interface MinimalRoot {
  id: string;
  form: string;
}

interface MinimalV1Morpheme {
  id: string;
  form: string;
  type: 'lexical' | 'grammatical';
}

function loadJson<T>(filename: string): T {
  const raw = fs.readFileSync(path.join(LING_DIR, filename), 'utf-8').replace(/^\uFEFF/, '');
  return JSON.parse(raw) as T;
}

function toCircassianDialect(code?: string): 'adyghe' | 'kabardian' | undefined {
  if (code === 'ADY') return 'adyghe';
  if (code === 'KBD') return 'kabardian';
  return undefined;
}

describe('WP 051 — M3 Referans ve Derivation Bütünlüğü Regresyon Koruması', () => {
  const lexemes = loadJson<MinimalLexeme[]>('lexemes.json');
  const roots = loadJson<MinimalRoot[]>('roots.json');
  const v1Morphemes = loadJson<MinimalV1Morpheme[]>('morphemes.json');
  const v2Morphemes = loadJson<MorphemeV2Record[]>('morphemes_v2.json');

  const rootIdSet = new Set(roots.map((r) => r.id));
  const v1IdSet = new Set(v1Morphemes.map((m) => m.id));
  const v2ConfirmedMap = new Map<string, Extract<MorphemeV2Record, { idStatus: 'CONFIRMED' }>>();
  const v2ProposedLegacySet = new Set<string>();
  const v2HoldLegacySet = new Set<string>();

  for (const m of v2Morphemes) {
    if (m.idStatus === 'CONFIRMED') {
      v2ConfirmedMap.set(m.id, m);
    } else if (m.idStatus === 'PROPOSED') {
      v2ProposedLegacySet.add(m.legacyId);
      v2ProposedLegacySet.add(m.proposedId);
    } else if (m.idStatus === 'HOLD') {
      v2HoldLegacySet.add(m.legacyId);
    }
  }

  it('1) V1 ve V2 CONFIRMED morfem envanterlerinde mükerrer ID yoktur', () => {
    expect(v1IdSet.size).toBe(v1Morphemes.length);
    const confirmedCount = v2Morphemes.filter((m) => m.idStatus === 'CONFIRMED').length;
    expect(v2ConfirmedMap.size).toBe(confirmedCount);
    // 220891da ile 32 HOLD kaydının tamamı çözüldü (canlı HOLD = 0)
    expect(v2Morphemes.filter((m) => m.idStatus === 'HOLD').length).toBe(0);
  });

  it('2) Canlı lexemes.json içindeki tüm derivation.morphemeIds V1 ve V2 CONFIRMED içinde geçerlidir (0 kırık)', () => {
    const broken: Array<{ lexemeId: string; morphemeId: string }> = [];
    let linkedLexemes = 0;

    for (const lx of lexemes) {
      const mids = lx.derivation?.morphemeIds;
      if (!Array.isArray(mids) || mids.length === 0) continue;
      linkedLexemes += 1;
      for (const mid of mids) {
        if (!v1IdSet.has(mid) || !v2ConfirmedMap.has(mid)) {
          broken.push({ lexemeId: lx.id, morphemeId: mid });
        }
      }
    }

    expect(linkedLexemes).toBeGreaterThan(0);
    expect(broken).toEqual([]);
  });

  it('3) Hiçbir canlı lexeme PROPOSED veya HOLD morfem kimliğine referans vermez', () => {
    const forbidden: Array<{ lexemeId: string; morphemeId: string; reason: string }> = [];

    for (const lx of lexemes) {
      const mids = lx.derivation?.morphemeIds;
      if (!Array.isArray(mids) || mids.length === 0) continue;
      for (const mid of mids) {
        if (v2ProposedLegacySet.has(mid)) {
          forbidden.push({ lexemeId: lx.id, morphemeId: mid, reason: 'PROPOSED' });
        }
        if (v2HoldLegacySet.has(mid)) {
          forbidden.push({ lexemeId: lx.id, morphemeId: mid, reason: 'HOLD' });
        }
      }
    }

    expect(forbidden).toEqual([]);
  });

  it('4) Canlı derivation.morphemeIds ile lexeme lehçesi arasında KBD↔ADY uyumsuzluğu yoktur', () => {
    const mismatches: Array<{ lexemeId: string; lexemeDialect: string; morphemeId: string; scope: string }> = [];

    for (const lx of lexemes) {
      const mids = lx.derivation?.morphemeIds;
      if (!Array.isArray(mids) || mids.length === 0) continue;
      for (const mid of mids) {
        const m = v2ConfirmedMap.get(mid);
        if (!m) continue;
        const scope = m.dialectScope ?? 'unspecified';
        if (
          (lx.dialect === 'ADY' && scope === 'kabardian') ||
          (lx.dialect === 'KBD' && scope === 'adyghe')
        ) {
          mismatches.push({ lexemeId: lx.id, lexemeDialect: lx.dialect, morphemeId: mid, scope });
        }
      }
    }

    expect(mismatches).toEqual([]);
  });

  it('5) InflectionHandler.withV2ReadOnlyAdapter canlı derivation.morphemeIds için 0 unresolved ve 0 sözleşme ihlali verir', () => {
    const adapter = InflectionHandler.withV2ReadOnlyAdapter(roots, v2Morphemes, {}, v1Morphemes);
    const issues: Array<{ lexemeId: string; unresolved: string[]; contractCodes: string[] }> = [];

    for (const lx of lexemes) {
      const mids = lx.derivation?.morphemeIds;
      if (!Array.isArray(mids) || mids.length === 0) continue;
      const audit = adapter.auditMorphemeIds(mids, toCircassianDialect(lx.dialect));
      if (audit.unresolvedInHandler.length > 0 || audit.contractIssues.length > 0) {
        issues.push({
          lexemeId: lx.id,
          unresolved: audit.unresolvedInHandler,
          contractCodes: audit.contractIssues.map((c) => c.code),
        });
      }
    }

    expect(issues).toEqual([]);
  });

  it('6) Canlı lexemes.json içindeki tüm derivation.rootIds kanonik roots.json içinde geçerlidir (0 kırık)', () => {
    const broken: Array<{ lexemeId: string; rootId: string }> = [];
    let checkedRefs = 0;

    for (const lx of lexemes) {
      const rids = lx.derivation?.rootIds;
      if (!Array.isArray(rids) || rids.length === 0) continue;
      for (const rid of rids) {
        checkedRefs += 1;
        if (!rootIdSet.has(rid)) {
          broken.push({ lexemeId: lx.id, rootId: rid });
        }
      }
    }

    expect(checkedRefs).toBeGreaterThan(0);
    expect(broken).toEqual([]);
  });
});
