import { describe, it, expect } from 'vitest';
import { InflectionHandler } from '@/domain/linguistic/InflectionHandler';
import rootsData from '../../../../public/data/linguistic/roots.json';
import morphemesData from '../../../../public/data/linguistic/morphemes.json';

describe('InflectionHandler - лъэӀуэн', () => {
  const handler = new InflectionHandler(rootsData as any, morphemesData as any);

  it('лъэӀуэн fiilini şimdiki zamanda çekmeli', () => {
    const res = handler.inflectVerbStem('лъэӀуэн', 'present', 'kabardian', false);
    console.log('Şimdiki:', res.form);
    expect(res.form).toBeTruthy();
  });

  it('лъэӀуэн fiilini geçmiş zamanda çekmeli', () => {
    const res = handler.inflectVerbStem('лъэӀуэн', 'past', 'kabardian', false);
    console.log('Geçmiş:', res.form);
    expect(res.form).toBeTruthy();
  });

  it('лъэӀуэн fiilini gelecek zamanda çekmeli', () => {
    const res = handler.inflectVerbStem('лъэӀуэн', 'future', 'kabardian', false);
    console.log('Gelecek:', res.form);
    expect(res.form).toBeTruthy();
  });

  it('лъэӀуэн fiilini olumsuz şimdiki zamanda çekmeli', () => {
    const res = handler.inflectVerbStem('лъэӀуэн', 'present', 'kabardian', true);
    console.log('Olumsuz şimdiki:', res.form);
    expect(res.form).toBeTruthy();
  });
});