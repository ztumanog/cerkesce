'use client';

import { createContext, useContext, useEffect, useState } from 'react';

type FontSize = 'sm' | 'md' | 'lg' | 'xl';
type LineHeight = 'tight' | 'normal' | 'loose';
type LetterSpacing = 'normal' | 'wide';
type Contrast = 'normal' | 'high';
type ColorBlindMode = 'off' | 'on';

interface Tercih {
  font: FontSize;
  line: LineHeight;
  letter: LetterSpacing;
  contrast: Contrast;
  colorBlind: ColorBlindMode;
  setFont: (f: FontSize) => void;
  setLine: (l: LineHeight) => void;
  setLetter: (l: LetterSpacing) => void;
  setContrast: (c: Contrast) => void;
  setColorBlind: (c: ColorBlindMode) => void;
}

const Ctx = createContext<Tercih | null>(null);

export function TercihProvider({ children }: { children: React.ReactNode }) {
  const [font, setFont] = useState<FontSize>('md');
  const [line, setLine] = useState<LineHeight>('normal');
  const [letter, setLetter] = useState<LetterSpacing>('normal');
  const [contrast, setContrast] = useState<Contrast>('normal');
  const [colorBlind, setColorBlind] = useState<ColorBlindMode>('off');
  const [hydrated, setHydrated] = useState(false);

  // localStorage'dan oku
  useEffect(() => {
    const saved = localStorage.getItem('cerkesce-tercih');
    if (saved) {
      try {
        const p = JSON.parse(saved);
        setFont(p.font ?? 'md');
        setLine(p.line ?? 'normal');
        setLetter(p.letter ?? 'normal');
        setContrast(p.contrast ?? 'normal');
        setColorBlind(p.colorBlind === 'on' ? 'on' : 'off');
      } catch (e) {
        console.error('Tercih okunamadı:', e);
      }
    }
    setHydrated(true);
  }, []);

  // html attribute'larını güncelle ve kaydet (ilk okuma tamamlanana kadar varsayılanları yazma)
  useEffect(() => {
    if (!hydrated) return;
    document.documentElement.dataset.font = font;
    document.documentElement.dataset.line = line;
    document.documentElement.dataset.letter = letter;
    document.documentElement.dataset.contrast = contrast;
    document.documentElement.dataset.cvd = colorBlind;
    localStorage.setItem(
      'cerkesce-tercih',
      JSON.stringify({ font, line, letter, contrast, colorBlind })
    );
  }, [font, line, letter, contrast, colorBlind, hydrated]);

  return (
    <Ctx.Provider
      value={{
        font,
        line,
        letter,
        contrast,
        colorBlind,
        setFont,
        setLine,
        setLetter,
        setContrast,
        setColorBlind,
      }}
    >
      {children}
    </Ctx.Provider>
  );
}

export const useTercih = () => {
  const c = useContext(Ctx);
  if (!c) throw new Error('useTercih, TercihProvider içinde kullanılmalı');
  return c;
};