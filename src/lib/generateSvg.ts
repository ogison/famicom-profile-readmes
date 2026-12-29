/**
 * Typing-style SVG generation library
 * GitHub README compatible (uses SMIL/CSS animations, no JS)
 */

import { PRESS_START_2P_FONT_BASE64 } from './fontData';
import { getLetterWidth, isProportional } from './fontWidths';
import { glyphPath, hasGlyph } from './quest/pixel';

export interface SvgOptions {
  /** Display text (comma-separated for multi-line support) */
  text: string;
  /** Font size (px) */
  fontSize: number;
  /** SVG width (px) */
  width: number;
  /** SVG height (px) */
  height: number;
  /** Text color (HEX without #) */
  color: string;
  /** Background color (HEX without #) */
  bg: string;
  /** Animation speed (1=slow, 5=fast) */
  speed: number;
  /** Font family */
  font: string;
}

/** Default settings */
export const defaultOptions: SvgOptions = {
  text: 'Hello World',
  fontSize: 20,
  width: 400,
  height: 50,
  color: '00FF00',
  bg: '000000',
  speed: 3,
  font: 'Press Start 2P',
};

/**
 * Parse text and convert to line array
 */
function parseTextLines(text: string): string[] {
  return text
    .split(',')
    .map((line) => line.trim())
    .filter((line) => line.length > 0);
}

const segmenter = new Intl.Segmenter('en', { granularity: 'grapheme' });

/**
 * Split into characters as a reader sees them, so an emoji made of several code points stays whole
 */
function splitChars(line: string): string[] {
  return Array.from(segmenter.segment(line), ({ segment }) => segment);
}

/**
 * Validate and normalize HEX color
 */
