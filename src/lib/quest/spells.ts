/**
 * Attack animations for the skill scene, one per genre.
 *
 * A spell draws between CAST and GONE and should connect at HIT, when the bug flashes. Times are
 * seconds within a standard turn; `at` converts them to scene time, which may run faster.
 */

import type { Genre } from './genres';
import { DUNGEON_FLOOR as FLOOR } from './landscape';
import { COLORS, during, duringAll, text } from './pixel';

/** Length of a turn, and its key moments */
export const TURN = 3.2;
export const CAST = 0.9;
export const HIT = 1.5;
export const GONE = 2;

/** Center of the bug, which is about 60x48 */
export const TARGET = { x: 190, y: 76 };
/** Tip of the character's weapon */
const ORIGIN = { x: 90, y: 86 };

type Spell = (color: string, at: (time: number) => number, cycle: number) => string;
type Box = [x: number, y: number, width: number, height: number];

function boxes(list: Box[], fill: string): string {
  const d = list
    .map(([x, y, w, h]) => `M${Math.round(x)} ${Math.round(y)}h${w}v${h}h${-w}z`)
    .join('');
  return `<path fill="${fill}" d="${d}"/>`;
}

function disc(cx: number, cy: number, radius: number, fill: string): string {
  const rows: Box[] = [];
  for (let y = -radius; y < radius; y += 2) {
    const half = Math.round(Math.sqrt(Math.max(0, radius ** 2 - (y + 1) ** 2)));
    if (half) rows.push([cx - half, cy + y, half * 2, 2]);
  }
  return boxes(rows, fill);
}

function ring(cx: number, cy: number, radius: number, size: number, fill: string, count = 12) {
  return boxes(
    Array.from({ length: count }, (_, i): Box => {
      const angle = (i * 2 * Math.PI) / count;
      return [
        cx + radius * Math.cos(angle) - size / 2,
        cy + radius * Math.sin(angle) - size / 2,
        size,
        size,
      ];
    }),
    fill
  );
}

/** Expanding sparks, shared by several spells */
function sparks(color: string, start: number, at: (time: number) => number, cycle: number) {
  const { x, y } = TARGET;
  return (
    during(
      ring(x, y, 12, 8, COLORS.white) + ring(x, y, 20, 6, color),
      at(start),
      at(start + 0.15),
      cycle
    ) +
    during(ring(x, y, 28, 6, color), at(start + 0.15), at(start + 0.3), cycle) +
    during(ring(x, y, 38, 3, color), at(start + 0.3), at(start + 0.45), cycle)
  );
}

/** Show each frame in turn between two times */
function frames(
  list: string[],
  from: number,
  to: number,
  at: (time: number) => number,
  cycle: number
) {
  const step = (to - from) / list.length;
  return list
    .map((frame, i) => during(frame, at(from + i * step), at(from + (i + 1) * step), cycle))
    .join('');
}

/** language: burning braces, then a pillar of fire */
const fire: Spell = (color, at, cycle) => {
  const flight = Array.from({ length: 6 }, (_, i) => {
    const x = ORIGIN.x + i * 13;
    const y = TARGET.y - 8;
    const trail = boxes(
      [1, 2, 3].map((k): Box => [x - k * 7, y + 4 + ((k + i) % 2) * 5, 8 - k * 2, 8 - k * 2]),
      color
    );
    return (
      trail +
      disc(x + 14, y + 7, 14, color) +
      disc(x + 15, y + 7, 10, COLORS.gold) +
      text('{}', x + 7, y + 4, { fill: COLORS.black })
    );
  });
  const pillar = (shift: number) => {
    const flame = (scale: number, fill: string) =>
      boxes(
        [-24, -12, 0, 12, 24].flatMap((dx, i): Box[] => {
          const h = Math.round((22 + ((i * 7 + shift * 11) % 24)) * scale);
          const w = Math.round(12 * scale);
          return [
            [TARGET.x + dx - w / 2, FLOOR - h, w, h],
            [TARGET.x + dx - w / 4, FLOOR - h - 6, Math.round(w / 2), 6],
          ];
        }),
        fill
      );
    return flame(1, color) + flame(0.65, COLORS.gold) + flame(0.3, COLORS.white);
  };
  return (
    frames(flight, CAST, HIT, at, cycle) +
    frames([pillar(0), pillar(1), pillar(2), pillar(3)], HIT, GONE + 0.1, at, cycle)
  );
};

