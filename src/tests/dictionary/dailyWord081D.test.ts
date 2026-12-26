import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  formatDailyWordSource,
  getTodayDateString,
  normalizeDailyWordDialect,
  selectDailyWord,
  selectMultipleDailyWords,
  type RawDictionaryEntry,
} from '@/utils/dailyWordEngine';

const ROOT = process.cwd();
const readSrc = (rel: string) => fs.readFileSync(path.join(ROOT, rel), 'utf-8');

const POOL: RawDictionaryEntry[] = [
  {
    id: 'L-UVYN',
    lemma: 'увын',
    translation: 'ayağa kalkmak',
    dialect: 'Kabardeyce',
    kaynak: 'ssot',
    ornekCiftleri: [{ metin: 'Увын.', ceviri: 'Ayağa kalkmak.' }],
  },
  {
    id: 'abaze-1',
    lemma: 'мафэ',
    translation: 'gün',
    dialect: 'Adigece',
    kaynak: 'abaze',
    ornekCiftleri: [{ metin: 'Мафэ дахэ.', ceviri: 'Güzel gün.' }],
  },
  {
    id: 'L-PSY',
    lemma: 'псы',
    translation: 'su',
    dialect: 'Çerkesçe',
    kaynak: 'ssot',
    ornekCiftleri: [{ metin: 'Псыр къабзэщ.', ceviri: 'Su temizdir.' }],
  },
];

describe('AG-DICT-DAILY-WORD-081D — Günün Kelimesi görsel, işlevsel ve veri doğruluğu', () => {
  it('1) Günlük seçim deterministiktir, tarih değişimini izler ve yerel takvim tarihini kullanır', () => {
    expect(getTodayDateString(new Date(2026, 11, 26, 23, 55))).toBe('2026-12-26');
    expect(getTodayDateString(new Date(2026, 11, 27, 0, 5))).toBe('2026-12-27');

    const d1a = selectDailyWord(POOL, '2026-12-26');
    const d1b = selectDailyWord(POOL, '2026-12-26');
    expect(d1a?.id).toBe(d1b?.id);

    const seenIds = new Set<string>();
    for (let day = 1; day <= 15; day++) {
      const ds = `2026-12-${String(day).padStart(2, '0')}`;
      const picked = selectDailyWord(POOL, ds);
      if (picked) seenIds.add(picked.id);
    }
    expect(seenIds.size).toBeGreaterThan(1);
    expect(selectMultipleDailyWords(POOL, 3, '2026-12-26')).toHaveLength(3);
  });

  it('2) Kanonik ADY/KBD/COMMON lehçe rozeti ve kaynak izlenebilirliği korunur', () => {
    expect(normalizeDailyWordDialect('Adigece')).toEqual({ code: 'ADY', label: 'Batı (ADY)' });
    expect(normalizeDailyWordDialect('ADY')).toEqual({ code: 'ADY', label: 'Batı (ADY)' });
    expect(normalizeDailyWordDialect('Kabardeyce')).toEqual({ code: 'KBD', label: 'Doğu (KBD)' });
    expect(normalizeDailyWordDialect('KBD')).toEqual({ code: 'KBD', label: 'Doğu (KBD)' });
    expect(normalizeDailyWordDialect('Çerkesçe')).toEqual({ code: 'COMMON', label: 'Ortak (COMMON)' });
    expect(normalizeDailyWordDialect('unknown-dialect')).toBeNull();
    expect(normalizeDailyWordDialect('')).toBeNull();

    expect(formatDailyWordSource('ssot')).toBe('Kanonik Sözlük (SSOT)');
    expect(formatDailyWordSource('abaze')).toBe('Abaze İbrahim Korpusu');
    expect(formatDailyWordSource('')).toBeNull();

    const kbdWord = selectDailyWord([POOL[0]], '2026-12-26');
    expect(kbdWord?.lehceKodu).toBe('KBD');
    expect(kbdWord?.lehce).toBe('Doğu (KBD)');
    expect(kbdWord?.kaynak).toBe('ssot');
    expect(kbdWord?.ornekCiftleri).toEqual([{ metin: 'Увын.', ceviri: 'Ayağa kalkmak.' }]);

    const adyWord = selectDailyWord([POOL[1]], '2026-12-26');
    expect(adyWord?.lehceKodu).toBe('ADY');
    expect(adyWord?.lehce).toBe('Batı (ADY)');
    expect(adyWord?.kaynak).toBe('abaze');
  });

  it('3) Kaynak hatası/boş havuzda sahte yedek sözcük, sahte ses veya sahte sayaç yoktur', () => {
    const kart = readSrc('src/components/dictionary/GununKelimesiKart.tsx');

    // Eski sahte yedek liste tamamen kaldırılmış olmalı
    expect(kart).not.toContain('СиIэшIу');
    expect(kart).not.toContain("id: 'y1'");
    expect(kart).not.toContain("id: 'y2'");
    expect(kart).not.toContain("id: 'y3'");

    // Gerçek hata & boş veri durumları
    expect(kart).toContain('role="alert"');
    expect(kart).toContain('Tekrar Dene');
    expect(kart).toContain('role="status"');
    expect(kart).toContain('Günün kelimesi verisi şu anda mevcut değil.');

    // Sahte seslendirme ve sahte görüntülenme/beğeni sayaçları yasak
    expect(kart).not.toMatch(/Volume2|<audio|12[.,]?480\+|görüntülenme/i);
  });

  it('4) Eylemler, gün değişimi, erişilebilirlik, Radix uyumu ve M3 NO-GO korunur', () => {
    const kart = readSrc('src/components/dictionary/GununKelimesiKart.tsx');

    // İşlevler
    expect(kart).toContain('kayitToggle');
    expect(kart).toContain('PaylasimGorseliModal');
    expect(kart).toContain('handleShare');
    expect(kart).toContain('Metni Paylaş');
    expect(kart).toContain('visibilitychange');
    expect(kart).toContain('msUntilNextLocalMidnight');

    // Erişilebilirlik, tasarım sistemi & Radix
    expect(kart).toContain('aria-pressed={saved}');
    expect(kart).toContain('aria-expanded={isOpen}');
    expect(kart).toContain('RadixTooltip');
    expect(kart).toContain('min-h-[44px]');
    expect(kart).toContain('rounded-[var(--ds-radius-card)]');
    expect(kart).toContain('overflow-hidden');
    expect(kart).toContain('break-words');
    expect(kart).not.toContain('morphemes_v2');
  });
});
