import { NextRequest, NextResponse } from "next/server";
import { getConceptExplorer } from "@/domain/concept/ConceptExplorerService";

/**
 * GET /api/kavram/[concept]
 * ConceptExplorerService üzerinden kanonik DTO döner (concepts.json SSOT).
 * Sayfa (app/kavram/[concept]/page.tsx) ile aynı kaynağı kullanır;
 * grafik verisi (dto.graph) de dahildir.
 */
export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ concept: string }> }
) {
  const { concept } = await params;
  const conceptId = decodeURIComponent(concept).trim().toUpperCase();
  const dto = getConceptExplorer(conceptId);
  return NextResponse.json(dto);
}
