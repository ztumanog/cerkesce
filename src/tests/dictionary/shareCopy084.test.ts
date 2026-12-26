import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  MISSING_TRANSLATION_TEXT,
  buildVerifiedTranslationCards,
  computeDrawerDisplayMetrics,
} from '@/lib/dictionary/displayIntegrity';
import { formatLexemeFullText } from '@/lib/dictionary/fullTextCopy';
import { resolveLexemeSources } from '@/lib/normalizers/lexemeProvenanceResolver';
import { normalizeToSourceContents } from '@/lib/normalizers/sourceContentNormalizer';
import {
  SHARE_PALETTE,
  computeShareCardLayout,
  isValidYear,
  resolveVerifiedShareUrl,
  stripInvalidYearLabels,
} from '@/lib/paylasimGorseli';
import type { DictionaryEntry, SourceContent } from '@/types/dictionary';

function readSrc(rel: string): string {
  return fs.readFileSync(path.join(process.cwd(), rel), 'utf8');
}

function buildText(
  entry: DictionaryEntry,
  extra?: Partial<Parameters<typeof formatLexemeFullText>[0]>,
): string {
  const sc: SourceContent[] = extra?.sourceContents ?? normalizeToSourceContents(entry);
  const resolved =
    extra?.resolvedSources ??
    resolveLexemeSources(
      [
        ...(Array.isArray(entry.sources) ? entry.sources : []),
        ...(Array.isArray(entry.dictionaryEvidence?.sources) ? entry.dictionaryEvidence.sources : []),
      ].filter((x): x is string => typeof x === 'string'),
    );
  const cards = extra?.translationCards ?? buildVerifiedTranslationCards(entry, sc);
  const metrics = extra?.metrics ?? computeDrawerDisplayMetrics(entry, sc, resolved, cards);
  return formatLexemeFullText({
    entry,
    translationCards: cards,
    metrics,
    resolvedSources: resolved,
    sourceContents: sc,
    ...extra,
  });
}

