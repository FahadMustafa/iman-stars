// Small inline drawings inherit the colour of their label. Keys never contain user markup.
const GLYPHS = {
  seerah: 'M5 21C22 16 2 13 16 8M8 4L7 8 3 9 6 12M18 3L22 6 18 11 14 6Z',
  places: 'M12 21V8M3 12Q5 3 12 8Q9 1 3 4M21 12Q19 3 12 8Q15 1 21 4M7 21H17M6 15Q6 9 12 8Q18 9 18 15',
  prophets: 'M2 18Q5 15 8 18T14 18 20 18M5 13H20L17 16M12 3V12L5 11Z',
  worship: 'M3 21H21M6 20V13Q6 9 12 5Q18 9 18 13V20M12 5V2M10 21V16Q12 12 14 16V21',
  fiqh: 'M12 3V21M6 21H18M4 6H20M5 6L2 14Q5 18 8 14ZM19 6L16 14Q19 18 22 14Z',
  adab: 'M12 21C10 18 2 13 2 8C2 2 9 2 12 7C15 2 22 2 22 8C22 13 14 18 12 21Z',
  aqeedah: 'M12 2L21 12 12 22 3 12ZM12 7L16 12 12 17 8 12Z',
  flower: 'M12 7C6-4 1 10 8 11C-3 17 10 23 12 16C15 26 25 15 16 11C24 5 13-3 12 7ZM14 11a2 2 0 1 0-4 0 2 2 0 1 0 4 0',
  butterfly: 'M12 9C-4-8 1 18 8 13C0 20 10 24 12 15C14 24 24 20 16 13C23 18 28-8 12 9V15M10 3L12 7 14 3',
  bee: 'M7 9C-3 3 10-2 12 8C14-2 27 3 17 9M19 13a7 7 0 1 0-14 0 7 7 0 1 0 14 0M6 12H18M7 16H17M12 20V22',
  melon: 'M3 8A9 9 0 0 0 21 8ZM1 8A11 11 0 0 0 23 8M8 11V12M12 13V14M16 11V12',
  rocket: 'M6 13Q8 4 21 3Q20 16 11 18ZM7 10L3 11 2 15 6 14M14 17L13 21 9 22 10 18M6 18L3 21M17 9A2 2 0 1 1 13 9 2 2 0 1 1 17 9',
  penguin: 'M4 15Q4 2 12 2T20 15Q20 21 12 21T4 15M7 18Q6 7 12 11Q18 7 17 18M9 7H9.1M15 7H15.1M10 12L12 14 14 12',
  giraffe: 'M7 8V2M17 8V2M7 7Q0 3 4 11L7 12M17 7Q24 3 20 11L17 12M7 16V8Q12 4 17 8V16M10 11H10.1M14 11H14.1M5 18C5 13 19 13 19 18S5 23 5 18Z',
  fox: 'M3 3L10 8H14L21 3 20 15 12 22 4 15ZM5 12L12 19 19 12M9 12H9.1M15 12H15.1',
  panda: 'M5 9C-2 4 7-1 9 5M19 9C26 4 17-1 15 5M21 13A9 8 0 1 0 3 13 9 8 0 1 0 21 13M7 13L9 11M17 13L15 11M11 16H13',
  owl: 'M4 4L9 6H15L20 4V14Q20 21 12 21T4 14ZM11 11a3 3 0 1 0-6 0 3 3 0 1 0 6 0M19 11a3 3 0 1 0-6 0 3 3 0 1 0 6 0M11 15L12 16 13 15',
  whale: 'M2 14C2 4 15 4 15 13Q21 13 20 9L17 6 20 6 22 4Q25 20 11 20Q2 20 2 14ZM6 12H6.1M2 15H7M8 5L6 2M10 5L12 2',
  cactus: 'M10 21V5Q12 0 14 5V21M10 15Q3 15 3 10V8M14 17Q21 17 21 12V10M6 21H18',
  clover: 'M12 8C8-3 0 6 8 11C-3 16 7 25 12 15C17 25 27 16 16 11C24 6 16-3 12 8ZM12 15L11 22',
  parrot: 'M7 20Q3 8 10 4Q18 0 20 9L16 12V16L12 21ZM16 12L13 8 19 7M7 18L12 12M11 7H11.1',
  ladybird: 'M8 6Q12 0 16 6L14 3M10 4L8 2M20 14a8 8 0 1 0-16 0 8 8 0 1 0 16 0M12 6V22M8 12H8.1M16 12H16.1M8 16H8.1M16 16H16.1',
  sunflower: 'M12 2V5M2 12H5M22 12H19M12 22V19M5 5L7 7M19 5L17 7M5 19L7 17M19 19L17 17M17 12a5 5 0 1 0-10 0 5 5 0 1 0 10 0',
  koala: 'M6 13C-4 9 4-1 10 6M18 13C28 9 20-1 14 6M20 13a8 8 0 1 0-16 0 8 8 0 1 0 16 0M8 11H8.1M16 11H16.1M10 16Q12 8 14 16Z',
  tiger: 'M5 9Q1 0 9 5H15Q23 0 19 9M20 13a8 8 0 1 0-16 0 8 8 0 1 0 16 0M8 11H8.1M16 11H16.1M11 15H13M12 5V8M4 14L7 15M20 14L17 15',
  unicorn: 'M9 7L16 2 14 9 20 17Q21 23 15 20L9 16 6 22M9 7L5 5 6 10Q2 13 3 18M13 12H13.1M17 17H17.1',
  summit: 'M2 20L10 4 14 12 17 8 22 20ZM7 10L10 12 12 10',

  pause: 'M8 5V19M16 5V19',
  play: 'M6 3 21 12 6 21Z',
  home: 'M3 10 12 3 21 10V21H15V14H9V21H3Z',
  back: 'M20 12H4M11 5 4 12 11 19',
  close: 'M5 5 19 19M5 19 19 5',
  plus: 'M12 4V20M4 12H20',
  down: 'M5 9 12 16 19 9',
  check: 'M4 13 9 18 20 6',
  edit: 'M4 16 16 4Q18 2 20 4T20 8L8 20 3 21ZM14 6 18 10',
  sound: 'M3 9H7L12 5V19L7 15H3ZM16 8Q20 12 16 16M19 5Q26 12 19 19',
  mute: 'M3 9H7L12 5V19L7 15H3ZM16 10 21 15M21 10 16 15',
  trophy: 'M6 3H18V8Q18 16 12 16T6 8ZM6 5H2Q2 12 7 12M18 5H22Q22 12 17 12M12 16V21M7 21H17',
  book: 'M12 6Q7 3 2 5V19Q7 17 12 20Q17 17 22 19V5Q17 3 12 6V20',
  settings: 'M3 6H8M12 6H21M3 12H13M17 12H21M3 18H6M10 18H21M12 6a2 2 0 1 0-4 0 2 2 0 1 0 4 0M17 12a2 2 0 1 0-4 0 2 2 0 1 0 4 0M10 18a2 2 0 1 0-4 0 2 2 0 1 0 4 0',
  family: 'M15 21V19Q15 15 9 15T3 19V21M13 8a4 4 0 1 0-8 0 4 4 0 0 0 8 0M17 5Q22 8 17 11M18 15Q22 16 22 21',
  lightning: 'M14 2 4 14H11L10 22 20 10H13Z',
  moon: 'M21 15A10 10 0 0 1 9 3 10 10 0 1 0 21 15ZM17 3V9M14 6H20',
  car: 'M3 16V12L6 5H18L21 12V17H3ZM4 11H20M6 14H7M17 14H18M5 18V20M19 18V20',
  buzz: 'M4 17H20L18 14V10A6 6 0 0 0 6 10V14ZM10 20Q12 23 14 20M12 2V4M2 8 4 4M20 4 22 8',
  mcq: 'M3 5H8V10H3ZM3 15H8V20H3ZM12 7H21M12 17H21',
  who: 'M7 8C7 1 18 1 18 8Q18 11 14 12Q12 13 12 15M12 20V20.2',
  order: 'M4 5H12M4 12H15M4 19H20M19 4V14L16 11M19 14 22 11',
  tf: 'M3 12 7 16 13 7M15 10 21 16M15 16 21 10',
  board: 'M3 3H10V10H3ZM14 3H21V10H14ZM3 14H10V21H3ZM14 14H21V21H14Z',
  star: 'M12 1 15 5H19V9L23 12 19 15V19H15L12 23 9 19H5V15L1 12 5 9V5H9Z',
  sky: 'M3 18 8 8 15 15 21 5M6 8a2 2 0 1 0 4 0 2 2 0 1 0-4 0M13 15a2 2 0 1 0 4 0 2 2 0 1 0-4 0M18 5H24M21 2V8',
  flag: 'M5 22V4Q8 2 12 4T20 4V15Q16 17 12 15T5 15',
  clock: 'M21 12A9 9 0 1 1 3 12A9 9 0 1 1 21 12M12 7V12L15 14',
};
function icon(name) {
  const key = Object.prototype.hasOwnProperty.call(GLYPHS, name) ? name : 'star'; // names can arrive from the cast socket
  return `<svg aria-hidden="true" viewBox="0 0 24 24" class="glyph glyph-${key}" fill="${key === 'play' ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="${GLYPHS[key]}"/></svg>`;
}
const roundIcon = (type) => icon(type === 'challenge' ? 'star' : type);
const PLAYER_COLOURS = ['#55D8C3', '#FFAA83', '#C8ACFF', '#8ECEFF', '#FFA6C9', '#BFDF77'];
function assignColours(players) {
  const used = new Set();
  for (const p of players) {
    if (Number.isInteger(p.colour) && PLAYER_COLOURS[p.colour] && !used.has(p.colour)) used.add(p.colour);
    else delete p.colour;
  }
  for (const p of players) {
    if (p.colour == null) {
      p.colour = PLAYER_COLOURS.findIndex((_, i) => !used.has(i));
      used.add(p.colour);
    }
  }
}
function playerColour(p) {
  return (Number.isInteger(p.colour) && PLAYER_COLOURS[p.colour]) || PLAYER_COLOURS[Math.max(0, AVATARS.indexOf(p.avatar)) % 6];
}

