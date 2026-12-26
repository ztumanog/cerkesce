/**
 * @file src/lib/paylasimGorseli.ts
 * @description Canvas API ile kelime kartı görseli oluşturur.
 *              ADR-P4-007: Logo + Tarih + QR kod eklendi.
 *              AG-DICT-SHARE-COPY-084: Mavi-lavanta gradyan, Çerkes motifleri,
 *              taşmasız dinamik Kare/Story düzeni ve doğrulanmış QR bağlantısı.
 */

import { Capacitor } from '@capacitor/core';
import { Filesystem, Directory } from '@capacitor/filesystem';
import QRCode from 'qrcode';

export interface PaylasimOrnekCifti {
  metin: string;
  ceviri?: string | null;
  kaynak?: string | null;
}

export interface PaylasimGorseliOptions {
  id?: string;
  url?: string;
  baslik?: string;
  cerkesce?: string;
  kaynak?: string | null;
  kaynaklar?: string[];
  kelime: string;
  anlam: string;
  ornekler?: string[];
  ornekCiftleri?: PaylasimOrnekCifti[];
  lehce?: string;
  boyut?: 'kare' | 'story';
  tarih?: string;
}

export interface ShareCardLayout {
  boyut: 'kare' | 'story';
  width: number;
  height: number;
  gradientStops: ReadonlyArray<{ offset: number; color: string }>;
  card: { x: number; y: number; width: number; height: number; radius: number };
  header: { logoSize: number; logoX: number; logoY: number; titleX: number; dateX: number };
  content: {
    innerPaddingX: number;
    maxWidth: number;
    meaningMaxLines: number;
    exampleMaxCount: number;
    bottomSafeY: number;
  };
  footer: {
    qrSize: number;
    qrBoxY: number;
    urlY: number;
    showQr: boolean;
    verifiedUrl: string | null;
  };
}

const DEFAULT_SITE_ORIGIN = 'https://acikmektep.com';
const CANONICAL_LEXEME_ID_RE = /^(?:L-|ADY-|KBD-|LEX-)[A-Za-z0-9._-]+$/i;
const INVALID_YEAR_PAREN_RE = /\s*\((?:0+|unknown|—|-)\)\s*/gi;

export const SHARE_PALETTE = {
  gradient: [
    { offset: 0, color: '#3B5BDB' },
    { offset: 0.35, color: '#5C6CE5' },
    { offset: 0.72, color: '#867CF0' },
    { offset: 1, color: '#B1A5FA' },
  ],
  cardFill: 'rgba(255, 255, 255, 0.94)',
  cardBorder: 'rgba(255, 255, 255, 0.65)',
  motifStroke: 'rgba(255, 255, 255, 0.16)',
  inkPrimary: '#1E1B4B',
  inkSecondary: '#312E81',
  inkMuted: '#4F4B7A',
  accentBadgeBg: '#EEF2FF',
  accentBadgeBorder: '#C7D2FE',
  accentBadgeText: '#3730A3',
  qrDark: '#312E81',
  qrLight: '#FFFFFF',
} as const;

const BOYUTLAR = {
  kare: { width: 1080, height: 1080 },
  story: { width: 1080, height: 1920 },
} as const;

/* ═══════════════════ YARDIMCILAR ═══════════════════ */

