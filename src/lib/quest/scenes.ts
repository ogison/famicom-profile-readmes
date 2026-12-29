/**
 * Quest scenes: one generator per API endpoint, meant to be stacked in a README.
 */

import { getMessages } from './i18n';
import { dungeon, DUNGEON_FLOOR, DUNGEON_HEIGHT, landscape, logo } from './landscape';
import {
  bands,
  blink,
  centeredText,
  COLORS,
  cursor,
  during,
  duringAll,
  gauge,
  moves,
  panel,
  rect,
  scene,
  SCREEN_WIDTH,
  shadowedText,
  sprite,
  text,
  TILE,
  toChars,
  typedText,
} from './pixel';
import {
  CHEST_CLOSED,
  CHEST_OPEN,
  CHEST_PALETTE,
  DRAGON,
  DRAGON_PALETTE,
  getCharacter,
} from './sprites';

/** Raw query parameters. Every scene fills in its own defaults; `lang` selects the
 * wording and `char` the character */
export type SceneQuery = Record<string, string | undefined>;

function int(value: string | undefined, fallback: number, max = 9999999): number {
  const parsed = parseInt(value ?? '', 10);
  return Math.max(0, Math.min(max, isNaN(parsed) ? fallback : parsed));
}

function rightText(str: string, right: number, y: number, fill?: string): string {
  const chars = toChars(str);
  return text(chars, right - chars.length * TILE, y, { fill });
}

/** Title screen. name, title */
export function generateTitleSvg({
  name = 'YOUR NAME',
  title = 'QUEST',
  char,
}: SceneQuery): string {
  const nameChars = toChars(name, 28);
  const titleChars = toChars(title, 28);
  const fit = (length: number, max: number) =>
    Math.max(1, Math.min(max, Math.floor((SCREEN_WIDTH - 24) / (Math.max(1, length) * TILE))));

  return scene(
    160,
    landscape(160, 'night', char) +
      logo(nameChars, 18, fit(nameChars.length, 2), COLORS.white, COLORS.sky) +
      logo(titleChars, 42, fit(titleChars.length, 4), COLORS.gold, COLORS.orange) +
      blink(centeredText('PRESS START', 90), 1.2)
  );
}

/** Status screen. name, job, lv, hp, maxHp, mp, maxMp, exp, gold, weapon, armor, shield, item */
export function generateStatusSvg(query: SceneQuery): string {
  const { name = 'YOUR NAME', job = 'ENGINEER' } = query;
  const t = getMessages(query.lang);
  const character = getCharacter(query.char);
  const maxHp = int(query.maxHp, 100, 999);
  const maxMp = int(query.maxMp, 100, 999);
  const hp = int(query.hp, 80, maxHp);
  const mp = int(query.mp, 40, maxMp);
  const equipment: Array<[string, string]> = [
    [t.weapon, query.weapon ?? 'TYPESCRIPT'],
    [t.armor, query.armor ?? 'REACT'],
    [t.shield, query.shield ?? 'JEST'],
    [t.item, query.item ?? 'DOCKER'],
  ];
  const valueX = 48 + Math.max(...equipment.map(([label]) => toChars(label).length)) * TILE;

  const portrait = character.walk
    .map((frame, i) =>
      during(sprite(frame, character.palette, 24, 34, 3), i * 0.4, (i + 1) * 0.4, 0.8)
    )
    .join('');

  const meter = (label: string, y: number, value: number, max: number, fill: string) =>
    text(label, 108, y) +
    gauge(132, y, 10, max ? value / max : 0, fill) +
    rightText(`${value}/${max}`, 244, y);

  return scene(
    184,
    rect(0, 0, SCREEN_WIDTH, 184, COLORS.black) +
      panel(0, 0, 96, 104, t.characters[character.id]) +
      portrait +
      panel(96, 0, 160, 104, t.status) +
      text(toChars(name, 12), 108, 17, { fill: COLORS.gold }) +
      rightText(`LV${int(query.lv, 28, 99)}`, 244, 17) +
      text(toChars(job, 17), 108, 30, { fill: COLORS.silver }) +
      meter('HP', 46, hp, maxHp, COLORS.lime) +
      meter('MP', 58, mp, maxMp, COLORS.sky) +
      text('EXP', 108, 74) +
      rightText(String(int(query.exp, 1024)), 244, 74) +
      text('GOLD', 108, 86) +
      rightText(`${int(query.gold, 256)}G`, 244, 86, COLORS.gold) +
      panel(0, 104, 256, 80, t.equipment) +
      equipment
        .map(
          ([label, value], i) =>
            text('E', 16, 122 + i * 14, { fill: COLORS.gold }) +
            text(label, 32, 122 + i * 14) +
            text(toChars(value, Math.floor((244 - valueX) / TILE)), valueX, 122 + i * 14)
        )
        .join('')
  );
}

