/**
 * Drawing primitives for the quest scenes.
 *
 * A scene is a 256-dot-wide Famicom screen scaled up by DOT. Text is drawn as bitmap paths
 * rather than <text>, so no font is embedded, Japanese works, and user input never reaches
 * the markup as a string.
 */

import { GLYPH_BITS, GLYPH_CHARS } from './glyphData';

/** CSS pixels per dot */
const DOT = 3;
export const SCREEN_WIDTH = 256;
/** Size of a character / background tile in dots */
export const TILE = 8;

export const COLORS = {
  black: '#000000',
  white: '#FCFCFC',
  gray: '#7C7C7C',
  silver: '#BCBCBC',
  navy: '#000050',
  blue: '#0058F8',
  sky: '#3CBCFC',
  indigo: '#180088',
  purple: '#503098',
  magenta: '#A81070',
  red: '#D82800',
  maroon: '#881400',
  orange: '#F87858',
  gold: '#F8B800',
  cream: '#FCE0A8',
  brown: '#784000',
  green: '#00A800',
  darkGreen: '#005800',
  lime: '#80D010',
};

type Attrs = { fill?: string; scale?: number };

/** Build path data from an on/off dot grid, merging horizontal runs */
function dotsToPath(
  width: number,
  height: number,
  isOn: (x: number, y: number) => boolean,
  left: number,
  top: number,
  scale: number
): string {
  let d = '';
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      if (!isOn(x, y)) continue;
      const start = x;
      while (x < width && isOn(x, y)) x++;
      const w = (x - start) * scale;
      d += `M${left + start * scale} ${top + y * scale}h${w}v${scale}h${-w}z`;
    }
  }
  return d;
}

const glyphBits = Buffer.from(GLYPH_BITS, 'base64');
const glyphIndex = new Map(Array.from(GLYPH_CHARS).map((char, i) => [char, i]));

export function hasGlyph(char: string): boolean {
  return glyphIndex.has(char);
}

/** Path data for one 8x8 character. Unknown characters are drawn as "?" */
export function glyphPath(char: string, x: number, y: number, scale = 1): string {
  if (char === ' ' || char === '\u3000') return '';
  const offset = (glyphIndex.get(char) ?? glyphIndex.get('?')!) * 8;
  return dotsToPath(
    8,
    8,
    (dx, dy) => ((glyphBits[offset + dy] >> (7 - dx)) & 1) === 1,
    x,
    y,
    scale
  );
}

/**
 * Split into drawable characters. Full-width ASCII and half-width kana are normalized, and an
 * accented letter without its own glyph falls back to the plain letter.
 */
export function toChars(str: string, maxLength = Infinity): string[] {
  return Array.from(str.normalize('NFKC'))
    .slice(0, maxLength)
    .map((char) => (hasGlyph(char) ? char : Array.from(char.normalize('NFD'))[0]));
}

export function rect(x: number, y: number, w: number, h: number, fill: string): string {
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"/>`;
}

export function text(
  str: string | string[],
  x: number,
  y: number,
  { fill = COLORS.white, scale = 1 }: Attrs = {}
): string {
  const chars = typeof str === 'string' ? toChars(str) : str;
  const d = chars.map((char, i) => glyphPath(char, x + i * TILE * scale, y, scale)).join('');
  return d ? `<path fill="${fill}" d="${d}"/>` : '';
}

export function centeredText(str: string | string[], y: number, attrs: Attrs = {}): string {
  const chars = typeof str === 'string' ? toChars(str) : str;
  const width = chars.length * TILE * (attrs.scale ?? 1);
  return text(chars, Math.round((SCREEN_WIDTH - width) / 2), y, attrs);
}

/** Text with a one-dot black shadow, for drawing over scenery */
export function shadowedText(chars: string[], y: number, attrs: Attrs = {}): string {
  const shadow = centeredText(chars, y + 1, { ...attrs, fill: COLORS.black });
  return `<g transform="translate(1 0)">${shadow}</g>` + centeredText(chars, y, attrs);
}

/** Draw a sprite: one character per dot, looked up in the palette. Unlisted characters are clear */
export function sprite(
  rows: string[],
  palette: Record<string, string>,
  x: number,
  y: number,
  scale = 1
): string {
  return Object.entries(palette)
    .map(([key, fill]) => {
      const isOn = (dx: number, dy: number) => rows[dy][dx] === key;
      return `<path fill="${fill}" d="${dotsToPath(rows[0].length, rows.length, isOn, x, y, scale)}"/>`;
    })
    .join('');
}

/** Menu cursor, 4x7 */
export function cursor(x: number, y: number): string {
  const rows = ['#...', '##..', '###.', '####', '###.', '##..', '#...'];
  return sprite(rows, { '#': COLORS.white }, x, y);
}

