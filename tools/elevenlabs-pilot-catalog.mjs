import { readFileSync } from 'node:fs';

const read = (file) => readFileSync(new URL('../' + file, import.meta.url), 'utf8');
const readConstant = (page, name) => {
  const match = page.match(new RegExp('^const ' + name + '=(.+);$', 'm'));
  if (!match) throw new Error('Hiányzó tananyagadat: ' + name);
  return JSON.parse(match[1]);
};

export const voices = {
  male: '7B7mSWflzRSaO1yGeJH6',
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

// Cover every glossary, including topics without a recorded dialogue.
for (const topic of live) addWords(topic[3].map(([hu]) => hu));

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


// School pilot: exact existing lesson summaries; no new API calls in student browsers.
const schoolNarration = [
  "Az állítmány a mondat egyik fő mondatrésze. Azt fejezi ki, amit az alanyról állítunk: cselekvést, történést, létezést, tulajdonságot vagy más jellemzőt.",
  "Az állítmányra az alany ismeretében kérdezünk. Például: Mit csinál? Mi történik vele? Milyen? Mi? Mennyi? A kérdést a mondat jelentéséhez igazítjuk.",
  "Kijelentő módban, jelen időben, harmadik személyben a névszói állítmány mellett nincs kimondott létige. A névszói rész lehet például főnév, melléknév vagy számnév.",
  "A szófaj a szó nyelvtani fajtája; a mondatrész a mondatban betöltött szerepe. Ugyanaz a melléknév lehet jelző és állítmány is.",
  "A névszói és az igei rész együtt alkotja az állítmányt. A segédige jelzi többek között a személyt, számot, időt vagy módot.",
  "Igei: önálló ige. Névszói: névszó kimondott segédige nélkül. Névszói-igei: névszói rész és segédige együtt. A van önmagában is lehet igei állítmány.",
  "A névszói állítmány múlt vagy jövő időben, illetve első vagy második személyben segédigével egészül ki. Az igei állítmány múlt idejét az ige múlt idejű alakja fejezi ki.",
  "Olvasd el a teljes mondatot. Keresd az alanyt, kérdezz rá az állítmányra, jelöld minden tagját, majd nevezd meg a típust és a szófajt. A füzetben az állítmányt két vonallal húzd alá.",
  "A Biblia történetében Noé bárkát épít Isten útmutatása szerint. Családja és állatok menekülnek meg a vízözöntől. A víz visszahúzódása után a szivárvány a szövetség jele. A történet a bizalomról, felelősségről és újrakezdésről is szól.",
  "A népmese szájhagyomány útján terjedt. Szerzője általában ismeretlen. Gyakoriak a csodás események, próbák, meseszámok és ismétlődő fordulatok. A jó gyakran elnyeri jutalmát.",
  "Az igekötő módosíthatja az ige jelentését. Ha közvetlenül az ige előtt áll, egybeírjuk vele. Ha utána áll, különírjuk. Ha más szó kerül közéjük, mindhárom szót különírjuk.",
  "A görög mítoszban Daidalosz és fia, Ikarosz Kréta szigetéről szárnyakkal menekülnek. Daidalosz figyelmezteti fiát, hogy ne repüljön túl magasra. Ikarosz a Nap közelébe repül, a viasz megolvad, és a fiú a tengerbe zuhan.",
  "Hunor és Magyar vadászat közben egy különleges szarvast üldöznek. Új vidékre jutnak, ahol letelepednek. A monda a hunok és a magyarok eredetét magyarázza. A monda történelmi elemeket és csodás eseményeket kapcsol össze.",
  "Arany János elbeszélő költeményének főhőse Toldi Miklós. Az első énekben a nagy erejű Miklós a mezőn találkozik Laczfi Endre katonáival. Egy nehéz rúddal mutatja meg a Budára vezető utat. Miklós vitézi életre vágyik.",
  "Janus Pannonius (1434–1472) humanista költő, pécsi püspök. Itáliában tanult, latin nyelven írt. Költészetében fontos az antik műveltség és az egyéni élmény. Ismert versei: Pannónia dicsérete, Egy dunántúli mandulafáról."
];
narration.push(...schoolNarration.map(text => ['male', clean(text)]));

// School pilot: punctuation and Baroque revision.
narration.push(...["A mondatot nagybetűvel kezdjük.","A mondat belsejében a közneveket kisbetűvel, a személyneveket, állatneveket és településneveket nagybetűvel írjuk.","A kijelentő mondat végére pontot (.), a kérdő mondat végére kérdőjelet (?) teszünk.","A felkiáltó, felszólító és óhajtó mondat végére általában felkiáltójel (!) kerül.","Új mondat előtt lezárjuk az előzőt, szóközt hagyunk, és nagybetűvel folytatjuk.","Barokk (hazánkban kb. 1600–1770): Pompa, vallásosság, ellenreformáció.","Zrínyi Miklós (1620–1664): Szigeti veszedelem – eposz, 15 ének, 1566 versszak; eposzi kellékek: propozíció (témamegjelölés), invokáció (segélykérés); pátosz.","Mikes Kelemen (1690–1761): Törökországi levelek – 207 fiktív levél, emlékirat; hűség, honvágy.","Kuruc költészet: Rákóczi-szabadságharc (1703–1711); táncdal, bujdosóének, gyászdal; szabadságvágy."].map(text => ['male', clean(text)]));
// Next bounded batch: first canto, all ten Pal Street Boys summaries, and national symbols.
const literaturePilotBatch = JSON.parse(read('tools/school-literature-audio-queue.json'));
const culturePilotBatch = ["A zászlón három szín van.","Felül piros, középen fehér, alul zöld.","A piros az erőt, a fehér a hűséget, a zöld a reményt jelképezi."];
narration.push(...[...literaturePilotBatch.groups.janos.filter(x=>x.lesson===1).map(x=>x.text), ...literaturePilotBatch.groups.pal.map(x=>x.text), ...culturePilotBatch].map(text=>['male',clean(text)]));
// Full A1 listening passages: continuous natural speech, not sentence-by-sentence device TTS.
const listeningBankSource = read('a1-reading-review-bank.js');
const listeningQualityBatch = JSON.parse(listeningBankSource.slice(listeningBankSource.indexOf('=')+1).trim().replace(/;$/, '')).filter(l=>l.kind==='extended' && [44,45,46,47,48,49].includes(l.index));
narration.push(...listeningQualityBatch.map(l=>['female',clean(l.lines.map(([hu])=>hu).join(' '))]));
export { tracks, words, narration };
