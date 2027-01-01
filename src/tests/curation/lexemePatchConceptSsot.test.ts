import { describe, it, expect } from 'vitest';
import { applyLexemeDiff, type ComputedLexemePatch } from '../../lib/curation/lexemePatch';

describe('ADR-GOV-015 applyLexemeDiff single conceptId SSOT', () => {
  it('updates conceptId, removes legacy top-level conceptIds, and preserves senses[].conceptIds', () => {
    const currentItem = {
      id: 'L-TEST-SSOT',
      form: 'псы',
      conceptId: 'OLD_CONCEPT',
      conceptIds: ['OLD_CONCEPT'],
      senses: [
        {
          tr: 'su',
          conceptId: 'WATER',
          conceptIds: ['WATER', 'LIQUID'],
        },
      ],
    };

    const computed: ComputedLexemePatch = {
      diff: [
        {
          field: 'conceptId',
          oldValue: 'OLD_CONCEPT',
          newValue: 'WATER',
        },
      ],
      hasAnyChange: true,
      parsedRootIds: null,
      normalizedWordFamilyId: '',
    } as unknown as ComputedLexemePatch;

    const updated = applyLexemeDiff(currentItem, computed);

    expect(updated.conceptId).toBe('WATER');
    expect('conceptIds' in updated).toBe(false);
    expect(updated.senses).toEqual(currentItem.senses);
    expect(updated.senses[0].conceptIds).toEqual(['WATER', 'LIQUID']);
  });
});
