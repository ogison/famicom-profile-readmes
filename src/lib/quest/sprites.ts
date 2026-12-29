/**
 * Original pixel art for the quest scenes. One character per dot; "." is transparent.
 */

import { COLORS } from './pixel';

/** Clear everything from a column on and widen to the 22 dots of an attack pose */
function withoutWeapon(rows: string[], column: number): string[] {
  return rows.map((row) => row.slice(0, column).padEnd(22, '.'));
}

const HERO_PALETTE = {
  R: COLORS.red,
  H: COLORS.brown,
  S: COLORS.cream,
  K: '#181818',
  B: COLORS.blue,
  W: COLORS.white,
  G: COLORS.silver,
  Y: COLORS.gold,
};

const HERO_UPPER = [
  '.....HHHHHH.....',
  '....HHHHHHHH....',
  '...HHHHHHHHH....',
  '...YYYYYYYYYY...',
  '...HHSSSKSSK....',
  '...HHSSSKSSK....',
  '....HSSSSSSS..G.',
  '.....SSSSSS...G.',
  '..RRRBBBBBB...G.',
  '.RRRBBBBBBBB..G.',
  '.RRRBBBBBBBSS.G.',
  'RRRRBBYYBBBSSYYY',
];

const HERO_FRAMES = [
  [...HERO_UPPER, 'RRR.BBBBBB....H.', 'RR..BBB.BBB.....', '...HHH...HHH....', '...HHHH..HHHH...'],
  [...HERO_UPPER, '.RRRBBBBBB....H.', '..RR.BBBBB......', '.....HHHHH......', '.....HHHHHH.....'],
];

const HERO_ATTACK = [
  ...withoutWeapon(HERO_UPPER, 14).slice(0, 9),
  '.RRRBBBBBBBB..Y.......',
  '.RRRBBBBBBSSSSYGGGGGGG',
  'RRRRBBYYBBBB..Y.......',
  'RRR.BBBBBBB...........',
  'RR.BBBB..BBB..........',
  '..HHH.....HHH.........',
  '..HHHH....HHHH........',
];

const MAGE_PALETTE = {
  P: '#7850F8',
  D: '#4020A8',
  H: '#D86018',
  S: COLORS.cream,
  K: '#181818',
  Y: COLORS.gold,
  T: COLORS.brown,
  O: COLORS.sky,
  W: COLORS.white,
};

const MAGE_UPPER = [
  '......PP........',
  '.....PPPP.......',
  '.....PPPPP...O..',
  '....PPPPPPP.OWO.',
  '....YYYYYYY.OOO.',
  '..PPPPPPPPPPPO..',
  '...HHSSKSSK..T..',
  '...HHSSKSSK..T..',
  '...HHSSSSSS..T..',
  '..HHPPPPPP...T..',
  '..HPPPPPPPP..T..',
  '..HPPDDPPPSSST..',
];

const MAGE_FRAMES = [
  [...MAGE_UPPER, '...PPPDPPPP..T..', '...PPPDPPPP..T..', '..PPPPDPPPPP.T..', '..DDDDDDDDDD.T..'],
  [...MAGE_UPPER, '...PPPDPPP...T..', '..PPPPDPPP...T..', '.PPPPPDPPPP..T..', '.DDDDDDDDDD..T..'],
];

const MAGE_ATTACK = [
  ...withoutWeapon(MAGE_UPPER, 11).slice(0, 5),
  '..PPPPPPPPPPP.........',
  ...withoutWeapon(MAGE_UPPER, 11).slice(6, 9),
  '..HHPPPPPP........OO..',
  '..HPPPPPPPP......OWWO.',
  '..HPPDDPPPSSTTTTTOWWO.',
  '...PPPDPPPP.......OO..',
  '...PPPDPPPP...........',
  '..PPPPDPPPPP..........',
  '..DDDDDDDDDD..........',
];

const WARRIOR_PALETTE = {
  R: COLORS.red,
  G: COLORS.silver,
  D: COLORS.gray,
  K: '#181818',
  W: COLORS.white,
  M: '#C84C0C',
  Y: COLORS.gold,
  S: COLORS.cream,
  T: COLORS.brown,
};

