/**
 * Skill scene: the character casts each skill in turn and every cast squashes a bug.
 * Skills are listed in pages, and each genre has its own attack (see spells.ts).
 */

import { getTechColor } from '../generateMarioSvg';
import { GENRE_COLORS, parseSkill, type Skill } from './genres';
import { getMessages } from './i18n';
import { dungeon, DUNGEON_FLOOR, DUNGEON_HEIGHT } from './landscape';
import {
  blink,
  centeredText,
  COLORS,
  cursor,
  during,
  duringAll,
  moves,
  panel,
  rect,
  scene,
  SCREEN_WIDTH,
  sprite,
  text,
  TILE,
  toChars,
  typedText,
} from './pixel';
import type { SceneQuery } from './scenes';
import { CAST, GONE, HIT, SPELLS, TARGET, TURN } from './spells';
import { BUG, BUG_PALETTE, BUG_SHELLS, getCharacter } from './sprites';

const PAGE_SIZE = 6;
const MAX_SKILLS = PAGE_SIZE * 4;
/** Turns speed up to keep the battle near this many seconds, but never below MIN_TURN */
const BATTLE_SECONDS = 28;
const MIN_TURN = 1.5;
const FANFARE = 4;

type Interval = [number, number];
type Step = [number, number, number];

/** Brand color of a skill, or its genre's color when that is unknown or too dark for the dungeon */
function spellColor({ name, genre }: Skill): string {
  const color = getTechColor(name).bg;
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(color.slice(i, i + 2), 16));
  const isUnknown = color === getTechColor('').bg;
  return isUnknown || r * 0.3 + g * 0.6 + b * 0.1 < 60 ? GENRE_COLORS[genre] : color;
}