function normalizeColor(color: string): string {
  const cleaned = color.replace(/^#/, '');
  if (/^[0-9A-Fa-f]{3}$/.test(cleaned)) {
    return cleaned[0] + cleaned[0] + cleaned[1] + cleaned[1] + cleaned[2] + cleaned[2];
  }
  if (/^[0-9A-Fa-f]{6}$/.test(cleaned)) {
    return cleaned;
  }
  return '000000';
}

/**
 * Calculate animation duration per character from speed
 */
function getCharDuration(speed: number): number {
  const clampedSpeed = Math.max(1, Math.min(5, speed));
  // speed 1 = 0.3s/char, speed 5 = 0.05s/char
  return 0.35 - clampedSpeed * 0.06;
}

/**
 * Advance width of a character in em
 */
function getCharWidth(char: string, font: string): number {
  // Press Start 2P, CJK characters and emoji are square
  const isSquare =
    font === 'Press Start 2P' ||
    char.charCodeAt(0) >= 0x2e80 ||
    /\p{Emoji_Presentation}|\uFE0F/u.test(char);
  return isSquare ? 1 : getLetterWidth(char, font);
}

/**
 * Generate typing-style SVG
 */
export function generateTypingSvg(options: Partial<SvgOptions>): string {
  const opts: SvgOptions = { ...defaultOptions, ...options };

  const lines = parseTextLines(opts.text).map(splitChars);
  const color = normalizeColor(opts.color);
  const bg = normalizeColor(opts.bg);
  const charDuration = getCharDuration(opts.speed);
  const font = escapeXml(opts.font);

  // Shrink the text if it would not fit the requested size: first the longest line, then all lines
  const widestLine = Math.max(
    0,
    ...lines.map((line) => line.reduce((sum, c) => sum + getCharWidth(c, opts.font), 0))
  );
  if (widestLine * opts.fontSize > opts.width) {
    opts.fontSize = Math.max(1, Math.floor((opts.width * 0.96) / widestLine));
  }

  const lineSpacing = 1.5;
  if (lines.length * lineSpacing * opts.fontSize > opts.height) {
    opts.fontSize = Math.max(1, Math.floor(opts.height / (lines.length * lineSpacing)));
  }

  // Calculate height per line
  const lineHeight = opts.fontSize * lineSpacing;
  const totalTextHeight = lines.length * lineHeight;
  const startY = (opts.height - totalTextHeight) / 2 + opts.fontSize;

  // Where a proportional font is not installed, squeeze its substitute into the same space
  const proportional = isProportional(opts.font);
  const fallbackFont = proportional ? 'sans-serif' : 'monospace';
  const fitWidth = (width: number) =>
    proportional ? `textLength="${width}" lengthAdjust="spacingAndGlyphs"` : '';

  // Generate animation for each line
  const textElements: string[] = [];
  const cursorPositions: Array<{ x: number; y: number; time: number }> = [];
  let totalDelay = 0;

  lines.forEach((chars, lineIndex) => {
    const y = startY + lineIndex * lineHeight;

    // Calculate X position for each character
    const charWidths = chars.map((char) => getCharWidth(char, opts.font) * opts.fontSize);
    const lineWidth = charWidths.reduce((sum, width) => sum + width, 0);
    const startX = (opts.width - lineWidth) / 2;
    let x = startX;

    // Add cursor position at the beginning of the line
    if (cursorPositions.length === 0 || lineIndex > 0) {
      cursorPositions.push({
        x: startX,
        y: y,
        time: totalDelay,
      });
    }

    chars.forEach((char, charIndex) => {
      const delay = totalDelay + charIndex * charDuration;
      const displayChar = char === ' ' ? '&#160;' : escapeXml(char);
      const charWidth = charWidths[charIndex];
      const animation = `<animate
        attributeName="opacity"
        from="0"
        to="1"
        dur="0.1s"
        begin="${delay.toFixed(2)}s"
        fill="freeze"
      />`;

      // Press Start 2P has no Japanese glyphs, so draw those as 8x8 bitmaps
      const isBitmap =
        opts.font === 'Press Start 2P' && char.charCodeAt(0) > 0xff && hasGlyph(char);

      textElements.push(
        isBitmap
          ? `
    <path fill="#${color}" opacity="0" d="${glyphPath(char, x, y - opts.fontSize, opts.fontSize / 8)}">
      ${animation}
    </path>`
          : `
    <text
      x="${x}"
      y="${y}"
      fill="#${color}"
      font-family="'${font}', ${fallbackFont}"
      font-size="${opts.fontSize}"
      ${fitWidth(charWidth)}
      opacity="0"
    >
      ${displayChar}
      ${animation}
    </text>`
      );

      // Add cursor position after character is displayed (after the 0.1s animation)
      cursorPositions.push({
        x: x + charWidth,
        y: y,
        time: delay + 0.1,
      });
      x += charWidth;
    });

    // Calculate start delay for next line
    totalDelay += chars.length * charDuration + 0.5;
  });

  // Cursor animation
  const cursorHeight = opts.fontSize;
  const totalDuration = totalDelay + 1;
  const cursorWidth = opts.fontSize * 0.1; // Make cursor width thin

  // Add final cursor position to ensure keyTimes ends at 1
  if (cursorPositions.length > 0) {
    const lastPos = cursorPositions[cursorPositions.length - 1];
    cursorPositions.push({
      x: lastPos.x,
      y: lastPos.y,
      time: totalDuration,
    });
  }

  // Generate positions and times for animate values attribute
  const xValues = cursorPositions.map((pos) => pos.x).join(';');
  const yValues = cursorPositions.map((pos) => pos.y - cursorHeight + 4).join(';');
  const keyTimes = cursorPositions.map((pos) => (pos.time / totalDuration).toFixed(3)).join(';');

  const cursor = `
    <rect
      x="0"
      y="0"
      width="${cursorWidth}"
      height="${cursorHeight}"
      fill="#${color}"
    >
      <animate
        attributeName="x"
        values="${xValues}"
        keyTimes="${keyTimes}"
        dur="${totalDuration}s"
        fill="freeze"
      />
      <animate
        attributeName="y"
        values="${yValues}"
        keyTimes="${keyTimes}"
        dur="${totalDuration}s"
        fill="freeze"
      />
      <animate
        attributeName="opacity"
        values="1;1;0;0"
        keyTimes="0;0.5;0.5;1"
        dur="0.5s"
        repeatCount="indefinite"
      />
    </rect>`;

  // Generate font style (embed Press Start 2P font as Base64)
  let fontStyle = '';
  if (opts.font === 'Press Start 2P' && PRESS_START_2P_FONT_BASE64) {
    fontStyle = `
  <defs>
    <style>
      @font-face {
        font-family: 'Press Start 2P';
        font-style: normal;
        font-weight: 400;
        src: url(data:font/woff2;base64,${PRESS_START_2P_FONT_BASE64}) format('woff2');
      }
    </style>
  </defs>`;
  }

  return `<svg
  xmlns="http://www.w3.org/2000/svg"
  width="${opts.width}"
  height="${opts.height}"
  viewBox="0 0 ${opts.width} ${opts.height}"
>
  ${fontStyle}
  <rect width="100%" height="100%" fill="#${bg}" />
  ${textElements.join('')}
  ${cursor}
</svg>`;
}

/**
 * Escape XML special characters, and remove the control characters XML does not allow
 */
function escapeXml(str: string): string {
  return str
    .replace(/[\x00-\x08\x0b\x0c\x0e-\x1f\ufffe\uffff]/g, '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}
