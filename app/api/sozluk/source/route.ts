import { NextRequest, NextResponse } from 'next/server';
import { lookupSourceEntry } from '@/lib/dictionary/sourceEntryLookup';

/**
 * AG-DICT-SOURCE-STORAGE-HYGIENE-085 — Salt okunur kaynak sözlük madde uç noktası.
 * Büyük JSON dosyalarını tarayıcıya indirmez; yalnızca tekil eşleşen kaynak maddesini döndürür.
 */
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const word = (searchParams.get('word') || '').trim();
    const file = searchParams.get('file');
    const sourceId = searchParams.get('sourceId');
    const label = searchParams.get('label');

    if (!word || word.length > 120) {
      return NextResponse.json(
        {
          ok: false,
          status: 'INVALID_REQUEST',
          message: 'Geçerli bir sözcük parametresi (word) gereklidir.',
        },
        { status: 400 },
      );
    }

    if (!file && !sourceId && !label) {
      return NextResponse.json(
        {
          ok: false,
          status: 'INVALID_REQUEST',
          message: 'file, sourceId veya label parametrelerinden en az biri gereklidir.',
        },
        { status: 400 },
      );
    }

    const result = lookupSourceEntry({ word, file, sourceId, label });
    const statusCode = result.status === 'UNKNOWN_SOURCE' ? 404 : 200;
    return NextResponse.json(result, { status: statusCode });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : String(err);
    console.error('[api/sozluk/source] Hata:', err);
    return NextResponse.json(
      { ok: false, status: 'ERROR', message: `Kaynak sorgulanamadı: ${message}` },
      { status: 500 },
    );
  }
}
