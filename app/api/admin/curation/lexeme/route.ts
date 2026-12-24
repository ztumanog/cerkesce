import { verifyCurationAccess } from '@/lib/security/curationGuard';
import { appendAudit } from '@/lib/curation/auditLog';
import {
  applyLexemeDiff,
  computeLexemeDiff,
  LexemePatchValidationError,
  WF_SYNC_FIELDS,
} from '@/lib/curation/lexemePatch';
import { syncWordFamiliesFromLexemes } from "../../../../../src/lib/curation/syncWordFamilies";
import { serializeLexemesPreservingFormat } from "../../../../../src/lib/curation/lexemesFileFormat";
import { scheduleReportRefresh } from "@/infra/governance/reportRefresh";
import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

function getLexemesPath() {
  return path.join(process.cwd(), 'public', 'data', 'linguistic', 'lexemes.json');
}

function getRootsPath() {
  return path.join(process.cwd(), 'public', 'data', 'linguistic', 'roots.json');
}

function getWordFamiliesPath() {
  return path.join(process.cwd(), 'public', 'data', 'linguistic', 'word_families.json');
}

function getAuditLogPath() {
  return path.join(process.cwd(), 'public', 'data', 'linguistic', 'audit_log.jsonl');
}

function readJsonList(filePath: string, keys: string[] = []): any[] {
  if (!fs.existsSync(filePath)) return [];
  try {
    const raw = fs.readFileSync(filePath, 'utf-8').replace(/^\uFEFF/, '');
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) return parsed;
    for (const k of keys) {
      if (Array.isArray(parsed?.[k])) return parsed[k];
    }
    return [];
  } catch {
    return [];
  }
}

function toOptionItem(item: any): { id: string; label: string } | null {
  const id = String(item?.id || '').trim();
  if (!id) return null;
  const primary =
    item?.form ||
    item?.root ||
    item?.headword ||
    item?.title ||
    item?.name ||
    '';
  const glossRaw =
    item?.meaning ||
    item?.gloss ||
    (Array.isArray(item?.translations?.tr)
      ? item.translations.tr.join(', ')
      : item?.translations?.tr) ||
    '';
  const parts = [id, String(primary).trim(), String(glossRaw).trim()].filter(Boolean);
  return { id, label: parts.join(' — ') };
}

