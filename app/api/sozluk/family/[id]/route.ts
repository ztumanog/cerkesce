import { NextRequest, NextResponse } from 'next/server';
import {
  getCanonicalConceptTrMap,
  getCanonicalLexemesByWordFamily,
  getCanonicalRootsMap,
  getCanonicalWordFamiliesMap,
} from '@/lib/linguistic/canonicalLexemesCache';
import {
  formatTranslationField,
  resolveCanonicalTranslation,
} from '@/lib/search/translationFieldResolver';

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const rawParams = await params;
    const id = decodeURIComponent(rawParams.id || '').trim();
    if (!id) {
      return NextResponse.json(
        { error: 'Kelime ailesi bulunamadı.', id, familyId: id },
        { status: 404 }
      );
    }

    const familyMeta = getCanonicalWordFamiliesMap().get(id) || null;
    const rawMembers = getCanonicalLexemesByWordFamily(id);

    const metaRootForm =
      (typeof familyMeta?.rootForm === 'string' && familyMeta.rootForm) ||
      (typeof familyMeta?.root === 'string' && familyMeta.root) ||
      '';

    const members = rawMembers.map((l) => {
      const lit =
        (typeof l.literalMeaning === 'string' && l.literalMeaning) ||
        (typeof l.dictionaryEvidence?.meanings?.tr === 'string'
          ? l.dictionaryEvidence.meanings.tr
          : '') ||
        '';
      return {
        id: l.id,
        form: (typeof l.form === 'string' && l.form) || (typeof l.text === 'string' ? l.text : '') || '',
        literalMeaning: lit,
        translations: l.translations || {},
        partOfSpeech: l.partOfSpeech || null,
        etymologyType: l.etymologyType || undefined,
        dialect: l.dialect || null,
        dialectVariants: l.dialectVariants || null,
        ipa: l.ipa || null,
        conceptId: l.conceptId || null,
        rootIds: Array.isArray(l.rootIds) ? l.rootIds : [],
      };
    });

    const rf = metaRootForm.toLowerCase();
    members.sort((a, b) => {
      const aIsRoot = rf && a.form.toLowerCase() === rf ? 1 : 0;
      const bIsRoot = rf && b.form.toLowerCase() === rf ? 1 : 0;
      if (aIsRoot !== bIsRoot) return bIsRoot - aIsRoot;
      if (a.form.length !== b.form.length) return a.form.length - b.form.length;
      const cmp = a.form.localeCompare(b.form, 'ru');
      return cmp !== 0 ? cmp : a.id.localeCompare(b.id);
    });

    if (!familyMeta && members.length === 0) {
      return NextResponse.json(
        { error: 'Kelime ailesi bulunamadı.', id, familyId: id },
        { status: 404 }
      );
    }

    const resolvedRootForm = metaRootForm || members[0]?.form || undefined;
    const view =
      (req as NextRequest)?.nextUrl?.searchParams?.get('view') ??
      new URL(req.url).searchParams.get('view');

    // CLIENT-LIGHTWEIGHT-INDEX-001: minimal drawer payload without full translations/roots/concepts
    if (view === 'drawer') {
      return NextResponse.json({
        id,
        ...(resolvedRootForm ? { rootForm: resolvedRootForm } : {}),
        ...(familyMeta?.etymologyType ? { etymologyType: familyMeta.etymologyType } : {}),
        count: members.length,
        members: members.map((m) => ({
          id: m.id,
          form: m.form,
          literalMeaning: m.literalMeaning,
          ...(m.partOfSpeech ? { partOfSpeech: m.partOfSpeech } : {}),
          ...(m.etymologyType ? { etymologyType: m.etymologyType } : {}),
        })),
      });
    }

    // Full backwards-compatible response for /sozluk/family/[id]
    const rootsMap = getCanonicalRootsMap();
    const conceptTrRaw = getCanonicalConceptTrMap();

    const rootIdSet = new Set<string>();
    if (familyMeta?.rootId) rootIdSet.add(familyMeta.rootId);
    if (Array.isArray(familyMeta?.rootIds)) {
      familyMeta.rootIds.forEach((r) => rootIdSet.add(String(r)));
    }
    members.forEach((m) => m.rootIds.forEach((r) => rootIdSet.add(String(r))));

    const roots = Array.from(rootIdSet).map((rId) => {
      const found = rootsMap.get(rId);
      return {
        id: rId,
        form: found?.form || found?.root || found?.headword || rId,
        meaning: resolveCanonicalTranslation(found, 'tr') || found?.gloss || '',
      };
    });

    const conceptMap = new Map<string, { id: string; labelTr: string; count: number }>();
    for (const m of members) {
      if (!m.conceptId) continue;
      const cid = String(m.conceptId);
      const existing = conceptMap.get(cid);
      if (existing) {
        existing.count += 1;
      } else {
        const trEntry = conceptTrRaw[cid] || conceptTrRaw[cid.toLowerCase()];
        const labelTr =
          typeof trEntry === 'string'
            ? trEntry
            : (trEntry as { tr?: string; label?: string } | undefined)?.tr ||
              (trEntry as { tr?: string; label?: string } | undefined)?.label ||
              '';
        conceptMap.set(cid, { id: cid, labelTr, count: 1 });
      }
    }

    const headword =
      familyMeta?.headword ||
      familyMeta?.form ||
      familyMeta?.title ||
      members[0]?.form ||
      id;

    const glossTr =
      formatTranslationField(familyMeta?.translations?.tr) ||
      formatTranslationField(familyMeta?.glossTr) ||
      formatTranslationField(familyMeta?.meaning) ||
      resolveCanonicalTranslation(members[0], 'tr') ||
      '';

    return NextResponse.json({
      id,
      familyId: familyMeta?.familyId || familyMeta?.id || id,
      headword,
      glossTr,
      rootForm: resolvedRootForm,
      family: familyMeta,
      root: roots[0] || null,
      roots,
      concepts: Array.from(conceptMap.values()).sort((a, b) => b.count - a.count),
      members,
      count: members.length,
    });
  } catch (error) {
    console.error('Family API hatası:', error);
    return NextResponse.json({ error: 'Sunucu hatası' }, { status: 500 });
  }
}
