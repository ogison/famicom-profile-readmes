/**
 * Fixed wording in the quest scenes. User-supplied text is drawn as given.
 *
 * Keep every message within 28 characters, the width of a message window. Names are cut to
 * 7 (skills) or 10 characters, bosses to 15, skills to 12, and damage has up to 4 digits.
 * A genre and its spell share one line: up to 10 and 16 characters.
 */

import type { Genre } from './genres';
import type { CharacterId } from './sprites';

const ja = {
  characters: {
    hero: 'ゆうしゃ',
    mage: 'まほうつかい',
    warrior: 'せんし',
    ninja: 'にんじゃ',
    fighter: 'かくとうか',
  } as Record<CharacterId, string>,
  status: 'つよさ',
  equipment: 'そうび',
  weapon: 'ぶき',
  armor: 'よろい',
  shield: 'たて',
  item: 'どうぐ',
  greeting: 'やあ よくきたね。,ここは エンジニアの むらだよ。',
  talk: 'はなす',
  contact: 'いつでも へんじを まっている。',
  letter: (name: string) => `${name}は てがみを てにいれた!`,
  mail: 'メール',
  web: 'サイト',
  firstQuest: 'さいしょの ぼうけん',
  boss: 'しめきりドラゴン',
  attack: (name: string) => `${name}の コミット!`,
  damage: (boss: string, amount: number) => `${boss}に ${amount}の ダメージ!`,
  threat: 'しかし しめきりは せまってくる!',
  victory: (boss: string) => `${boss}を たおした!`,
  skills: 'わざ',
  cast: (name: string, skill: string) => `${name}は ${skill}を となえた!`,
  genres: {
    language: 'プログラミング',
    frontend: 'フロントエンド',
    backend: 'バックエンド',
    database: 'データベース',
    cloud: 'クラウド',
    tool: 'ツール',
    design: 'デザイン',
    ai: 'AI',
    app: 'アプリ・ゲーム',
  } as Record<Genre, string>,
  spells: {
    language: 'コードファイア',
    frontend: 'レインボービーム',
    backend: 'サンダーサーバー',
    database: 'データプレス',
    cloud: 'クラウドブリザード',
    tool: 'れんぞくぎり',
    design: 'ペイントスプラッシュ',
    ai: 'ディープブラックホール',
    app: 'アプリボム',
  } as Record<Genre, string>,
  bugsCleared: 'バグを ぜんめつさせた!',
  chestOpened: 'たからばこを あけた!',
  chestEmpty: 'しかし なかみは からっぽだった…',
  error: 'エラーが はっせいした!',
};

export type Messages = typeof ja;

const en: Messages = {
  characters: {
    hero: 'HERO',
    mage: 'MAGE',
    warrior: 'WARRIOR',
    ninja: 'NINJA',
    fighter: 'FIGHTER',
  },
  status: 'STATUS',
  equipment: 'EQUIP',
  weapon: 'WEAPON',
  armor: 'ARMOR',
  shield: 'SHIELD',
  item: 'ITEM',
  greeting: 'Welcome traveler!,This is a village of devs.',
  talk: 'TALK',
  contact: 'Awaiting your reply.',
  letter: (name) => `${name} got a letter!`,
  mail: 'MAIL',
  web: 'WEB',
  firstQuest: 'The first quest',
  boss: 'DEADLINE DRAGON',
  attack: (name) => `${name} commits!`,
  damage: (boss, amount) => `${boss} takes ${amount}!`,
  threat: 'But the deadline looms...',
  victory: (boss) => `${boss} was slain!`,
  skills: 'SKILLS',
  cast: (name, skill) => `${name} casts ${skill}!`,
  genres: {
    language: 'LANGUAGE',
    frontend: 'FRONTEND',
    backend: 'BACKEND',
    database: 'DATABASE',
    cloud: 'CLOUD',
    tool: 'TOOL',
    design: 'DESIGN',
    ai: 'AI',
    app: 'APP/GAME',
  },
  spells: {
    language: 'CODE FIRE',
    frontend: 'RAINBOW BEAM',
    backend: 'SERVER THUNDER',
    database: 'DATA PRESS',
    cloud: 'CLOUD BLIZZARD',
    tool: 'RAPID SLASH',
    design: 'PAINT SPLASH',
    ai: 'DEEP BLACK HOLE',
    app: 'APP BOMB',
  },
  bugsCleared: 'All bugs are squashed!',
  chestOpened: 'You opened the chest!',
  chestEmpty: 'But it was empty...',
  error: 'An error appeared!',
};

/** To add a language, add an entry here */
const MESSAGES: Record<string, Messages> = { ja, en };

/** Japanese is the default, including for unknown languages */
export function getMessages(lang?: string): Messages {
  const key = (lang ?? '').toLowerCase().split('-')[0];
  return Object.prototype.hasOwnProperty.call(MESSAGES, key) ? MESSAGES[key] : ja;
}