// Keep the original avatar keys so old histories, offline games and backups still match.
const legacyPictures = ['moon','star','places','book','worship','flower','butterfly','bee','melon','rocket','penguin','giraffe',
  'fox','panda','owl','whale','cactus','clover','parrot','ladybird','sunflower','koala','tiger','unicorn'];
const subjectIcon = cat => icon(({ quran:'book', companions:'family' })[cat] || cat);
const badgeIcon = b => b.cat ? subjectIcon(b.cat) : icon(({ win:'trophy',wins5:'trophy',regular:'clock',streak5:'lightning',
  streak10:'rocket',chance:'family',buzzer:'buzz',orderly:'order',brave:'summit',perfect:'check',hundred:'book' })[b.id] || b.id);
function portrait(p) {
  const index = AVATARS.indexOf(p.avatar);
  const image = index >= 0 && index < 6 ? `<img alt="" src="icons/friend-${index}.svg">` : icon(legacyPictures[index-6] || 'star');
  return `<span class="portrait" aria-hidden="true" style="--player:${playerColour(p)}">${image}</span>`;
}

// The glowing emblem is decorative. Both language versions retain a readable heading.
function masthead() {
  return `<div class="masthead">
    <div class="emblem"><img src="icons/star.svg" alt=""></div>
    <h1>${S.settings.uiLang === 'ar' ? `<img src="icons/title.svg" alt="${t('title')}">` : t('title')}</h1>
    <p>${t('tagline')}</p>
  </div>`;
}
const modeIcon = (mode) => icon(({ quick: 'lightning', full: 'moon', car: 'car', learn: 'book' })[mode]);
const modeHint = (mode) => t('hint_' + mode, { n: S.settings.rounds.length });
