import { NextRequest, NextResponse } from 'next/server';
import { verifyCurationAccess } from '@/lib/security/curationGuard';
import { buildCefrInventory } from '@/lib/linguistic/cefrInventory';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET(req: NextRequest) {
  const denied = await verifyCurationAccess(req);
  if (denied) return denied;

  try {
    return NextResponse.json(buildCefrInventory(), {
      status: 200,
      headers: { 'Cache-Control': 'no-store' },
    });
  } catch (error) {
    console.error('[cefr-inventory] build failed', error);
    return NextResponse.json(
      { success: false, error: 'Envanter verisi hazırlanamadı.' },
      { status: 500, headers: { 'Cache-Control': 'no-store' } },
    );
  }
}
