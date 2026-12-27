import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import type { CanonicalLexemeRecord } from '@/lib/linguistic/canonicalLexemesCache';
import {
  extractStructuredSenses,
  searchMultilingualCrossDialect,
} from '@/lib/search/multilingualSearchEngine';
import {
  formatTranslationField,
  resolveSenseTranslationField,
  resolveTranslationField,
} from '@/lib/search/translationFieldResolver';
import type { TranslationFieldCarrier } from '@/types/dictionary';

const ROOT = process.cwd();
const LEXEMES_PATH = path.join(ROOT, 'public/data/linguistic/lexemes.json');
const HARVEST_105_CSV = path.join(
  ROOT,
  'docs/governance/reports/AG_DICT_HARVEST_ENRICHMENT_105_DECISIONS.csv',
);

function parseCsvLine(line: string): string[] {
  const out: string[] = [];
  let cur = '';
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (inQuotes) {
      if (ch === '"' && line[i + 1] === '"') {
        cur += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        cur += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ',') {
      out.push(cur);
      cur = '';
    } else {
      cur += ch;
    }
  }
  out.push(cur);
  return out;
}

describe('AG-DICT-TRANSLATION-CONTRACT-108A — Multilingual search translation priority', () => {
  const lexemes = JSON.parse(fs.readFileSync(LEXEMES_PATH, 'utf8')) as CanonicalLexemeRecord[];
  const byId = new Map(lexemes.map((l) => [l.id, l]));

  it('1) prefers translations.ar over conflicting legacy top-level and sense ar', () => {
    const lex: TranslationFieldCarrier = {
      ar: 'قديم',
      translations: { ar: 'حديث' },
    };
    expect(resolveTranslationField(lex, 'ar')).toBe('حديث');

    const sense: TranslationFieldCarrier = {
      ar: 'قديم-معنى',
      translations: { ar: 'حديث-معنى' },
    };
    expect(resolveSenseTranslationField(sense, 'ar')).toBe('حديث-معنى');

    const structured = extractStructuredSenses({
      id: 'L-SENSE-AR-108A',
      form: 'псы',
      senses: [{ ar: 'قديم-معنى', translations: { ar: 'حديث-معنى' }, conceptId: 'WATER' }],
    });
    expect(structured).toEqual([{ ar: 'حديث-معنى', conceptId: 'WATER' }]);
  });

  it('2) falls back to valid legacy ar when translations.ar is empty or placeholder', () => {
    for (const empty of ['', '   ', undefined, null, '?', '--', '—']) {
      const lex: TranslationFieldCarrier = {
        ar: 'صنّارة حياكة',
        translations: { ar: empty },
      };
      expect(resolveTranslationField(lex, 'ar')).toBe('صنّارة حياكة');
    }

    const cov217 = byId.get('L-ADY-COV-217');
    expect(cov217).toBeDefined();
    expect(resolveTranslationField(cov217, 'ar')).toBe('صنّارة حياكة، إبرة معقوفة');
  });

  it('3) returns empty string safely when both translations.ar and legacy ar are empty', () => {
    expect(resolveTranslationField({ translations: { ar: '' }, ar: '   ' }, 'ar')).toBe('');
    expect(resolveTranslationField({ translations: {}, ar: '?' }, 'ar')).toBe('');
    expect(resolveSenseTranslationField({ translations: { ar: '' }, ar: '' }, 'ar')).toBe('');
  });

  it('4) enforces identical translations[lang] -> [lang] -> safe fallback priority for RU, EN, and TR', () => {
    const rec: TranslationFieldCarrier = {
      tr: 'eski tr',
      meaning: 'eski meaning',
      en: 'legacy en',
      ru: 'старый ru',
      translations: { tr: 'güncel tr', en: 'modern en', ru: 'новый ru' },
    };
    expect(resolveTranslationField(rec, 'tr')).toBe('güncel tr');
    expect(resolveTranslationField(rec, 'en')).toBe('modern en');
    expect(resolveTranslationField(rec, 'ru')).toBe('новый ru');

    // Empty translations[lang] falls back to legacy [lang]
    expect(resolveTranslationField({ translations: { ru: '' }, ru: 'резерв ru' }, 'ru')).toBe('резерв ru');
    expect(resolveTranslationField({ translations: { en: '' }, en: 'fallback en' }, 'en')).toBe('fallback en');
    expect(resolveTranslationField({ translations: { tr: '' }, tr: 'yedek tr', meaning: 'm' }, 'tr')).toBe('yedek tr');
    // TR only falls back to meaning when both translations.tr and tr are empty
    expect(resolveTranslationField({ translations: { tr: '' }, tr: '', meaning: 'yedek meaning' }, 'tr')).toBe('yedek meaning');
    expect(resolveTranslationField({ translations: { en: '' }, en: '', meaning: 'tr-only' }, 'en')).toBe('');
    expect(resolveTranslationField({ translations: { ru: '' }, ru: '', meaning: 'tr-only' }, 'ru')).toBe('');
  });

  it('5) preserves existing search ranking (exact_form priority) and dialect integrity', () => {
    const res = searchMultilingualCrossDialect('псынэ', { mode: 'tam', limit: 20 });
    expect(res.exactFormMatches.length).toBeGreaterThan(0);
    expect(res.lexemeMatches[0]?.form).toBe('псынэ');
    expect(res.lexemeMatchMeta.get(res.lexemeMatches[0].id)?.matchType).toBe('exact_form');
  });

  it('6) processes ADY, KBD, and COMMON records accurately across concepts', () => {
    const earth = searchMultilingualCrossDialect('toprak', { mode: 'tam', limit: 30 });
    const earthConcept = earth.conceptMatches.find((c) => c.conceptId === 'EARTH');
    expect(earthConcept).toBeDefined();
    expect(earthConcept?.kbd.some((m) => m.dialect === 'KBD' && m.form === 'щӀы')).toBe(true);
    expect(earthConcept?.ady.some((m) => m.dialect === 'ADY' && m.form === 'чӀы')).toBe(true);

    const water = searchMultilingualCrossDialect('su', { mode: 'tam', limit: 30 });
    const waterConcept = water.conceptMatches.find((c) => c.conceptId === 'WATER');
    expect(waterConcept).toBeDefined();
    expect(waterConcept?.common.some((m) => m.dialect === 'COMMON' && m.id === 'L-PSY')).toBe(true);
  });

  it('7) keeps Turkish meaning searches working accurately', () => {
    for (const q of ['toprak', 'su', 'el', 'pınar']) {
      const res = searchMultilingualCrossDialect(q, { mode: 'tam', limit: 20 });
      expect(res.lexemeMatches.length, `Expected matches for "${q}"`).toBeGreaterThan(0);
    }
  });

  it('8) reads all 85 APPROVED_FILL translations from Harvest 105 (79 AR + 6 RU) accurately', () => {
    const rawLines = fs.readFileSync(HARVEST_105_CSV, 'utf8').trim().split(/\r?\n/);
    const header = parseCsvLine(rawLines[0]);
    const idxId = header.indexOf('lexeme_id');
    const idxLang = header.indexOf('target_lang');
    const idxVal = header.indexOf('proposed_value');
    const idxDec = header.indexOf('decision_105');

    let arCount = 0;
    let ruCount = 0;
    for (let i = 1; i < rawLines.length; i++) {
      const cols = parseCsvLine(rawLines[i]);
      if (cols[idxDec] !== 'APPROVED_FILL') continue;
      const lid = cols[idxId];
      const lang = cols[idxLang] as 'ar' | 'ru';
      const expected = cols[idxVal].trim();
      const lex = byId.get(lid);
      expect(lex, `Missing 105 lexeme ${lid}`).toBeDefined();
      expect(resolveTranslationField(lex, lang), `${lid}.${lang}`).toBe(expected);
      if (lang === 'ar') arCount += 1;
      if (lang === 'ru') ruCount += 1;
    }
    expect(arCount).toBe(79);
    expect(ruCount).toBe(6);

    const s1 = searchMultilingualCrossDialect('срочно', { mode: 'tam', limit: 20 });
    expect(s1.lexemeMatches.some((l) => l.id === 'ADY-110-0314')).toBe(true);
    const s2 = searchMultilingualCrossDialect('мятый', { mode: 'tam', limit: 20 });
    expect(s2.lexemeMatches.some((l) => l.id === 'ADY-110-0080')).toBe(true);
    const s3 = searchMultilingualCrossDialect('баӀо', { mode: 'tam', limit: 20 });
    expect(s3.lexemeMatches.some((l) => l.id === 'ADY-110-0033')).toBe(true);
  });

  it('9) handles missing or malformed translations objects without throwing', () => {
    const malformed: unknown[] = [
      null,
      undefined,
      { translations: null, ar: 'بديل' },
      { translations: undefined, en: 'safe en' },
      { translations: 'broken-string', ru: 'безопасно' },
      { translations: 42, tr: 'güvenli' },
      { translations: ['not-an-object'], ar: 'آمن' },
      { translations: { ar: { nested: 1 } }, ar: 'صحيح' },
    ];
    expect(() => resolveTranslationField(malformed[0] as TranslationFieldCarrier, 'ar')).not.toThrow();
    expect(resolveTranslationField(malformed[0] as TranslationFieldCarrier, 'ar')).toBe('');
    expect(resolveTranslationField(malformed[1] as TranslationFieldCarrier, 'ar')).toBe('');
    expect(resolveTranslationField(malformed[2] as TranslationFieldCarrier, 'ar')).toBe('بديل');
    expect(resolveTranslationField(malformed[3] as TranslationFieldCarrier, 'en')).toBe('safe en');
    expect(resolveTranslationField(malformed[4] as TranslationFieldCarrier, 'ru')).toBe('безопасно');
    expect(resolveTranslationField(malformed[5] as TranslationFieldCarrier, 'tr')).toBe('güvenli');
    expect(resolveTranslationField(malformed[6] as TranslationFieldCarrier, 'ar')).toBe('آمن');
    expect(resolveTranslationField(malformed[7] as TranslationFieldCarrier, 'ar')).toBe('صحيح');
    expect(formatTranslationField({ bad: true })).toBe('');
    expect(formatTranslationField(['a', 123, '?', 'b'])).toBe('a, b');
  });

  it('10) keeps canonical sense/concept separation and proves top-level translations.* precedence (L-ASHCH-2)', () => {
    const ashch = byId.get('L-ASHCH-2');
    expect(ashch).toBeDefined();
    expect(resolveTranslationField(ashch, 'en')).toBe('him, her, it (ergative)');
    expect(resolveTranslationField(ashch, 'ru')).toBe('тот, того');

    // Canonical translations.ru='тот, того' tokenizes to 'тот' / 'того' and resolves L-ASHCH-2
    const canonicalRu = searchMultilingualCrossDialect('того', { mode: 'tam', limit: 30 });
    expect(canonicalRu.lexemeMatches.some((l) => l.id === 'L-ASHCH-2')).toBe(true);

    // Note: L-ASHCH-2.senses[0].ru in read-only lexemes.json independently holds stale 'клейстер'
    // (no senses[0].translations.ru), so sense-level fallback intentionally stays untouched here.
    expect(resolveSenseTranslationField(ashch?.senses?.[0], 'ru')).toBe('клейстер');

    // Distinct concepts for the same query remain separate buckets
    const el = searchMultilingualCrossDialect('el', { mode: 'tam', limit: 20 });
    const conceptIds = new Set(el.conceptMatches.map((c) => c.conceptId));
    expect(conceptIds.size).toBe(el.conceptMatches.length);
  });
});
