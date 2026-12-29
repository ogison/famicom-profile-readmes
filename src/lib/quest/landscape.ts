import { bands, COLORS, during, duringAll, rect, SCREEN_WIDTH, sprite, text } from './pixel';
import { getCharacter } from './sprites';

const NIGHT = {
  sky: ['#000000', COLORS.navy, COLORS.indigo, COLORS.purple],
  far: '#200060',
  near: '#100030',
};
const DAWN = {
  sky: [COLORS.navy, COLORS.purple, COLORS.magenta, COLORS.orange],
  far: '#682070',
  near: '#380848',
};

/** Fixed star positions: [x, y, twinkle phase] */
const STARS = Array.from({ length: 34 }, (_, i) => [
  (i * 83 + 17) % SCREEN_WIDTH,
  (i * 37 + 5) % 78,
  i % 4,
]);

function stars(): string {
  return STARS.map(([x, y, phase]) => {
    const dot = rect(x, y, 1, 1, phase === 1 ? COLORS.sky : COLORS.white);
    return phase === 0 ? during(dot, 0.4 * (x % 5), 0.4 * (x % 5) + 1.6, 4) : dot;
  }).join('');
}

/** Stepped ridge whose shape repeats every SCREEN_WIDTH dots, drawn twice for seamless scrolling */
export function ridge(baseY: number, heights: number[], step: number, fill: string): string {
  let d = `M0 ${baseY}`;
  for (let x = 0; x < SCREEN_WIDTH * 2; x += step) {
    d += `V${baseY - heights[(x / step) % heights.length]}h${step}`;
  }
  return `<path fill="${fill}" d="${d}V${baseY}z"/>`;
}

export function scroll(content: string, distance: number, seconds: number): string {
  return `<g>${content}<animateTransform attributeName="transform" type="translate" from="0 0" to="${-distance} 0" dur="${seconds}s" repeatCount="indefinite"/></g>`;
}

export function mountainHeights(
  count: number,
  base: number,
  waves: Array<[number, number]>
): number[] {
  return Array.from({ length: count }, (_, i) =>
    Math.round(
      waves.reduce((sum, [frequency, amplitude]) => {
        // Triangle wave: whole cycles per screen, so the ends meet
        const t = ((i / count) * frequency) % 1;
        return sum + amplitude * (1 - Math.abs(2 * t - 1));
      }, base)
    )
  );
}

function castle(x: number, bottom: number, fill: string): string {
  const block = (dx: number, w: number, h: number) => rect(x + dx, bottom - h, w, h, fill);
  const battlements = (dx: number, w: number, h: number) =>
    block(dx, w, h) + [0, 1, 2].map((i) => block(dx + i * ((w - 3) / 2), 3, h + 3)).join('');
  const lights = [
    [6, 22],
    [25, 38],
    [29, 38],
    [47, 22],
    [18, 12],
    [36, 12],
  ];
  return (
    block(0, 56, 18) +
    battlements(2, 11, 28) +
    battlements(43, 11, 28) +
    battlements(19, 17, 46) +
    rect(x + 27, bottom - 60, 1, 11, fill) +
    rect(x + 28, bottom - 60, 7, 4, COLORS.red) +
    lights.map(([dx, h]) => rect(x + dx, bottom - h, 2, 4, COLORS.gold)).join('') +
    rect(x + 24, bottom - 10, 8, 10, '#000000')
  );
}

export function ground(top: number, height: number): string {
  let tiles = rect(0, top, SCREEN_WIDTH + 16, height, COLORS.brown);
  for (let x = 0; x < SCREEN_WIDTH + 16; x += 16) {
    tiles +=
      rect(x, top, 16, 3, COLORS.lime) +
      rect(x, top + 3, 16, 2, COLORS.green) +
      rect(x + 2, top + 5, 3, 2, COLORS.green) +
      rect(x + 10, top + 5, 4, 1, COLORS.green);
    for (let y = top + 9; y < top + height; y += 8) {
      const shift = ((y - top - 9) / 8) % 2 ? 8 : 0;
      tiles +=
        rect(x + shift, y, 7, 1, '#A86018') +
        rect(x + ((shift + 8) % 16), y + 4, 5, 1, '#A86018') +
        rect(x + shift + 5, y + 3, 2, 2, '#482000');
    }
  }
  return tiles;
}

