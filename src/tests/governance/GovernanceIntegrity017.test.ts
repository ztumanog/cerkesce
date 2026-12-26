import fs from 'node:fs';
import path from 'node:path';
import { describe, it, expect } from 'vitest';
import {
  computeHealth,
  computeRootsAudit,
  computeConceptsAudit,
  computeTranslationsAudit,
  computePosAudit,
  computeDialectAudit,
  detectTrEnglish,
} from '../../../scripts/report-governance.mjs';

/**
 * AG-DICT-GOV-017 — Dinamik yönetişim bütünlüğü test paketi.
 *
 * Kritik ilke: 213, 214, 6.848, 6.850, 48.730, 9.293 gibi anlık veri
 * sayaçları kalıcı başarı koşulu yapılmaz; tüm metrikler kanonik JSON
 * dosyalarından ve scripts/report-governance.mjs saf fonksiyonlarından
 * dinamik olarak yeniden hesaplanır.
 */

const ROOT_DIR = process.cwd();
const LING_DIR = path.join(ROOT_DIR, 'public', 'data', 'linguistic');
const REPORTS_DIR = path.join(ROOT_DIR, 'public', 'admin-reports');

function readJson<T>(filePath: string): T {
  const raw = fs.readFileSync(filePath, 'utf-8').replace(/^\uFEFF/, '');
  return JSON.parse(raw) as T;
}

const lexemes = readJson<Array<Record<string, any>>>(path.join(LING_DIR, 'lexemes.json'));
const roots = readJson<Array<Record<string, any>>>(path.join(LING_DIR, 'roots.json'));
const wordFamilies = readJson<Array<Record<string, any>>>(path.join(LING_DIR, 'word_families.json'));
const conceptsRaw = readJson<Array<Record<string, any>> | Record<string, Record<string, any>>>(
  path.join(LING_DIR, 'concepts.json'),
);
const concepts = Array.isArray(conceptsRaw) ? conceptsRaw : Object.values(conceptsRaw);
const activeConceptIds = new Set(
  concepts.filter((c) => c && c.status === 'active').map((c) => String(c.id)),
);

const health = computeHealth(lexemes, roots, wordFamilies);
const rootsAudit = computeRootsAudit(lexemes, roots, wordFamilies);
const conceptsAudit = computeConceptsAudit(lexemes, wordFamilies);
const translationsAudit = computeTranslationsAudit(lexemes);
const posAudit = computePosAudit(lexemes);
const dialectAudit = computeDialectAudit(lexemes);

function withoutGeneratedAt<T extends Record<string, any>>(obj: T): Omit<T, 'generatedAt'> {
  const { generatedAt: _ignored, ...rest } = obj;
  return rest;
}