/** skills (comma-separated; NAME or NAME:GENRE), name, char */
export function generateSkillsSvg({
  lang,
  skills = 'TypeScript,React,Python,Docker',
  char,
  name,
}: SceneQuery): string {
  const messages = getMessages(lang);
  const character = getCharacter(char);
  const hero = toChars(name ?? messages.characters[character.id], 7).join('');
  const entries = skills
    .split(',')
    .map((entry) => entry.trim())
    .filter((entry) => entry.length > 0);
  const list = entries.slice(0, MAX_SKILLS).map(parseSkill);

  const turn = Math.max(MIN_TURN, Math.min(TURN, BATTLE_SECONDS / Math.max(1, list.length)));
  const battleEnd = list.length * turn;
  const cycle = +(battleEnd + FANFARE).toFixed(2);
  /** Scene time of a moment within the i-th turn */
  const at = (i: number, time: number) => (i + time / TURN) * turn;
  const turns = list.map((_, i) => i);

  // Character: walks on the spot, attacks on each cast, hops during the fanfare
  const heroY = DUNGEON_FLOOR - 32 + 2;
  const attacks = turns.map((i): Interval => [at(i, CAST - 0.1), at(i, HIT + 0.2)]);
  const idles = [...attacks, [cycle, cycle]].map(([to], i): Interval => [
    i ? attacks[i - 1][1] : 0,
    to,
  ]);
  const walking = character.walk
    .map((frame, i) =>
      during(sprite(frame, character.palette, 36, heroY, 2), i * 0.25, (i + 1) * 0.25, 0.5)
    )
    .join('');
  const hops = Array.from({ length: 6 }, (_, i): Step[] => {
    const start = battleEnd + 0.4 + i * 0.5;
    return [
      [start, 0, -6],
      [start + 0.1, 0, -10],
      [start + 0.2, 0, -6],
      [start + 0.3, 0, 0],
    ];
  }).flat();
  const heroLayer =
    moves(duringAll(walking, idles, cycle), [[0, 0, 0], ...hops], cycle) +
    duringAll(sprite(character.attack, character.palette, 44, heroY, 2), attacks, cycle);

  // Bugs: hop in, flash when hit, vanish. One copy per color, reused across turns
  const bugX = TARGET.x - 30;
  const bugY = DUNGEON_FLOOR - 46;
  const white = Object.fromEntries('klyfwbsh'.split('').map((key) => [key, COLORS.white]));
  const bugs = BUG_SHELLS.map((shell, color) =>
    duringAll(
      sprite(BUG, { ...BUG_PALETTE, ...shell }, bugX, bugY, 2),
      turns
        .filter((i) => i % BUG_SHELLS.length === color)
        .flatMap((i): Interval[] => [
          [at(i, 0.1), at(i, HIT)],
          [at(i, HIT + 0.15), at(i, HIT + 0.3)],
        ]),
      cycle
    )
  );
  const flashes = duringAll(
    sprite(BUG, white, bugX, bugY, 2),
    turns.flatMap((i): Interval[] => [
      [at(i, HIT), at(i, HIT + 0.15)],
      [at(i, HIT + 0.3), at(i, GONE)],
    ]),
    cycle
  );
  const bugPath: Step[] = [
    [0.1, 72, 0],
    [0.2, 48, -8],
    [0.3, 24, 0],
    [0.4, 12, -6],
    [0.5, 0, 0],
    [HIT, 4, 0],
    [HIT + 0.15, 0, 0],
    [HIT + 0.3, 6, 0],
  ];
  const bugLayer = moves(
    bugs.join('') + flashes,
    [[0, 72, 0], ...turns.flatMap((i) => bugPath.map(([time, x, y]): Step => [at(i, time), x, y]))],
    cycle
  );

  const casts = list
    .map((skill, i) => {
      const damage = String(64 + ((i * 37) % 90) * 2);
      const damageX = TARGET.x - damage.length * TILE;
      return (
        SPELLS[skill.genre](spellColor(skill), (time) => at(i, time), cycle) +
        during(
          text(damage, damageX + 2, 38, { fill: COLORS.black, scale: 2 }) +
            text(damage, damageX, 36, { scale: 2 }),
          at(i, HIT + 0.2),
          at(i, GONE + 0.5),
          cycle
        ) +
        during(
          text('EXP+10', TARGET.x - 24, 84, { fill: COLORS.gold }),
          at(i, GONE + 0.5),
          at(i, TURN),
          cycle
        )
      );
    })
    .join('');

  const lines = list
    .map((skill, i) =>
      typedText(toChars(messages.cast(hero, toChars(skill.name, 12).join('')), 28), 16, 13, {
        from: at(i, 0.2),
        to: at(i, TURN),
        cycle,
        step: 0.025 * (turn / TURN),
      })
    )
    .join('');

  // Menu: one page of skills at a time, with the genre and attack of the current one below
  const pageCount = Math.ceil(list.length / PAGE_SIZE);
  const rows = Math.ceil(Math.min(list.length, PAGE_SIZE) / 2);
  const menuHeight = 40 + rows * 13;
  const footerY = DUNGEON_HEIGHT + 20 + rows * 13;
  const pages = Array.from({ length: pageCount }, (_, page) => {
    const first = page * PAGE_SIZE;
    const isLast = page === pageCount - 1;
    const items = list
      .slice(first, first + PAGE_SIZE)
      .map((skill, slot) => {
        const x = (slot % 2) * 118;
        const y = DUNGEON_HEIGHT + 17 + Math.floor(slot / 2) * 13;
        const fill = spellColor(skill);
        const label = toChars(skill.name, 12);
        const spell = toChars(messages.spells[skill.genre], 16);
        const current =
          cursor(x + 12, y) +
          text(label, x + 30, y, { fill: COLORS.gold }) +
          text(messages.genres[skill.genre], 20, footerY, { fill: COLORS.silver }) +
          text(spell, 240 - spell.length * TILE, footerY, { fill: GENRE_COLORS[skill.genre] });
        return (
          rect(x + 20, y, 7, 7, fill) +
          text(label, x + 30, y) +
          during(current, at(first + slot, 0), at(first + slot, TURN), cycle)
        );
      })
      .join('');
    if (pageCount === 1) return items;

    // Say so when the list was cut, rather than dropping skills silently
    const hidden = isLast ? entries.length - list.length : 0;
    const label = `${page + 1}/${pageCount}${hidden ? ` +${hidden}` : ''}`;
    const labelX = 236 - label.length * TILE;
    const indicator =
      rect(labelX - 4, DUNGEON_HEIGHT, label.length * TILE + 8, 11, COLORS.black) +
      text(label, labelX, DUNGEON_HEIGHT + 3, { fill: COLORS.gold });
    return during(
      items + indicator,
      at(first, 0),
      isLast ? cycle : at(first + PAGE_SIZE, 0),
      cycle
    );
  });

  const fanfare = during(
    text(messages.bugsCleared, 16, 13) +
      blink(centeredText('LEVEL UP!', 36, { fill: COLORS.gold, scale: 2 }), 0.8),
    battleEnd,
    cycle,
    cycle
  );

  return scene(
    DUNGEON_HEIGHT + menuHeight,
    dungeon() +
      heroLayer +
      bugLayer +
      casts +
      panel(4, 2, SCREEN_WIDTH - 8, 28) +
      lines +
      fanfare +
      rect(0, DUNGEON_HEIGHT, SCREEN_WIDTH, menuHeight, COLORS.black) +
      panel(0, DUNGEON_HEIGHT, SCREEN_WIDTH, menuHeight, messages.skills) +
      pages.join('')
  );
}
