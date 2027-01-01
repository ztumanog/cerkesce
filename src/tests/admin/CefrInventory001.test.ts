import { describe, expect, it } from 'vitest';
import { buildCefrInventory } from '../../lib/linguistic/cefrInventory';
import { applyCefrFilters, EMPTY_FILTER } from '../../lib/linguistic/cefrInventoryModel';
import { buildCsv, CEFR_EXPORT_HEADERS, toMatrix } from '../../lib/linguistic/cefrExport';
import { GET } from '../../../app/api/admin/cefr/inventory/route';
import type { NextRequest } from 'next/server';

const inv = buildCefrInventory();

describe('CEFR-ADMIN-EXPORT-001', () => {
  it('H7 sayılarıyla birebir eşleşir', () => {
    expect(inv.summary.recordCount).toBe(849);
    expect(inv.summary.conceptCount).toBe(803);
    expect(inv.summary.multiRecordConcepts).toBe(45);
    expect(inv.summary.crossLevelRepeats).toBe(46);
    expect(inv.summary.sections).toHaveLength(31);
    expect(inv.summary.taxonomyStatuses)
      .toEqual(['LINKED', 'NON_TAXONOMIC_FUNCTION_OR_MODIFIER']);
  });

  it('join semantiği H8 ile aynı (KBD 788 variants + 14 dialect = 802 / ADY 783 / lexemesiz 1)', () => {
    const perConcept = new Map<string, { kbd: boolean; ady: boolean; kbdSource: string | null; adySource: string | null }>();
    for (const r of inv.rows) {
      const c = perConcept.get(r.conceptId) ?? {
        kbd: false,
        ady: false,
        kbdSource: r.kbdSource,
        adySource: r.adySource,
      };
      c.kbd ||= r.kbd.length > 0;
      c.ady ||= r.ady.length > 0;
      perConcept.set(r.conceptId, c);
    }
    const v = [...perConcept.values()];
    expect(v.filter((x) => x.kbd).length).toBe(802);
    expect(v.filter((x) => x.kbdSource === 'variants').length).toBe(788);
    expect(v.filter((x) => x.kbdSource === 'dialect').length).toBe(14);
    // ADY-135..139 added 1 attested ADY variant matching an existing CEFR concept (783 -> 784)
    expect(v.filter((x) => x.ady).length).toBe(784);
    // Faz B2 (COMMON kopya adyghe varyantı temizliği): 4 kavram (YOUNG, IMPACT, CURIOSITY, COMPREHENSIVE)
    // variants -> common kaynağına geçti; toplam ADY kapsamı 784 olarak korunur (780 variants + 4 common)
    expect(v.filter((x) => x.adySource === 'variants').length).toBe(780);
    expect(v.filter((x) => x.adySource === 'common').length).toBe(4);
    expect(inv.summary.missing.lexemes).toBe(1);
    expect(inv.summary.missing.tr).toBe(1);
  });

  it('EN yedeği devreye girer (concepts.json 224/803)', () => {
    const withEn = new Set(inv.rows.filter((r) => r.en).map((r) => r.conceptId));
    expect(withEn.size).toBeGreaterThanOrEqual(224);
    expect(inv.rows.some((r) => r.enSource === 'lexeme')).toBe(true);
  });

  it('CSV: BOM + başlık/hücre sayısı tutarlı + enjeksiyon koruması', () => {
    const csv = buildCsv(inv.rows);
    expect(csv.charCodeAt(0)).toBe(0xfeff);
    const lines = csv.replace(/^\uFEFF/, '').trimEnd().split('\r\n');
    expect(lines).toHaveLength(inv.rows.length + 1);
    expect(lines[0].split(',')).toHaveLength(CEFR_EXPORT_HEADERS.length);
    for (const l of lines.slice(0, 50)) expect(l.split(/,(?=(?:[^"]*"[^"]*")*[^"]*$)/).length)
      .toBe(CEFR_EXPORT_HEADERS.length);
    expect(toMatrix([{ ...inv.rows[0], tr: '=cmd()' } as any])[0][4]).toBe("'=cmd()");
    expect(buildCsv([{ ...inv.rows[0], tr: '=cmd()' } as any])).toContain(`"'=cmd()"`);
  });

  it('filtrelenen = dışa aktarılan (kabul #9)', () => {
    for (const f of [
      { ...EMPTY_FILTER, level: 'A2' },
      { ...EMPTY_FILTER, taxonomyStatus: 'LINKED', onlyMissing: 'en' as const },
      { ...EMPTY_FILTER, q: 'su' },
    ]) {
      const sel = applyCefrFilters(inv.rows, f);
      expect(toMatrix(sel)).toHaveLength(sel.length);
      expect(buildCsv(sel).replace(/^\uFEFF/, '').trimEnd().split('\r\n')).toHaveLength(sel.length + 1);
    }
  });

  it('oturumsuz istek veri DÖNDÜRMEZ (statüden bağımsız)', async () => {
    const req = new Request('http://localhost/api/admin/cefr/inventory') as unknown as NextRequest;
    const res = await GET(req);
    expect(res.ok).toBe(false);
    const body = await res.json().catch(() => ({}));
    expect((body as any).rows).toBeUndefined();
  });
});
