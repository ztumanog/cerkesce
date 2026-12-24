/**
 * CURATION-WRITE-SAFETY-FIX-001: /api/admin/curation/lexeme yazma güvenliği testleri.
 *
 * Tüm dosya G/Ç işlemleri mock'lanır; kanonik JSON ve audit_log.jsonl dosyalarına
 * kesinlikle yazılmaz.
 */

import { describe, it, expect, vi, beforeEach } from 'vitest';
import fs from 'fs';
import path from 'path';

const scheduleReportRefreshMock = vi.hoisted(() => vi.fn());
vi.mock('@/infra/governance/reportRefresh', () => ({
  scheduleReportRefresh: scheduleReportRefreshMock,
}));

const LEX_PATH = path.join(process.cwd(), 'public', 'data', 'linguistic', 'lexemes.json');
const ROOTS_PATH = path.join(process.cwd(), 'public', 'data', 'linguistic', 'roots.json');
const FAM_PATH = path.join(process.cwd(), 'public', 'data', 'linguistic', 'word_families.json');
const AUDIT_PATH = path.join(process.cwd(), 'public', 'data', 'linguistic', 'audit_log.jsonl');

function makeFixtures() {
  return {
    lexemes: [
      {
        id: 'L-TEST-1',
        form: 'щӀы',
        ipa: '/ɕʼə/',
        dialect: 'KBD',
        partOfSpeech: 'noun',
        pos: 'noun',
        conceptId: 'EARTH',
        conceptIds: ['EARTH', 'LAND'],
        wordFamilyId: 'WF-1',
        rootId: 'R-1',
        rootIds: ['R-1'],
        isLemma: true,
        meaning: 'toprak',
        circassianDefinition: 'Адыгэбзэ гурыӀуапӀэ',
        translations: { tr: ['toprak', 'yer'], en: 'earth', ru: 'земля' },
        notes: 'orijinal not',
        status: 'VERIFIED',
      },
      {
        id: 'L-TEST-2',
        form: 'псы',
        dialect: 'COMMON',
        partOfSpeech: 'noun',
        pos: 'noun',
        conceptId: 'WATER',
        wordFamilyId: 'WF-1',
        rootId: 'R-1',
        rootIds: ['R-1'],
        translations: { tr: 'su' },
        // circassianDefinition bilinçli olarak tanımsız (undefined)
      },
    ],
    families: [
      { id: 'WF-1', lexemeIds: ['L-TEST-1', 'L-TEST-2'], conceptIds: ['EARTH', 'WATER'], rootIds: ['R-1'] },
      { id: 'WF-2', lexemeIds: [], conceptIds: [], rootIds: ['R-1'] },
    ],
    roots: [{ id: 'R-1', form: 'щӀы' }],
  };
}

let writes: Record<string, string> = {};

function installFsMocks() {
  writes = {};
  const fx = makeFixtures();
  const files: Record<string, string> = {
    [LEX_PATH]: JSON.stringify(fx.lexemes),
    [FAM_PATH]: JSON.stringify(fx.families),
    [ROOTS_PATH]: JSON.stringify(fx.roots),
  };
  const realRead = fs.readFileSync.bind(fs);
  const realExists = fs.existsSync.bind(fs);
  vi.spyOn(fs, 'readFileSync').mockImplementation(((p: any, ...rest: any[]) => {
    const key = String(p);
    if (key in files) return files[key];
    return realRead(p, ...rest);
  }) as any);
  vi.spyOn(fs, 'writeFileSync').mockImplementation(((p: any, content: any) => {
    writes[String(p)] = String(content);
  }) as any);
  vi.spyOn(fs, 'appendFileSync').mockImplementation(((p: any, content: any) => {
    const key = String(p);
    writes[key] = (writes[key] || '') + String(content);
  }) as any);
  vi.spyOn(fs, 'existsSync').mockImplementation(
    ((p: any) => String(p) in files || realExists(p)) as any,
  );
}

async function callRoute(
  body: unknown,
  opts?: { unauthenticated?: boolean; role?: 'YONETICI' | 'EDITOR'; origin?: string },
) {
  process.env.AUTH_SECRET = 'test-lexeme-route-secret';
  const { createSessionToken, SESSION_COOKIE } = await import('../../lib/auth/session');
  const headers: Record<string, string> = { 'Content-Type': 'application/json' };
  if (!opts?.unauthenticated) {
    const token = await createSessionToken(
      'admin@cerkesce.org',
      opts?.role ?? 'YONETICI',
      process.env.AUTH_SECRET,
    );
    headers.Cookie = `${SESSION_COOKIE}=${token}`;
  }
  if (opts?.origin) {
    headers.Origin = opts.origin;
  }
  const { POST } = await import('../../../app/api/admin/curation/lexeme/route');
  const res = await POST(
    new Request('http://localhost/api/admin/curation/lexeme', {
      method: 'POST',
      headers,
      body: JSON.stringify(body),
    }),
  );
  return { status: res.status, json: await res.json() };
}

