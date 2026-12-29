/**
 * Talk scene: the character paces by the mailbox until a bird delivers a letter.
 */

import { getMessages } from './i18n';
import { ground, mountainHeights, ridge, scroll } from './landscape';
import {
  bands,
  blink,
  COLORS,
  during,
  duringAll,
  moves,
  panel,
  rect,
  scene,
  SCREEN_WIDTH,
  sprite,
  text,
  toChars,
  typedText,
} from './pixel';
import type { SceneQuery } from './scenes';
import {
  BIRD_FRAMES,
  BIRD_PALETTE,
  getCharacter,
  LETTER,
  LETTER_PALETTE,
  MAILBOX,
  MAILBOX_PALETTE,
} from './sprites';

const ARENA_HEIGHT = 120;
const FLOOR = 98;
/** Movement is worked out in steps of this many seconds */
const TICK = 0.1;

/** Left edge of the character: the two ends of the pacing, and next to the mailbox */
const PACE_LEFT = 44;
const PACE_RIGHT = 100;
const GOAL = 152;
/** Dots per tick */
const WALK = 2;
const RUN = 4;
const LEG = (PACE_RIGHT - PACE_LEFT) / WALK;

const MAILBOX_X = 188;
const DROP_Y = 40;
/** Ticks for the letter to fall, for the surprise, and for the celebration */
const FALL = 4;
const SURPRISE = 8;
const JOY = 44;

type Interval = [number, number];

function house(x: number, roof: string, roofShade: string): string {
  const wallTop = FLOOR - 26;
  const roofRows = Array.from({ length: 7 }, (_, i) => {
    const inset = 14 - i * 2;
    const y = wallTop - 19 + i * 3;
    return (
      rect(x - 4 + inset, y, 52 - inset * 2, 3, roof) +
      rect(x - 4 + inset, y + 2, 52 - inset * 2, 1, roofShade)
    );
  }).join('');
  const smoke = [0, 1, 2]
    .map((i) =>
      during(
        rect(x + 33 + i * 3, wallTop - 32 - i * 6, 5 + i, 4 + i, COLORS.white),
        i * 0.6,
        i * 0.6 + 0.9,
        2.4
      )
    )
    .join('');
  return (
    smoke +
    rect(x + 32, wallTop - 24, 7, 14, COLORS.maroon) +
    rect(x + 31, wallTop - 26, 9, 3, COLORS.gray) +
    rect(x, wallTop, 44, 26, COLORS.cream) +
    rect(x, wallTop + 2, 44, 2, '#C87848') +
    rect(x, wallTop + 2, 2, 24, '#C87848') +
    rect(x + 42, wallTop + 2, 2, 24, '#C87848') +
    roofRows +
    rect(x + 7, FLOOR - 18, 11, 18, COLORS.brown) +
    rect(x + 15, FLOOR - 9, 1, 2, COLORS.gold) +
    rect(x + 25, FLOOR - 18, 12, 10, COLORS.brown) +
    rect(x + 26, FLOOR - 17, 10, 8, COLORS.sky) +
    rect(x + 30, FLOOR - 17, 1, 8, COLORS.brown) +
    rect(x + 26, FLOOR - 13, 10, 1, COLORS.brown)
  );
}

function tree(x: number): string {
  const rows: Array<[number, number]> = [
    [5, 12],
    [2, 18],
    [0, 22],
    [0, 22],
    [1, 20],
    [4, 14],
  ];
  return (
    rect(x + 8, FLOOR - 16, 6, 16, COLORS.brown) +
    rows
      .map(
        ([dx, w], i) =>
          rect(x + dx, FLOOR - 44 + i * 5, w, 5, COLORS.green) +
          rect(x + dx + w - 5, FLOOR - 44 + i * 5, 5, 5, COLORS.darkGreen)
      )
      .join('') +
    rect(x + 5, FLOOR - 37, 4, 2, COLORS.lime) +
    rect(x + 9, FLOOR - 27, 4, 2, COLORS.lime)
  );
}