/** frontend: a rainbow beam */
const rainbow: Spell = (color, at, cycle) => {
  const palette = [COLORS.red, '#F88030', COLORS.gold, COLORS.lime, COLORS.sky, '#A880F8'];
  const beam = (length: number, wobble: number) =>
    boxes([[ORIGIN.x, TARGET.y - 13, length, 26]], color) +
    palette
      .map((fill, i) =>
        boxes([[ORIGIN.x, TARGET.y - 12 + ((i + wobble) % palette.length) * 4, length, 4]], fill)
      )
      .join('') +
    boxes(
      [
        [ORIGIN.x - 2, TARGET.y - 8, 6, 16],
        [ORIGIN.x + length - 4, TARGET.y - 16, 6, 32],
        [ORIGIN.x + length + 2, TARGET.y - 10, 4, 20],
      ],
      COLORS.white
    );
  const twinkle = (phase: number) =>
    boxes(
      Array.from({ length: 8 }, (_, i): Box => {
        const y = TARGET.y - 24 + ((i * 17 + phase * 13) % 48);
        return [ORIGIN.x + 6 + ((i * 29 + phase * 11) % 120), y, 2, 2];
      }),
      COLORS.white
    );
  return (
    frames([beam(24, 0), beam(56, 1), beam(84, 2)], CAST, CAST + 0.3, at, cycle) +
    frames(
      Array.from({ length: 6 }, (_, i) => beam(112, i) + twinkle(i)),
      CAST + 0.3,
      GONE,
      at,
      cycle
    )
  );
};

/** backend: a bolt from the ceiling */
const thunder: Spell = (color, at, cycle) => {
  const offsets = [0, 8, 2, 12, 4, 10, 0, 6];
  const bolt = (extra: number, fill: string) =>
    boxes(
      offsets.flatMap((dx, i): Box[] => {
        const next = offsets[(i + 1) % offsets.length];
        const left = TARGET.x - 10;
        const y = 30 + i * 9;
        return [
          [left + dx - extra, y, 6 + extra * 2, 9],
          [left + Math.min(dx, next) - extra, y + 6, Math.abs(next - dx) + 6 + extra * 2, 3],
        ];
      }),
      fill
    );
  const ground = boxes(
    [-40, -28, 24, 36].map((dx, i): Box => [TARGET.x + dx, FLOOR - 4 - (i % 2) * 3, 8, 3]),
    color
  );
  return (
    duringAll(
      bolt(3, color) + bolt(0, COLORS.white) + ground,
      [
        [at(CAST + 0.2), at(CAST + 0.35)],
        [at(HIT), at(HIT + 0.3)],
      ],
      cycle
    ) + sparks(color, HIT + 0.1, at, cycle)
  );
};

/** database: storage cylinders stack up on the bug */
const cylinders: Spell = (color, at, cycle) => {
  const width = 56;
  const cylinder = (y: number) => {
    const x = TARGET.x - width / 2;
    return (
      boxes(
        [
          [x, y + 3, width, 12],
          [x + 3, y + 15, width - 6, 2],
        ],
        color
      ) +
      boxes(
        [
          [x + 3, y, width - 6, 2],
          [x, y + 2, width, 3],
          [x + 3, y + 5, width - 6, 1],
        ],
        COLORS.white
      ) +
      boxes([[x + 3, y + 2, width - 6, 2]], COLORS.silver) +
      boxes(
        [
          [x + 3, y + 15, width - 6, 1],
          [x + 8, y + 9, 22, 2],
        ],
        COLORS.black
      ) +
      boxes([[x + width - 12, y + 9, 4, 3]], COLORS.lime)
    );
  };
  const drops = [0, 1, 2].map((i) => {
    const landing = FLOOR - 17 - i * 16;
    const from = CAST + i * 0.2;
    const fall = [30, (30 + landing) / 2].map((y) => cylinder(Math.round(y)));
    return (
      frames(fall, from, from + 0.12, at, cycle) +
      during(cylinder(landing), at(from + 0.12), at(GONE + 0.1), cycle)
    );
  });
  const dust = (spread: number) =>
    boxes(
      [-1, 1].flatMap((side): Box[] => [
        [TARGET.x + side * (32 + spread) - 3, FLOOR - 6, 6, 5],
        [TARGET.x + side * (40 + spread) - 2, FLOOR - 9, 4, 4],
      ]),
      COLORS.silver
    );
  return drops.join('') + frames([dust(0), dust(6), dust(12)], HIT, GONE, at, cycle);
};