const WARRIOR_UPPER = [
  '...RRRR.........',
  '..RRRGGGGG......',
  '..RRGGGGGGGG.WW.',
  '..R.GGGGGGGG.WWW',
  '..R.GDDDDDDD.TWW',
  '....GDKWKKWK.TWW',
  '....GDKWKKWK.TW.',
  '....GGDDDDDD.T..',
  '.....GGGGGG..T..',
  '...GGMMMMMMG.T..',
  '..GGGMMMMMMGST..',
  '..GG.MMYYMMSST..',
];

const WARRIOR_FRAMES = [
  [
    ...WARRIOR_UPPER,
    '..DD.MMMMMM..T..',
    '.....MMM.MMM....',
    '....GGG...GGG...',
    '....DDDD..DDDD..',
  ],
  [
    ...WARRIOR_UPPER,
    '..DD.MMMMMM..T..',
    '.....MMMMMM.....',
    '......GGGG......',
    '......DDDDD.....',
  ],
];

const WARRIOR_ATTACK = [
  ...withoutWeapon(WARRIOR_UPPER, 12).slice(0, 8),
  '.....GGGGGG......WWW..',
  '...GGMMMMMMG.....WWWW.',
  '..GGGMMMMMMSSTTTTTTWW.',
  '..GG.MMYYMMSS....WWWW.',
  '..DD.MMMMMM......WWW..',
  '....MMMM.MMMM.........',
  '...GGG.....GGG........',
  '...DDDD....DDDD.......',
];

const NINJA_PALETTE = {
  N: '#0078A0',
  D: '#003C5C',
  R: COLORS.red,
  S: COLORS.cream,
  K: '#181818',
  G: COLORS.silver,
  Y: COLORS.gold,
};

const NINJA_UPPER = [
  '.....NNNNNN.....',
  '....NNNNNNNN....',
  '...NNNNNNNNN....',
  '...DDGGGGGGG....',
  '...NNSSKSSK.....',
  '...NNSSKSSK....G',
  '...NNNNNNNN...G.',
];

const NINJA_FRAMES = [
  [
    ...NINJA_UPPER,
    'RR.RRRRRRRR..G..',
    '.RRRNNNNNN..G...',
    'RR.NNNNNNNN.G...',
    '...NNNNNNNSSY...',
    '...NNDDDDNSS....',
    '...NNNNNNN......',
    '...NNN.NNNN.....',
    '..NNN....NNN....',
    '..DDDD...DDDD...',
  ],
  [
    ...NINJA_UPPER,
    '.RRRRRRRRRR..G..',
    'RR.RNNNNNN..G...',
    '.R.NNNNNNNN.G...',
    '...NNNNNNNSSY...',
    '...NNDDDDNSS....',
    '....NNNNNN......',
    '....NNNNNN......',
    '.....NNNN.......',
    '.....DDDDD......',
  ],
];

const NINJA_ATTACK = [
  ...withoutWeapon(NINJA_UPPER, 13),
  'RRRRRRRRRRR...........',
  'RRRRNNNNNN............',
  '...NNNNNNNN.Y.........',
  '...NNNNNNSSSYGGGGGGGGG',
  '...NNDDDDNN.Y.........',
  '...NNNNNNNN...........',
  '..NNNN..NNNN..........',
  '.NNN......NNN.........',
  '.DDDD.....DDDD........',
];

const FIGHTER_PALETTE = {
  H: '#A03800',
  S: COLORS.cream,
  K: '#181818',
  G: '#00A048',
  D: '#005828',
  Y: COLORS.gold,
  W: COLORS.white,
};

const FIGHTER_UPPER = [
  '....HH..........',
  '...HHH..........',
  '....HHHHHH......',
  '...HHHHHHHH.....',
  '...HHHHHHHHH....',
  '...HHSSKSSK.....',
  '...HSSSKSSK.....',
  '....SSSSSSS.....',
];

const FIGHTER_FRAMES = [
  [
    ...FIGHTER_UPPER,
    '.....SSSSS..WW..',
    '...GGGYGGG..WWW.',
    '..GGGGYGGGGSSS..',
    '.SSGGGYGGG.WW...',
    '.SS.KKKKKKSWWW..',
    '....GGGGGG......',
    '...GGG..GGG.....',
    '...DDDD.DDDD....',
  ],
  [
    ...FIGHTER_UPPER,
    '.....SSSSS......',
    '...GGGYGGG..WW..',
    '..GGGGYGGGGSWWW.',
    '.SSGGGYGGGSWW...',
    '.SS.KKKKKK.WWW..',
    '....GGGGGG......',
    '.....GGGG.......',
    '.....DDDDD......',
  ],
];