export function cleanHtml(html: string): string {
  if (!html) return '';

  let text = String(html);
  for (let i = 0; i < 2; i++) {
    text = text.replace(/&lt;.*?&gt;/gi, ' ');
    text = text.replace(/<[^>]+>/g, ' ');
    text = text
      .replace(/&nbsp;/gi, ' ')
      .replace(/&amp;/gi, '&')
      .replace(/&lt;/gi, '<')
      .replace(/&gt;/gi, '>')
      .replace(/&quot;/gi, '"')
      .replace(/&#39;/gi, "'");
  }
  return text.replace(/\s+/g, ' ').trim();
}

export function isValidYear(year: unknown): boolean {
  if (year === null || year === undefined) return false;
  const raw = String(year).trim();
  if (!/^\d{4}$/.test(raw)) return false;
  if (/^0+$/.test(raw)) return false;
  const n = Number(raw);
  return n >= 1800 && n <= 2100;
}

export function stripInvalidYearLabels(text: string): string {
  if (!text) return '';
  return text.replace(INVALID_YEAR_PAREN_RE, ' ').replace(/\s+/g, ' ').trim();
}

function getBaseOrigin(originOverride?: string): string {
  if (originOverride) {
    try {
      const parsed = new URL(originOverride);
      if (parsed.protocol === 'https:' && parsed.hostname !== 'localhost' && parsed.hostname !== '127.0.0.1') {
        return parsed.origin;
      }
    } catch {
      // yoksay
    }
  }
  const envUrl =
    typeof process !== 'undefined' && process.env
      ? process.env.NEXT_PUBLIC_SITE_URL
      : undefined;
  if (envUrl) {
    try {
      const parsed = new URL(envUrl);
      if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
        return parsed.origin;
      }
    } catch {
      // yoksay
    }
  }
  return DEFAULT_SITE_ORIGIN;
}

/**
 * Yalnızca doğrulanmış bir sözcük detay URL'si döndürür.
 * ID yoksa veya gezilebilir kanonik Lexeme ID değilse `null` döner (QR çizilmez).
 */
export function resolveVerifiedShareUrl(
  options: { id?: string; url?: string },
  origin?: string,
): string | null {
  if (typeof options.url === 'string' && options.url.trim()) {
    try {
      const u = new URL(options.url.trim());
      if (u.protocol === 'https:' || u.protocol === 'http:') {
        return u.toString();
      }
    } catch {
      return null;
    }
  }

  const rawId = typeof options.id === 'string' ? options.id.trim() : '';
  if (!rawId || rawId.toUpperCase().startsWith('DICT-')) return null;
  if (!CANONICAL_LEXEME_ID_RE.test(rawId)) return null;

  return `${getBaseOrigin(origin)}/lexeme/${encodeURIComponent(rawId)}`;
}

/**
 * Kare (1080×1080) ve Story (1080×1920) için taşmasız deterministik düzen üretir.
 */
export function computeShareCardLayout(options: PaylasimGorseliOptions): ShareCardLayout {
  const boyut = options.boyut === 'story' ? 'story' : 'kare';
  const { width, height } = BOYUTLAR[boyut];
  const isStory = boyut === 'story';
  const verifiedUrl = resolveVerifiedShareUrl({ id: options.id, url: options.url });

  const sideMargin = isStory ? 68 : 60;
  const headerLogoSize = isStory ? 78 : 68;
  const headerLogoY = isStory ? 90 : 54;
  const cardY = isStory ? 236 : 160;
  const footerHeight = isStory ? 280 : 210;
  const cardHeight = height - cardY - footerHeight;
  const innerPaddingX = isStory ? 64 : 58;
  const qrSize = isStory ? 168 : 132;
  const qrBoxY = height - footerHeight + (isStory ? 44 : 26);

  return {
    boyut,
    width,
    height,
    gradientStops: SHARE_PALETTE.gradient,
    card: {
      x: sideMargin,
      y: cardY,
      width: width - sideMargin * 2,
      height: cardHeight,
      radius: isStory ? 40 : 34,
    },
    header: {
      logoSize: headerLogoSize,
      logoX: sideMargin,
      logoY: headerLogoY,
      titleX: sideMargin + headerLogoSize + 18,
      dateX: width - sideMargin,
    },
    content: {
      innerPaddingX,
      maxWidth: width - sideMargin * 2 - innerPaddingX * 2,
      meaningMaxLines: isStory ? 4 : 3,
      exampleMaxCount: isStory ? 3 : 2,
      bottomSafeY: cardY + cardHeight - (isStory ? 56 : 42),
    },
    footer: {
      qrSize,
      qrBoxY,
      urlY: height - (isStory ? 48 : 34),
      showQr: Boolean(verifiedUrl),
      verifiedUrl,
    },
  };
}

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  maxLines?: number,
): string[] {
  const words = text.split(/\s+/).filter(Boolean);
  if (words.length === 0) return [];
  const lines: string[] = [];
  let currentLine = '';

  for (const word of words) {
    const testLine = currentLine ? `${currentLine} ${word}` : word;
    if (ctx.measureText(testLine).width > maxWidth && currentLine) {
      lines.push(currentLine);
      currentLine = word;
      if (maxLines && lines.length >= maxLines) {
        break;
      }
    } else {
      currentLine = testLine;
    }
  }

  if (currentLine && (!maxLines || lines.length < maxLines)) {
    lines.push(currentLine);
  } else if (maxLines && lines.length === maxLines && currentLine) {
    const lastIdx = lines.length - 1;
    let last = lines[lastIdx];
    while (last.length > 3 && ctx.measureText(`${last}…`).width > maxWidth) {
      last = last.slice(0, -1).trimEnd();
    }
    if (!last.endsWith('…')) lines[lastIdx] = `${last}…`;
  }

  return lines;
}