/** cloud: a cloud snows ice, then crystals burst from the floor */
const blizzard: Spell = (color, at, cycle) => {
  const { x } = TARGET;
  const puff = (fill: string, drop: number) =>
    disc(x - 20, 44 + drop, 9, fill) +
    disc(x, 40 + drop, 12, fill) +
    disc(x + 20, 44 + drop, 9, fill) +
    boxes([[x - 26, 44 + drop, 52, 9]], fill);
  const cloud = puff(color, 2) + puff(COLORS.white, 0);
  const hail = (phase: number) => {
    const at = (i: number): [number, number] => [
      x - 30 + ((i * 23) % 60) - phase * 2,
      56 + ((i * 13 + phase * 14) % 42),
    ];
    const list = Array.from({ length: 9 }, (_, i) => at(i));
    return (
      boxes(
        list.map(([a, b]): Box => [a, b, 3, 7]),
        color
      ) +
      boxes(
        list.map(([a, b]): Box => [a, b, 1, 7]),
        COLORS.white
      )
    );
  };
  const crystal = (dx: number, h: number) => {
    const rows = Array.from({ length: Math.ceil(h / 4) }, (_, i) => ({
      w: Math.min(14, 2 + i * 2),
      y: FLOOR - h + i * 4,
    }));
    return (
      boxes(
        rows.map(({ w, y }): Box => [x + dx - w / 2, y, w, 4]),
        color
      ) +
      boxes(
        rows.map(({ w, y }): Box => [x + dx - w / 2, y, Math.ceil(w / 4), 4]),
        COLORS.white
      )
    );
  };
  const spikes: Array<[number, number]> = [
    [-32, 20],
    [-14, 34],
    [6, 42],
    [28, 26],
  ];
  return (
    during(cloud, at(CAST - 0.2), at(GONE), cycle) +
    frames([0, 1, 2, 3, 4, 5].map(hail), CAST, HIT + 0.1, at, cycle) +
    spikes
      .map(([dx, h], i) => during(crystal(dx, h), at(HIT - 0.1 + i * 0.07), at(GONE + 0.1), cycle))
      .join('')
  );
};

/** tool: a flurry of slashes */
const slashes: Spell = (color, at, cycle) => {
  const { x, y } = TARGET;
  const cut = (dx: number, dy: number) => {
    const points = Array.from({ length: 17 }, (_, i) => {
      const t = (i - 8) / 8;
      return { px: x + dx * t, py: y + dy * t, size: Math.round(8 * (1 - Math.abs(t))) + 2 };
    });
    const layer = (grow: number, fill: string) =>
      boxes(
        points.map(({ px, py, size }): Box => {
          const s = size + grow;
          return [px - s / 2, py - s / 2, s, s];
        }),
        fill
      );
    return layer(4, color) + layer(0, COLORS.white);
  };
  const cuts = [cut(40, 26), cut(-40, 26), cut(44, 0), cut(4, 30)];
  return (
    cuts
      .map((shape, i) => during(shape, at(CAST + i * 0.17), at(CAST + i * 0.17 + 0.14), cycle))
      .join('') +
    during(cuts[0] + cuts[1], at(HIT + 0.1), at(HIT + 0.3), cycle) +
    sparks(color, HIT + 0.2, at, cycle)
  );
};

/** design: paint thrown over the bug */
const paint: Spell = (color, at, cycle) => {
  const pots = [
    { fill: color, dx: -14, dy: -8, r: 15 },
    { fill: COLORS.gold, dx: 16, dy: -10, r: 12 },
    { fill: COLORS.sky, dx: 10, dy: 10, r: 14 },
    { fill: COLORS.lime, dx: -16, dy: 12, r: 11 },
  ];
  return pots
    .map(({ fill, dx, dy, r }, i) => {
      const [cx, cy] = [TARGET.x + dx, TARGET.y + dy];
      const from = CAST + i * 0.14;
      const flight = [0.25, 0.5, 0.75].map((t) => {
        const px = ORIGIN.x + (cx - ORIGIN.x) * t;
        const py = ORIGIN.y + (cy - ORIGIN.y) * t - 100 * t * (1 - t);
        return (
          disc(Math.round(px), Math.round(py), 6, fill) +
          disc(Math.round(px - 8), Math.round(py + 3), 3, fill)
        );
      });
      const splat =
        disc(cx, cy, r, fill) +
        ring(cx, cy, r + 2, 6, fill, 7) +
        ring(cx, cy, r + 9, 3, fill, 5) +
        boxes(
          [
            [cx - r / 2, cy, 4, r + 8],
            [cx + r / 3, cy, 3, r + 4],
          ],
          fill
        ) +
        boxes([[cx - r / 2, cy - r / 2, 4, 3]], COLORS.white);
      return (
        frames(flight, from, from + 0.18, at, cycle) +
        during(splat, at(from + 0.18), at(GONE + 0.15), cycle)
      );
    })
    .join('');
};