/** Flying kick */
const FIGHTER_ATTACK = [
  '..HH..................',
  '.HHH..................',
  '..HHHHHH..............',
  '.HHHHHHHH.............',
  '.HHHHHHHHH............',
  '.HHSSKSSK.............',
  '.HSSSKSSK...WW........',
  '..SSSSSSS..SWWW.......',
  '...SSSSS..SSWW........',
  'WWGGGYGGGGS...........',
  'WWSGGYGGGG......DD....',
  '.SSGGYGGGGGGGGGGDDD...',
  '...KKKKKGGGGGGGGDDD...',
  '..GGGGGGGG......DD....',
  '.GGGGG................',
  '.DDDD.................',
];

export type CharacterId = 'hero' | 'mage' | 'warrior' | 'ninja' | 'fighter';

interface Character {
  id: CharacterId;
  palette: Record<string, string>;
  /** Two 16x16 walking frames, facing right */
  walk: string[][];
  /** 22x16 attack pose */
  attack: string[];
}

const CHARACTERS: Record<CharacterId, Character> = {
  hero: { id: 'hero', palette: HERO_PALETTE, walk: HERO_FRAMES, attack: HERO_ATTACK },
  mage: { id: 'mage', palette: MAGE_PALETTE, walk: MAGE_FRAMES, attack: MAGE_ATTACK },
  warrior: {
    id: 'warrior',
    palette: WARRIOR_PALETTE,
    walk: WARRIOR_FRAMES,
    attack: WARRIOR_ATTACK,
  },
  fighter: {
    id: 'fighter',
    palette: FIGHTER_PALETTE,
    walk: FIGHTER_FRAMES,
    attack: FIGHTER_ATTACK,
  },
  ninja: { id: 'ninja', palette: NINJA_PALETTE, walk: NINJA_FRAMES, attack: NINJA_ATTACK },
};

/** The `char` query parameter. Unknown values give the hero */
export function getCharacter(id = 'hero'): Character {
  const key = id.toLowerCase();
  return Object.prototype.hasOwnProperty.call(CHARACTERS, key)
    ? CHARACTERS[key as CharacterId]
    : CHARACTERS.hero;
}

/** Bug enemy, 30x24. Shell colors come from BUG_SHELLS */
export const BUG_PALETTE = {
  k: '#100018',
  l: COLORS.gray,
  y: COLORS.gold,
  f: '#382850',
  w: COLORS.white,
};

export const BUG_SHELLS = [
  { b: '#00A800', s: '#005800', h: '#B8F818' },
  { b: '#D82800', s: '#580800', h: '#FCA044' },
  { b: '#6844FC', s: '#280088', h: '#B8B8F8' },
];

export const BUG = [
  '....kyykk...........kkkyyk....',
  '....kyyllk.........klllyyk....',
  '.....kkkllk.......kllkkkk.....',
  '........klkkkkkkkkklk.........',
  '........klbbbbbsbbbbkk........',
  '.......kbbbbbbbsbbbbbbk.......',
  '......kbbhhbbbbsbbssbbbk......',
  '.k...kbbhhhhbbbsbssssbbbk..kk.',
  'klkkkbbbhhhhbbbsbssssbbbbkkllk',
  'klllkbbbbhhbbbbsbbssbbbbbllllk',
  '.klllbssbbbbbbbsbbbbbsssbllkk.',
  '..kllssssbbbbbbsbbbbssssslk...',
  '...kkssskkkkkfffkkkkkksssk....',
  '....kbssbwwwfkffkfwwwssssk....',
  'kkkkkbbbfwwwwffffwwwwfssskkkkk',
  'lllllbbbfwwkkffffkkwwfssslllll',
  'lllllkbbfwwkkffffkkwwfssklllll',
  'kkkkkkkbffffffffffffffskkkkkkk',
  '...kllkkffffffffffffffkklk....',
  '..klllkkffffkkkkkkffffkkllk...',
  '.kllkk..kfffwffffwfffk..kllk..',
  'kllk.....kkffffffffkk....kllk.',
  'klk........kkkkkkkk.......kllk',
  'klk........................klk',
];

