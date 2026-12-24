import { describe, expect, it } from 'vitest';
import ExcelJS from 'exceljs';
import { buildCefrInventory } from '../../lib/linguistic/cefrInventory';
import { toMatrix } from '../../lib/linguistic/cefrExport';

describe('CEFR-ADMIN-REGRESSION-CLOSE-001 XLSX', () => {
  it('gerçek XLSX üretilir, yeniden açılır, boyut ve Kiril korunur', async () => {
    const { rows } = buildCefrInventory();
    const matrix = toMatrix(rows);
    const wb = new ExcelJS.Workbook();
    const ws = wb.addWorksheet('CEFR');
    ws.addRows(matrix);
    const buf = await wb.xlsx.writeBuffer();
    expect(Buffer.from(buf as ArrayBuffer).subarray(0, 2).toString()).toBe('PK');

    const wb2 = new ExcelJS.Workbook();
    await wb2.xlsx.load(buf as ArrayBuffer);
    const ws2 = wb2.getWorksheet('CEFR')!;
    expect(ws2.rowCount).toBe(matrix.length);
    expect(ws2.getRow(1).cellCount).toBe(matrix[0].length);

    const texts: string[] = [];
    ws2.eachRow((row) => row.eachCell((c) => {
      const v = c.value;
      if (typeof v === 'string') texts.push(v);
    }));
    expect(texts.some((t) => /[\u0400-\u04FF]/.test(t))).toBe(true);
  });

  it('formül enjeksiyonu: =, +, @ veya - ile başlayan gerçek içerik yok (tek "-" yer tutucusu hariç)', () => {
    const { rows } = buildCefrInventory();
    const matrix = toMatrix(rows);
    const cells = matrix.flat().filter((v): v is string => typeof v === 'string');
    const bad = cells.filter((v) => v !== '-' && /^[=+\-@]./.test(v));
    expect(bad.slice(0, 5)).toEqual([]);
  });
});
