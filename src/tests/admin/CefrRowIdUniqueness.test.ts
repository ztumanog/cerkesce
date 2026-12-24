import { describe, expect, it } from 'vitest';
import { buildCefrInventory } from '../../lib/linguistic/cefrInventory';

describe('CEFR-ADMIN-REGRESSION-CLOSE-001 rowId', () => {
  it('849 kaydın tamamında rowId benzersiz ve dolu', () => {
    const { rows, summary } = buildCefrInventory();
    expect(rows.length).toBe(849);
    expect(summary.recordCount).toBe(849);
    const ids = rows.map((r) => r.rowId);
    expect(ids.every((id) => typeof id === 'string' && id.length > 0)).toBe(true);
    expect(new Set(ids).size).toBe(rows.length);
  });
});
