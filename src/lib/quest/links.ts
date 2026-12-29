/**
 * Contact buttons: one image per link, since GitHub allows only one link per image.
 */

import { getMessages } from './i18n';
import { COLORS, duringAll, moves, panel, rect, scene, sprite, text, TILE, toChars } from './pixel';
import type { SceneQuery } from './scenes';

const WIDTH = 80;
const HEIGHT = 64;
const CYCLE = 3.2;

interface Icon {
  /** Brand name. Icons without one take their label from i18n.ts */
  label?: string;
  palette: Record<string, string>;
  /** 16x16 */
  rows: string[];
}

const ICONS: Record<string, Icon> = {
  x: {
    label: 'X',
    palette: { W: COLORS.white },
    rows: [
      '................',
      '.WWWWW......WW..',
      '.WW.WWW....WW...',
      '..WW.WW...WW....',
      '..WW..WW.WW.....',
      '...WW.WWWW......',
      '....WW.WW.......',
      '....WW..WW......',
      '.....WW.WW......',
      '.....WWW.WW.....',
      '....WWWW.WW.....',
      '...WW..WW.WW....',
      '..WW...WW..WW...',
      '.WW.....WW.WW...',
      'WW.......WWWWW..',
      '................',
    ],
  },
  mail: {
    palette: { W: COLORS.white, G: COLORS.gray, R: COLORS.red },
    rows: [
      '................',
      '................',
      'GGGGGGGGGGGGGGGG',
      'GGWWWWWWWWWWWWGG',
      'GWGWWWWWWWWWWGWG',
      'GWWGWWWWWWWWGWWG',
      'GWWWGWWWWWWGWWWG',
      'GWWWWGRRRRGWWWWG',
      'GWWWGWRRRRWGWWWG',
      'GWWGWWWRRWWWGWWG',
      'GWGWWWWWWWWWWGWG',
      'GGWWWWWWWWWWWWGG',
      'GWWWWWWWWWWWWWWG',
      'GGGGGGGGGGGGGGGG',
      '................',
      '................',
    ],
  },
  github: {
    label: 'GITHUB',
    palette: { W: COLORS.white },
    rows: [
      '.....WWWWWW.....',
      '...WWWWWWWWWW...',
      '..WWWWWWWWWWWW..',
      '.WW..WWWWWW..WW.',
      '.WW..........WW.',
      'WWW..........WWW',
      'WW............WW',
      'WW............WW',
      'WW............WW',
      'WWW..........WWW',
      'WWWW........WWWW',
      '.W.WWW....WWWWW.',
      '.WW.WW....WWWWW.',
      '..WW......WWWW..',
      '...WWW....WWW...',
      '.....W....W.....',
    ],
  },
  web: {
    palette: { B: COLORS.sky, W: COLORS.white },
    rows: [
      '.....WWWWWW.....',
      '...WWBWBBWBWW...',
      '..WBBWBBBBWBBW..',
      '.WBBBWBBBBWBBBW.',
      '.WWWWWWWWWWWWWW.',
      'WBBBWBBBBBBWBBBW',
      'WBBBWBBBBBBWBBBW',
      'WWWWWWWWWWWWWWWW',
      'WBBBWBBBBBBWBBBW',
      'WBBBWBBBBBBWBBBW',
      'WBBBWBBBBBBWBBBW',
      '.WWWWWWWWWWWWWW.',
      '.WBBBWBBBBWBBBW.',
      '..WBBWBBBBWBBW..',
      '...WWBWBBWBWW...',
      '.....WWWWWW.....',
    ],
  },
  linkedin: {
    label: 'LINKEDIN',
    palette: { B: '#0A66C2', W: COLORS.white },
    rows: [
      '.BBBBBBBBBBBBBB.',
      'BBBBBBBBBBBBBBBB',
      'BBBWWBBBBBBBBBBB',
      'BBBWWBBBBBBBBBBB',
      'BBBBBBBBBBBBBBBB',
      'BBBWWBWWBWWWBBBB',
      'BBBWWBWWWWWWWBBB',
      'BBBWWBWWWBBWWBBB',
      'BBBWWBWWBBBWWBBB',
      'BBBWWBWWBBBWWBBB',
      'BBBWWBWWBBBWWBBB',
      'BBBWWBWWBBBWWBBB',
      'BBBWWBWWBBBWWBBB',
      'BBBBBBBBBBBBBBBB',
      'BBBBBBBBBBBBBBBB',
      '.BBBBBBBBBBBBBB.',
    ],
  },
  discord: {
    label: 'DISCORD',
    palette: { B: '#5865F2', W: COLORS.white },
    rows: [
      '.BBBBBBBBBBBBBB.',
      'BBBBBBBBBBBBBBBB',
      'BBBBBBBBBBBBBBBB',
      'BBBBWWBBBBWWBBBB',
      'BBBWWWWWWWWWWBBB',
      'BBBWWWWWWWWWWBBB',
      'BBWWWWWWWWWWWWBB',
      'BBWWWBBWWBBWWWBB',
      'BBWWWBBWWBBWWWBB',
      'BBWWWWWWWWWWWWBB',
      'BBWWBWWWWWWBWWBB',
      'BBWWWBBBBBBWWWBB',
      'BBBWWBBBBBBWWBBB',
      'BBBBBBBBBBBBBBBB',
      'BBBBBBBBBBBBBBBB',
      '.BBBBBBBBBBBBBB.',
    ],
  },
  youtube: {
    label: 'YOUTUBE',
    palette: { R: '#F80000', W: COLORS.white },
    rows: [
      '................',
      '................',
      '.RRRRRRRRRRRRRR.',
      'RRRRRRRRRRRRRRRR',
      'RRRRRRWRRRRRRRRR',
      'RRRRRRWWWRRRRRRR',
      'RRRRRRWWWWWRRRRR',
      'RRRRRRWWWWWWRRRR',
      'RRRRRRWWWWWWRRRR',
      'RRRRRRWWWWWRRRRR',
      'RRRRRRWWWRRRRRRR',
      'RRRRRRWRRRRRRRRR',
      'RRRRRRRRRRRRRRRR',
      '.RRRRRRRRRRRRRR.',
      '................',
      '................',
    ],
  },
  instagram: {
    label: 'INSTA',
    palette: { P: '#8038D0', M: '#E03078', O: '#F89030', W: COLORS.white },
    rows: [
      '.PPPPPPPPPPPPPP.',
      'PPPPPPPPPPPPPPPP',
      'PPPWWWWWWWWWWPPP',
      'PPWPPPPPPPPPPWPP',
      'PPWPPPPPPPPWPWPP',
      'MMWMMMWWWWMMMWMM',
      'MMWMMWMMMMWMMWMM',
      'MMWMMWMMMMWMMWMM',
      'MMWMMWMMMMWMMWMM',
      'MMWMMWMMMMWMMWMM',
      'OOWOOOWWWWOOOWOO',
      'OOWOOOOOOOOOOWOO',
      'OOWOOOOOOOOOOWOO',
      'OOOWWWWWWWWWWOOO',
      'OOOOOOOOOOOOOOOO',
      '.OOOOOOOOOOOOOO.',
    ],
  },
  bluesky: {
    label: 'BLUESKY',
    palette: { B: '#1185FE' },
    rows: [
      '................',
      '.BB..........BB.',
      'BBBBB......BBBBB',
      'BBBBBB....BBBBBB',
      'BBBBBBB..BBBBBBB',
      'BBBBBBBBBBBBBBBB',
      'BBBBBBBBBBBBBBBB',
      '.BBBBBBBBBBBBBB.',
      '.BBBBBBBBBBBBBB.',
      '..BBBBBBBBBBBB..',
      '.BBBBBBBBBBBBBB.',
      '.BBBBBB..BBBBBB.',
      '..BBBBB..BBBBB..',
      '...BBB....BBB...',
      '................',
      '................',
    ],
  },
  zenn: {
    label: 'ZENN',
    palette: { B: '#3EA8FF', W: COLORS.white },
    rows: [
      '.WWWWWWWWWWWWWW.',
      'WWWWWWWWWWWWWWWW',
      'WWWWWWWWWWWWWWWW',
      'WWWBBBBBBBBBBWWW',
      'WWWBBBBBBBBBBWWW',
      'WWWWWWWWWBBBWWWW',
      'WWWWWWWWBBBWWWWW',
      'WWWWWWWBBBWWWWWW',
      'WWWWWWBBBWWWWWWW',
      'WWWWWBBBWWWWWWWW',
      'WWWWBBBWWWWWWWWW',
      'WWWBBBBBBBBBBWWW',
      'WWWBBBBBBBBBBWWW',
      'WWWWWWWWWWWWWWWW',
      'WWWWWWWWWWWWWWWW',
      '.WWWWWWWWWWWWWW.',
    ],
  },
  qiita: {
    label: 'QIITA',
    palette: { G: '#55C500', W: COLORS.white },
    rows: [
      '.GGGGGGGGGGGGGG.',
      'GGGGGGGGGGGGGGGG',
      'GGGGGWWWWWGGGGGG',
      'GGGWWWWWWWWWGGGG',
      'GGWWWGGGGGWWWGGG',
      'GGWWGGGGGGGWWGGG',
      'GGWWGGGGGGGWWGGG',
      'GGWWGGGGGGGWWGGG',
      'GGWWGGGGGGGWWGGG',
      'GGWWWGGGGGWWWGGG',
      'GGGWWWWWWWWWGGGG',
      'GGGGGWWWWWWWWGGG',
      'GGGGGGGGGGWWWWGG',
      'GGGGGGGGGGGWWWGG',
      'GGGGGGGGGGGGGGGG',
      '.GGGGGGGGGGGGGG.',
    ],
  },
  note: {
    label: 'NOTE',
    palette: { W: COLORS.white, K: '#181818' },
    rows: [
      '.WWWWWWWWWWWWWW.',
      'WWWWWWWWWWWWWWWW',
      'WWWWWWWWWWWWWWWW',
      'WWWWWWWWWWWWWWWW',
      'WWWKKKKKKKKKWWWW',
      'WWWKKKKKKKKKKWWW',
      'WWWKKKWWWWKKKWWW',
      'WWWKKKWWWWKKKWWW',
      'WWWKKKWWWWKKKWWW',
      'WWWKKKWWWWKKKWWW',
      'WWWKKKWWWWKKKWWW',
      'WWWKKKWWWWKKKWWW',
      'WWWKKKWWWWKKKWWW',
      'WWWWWWWWWWWWWWWW',
      'WWWWWWWWWWWWWWWW',
      '.WWWWWWWWWWWWWW.',
    ],
  },
};

