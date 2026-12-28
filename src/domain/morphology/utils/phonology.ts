/**
 * @file src/domain/morphology/utils/phonology.ts
 * @description AG-DICT-129 — Ortak Çerkesce (ADY/KBD) fonolojik grafem sınır yardımcıları.
 *
 * Temel ilke (Kumakhov 1989): Bir fonemin birden fazla Kiril karakterle yazılması
 * (ör. гу, ку, кӀу, ху, гъу, хъу, къу, кхъу, Ӏу, тӀ, фӀ, пӀ, щӀ, шӀ, лъ, дж, дз),
 * bu karakterlerin ayrı morfem olduğu anlamına gelmez.
 *
 * Bu modül yalnızca grafem/fonem sınırlarını tanır; ADY/KBD ortografisini korur
 * ve otomatik kök birleştirme yapmaz.
 */

import { normalizePalochka } from './textUtils';

/** Çerkesce (ADY/KBD) ünlü kümesi (küçük harf). */
export const CIRCASSIAN_VOWELS_SET: ReadonlySet<string> = new Set([
  'а', 'э', 'и', 'о', 'у', 'ы', 'е', 'ё', 'ю', 'я',
]);

/**
 * Dudaksıllaşmış ünsüz grafemler (en uzun önce, kanonik U+04C0 palochka).
 * Not: Bu birimlerin sonundaki 'у' karakteri ünlü/zarf eki (-у) değildir.
 */
export const CIRCASSIAN_LABIALIZED_CONSONANTS: readonly string[] = [
  'кхъу',
  'кӀу', 'къу', 'хъу', 'гъу', 'хьу', 'щӀу', 'шӀу', 'жъу', 'шъу', 'тӀу', 'пӀу', 'дзу', 'цӀу',
  'гу', 'ку', 'ху', 'Ӏу',
];

/**
 * Çok karakterli Çerkesce ünsüz grafemler (4'lü -> 3'lü -> 2'li, kanonik U+04C0 palochka).
 * Fonolojik sınır kontrolünde karakter bölünmesini önlemek için kullanılır.
 */
export const CIRCASSIAN_MULTI_CONSONANTS: readonly string[] = [
  // 4-grafem
  'кхъу',
  // 3-grafem
  'кхъ',
  'кӀу', 'къу', 'хъу', 'гъу', 'хьу', 'щӀу', 'шӀу', 'жъу', 'шъу', 'тӀу', 'пӀу', 'дзу', 'цӀу',
  // 2-grafem (dudaksıl)
  'гу', 'ку', 'ху', 'Ӏу',
  // 2-grafem (sıkmalı / küçük dil / sürtünmeli / affrikat)
  'къ', 'гъ', 'хъ', 'хь', 'лъ', 'лӀ', 'кӀ', 'пӀ', 'тӀ', 'цӀ', 'фӀ', 'щӀ', 'шӀ',
  'жъ', 'шъ', 'чъ', 'жь', 'дж', 'дз',
];

const MULTI_SET: ReadonlySet<string> = new Set(CIRCASSIAN_MULTI_CONSONANTS);
const MULTI_MAX_LEN = 4;

function normalizeForBoundary(text: string): string {
  // .toLowerCase() U+04C0 -> U+04CF dönüştürdüğü için normalizePalochka SONRA çağrılmalıdır.
  return normalizePalochka(text.toLowerCase());
}

/**
 * Verilen dizginin başındaki en uzun Çerkesce grafemi döndürür.
 */
export function nextCircassianGrapheme(text: string): string {
  if (!text) return '';
  const norm = normalizeForBoundary(text);
  const maxLen = Math.min(MULTI_MAX_LEN, norm.length);
  for (let len = maxLen; len >= 2; len--) {
    if (MULTI_SET.has(norm.slice(0, len))) {
      return text.slice(0, len);
    }
  }
  return text.slice(0, 1);
}

/**
 * Bir sözcüğü Çerkesce fonolojik grafem birimlerine (en uzun eşleşme önce) böler.
 */
export function tokenizeCircassianGraphemes(word: string): string[] {
  if (!word) return [];
  const tokens: string[] = [];
  let i = 0;
  while (i < word.length) {
    const g = nextCircassianGrapheme(word.slice(i));
    tokens.push(g);
    i += g.length;
  }
  return tokens;
}

/**
 * `cutIndex` konumunda yapılan bir bölmenin çok karakterli bir Çerkesce ünsüz
 * grafeminin (ör. `г|у`, `кӀ|у`, `гъ|у`, `т|Ӏ`, `ф|Ӏ`, `п|Ӏ`, `кхъ|у`)
 * tam ortasından geçip geçmediğini döndürür.
 *
 * İstisna: `дахэуэ` gibi ünlü + `у` / `уэ` durumlarında `х` + `э` + `у`
 * dizisinde `эу` bir ünsüz grafem olmadığından `false` döner.
 */
export function splitsCircassianGrapheme(word: string, cutIndex: number): boolean {
  if (!word || cutIndex <= 0 || cutIndex >= word.length) return false;
  const norm = normalizeForBoundary(word);
  // 1) Tokenize edilmiş grafem sınırlarıyla kontrol (soldan sağa en uzun eşleşme).
  let pos = 0;
  while (pos < norm.length) {
    const g = nextCircassianGrapheme(norm.slice(pos));
    const end = pos + g.length;
    if (pos < cutIndex && cutIndex < end) {
      return true;
    }
    pos = end;
  }
  return false;
}
