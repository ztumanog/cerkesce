import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  getReviewQueueReasons,
  hasCorruptedQuestionMark,
  isReviewQueueIssue,
} from '@/lib/curation/reviewQueue';

const LEXEMES_PATH = path.join(process.cwd(), 'public', 'data', 'linguistic', 'lexemes.json');

const REVIEW_QUEUE_13: Array<{
  id: string;
  form: string;
  dialect: string;
  pos: string;
}> = [
  { id: 'L-DAPSHCHE', form: 'дапщэ', dialect: 'COMMON', pos: 'pron' },
  { id: 'L-SYT', form: 'сыт', dialect: 'COMMON', pos: 'pron' },
  { id: 'L-SYD', form: 'сыд', dialect: 'ADY', pos: 'pron' },
  { id: 'L-XETA', form: 'хэта', dialect: 'ADY', pos: 'pron' },
  { id: 'L-TYDE', form: 'тыдэ', dialect: 'ADY', pos: 'adv' },
  { id: 'L-DAPSHCHESHCH', form: 'дапщэщ', dialect: 'COMMON', pos: 'adv' },
  { id: 'L-DAPSHCHERE', form: 'дапщэрэ', dialect: 'COMMON', pos: 'adv' },
  { id: 'L-TARA', form: 'тара', dialect: 'ADY', pos: 'pron' },
  { id: 'L-DAPXUEDIZ', form: 'дапхуэдиз', dialect: 'COMMON', pos: 'pron' },
  { id: 'L-VERIFIED-00587', form: 'тхьапш', dialect: 'ADY', pos: 'pron' },
  { id: 'L-KBD-04163', form: 'слӀожь', dialect: 'KBD', pos: 'part' },
  { id: 'L-KBD-04478', form: 'уоу', dialect: 'KBD', pos: 'interj' },
  { id: 'L-HARVEST-ADY-01093', form: 'сыд фэдиз', dialect: 'ADY', pos: 'adv' },
];

describe('İnceleme kuyruğu: bozuk ? ve soru işareti ayrımı', () => {
  it('gerçek Türkçe soru işaretlerini kabul eder', () => {
    const valid = [
      'ne?',
      'kaç?',
      'ne kadar, kaç? (genel)',
      'kimdi?, hangi biriymiş? (Batı)',
      'nerede?, nereye?, nereden? (Batı)',
      'ne?, neymiş?; peki, varsın olsun, öyle olsun (razı olma sözü)',
      'hayret!, sahi mi?, öyle mi? (şaşırma ünlemi)',
      'KAÇ?; nice; ne',
      'elma',
      '',
    ];
    for (const s of valid) {
      expect(hasCorruptedQuestionMark(s), s).toBe(false);
    }
  });

  it('kodlama bozukluğu ve belirsiz ? işaretlerini reddeder', () => {
    const invalid = [
      'dayan?kl?',
      '?ekmek',
      'k?rm?z?',
      'a?aç',
      '???',
      '??',
      '?',
      '   ?   ',
      'anlam (?)',
      'belirsiz ( ? )',
    ];
    for (const s of invalid) {
      expect(hasCorruptedQuestionMark(s), s).toBe(true);
    }
  });

  it('literalMeaning HTML (<) ve boş conceptId kontrollerini korur', () => {
    expect(
      isReviewQueueIssue({
        conceptId: 'WATER',
        literalMeaning: '<b>su</b>',
        translations: { tr: 'su' },
      }),
    ).toBe(true);
    expect(
      getReviewQueueReasons({
        conceptId: 'WATER',
        literalMeaning: '<b>su</b>',
        translations: { tr: 'su' },
      }),
    ).toEqual(["literal'de HTML"]);

    expect(
      isReviewQueueIssue({
        conceptId: '',
        literalMeaning: '',
        translations: { tr: 'su' },
      }),
    ).toBe(true);
    expect(
      getReviewQueueReasons({
        conceptId: '   ',
        literalMeaning: '',
        translations: { tr: 'su' },
      }),
    ).toEqual(['conceptId boş']);

    expect(
      getReviewQueueReasons({
        conceptId: 'WATER',
        literalMeaning: '',
        translations: { tr: 'dayan?kl?' },
      }),
    ).toEqual(["tr'de bozuk ?"]);
  });

  it('kanonik veride 13 kaydın tamamı VALID döner ve toplam inceleme kuyruğu 0 olur', () => {
    const lexemes = JSON.parse(
      fs.readFileSync(LEXEMES_PATH, 'utf-8').replace(/^\uFEFF/, ''),
    ) as Array<Record<string, unknown>>;
    const byId = new Map(lexemes.map((lx) => [String(lx.id), lx]));

    for (const expected of REVIEW_QUEUE_13) {
      const lx = byId.get(expected.id);
      expect(lx, `Eksik kayıt: ${expected.id}`).toBeDefined();
      expect(lx?.form, expected.id).toBe(expected.form);
      expect(lx?.dialect, expected.id).toBe(expected.dialect);
      expect(lx?.pos, expected.id).toBe(expected.pos);
      expect(isReviewQueueIssue(lx!), `${expected.id} hatalı işaretlendi`).toBe(false);
    }

    const flagged = lexemes.filter((lx) => isReviewQueueIssue(lx));
    expect(flagged.map((lx) => String(lx.id))).toEqual([]);
  });
});
