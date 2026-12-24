import { describe, it, expect } from 'vitest';
import { VerbPrefixDecompiler } from '@/domain/morphology/VerbPrefixDecompiler';

describe('VerbPrefixDecompiler Fiil Önek Çözümleyici', () => {
  const decompiler = new VerbPrefixDecompiler();

  it('Ettirgenlik önekini (гъэ-) doğru ayrıştırmalıdır', () => {
    const res = decompiler.parse('гъэщӀэн');
    expect(res.prefixes).toHaveLength(1);
    expect(res.prefixes[0].type).toBe('causative');
    expect(res.prefixes[0].morpheme).toBe('гъэ');
    expect(res.stem).toBe('щӀэн');
  });

  it('Dönüşlülük (зы-) ve ettirgenlik (гъэ-) öneklerini katmanlı sökebilmelidir', () => {
    const res = decompiler.parse('зыгъэщӀэн');
    expect(res.prefixes).toHaveLength(2);
    expect(res.prefixes[0].type).toBe('reflexive');
    expect(res.prefixes[1].type).toBe('causative');
    expect(res.stem).toBe('щӀэн');
  });

  it('Şahıs ve yer/yön öneklerini doğru tanımalıdır', () => {
    const res = decompiler.parse('сыдегъэщӀэн');
    expect(res.prefixes.map(p => p.type)).toEqual(['person', 'locative', 'causative']);
    expect(res.stem).toBe('щӀэн');
  });

  it('Arkadiev (2020) inverse q̇ə- + б/з alomorfları ve Wiki -12..-2 slotlarını ayrıştırmalıdır', () => {
    const r1 = decompiler.parse('къыбдэщӀын');
    expect(r1.prefixes.map(p => p.morpheme)).toEqual(['къы', 'б', 'дэ']);
    expect(r1.stem).toBe('щӀын');

    const r2 = decompiler.parse('узтемыкӀуэф');
    expect(r2.prefixes.map(p => p.morpheme)).toEqual(['у', 'з', 'те', 'мы']);
    expect(r2.stem).toBe('кӀуэф');

    const r3 = decompiler.parse('укъызэплъащ');
    expect(r3.prefixes.map(p => p.morpheme)).toEqual(['у', 'къы', 'зэ']);
    expect(r3.stem).toBe('плъащ');
  });

  it('M1A: ире-, ири- ve uzun bileşik зэ* öneklerini doğru etiketler ve sıralar', () => {
    const ire = decompiler.parse('ирехъу');
    expect(ire.prefixes.map(p => ({ type: p.type, morpheme: p.morpheme }))).toEqual([
      { type: 'prefix', morpheme: 'ире' },
    ]);
    expect(ire.stem).toBe('хъу');

    const iri = decompiler.parse('ирикӀуэн');
    expect(iri.prefixes.map(p => ({ type: p.type, morpheme: p.morpheme }))).toEqual([
      { type: 'directional', morpheme: 'и' },
      { type: 'applicative', morpheme: 'ри' },
    ]);
    expect(iri.prefixes[0].type).not.toBe('person');
    expect(iri.stem).toBe('кӀуэн');

    const person3 = decompiler.parse('ищӀащ');
    expect(person3.prefixes.map(p => ({ type: p.type, morpheme: p.morpheme }))).toEqual([
      { type: 'person', morpheme: 'и' },
    ]);
    expect(person3.stem).toBe('щӀащ');

    const zepq = decompiler.parse('зэпкъырыкӀын');
    expect(zepq.prefixes.map(p => ({ type: p.type, morpheme: p.morpheme }))).toEqual([
      { type: 'locative', morpheme: 'зэпкъыры' },
    ]);
    expect(zepq.stem).toBe('кӀын');

    const zeku = decompiler.parse('зэкӀуэцӀыхьэн');
    expect(zeku.prefixes.map(p => ({ type: p.type, morpheme: p.morpheme }))).toEqual([
      { type: 'locative', morpheme: 'зэкӀуэцӀы' },
    ]);
    expect(zeku.stem).toBe('хьэн');

    const zebg = decompiler.parse('зэбгырыкӀын');
    expect(zebg.prefixes.map(p => ({ type: p.type, morpheme: p.morpheme }))).toEqual([
      { type: 'locative', morpheme: 'зэбгыры' },
    ]);
    expect(zebg.stem).toBe('кӀын');

    const zepqCaus = decompiler.parse('зэпкъырыгъэкӀын');
    expect(zepqCaus.prefixes.map(p => ({ type: p.type, morpheme: p.morpheme }))).toEqual([
      { type: 'locative', morpheme: 'зэпкъыры' },
      { type: 'causative', morpheme: 'гъэ' },
    ]);
    expect(zepqCaus.stem).toBe('кӀын');
  });

  it('M1A regresyon kapanışı: зы- dönüşlülük sonrası bileşik зэ* öneklerini tanır', () => {
    const r1 = decompiler.parse('зызэкӀуэцӀыгъэнэн');
    expect(r1.prefixes.map(p => ({ type: p.type, morpheme: p.morpheme }))).toEqual([
      { type: 'reflexive', morpheme: 'зы' },
      { type: 'locative', morpheme: 'зэкӀуэцӀы' },
      { type: 'causative', morpheme: 'гъэ' },
    ]);
    expect(r1.stem).toBe('нэн');

    const r2 = decompiler.parse('зызэкӀуэцӀыгъэпщхьэн');
    expect(r2.prefixes.map(p => ({ type: p.type, morpheme: p.morpheme }))).toEqual([
      { type: 'reflexive', morpheme: 'зы' },
      { type: 'locative', morpheme: 'зэкӀуэцӀы' },
      { type: 'causative', morpheme: 'гъэ' },
    ]);
    expect(r2.stem).toBe('пщхьэн');

    const r3 = decompiler.parse('зызэкӀуэцӀыхын');
    expect(r3.prefixes.map(p => ({ type: p.type, morpheme: p.morpheme }))).toEqual([
      { type: 'reflexive', morpheme: 'зы' },
      { type: 'locative', morpheme: 'зэкӀуэцӀы' },
    ]);
    expect(r3.stem).toBe('хын');
  });
});