const IDS = Object.keys(ICONS);

/** icon, text (label). An unknown icon becomes the globe */
export function generateLinkSvg({ lang, icon = 'web', text: label }: SceneQuery): string {
  const key = icon.toLowerCase();
  const id = IDS.includes(key) ? key : 'web';
  const { palette, rows, label: brand } = ICONS[id];
  const messages = getMessages(lang);
  const chars = toChars(label ?? brand ?? (id === 'mail' ? messages.mail : messages.web), 8);

  // Each icon hops at its own moment, so a row of buttons does not move in lockstep
  const hop = (IDS.indexOf(id) % 6) * 0.4 + 0.2;
  const shadow = (inset: number) => rect(24 + inset, 44, 32 - inset * 2, 1, '#383838');
  const star = (x: number, y: number) =>
    rect(x - 1, y - 3, 2, 6, COLORS.white) +
    rect(x - 3, y - 1, 6, 2, COLORS.white) +
    rect(x - 1, y - 1, 2, 2, COLORS.gold);

  return scene(
    HEIGHT,
    rect(0, 0, WIDTH, HEIGHT, COLORS.black) +
      panel(0, 0, WIDTH, HEIGHT) +
      duringAll(
        shadow(2),
        [
          [0, hop],
          [hop + 0.4, CYCLE],
        ],
        CYCLE
      ) +
      duringAll(shadow(6), [[hop, hop + 0.4]], CYCLE) +
      moves(
        sprite(rows, palette, 24, 11, 2),
        [
          [0, 0, 0],
          [hop, 0, -2],
          [hop + 0.1, 0, -4],
          [hop + 0.3, 0, -2],
          [hop + 0.4, 0, 0],
        ],
        CYCLE
      ) +
      duringAll(star(15, 14), [[hop + 0.1, hop + 0.4]], CYCLE) +
      duringAll(star(65, 32), [[hop + 0.3, hop + 0.6]], CYCLE) +
      text(chars, Math.round((WIDTH - chars.length * TILE) / 2), 49),
    WIDTH
  );
}