/** RPG-style window: black panel with a rounded white frame */
export function panel(x: number, y: number, w: number, h: number, title = ''): string {
  const titleChars = toChars(title);
  const titleWidth = titleChars.length * TILE;
  // Lower the top edge so a title sitting on it does not touch the image border
  const top = y + (titleWidth ? 5 : 2);
  const sideHeight = y + h - top - 4;
  return (
    rect(x, y, w, h, COLORS.black) +
    rect(x + 3, top, w - 6, 2, COLORS.white) +
    rect(x + 3, y + h - 4, w - 6, 2, COLORS.white) +
    rect(x + 2, top + 1, 2, sideHeight, COLORS.white) +
    rect(x + w - 4, top + 1, 2, sideHeight, COLORS.white) +
    (titleWidth
      ? rect(x + 12, y, titleWidth + 8, 11, COLORS.black) + text(titleChars, x + 16, y + 3)
      : '')
  );
}

/** Segmented gauge */
export function gauge(x: number, y: number, segments: number, ratio: number, fill: string): string {
  // Anything above zero keeps one segment lit
  const lit = ratio > 0 ? Math.max(1, Math.round(Math.min(1, ratio) * segments)) : 0;
  return Array.from({ length: segments }, (_, i) =>
    rect(x + i * 4, y, 3, 7, i < lit ? fill : '#383838')
  ).join('');
}

/**
 * Show content only within the given [from, to) times (seconds) of an endlessly repeating cycle.
 * Uses opacity, not visibility, so that hiding a group also hides animated content inside it.
 */
export function duringAll(
  content: string,
  intervals: Array<[number, number]>,
  cycle: number
): string {
  const keys: Array<[number, string]> = [[0, '0']];
  const set = (time: number, value: string) => {
    // Touching intervals merge into one
    if (keys[keys.length - 1][0] === time) keys.pop();
    if (keys[keys.length - 1]?.[1] !== value) keys.push([time, value]);
  };
  for (const [from, to] of intervals) {
    set(+(from / cycle).toFixed(4), '1');
    if (to < cycle) set(+(to / cycle).toFixed(4), '0');
  }
  const values = keys.map(([, value]) => value).join(';');
  const times = keys.map(([time]) => time).join(';');
  return `<g opacity="${keys[0][1]}">${content}<animate attributeName="opacity" calcMode="discrete" values="${values}" keyTimes="${times}" dur="${cycle}s" repeatCount="indefinite"/></g>`;
}

export function during(content: string, from: number, to: number, cycle: number): string {
  return duringAll(content, [[from, to]], cycle);
}

/** Jump between positions: [time in seconds, dx, dy], starting at time 0 */
export function moves(
  content: string,
  steps: Array<[number, number, number]>,
  cycle: number
): string {
  const values = steps.map(([, x, y]) => `${x} ${y}`).join(';');
  const times = steps.map(([time]) => +(time / cycle).toFixed(4)).join(';');
  return `<g>${content}<animateTransform attributeName="transform" type="translate" calcMode="discrete" values="${values}" keyTimes="${times}" dur="${cycle}s" repeatCount="indefinite"/></g>`;
}

export function blink(content: string, seconds = 1): string {
  return during(content, 0, seconds * 0.6, seconds);
}

/** Text that appears one character at a time, then stays until `to` */
export function typedText(
  chars: string[],
  x: number,
  y: number,
  { from, to, cycle, step = 0.07 }: { from: number; to: number; cycle: number; step?: number }
): string {
  return chars
    .map((char, i) =>
      char === ' ' || char === '\u3000'
        ? ''
        : during(text([char], x + i * TILE, y), from + i * step, to, cycle)
    )
    .join('');
}

/** Horizontal color bands with a checkerboard dither between neighbors: [color, top] */
export function bands(steps: Array<[string, number]>, bottom: number): string {
  return steps
    .map(([fill, top], i) => {
      const end = i + 1 < steps.length ? steps[i + 1][1] : bottom;
      const dither = i
        ? `<pattern id="dither${i}" width="2" height="2" patternUnits="userSpaceOnUse">${rect(0, 0, 1, 1, fill)}${rect(1, 1, 1, 1, fill)}</pattern>${rect(0, top - 4, SCREEN_WIDTH, 4, `url(#dither${i})`)}`
        : '';
      return dither + rect(0, top, SCREEN_WIDTH, end - top, fill);
    })
    .join('');
}

export function scene(height: number, body: string, width = SCREEN_WIDTH): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width * DOT}" height="${height * DOT}" viewBox="0 0 ${width} ${height}" shape-rendering="crispEdges">${body}</svg>`;
}
