import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { resolveLexemeTurkishMeaning } from '@/domain/linguistic/Lexeme';
import { computeLexemeDiff, applyLexemeDiff } from '@/lib/curation/lexemePatch';
import { buildVerifiedTranslationCards } from '@/lib/dictionary/displayIntegrity';
import { normalizeAramaResult } from '@/lib/search/aramaViewModel';
import type { DictionaryEntry } from '@/types/dictionary';

const ROOT = process.cwd();
const LEXEMES_PATH = path.join(ROOT, 'public/data/linguistic/lexemes.json');
const TR_AUDIT_PATH = path.join(ROOT, 'public/admin-reports/translations-audit.json');

interface RawLexeme {
  id: string;
  form: string;
  meaning?: string;
  tr?: string | string[];
  en?: string | string[];
  ru?: string | string[];
  ar?: string | string[];
  translations?: {
    tr?: string | string[];
    en?: string | string[];
    ru?: string | string[];
    ar?: string | string[];
  };
}

function walkSourceFiles(dir: string, out: string[] = []): string[] {
  if (!fs.existsSync(dir)) return out;
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, ent.name);
    if (ent.isDirectory()) {
      if (ent.name === 'tests' || ent.name === 'node_modules') continue;
      walkSourceFiles(full, out);
    } else if (/\.(ts|tsx)$/.test(ent.name) && !ent.name.endsWith('.test.ts')) {
      out.push(full);
    }
  }
  return out;
}