/** Message window with typed text. text (comma-separated lines) */
export function generateMessageSvg({
  lang,
  text: message = getMessages(lang).greeting,
}: SceneQuery): string {
  const lines = message
    .split(',')
    .map((line) => toChars(line.trim(), 28))
    .slice(0, 4);
  const step = 0.07;
  const typing = lines.reduce((sum, line) => sum + line.length * step + 0.3, 0.3);
  const cycle = Math.ceil(typing + 8);
  const height = 24 + lines.length * 14;

  let from = 0.3;
  const body = lines.map((line, i) => {
    const typed = typedText(line, 16, 14 + i * 14, { from, to: cycle, cycle, step });
    from += line.length * step + 0.3;
    return typed;
  });

  return scene(
    height,
    rect(0, 0, SCREEN_WIDTH, height, COLORS.black) +
      panel(0, 0, SCREEN_WIDTH, height) +
      body.join('') +
      blink(text('▼', 232, height - 14))
  );
}

/** One menu row, for use inside <summary> or a link. text, hint */
export function generateCommandSvg({
  lang,
  text: label = getMessages(lang).talk,
  hint = '',
}: SceneQuery): string {
  return scene(
    24,
    panel(0, 0, SCREEN_WIDTH, 24) +
      blink(cursor(12, 9)) +
      text(toChars(label, 12), 22, 8) +
      text(toChars(hint, 15), 124, 8, { fill: COLORS.silver })
  );
}

/** One save slot, so each image can link to its own repository. no, name, lv, text, clear */
export function generateSaveSvg(query: SceneQuery): string {
  const { name = 'PROJECT-A', text: description = getMessages(query.lang).firstQuest } = query;
  const cleared = query.clear === 'true' || query.clear === '1';
  return scene(
    40,
    rect(0, 0, SCREEN_WIDTH, 40, COLORS.black) +
      panel(0, 0, SCREEN_WIDTH, 40) +
      blink(cursor(10, 10)) +
      text(String(int(query.no, 1, 9)), 18, 10) +
      text(toChars(name, 20), 34, 10, { fill: COLORS.gold }) +
      rightText(`LV${int(query.lv, 1, 99)}`, 244, 10) +
      text(toChars(description, 20), 34, 23) +
      (cleared ? rightText('CLEAR', 244, 23, COLORS.lime) : '')
  );
}

