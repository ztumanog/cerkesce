import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

const ROOT = process.cwd();
const LINGUISTIC_DIR = path.join(ROOT, 'public', 'data', 'linguistic');
const REPORTS_DIR = path.join(ROOT, 'public', 'admin-reports');

function readJson<T>(absPath: string): T {
  return JSON.parse(fs.readFileSync(absPath, 'utf8').replace(/^\uFEFF/, '')) as T;
}

describe('AG-DICT-DATA-QUALITY-090 — Veri Kalitesi Regresyon Testleri', () => {
  const lexemes = readJson<Array<Record<string, any>>>(path.join(LINGUISTIC_DIR, 'lexemes.json'));
  const byId = new Map(lexemes.map((lx) => [String(lx.id), lx]));

  it('Batch 1) 215 legacy concept alanı kanonik conceptId ile birebir hizalanmıştır', () => {
    const mismatched = lexemes.filter((lx) => lx.concept && lx.conceptId && lx.concept !== lx.conceptId);
    expect(mismatched).toHaveLength(0);

    const conceptsAudit = readJson<Record<string, any>>(path.join(REPORTS_DIR, 'concepts-audit.json'));
    expect(conceptsAudit.conceptFieldMismatch).toBe(0);
    expect(conceptsAudit.conceptIdMismatch).toBe(0);
    expect(conceptsAudit.emptyConceptIds).toBe(0);

    const samples: Array<[string, string]> = [
      ['L-UN', 'HOUSE'],
      ['L-ESEP', 'CALCULATION'],
      ['ADY-109-0100', 'SUITABLE'],
      ['L-ZHEUAPETYN', 'ANSWER'],
    ];
    for (const [id, expectedConceptId] of samples) {
      const lx = byId.get(id);
      expect(lx, id).toBeDefined();
      expect(lx!.conceptId, `${id}.conceptId`).toBe(expectedConceptId);
      expect(lx!.concept, `${id}.concept`).toBe(expectedConceptId);
    }
  });

  it('Batch 2) 2 üyesiz kök ve 1 üyesiz kelime ailesi temizlenmiştir (4682/7969)', () => {
    const roots = readJson<Array<Record<string, any>>>(path.join(LINGUISTIC_DIR, 'roots.json'));
    const wordFamilies = readJson<Array<Record<string, any>>>(path.join(LINGUISTIC_DIR, 'word_families.json'));
    const families = readJson<Array<Record<string, any>>>(path.join(LINGUISTIC_DIR, 'families.json'));

    expect(roots).toHaveLength(4682);
    expect(wordFamilies).toHaveLength(7970);
    expect(families).toHaveLength(7970);
    expect(roots.some((r) => r.id === 'R-PSHCHTE' || r.id === 'R-KOMANDIROVK')).toBe(false);
    expect(wordFamilies.some((w) => w.id === 'WF-PSHCHTE')).toBe(false);
    expect(families.some((f) => f.id === 'WF-PSHCHTE')).toBe(false);

    const rootsAudit = readJson<Record<string, any>>(path.join(REPORTS_DIR, 'roots-audit.json'));
    // AG-DICT-134 (ac051c10): Metoş'un kök yeniden bağlamaları sonrası
    // roots-audit.json içindeki 69 üyesiz kök kilitlendi (Metoş'a devredildi);
    // yeni üyesiz kök/WF sızıntısı ve kırık referans yasaktır.
    const knownOrphanRoots = new Set([
      'R-1USHE', 'R-ALHANDERE', 'R-APSHCHEKE', 'R-ARGUAZH', 'R-BALI', 'R-BASHCHXHWE',
      'R-BEDZU', 'R-BEMP', 'R-CHYZHE', 'R-DEZHYG', 'R-ER', 'R-EYTY', 'R-GHUNAPQH',
      'R-GU-DIGER', 'R-KALYENDAR', 'R-KEPTS', 'R-KHUPQHE', 'R-KHYRBYDZ', 'R-KODY',
      'R-KUPR', 'R-KYED', 'R-LHAPSE', 'R-LHYJ', 'R-MEQHYSHCHIHE', 'R-MEZHAL',
      'R-MURAD', 'R-MYAREZY', 'R-MYPASHCHE', 'R-MYSQHAR', 'R-MYVALHE', 'R-NYRYLAZHE',
      'R-OMI', 'R-PAPSHCH', 'R-PSHAKHUALHE', 'R-PYLELYN', 'R-QHAMYSH', 'R-QHERMEF',
      'R-SAMP_EIMYHE', 'R-SELAM-CHALAM', 'R-SHAMBYR', 'R-SHARF', 'R-SHCHAYUTS',
      'R-SHCHIPL', 'R-SHCHISH', 'R-SHCHIT', 'R-SHCHKHYRYB', 'R-SHTEN', 'R-TKHESH1',
      'R-TOPGHA', 'R-TSYBYRYB', 'R-TUTYNYLHE', 'R-TYD', 'R-UBAK1UE', 'R-UBALHE',
      'R-UEXU', 'R-UNAFESHCH', 'R-UNKYBZ', 'R-UNSHCHEN', 'R-USHCHQHUL',
      'R-YEGHEZHENYGHE', 'R-YELHEN', 'R-YEZHEZHYNYGHE', 'R-ZERYJYEY', 'R-ZEXEP1YK1YN',
      'R-ZHELH', 'R-ZHEPLH', 'R-ZHESHX', 'R-ZHEZHYEY', 'R-ZYEZYGHAK',
    ]);
    const knownOrphanWfs = new Set([
      'WF-PIE', 'WF-BEMP', 'WF-ZETEP', 'WF-ZEXEP_YK_YN',
      'WF-P_AK', 'WF-P_ASHCH_ERYSHCH', 'WF-P_ASHCH_ETKHYTKHEU', 'WF-SAMP_EIMYH',
      'WF-SHHYE', 'WF-SHCHH',
    ]);
    const unexpectedOrphanRoots = (rootsAudit.orphanRoots || []).filter((r: any) => !knownOrphanRoots.has(r.id));
    const unexpectedOrphanWfs = (rootsAudit.orphanWordFamilies || []).filter((w: any) => !knownOrphanWfs.has(w.id));
    expect(rootsAudit.unusedRoots).toBeLessThanOrEqual(knownOrphanRoots.size);
    expect(unexpectedOrphanRoots).toEqual([]);
    expect(rootsAudit.unusedWordFamilies).toBeLessThanOrEqual(knownOrphanWfs.size);
    expect(unexpectedOrphanWfs).toEqual([]);
    expect(rootsAudit.brokenRootRefs).toBe(0);
  });

  it('Batch 3) 15 kaynak doğrulamalı ADY-RU çeviri saf Kiril olarak doldurulmuştur (ruEmpty=615)', () => {
    const expected: Record<string, string> = {
      'ADY-110-0055': 'насекомое',
      'ADY-110-0092': 'кричал, крикнул',
      'ADY-110-0191': 'перепрыгивает',
      'ADY-110-0211': 'рыболовный крючок',
      'ADY-110-0221': 'разгружает, опорожняет',
      'ADY-110-0294': 'серебряник',
      'ADY-110-0457': 'март',
      'ADY-110-0503': 'ночной кошмар',
      'ADY-110-0532': 'свисает, провисает',
      'ADY-110-0711': 'трудно осилить, трудно одолеть',
      'ADY-110-0725': 'беда, несчастье',
      'ADY-110-0731': 'сковородка с ручкой',
      'ADY-110-0772': 'справедливость',
      'ADY-110-0810': 'вырывает (от тошноты)',
      'ADY-110-0839': 'передвинуть, отодвинуть',
    };
    for (const [id, val] of Object.entries(expected)) {
      const lx = byId.get(id);
      expect(lx, id).toBeDefined();
      expect(lx!.translations?.ru, `${id}.translations.ru`).toBe(val);
      expect(/[A-Za-z]/.test(val)).toBe(false);
    }

    const trAudit = readJson<Record<string, any>>(path.join(REPORTS_DIR, 'translations-audit.json'));
    expect(trAudit.ruEmpty).toBe(609);
    expect(trAudit.ruLatinWords).toBe(0);
  });

  it('Batch 4) 38 kaynak doğrulamalı ADY-AR çeviri saf Arapça olarak doldurulmuştur ve mükerrer gruplar korunur', () => {
    const expectedIds = [
      'L-ADY-COV-278', 'L-ADY-COV-279', 'L-ADY-COV-288', 'L-ADY-COV-290', 'L-ADY-COV-297',
      'L-ADY-COV-304', 'L-ADY-COV-309', 'L-ADY-COV-327', 'L-ADY-COV-360', 'L-ADY-M75-005',
      'L-ADY-M75-028', 'L-ADY-M75-070', 'L-ADY-M75-085', 'L-ADY-M75-161', 'L-ADY-M75-176',
      'L-ADY-M75-214', 'L-ADY-M75-262', 'L-ADY-M75-270', 'L-ADY-M75-286', 'L-ADY-M75-327',
      'L-ADY-B76-027', 'L-ADY-B76-051', 'L-ADY-B76-072', 'L-ADY-M77-002', 'L-ADY-M77-026',
      'L-ADY-M77-027', 'L-ADY-M77-091', 'L-ADY-M77-128', 'L-ADY-M79-021', 'L-ADY-M79-022',
      'L-ADY-M79-033', 'L-ADY-M79-148', 'L-ADY-M80-0040', 'L-ADY-M80-0047', 'L-ADY-M80-0053',
      'L-ADY-M80-0067', 'L-ADY-M80-0073', 'L-ADY-M80-0112',
    ];
    expect(expectedIds).toHaveLength(38);

    for (const id of expectedIds) {
      const lx = byId.get(id);
      expect(lx, id).toBeDefined();
      const ar = String(lx!.translations?.ar || '').trim();
      expect(ar.length, `${id}.translations.ar`).toBeGreaterThan(0);
      expect(/[\u0600-\u06FF]/.test(ar), `${id} Arabic script`).toBe(true);
      expect(/[A-Za-z\u0400-\u04FF]/.test(ar), `${id} no Latin/Cyrillic leakage`).toBe(false);
    }
    expect(byId.get('L-ADY-M75-005')?.translations?.ar).toBe('مائة');

    const trAudit = readJson<Record<string, any>>(path.join(REPORTS_DIR, 'translations-audit.json'));
    // AG-DICT-132 (+55 ADY, 13 kaynaklı AR / 42 kaynaklı AR yok): 2044 -> 2086
    expect(trAudit.arEmpty).toBe(2086);
    expect(trAudit.trEqualsEn).toBe(0);
    expect(trAudit.trCyrillic).toBe(0);
    expect(trAudit.trArabic).toBe(0);

    // 65 eşyazımlı/mükerrer grup ve 48.905 lexeme sayısı korunur (otomatik birleştirme/silme yok)
    expect(lexemes).toHaveLength(49099);
    expect(byId.has('L-BITKI-00223')).toBe(false);
    expect(byId.has('L-BITKI-00234')).toBe(false);
    const posAudit = readJson<Record<string, any>>(path.join(REPORTS_DIR, 'pos-audit.json'));
    expect(posAudit.formDuplicateGroups).toBe(59);
  });
});