function village(): string {
  const cloud = (x: number, y: number) =>
    rect(x + 8, y, 14, 4, COLORS.white) +
    rect(x + 3, y + 4, 26, 4, COLORS.white) +
    rect(x, y + 8, 34, 3, COLORS.white) +
    rect(x + 4, y + 11, 24, 2, '#A4E4FC');
  const clouds = [0, SCREEN_WIDTH]
    .map((shift) => cloud(shift + 14, 12) + cloud(shift + 108, 26) + cloud(shift + 196, 8))
    .join('');
  const hills = (waves: Array<[number, number]>, base: number, fill: string) =>
    ridge(FLOOR, mountainHeights(64, base, waves), 4, fill);

  return (
    bands(
      [
        [COLORS.sky, 0],
        ['#78D0FC', 40],
        ['#A4E4FC', 64],
      ],
      FLOOR
    ) +
    scroll(clouds, SCREEN_WIDTH, 48) +
    hills([[2, 18]], 18, '#B8F8B8') +
    hills([[3, 12]], 8, '#58D854') +
    house(8, COLORS.red, COLORS.maroon) +
    house(100, '#D88020', '#984800') +
    tree(226) +
    ground(FLOOR, ARENA_HEIGHT - FLOOR)
  );
}

/** Speech balloon, 16x17 including the tail */
function balloon(content: string, x: number, y: number): string {
  return (
    rect(x + 1, y, 14, 14, COLORS.black) +
    rect(x, y + 1, 16, 12, COLORS.black) +
    rect(x + 1, y + 1, 14, 12, COLORS.white) +
    rect(x + 6, y + 13, 4, 2, COLORS.white) +
    rect(x + 5, y + 13, 1, 2, COLORS.black) +
    rect(x + 10, y + 13, 1, 2, COLORS.black) +
    rect(x + 6, y + 15, 4, 1, COLORS.black) +
    content
  );
}

/** Pairs of sparkles flashing in turn around a point */
function sparkles(x: number, y: number): string {
  const star = (dx: number, dy: number) =>
    rect(x + dx - 1, y + dy - 3, 2, 6, COLORS.white) +
    rect(x + dx - 3, y + dy - 1, 6, 2, COLORS.white) +
    rect(x + dx - 1, y + dy - 1, 2, 2, COLORS.gold);
  return (
    during(star(-18, -4) + star(17, 5), 0, 0.3, 0.6) +
    during(star(-15, 8) + star(16, -8), 0.3, 0.6, 0.6)
  );
}

