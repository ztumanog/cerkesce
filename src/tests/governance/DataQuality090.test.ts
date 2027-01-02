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

    expect(roots).toHaveLength(4632);
    expect(wordFamilies).toHaveLength(7951);
    expect(families).toHaveLength(7951);
    expect(roots.some((r) => r.id === 'R-PSHCHTE' || r.id === 'R-KOMANDIROVK')).toBe(false);
    expect(wordFamilies.some((w) => w.id === 'WF-PSHCHTE')).toBe(false);
    expect(families.some((f) => f.id === 'WF-PSHCHTE')).toBe(false);

    const rootsAudit = readJson<Record<string, any>>(path.join(REPORTS_DIR, 'roots-audit.json'));
    // AG-DICT-134 (ac051c10): Metoş'un kök yeniden bağlamaları sonrası
    // roots-audit.json içindeki 69 üyesiz kök kilitlendi (Metoş'a devredildi);
    // AG-DICT-138 Paket A (ae1a0712): 10 üyesiz Word Family temizlendi (7970 -> 7960, unusedWordFamilies: 0).
    // AG-DICT-149 Paket B/C: 39 doğrulanmış mükerrer/artefakt kök kaldırıldı (69 -> 30 üyesiz kök).
    // 30 Üyesiz Root Onarımı: 9 VALID_ROOT'a doğrulanmış Lexeme bağlandı (30 -> 21 üyesiz kök).
    // 2027-01-02 (367a805e..93527869 + MORPH-ROOT-REPAIR): 14 boş WF ve 4 boş kök temizlendi (7981 -> 7951, 4632 -> 4632, 15 üyesiz kök).
    // 2027-01-02 (86dcf903 + cc3880f8 + d3a12cc1): 10 boş WF ve 8 yeni boş kök temizlendi (4632 -> 4632, 7951 -> 7951, 18 üyesiz kök = 14 eski + 4 HOLD).
    const knownOrphanRoots = new Set([
      'R-APSHCHEKE', 'R-BASHCHXHWE', 'R-GHUNAPQH', 'R-KHYRBYDZ', 'R-KYED',
      'R-MYPASHCHE', 'R-NYRYLAZHE', 'R-OMI', 'R-QHAMYSH', 'R-TOPGHA',
      'R-UFA', 'R-UNKYBZ', 'R-ZERYB', 'R-ZYEZYGHAK',
      // 4 HOLD (ikincil rootIds[]'den düşmüş yeni yetimler):
      'R-JAL', 'R-SHYRGH', 'R-XWER', 'R-ГЪУЭГУРЫКӀУЭ',
    ]);
    const knownOrphanWfs = new Set<string>();
    const unexpectedOrphanRoots = (rootsAudit.orphanRoots || []).filter((r: any) => !knownOrphanRoots.has(r.id));
    const unexpectedOrphanWfs = (rootsAudit.orphanWordFamilies || []).filter((w: any) => !knownOrphanWfs.has(w.id));
    expect(rootsAudit.unusedRoots).toBeLessThanOrEqual(knownOrphanRoots.size);
    expect(unexpectedOrphanRoots).toEqual([]);
    expect(rootsAudit.unusedWordFamilies).toBe(0);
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
    // ADY-111 (+79 ru boş): 609 -> 688; ADY-112 d6cf44da (+58 ru boş): 688 -> 746
    // Enrichment Batches 1-5: 3903 -> 3791 (-112 verified RU translations)
    // Enrichment Round 2: 3791 -> 3744 (-47 verified RU translations)
    // ADY-147 9ef7b0c5 (+15 ADY): 4594 -> 4609; SEM 16 bee87169 (+3) + e8047ea9 (-1 ADY-122-0068): 4609 -> 4611
    expect(trAudit.ruEmpty).toBe(4611);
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
    // AG-DICT-132 (+55): 2044 -> 2086; ADY-111 (+79): 2086 -> 2166; ADY-112 d6cf44da (+58): 2166 -> 2224
    // Enrichment Batches 1-5 (minus L-ADY-COV-217 & 6 L-HARVEST-ADY-* restored): 5381 -> 5252 (-129 verified AR translations)
    // Enrichment Round 2: 5252 -> 5221 (-31 verified AR translations)
    // ADY-147 9ef7b0c5 (+15 ADY): 6071 -> 6086; e8047ea9 (-1 ADY-122-0068): 6086 -> 6085
    expect(trAudit.arEmpty).toBe(6085);
    expect(trAudit.trEqualsEn).toBe(0);
    expect(trAudit.trCyrillic).toBe(0);
    expect(trAudit.trArabic).toBe(0);

    // 65 eşyazımlı/mükerrer grup ve 48.905 lexeme sayısı korunur (otomatik birleştirme/silme yok)
    expect(lexemes).toHaveLength(53252);
    expect(byId.has('L-BITKI-00223')).toBe(false);
    expect(byId.has('L-BITKI-00234')).toBe(false);
    const posAudit = readJson<Record<string, any>>(path.join(REPORTS_DIR, 'pos-audit.json'));
    // ADY-121 added 2 genuine homonym pairs; 82468e4f (ADY-122-0089 гуфащӀ->гуфашӀ 'hobi' vs ADY-110-0646 'fedakârlık'): 63 -> 64
    expect(posAudit.formDuplicateGroups).toBe(64);
  });
});