export const DRAGON_PALETTE = {
  k: '#100018',
  r: COLORS.red,
  d: COLORS.maroon,
  p: '#6844A8',
  q: '#402078',
  P: '#9878D8',
  w: COLORS.white,
  c: COLORS.cream,
  o: '#C87800',
  y: COLORS.gold,
  e: COLORS.red,
};

/** Deadline dragon, 76x64, with a clock for a belly */
export const DRAGON = [
  '..kkkkkkk...............kk........................k...............kkkkkkkk..',
  '.kPPPPPPPkkkkkk........kcck......................kck........kkkkkkPPPPPPPPk.',
  '.kPPPPPPPPPPPPPkk......kcck......................kcck......kPPPPPPPPPPPPPPk.',
  '..kpppppPPPPPPPPqk.....kccck....................kccck.....kqPPPPPPPppppppk..',
  '.kpppppppppppqqPqqk...kcccck....................kccck....kqPPqqpppppppppppk.',
  '.kpppppppppppqPPPqqk..kcccck....................kcccck..kqPPPqqpppppppppppk.',
  '.kpppppppppppPPPPqqqk.kooccck..................kcccook.kqqPPPPqpppppppppppk.',
  '.kpppppppppppPqPPPqqqkkooocck.....kkkkkkkk.....kccook.kqqPPPqPppppppppppppk.',
  '.kppppppppppPPqPPPqqqqkkooocck..kkrrroorrrkk..kccoookkqqqPPPqPPpppppppppppk.',
  '.kppppppppppPpPPqPPqqqqkoooccckkrrrrroorrrrrkkcccoookqqqPPPPPpPpppppppppppk.',
  '.kpppppppppPPpPqqPPqqqqkooookkrrrrrrroorrrrrrkkkoookqqqqPPPqPpPPppppppppppk.',
  'kppppppppppPppPqqPPPqqqqkooooykkkrrrroorrrkkkryooookqqqPPqPqPppPpppppppppppk',
  'kpppppppppPPppPpqPPPqqqqkoooryyykkkrrrrrkkkyyyyroookqqqPPqPqPppPPppppppppppk',
  'kpppppppppPppPPpqPqPPqqqkoooryyyyyykrrrrkyyyyyyrookqqqPPqqPqPPppPppppppppppk',
  'kppppppppPPppPppqPqPPdqqqkorryykkyyyrrrryyykkyyrrokqqqdPqqPqpPppPPpppppppppk',
  'kppppppppPpppPpppPqqPPdddkkrryykkyyrrrrrryykkyyrdkkdddPqqqPppPpppPpppppppppk',
  'kpppppppPPpppPpppPqqPPdddddrryykkyyrrrrrryykkyydrdddddPqqqPppPpppPPppppppppk',
  'kpppppppPpppPPpppPqqqPPddddrrrryyyrrrrrrrryydrdddddddPqqqqPppPPpppPppppppppk',
  '.kpppppPPpppPppppPqqqPPqdddrrrrrrrrrrrrrrrrrrdddddddPPqqqqPpppPpppPPppppppk.',
  '.kpppppPppppPppppPqqqqPPdddrrrrrrrrrrrrrrrrrrdddddddPqqqqqPpppPppppPppppppk.',
  '.kppppPPppppPppppPqqqqPPqdddrrrrrrrrrrrrrrrrrrdddddPPqqqqqPpppPppppPPpppppk.',
  '.kppppPppppPPppppPpqqqqPPqqdrrrrrrrkrrrrkrrrrrddkqPPqqqqqpPpppPPppppPpppppk.',
  '.kpppPPppppPpppppPpqqqqPPqqkkrrrrrrrrrrrrrrrrdrkqqPPqqqqqpPppppPppppPPppppk.',
  '.kpppPpppppPpppppPpqqqqqPPqqkrrrrrrrrrrrrrdrdddkqPPqqqqqqpPppppPpppppPppppk.',
  '.kppPPpppppPpppppPpqqqqqPPqqkrkwwkwwkkkkwwkwwkdkqPPqqqqqqpPppppPpppppPPpppk.',
  '.kppPpppppPPpppppPppqqqqqPPqkkrwwkwwkkkkwwkwwdkqPPqqqqqqppPppppPPpppppPpppk.',
  '..kPPpkpppPppppppPppqqqqqPPqqkkrwrrwrdrddwddwkkqPPqqqqqqppPpppppPppppkPPpk..',
  '..kPpk.kppPppppppPppqqqqqqPPqrrrrrdrddddddddrrrPPqqqqqqqppPpppppPpppk.kPpk..',
  '..kPk..kppPppppppPpppqqqqqPPrrrrrrrdddddddrrrrrrPqqqqqqpppPpppppPpppk..kPk..',
  '...k...kpPPppppppPpppqqqqqqrrrrrrrrrrrrrrrrrrrrrrqqqqqqpppPpppppPPppk...k...',
  '........kPppppkkpPpppqqqqqrrrrrrrrrrrrrrrrrrrrrrrrqqqqqpppPpkkpppPpk........',
  '........kPpppk.kpPpprrrrqrrrrrrrrrrrrrrrrrrrrrrrrrrqrrrrppPpk.kppPpk........',
  '........kPppk..kpPprrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrpPpk..kpPpk........',
  '........kPpk....kPrrrrrrrrrrrrrrrrroooooorrrrrrrrrrrrrrrrrPk....kpPk........',
  '.........kk.....kPrrrrrrrrrrrrrroooooooooooorrrrrrrrrrrrrrPk.....kk.........',
  '................krrrrrrrrrrrrrrooooccccccoooorrrrrrrrrrrrrrk................',
  '................krrrrrrrrrrrrroooccccckccccooorrrrrrrrrrrrrk................',
  '................krrrrrrrrrdrroocckcccccccckccoorrrrrrrrrrrdk................',
  '................krrrrrrrrddrooccccccckkcccccccoorrrrrrrrrddk................',
  '................krrrrrrrdddoooccccccckkcccccccooorrrrrrrdddk................',
  '................krrrrrrddddoockcceecckkcccccckcoorrrrrrddddk................',
  '.................krrrrddddrooccccceeckkccccccccoorrrrrddddk.................',
  '.................krrrdddddoocccccceeekkcccccccccoorrrdddddk.................',
  '................kwwrwwdwwrooccccccceekkcccccccccoodwwdwwdwwk................',
  '................kwwkwwdwwroocccccccceekcccccccccoorwwdwwkwwk........kk......',
  '................kwkkwrrwrroockccccccceeccccccckcooddwddwkkwk.......krrk.....',
  '.................k..krrrrrooccccccccccccccccccccoodddddk..k........krrrk....',
  '.....................krrrrooccccccccccccccccccccooddddk...........krrrrk....',
  '.....................krrrrrooccccccccccccccccccoodddddk...........krrrrrk...',
  '.....................krrrrroockcccccccccccccckcoodddddk...........krrrrrk...',
  '.....................kkrrrroooccccccccccccccccoooddddkk..........krrrrrrrk..',
  '...................kkrrrrrrrooccccccccccccccccoodrrrrrrkk........krrkrrrrrk.',
  '..................krrrrrrrrrroocckcccccccckccoorrrrrrrrrrk......krkkkrrkkk..',
  '.................krrrrrrrrrrrroooccccckccccooorrrrrrrrrrrrk......k.krrrk....',
  '................krrrrrrrrrrrrrrooooccccccoooorrrrrrrrrrrrrrk.......krrrk....',
  '...............krrrrrrrrrrrrrrrroooooooooooorrrrrrrrrrrrrrrrk......krrrk....',
  '...............krrrrrrrrrrrrrdrdrdroooooodddrrrrrrrrrrrrrdrdk.....krrrk.....',
  '...............krrrrrrrrrrrrdrdddrddddddddddrrrrrrrrrrrrdrddk....kkrrrk.....',
  '...............krrrrrrrrrrrdrdddrdddddddddddrrrrrrrrrrrdrdddk.kkkrrrrrk.....',
  '................krrrrrrrdrdddddrdddddddddddddrrrrrrrdrdddddkkkrrrrrrrrk.....',
  '.................kwwwrwwwdwwwdkkkkddddddddkkkkrwwwrwwwdwwwkrrrrrrrrrrk......',
  '.................kwwdrwwddwwdk....kkkkkkkk...krrwwddwwddwwrrrrrrrrkkk.......',
  '..................kwkddwdddwk................krrwdddwddrwrrrrrrkkk..........',
  '..................kwkkkwkkkwk.................kkwkkkwrrrwrrrkkk.............',
];