/** text (comma-separated lines), name, char */
export function generateTalkSvg({ lang, text: message, char, name }: SceneQuery): string {
  const messages = getMessages(lang);
  const character = getCharacter(char);
  const owner = toChars(name ?? messages.characters[character.id], 10).join('');
  const lines = (message ?? messages.contact)
    .split(',')
    .map((line) => toChars(line.trim(), 28))
    .slice(0, 3);
  const step = 0.07;
  const typing = lines.reduce((sum, line) => sum + line.length * step + 0.3, 0.3);

  // Everything below is timed in ticks. The letter is dropped once the text can be read
  const dropped = Math.max(50, Math.ceil(typing / TICK) + 10);
  const landed = dropped + FALL;
  const pace = (tick: number) => {
    const inLeg = (tick % LEG) * WALK;
    return Math.floor(tick / LEG) % 2 ? PACE_RIGHT - inLeg : PACE_LEFT + inLeg;
  };
  const noticed = landed + SURPRISE;
  const arrived = noticed + Math.ceil((GOAL - pace(landed)) / RUN);
  const leaving = arrived + JOY;
  const end = leaving + (GOAL - PACE_LEFT) / RUN;
  const cycle = +(end * TICK).toFixed(1);
  const at = (from: number, to: number): Interval => [from * TICK, to * TICK];

  const position = (tick: number): [number, number] => {
    if (tick < landed) return [pace(tick), 0];
    // Jump in surprise, run over, hop with the letter, and go back
    if (tick < noticed) return [pace(landed), [-4, -6, -4][tick - landed] ?? 0];
    if (tick < arrived) return [Math.min(GOAL, pace(landed) + (tick - noticed) * RUN), 0];
    if (tick < leaving) {
      const hop = tick - arrived < 24 ? (tick - arrived) % 6 : 5;
      return [GOAL, [-4, -7, -4][hop] ?? 0];
    }
    return [GOAL - (tick - leaving) * RUN, 0];
  };
  const track = (locate: (tick: number) => [number, number], from = 0, to = end) => {
    const steps: Array<[number, number, number]> = [];
    for (let tick = 0; tick < end; tick++) {
      const [x, y] = locate(Math.max(from, Math.min(to, tick)));
      const last = steps[steps.length - 1];
      if (!last || last[1] !== x || last[2] !== y) steps.push([tick * TICK, x, y]);
    }
    return steps;
  };

  // Character, drawn at x = 0 and moved as a whole together with its balloons
  const top = FLOOR - 32;
  const facing = character.walk
    .map((frame, i) =>
      during(sprite(frame, character.palette, 0, top, 2), i * 0.2, (i + 1) * 0.2, 0.4)
    )
    .join('');
  const right: Interval[] = [];
  const left: Interval[] = [];
  for (let leg = 0; leg * LEG < landed; leg++) {
    (leg % 2 ? left : right).push(at(leg * LEG, Math.min(landed, (leg + 1) * LEG)));
  }
  right.push(at(landed, leaving));
  left.push(at(leaving, end));
  const dots = [0, 1, 2]
    .map((i) => during(rect(12 + i * 4, top - 12, 2, 2, COLORS.black), i * 0.4, 1.6, 1.6))
    .join('');
  const characterLayer = moves(
    duringAll(facing, right, cycle) +
      duringAll(`<g transform="translate(32 0) scale(-1 1)">${facing}</g>`, left, cycle) +
      duringAll(balloon(dots, 9, top - 18), [at(6, dropped - 10)], cycle) +
      duringAll(
        balloon(text('!', 13, top - 15, { fill: COLORS.red }), 9, top - 18),
        [at(landed, noticed)],
        cycle
      ) +
      duringAll(
        sprite(LETTER, LETTER_PALETTE, 6, top - 18, 2) + sparkles(16, top - 11),
        [at(arrived, leaving)],
        cycle
      ),
    track(position),
    cycle
  );

  // Bird: glides down to the mailbox, lets go of the letter, and climbs away
  const birdDrop = MAILBOX_X - 4;
  const entered = dropped - Math.ceil((SCREEN_WIDTH - birdDrop) / 3);
  const gone = Math.min(end, dropped + Math.ceil((birdDrop + 32) / 5));
  const birdAt = (tick: number): [number, number] => {
    const since = tick - dropped;
    return since < 0
      ? [birdDrop - since * 3, 14 + Math.round(since / 2) + (tick % 4 < 2 ? 0 : 1)]
      : [birdDrop - since * 5, 14 - Math.min(10, Math.round(since / 2)) + (tick % 4 < 2 ? 0 : 1)];
  };
  const flapping = BIRD_FRAMES.map((frame, i) =>
    during(sprite(frame, BIRD_PALETTE, 0, 0, 2), i * 0.2, (i + 1) * 0.2, 0.4)
  ).join('');
  const birdLayer = moves(
    duringAll(sprite(LETTER, LETTER_PALETTE, 6, 26, 2), [at(entered, dropped)], cycle) +
      duringAll(flapping, [at(entered, gone)], cycle),
    track(birdAt, entered, gone),
    cycle
  );

  // Drawn behind the mailbox, so that it seems to drop in
  const falling = Array.from({ length: FALL }, (_, i) =>
    duringAll(
      sprite(LETTER, LETTER_PALETTE, MAILBOX_X + 2, DROP_Y + i * i * 3, 2),
      [at(dropped + i, dropped + i + 1)],
      cycle
    )
  ).join('');
  const mailbox = moves(
    sprite(MAILBOX, MAILBOX_PALETTE, MAILBOX_X, FLOOR - 32, 2) +
      duringAll(
        rect(MAILBOX_X + 22, FLOOR - 38, 2, 16, COLORS.black) +
          rect(MAILBOX_X + 24, FLOOR - 38, 8, 6, COLORS.gold),
        [at(landed, arrived)],
        cycle
      ),
    [
      [0, 0, 0],
      [landed * TICK, 0, 2],
      [(landed + 1) * TICK, 0, -2],
      [(landed + 2) * TICK, 0, 0],
    ],
    cycle
  );

  let from = 0.3;
  const body = lines.map((line, i) => {
    const typed = typedText(line, 16, ARENA_HEIGHT + 14 + i * 14, { from, to: cycle, cycle, step });
    from += line.length * step + 0.3;
    return typed;
  });
  const windowHeight = 24 + (lines.length + 1) * 14;
  const bottom = ARENA_HEIGHT + windowHeight;

  return scene(
    bottom,
    village() +
      falling +
      mailbox +
      characterLayer +
      birdLayer +
      rect(0, ARENA_HEIGHT, SCREEN_WIDTH, windowHeight, COLORS.black) +
      panel(0, ARENA_HEIGHT, SCREEN_WIDTH, windowHeight) +
      body.join('') +
      typedText(toChars(messages.letter(owner), 28), 16, bottom - 24, {
        from: arrived * TICK,
        to: cycle,
        cycle,
        step: 0.05,
      }) +
      blink(text('▼', 232, bottom - 14))
  );
}
