// The word list for Vowel Thief: 48 everyday English words with a short
// clue each, written for this game. Every word has at least two vowels so
// the thief always has something to steal.
export const WORDS = [
  { word: 'COMPLETE', clue: 'To finish something fully' },
  { word: 'JOURNEY', clue: 'A long trip from one place to another' },
  { word: 'LANTERN', clue: 'A lamp you can carry by its handle' },
  { word: 'HARVEST', clue: 'Gathering ripe crops from the fields' },
  { word: 'WHISPER', clue: 'To speak very quietly into an ear' },
  { word: 'MEADOW', clue: 'A grassy field full of wild flowers' },
  { word: 'BRIDGE', clue: 'A path built over water or a gap' },
  { word: 'CANDLE', clue: 'A stick of wax that burns with a flame' },
  { word: 'PUZZLE', clue: 'A game that makes you think hard' },
  { word: 'GARDEN', clue: 'A plot of land where plants grow' },
  { word: 'THUNDER', clue: 'The loud sound after lightning' },
  { word: 'CASTLE', clue: 'A grand stone home of a king or queen' },
  { word: 'TURTLE', clue: 'A slow animal with a hard shell' },
  { word: 'ORANGE', clue: 'A round citrus fruit and a colour' },
  { word: 'PLANET', clue: 'A large world that circles a star' },
  { word: 'MARKET', clue: 'A place where traders sell their goods' },
  { word: 'SILVER', clue: 'A shiny grey-white precious metal' },
  { word: 'WINTER', clue: 'The coldest season of the year' },
  { word: 'SUMMER', clue: 'The warmest season, full of sunshine' },
  { word: 'SPRING', clue: 'The season when flowers wake up' },
  { word: 'AUTUMN', clue: 'The season when leaves turn gold' },
  { word: 'ROCKET', clue: 'A craft that blasts off into space' },
  { word: 'GUITAR', clue: 'A stringed instrument you strum' },
  { word: 'BASKET', clue: 'A woven container for carrying things' },
  { word: 'CLOUD', clue: 'A soft white shape drifting in the sky' },
  { word: 'RIVER', clue: 'A wide stream of water to the sea' },
  { word: 'MOUNTAIN', clue: 'A very tall rise of land and rock' },
  { word: 'FOREST', clue: 'A large area thick with trees' },
  { word: 'DESERT', clue: 'A dry land of sand and hot sun' },
  { word: 'ISLAND', clue: 'Land surrounded on all sides by water' },
  { word: 'VOLCANO', clue: 'A mountain that can erupt with lava' },
  { word: 'MIRROR', clue: 'Glass that shows your own face' },
  { word: 'WINDOW', clue: 'An opening in a wall to see through' },
  { word: 'DOORWAY', clue: 'The opening you walk through to enter' },
  { word: 'LETTER', clue: 'A written message sent to someone' },
  { word: 'PICTURE', clue: 'An image drawn or caught on camera' },
  { word: 'STORY', clue: 'A tale told to amuse or teach' },
  { word: 'FRIEND', clue: 'Someone you trust and enjoy being with' },
  { word: 'FAMILY', clue: 'The people you grow up with at home' },
  { word: 'SCHOOL', clue: 'A place where children go to learn' },
  { word: 'PENCIL', clue: 'A tool for writing or drawing lines' },
  { word: 'BANANA', clue: 'A curved yellow fruit monkeys love' },
  { word: 'CARROT', clue: 'An orange root vegetable rabbits eat' },
  { word: 'TOMATO', clue: 'A red fruit often sliced in salads' },
  { word: 'POTATO', clue: 'A starchy vegetable that grows underground' },
  { word: 'CHEESE', clue: 'A food made from milk, often on pizza' },
  { word: 'BREAD', clue: 'A baked food made from flour and yeast' },
  { word: 'BUTTER', clue: 'A creamy spread made from milk' },
];

/** The vowels the thief steals. Y counts as a consonant here. */
export const VOWELS = ['A', 'E', 'I', 'O', 'U'];

/** True when the letter is one of the stolen vowels. */
export function isVowel(letter) {
  return VOWELS.includes(letter);
}

/** The word with every vowel hidden as an underscore, consonants kept. */
export function stolenPattern(word) {
  return [...word].map((letter) => (isVowel(letter) ? '_' : letter)).join('');
}

/** Positions (0-based) of the vowels inside the word. */
export function vowelPositions(word) {
  const positions = [];
  [...word].forEach((letter, index) => {
    if (isVowel(letter)) positions.push(index);
  });
  return positions;
}