describe('AG-DICT-TRANSLATION-CONTRACT-108 — Non-destructive contract & characterization suite', () => {
  const lexemes = JSON.parse(fs.readFileSync(LEXEMES_PATH, 'utf8')) as RawLexeme[];
  const trAudit = JSON.parse(fs.readFileSync(TR_AUDIT_PATH, 'utf8')) as {
    trEmpty: number;
    enEmpty: number;
    ruEmpty: number;
    arEmpty: number;
  };
  const byId = new Map(lexemes.map((l) => [l.id, l]));

  it('1) confirms useDictionary.ts is archived and has zero active imports in src/ or app/', () => {
    expect(fs.existsSync(path.join(ROOT, 'src/hooks/useDictionary.ts'))).toBe(false);
    expect(fs.existsSync(path.join(ROOT, '.archive/faz-1/useDictionary.ts'))).toBe(true);

    const activeFiles = [
      ...walkSourceFiles(path.join(ROOT, 'src')),
      ...walkSourceFiles(path.join(ROOT, 'app')),
    ];
    const importers = activeFiles.filter((fp) =>
      fs.readFileSync(fp, 'utf8').includes('useDictionary'),
    );
    expect(importers).toEqual([]);
  });

  it('2) verifies canonical translations.* contract and preserved top-level meaning on live lexemes.json', () => {
    expect(lexemes).toHaveLength(48729);
    let withTransObj = 0;
    let trEmpty = 0;
    let enEmpty = 0;
    let ruEmpty = 0;
    let arEmpty = 0;
    let meaningPresent = 0;

    const nonEmpty = (v: unknown) => {
      if (Array.isArray(v)) return v.some((x) => String(x ?? '').trim().length > 0);
      return String(v ?? '').trim().length > 0;
    };

    for (const lx of lexemes) {
      if (lx.translations && typeof lx.translations === 'object') withTransObj += 1;
      if (!nonEmpty(lx.translations?.tr)) trEmpty += 1;
      if (!nonEmpty(lx.translations?.en)) enEmpty += 1;
      if (!nonEmpty(lx.translations?.ru)) ruEmpty += 1;
      if (!nonEmpty(lx.translations?.ar)) arEmpty += 1;
      if (nonEmpty(lx.meaning)) meaningPresent += 1;
    }

    expect(withTransObj).toBe(48729);
    expect(meaningPresent).toBe(48729);
    expect(trEmpty).toBe(trAudit.trEmpty);
    expect(enEmpty).toBe(trAudit.enEmpty);
    expect(ruEmpty).toBe(trAudit.ruEmpty);
    expect(arEmpty).toBe(trAudit.arEmpty);
  });

  it('3) displayIntegrity strictly prefers translations.<lang> and blocks legacy fallback on explicit empty non-TR', () => {
    const entry = {
      id: 'L-SYN-108',
      form: 'ащ',
      tr: 'eski yanlış tr',
      en: 'paste, wheatpaste',
      ru: 'клейстер',
      ar: 'صنّارة حياكة',
      translations: {
        tr: 'O / Ona / Onun (Ergatif)',
        en: 'him, her, it (ergative)',
        ru: '',
        ar: '',
      },
      senses: [],
      sources: [],
    } as unknown as DictionaryEntry;

    const cards = buildVerifiedTranslationCards(entry, []);
    const byKey = new Map(cards.map((c) => [c.key, c]));

    expect(byKey.get('tr')?.value).toBe('O / Ona / Onun (Ergatif)');
    expect(byKey.get('en')?.value).toBe('him, her, it (ergative)');
    expect(byKey.get('ru')?.value).toBeNull();
    expect(byKey.get('ar')?.value).toBeNull();
  });

  it('4) lexemePatch writes edits only into translations.<lang> without deleting or bulk-overwriting legacy top-level fields', () => {
    const current = {
      id: 'L-PATCH-108',
      form: 'куцэ',
      meaning: 'eski meaning',
      tr: 'eski tr',
      en: 'Hook',
      ru: 'крючок',
      ar: 'صنّارة حياكة',
      translations: { tr: 'örgü şişi', en: 'knitting needle', ru: 'спица', ar: '' },
    };

    const computed = computeLexemeDiff(current, { translations: { tr: 'örgü şişi, şiş' } });
    const updated = applyLexemeDiff(current, computed);

    expect(updated.translations.tr).toBe('örgü şişi, şiş');
    expect(updated.meaning).toBe('eski meaning');
    expect(updated.tr).toBe('eski tr');
    expect(updated.en).toBe('Hook');
    expect(updated.ru).toBe('крючок');
    expect(updated.ar).toBe('صنّارة حياكة');
  });

  it('5) preserves real conflict and legacy-only records without deletion or blind auto-sync', () => {
    const ashch = byId.get('L-ASHCH-2');
    expect(ashch?.translations?.en).toBe('him, her, it (ergative)');
    expect(ashch?.translations?.ru).toBe('тот, того');
    expect(ashch?.ru).toBe('клейстер');

    const k1ue = byId.get('L-K1UE-IMP');
    expect(k1ue?.translations?.en).toBe('go!');
    expect(typeof k1ue?.en).toBe('string');

    const cov217 = byId.get('L-ADY-COV-217');
    expect(cov217?.translations?.ar).toBeUndefined();
    expect(cov217?.ar).toBe('صنّارة حياكة، إبرة معقوفة');

    const zekhum = byId.get('L-ZEKHUM');
    expect(zekhum?.translations?.ru).toBeUndefined();
    expect(zekhum?.ru).toBe('охранять; сохранить; сберечь');
  });

  it('6) characterizes current aramaViewModel.normalizeAramaResult legacy-first behavior (Phase B target)', () => {
    const normalized = normalizeAramaResult({
      id: 'L-CHAR-108',
      form: 'ащ',
      tr: 'legacy-tr',
      en: 'legacy-en',
      ru: 'legacy-ru',
      translations: {
        tr: 'canonical-tr',
        en: 'canonical-en',
        ru: 'canonical-ru',
      },
    });
    // Characterization: currently top-level raw.{tr,en,ru} win over translations.*
    // Phase B of AG-DICT-TRANSLATION-CONTRACT-108 will intentionally flip this to canonical-*.
    expect(normalized.tr).toBe('legacy-tr');
    expect(normalized.en).toBe('legacy-en');
    expect(normalized.ru).toBe('legacy-ru');
  });

  it('7) resolveLexemeTurkishMeaning reads translations.tr canonically and ignores legacy top-level tr/meaning', () => {
    const res = resolveLexemeTurkishMeaning({
      translations: { tr: 'kanonik Türkçe' },
      literalMeaning: 'kelime anlamı',
      tr: 'eski tr',
      meaning: 'eski meaning',
    } as Record<string, unknown>);
    expect(res).toBe('kanonik Türkçe');

    const fallbackLit = resolveLexemeTurkishMeaning({
      translations: {},
      literalMeaning: 'yalnızca literal',
      tr: 'eski tr',
      meaning: 'eski meaning',
    } as Record<string, unknown>);
    expect(fallbackLit).toBe('yalnızca literal');
  });
});