function drawCircassianMotifBand(
  ctx: CanvasRenderingContext2D,
  y: number,
  width: number,
  step: number,
  radius: number,
) {
  ctx.save();
  ctx.strokeStyle = SHARE_PALETTE.motifStroke;
  ctx.lineWidth = 2;
  for (let x = step / 2; x < width; x += step) {
    ctx.beginPath();
    ctx.moveTo(x, y - radius);
    ctx.lineTo(x + radius, y);
    ctx.lineTo(x, y + radius);
    ctx.lineTo(x - radius, y);
    ctx.closePath();
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(x, y - radius * 0.45);
    ctx.lineTo(x + radius * 0.45, y);
    ctx.lineTo(x, y + radius * 0.45);
    ctx.lineTo(x - radius * 0.45, y);
    ctx.closePath();
    ctx.fillStyle = 'rgba(255, 255, 255, 0.08)';
    ctx.fill();
  }
  ctx.restore();
}

function drawCornerMedallion(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  r: number,
) {
  ctx.save();
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.14)';
  ctx.lineWidth = 2;
  for (const scale of [1, 0.68, 0.38]) {
    const s = r * scale;
    ctx.beginPath();
    ctx.moveTo(cx, cy - s);
    ctx.lineTo(cx + s, cy);
    ctx.lineTo(cx, cy + s);
    ctx.lineTo(cx - s, cy);
    ctx.closePath();
    ctx.stroke();
  }
  ctx.restore();
}