/** ai: a network of nodes collapses into a black hole */
const blackHole: Spell = (color, at, cycle) => {
  const { x, y } = TARGET;
  const nodes = (radius: number, turn: number) => {
    const points = Array.from({ length: 8 }, (_, i) => {
      const angle = (i * Math.PI) / 4 + turn;
      return [x + radius * Math.cos(angle), y + radius * 0.75 * Math.sin(angle)];
    });
    const links = points.flatMap(([px, py], i): Box[] => {
      const [qx, qy] = points[(i + 3) % points.length];
      return Array.from({ length: 7 }, (_, k): Box => {
        const t = (k + 1) / 8;
        return [px + (qx - px) * t, py + (qy - py) * t, 1, 1];
      });
    });
    return (
      boxes(links, color) +
      boxes(
        points.map(([px, py]): Box => [px - 3, py - 3, 6, 6]),
        color
      ) +
      boxes(
        points.map(([px, py]): Box => [px - 1, py - 1, 2, 2]),
        COLORS.white
      )
    );
  };
  const hole = (r: number) =>
    disc(x, y, r + 5, color) + disc(x, y, r + 2, COLORS.white) + disc(x, y, r, COLORS.black);
  return (
    frames(
      [44, 38, 32, 26, 20].map((radius, i) => nodes(radius, i * 0.35) + (i > 1 ? hole(i * 3) : '')),
      CAST - 0.1,
      HIT,
      at,
      cycle
    ) +
    frames([hole(18), hole(24), hole(15), hole(6)], HIT, GONE, at, cycle) +
    during(
      boxes(
        [
          [x - 44, y - 1, 88, 2],
          [x - 1, y - 40, 2, 64],
          [x - 14, y - 3, 28, 6],
          [x - 3, y - 14, 6, 28],
        ],
        COLORS.white
      ),
      at(GONE),
      at(GONE + 0.15),
      cycle
    )
  );
};

/** app: a lobbed bomb */
const bomb: Spell = (color, at, cycle) => {
  const flight = Array.from({ length: 6 }, (_, i) => {
    const t = i / 5;
    const x = Math.round(ORIGIN.x + (TARGET.x - ORIGIN.x) * t);
    const y = Math.round(ORIGIN.y - 8 - 140 * t * (1 - t));
    return (
      disc(x, y, 9, color) +
      disc(x, y, 7, '#282838') +
      boxes([[x - 4, y - 4, 3, 3]], COLORS.white) +
      boxes([[x + 4, y - 12, 2, 5]], COLORS.silver) +
      boxes([[x + 3 + (i % 2) * 2, y - 16, 4, 4]], COLORS.gold)
    );
  });
  const { x, y } = TARGET;
  const blast = (r: number) =>
    ring(x, y, r + 4, 10, color) +
    disc(x, y, r, color) +
    disc(x, y, Math.round(r * 0.72), COLORS.gold) +
    disc(x, y, Math.round(r * 0.4), COLORS.white);
  const smoke = ring(x, y, 28, 12, COLORS.gray, 9) + ring(x, y, 16, 10, COLORS.silver, 6);
  return (
    frames(flight, CAST, HIT, at, cycle) +
    frames([blast(12), blast(22), blast(28), smoke], HIT, GONE + 0.15, at, cycle)
  );
};

export const SPELLS: Record<Genre, Spell> = {
  language: fire,
  frontend: rainbow,
  backend: thunder,
  database: cylinders,
  cloud: blizzard,
  tool: slashes,
  design: paint,
  ai: blackHole,
  app: bomb,
};