export async function GET(req: Request) {
  const denied = await verifyCurationAccess(req);
  if (denied) return denied;

  try {
    const filePath = getLexemesPath();
    if (!fs.existsSync(filePath)) {
      return NextResponse.json({ error: 'lexemes.json dosyası bulunamadı.' }, { status: 404 });
    }
    const rawData = fs.readFileSync(filePath, 'utf-8');
    const parsed = JSON.parse(rawData.replace(/^\uFEFF/, ''));
    const lexemes = Array.isArray(parsed) ? parsed : parsed.lexemes ?? [];

    const roots = readJsonList(getRootsPath(), ['roots'])
      .map(toOptionItem)
      .filter((x): x is { id: string; label: string } => Boolean(x));

    const wordFamilies = readJsonList(getWordFamiliesPath(), ['families', 'wordFamilies'])
      .map(toOptionItem)
      .filter((x): x is { id: string; label: string } => Boolean(x));

    return NextResponse.json({
      success: true,
      total: lexemes.length,
      lexemes,
      roots,
      wordFamilies,
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Sunucu hatası' }, { status: 500 });
  }
}

export async function POST(req: Request) {
  const denied = await verifyCurationAccess(req);
  if (denied) return denied;

  try {
    const body = await req.json();
    const { lexemeId, changes, confirm } = body;

    if (!lexemeId || !changes) {
      return NextResponse.json(
        { error: 'Geçersiz parametreler (lexemeId ve changes zorunludur).' },
        { status: 400 }
      );
    }

    const filePath = getLexemesPath();
    if (!fs.existsSync(filePath)) {
      return NextResponse.json({ error: 'lexemes.json dosyası bulunamadı.' }, { status: 404 });
    }

    const rawData = fs.readFileSync(filePath, 'utf-8');
    const lexemes = JSON.parse(rawData.replace(/^\uFEFF/, ''));
    const isArray = Array.isArray(lexemes);
    const list = isArray ? lexemes : lexemes.lexemes ?? [];

    const targetIndex = list.findIndex((item: any) => item.id === lexemeId);
    if (targetIndex === -1) {
      return NextResponse.json({ error: `ID'si ${lexemeId} olan kelime bulunamadı.` }, { status: 404 });
    }

    const currentItem = list[targetIndex];
    const computed = computeLexemeDiff(currentItem, changes);
    const { diff, normalizedWordFamilyId, parsedRootIds } = computed;
    const changedFieldSet = new Set(diff.map((d) => d.field));

    if (changedFieldSet.has('wordFamilyId') && normalizedWordFamilyId) {
      const wfPath = getWordFamiliesPath();
      if (!fs.existsSync(wfPath)) {
        return NextResponse.json({ error: 'word_families.json dosyası bulunamadı.' }, { status: 500 });
      }
      const wfList = readJsonList(wfPath, ['families', 'wordFamilies']);
      const validWfIds = new Set(
        wfList.map((f: any) => String(f?.id || '')).filter(Boolean)
      );
      if (!validWfIds.has(normalizedWordFamilyId)) {
        return NextResponse.json(
          { error: `Geçersiz wordFamilyId (word_families.json içinde bulunamadı): ${normalizedWordFamilyId}` },
          { status: 400 }
        );
      }
    }

    if (changedFieldSet.has('rootIds') && parsedRootIds && parsedRootIds.length > 0) {
      const rootsPath = getRootsPath();
      if (!fs.existsSync(rootsPath)) {
        return NextResponse.json({ error: 'roots.json dosyası bulunamadı.' }, { status: 500 });
      }
      const rootsList = readJsonList(rootsPath, ['roots']);
      const validRootIds = new Set(
        rootsList.map((r: any) => String(r?.id || '')).filter(Boolean)
      );
      const invalidRootIds = parsedRootIds.filter((rid: string) => !validRootIds.has(rid));
      if (invalidRootIds.length > 0) {
        return NextResponse.json(
          { error: `Geçersiz rootId (roots.json içinde bulunamadı): ${invalidRootIds.join(', ')}` },
          { status: 400 }
        );
      }
    }

    if (!confirm) {
      return NextResponse.json({
        dryRun: true,
        diff,
      });
    }

    // CURATION-WRITE-SAFETY-FIX-001: boş diff durumunda yazma, WF senkronu, rapor yenileme ve audit yok
    if (diff.length === 0) {
      return NextResponse.json({
        applied: false,
        appliedFields: [],
        diff: [],
        lexeme: currentItem,
        message: 'Değişiklik bulunmadığı için kayıt güncellenmedi.',
      });
    }

    // CURATION-WRITE-SAFETY-FIX-001: yalnızca diff içindeki alanlar güncellenir
    const updatedItem = applyLexemeDiff(currentItem, computed);
    list[targetIndex] = updatedItem;

    // ADR-GOV-018: word_families.json yalnizca syncWordFamiliesFromLexemes ile turetilir
    const finalData = isArray ? list : { ...lexemes, lexemes: list };
    // ADR-GOV-018: lexemes.json okunan bicimle (compact/indent2 varyantlari) yazilir
    fs.writeFileSync(filePath, serializeLexemesPreservingFormat(finalData, rawData), 'utf-8');

    const affectedWfIds = [currentItem.wordFamilyId, updatedItem.wordFamilyId].filter(Boolean);
    if (affectedWfIds.length > 0 && diff.some((d) => WF_SYNC_FIELDS.has(d.field))) {
      syncWordFamiliesFromLexemes(list, affectedWfIds);
    }

    // ADR-GOV-016 Seçenek C: veri değişti — governance raporları arka planda yenilenir
    scheduleReportRefresh();

    try {
      appendAudit([
        {
          timestamp: new Date().toISOString(),
          action: 'CURATION_LEXEME_UPDATE',
          lexemeId,
          form: updatedItem.form,
          diff,
        },
      ]);
    } catch {}

    return NextResponse.json({
      applied: true,
      appliedFields: diff.map((d) => d.field),
      lexeme: updatedItem,
      message: 'Kayıt başarıyla güncellendi ve denetim günlüğüne işlendi.',
    });
  } catch (error: any) {
    if (error instanceof LexemePatchValidationError) {
      return NextResponse.json({ error: error.message }, { status: error.status });
    }
    return NextResponse.json({ error: error.message || 'Sunucu hatası' }, { status: 500 });
  }
}