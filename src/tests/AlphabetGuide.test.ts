import { describe, expect, it } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import {
  EASTERN_ALPHABET,
  WESTERN_ALPHABET,
  WESTERN_EXTRA_CLUSTERS,
  DIALECT_SOUND_CORRESPONDENCES,
  ALPHABET_TIMELINE,
} from '@/data/alphabetGuide';

interface LexemeMin {
  id: string;
  form: string;
}

describe('AlphabetGuide veri bütünlüğü', () => {
  const lexPath = path.join(process.cwd(), 'public', 'data', 'linguistic', 'lexemes.json');
  const lexemes: LexemeMin[] = JSON.parse(fs.readFileSync(lexPath, 'utf-8'));
  const byId = new Map(lexemes.map((lx) => [lx.id, lx]));

  it('Doğu alfabesi tam 59 tekil harf içerir', () => {
    expect(EASTERN_ALPHABET).toHaveLength(59);
    const uppers = new Set(EASTERN_ALPHABET.map((l) => l.upper));
    expect(uppers.size).toBe(59);
  });

  it('Batı alfabesi tam 66 tekil harf ve 8 dudaksıl bileşik ses içerir', () => {
    expect(WESTERN_ALPHABET).toHaveLength(66);
    const uppers = new Set(WESTERN_ALPHABET.map((l) => l.upper));
    expect(uppers.size).toBe(66);
    expect(WESTERN_EXTRA_CLUSTERS).toHaveLength(8);
  });

  it('Her harfin en az 1 örneği vardır ve tüm örnek ID’leri lexemes.json ile eşleşir', () => {
    for (const item of [...EASTERN_ALPHABET, ...WESTERN_ALPHABET]) {
      expect(item.examples.length, `${item.upper} örneği eksik`).toBeGreaterThanOrEqual(1);
      for (const ex of item.examples) {
        const found = byId.get(ex.id);
        expect(found, `Eksik lexeme ID: ${ex.id}`).toBeDefined();
        expect(found?.form).toBe(ex.form);
      }
    }
    for (const cl of WESTERN_EXTRA_CLUSTERS) {
      expect(cl.examples.length).toBeGreaterThanOrEqual(1);
      for (const ex of cl.examples) {
        expect(byId.get(ex.id)).toBeDefined();
      }
    }
  });

  it('Lehçe ses denklikleri ve 1840–2012 kronolojisi doludur', () => {
    expect(DIALECT_SOUND_CORRESPONDENCES.length).toBeGreaterThanOrEqual(6);
    expect(ALPHABET_TIMELINE.length).toBeGreaterThanOrEqual(8);
  });
});