/** Side-scrolling field with the character walking through it. `inSky` is drawn behind the ground */
export function landscape(
  height: number,
  time: 'night' | 'dawn',
  char: string | undefined,
  inSky = ''
): string {
  const { palette, walk } = getCharacter(char);
  const theme = time === 'night' ? NIGHT : DAWN;
  const groundTop = height - 24;
  const [a, b, c, d] = theme.sky;
  const frames = walk
    .map((frame, i) =>
      during(sprite(frame, palette, 56, groundTop - 16), i * 0.2, (i + 1) * 0.2, 0.4)
    )
    .join('');

  return (
    bands(
      [
        [a, 0],
        [b, Math.round(groundTop * 0.35)],
        [c, Math.round(groundTop * 0.62)],
        [d, Math.round(groundTop * 0.82)],
      ],
      groundTop
    ) +
    stars() +
    scroll(
      ridge(
        groundTop,
        mountainHeights(64, 10, [
          [3, 22],
          [7, 9],
        ]),
        4,
        theme.far
      ),
      SCREEN_WIDTH,
      64
    ) +
    (time === 'night' ? castle(186, groundTop, theme.near) : '') +
    scroll(
      ridge(
        groundTop,
        mountainHeights(128, 2, [
          [5, 8],
          [16, 4],
        ]),
        2,
        theme.near
      ),
      SCREEN_WIDTH,
      32
    ) +
    inSky +
    scroll(ground(groundTop, 24), 16, 0.8) +
    frames
  );
}

/** Two-tone lettering with a drop shadow */
export function logo(chars: string[], y: number, scale: number, top: string, bottom: string) {
  const x = Math.round((SCREEN_WIDTH - chars.length * 8 * scale) / 2);
  const id = `logo${y}`;
  return (
    text(chars, x + scale, y + scale, { fill: '#000000', scale }) +
    text(chars, x, y, { fill: bottom, scale }) +
    `<clipPath id="${id}"><rect x="0" y="${y}" width="${SCREEN_WIDTH}" height="${scale * 3}"/></clipPath>` +
    `<g clip-path="url(#${id})">${text(chars, x, y, { fill: top, scale })}</g>`
  );
}

export const DUNGEON_HEIGHT = 124;
/** Top of the floor, where characters stand */
export const DUNGEON_FLOOR = 100;

/** Torch-lit brick room */
export function dungeon(): string {
  let walls = rect(0, 0, SCREEN_WIDTH, DUNGEON_FLOOR, '#081838');
  for (let y = 0; y < DUNGEON_FLOOR; y += 10) {
    walls += rect(0, y, SCREEN_WIDTH, 1, '#183868');
    for (let x = (y / 10) % 2 ? 10 : 0; x < SCREEN_WIDTH; x += 20) {
      walls += rect(x, y, 1, 10, '#183868');
    }
  }
  let floor = rect(0, DUNGEON_FLOOR, SCREEN_WIDTH, DUNGEON_HEIGHT - DUNGEON_FLOOR, '#484858');
  floor += rect(0, DUNGEON_FLOOR, SCREEN_WIDTH, 2, COLORS.silver);
  for (let i = 0; i < 9; i++) floor += rect(i * 32 + 8, DUNGEON_FLOOR + 2, 1, 10, '#282838');
  for (let i = 0; i < 9; i++) floor += rect(i * 32 - 8, DUNGEON_FLOOR + 13, 1, 11, '#282838');
  floor += rect(0, DUNGEON_FLOOR + 12, SCREEN_WIDTH, 1, '#282838');

  const torch = (x: number, phase: number) => {
    const flame = (h: number, w: number) =>
      rect(x - w, 46 - h, w * 2, h, COLORS.orange) +
      rect(x - w + 1, 48 - h, w * 2 - 2, h - 2, COLORS.gold);
    return (
      rect(x - 1, 46, 2, 10, COLORS.brown) +
      rect(x - 3, 46, 6, 2, COLORS.gray) +
      duringAll(flame(8, 3), [[phase, phase + 0.3]], 0.6) +
      duringAll(flame(6, 2), [[0.3 - phase, 0.6 - phase]], 0.6)
    );
  };
  return walls + torch(20, 0) + torch(238, 0.3) + floor;
}