export const BIRD_PALETTE = {
  W: COLORS.white,
  G: COLORS.silver,
  K: '#181818',
  O: COLORS.orange,
};

/** Messenger bird, 16x14, facing left: wings up and wings down */
export const BIRD_FRAMES = [
  [
    '.........WWW....',
    '........WWWG....',
    '.......WWWWG....',
    '.......WWWG.....',
    '..WWW..WWWG.....',
    '.WWWWW.WWWG.....',
    '.WKWWWWWWWWW....',
    'OWWWWWWWWWWWW.WW',
    '..WWWWWWWWWWWWWG',
    '...WWWWWWWWWGGG.',
    '....GWWWWWGG....',
    '......O..O......',
    '.....OO.OO......',
    '................',
  ],
  [
    '................',
    '................',
    '................',
    '................',
    '..WWW...........',
    '.WWWWW..........',
    '.WKWWWWWWWWW....',
    'OWWWWWGGGGGWW.WW',
    '..WWWWWWWWGWWWWG',
    '...WWWWWWWGWGGG.',
    '....GWWWWWGG....',
    '......WWWWG.....',
    '.......WWWG.....',
    '........WWG.....',
  ],
];

export const LETTER_PALETTE = {
  W: COLORS.white,
  G: COLORS.gray,
  R: COLORS.red,
};

