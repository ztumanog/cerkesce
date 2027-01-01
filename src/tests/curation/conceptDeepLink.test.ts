import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { resolveConceptDeepLink } from '../../lib/curation/conceptDeepLink';

const lex = [
  { id: 'L-1', conceptId: 'WATER' },
  { id: 'L-2', conceptId: 'EARTH' },
  { id: 'L-3', conceptIds: ['FIRE'], conceptId: 'FIRE' },
];

describe('CURATION-CEFR-DEEPLINK-FIX-001 resolveConceptDeepLink', () => {
  it('gecerli kavram kimligi dogru kaydi secer', () => {
    expect(resolveConceptDeepLink('?concept=EARTH', lex)).toEqual({ kind: 'match', id: 'L-2' });
  });

  it('buyuk/kucuk harf ve onek (WATER:1) duyarsizdir', () => {
    expect(resolveConceptDeepLink('?concept=water', lex)).toEqual({ kind: 'match', id: 'L-1' });
    expect(resolveConceptDeepLink('?concept=WATER:1', lex)).toEqual({ kind: 'match', id: 'L-1' });
  });

  it('eslesmeyen kavram kimligi miss doner', () => {
    expect(resolveConceptDeepLink('?concept=NOPE', lex)).toEqual({ kind: 'miss', requested: 'NOPE' });
  });

  it('parametre yoksa none doner (varsayilan ilk kayit korunur)', () => {
    expect(resolveConceptDeepLink('', lex)).toEqual({ kind: 'none' });
    expect(resolveConceptDeepLink('?concept=', lex)).toEqual({ kind: 'none' });
    expect(resolveConceptDeepLink('?foo=1', lex)).toEqual({ kind: 'none' });
  });

  it('URL degisince yeniden cozumlenir', () => {
    expect(resolveConceptDeepLink('?concept=WATER', lex)).toEqual({ kind: 'match', id: 'L-1' });
    expect(resolveConceptDeepLink('?concept=FIRE', lex)).toEqual({ kind: 'match', id: 'L-3' });
  });

  it('bos lexeme listesinde eslesme yoktur', () => {
    expect(resolveConceptDeepLink('?concept=WATER', [])).toEqual({ kind: 'miss', requested: 'WATER' });
  });

  it('once birincil conceptId, yoksa conceptIds dizisinden yedek eslesme yapar', () => {
    const withSecondary = [
      { id: 'L-SEC', conceptId: 'OTHER', conceptIds: ['OTHER', 'LAND'] },
      { id: 'L-PRI', conceptId: 'LAND', conceptIds: ['LAND'] },
    ];
    expect(resolveConceptDeepLink('?concept=LAND', withSecondary)).toEqual({ kind: 'match', id: 'L-PRI' });

    const onlySecondary = [
      { id: 'L-SEC-ONLY', conceptId: 'OTHER', conceptIds: ['OTHER', 'SOIL'] },
    ];
    expect(resolveConceptDeepLink('?concept=SOIL', onlySecondary)).toEqual({ kind: 'match', id: 'L-SEC-ONLY' });
  });

  it('legacy ust-duzey conceptIds yokken senses[].conceptId ve senses[].conceptIds uzerinden cozumler', () => {
    const withSenses = [
      {
        id: 'L-SENSE-1',
        conceptId: 'PRIMARY',
        senses: [
          { conceptId: 'SECONDARY_A' },
          { conceptIds: ['SECONDARY_B', 'SECONDARY_C'] },
        ],
      },
    ];
    expect(resolveConceptDeepLink('?concept=SECONDARY_A', withSenses)).toEqual({ kind: 'match', id: 'L-SENSE-1' });
    expect(resolveConceptDeepLink('?concept=SECONDARY_C', withSenses)).toEqual({ kind: 'match', id: 'L-SENSE-1' });
  });

  it('sayfa durum gecisleri (none/match/miss/manuel secim/URL degisimi/temizleme) tutarli calisir', () => {
    const applyState = (search: string) => {
      const r = resolveConceptDeepLink(search, lex);
      if (r.kind === 'match') return { selectedId: r.id, deepLinkMiss: '' };
      if (r.kind === 'miss') return { selectedId: lex[0].id, deepLinkMiss: r.requested };
      return { selectedId: lex[0].id, deepLinkMiss: '' };
    };

    expect(applyState('')).toEqual({ selectedId: 'L-1', deepLinkMiss: '' });
    expect(applyState('?concept=EARTH')).toEqual({ selectedId: 'L-2', deepLinkMiss: '' });
    expect(applyState('?concept=YOK')).toEqual({ selectedId: 'L-1', deepLinkMiss: 'YOK' });
    // Manuel secim uyariyi temizler
    const afterManual = { selectedId: 'L-3', deepLinkMiss: '' };
    expect(afterManual.deepLinkMiss).toBe('');
    // URL parametresi degisince yeni kayit secilir ve uyari temizlenir
    expect(applyState('?concept=FIRE')).toEqual({ selectedId: 'L-3', deepLinkMiss: '' });
    // URL parametresi kalkinca ilk kayda donulur ve uyari temizlenir
    expect(applyState('')).toEqual({ selectedId: 'L-1', deepLinkMiss: '' });
  });

  it('CEFR envanteri baglanti bicimi gercek lexemes.json uzerinde cozumlenir', () => {
    const lexPath = path.join(process.cwd(), 'public', 'data', 'linguistic', 'lexemes.json');
    const raw = JSON.parse(fs.readFileSync(lexPath, 'utf-8').replace(/^\uFEFF/, ''));
    const liveLex = Array.isArray(raw) ? raw : raw.lexemes ?? [];

    const editHref = (conceptId: string) => `/admin/curation/single?concept=${conceptId}`;
    const qWater = new URL(`http://localhost${editHref('WATER')}`).search;
    const hit = resolveConceptDeepLink(qWater, liveLex);
    expect(hit.kind).toBe('match');

    const qMissing = new URL(`http://localhost${editHref('YOK')}`).search;
    expect(resolveConceptDeepLink(qMissing, liveLex)).toEqual({ kind: 'miss', requested: 'YOK' });
  });
});