/** Battle against a boss whose HP is a goal. name, boss, hp, maxHp, damage */
export function generateBossSvg(query: SceneQuery): string {
  const t = getMessages(query.lang);
  const name = toChars(query.name ?? t.characters[getCharacter(query.char).id], 10).join('');
  const boss = toChars(query.boss ?? t.boss, 15).join('');
  const maxHp = Math.max(1, int(query.maxHp, 999, 9999));
  const hp = int(query.hp, 412, maxHp);
  const damage = int(query.damage, 128, 9999);
  const before = Math.min(maxHp, hp + damage);

  const cycle = 10;
  const hit = 2;
  const arena = 120;
  const dragon = sprite(DRAGON, DRAGON_PALETTE, 90, 44);

  // Hover, two flickers when hit, then a lunge
  const animatedDragon = `<g>${dragon}<animate attributeName="visibility" calcMode="discrete" values="visible;hidden;visible;hidden;visible" keyTimes="0;0.2;0.22;0.24;0.26" dur="${cycle}s" repeatCount="indefinite"/><animateTransform attributeName="transform" type="translate" calcMode="discrete" values="0 0;0 -2;0 0;4 0;0 0;0 -2;0 0;0 -2;0 6;0 0" keyTimes="0;0.08;0.16;0.2;0.26;0.34;0.42;0.5;0.62;0.68" dur="${cycle}s" repeatCount="indefinite"/></g>`;

  const slash = [0, 1, 2]
    .map((i) =>
      during(
        Array.from({ length: 14 }, (_, k) =>
          rect(150 - i * 14 - k * 2, 52 + i * 6 + k * 3, 5, 3, COLORS.white)
        ).join(''),
        hit - 0.3 + i * 0.1,
        hit - 0.2 + i * 0.1,
        cycle
      )
    )
    .join('');

  const hpWindow = (value: number) =>
    gauge(16, 17, 16, value / maxHp, value / maxHp < 0.3 ? COLORS.red : COLORS.lime) +
    rightText(`${value}/${maxHp}`, 160, 17);

  return scene(
    176,
    bands(
      [
        ['#000000', 0],
        [COLORS.navy, 34],
        [COLORS.purple, 62],
        [COLORS.magenta, 82],
      ],
      96
    ) +
      rect(0, 96, SCREEN_WIDTH, 24, '#401050') +
      [98, 102, 108, 116]
        .map((y, i) => rect(0, y, SCREEN_WIDTH, 1 + (i >> 1), '#682070'))
        .join('') +
      animatedDragon +
      slash +
      during(
        text(String(damage), 172, 58, { fill: '#000000', scale: 2 }) +
          text(String(damage), 170, 56, { fill: COLORS.gold, scale: 2 }),
        hit + 0.2,
        hit + 1.6,
        cycle
      ) +
      panel(0, 0, 176, 32, boss) +
      during(hpWindow(before), 0, hit + 0.2, cycle) +
      during(hpWindow(hp), hit + 0.2, cycle, cycle) +
      rect(0, arena, SCREEN_WIDTH, 56, COLORS.black) +
      panel(0, arena, SCREEN_WIDTH, 56) +
      typedText(toChars(t.attack(name)), 16, 134, { from: 0.4, to: cycle, cycle }) +
      typedText(toChars(t.damage(boss, damage)), 16, 147, {
        from: hit + 0.4,
        to: cycle,
        cycle,
        step: 0.05,
      }) +
      typedText(toChars(hp ? t.threat : t.victory(boss)), 16, 160, {
        from: 5.6,
        to: cycle,
        cycle,
        step: 0.05,
      })
  );
}