/** Sealed letter, 10x7 */
export const LETTER = [
  'GGGGGGGGGG',
  'GGWWWWWWGG',
  'GWGWWWWGWG',
  'GWWGRRGWWG',
  'GWWWRRWWWG',
  'GWWWWWWWWG',
  'GGGGGGGGGG',
];

export const MAILBOX_PALETTE = {
  R: COLORS.red,
  D: COLORS.maroon,
  H: COLORS.orange,
  K: '#181818',
  W: COLORS.white,
  T: COLORS.brown,
};

/** Mailbox on a post, 12x16 */
export const MAILBOX = [
  '..RRRRRRRR..',
  '.RHHRRRRRRD.',
  'RHRRRRRRRRRD',
  'RRKKKKKKKKRD',
  'RRRRRRRRRRRD',
  'RRWWWWWWWWRD',
  'RRWRWWWWRWRD',
  'RRWWRWWRWWRD',
  'RRWWWRRWWWRD',
  'RRWWWWWWWWRD',
  'DDDDDDDDDDDD',
  '....TTTT....',
  '....TTTT....',
  '....TTTT....',
  '....TTTT....',
  '...TTTTTT...',
];

export const CHEST_PALETTE = {
  k: '#100018',
  y: COLORS.gold,
  o: '#C87800',
  h: '#C87038',
  b: '#A04818',
  d: '#602000',
};

const CHEST_BODY = [
  'kyyyyyyykyykyyyyyyyk',
  'kyobbbbbkkkkbbbbboyk',
  'kyobbbbbbbbbbbbbboyk',
  'kyoddddddddddddddoyk',
  'kyobbbbbbbbbbbbbboyk',
  'kyobbbbbbbbbbbbbboyk',
  'kyyyyyyyyyyyyyyyyyyk',
  'kkkkkkkkkkkkkkkkkkkk',
];

/** Treasure chest, 20x16 */
export const CHEST_CLOSED = [
  '..kkkkkkkkkkkkkkkk..',
  '.kyohhhhhhhhhhhhoyk.',
  'kyohhhhhhhhhhhhhhoyk',
  'kyobbbbbbbbbbbbbboyk',
  'kyoddddddddddddddoyk',
  'kyobbbbbbbbbbbbbboyk',
  'kyyyyyyykkkkyyyyyyyk',
  'kkkkkkkkkyykkkkkkkkk',
  ...CHEST_BODY,
];

/** The same chest with its lid tipped back and nothing inside, 20x19 */
export const CHEST_OPEN = [
  '..kkkkkkkkkkkkkkkk..',
  '.kyyyyyyyyyyyyyyyyk.',
  'kyoddddddddddddddoyk',
  'kyoddddddddddddddoyk',
  'kyoddddddddddddddoyk',
  'kyoddddddddddddddoyk',
  'kyyyyyyyyyyyyyyyyyyk',
  'kykkkkkkkkkkkkkkkkyk',
  'kykkkkkkkkkkkkkkkkyk',
  'kykkkkkkkkkkkkkkkkyk',
  'kykkkkkkkkkkkkkkkkyk',
  ...CHEST_BODY,
];
