import { readFileSync } from 'node:fs';

const read = (file) => readFileSync(new URL('../' + file, import.meta.url), 'utf8');
const readConstant = (page, name) => {
  const match = page.match(new RegExp('^const ' + name + '=(.+);$', 'm'));
  if (!match) throw new Error('Hiányzó tananyagadat: ' + name);
  return JSON.parse(match[1]);
};

export const voices = {
  male: 'NIS6mYGxVFNZaeq5OSC1',
  female: '3w3wekuD5gl2p2VY6XPZ',
};
export const model = 'eleven_flash_v2_5';
export const voiceSettings = { stability: 0.6, similarity_boost: 0.75, speed: 0.94 };
// Keep the spelling used in the lesson and speak the Hungarian form once.
export const spokenAliases = new Map([
  ['mikrochip (chip)', 'mikrocsip'],
]);
export const clean = (text) => text.normalize('NFC').replace(/\s+/gu, ' ').trim();

const live = readConstant(read('elo-magyar-parbeszedek.html'), 'data');
const adventPage = read('advent.html');
const adventMain = adventPage.match(/^const DATA=(.+), WORDS=(.+);$/m);
if (!adventMain) throw new Error('Hiányzó adventi tananyagadat.');
const [advent, glossary] = adventMain.slice(1).map((text) => JSON.parse(text));
const extraAdvent = readConstant(adventPage, 'EXTRA');
const fair = readConstant(adventPage, 'ADVENT2');
const traditions = readConstant(adventPage, 'ADVENT3');

const tracks = [];
const words = new Set();
const narration = [];
const addWords = (items) => items.forEach((text) => words.add(clean(text)));
function addTrack(id, texts, first, second) {
  tracks.push({
    id,
    lines: texts.map((text, index) => [index % 2 ? second : first, clean(text)]),
  });
}

const liveTracks = [
  ['Állatorvosnál', 'vet', 'male', 'female'],
  ['Állatorvosnál – oltás és megelőzés', 'dog-care', 'female', 'male'],
  ['Kutyasétáltatás a mindennapokban', 'kutyasetaltatas', 'female', 'male'],
  ['Karácsonyi menü – a boltban', 'christmas-menu', 'female', 'male'],
  ['Ajándékvásárlás', 'christmas-gifts', 'male', 'female'],
  ['Vendégség karácsonykor', 'christmas-visit', 'female', 'male'],
];
for (const [title, id, first, second] of liveTracks) {
  const topic = live.find(([name]) => name === title);
  if (!topic) throw new Error('Hiányzó párbeszéd: ' + title);
  addTrack(id, topic[2].map(([hu]) => hu), first, second);
  addWords(topic[3].map(([hu]) => hu));
}

for (const level of ['A1', 'A2']) {
  addTrack('advent-fair-' + level, fair[level], 'female', 'male');
  addTrack('advent-short-' + level,
    advent[level].dialogue.map((line) => line.replace(/^–\s*/u, '')), 'female', 'male');
  const voice = level === 'A1' ? 'female' : 'male';
  const passages = [
    advent[level].text.join(' '),
    advent[level].audio,
    ...extraAdvent[level].dict,
    extraAdvent[level].read.join(' '),
  ];
  narration.push(...passages.map((text) => [voice, text]));
}
addWords(glossary.map(([, hu]) => hu));
addWords(fair.words.map(([hu]) => hu));
addWords(traditions.words.map(([hu]) => hu));

// A1: first five thematic groups, following the existing learning route.
// Keep ambiguous parenthesized variants on the existing fallback voice until reviewed.
const a1RouteSource = read('a1-vocab-route.js');
const a1Route = JSON.parse(a1RouteSource.split('window.TanmuhelyA1VocabularyRoute=')[1].trim().replace(/;$/, ''));
addWords(a1Route.slice(0, 5).flatMap(group => group.words).filter(word => !/[()/]/u.test(word)));

export { tracks, words, narration };