/** Reward for the hidden command: a chest that opens in a burst of light, but is empty. char */
export function generateChestSvg({ lang, char }: SceneQuery): string {
  const t = getMessages(lang);
  const { palette, walk } = getCharacter(char);
  // Kept short: inside a closed <details> the animation is already running, so the chest may
  // first be seen at any point of the cycle
  const cycle = 8;
  const open = 1;
  const empty = 2.6;
  const chestX = 146;
  const chestCenter = chestX + 20;
  const standing = (rows: string[], x: number, colors: Record<string, string>, sink = 2) =>
    sprite(rows, colors, x, DUNGEON_FLOOR + sink - rows.length * 2, 2);

  // Rattles before it opens
  const chest =
    moves(
      during(standing(CHEST_CLOSED, chestX, CHEST_PALETTE, 6), 0, open, cycle),
      [
        [0, 0, 0],
        [0.3, 2, 0],
        [0.4, -2, 0],
        [0.5, 2, 0],
        [0.6, -2, 0],
        [0.7, 2, 0],
        [0.8, 0, 0],
      ],
      cycle
    ) + during(standing(CHEST_OPEN, chestX, CHEST_PALETTE, 6), open, cycle, cycle);

  const mouth = DUNGEON_FLOOR - 14;
  const rays = [0, 1]
    .map((phase) =>
      duringAll(
        [-3, -2, -1, 0, 1, 2, 3]
          .map((ray) => {
            const long = (ray + 3) % 2 === phase;
            return Array.from({ length: long ? 9 : 6 }, (_, k) =>
              rect(
                chestCenter - 2 + ray * (4 + k * 2),
                mouth - 6 - k * 6,
                4,
                4,
                k % 2 ? COLORS.white : COLORS.gold
              )
            ).join('');
          })
          .join(''),
        Array.from({ length: 6 }, (_, i): [number, number] => {
          const from = open + (i * 2 + phase) * 0.12;
          return [from, from + 0.12];
        }),
        cycle
      )
    )
    .join('');

  // Hops for joy while the light lasts, then stands speechless
  const heroX = 84;
  const hero = moves(
    walk
      .map((frame, i) =>
        during(
          during(standing(frame, heroX, palette), i * 0.25, (i + 1) * 0.25, 0.5),
          0,
          empty,
          cycle
        )
      )
      .join('') + during(standing(walk[0], heroX, palette), empty, cycle, cycle),
    [
      [0, 0, 0],
      ...[open + 0.2, open + 0.7].flatMap(
        (from): Array<[number, number, number]> => [
          [from, 0, -6],
          [from + 0.1, 0, -10],
          [from + 0.2, 0, -6],
          [from + 0.3, 0, 0],
        ]
      ),
    ],
    cycle
  );
  const speechless = [0, 1, 2]
    .map((i) =>
      during(
        rect(heroX + 8 + i * 6, DUNGEON_FLOOR - 40, 3, 3, COLORS.white),
        empty + 0.2 + i * 0.3,
        cycle,
        cycle
      )
    )
    .join('');

  return scene(
    DUNGEON_HEIGHT + 44,
    dungeon() +
      chest +
      rays +
      hero +
      speechless +
      rect(0, DUNGEON_HEIGHT, SCREEN_WIDTH, 44, COLORS.black) +
      panel(0, DUNGEON_HEIGHT, SCREEN_WIDTH, 44) +
      typedText(toChars(t.chestOpened), 16, DUNGEON_HEIGHT + 12, { from: open, to: cycle, cycle }) +
      typedText(toChars(t.chestEmpty), 16, DUNGEON_HEIGHT + 26, { from: empty, to: cycle, cycle })
  );
}

/** Staff roll, then a CONTINUE? countdown. credits (ROLE:NAME, comma-separated), message */
export function generateEndingSvg({
  credits = 'PLANNING:YOUR NAME,PROGRAM:YOUR NAME,DEBUG:YOUR NAME,SPECIAL THANKS:AND YOU',
  message = 'THANK YOU FOR PLAYING!',
  char,
}: SceneQuery): string {
  const height = 176;
  const entries = credits
    .split(',')
    .slice(0, 12)
    .map((entry) => entry.split(':').map((part) => part.trim()));

  const rowHeight = 40;
  const rollHeight = entries.length * rowHeight;
  const rollSeconds = Math.ceil((height + rollHeight) / 22);
  const cycle = rollSeconds + 14;
  const roll = entries
    .map(
      ([role, person = ''], i) =>
        shadowedText(toChars(role, 28), height + i * rowHeight, { fill: COLORS.gold }) +
        shadowedText(toChars(person, 28), height + i * rowHeight + 13)
    )
    .join('');

  const countdown = Array.from({ length: 10 }, (_, i) => {
    const from = rollSeconds + 3 + i;
    return during(
      shadowedText([String(9 - i)], 82, { fill: COLORS.gold, scale: 3 }),
      from,
      from + 1,
      cycle
    );
  }).join('');

  const rolling = `<g>${roll}<animateTransform attributeName="transform" type="translate" values="0 0;0 ${-(
    height + rollHeight
  )};0 ${-(height + rollHeight)}" keyTimes="0;${(rollSeconds / cycle).toFixed(4)};1" dur="${cycle}s" repeatCount="indefinite"/></g>`;

  return scene(
    height,
    landscape(height, 'dawn', char, rolling) +
      during(shadowedText(toChars(message, 28), 36), rollSeconds, cycle, cycle) +
      during(shadowedText(toChars('CONTINUE?'), 64), rollSeconds + 3, cycle, cycle) +
      countdown
  );
}