function yukleResim(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

async function loadBrandLogo(): Promise<HTMLImageElement | null> {
  for (const src of ['/icons/icon-192.png', '/icons/favicon.svg']) {
    try {
      return await yukleResim(src);
    } catch {
      // sonraki gerçek proje logosunu dene
    }
  }
  return null;
}

function resolveExamplePairs(options: PaylasimGorseliOptions): PaylasimOrnekCifti[] {
  if (Array.isArray(options.ornekCiftleri) && options.ornekCiftleri.length > 0) {
    return options.ornekCiftleri
      .map((item) => ({
        metin: cleanHtml(item.metin),
        ceviri: item.ceviri ? cleanHtml(item.ceviri) : null,
        kaynak: item.kaynak ? stripInvalidYearLabels(cleanHtml(item.kaynak)) : null,
      }))
      .filter((item) => item.metin.length > 0);
  }
  if (Array.isArray(options.ornekler) && options.ornekler.length > 0) {
    return options.ornekler
      .map((raw) => ({ metin: cleanHtml(raw), ceviri: null, kaynak: null }))
      .filter((item) => item.metin.length > 0);
  }
  return [];
}

function resolvePrimarySourceLabel(options: PaylasimGorseliOptions): string | null {
  if (options.kaynak) {
    const cleaned = stripInvalidYearLabels(cleanHtml(options.kaynak));
    if (cleaned) return cleaned;
  }
  if (Array.isArray(options.kaynaklar)) {
    const unique = Array.from(
      new Set(
        options.kaynaklar
          .map((s) => stripInvalidYearLabels(cleanHtml(s)))
          .filter(Boolean),
      ),
    );
    if (unique.length > 0) {
      return unique.length === 1 ? unique[0] : `${unique[0]} +${unique.length - 1} kaynak`;
    }
  }
  return null;
}

/**
 * Canvas ile mavi-lavanta Çerkes motifli paylaşım görseli oluşturur.
 */
export async function olusturPaylasimGorseli(
  options: PaylasimGorseliOptions,
): Promise<Blob> {
  const layout = computeShareCardLayout(options);
  const isStory = layout.boyut === 'story';
  const { width, height } = layout;

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas 2D context oluşturulamadı');

  // ═══ 1. MAVİ-LAVANTA GRADYAN ARKA PLAN ═══
  const gradient = ctx.createLinearGradient(0, 0, width * 0.45, height);
  for (const stop of layout.gradientStops) {
    gradient.addColorStop(stop.offset, stop.color);
  }
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, width, height);

  // Yumuşak radyal ışık parıltısı
  const glow = ctx.createRadialGradient(
    width * 0.8,
    height * 0.14,
    30,
    width * 0.8,
    height * 0.14,
    width * 0.62,
  );
  glow.addColorStop(0, 'rgba(255, 255, 255, 0.22)');
  glow.addColorStop(1, 'rgba(255, 255, 255, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, width, height);

  // ═══ 2. ÇERKES GEOMETRİK MOTİFLERİ (Kart dışındaki kenarlarda, metni örtmez) ═══
  drawCornerMedallion(ctx, width - 85, 110, isStory ? 160 : 120);
  drawCornerMedallion(ctx, 90, height - 110, isStory ? 185 : 130);
  drawCircassianMotifBand(ctx, isStory ? 204 : 136, width, 64, 12);
  drawCircassianMotifBand(ctx, layout.card.y + layout.card.height + (isStory ? 22 : 14), width, 64, 12);

  // ═══ 3. ÜST ÇUBUK: GERÇEK LOGO + MARKA + TARİH ═══
  const logo = await loadBrandLogo();
  const logoMidY = layout.header.logoY + layout.header.logoSize / 2;
  if (logo) {
    ctx.save();
    ctx.beginPath();
    ctx.arc(
      layout.header.logoX + layout.header.logoSize / 2,
      logoMidY,
      layout.header.logoSize / 2,
      0,
      Math.PI * 2,
    );
    ctx.closePath();
    ctx.clip();
    ctx.drawImage(
      logo,
      layout.header.logoX,
      layout.header.logoY,
      layout.header.logoSize,
      layout.header.logoSize,
    );
    ctx.restore();
    ctx.beginPath();
    ctx.arc(
      layout.header.logoX + layout.header.logoSize / 2,
      logoMidY,
      layout.header.logoSize / 2 + 2,
      0,
      Math.PI * 2,
    );
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.55)';
    ctx.lineWidth = 3;
    ctx.stroke();
  }

  const brandTextX = logo ? layout.header.titleX : layout.card.x;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#FFFFFF';
  ctx.font = `700 ${isStory ? 30 : 27}px system-ui, -apple-system, "Segoe UI", sans-serif`;
  ctx.fillText('Çerkesçe Sözlük', brandTextX, logoMidY - 12);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
  ctx.font = `500 ${isStory ? 20 : 18}px system-ui, -apple-system, "Segoe UI", sans-serif`;
  ctx.fillText('ve Dil Korpusu', brandTextX, logoMidY + 16);

  const tarihStr =
    options.tarih ||
    new Date().toLocaleDateString('tr-TR', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
    });
  ctx.textAlign = 'right';
  ctx.fillStyle = 'rgba(255, 255, 255, 0.88)';
  ctx.font = `600 ${isStory ? 24 : 21}px system-ui, -apple-system, "Segoe UI", sans-serif`;
  ctx.fillText(cleanHtml(tarihStr), layout.header.dateX, logoMidY);

  // ═══ 4. MERKEZİ BUZLU BEYAZ KART (Dinamik akış — çakışma/taşma yok) ═══
  const { card, content } = layout;
  ctx.save();
  ctx.shadowColor = 'rgba(30, 27, 75, 0.24)';
  ctx.shadowBlur = 42;
  ctx.shadowOffsetY = 18;
  ctx.fillStyle = SHARE_PALETTE.cardFill;
  ctx.beginPath();
  ctx.roundRect(card.x, card.y, card.width, card.height, card.radius);
  ctx.fill();
  ctx.restore();

  ctx.strokeStyle = SHARE_PALETTE.cardBorder;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(card.x, card.y, card.width, card.height, card.radius);
  ctx.stroke();

  let cursorY = card.y + (isStory ? 74 : 56);
  const centerX = width / 2;
  const leftX = card.x + content.innerPaddingX;

  // Başlık + lehçe rozeti
  const kickerText = cleanHtml(options.baslik || 'GÜNÜN KELİMESİ').toUpperCase();
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = SHARE_PALETTE.accentBadgeText;
  ctx.font = `700 ${isStory ? 23 : 20}px system-ui, -apple-system, "Segoe UI", sans-serif`;
  ctx.fillText(kickerText, leftX, cursorY);

  if (options.lehce && cleanHtml(options.lehce)) {
    const lehceText = cleanHtml(options.lehce);
    ctx.font = `700 ${isStory ? 22 : 19}px system-ui, -apple-system, "Segoe UI", sans-serif`;
    const badgeW = Math.min(ctx.measureText(lehceText).width + 34, content.maxWidth * 0.48);
    const badgeH = isStory ? 44 : 38;
    const badgeX = card.x + card.width - content.innerPaddingX - badgeW;
    const badgeY = cursorY - badgeH / 2;

    ctx.fillStyle = SHARE_PALETTE.accentBadgeBg;
    ctx.strokeStyle = SHARE_PALETTE.accentBadgeBorder;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(badgeX, badgeY, badgeW, badgeH, badgeH / 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = SHARE_PALETTE.accentBadgeText;
    ctx.textAlign = 'center';
    ctx.fillText(lehceText, badgeX + badgeW / 2, cursorY + 1, badgeW - 20);
  }

  cursorY += isStory ? 60 : 44;

  // İnce mor ayraç
  ctx.strokeStyle = 'rgba(79, 70, 229, 0.16)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(leftX, cursorY);
  ctx.lineTo(card.x + card.width - content.innerPaddingX, cursorY);
  ctx.stroke();

  cursorY += isStory ? 84 : 64;

  // Büyük ve okunaklı Kiril sözcük (otomatik boyutlandırma)
  const wordText = cleanHtml(options.kelime) || '—';
  let wordFontSize = isStory ? 104 : 88;
  while (wordFontSize > 50) {
    ctx.font = `800 ${wordFontSize}px Georgia, "Times New Roman", serif`;
    if (ctx.measureText(wordText).width <= content.maxWidth) break;
    wordFontSize -= 6;
  }
  const wordLines = wrapText(ctx, wordText, content.maxWidth, 2);
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = SHARE_PALETTE.inkPrimary;
  for (let i = 0; i < wordLines.length; i++) {
    ctx.fillText(wordLines[i], centerX, cursorY);
    cursorY += wordFontSize * 1.12;
  }

  cursorY += isStory ? 28 : 16;

  // Türkçe anlam
  const meaningText = cleanHtml(options.anlam);
  if (meaningText) {
    const meaningFontSize = isStory ? 44 : 36;
    ctx.font = `600 ${meaningFontSize}px system-ui, -apple-system, "Segoe UI", sans-serif`;
    ctx.fillStyle = SHARE_PALETTE.inkSecondary;
    const meaningLines = wrapText(ctx, meaningText, content.maxWidth, content.meaningMaxLines);
    for (const line of meaningLines) {
      if (cursorY + meaningFontSize > content.bottomSafeY) break;
      ctx.fillText(line, centerX, cursorY);
      cursorY += meaningFontSize * 1.28;
    }
  }

  // Kaynaklı örnek cümle(ler) ve Türkçe çeviri
  const examples = resolveExamplePairs(options);
  const primarySource = resolvePrimarySourceLabel(options);
  const minExampleRoom = isStory ? 150 : 120;

  if (examples.length > 0 && cursorY + minExampleRoom < content.bottomSafeY) {
    cursorY += isStory ? 34 : 20;

    // İnce dekoratif ayraç
    ctx.strokeStyle = 'rgba(79, 70, 229, 0.2)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(centerX - 110, cursorY);
    ctx.lineTo(centerX + 110, cursorY);
    ctx.stroke();

    cursorY += isStory ? 44 : 32;

    const exBoxPadX = 28;
    const exMaxW = content.maxWidth - exBoxPadX * 2;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';

    const labelFont = `700 ${isStory ? 21 : 18}px system-ui, -apple-system, "Segoe UI", sans-serif`;
    ctx.font = labelFont;
    ctx.fillStyle = SHARE_PALETTE.accentBadgeText;
    ctx.fillText('ÖRNEK KULLANIM', leftX + exBoxPadX, cursorY);
    cursorY += isStory ? 40 : 32;

    const limit = content.exampleMaxCount;
    for (let i = 0; i < Math.min(examples.length, limit); i++) {
      const ex = examples[i];
      const exFont = isStory ? 30 : 24;
      const trFont = isStory ? 25 : 21;
      const maxExLines = isStory ? 3 : 2;
      const barStartY = cursorY;

      ctx.font = `600 ${exFont}px Georgia, "Times New Roman", serif`;
      const metinLines = wrapText(ctx, ex.metin, exMaxW, maxExLines);
      const estHeight =
        metinLines.length * exFont * 1.3 +
        (ex.ceviri ? Math.min(2, 2) * trFont * 1.25 + 6 : 0) +
        (ex.kaynak ? 26 : 0);

      if (cursorY + estHeight > content.bottomSafeY - (primarySource ? 38 : 0)) {
        break;
      }

      ctx.fillStyle = SHARE_PALETTE.inkPrimary;
      for (const ln of metinLines) {
        ctx.fillText(ln, leftX + exBoxPadX, cursorY);
        cursorY += exFont * 1.3;
      }

      if (ex.ceviri) {
        ctx.font = `italic 500 ${trFont}px system-ui, -apple-system, "Segoe UI", sans-serif`;
        ctx.fillStyle = SHARE_PALETTE.inkMuted;
        const trLines = wrapText(ctx, ex.ceviri, exMaxW, 2);
        for (const ln of trLines) {
          if (cursorY + trFont > content.bottomSafeY - (primarySource ? 34 : 0)) break;
          ctx.fillText(ln, leftX + exBoxPadX, cursorY);
          cursorY += trFont * 1.28;
        }
      }

      if (ex.kaynak) {
        ctx.font = `500 ${isStory ? 19 : 17}px system-ui, -apple-system, "Segoe UI", sans-serif`;
        ctx.fillStyle = SHARE_PALETTE.accentBadgeText;
        ctx.fillText(`— ${ex.kaynak}`, leftX + exBoxPadX, cursorY + 2, exMaxW);
        cursorY += 28;
      }

      // Sol aksan çubuğu
      ctx.fillStyle = '#6366F1';
      ctx.fillRect(leftX + 4, barStartY + 4, 6, Math.max(24, cursorY - barStartY - 10));

      cursorY += isStory ? 28 : 18;
    }
  }

  // Kart alt satırında kaynak adı (varsa ve yer kalmışsa)
  if (primarySource && cursorY <= content.bottomSafeY) {
    ctx.textAlign = 'center';
    ctx.textBaseline = 'bottom';
    ctx.fillStyle = SHARE_PALETTE.inkMuted;
    ctx.font = `500 ${isStory ? 22 : 19}px system-ui, -apple-system, "Segoe UI", sans-serif`;
    const srcText = `Kaynak: ${primarySource}`;
    ctx.fillText(srcText, centerX, card.y + card.height - (isStory ? 34 : 26), content.maxWidth);
  }

  // ═══ 5. ALT BÖLÜM: DOĞRULANMIŞ QR KOD (yalnızca gerçek URL varsa) & ALAN ADI ═══
  if (layout.footer.showQr && layout.footer.verifiedUrl) {
    try {
      const qrDataUrl = await QRCode.toDataURL(layout.footer.verifiedUrl, {
        width: layout.footer.qrSize * 2,
        margin: 1,
        color: {
          dark: SHARE_PALETTE.qrDark,
          light: SHARE_PALETTE.qrLight,
        },
      });
      const qrImg = await yukleResim(qrDataUrl);
      const qrX = layout.card.x + layout.card.width - layout.footer.qrSize - 16;
      const qrY = layout.footer.qrBoxY;

      ctx.fillStyle = 'rgba(255, 255, 255, 0.96)';
      ctx.beginPath();
      ctx.roundRect(qrX - 10, qrY - 10, layout.footer.qrSize + 20, layout.footer.qrSize + 20, 16);
      ctx.fill();
      ctx.drawImage(qrImg, qrX, qrY, layout.footer.qrSize, layout.footer.qrSize);

      // QR yanında gerçek yönlendirme metni
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#FFFFFF';
      ctx.font = `700 ${isStory ? 28 : 24}px system-ui, -apple-system, "Segoe UI", sans-serif`;
      ctx.fillText('acikmektep.com', layout.card.x + 8, qrY + layout.footer.qrSize * 0.36);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.86)';
      ctx.font = `500 ${isStory ? 21 : 18}px system-ui, -apple-system, "Segoe UI", sans-serif`;
      ctx.fillText(
        'Madde sayfasını açmak için QR kodu okutun',
        layout.card.x + 8,
        qrY + layout.footer.qrSize * 0.68,
        layout.card.width - layout.footer.qrSize - 56,
      );
    } catch (err) {
      console.warn('QR kod oluşturulamadı:', err);
    }
  } else {
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#FFFFFF';
    ctx.font = `700 ${isStory ? 28 : 24}px system-ui, -apple-system, "Segoe UI", sans-serif`;
    ctx.fillText('acikmektep.com · Çerkesçe Sözlük ve Dil Korpusu', centerX, layout.footer.urlY - (isStory ? 70 : 54));
  }

  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (blob) resolve(blob);
      else reject(new Error('Blob oluşturulamadı'));
    }, 'image/png');
  });
}

/**
 * Blob'u indir — Android/iOS'ta Filesystem API, web'de <a download> kullanır.
 */
export async function indirBlob(blob: Blob, dosyaAdi: string): Promise<void> {
  if (Capacitor.isNativePlatform()) {
    try {
      const base64 = await blobToBase64(blob);
      const base64Data = base64.split(',')[1];

      await Filesystem.writeFile({
        path: dosyaAdi,
        data: base64Data,
        directory: Directory.Documents,
        recursive: true,
      });

      return;
    } catch (err) {
      console.error('Filesystem yazma hatası:', err);
      throw err;
    }
  }

  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = dosyaAdi;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

function blobToBase64(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
}