describe('AG-DICT-SHARE-COPY-084 — Paylaşım görseli ve tam metin kopyalama', () => {
  it('1) ADY sözcüğü: Batı (ADY) lehçesi, doğrulanmış TR/EN/RU ve eksik AR dürüst biçimde kopyalanır', () => {
    const text = buildText({
      id: 'L-ADY-TSUAK1E',
      word: 'цуакъэ',
      dialect: 'ADY',
      partOfSpeech: 'noun',
      tr: 'ayakkabı',
      en: 'shoes, footwear',
      ru: 'обувь',
      translations: { tr: 'ayakkabı', en: 'shoes, footwear', ru: 'обувь' },
    });
    expect(text).toContain('цуакъэ (Batı (ADY))');
    expect(text).toContain('TR: ayakkabı');
    expect(text).toContain('EN: shoes, footwear');
    expect(text).toContain('RU: обувь');
    expect(text).toContain(`AR: ${MISSING_TRANSLATION_TEXT}`);
    expect(text).not.toContain('AR: ayakkabı');
  });

  it('2) KBD sözcüğü: Doğu (KBD) lehçesi, doğrulanmış TR/EN/AR ve eksik RU dürüst biçimde kopyalanır', () => {
    const text = buildText({
      id: 'L-LENTKHUIY',
      word: 'лъэнтхуий',
      dialect: 'KBD',
      partOfSpeech: 'noun',
      tr: 'kamçı',
      en: 'whip',
      ar: 'سوط',
      translations: { tr: 'kamçı', en: 'whip', ar: 'سوط' },
    });
    expect(text).toContain('лъэнтхуий (Doğu (KBD))');
    expect(text).toContain('TR: kamçı');
    expect(text).toContain('EN: whip');
    expect(text).toContain(`RU: ${MISSING_TRANSLATION_TEXT}`);
    expect(text).toContain('AR: سوط');
  });

  it('3) COMMON sözcüğü: Ortak (COMMON) lehçesi ve 4 dil eksiksiz yer alır', () => {
    const text = buildText({
      id: 'L-PSYNE',
      word: 'псынэ',
      dialect: 'COMMON',
      partOfSpeech: 'noun',
      ipa: 'psənɐ',
      tr: 'pınar, kaynak',
      en: 'well, spring, source',
      ru: 'колодец, родник, источник',
      ar: 'عين الماء، الينبوع/ البئر',
      translations: {
        tr: 'pınar, kaynak',
        en: 'well, spring, source',
        ru: 'колодец, родник, источник',
        ar: 'عين الماء، الينبوع/ البئر',
      },
      conceptId: 'WATER_SPRING',
    });
    expect(text).toContain('псынэ (Ortak (COMMON))');
    expect(text).toContain('Telaffuz (IPA): [psənɐ]');
    expect(text).toContain('TR: pınar, kaynak');
    expect(text).toContain('EN: well, spring, source');
    expect(text).toContain('RU: колодец, родник, источник');
    expect(text).toContain('AR: عين الماء، الينبوع/ البئر');
    expect(text).toContain('Bağlantı: https://acikmektep.com/lexeme/L-PSYNE');
  });

  it('4) Dört dilli sözcükte hiçbir dil alanı TR fallback ile kirletilmez', () => {
    const text = buildText({
      id: 'L-PSYNE',
      word: 'псынэ',
      dialect: 'COMMON',
      translations: {
        tr: 'pınar, kaynak',
        en: 'well, spring, source',
        ru: 'колодец, родник, источник',
        ar: 'عين الماء، الينبوع/ البئر',
      },
    });
    expect(text).not.toContain('EN: pınar, kaynak');
    expect(text).not.toContain('RU: pınar, kaynak');
    expect(text).not.toContain('AR: pınar, kaynak');
  });

  it('5) Eksik çeviri durumunda uydurma veya boş alan yerine dürüst etiket gösterilir', () => {
    const text = buildText({
      id: 'L-TEST-MISS',
      word: 'тест',
      dialect: 'ADY',
      tr: 'deneme',
      translations: { tr: 'deneme', en: '', ru: '', ar: '' },
    });
    expect(text).toContain(`EN: ${MISSING_TRANSLATION_TEXT}`);
    expect(text).toContain(`RU: ${MISSING_TRANSLATION_TEXT}`);
    expect(text).toContain(`AR: ${MISSING_TRANSLATION_TEXT}`);
    expect(text).not.toContain('Morfoloji:');
    expect(text).not.toContain('Örnek Kullanımlar:');
  });

  it('6) Çok anlamlı ve uzun sözcük metni kesilmeden kopyalanır', () => {
    const longSense1 = 'Birinci uzun anlam açıklaması ' + 'detaylı sözlük tanımı '.repeat(12);
    const longSense2 = 'İkinci ayrı anlam açıklaması ' + 'bağımsız kullanım alanı '.repeat(10);
    const text = buildText({
      id: 'L-TEST-POLY',
      word: 'псы',
      dialect: 'COMMON',
      translations: { tr: `${longSense1}; ${longSense2}` },
      senses: [
        { tr: longSense1.trim(), en: 'water' },
        { tr: longSense2.trim(), en: 'river' },
      ],
    });
    expect(text).toContain('Anlam (2 benzersiz):');
    expect(text).toContain(longSense1.trim());
    expect(text).toContain(longSense2.trim());
    expect(text).not.toContain('…');
  });

  it('7) Birden fazla kaynak tekilleştirilir, 0000 yılları silinir ve HTML temizlenir', () => {
    expect(isValidYear('0000')).toBe(false);
    expect(isValidYear(0)).toBe(false);
    expect(isValidYear('1991')).toBe(true);
    expect(stripInvalidYearLabels('Gish (0000)')).toBe('Gish');

    const text = buildText({
      id: 'L-TEST-SRC',
      word: 'псынэ',
      dialect: 'COMMON',
      tr: '<b>pınar</b>, <i>kaynak</i>',
      sources: ['Tharkaho (1991)', '7.Ady-Rus_Tharkaho.json', 'Gish (0000)', 'Huvaj (2007)'],
    });
    expect(text).not.toContain('<b>');
    expect(text).not.toContain('<i>');
    expect(text).not.toContain('(0000)');
    expect(text).toContain('Kaynaklar (3 kaynak sözlük):');
    expect(text).toContain('1991');
    expect(text).toContain('2007');
  });

  it('8) Örnek cümleler Türkçe çevirisi ve kaynak referansı ile eksiksiz yer alır', () => {
    const text = buildText({
      id: 'L-TEST-EX',
      word: 'мафэ',
      dialect: 'ADY',
      tr: 'gün',
      examples: [
        { text: 'Мафэ дахэ къытфэугъ.', tr: 'Güzel bir gün doğdu.', source: 'Huvaj (2007)' },
      ],
    });
    expect(text).toContain('Örnek Kullanımlar:');
    expect(text).toContain('Мафэ дахэ къытфэугъ.');
    expect(text).toContain('Güzel bir gün doğdu.');
    expect(text).toContain('[Huvaj (2007)]');
  });

  it('9) Kapalı akordeonlarda bulunan Root, WordFamily, derivation, declension ve CEFR bilgileri kopyalanır', () => {
    const text = buildText(
      {
        id: 'L-TEST-MORPH',
        word: 'унэ',
        dialect: 'COMMON',
        tr: 'ev',
        rootIds: ['R-UNE'],
        wordFamilyId: 'WF-UNE',
        conceptId: 'HOUSE',
        derivation: { components: ['унэ'], note: 'temel isim' },
      },
      {
        conceptLabelTr: 'Ev',
        hierarchy: {
          hypernyms: [{ conceptId: 'BUILDING', label: 'Yapı' }],
          hyponyms: [{ conceptId: 'COTTAGE', label: 'Kulübe' }],
        },
        cefrBadges: [{ level: 'A1', cefrId: 'HOME' }],
        familyInfo: {
          id: 'WF-UNE',
          rootForm: 'ун',
          members: [{ id: 'L-UNE-1', form: 'унэшхуэ', literalMeaning: 'büyük ev' }],
        },
        declension: [
          {
            caseNameCircassian: 'Именительный',
            caseNameTr: 'Yalın',
            singularDefinite: 'унэр',
            pluralDefinite: 'унэхэр',
          },
        ],
      },
    );
    expect(text).toContain('Kavram: Ev (HOUSE)');
    expect(text).toContain('Üst Kavramlar: Yapı (BUILDING)');
    expect(text).toContain('Alt Kavramlar: Kulübe (COTTAGE)');
    expect(text).toContain('Dil Öğrenme Düzeyi (CEFR): A1');
    expect(text).toContain('Kök: ун (R-UNE)');
    expect(text).toContain('Sözcük Ailesi: WF-UNE');
    expect(text).toContain('унэшхуэ (büyük ev)');
    expect(text).toContain('Türetim Bileşenleri: унэ');
    expect(text).toContain('İsim Çekimi:');
    expect(text).toContain('унэр');
    expect(text).toContain('унэхэр');
  });

  it('10) Kiril (Ӏ/ӏ dahil) ve Arapça Unicode karakterleri bozulmadan korunur', () => {
    const text = buildText({
      id: 'L-TEST-UNICODE',
      word: 'щӀы',
      dialect: 'KBD',
      tr: 'toprak, yer',
      ru: 'земля, почва',
      ar: 'عين الماء، الينبوع/ البئر',
      examples: ['ЩӀыр къабзэщ.'],
    });
    expect(text).toContain('щӀы');
    expect(text).toContain('ЩӀыр къабзэщ.');
    expect(text).toContain('земля, почва');
    expect(text).toContain('عين الماء، الينبوع/ البئر');
  });

  it('11) Kare (1080×1080) paylaşım kartı mavi-lavanta gradyan ve taşmasız geometri kullanır', () => {
    const layout = computeShareCardLayout({
      id: 'L-PSYNE',
      kelime: 'псынэ',
      anlam: 'pınar, kaynak',
      boyut: 'kare',
    });
    expect(layout.width).toBe(1080);
    expect(layout.height).toBe(1080);
    expect(layout.gradientStops).toEqual(SHARE_PALETTE.gradient);
    expect(layout.card.y + layout.card.height).toBeLessThan(layout.footer.qrBoxY);
    expect(layout.content.bottomSafeY).toBeLessThan(layout.card.y + layout.card.height);
    expect(layout.footer.qrBoxY + layout.footer.qrSize).toBeLessThan(layout.height);
  });

  it('12) Story (1080×1920) paylaşım kartı genişletilmiş örnek kapasitesi ve taşmasız geometri sağlar', () => {
    const layout = computeShareCardLayout({
      id: 'L-PSYNE',
      kelime: 'псынэ',
      anlam: 'pınar, kaynak',
      boyut: 'story',
    });
    expect(layout.width).toBe(1080);
    expect(layout.height).toBe(1920);
    expect(layout.content.exampleMaxCount).toBe(3);
    expect(layout.content.meaningMaxLines).toBe(4);
    expect(layout.card.y + layout.card.height).toBeLessThan(layout.footer.qrBoxY);
    expect(layout.footer.qrBoxY + layout.footer.qrSize).toBeLessThan(layout.height);
  });

  it('13) QR URL doğrulaması: gerçek kanonik ID URL üretir, geçersiz/eksik ID QR çizmez', () => {
    expect(resolveVerifiedShareUrl({ id: 'L-PSYNE' })).toBe('https://acikmektep.com/lexeme/L-PSYNE');
    expect(resolveVerifiedShareUrl({ id: 'L-ADY-TSUAK1E' })).toBe('https://acikmektep.com/lexeme/L-ADY-TSUAK1E');
    expect(resolveVerifiedShareUrl({ id: 'DICT-psine' })).toBeNull();
    expect(resolveVerifiedShareUrl({ id: 'abaze-1' })).toBeNull();
    expect(resolveVerifiedShareUrl({})).toBeNull();
    expect(computeShareCardLayout({ kelime: 'псы', anlam: 'su' }).footer.showQr).toBe(false);
    expect(computeShareCardLayout({ id: 'L-PSYNE', kelime: 'псынэ', anlam: 'pınar' }).footer.showQr).toBe(true);
  });

  it('14) Mobil görünüm, erişilebilirlik, bildirim metni ve sahte öğe yasağı sözleşmesi korunur', () => {
    const modal = readSrc('src/components/dictionary/PaylasimGorseliModal.tsx');
    const lib = readSrc('src/lib/paylasimGorseli.ts');
    const drawer = readSrc('src/components/dictionary/KelimeDetayDrawer.tsx');
    const detail = readSrc('app/lexeme/[id]/LexemeDetailClient.tsx');

    expect(modal).toContain('role="dialog"');
    expect(modal).toContain('aria-modal="true"');
    expect(modal).toContain('aria-pressed={boyut === \'kare\'}');
    expect(modal).toContain('aria-pressed={boyut === \'story\'}');
    expect(modal).toContain('max-h-[92vh]');
    expect(modal).toContain('min-h-[44px]');
    expect(modal).not.toContain('🇨🇿');
    expect(lib).not.toContain("fillText('АП'");

    expect(drawer).toContain('Tüm sözlük bilgileri kopyalandı');
    expect(drawer).toContain('aria-label="Manuel kopyalama metni"');
    expect(drawer).toContain('copyTextWithFallback');
    expect(detail).toContain('Tüm sözlük bilgileri kopyalandı');
    expect(detail).toContain('formatLexemeFullText');
  });
});
