import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

const ROOT = process.cwd();
const LING = path.join(ROOT, 'public/data/linguistic');

interface Lx {
  id: string;
  form: string;
  dialect: string;
  pos: string;
  conceptId: string;
  rootId?: string;
  rootIds?: string[];
  wordFamilyId?: string;
}

interface Rt {
  id: string;
  form: string;
  primaryMeaning?: string;
  lexemeIds: string[];
  wordFamily?: { lexemeIds: string[]; conceptIds: string[] };
}

interface Wf {
  id: string;
  lexemeIds: string[];
  conceptIds: string[];
}

interface Fam extends Wf {
  lexemeCount: number;
  rootIds: string[];
  rootCount: number;
  dialects: Record<string, number>;
}

describe('AG-DICT-ROOT-INTEGRITY-112 — verified root defects and 4-file sync', () => {
  const lexemes = JSON.parse(fs.readFileSync(path.join(LING, 'lexemes.json'), 'utf8')) as Lx[];
  const roots = JSON.parse(fs.readFileSync(path.join(LING, 'roots.json'), 'utf8')) as Rt[];
  const wfs = JSON.parse(fs.readFileSync(path.join(LING, 'word_families.json'), 'utf8')) as Wf[];
  const fams = JSON.parse(fs.readFileSync(path.join(LING, 'families.json'), 'utf8')) as Fam[];

  const lexById = new Map(lexemes.map((l) => [l.id, l]));
  const rootById = new Map(roots.map((r) => [r.id, r]));
  const wfById = new Map(wfs.map((w) => [w.id, w]));
  const famById = new Map(fams.map((f) => [f.id, f]));

  it('1) preserves canonical counts and dialect distribution', () => {
    expect(lexemes).toHaveLength(52644);
    expect(roots).toHaveLength(4643);
    expect(wfs).toHaveLength(7972);
    expect(fams).toHaveLength(7972);
    const dist = { ADY: 0, KBD: 0, COMMON: 0 } as Record<string, number>;
    for (const l of lexemes) dist[l.dialect] = (dist[l.dialect] ?? 0) + 1;
    expect(dist).toEqual({ ADY: 13212, KBD: 33243, COMMON: 6189 });
  });

  it('2) fixes R-EB primaryMeaning while keeping ебэн unlinked from R-EB', () => {
    const reb = rootById.get('R-EB')!;
    expect(reb.form).toBe('Ӏэб');
    expect(reb.primaryMeaning).toBe('el uzatmak, dokunmak');
    expect(reb.lexemeIds).toHaveLength(49);

    const z = lexById.get('L-WIKT-KBD-34310')!;
    expect(z.rootId).toBe('R-EB');
    expect(z.wordFamilyId).toBe('WF-EB');

    const eben = lexById.get('L-EBEN')!;
    expect(eben.rootId).toBe('R-B');
    expect(eben.wordFamilyId).toBe('WF-EBEN');
    expect(reb.lexemeIds.includes('L-EBEN')).toBe(false);
  });

  it('3) removes bogus snake root R-BLE/WF-BLE from щтэн and 3 fear derivatives', () => {
    const shten = lexById.get('L-SHTEN')!;
    expect(shten.rootId).toBe('R-SHCHT');
    expect(shten.rootIds).toEqual(['R-SHCHT']);
    expect(shten.wordFamilyId).toBe('WF-SHCHT');

    for (const id of ['L-SHTENYGHE', 'L-SHCHTEGHUE', 'L-SHCHTEGHUEU']) {
      const lx = lexById.get(id)!;
      expect(lx.rootId, id).toBe('R-SHCHTE');
      expect(lx.rootIds, id).toEqual(['R-SHCHTE']);
      expect(lx.wordFamilyId, id).toBe('WF-SHCHTE');
    }

    const rBle = rootById.get('R-BLE')!;
    const wfBle = wfById.get('WF-BLE')!;
    const famBle = famById.get('WF-BLE')!;
    for (const id of ['L-SHTEN', 'L-SHTENYGHE', 'L-SHCHTEGHUE', 'L-SHCHTEGHUEU']) {
      expect(rBle.lexemeIds.includes(id), `R-BLE should not contain ${id}`).toBe(false);
      expect(wfBle.lexemeIds.includes(id), `WF-BLE should not contain ${id}`).toBe(false);
      expect(famBle.lexemeIds.includes(id), `FAM WF-BLE should not contain ${id}`).toBe(false);
    }

    expect(rootById.get('R-SHCHT')!.lexemeIds.includes('L-SHTEN')).toBe(true);
    expect(wfById.get('WF-SHCHT')!.lexemeIds.includes('L-SHTEN')).toBe(true);
    expect(famById.get('WF-SHCHT')!.lexemeIds.includes('L-SHTEN')).toBe(true);

    for (const id of ['L-SHTENYGHE', 'L-SHCHTEGHUE', 'L-SHCHTEGHUEU']) {
      expect(rootById.get('R-SHCHTE')!.lexemeIds.includes(id)).toBe(true);
      expect(wfById.get('WF-SHCHTE')!.lexemeIds.includes(id)).toBe(true);
      expect(famById.get('WF-SHCHTE')!.lexemeIds.includes(id)).toBe(true);
    }
    expect(famBle.rootIds.includes('R-SHCHT')).toBe(false);
  });

  it('4) unlinks дэнэ (L-DENE) from bogus R-DEN/R-NE/WF-NE-DIGER while preserving POS and Concept', () => {
    const dene = lexById.get('L-DENE')!;
    expect(dene.pos).toBe('adv');
    expect(dene.conceptId).toBe('WHERE');
    expect('rootId' in dene).toBe(false);
    expect('rootIds' in dene).toBe(false);
    expect('wordFamilyId' in dene).toBe(false);

    expect(rootById.get('R-DEN')!.lexemeIds.includes('L-DENE')).toBe(false);
    expect(wfById.get('WF-NE-DIGER')!.lexemeIds.includes('L-DENE')).toBe(false);
    expect(famById.get('WF-NE-DIGER')!.lexemeIds.includes('L-DENE')).toBe(false);
  });

  it('5) keeps хэзых off R-ZYX and keeps къыӀущӀэн held for ROOT_SENSE_REVIEW', () => {
    const khezykh = lexById.get('L-KHEZYKH')!;
    expect(khezykh.rootId).toBe('R-KHEKH');
    expect(khezykh.wordFamilyId).toBe('WF-KHEKH');
    expect(rootById.get('R-ZYX')!.lexemeIds.includes('L-KHEZYKH')).toBe(false);

    const meet = lexById.get('L-WIKT-KBD-37264')!;
    expect(meet.rootId).toBe('R-1USHCH1');
    expect(meet.wordFamilyId).toBe('WF-1USHCH1');
  });
});
