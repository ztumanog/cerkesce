/**
 * MORPHEME-MSD-1.1-ID-CONTRACT-001 — Katmanlı Discriminated Union Kimlik Sözleşmesi Testleri
 *
 * Seçenek B (CONFIRMED / PROPOSED / HOLD) derleme-zamanı garantileri ve
 * salt-okunur V1 `morphemes.json` (373 kayıt: 358 M-* + 14 PROPOSED + 1 HOLD)
 * üzerinde kayıpsız temsil doğrulaması.
 */

import { describe, it, expect, expectTypeOf } from 'vitest';
import morphemesData from '../../../../public/data/linguistic/morphemes.json';
import type {
  MorphemeV2,
  MorphemeV2Base,
  ConfirmedMorphemeV2,
  ProposedMorphemeV2,
  HoldMorphemeV2,
  MorphemeV2Record,
  MorphemeIdStatus,
  MorphemeCollisionType,
  MorphemeId,
  LegacyMorphemeId,
  MorphemeLegacy,
} from '@/domain/linguistic';
import {
  isMorphemeId,
  isLegacyMorphemeId,
  isConfirmedMorphemeV2,
  isProposedMorphemeV2,
  isHoldMorphemeV2,
  getMorphemeRecordKey,
} from '@/domain/linguistic';

const v1Records = morphemesData as unknown as Array<Record<string, unknown>>;

const PROPOSED_MAP: Record<string, { proposedId: MorphemeId; collisions: MorphemeCollisionType[] }> = {
  'R-DZHY': { proposedId: 'M-DZHY', collisions: [] },
  'R-KHET': { proposedId: 'M-KHET', collisions: ['ROOT_ID_COLLISION'] },
  'R-ARY': { proposedId: 'M-ARY', collisions: [] },
  'R-SYD': { proposedId: 'M-SYD', collisions: [] },
  'R-ARA': { proposedId: 'M-ARA', collisions: [] },
  'R-EZY': { proposedId: 'M-EZY', collisions: [] },
  'R-SER': { proposedId: 'M-SER', collisions: ['ROOT_ID_COLLISION'] },
  'R-ZYR': { proposedId: 'M-ZYR', collisions: [] },
  'R-AUE': { proposedId: 'M-AUE', collisions: ['ROOT_ID_COLLISION'] },
  'R-SI': { proposedId: 'M-SI', collisions: [] },
  'R-UI': { proposedId: 'M-UI', collisions: [] },
  'R-ZI': { proposedId: 'M-ZI', collisions: [] },
  'R-DI': { proposedId: 'M-DI', collisions: [] },
  'R-SHU': { proposedId: 'M-SHU', collisions: ['ROOT_ID_COLLISION'] },
};

function toRecord(v1: Record<string, unknown>): MorphemeV2Record {
  const rawId = String(v1.id);
  const base: MorphemeV2Base = {
    form: String(v1.form ?? ''),
    gloss: String(v1.gloss ?? v1.meaning ?? ''),
    ...(typeof v1.ipa === 'string' ? { ipa: v1.ipa } : {}),
    ...(Array.isArray(v1.exampleLexemeIds)
      ? { exampleLexemeIds: v1.exampleLexemeIds.map(String) }
      : {}),
    legacy: { ...v1 } as MorphemeLegacy,
  };

  if (isMorphemeId(rawId)) {
    return {
      ...base,
      idStatus: 'CONFIRMED',
      id: rawId,
    };
  }

  if (rawId === 'R-GE') {
    return {
      ...base,
      idStatus: 'HOLD',
      id: null,
      legacyId: 'R-GE',
      legacyIds: ['R-GE'],
      proposedId: null,
      collisionTypes: ['ROOT_ID_COLLISION', 'NAIVE_M_ID_COLLISION'],
      holdReason: 'roots.json R-GE (гэ) ve morphemes.json M-GE (гэ) çift çakışma; M-GA ikizliği doğrulanmadı.',
      relatedMorphemeId: 'M-GA',
      equivalenceStatus: 'UNVERIFIED',
      expertDecision: 'REQUIRED',
    };
  }

  const entry = PROPOSED_MAP[rawId];
  if (!entry || !isLegacyMorphemeId(rawId)) {
    throw new Error(`Beklenmeyen V1 kimliği: ${rawId}`);
  }

  return {
    ...base,
    idStatus: 'PROPOSED',
    id: null,
    legacyId: rawId,
    legacyIds: [rawId],
    proposedId: entry.proposedId,
    collisionTypes: entry.collisions,
    expertApproval: 'PENDING',
  };
}