describe('AG-DICT-GOV-017 — Dynamic Governance Integrity', () => {
  it('1) Benzersiz lexeme ID: mükerrer ID bulunmamalı ve sentetik kopya yakalanmalı', () => {
    expect(health.duplicateIds).toBe(0);
    const syn = computeHealth(
      [
        { id: 'L-A', form: 'а' },
        { id: 'L-A', form: 'б' },
      ],
      [],
      [],
    );
    expect(syn.duplicateIds).toBe(1);
  });

  it('2) Root referans bütünlüğü: kırık root referansı bulunmamalı ve sentetik hata yakalanmalı', () => {
    expect(health.brokenRootRefs).toBe(0);
    expect(rootsAudit.brokenRootRefs).toBe(0);
    const syn = computeRootsAudit(
      [{ id: 'L-1', rootId: 'R-MISSING', rootIds: ['R-MISSING'] }],
      [{ id: 'R-OK' }],
      [],
    );
    expect(syn.brokenRootRefs).toBeGreaterThan(0);
  });

  it('3) WordFamily referans bütünlüğü: kırık WF referansı bulunmamalı ve sentetik hata yakalanmalı', () => {
    expect(health.brokenWordFamilyRefs).toBe(0);
    const syn = computeHealth(
      [{ id: 'L-1', wordFamilyId: 'WF-MISSING' }],
      [],
      [{ id: 'WF-OK' }],
    );
    expect(syn.brokenWordFamilyRefs).toBe(1);
  });

  it('4) Concept referans bütünlüğü: tüm kanonik conceptId bağlantıları aktif concepts.json içinde olmalı', () => {
    const invalidCanonical = lexemes.filter(
      (lx) => !lx.conceptId || !activeConceptIds.has(String(lx.conceptId)),
    );
    expect(invalidCanonical).toHaveLength(0);

    const sampleActiveId = [...activeConceptIds][0];
    const syntheticIds = [sampleActiveId, 'NO_SUCH_CONCEPT'];
    const invalidSynthetic = syntheticIds.filter((cid) => !activeConceptIds.has(cid));
    expect(invalidSynthetic).toEqual(['NO_SUCH_CONCEPT']);
  });

  it('5) concept alanı uyumluluğu: farklılıklar dinamik izlenir, otomatik hata sayılmaz', () => {
    const mismatched = lexemes.filter(
      (lx) => lx.concept && lx.conceptId && lx.concept !== lx.conceptId,
    );
    expect(conceptsAudit.conceptFieldMismatch).toBe(mismatched.length);
    const invalidAmongMismatched = mismatched.filter(
      (lx) => !activeConceptIds.has(String(lx.conceptId)),
    );
    expect(invalidAmongMismatched).toHaveLength(0);
  });

  it('6) POS geçerliliği: şema dışı POS reddedilmeli ve kanonik veride geçersiz/çakışan POS olmamalı', () => {
    expect(posAudit.posEmpty).toBe(0);
    expect(posAudit.invalidPos).toBe(0);
    expect(posAudit.posMismatch).toBe(0);

    const syn = computePosAudit([
      { id: 'L-1', form: 'а', pos: 'bogus_pos', partOfSpeech: 'bogus_pos' },
    ]);
    expect(syn.invalidPos).toBe(1);
  });

  it('7) Dialect geçerliliği: şema dışı lehçe reddedilmeli ve kanonik veride geçersiz lehçe olmamalı', () => {
    expect(dialectAudit.invalidDialect).toBe(0);

    const syn = computeDialectAudit([{ id: 'L-1', form: 'а', dialect: 'UNKNOWN_DIALECT' }]);
    expect(syn.invalidDialect).toBe(1);
  });

  it('8) TR Kiril/Arapça sızıntısı: kanonik veride sıfır olmalı ve sentetik sızıntı yakalanmalı', () => {
    expect(translationsAudit.trCyrillic).toBe(0);
    expect(translationsAudit.trArabic).toBe(0);

    const syn = computeTranslationsAudit([
      { id: 'L-CYR', translations: { tr: 'ağaç (дерево)', en: 'tree', ru: 'дерево', ar: 'شجرة' } },
      { id: 'L-AR', translations: { tr: 'su ماء', en: 'water', ru: 'вода', ar: 'ماء' } },
    ]);
    expect(syn.trCyrillic).toBe(1);
    expect(syn.trArabic).toBe(1);
  });

  it('9) TR İngilizce sızıntısı: gerçek sızıntı yakalanmalı, Türkçe homograflar yanlış alarm vermemeli', () => {
    expect(translationsAudit.trEnglishFull).toBe(0);
    expect(translationsAudit.trEnglishMixed).toBe(0);

    expect(detectTrEnglish('nota, not')).toHaveLength(0);
    expect(detectTrEnglish('puan, not')).toHaveLength(0);
    expect(detectTrEnglish('in, yuva')).toHaveLength(0);
    expect(detectTrEnglish('not defteri')).toHaveLength(0);

    const syn = computeTranslationsAudit([
      { id: 'L-REAL', translations: { tr: 'without any doubt', en: 'certainly', ru: 'точно', ar: '' } },
      { id: 'L-OK-NOT', translations: { tr: 'nota, not', en: 'note', ru: 'нота', ar: '' } },
    ]);
    expect(syn.trEnglishFull).toBe(1);
    expect(syn.samples.trEnglishFull[0].id).toBe('L-REAL');
  });

  it('10) TR/EN eşitliği: ortak ödünçleme/özel adlar elenir ve eşitlik tek başına fatal hata sayılmaz', () => {
    const cognates = computeTranslationsAudit([
      { id: 'L-C1', translations: { tr: 'norm', en: 'norm', ru: 'норма', ar: '' } },
      { id: 'L-C2', translations: { tr: 'motif', en: 'motif', ru: 'узор', ar: '' } },
      { id: 'L-C3', translations: { tr: 'reform', en: 'reform', ru: 'реформа', ar: '' } },
      { id: 'L-C4', translations: { tr: 'diploma', en: 'diploma', ru: 'диплом', ar: '' } },
      { id: 'L-C5', translations: { tr: 'Abaza', en: 'abaza', ru: 'абазинец', ar: '' } },
    ]);
    expect(cognates.trEqualsEn).toBe(0);
    expect(Number.isInteger(translationsAudit.trEqualsEn)).toBe(true);
    expect(translationsAudit.trEqualsEn).toBeGreaterThanOrEqual(0);
  });

  it('11) Root/WF boşluğu: kırık referansla karıştırılmadan ayrı raporlanmalı', () => {
    const emptyRoots = lexemes.filter((lx) => !lx.rootId).length;
    const emptyWfs = lexemes.filter((lx) => !lx.wordFamilyId).length;
    expect(rootsAudit.rootIdMissing).toBe(emptyRoots);
    expect(health.fill.wordFamilyEmpty).toBe(emptyWfs);
    expect(rootsAudit.brokenRootRefs).toBe(0);
    expect(health.brokenWordFamilyRefs).toBe(0);

    const syn = computeRootsAudit([{ id: 'L-IND', form: 'а', rootId: '', rootIds: [] }], [], []);
    expect(syn.rootIdMissing).toBe(1);
    expect(syn.brokenRootRefs).toBe(0);
  });

  it('12) Rapor tutarlılığı: public/admin-reports/*.json dinamik yeniden hesaplamayla uyuşmalı', () => {
    const expected: Record<string, Record<string, any>> = {
      'health.json': health,
      'roots-audit.json': rootsAudit,
      'concepts-audit.json': conceptsAudit,
      'translations-audit.json': translationsAudit,
      'pos-audit.json': posAudit,
      'dialect-audit.json': dialectAudit,
    };

    for (const [name, exp] of Object.entries(expected)) {
      const actual = readJson<Record<string, any>>(path.join(REPORTS_DIR, name));
      expect(typeof actual.generatedAt).toBe('string');
      expect(withoutGeneratedAt(actual)).toEqual(exp);
    }
  });

  it('13) Zorunlu çekirdek alan bütünlüğü ve isteğe bağlı alan ayrımı', () => {
    const missingRequired = lexemes.filter((lx) => {
      const posVal = String(lx.pos || lx.partOfSpeech || '').trim();
      const trVal = String(lx.translations?.tr || '').trim();
      return !lx.id || !lx.form || !lx.dialect || !posVal || !lx.conceptId || !trVal;
    });
    expect(missingRequired).toHaveLength(0);

    // ady, literalMeaning ve notes şemada isteğe bağlı / legacy alanlardır; boş olmaları hata değildir
    const optionalSample = {
      id: 'L-OPT',
      form: 'а',
      dialect: 'ADY',
      pos: 'noun',
      partOfSpeech: 'noun',
      conceptId: [...activeConceptIds][0],
      translations: { tr: 'test', en: '', ru: '', ar: '' },
    };
    const optionalHealth = computeHealth([optionalSample], [], []);
    expect(optionalHealth.duplicateIds).toBe(0);
    expect(optionalHealth.posEmpty).toBe(0);
    expect(optionalHealth.fill.conceptEmpty).toBe(0);
  });

  it('14) 15 kayıtlık paket — TR/RU anlamsal tutarlılık ve mevcut Root/WF koruması', () => {
    const byId = new Map(lexemes.map((lx) => [String(lx.id), lx]));

    for (const id of ['ADY-109-0105', 'ADY-109-0111']) {
      const lx = byId.get(id);
      expect(lx).toBeDefined();
      expect(lx?.conceptId).toBe('SYCOPHANT');
      expect(lx?.translations?.tr).not.toBe('Kim?');
      expect(String(lx?.translations?.tr || '')).toContain('dalkavuk');
      expect(lx?.translations?.ru).toBe('подпевала');
      expect(String(lx?.translations?.ru || '')).not.toContain('кн.');
      expect(String(lx?.translations?.en || '').trim().length).toBeGreaterThan(0);
    }

    const linked13 = [
      'L-DAPSHCHE', 'L-SYT', 'L-SYD', 'L-XETA', 'L-TYDE',
      'L-DAPSHCHESHCH', 'L-DAPSHCHERE', 'L-TARA', 'L-DAPXUEDIZ',
      'L-VERIFIED-00587', 'L-KBD-04163', 'L-KBD-04478', 'L-AUTO-00569',
    ];
    for (const id of linked13) {
      const lx = byId.get(id);
      expect(lx).toBeDefined();
      expect(Boolean(String(lx?.wordFamilyId || '').trim())).toBe(true);
      expect(Array.isArray(lx?.rootIds) && lx.rootIds.length > 0).toBe(true);
    }
  });
});