function buildEditFormPayload(overrides: Record<string, any> = {}) {
  return {
    form: 'щӀы',
    ipa: '/ɕʼə/',
    dialect: 'KBD',
    partOfSpeech: 'noun',
    status: 'VERIFIED',
    etymologyType: '',
    isLemma: true,
    meaning: 'toprak',
    literalMeaning: '',
    circassianDefinition: 'Адыгэбзэ гурыӀуапӀэ',
    translations: { tr: 'toprak, yer', en: 'earth', ru: 'земля', ar: '' },
    wordFamilyId: 'WF-1',
    conceptId: 'EARTH',
    rootIds: 'R-1',
    notes: 'orijinal not',
    dialectNote: '',
    etymology: '',
    source: '',
    audioUrl: '',
    scientificName: '',
    tags: '',
    ...overrides,
  };
}

describe('CURATION-WRITE-SAFETY-FIX-001: /api/admin/curation/lexeme', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
    scheduleReportRefreshMock.mockReset();
    installFsMocks();
  });

  it('1) boş diff (confirm=true): hiçbir dosya yazılmaz, audit ve WF senkronu çalışmaz', async () => {
    const emptyPatch = await callRoute({ lexemeId: 'L-TEST-1', changes: {}, confirm: true });
    expect(emptyPatch.status).toBe(200);
    expect(emptyPatch.json.applied).toBe(false);
    expect(emptyPatch.json.appliedFields).toEqual([]);
    expect(Object.keys(writes)).toHaveLength(0);
    expect(scheduleReportRefreshMock).not.toHaveBeenCalled();

    const fullNoop = await callRoute({
      lexemeId: 'L-TEST-1',
      changes: buildEditFormPayload(),
      confirm: true,
    });
    expect(fullNoop.status).toBe(200);
    expect(fullNoop.json.applied).toBe(false);
    expect(fullNoop.json.appliedFields).toEqual([]);
    expect(writes[LEX_PATH]).toBeUndefined();
    expect(writes[FAM_PATH]).toBeUndefined();
    expect(writes[AUDIT_PATH]).toBeUndefined();
    expect(scheduleReportRefreshMock).not.toHaveBeenCalled();
  });

  it('2) tek alan değişikliği: yalnızca diff içindeki alan güncellenir, diğerleri birebir korunur', async () => {
    const { status, json } = await callRoute({
      lexemeId: 'L-TEST-1',
      changes: buildEditFormPayload({ notes: 'yeni not' }),
      confirm: true,
    });

    expect(status).toBe(200);
    expect(json.applied).toBe(true);
    expect(json.appliedFields).toEqual(['notes']);

    const saved = JSON.parse(writes[LEX_PATH]).find((x: any) => x.id === 'L-TEST-1');
    expect(saved.notes).toBe('yeni not');
    // Değişmeyen alanlar || null veya string dönüşümüne uğramamalı
    expect(saved.translations.tr).toEqual(['toprak', 'yer']);
    expect(saved.translations.ar).toBeUndefined();
    expect(saved.literalMeaning).toBeUndefined();
    expect(saved.circassianDefinition).toBe('Адыгэбзэ гурыӀуапӀэ');
    // notes WF türevi alan olmadığı için word_families.json yazılmamalı
    expect(writes[FAM_PATH]).toBeUndefined();
    expect(scheduleReportRefreshMock).toHaveBeenCalledTimes(1);

    const auditLines = (writes[AUDIT_PATH] || '').trim().split('\n').filter(Boolean);
    expect(auditLines).toHaveLength(1);
    const audit = JSON.parse(auditLines[0]);
    expect(audit.action).toBe('CURATION_LEXEME_UPDATE');
    expect(audit.diff).toEqual([{ field: 'notes', oldValue: 'orijinal not', newValue: 'yeni not' }]);
  });

  it('3) değişmemiş circassianDefinition (dolu ve tanımsız) eski durumunu korur', async () => {
    // Dolu circassianDefinition korunur
    const r1 = await callRoute({
      lexemeId: 'L-TEST-1',
      changes: { notes: 'sadece not' },
      confirm: true,
    });
    expect(r1.status).toBe(200);
    const saved1 = JSON.parse(writes[LEX_PATH]).find((x: any) => x.id === 'L-TEST-1');
    expect(saved1.circassianDefinition).toBe('Адыгэбзэ гурыӀуапӀэ');

    // Tanımsız circassianDefinition boş string gönderilse bile null olarak eklenmez
    writes = {};
    const r2 = await callRoute({
      lexemeId: 'L-TEST-2',
      changes: { notes: 'ikinci not', circassianDefinition: '' },
      confirm: true,
    });
    expect(r2.status).toBe(200);
    expect(r2.json.appliedFields).toEqual(['notes']);
    const saved2 = JSON.parse(writes[LEX_PATH]).find((x: any) => x.id === 'L-TEST-2');
    expect('circassianDefinition' in saved2).toBe(false);
  });

  it('4) beyaz listede olmayan alanlar (üst seviye ve translations içi) 400 ile reddedilir', async () => {
    for (const badChanges of [
      { id: 'L-HACK' },
      { legacyIds: ['L-OLD'] },
      { frequency: 999 },
      { rogueField: 'x' },
      { translations: { de: 'Erde' } },
    ]) {
      for (const confirm of [false, true]) {
        const { status, json } = await callRoute({
          lexemeId: 'L-TEST-1',
          changes: badChanges,
          confirm,
        });
        expect(status).toBe(400);
        expect(json.error).toMatch(/İzin verilmeyen/);
        expect(Object.keys(writes)).toHaveLength(0);
        expect(scheduleReportRefreshMock).not.toHaveBeenCalled();
      }
    }
  });

  it('5) yetkisiz veya CSRF kaynaklı istekler reddedilir ve yazma yapılmaz', async () => {
    const unauth = await callRoute(
      { lexemeId: 'L-TEST-1', changes: { notes: 'x' }, confirm: true },
      { unauthenticated: true },
    );
    expect(unauth.status).toBe(401);

    const wrongRole = await callRoute(
      { lexemeId: 'L-TEST-1', changes: { notes: 'x' }, confirm: true },
      { role: 'EDITOR' },
    );
    expect(wrongRole.status).toBe(403);

    const csrf = await callRoute(
      { lexemeId: 'L-TEST-1', changes: { notes: 'x' }, confirm: true },
      { origin: 'https://evil.example' },
    );
    expect(csrf.status).toBe(403);

    expect(Object.keys(writes)).toHaveLength(0);
    expect(scheduleReportRefreshMock).not.toHaveBeenCalled();
  });

  it('6) dry-run hiçbir dosya yazmaz; onay aynı diff alanlarını uygular', async () => {
    const dry = await callRoute({
      lexemeId: 'L-TEST-1',
      changes: buildEditFormPayload({ notes: 'güncel not', partOfSpeech: 'verb' }),
      confirm: false,
    });
    expect(dry.status).toBe(200);
    expect(dry.json.dryRun).toBe(true);
    expect(dry.json.diff.map((d: any) => d.field)).toEqual(['partOfSpeech', 'notes']);
    expect(Object.keys(writes)).toHaveLength(0);
    expect(scheduleReportRefreshMock).not.toHaveBeenCalled();

    const applied = await callRoute({
      lexemeId: 'L-TEST-1',
      changes: buildEditFormPayload({ notes: 'güncel not', partOfSpeech: 'verb' }),
      confirm: true,
    });
    expect(applied.status).toBe(200);
    expect(applied.json.appliedFields).toEqual(dry.json.diff.map((d: any) => d.field));
    const saved = JSON.parse(writes[LEX_PATH]).find((x: any) => x.id === 'L-TEST-1');
    expect(saved.partOfSpeech).toBe('verb');
    expect(saved.pos).toBe('verb');
    expect(saved.notes).toBe('güncel not');
  });

  it('7) geçersiz wordFamilyId/rootIds 400 döner; geçerli wordFamilyId değişikliği aileyi senkronize eder', async () => {
    const badWf = await callRoute({
      lexemeId: 'L-TEST-1',
      changes: { wordFamilyId: 'WF-MISSING' },
      confirm: true,
    });
    expect(badWf.status).toBe(400);
    expect(Object.keys(writes)).toHaveLength(0);

    const badRoot = await callRoute({
      lexemeId: 'L-TEST-1',
      changes: { rootIds: 'R-MISSING' },
      confirm: true,
    });
    expect(badRoot.status).toBe(400);
    expect(Object.keys(writes)).toHaveLength(0);

    const okWf = await callRoute({
      lexemeId: 'L-TEST-1',
      changes: { wordFamilyId: 'WF-2' },
      confirm: true,
    });
    expect(okWf.status).toBe(200);
    expect(okWf.json.appliedFields).toEqual(['wordFamilyId']);
    expect(writes[FAM_PATH]).toBeDefined();
    const families = JSON.parse(writes[FAM_PATH]);
    expect(families.find((f: any) => f.id === 'WF-2').lexemeIds).toContain('L-TEST-1');
  });
});
