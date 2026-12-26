import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  SHARE_PALETTE,
  computeShareCardLayout,
  measureExampleBoxLayout,
  type PaylasimOrnekCifti,
} from '@/lib/paylasimGorseli';

function approxMeasure(text: string, font: string): number {
  const match = font.match(/(\d+(?:\.\d+)?)px/);
  const size = match ? Number(match[1]) : 20;
  return text.length * size * 0.56;
}

const THREE_EXAMPLES: PaylasimOrnekCifti[] = [
  { metin: 'Делэм зэхибзэнщ, губзыгъэм зэхихыжынщ' },
  { metin: 'Губзыгъэр зэрыпщӀэр и Ӏуэхурщ' },
  {
    metin:
      'ЦӀыхухъу губзыгъэр и щхьэгъусэм нэмыскӀэ бгъэдэтщи, я зэхуаку зэгурыӀуэ дэлъщ. Мыхьэнэншэр',
  },
];

describe('AG-DICT-SHARE-VISUAL-086 — Buz mavisi, kompakt ve taşmasız ÖRNEK KULLANIM kutusu', () => {
  it('1) Palet belirteçleri buz mavisi (%85), yarı saydam beyaz kenarlık ve mevcut pastel gradyanı korur', () => {
    expect(SHARE_PALETTE.exampleBoxFill).toBe('rgba(232, 244, 252, 0.85)');
    expect(SHARE_PALETTE.exampleBoxBorder).toBe('rgba(255, 255, 255, 0.72)');
    expect(SHARE_PALETTE.exampleAccentBar).toBe('#2F7FC1');
    expect(SHARE_PALETTE.gradient[0].color).toBe('#BFE3F7');
    expect(SHARE_PALETTE.gradient[3].color).toBe('#3E84C4');
  });

  it('2) Story (9:16), 3 örnek: üç örnek de sığar ve eski sabit 510px kutudan belirgin biçimde kısadır', () => {
    const layout = computeShareCardLayout({
      id: 'L-GUBZHYGE',
      kelime: 'губзыгъэ',
      anlam: 'akıllı, zeki, sağgörülü',
      boyut: 'story',
    });
    const measured = measureExampleBoxLayout({
      examples: THREE_EXAMPLES,
      isStory: true,
      boxWidth: layout.content.maxWidth,
      maxCount: layout.content.exampleMaxCount,
      maxBoxHeight: 700,
      measureTextWidth: approxMeasure,
    });
    expect(measured).not.toBeNull();
    expect(measured!.items.length).toBe(3);
    expect(measured!.boxHeight).toBeLessThan(510);
    expect(measured!.boxHeight).toBeLessThanOrEqual(700);
  });

  it('3) Kare (1:1), 3 örnek: üç örnek de sığar ve QR/kaynak alanını aşmaz', () => {
    const layout = computeShareCardLayout({
      id: 'L-GUBZHYGE',
      kelime: 'губзыгъэ',
      anlam: 'akıllı, zeki, sağgörülü',
      boyut: 'kare',
    });
    expect(layout.content.exampleMaxCount).toBe(3);
    const measured = measureExampleBoxLayout({
      examples: THREE_EXAMPLES,
      isStory: false,
      boxWidth: layout.content.maxWidth,
      maxCount: layout.content.exampleMaxCount,
      maxBoxHeight: 330,
      measureTextWidth: approxMeasure,
    });
    expect(measured).not.toBeNull();
    expect(measured!.items.length).toBe(3);
    expect(measured!.boxHeight).toBeLessThanOrEqual(330);
    expect(layout.card.y + layout.card.height).toBeLessThan(layout.footer.qrBoxY);
  });

  it('4) Tek örnek: kutu üç örnekli kutudan belirgin biçimde küçüktür ve alt boşluk şişmez', () => {
    const single = [{ metin: 'Уэ сыкъыумыщӀэурэ си гущӀэр мэсри.' }];
    const mSingle = measureExampleBoxLayout({
      examples: single,
      isStory: true,
      boxWidth: 816,
      maxCount: 3,
      maxBoxHeight: 700,
      measureTextWidth: approxMeasure,
    });
    const mThree = measureExampleBoxLayout({
      examples: THREE_EXAMPLES,
      isStory: true,
      boxWidth: 816,
      maxCount: 3,
      maxBoxHeight: 700,
      measureTextWidth: approxMeasure,
    });
    expect(mSingle).not.toBeNull();
    expect(mThree).not.toBeNull();
    expect(mSingle!.items.length).toBe(1);
    expect(mSingle!.boxHeight).toBeLessThan(mThree!.boxHeight - 100);
    // Kutu yüksekliği tam olarak padTop + header + gap + tek örnek + padBottom olmalı
    const expected =
      mSingle!.padTop +
      mSingle!.headerFontSize +
      mSingle!.headerBottomGap +
      mSingle!.items[0].height +
      mSingle!.padBottom;
    expect(mSingle!.boxHeight).toBe(Math.ceil(expected));
  });

  it('5) Uzun ve çok satırlı örnek: satır kaydırma korunur ve maxBoxHeight asla aşılmaz', () => {
    const longText =
      'Илъэс зыбжанэ нэхъ дэмыкӀыу ди республикэм и зыгъэпсэхупӀэ нэхъ дахэу къалъытэ паркым, цӀыхухэм я зыгъэпсэхупӀэр нэхъ дахэу зэтегъэувэнымкӀэ лэжьыгъэшхуэ зэфӀэкӀащ. '.repeat(
        4,
      );
    const measured = measureExampleBoxLayout({
      examples: [{ metin: longText, ceviri: 'Çok uzun Türkçe çeviri metni '.repeat(8) }],
      isStory: false,
      boxWidth: 844,
      maxCount: 3,
      maxBoxHeight: 240,
      measureTextWidth: approxMeasure,
    });
    expect(measured).not.toBeNull();
    expect(measured!.items.length).toBe(1);
    expect(measured!.items[0].metinLines.length).toBeGreaterThan(1);
    expect(measured!.boxHeight).toBeLessThanOrEqual(240);

    // Bölünemeyen çok uzun tek kelime de taşmamalı
    const unbroken = 'А'.repeat(160);
    const mUnbroken = measureExampleBoxLayout({
      examples: [{ metin: unbroken }],
      isStory: false,
      boxWidth: 844,
      maxCount: 3,
      maxBoxHeight: 240,
      measureTextWidth: approxMeasure,
    });
    expect(mUnbroken).not.toBeNull();
    for (const line of mUnbroken!.items[0].metinLines) {
      expect(approxMeasure(line, mUnbroken!.exFont)).toBeLessThanOrEqual(mUnbroken!.textMaxWidth + 20);
    }
  });

  it('6) Örneksiz kayıt veya yetersiz alan durumunda boş kutu oluşturulmaz (null döner)', () => {
    expect(
      measureExampleBoxLayout({
        examples: [],
        isStory: true,
        boxWidth: 816,
        maxCount: 3,
        maxBoxHeight: 700,
        measureTextWidth: approxMeasure,
      }),
    ).toBeNull();

    expect(
      measureExampleBoxLayout({
        examples: THREE_EXAMPLES,
        isStory: false,
        boxWidth: 844,
        maxCount: 3,
        maxBoxHeight: 60,
        measureTextWidth: approxMeasure,
      }),
    ).toBeNull();
  });

  it('7) Kaynak kod buz mavisi belirteçlerini, kenarlığı ve iki geçişli ölçümü kullanır', () => {
    const code = fs.readFileSync(path.join(process.cwd(), 'src/lib/paylasimGorseli.ts'), 'utf8');
    expect(code).toContain('SHARE_PALETTE.exampleBoxFill');
    expect(code).toContain('SHARE_PALETTE.exampleBoxBorder');
    expect(code).toContain('SHARE_PALETTE.exampleAccentBar');
    expect(code).toContain('measureExampleBoxLayout(');
    // Örnek kutusu bloğunda eski düz beyaz dolgu kalmamış olmalı (QR arka planı hariç)
    const exampleSection = code.slice(code.indexOf('// ÖRNEKLER:'), code.indexOf('// 5. QR + ALAN ADI'));
    expect(exampleSection).not.toContain('rgba(255, 255, 255, 0.96)');
    expect(exampleSection).toContain('ctx.stroke();');
  });
});