describe('MSD-1.1: MorphemeV2 kimlik sözleşmesi (Seçenek B)', () => {
  describe('negatif tip testleri (derleme-zamanı garantileri)', () => {
    it('PROPOSED içinde kesin M-* kimliği atanamaz', () => {
      const invalidProposed: ProposedMorphemeV2 = {
        idStatus: 'PROPOSED',
        // @ts-expect-error: PROPOSED kaydında id yalnızca null olabilir
        id: 'M-DZHY',
        legacyId: 'R-DZHY',
        legacyIds: ['R-DZHY'],
        proposedId: 'M-DZHY',
        expertApproval: 'PENDING',
        form: 'джы',
        gloss: 'şimdi',
        legacy: { id: 'R-DZHY', type: 'adverb' },
      };
      expect(invalidProposed.idStatus).toBe('PROPOSED');
    });

    it('HOLD içinde proposedId doldurulamaz', () => {
      const invalidHoldProposed: HoldMorphemeV2 = {
        idStatus: 'HOLD',
        id: null,
        legacyId: 'R-GE',
        legacyIds: ['R-GE'],
        // @ts-expect-error: HOLD kaydında proposedId yalnızca null olabilir
        proposedId: 'M-GHE4',
        holdReason: 'uzman kararı bekliyor',
        equivalenceStatus: 'UNVERIFIED',
        expertDecision: 'REQUIRED',
        form: 'гъэ',
        gloss: 'ettirgen öneki',
        legacy: { id: 'R-GE', type: 'prefix' },
      };
      expect(invalidHoldProposed.idStatus).toBe('HOLD');
    });

    it('HOLD içinde id doldurulamaz', () => {
      const invalidHoldId: HoldMorphemeV2 = {
        idStatus: 'HOLD',
        // @ts-expect-error: HOLD kaydında id yalnızca null olabilir
        id: 'M-GA',
        legacyId: 'R-GE',
        legacyIds: ['R-GE'],
        proposedId: null,
        holdReason: 'uzman kararı bekliyor',
        equivalenceStatus: 'UNVERIFIED',
        expertDecision: 'REQUIRED',
        form: 'гъэ',
        gloss: 'ettirgen öneki',
        legacy: { id: 'R-GE', type: 'prefix' },
      };
      expect(invalidHoldId.idStatus).toBe('HOLD');
    });

    it('HOLD için doğrulanmamış eşdeğerlik kesin gösterilemez', () => {
      const invalidHoldEq: HoldMorphemeV2 = {
        idStatus: 'HOLD',
        id: null,
        legacyId: 'R-GE',
        legacyIds: ['R-GE'],
        proposedId: null,
        holdReason: 'uzman kararı bekliyor',
        relatedMorphemeId: 'M-GA',
        // @ts-expect-error: HOLD kaydında equivalenceStatus yalnızca 'UNVERIFIED' olabilir
        equivalenceStatus: 'VERIFIED',
        expertDecision: 'REQUIRED',
        form: 'гъэ',
        gloss: 'ettirgen öneki',
        legacy: { id: 'R-GE', type: 'prefix' },
      };
      expect(invalidHoldEq.idStatus).toBe('HOLD');
    });

    it('CONFIRMED içinde R-* kimliği kullanılamaz', () => {
      const invalidConfirmed: ConfirmedMorphemeV2 = {
        idStatus: 'CONFIRMED',
        // @ts-expect-error: CONFIRMED kaydında id yalnızca M-* olabilir
        id: 'R-GE',
        form: 'гъэ',
        gloss: 'ettirgen öneki',
        legacy: { id: 'R-GE', type: 'prefix' },
      };
      expect(invalidConfirmed.idStatus).toBe('CONFIRMED');
    });
  });

  describe('pozitif testler (373 kayıtlık tam V1 projeksiyonu)', () => {
    const records = v1Records.map(toRecord);

    it('358 CONFIRMED + 14 PROPOSED + 1 HOLD = 373 kaydı eksiksiz temsil eder', () => {
      expect(records).toHaveLength(373);
      let confirmed = 0;
      let proposed = 0;
      let hold = 0;

      for (const rec of records) {
        switch (rec.idStatus) {
          case 'CONFIRMED':
            confirmed++;
            expect(isConfirmedMorphemeV2(rec)).toBe(true);
            expect(isMorphemeId(rec.id)).toBe(true);
            break;
          case 'PROPOSED':
            proposed++;
            expect(isProposedMorphemeV2(rec)).toBe(true);
            expect(rec.id).toBeNull();
            expect(rec.expertApproval).toBe('PENDING');
            expect(isMorphemeId(rec.proposedId)).toBe(true);
            expect(isLegacyMorphemeId(rec.legacyId)).toBe(true);
            break;
          case 'HOLD':
            hold++;
            expect(isHoldMorphemeV2(rec)).toBe(true);
            expect(rec.id).toBeNull();
            expect(rec.proposedId).toBeNull();
            expect(rec.legacyId).toBe('R-GE');
            expect(rec.relatedMorphemeId).toBe('M-GA');
            expect(rec.equivalenceStatus).toBe('UNVERIFIED');
            expect(rec.expertDecision).toBe('REQUIRED');
            expect(rec.collisionTypes).toEqual(['ROOT_ID_COLLISION', 'NAIVE_M_ID_COLLISION']);
            break;
          default: {
            const _exhaustive: never = rec;
            throw new Error(`Beklenmeyen durum: ${String(_exhaustive)}`);
          }
        }
      }

      expect(confirmed).toBe(358);
      expect(proposed).toBe(14);
      expect(hold).toBe(1);
    });

    it('14 PROPOSED adayı kendi içinde ve 358 CONFIRMED kimliğiyle çakışmaz', () => {
      const confirmedIds = new Set(records.filter(isConfirmedMorphemeV2).map((r) => r.id));
      const proposedRecords = records.filter(isProposedMorphemeV2);
      const proposedIds = proposedRecords.map((r) => r.proposedId);

      expect(proposedRecords).toHaveLength(14);
      expect(new Set(proposedIds).size).toBe(14);
      for (const pid of proposedIds) {
        expect(confirmedIds.has(pid)).toBe(false);
      }

      const rootCollisions = proposedRecords
        .filter((r) => r.collisionTypes?.includes('ROOT_ID_COLLISION'))
        .map((r) => r.legacyId)
        .sort();
      expect(rootCollisions).toEqual(['R-AUE', 'R-KHET', 'R-SER', 'R-SHU']);
    });

    it('373 kayıt için benzersiz kayıt anahtarı üretir ve legacy + 1.435 referansı korur', () => {
      const keys = records.map(getMorphemeRecordKey);
      expect(new Set(keys).size).toBe(373);

      let totalExampleRefs = 0;
      for (let i = 0; i < records.length; i++) {
        expect(records[i].legacy).toEqual(v1Records[i]);
        expect(Object.keys(records[i].legacy).sort()).toEqual(Object.keys(v1Records[i]).sort());
        totalExampleRefs += records[i].exampleLexemeIds?.length ?? 0;
      }
      expect(totalExampleRefs).toBe(1435);
    });

    it('geriye uyumlu MorphemeV2 ve LegacyMorphemeId ayrımını korur', () => {
      const legacySample: MorphemeV2 = {
        id: 'M-F1E',
        form: 'фӀэ',
        gloss: 'iyi',
        legacy: { type: 'lexical' },
      };
      expect(legacySample.id).toBe('M-F1E');
      expect(legacySample.idStatus).toBeUndefined();

      expectTypeOf<MorphemeIdStatus>().toEqualTypeOf<'CONFIRMED' | 'PROPOSED' | 'HOLD'>();
      expectTypeOf<ProposedMorphemeV2['legacyId']>().toEqualTypeOf<LegacyMorphemeId>();
      expectTypeOf<HoldMorphemeV2['legacyId']>().toEqualTypeOf<LegacyMorphemeId>();
      expect(isLegacyMorphemeId('R-GE')).toBe(true);
      expect(isLegacyMorphemeId('M-GE')).toBe(true);
      expect(isLegacyMorphemeId('X-GE')).toBe(false);
    });
  });
});
