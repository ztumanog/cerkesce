import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

const ROOT = process.cwd();
const LING_DIR = path.join(ROOT, 'public', 'data', 'linguistic');
const GOV_REPORTS_DIR = path.join(ROOT, 'docs', 'governance', 'reports');
const ADMIN_REPORTS_DIR = path.join(ROOT, 'public', 'admin-reports');

function readJson<T>(absPath: string): T {
  return JSON.parse(fs.readFileSync(absPath, 'utf8').replace(/^\uFEFF/, '')) as T;
}

describe('AG-DICT-141 — Final Completion, Integrity & Release Readiness', () => {
  const lexemes = readJson<Array<Record<string, any>>>(path.join(LING_DIR, 'lexemes.json'));
  const roots = readJson<Array<Record<string, any>>>(path.join(LING_DIR, 'roots.json'));
  const wordFamilies = readJson<Array<Record<string, any>>>(path.join(LING_DIR, 'word_families.json'));
  const families = readJson<Array<Record<string, any>>>(path.join(LING_DIR, 'families.json'));
  const v1Morphemes = readJson<Array<Record<string, any>>>(path.join(LING_DIR, 'morphemes.json'));
  const v2Morphemes = readJson<Array<Record<string, any>>>(path.join(LING_DIR, 'morphemes_v2.json'));
  const rootsAudit = readJson<Record<string, any>>(path.join(ADMIN_REPORTS_DIR, 'roots-audit.json'));

  const lexById = new Map(lexemes.map((l) => [String(l.id), l]));
  const v1Ids = new Set(v1Morphemes.map((m) => String(m.id)));
  const v2ConfirmedIds = new Set(
    v2Morphemes.filter((m) => m.idStatus === 'CONFIRMED').map((m) => String(m.id)),
  );

  it('Paket B: 7960 Word Family, 0 üyesiz WF, WF-NE* (46) ve WF-BORROWING (418) korunmuştur', () => {
    expect(lexemes).toHaveLength(53046);
    expect(roots).toHaveLength(4645);
    expect(wordFamilies).toHaveLength(7979);
    expect(families).toHaveLength(7979);
    expect(rootsAudit.unusedWordFamilies).toBe(0);
    expect(rootsAudit.brokenRootRefs).toBe(0);
    expect(wordFamilies.filter((w) => String(w.id).startsWith('WF-NE'))).toHaveLength(46);
    expect(lexemes.filter((l) => l.wordFamilyId === 'WF-BORROWING')).toHaveLength(418);
  });

  it('Paket C: derivation.morphemeIds 166 -> 282 genişlemiş ve %100 V1 ∩ V2 CONFIRMED kesişimindedir', () => {
    const linked = lexemes.filter(
      (l) => l.derivation && Array.isArray(l.derivation.morphemeIds) && l.derivation.morphemeIds.length > 0,
    );
    expect(linked).toHaveLength(282);

    for (const lx of linked) {
      for (const mid of lx.derivation.morphemeIds as string[]) {
        expect(v1Ids.has(mid), `${lx.id} references non-V1 morpheme ${mid} while M3 NO-GO`).toBe(true);
        expect(v2ConfirmedIds.has(mid), `${lx.id} references non-CONFIRMED V2 morpheme ${mid}`).toBe(true);
      }
    }
  });

  it('Paket D: 57 temiz AG-DICT-135 ADY kök/WF bağlantısı uygulanmış ve 3 riskli kayıt HOLD bırakılmıştır', () => {
    const csvLines = fs
      .readFileSync(path.join(GOV_REPORTS_DIR, 'AG_DICT_141_ROOT_FAMILY_DECISIONS.csv'), 'utf8')
      .trim()
      .split(/\r?\n/)
      .slice(1);
    expect(csvLines).toHaveLength(60);

    const applied = csvLines.filter((l) => l.includes(',APPLY,'));
    const held = csvLines.filter((l) => l.includes(',HOLD,'));
    expect(applied).toHaveLength(57);
    expect(held).toHaveLength(3);

    // AG-DICT-148: L-ADY-COV-326 (пщыгъо) resolved via Urusov/KChY/Huvaj to R-PSHCHY/WF-PSHCHY
    expect(lexById.get('L-ADY-COV-326')?.rootId).toBe('R-PSHCHY');
    expect(lexById.get('L-ADY-COV-326')?.wordFamilyId).toBe('WF-PSHCHY');

    for (const riskId of ['L-ADY-M80-1848', 'L-ADY-M80-0210']) {
      expect(lexById.get(riskId)?.rootId ?? null).toBeNull();
    }
  });

  it('Paket F: L-PLHYN, L-ADY-M82-0001/L-GHUENSHEDZH ve L-ASHCHE kanıtlı düzeltmeleri canlıdır', () => {
    const plhyn = lexById.get('L-PLHYN');
    expect(plhyn?.rootId).toBe('R-PLHY_HEAT');
    expect(plhyn?.wordFamilyId).toBe('WF-PLHY_HEAT');

    for (const lid of ['L-ADY-M82-0001', 'L-GHUENSHEDZH']) {
      const lx = lexById.get(lid);
      expect(lx?.rootId).toBe('R-GHUENSHEJ');
      expect(lx?.wordFamilyId).toBeUndefined();
    }

    const ashche = lexById.get('L-ASHCHE');
    expect(ashche?.rootId).toBe('R-1E');
    expect(ashche?.wordFamilyId).toBe('WF-1E');
    expect(ashche?.conceptId).toBe('HANDICAPPED');
    expect(ashche?.concept).toBe('HANDICAPPED');
    expect(ashche?.senses?.[0]?.conceptId).toBe('HANDICAPPED');
    expect(ashche?.etymology).toBe('Yerli kökenli (Ӏэ / R-1E)');
  });

  it('Paket E/G/H karar ve denetim defterleri eksiksizdir', () => {
    for (const rel of [
      'AG_DICT_141_MORPHEME_QUEUE_DECISIONS.csv',
      'AG_DICT_141_ROOT_FAMILY_DECISIONS.csv',
      'AG_DICT_141_UNUSED_ROOTS_AUDIT.csv',
      'AG_DICT_141_WF_BORROWING_AUDIT.csv',
      'AG_DICT_141_TRANSLATION_AUDIT.csv',
    ]) {
      const full = path.join(GOV_REPORTS_DIR, rel);
      expect(fs.existsSync(full), rel).toBe(true);
      expect(fs.statSync(full).size, rel).toBeGreaterThan(100);
    }
  });
});
