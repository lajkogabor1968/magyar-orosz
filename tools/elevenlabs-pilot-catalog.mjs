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
narration.push(...[...literaturePilotBatch.groups.janos.map(x=>x.text), ...literaturePilotBatch.groups.pal.map(x=>x.text), ...culturePilotBatch].map(text=>['male',clean(text)]));
// Full A1 listening passages: continuous natural speech, not sentence-by-sentence device TTS.
const listeningBankSource = read('a1-reading-review-bank.js');
const listeningQualityBatch = JSON.parse(listeningBankSource.slice(listeningBankSource.indexOf('=')+1).trim().replace(/;$/, '')).filter(l=>l.kind==='extended' && [44,45,46,47,48,49].includes(l.index));
narration.push(...listeningQualityBatch.map(l=>['female',clean(l.lines.map(([hu])=>hu).join(' '))]));
// Bible adventure: exact lesson texts; source abece-kaland blob a9390ed2f96e76fd5489a0b1dd867153f67ea2ef
narration.push(...[
  "A Biblia szó könyveket, könyvtekercseket jelent. Másik neve Szentírás. A keresztény Biblia két része az Ószövetség és az Újszövetség. A zsidó Biblia nem tartalmazza az Újszövetséget. Mózes öt könyvét Tórának nevezzük. A zsoltár szent ének. A próféta Isten üzenetét adja tovább. Az első teljes nyomtatott magyar Biblia Károli Gáspár fordításában jelent meg Vizsolyban, 1590-ben. Az Újszövetség négy evangéliummal kezdődik: Máté, Márk, Lukács és János. Az evangélium jelentése örömhír. A Biblia történetei sok verset, festményt és zeneművet ihlettek.",
  "A Biblia első története szerint Isten hat nap alatt teremtette meg a világot. 1. nap: világosság. 2. nap: égbolt. 3. nap: szárazföld, tenger és növények. 4. nap: Nap, Hold és csillagok. 5. nap: halak és madarak. 6. nap: szárazföldi állatok és az ember. A hetedik napon Isten megpihent. A történet szerint az ember feladata, hogy felelősen bánjon a világgal. Ez vallási elbeszélés, nem természettudományos leírás.",
  "A második teremtéstörténet szerint Isten a föld porából alkotta meg Ádámot. Éden kertjébe helyezte, hogy művelje és őrizze. Ádám nevet adott az állatoknak. Isten Ádám bordájából teremtette meg Évát, hogy társa legyen. A jó és rossz tudásának fájáról tilos volt enniük. A történet folytatásában a kígyó rábeszélte Évát, hogy egyen a tiltott gyümölcsből. Ádám is evett. Ezért el kellett hagyniuk a kertet. A Biblia nem mondja, hogy a gyümölcs alma volt.",
  "Az emberek gonoszsága miatt Isten a történet szerint vízözönt küldött. Noé jó ember volt. Isten kérésére nagy bárkát épített. Családjával és állatokkal szállt be. Negyven napig esett az eső. Később a víz apadni kezdett, és a bárka az Ararát hegyein megállt, mert a víz már nem volt elég mély. Noé hollót, majd galambot engedett ki. A galamb másodszor olajággal tért vissza. Harmadszor már nem jött vissza. Isten ígéretet tett, hogy többé nem pusztítja el így a földet. E szövetség jele a szivárvány.",
  "Lukács evangéliuma szerint Gábriel angyal Názáretben elmondta Máriának, hogy fia születik. Jézusnak kell neveznie. Augustus császár elrendelte a lakosság összeírását, vagyis nyilvántartásba vételét. Ezért Mária és József Betlehembe utazott. Ott született meg Jézus. Nem volt hely a szálláson, ezért Mária jászolba fektette. A jászol az állatok etetőhelye. A mezőn virrasztó pásztoroknak angyal vitte a jó hírt. Elmentek, és megtalálták a gyermeket. Karácsonykor a keresztények Jézus születését ünneplik.",
  "Máté evangéliuma szerint napkeletről bölcsek érkeztek Jeruzsálembe. Egy különleges csillagot követtek. Heródes király nyugtalan lett. Betlehembe küldte őket, és kérte, hogy térjenek vissza hozzá. A bölcsek megtalálták Jézust és Máriát. Aranyat, tömjént és mirhát ajándékoztak a gyermeknek. A tömjén és a mirha illatos növényi anyag. Álmukban figyelmeztették őket, ezért más úton tértek haza. A hagyomány szerint nevük Gáspár, Menyhért és Boldizsár. Máté azonban nem írja le a nevüket vagy a számukat."
].map(text => ['female', clean(text)]));
// Janos vitez exact vocabulary narration; source blob 12f8fb43b37cf26f70cd4101e9854041b7525b35
narration.push(...[
  "juhászbojtár: A juhász fiatal segítője. vagyon: Van (régies alak).",
  "nyáj: Együtt legelő juhok csoportja. suba: Hosszú, ujjatlan juhbőr pásztorköpeny. heverész: Kényelmesen pihen.",
  "kőhajtásnyira: Olyan távol, ameddig egy követ el lehet dobni. odatapadt a szeme: Nem tudta levenni róla a tekintetét.",
  "csillámló: Fényesen csillogó. kislyány: Kislány, régi írásmóddal.",
  "mivelhogy: Mert. fris: Friss, régi írásmóddal.",
  "pázsit: Fűvel borított terület. szívének gyöngyháza: Becézés: nagyon értékes, kedves neki.",
  "mulatságom: Itt: örömöm. gyöngyház: A kagyló belsejének fényes anyaga.",
  "kökényszem: Sötét, kékesfekete szem. vesd reám: Nézz rám.",
  "örömest: Szívesen. mostoha: A szülő új házastársa itt Iluska nevelőanyja.",
  "serényen: Szorgalmasan, gyorsan. csalogatva: Kedves szavakkal hívogatva.",
  "gerlice: A galambfélékhez tartozó madár itt becézés. eped: Nagyon vágyakozik.",
  "édes beszéd: Kedves, szeretetteljes szavak. nem egyszer sem százszor: Költői túlzás: nagyon sokszor.",
  "dúlt-fúlt: nagyon haragudott; henyél: tétlenkedik",
  "pára: itt ember; kifakadt: indulatosan megszólalt",
  "meg ne illesse: ne bántsa; megszeppenés: ijedtség",
  "falka: itt nyáj; kullog: lassan, csüggedten megy",
  "nyájt olvasni: megszámolni a juhokat; híja van: hiányzik belőle",
  "petrencés rúd: széna hordására szolgáló hosszú rúd",
  "markos: erős; ütleg: ütés; szusz: lélegzet, erő",
  "pitvar: a ház bejárati helyisége",
  "halovány: sápadt; utószor: utoljára",
  "kóró: kiszáradt növényi szár; bujdosó: otthonától távol vándorló",
  "gulya: együtt legelő szarvasmarhák; suhog: halk zúgó hangot ad",
  "róna: sík vidék; káka: vízparti növény; gém: hosszú nyakú vízimadár",
  "tarisznya: vállon hordott táska; délibáb: fénytörés okozta különös látvány; vakondtúrás: földkupac",
  "égiháború: zivatar; istennyila: villám; suba: juhbőr köpeny",
  "esett vad: elpusztult vadállat; ösvény: keskeny út",
  "pislogó sugár: gyengén pislákoló fény; csárda: út menti vendégfogadó; zsivány: rabló",
  "halovány: sápadt; küszöb: az ajtó alján lévő határ",
  "préda: zsákmány; cimbora: társ; tettetett: színlelt",
  "áldomás: közös ünnepi ivás; lator: gonosztevő; ítéletnap: bibliai végítélet",
  "cudar: kegyetlen; menyecske: fiatal férjes asszony; lelkiismeret: a jó és rossz közötti erkölcsi érzék",
  "födelét: tetejét; haramja: rabló; bőregér: denevér",
  "bujdosó: otthonától távol vándorló",
  "közlegény: rang nélküli katona",
  "mente: díszes felsőruha; cövek: földbe vert karó",
  "fejedelem: uralkodó",
  "kiengesztelés: kibékítés; úti levél: áthaladást igazoló irat",
  "határ: országok közötti választóvonal",
  "Taljánország: Itália régies neve; fagyon: fagyos talajon",
  "dolmány: rövid, testhezálló felsőruha",
  "egy óra-járás: körülbelül egy óra alatt megtehető út",
  "Kánaán: gazdag, termékeny vidék képe",
  "ínség: nagy nélkülözés",
  "buzdítás: lelkesítés",
  "fogadás: ünnepélyes ígéret",
  "követ: üzenetvivő; basa: török méltóság",
  "kegyelem: büntetés vagy bántás elengedése",
  "tusa: küzdelem; itt belső vívódás",
  "alkonyat: napnyugta körüli idő",
  "keresztelem: itt új nevet adok",
  "királyi szék: trón; históriát: történetet",
  "barázda: az eke nyomán keletkezett mélyedés; béres: gazdasági munkás",
  "siheder: serdülő fiú",
  "hant: sírhalom",
  "hűség: kitartás a szeretett személy mellett",
  "mátka: jegyes",
  "gálya: nagy hajó",
  "mátka: jegyes; elengedem: megbocsátom",
  "kormányos: a hajó irányítója; epedés: erős vágyakozás",
  "fergeteg: heves vihar",
  "griffmadár: mesebeli lény; szüret: szőlő betakarítása",
  "menyecske: fiatal férjes asszony; pitvar: bejárati helyiség",
  "gyötrelem: nagy szenvedés",
  "hant: sírhalom; virágszál: egy szál virág",
  "búbánat: nagy szomorúság; viszontagság: nehézség",
  "fazekas: agyagedényeket készítő mester; posványos: sáros",
  "csősz: őr",
  "szűr: vastag pásztorköpeny",
  "font: régi súlymérték",
  "jobbágy: itt az uralkodó szolgálatában álló alattvaló; tarsoly: kis oldaltáska",
  "homály: félhomály, sötétség",
  "tarsoly: kis oldaltáska; zenebona: nagy lárma",
  "derül: világosodik",
  "kebel: mellkas; hant: sírhalom",
  "karéj: kör alakú csoport; borzadás: remegő ijedtség",
  "fickándozik: elevenen mozog",
  "Óperenciás-tenger: mesebeli határtalan tenger",
  "gázol: vízen át lépked",
  "mérföld: régi távolságmérték",
  "kifogás: ellenvetés",
  "szilaj: vad, nehezen fékezhető",
  "nekigyűrkőzik: elszánja magát a nehéz feladatra",
  "strázsa: őr; találós ész: leleményesség",
  "örökös: állandó",
  "érc: fémet tartalmazó kőzet",
  "nyoszolya: ágy",
  "káprázik: erős fénytől alig lát",
  "élet vize: mesei varázsvíz"
].map(text => ['female', clean(text)]));
// Pal utcai exact glossary narration; source blob 1a6a1c2a07be01e4c99a68780789e9243c83eae1
narration.push(...[
  "einstand Más játékának erőszakos elvétele.",
  "gigerli A külsejére feltűnően sokat adó fiú.",
  "verkli Kézzel hajtott zenélő szerkezet.",
  "krajcár Régi aprópénz.",
  "stanicli Papírzacskó.",
  "méta Régi ütős labdajáték.",
  "grund Üres telek, a fiúk játszóhelye.",
  "palánk Deszkakerítés.",
  "citadella Erődítmény.",
  "hapták Vigyázzállás.",
  "retesz Ajtózáró szerkezet.",
  "gyorsírás Beszéd gyors lejegyzése külön jelekkel.",
  "Füvészkert Botanikus kert.",
  "lóvonat Lovakkal vontatott közlekedési eszköz.",
  "pilulásskatulya Gyógyszeres kis doboz.",
  "gittegylet Gittet gyűjtő fiúegyesület.",
  "gitt Ablaküveg rögzítésére használt gyúrható anyag.",
  "közgyűlés A tagok közös tanácskozása.",
  "katedra A tanár emelvénye.",
  "tiszteleg Katonás módon üdvözöl.",
  "strázsa Őr.",
  "vörösingesek Áts Feri csapata.",
  "kiáltvány Nyilvános felhívás.",
  "törvényszék Ítélkező testület.",
  "közlegény A legalacsonyabb katonai rang.",
  "alássan Régies udvarias fordulat.",
  "paksaméta Sok papírból álló köteg.",
  "hadsegéd A parancsnok munkáját segítő személy.",
  "ifjúúr Régies megszólítás fiatal fiúra.",
  "haditerv A csapat előre kidolgozott terve.",
  "hadvezér A csapat vezetője.",
  "erőd Védett hely.",
  "hadifogoly Az ellenfél fogságába került személy.",
  "petróleumlámpa Folyékony tüzelőanyaggal működő régi lámpa.",
  "nagykönyv Az egylet hivatalos feljegyzéseinek könyve.",
  "határozat Közösen meghozott döntés.",
  "napirend A megbeszélendő témák sorrendje.",
  "s. k. Saját kezűleg.",
  "fundamentum Épület alapja.",
  "kegyelem Irgalom, könyörület.",
  "küldöttség Egy közösség képviseletében érkező csoport."
].map(text => ['female', clean(text)]));
// Koppany exact lesson summaries
narration.push(...literaturePilotBatch.groups.koppany.map(x => ['female', clean(x.text)]));
// Szent Peter esernyoje exact lesson summaries
narration.push(...literaturePilotBatch.groups.esernyo.map(x => ['female', clean(x.text)]));
// NyelvtanKaland 5 lessons 1-12 exact rules and examples; source blob 658e906252ba372fda9f00074fc68da3c8e58c7e
narration.push(...[
  "A lényegkiemelés a fontos információk kiválasztása. A rendszerezés az összetartozó ismeretek csoportosítása. A felidézés során emlékezetből mondjuk el a tanultakat. Az ismétlés segít megjegyezni a tananyagot.",
  "Keresd meg a lényeget! Csoportosítsd az ismereteket! Mondd el emlékezetből! Ismételj!",
  "Olvass! Keresd meg a fontos szavakat! Mondd el, mire emlékszel!",
  "A sün éjszaka keresi a táplálékát. Rovarokat és más apró állatokat eszik. Veszély esetén összegömbölyödik. Tegnap egy sünről szóló képet láttam egy füzetben. Ha a sün életmódjáról tanulsz, az első három mondat a lényeges.",
  "A jel információt hordoz. A természetes jel emberi beavatkozás nélkül keletkezik. A mesterséges jelet az ember alkotja. A jelek rendszert alkothatnak.",
  "A jel üzen valamit. A füst természetes jel. A STOP tábla mesterséges jel.",
  "A jel üzen valamit. A füst tüzet jelezhet. A piros lámpa megállásra int.",
  "Sötét felhő: eső közeledhet. Piros közlekedési lámpa: meg kell állni.",
  "A kommunikáció információcsere. A feladó küldi az üzenetet. A címzett fogadja. A kód a használt jelrendszer. A csatorna közvetíti az üzenetet. A beszédhelyzet a közlés körülményeit jelenti. A zaj zavarhatja a megértést. A közlés célja lehet tájékoztatás, kérdés, kérés, utasítás, érzelemkifejezés vagy kapcsolattartás.",
  "A kommunikáció információcsere. A feladó küldi az üzenetet. A címzett fogadja. A kód a használt jelrendszer. A csatorna közvetíti az üzenetet. A beszédhelyzet a közlés körülményeit jelenti. A zaj zavarhatja a megértést.",
  "A közlés célja lehet tájékoztatás, kérdés, kérés, utasítás, érzelemkifejezés vagy kapcsolattartás.",
  "A feladó üzenetet küld. A címzett megkapja. A csatorna közvetíti. A zaj zavarhatja a megértést.",
  "A feladó üzen. A címzett megkapja az üzenetet.",
  "Anna telefonon megkérdezi Petitől, mikor ér haza. Anna a feladó, Peti a címzett, a telefon a csatorna.",
  "A nem nyelvi jelek szavak nélkül is üzennek. A mimika az arcjáték. A gesztus például kézmozdulat. A tekintet és a testtartás is jelezhet. A térköz, a hangerő, a hangsúly és a beszédtempó is fontos. Az állatok is kommunikálnak.",
  "A mimika az arcjáték. A gesztus például kézmozdulat. A hangunk is üzen.",
  "A mosoly és az integetés is üzenhet.",
  "Ha búcsúzáskor integetsz, a kézmozdulatod helyettesítheti az elköszönést.",
  "A kapcsolattartás három szakasza a kapcsolatfelvétel, a fenntartás és a lezárás. Köszönéssel kezdünk. Beszélgetünk. Végül elköszönünk. A helyzethez illő megszólítást használunk. Udvariasan kérünk és érdeklődünk.",
  "Köszönünk, beszélgetünk, majd elköszönünk. Ismeretlen embernek bemutatkozunk. Udvariasan kérünk.",
  "Köszönj! Kérj szépen! Köszönd meg! Köszönj el!",
  "A könyvtárban: Jó napot kívánok! Hol találom a mesekönyveket? Köszönöm szépen!",
  "A beszédstílust a helyzethez igazítjuk. A szleng egyes csoportokra jellemző nyelvhasználat. Telefonáláskor köszönünk. Szükség esetén bemutatkozunk. Elmondjuk a hívás célját. Végül elköszönünk. Fogalmazáshoz ismert, érdekes témát választunk.",
  "Baráttal másképp beszélünk, mint hivatalos helyen. Telefonáláskor köszönj, mutatkozz be, és mondd el a célodat. Ismert témáról írj!",
  "Köszönj! Mondd meg a neved! Mondd el, mit szeretnél!",
  "Jó napot kívánok! Kiss Anna vagyok. A könyvtár nyitvatartásáról érdeklődöm.",
  "A nyelvi kommunikáció lehet szóbeli vagy írásbeli. Lehet közvetlen vagy közvetett. A kétirányú közlésben a felek válaszolhatnak egymásnak. Az egyirányú közlésben nincs közvetlen válasz. A szöveget a célhoz és a címzetthez igazítjuk.",
  "Beszélhetünk vagy írhatunk. A párbeszéd kétirányú. A rádióadás rendszerint egyirányú.",
  "Beszélhetsz vagy írhatsz. Beszélgetéskor mindketten válaszolhattok.",
  "A barátoddal beszélgetsz: kétirányú kommunikáció. Egy rádióhírt hallgatsz: rendszerint egyirányú.",
  "Ismételd át a jeleket! Idézd fel a kommunikáció tényezőit és céljait! Gondolj a nem nyelvi jelekre! Ismételd át az udvarias kapcsolattartást!",
  "Emlékezz a feladóra, a címzettre, az üzenetre és a csatornára! Ismételd át az udvarias beszédet!",
  "Ki üzen? Kinek? Mit? Hogyan?",
  "Bence üzenetet küld Évának: Bence a feladó, Éva a címzett.",
  "A magyar helyesírás betűíró. Hangokat jelölő betűkkel írunk. Írásunk latin betűs. Helyesírásunk hangjelölő. A betűk többnyire a kiejtett hangokat jelölik. Helyesírásunk értelemtükröző. Az írás a jelentést is megmutatja. A beszédhangot kimondjuk és halljuk. A betű a beszédhang írott jele. A betűk összessége az ábécé. Az írásjegy a betű alkotóeleme. A cs kétjegyű, a dzs háromjegyű betű. Az írásjelek tagolják a szöveget. Az ékezetek a magánhangzók jelölésében segítenek. A helyesírást olvasással, gyakorlással és szabályok alkalmazásával tanuljuk. Ha bizonytalan vagy, használj helyesírási szótárt.",
  "A magyar helyesírás betűíró. Hangokat jelölő betűkkel írunk. Írásunk latin betűs. Helyesírásunk hangjelölő. A betűk többnyire a kiejtett hangokat jelölik. Helyesírásunk értelemtükröző. Az írás a jelentést is megmutatja.",
  "A beszédhangot kimondjuk és halljuk. A betű a beszédhang írott jele. A betűk összessége az ábécé. Az írásjegy a betű alkotóeleme. A cs kétjegyű, a dzs háromjegyű betű. Az írásjelek tagolják a szöveget.",
  "Az ékezetek a magánhangzók jelölésében segítenek. A helyesírást olvasással, gyakorlással és szabályok alkalmazásával tanuljuk. Ha bizonytalan vagy, használj helyesírási szótárt.",
  "Írásunk betűíró, latin betűs, hangjelölő és értelemtükröző. A hangot halljuk. A betűt látjuk. A betűk összessége az ábécé. A cs két írásjegyből áll. A dzs három írásjegyből áll. A pont és a kérdőjel írásjel. Gyakorolj! Ha bizonytalan vagy, nézz utána a helyesírási szótárban.",
  "Írásunk betűíró, latin betűs, hangjelölő és értelemtükröző. A hangot halljuk. A betűt látjuk. A betűk összessége az ábécé. A cs két írásjegyből áll. A dzs három írásjegyből áll. A pont és a kérdőjel írásjel. Gyakorolj!",
  "Ha bizonytalan vagy, nézz utána a helyesírási szótárban.",
  "A hangot halljuk. A betűt látjuk. Betűkkel írunk. Latin betűket használunk. Írásunk hangokat és jelentést is jelöl. A cs egy betű, két írásjeggyel. A dzs egy betű, három írásjeggyel. A pont írásjel. A betűk együtt alkotják az ábécét.",
  "A „kisfiú” gyermeket jelent. A „kis fiú” kis termetű fiúra utal. A „cs” egy betű, de két írásjegyből áll. A „Hová mész?” végén kérdőjel áll.",
  "A képírás rajzokkal közöl üzenetet. A képjelet piktogramnak nevezzük. A sumerek ékírása ék alakú jeleket használt. Az egyiptomi hieroglifák szavakat, szótagokat és hangokat is jelöltek. A kínai írás jelei szavakat vagy szóelemeket is jelölnek. A japán írásban szótagjelölő jelek is vannak. A föníciai ábécé 22 jele mássalhangzókat jelölt. A görög, latin és cirill ábécé története ehhez kapcsolódik. A magyar rovásírás jobbról balra halad.",
  "A képírás rajzokkal közöl üzenetet. A képjelet piktogramnak nevezzük. A sumerek ékírása ék alakú jeleket használt. Az egyiptomi hieroglifák szavakat, szótagokat és hangokat is jelöltek.",
  "A kínai írás jelei szavakat vagy szóelemeket is jelölnek. A japán írásban szótagjelölő jelek is vannak. A föníciai ábécé 22 jele mássalhangzókat jelölt. A görög, latin és cirill ábécé története ehhez kapcsolódik.",
  "A magyar rovásírás jobbról balra halad.",
  "A képírás képekkel üzen. A sumerek ékírást használtak. Az egyiptomiak hieroglifákkal írtak. A föníciaiak ábécéje 22 jelből állt. Ma latin betűkkel írunk. A rovásírás jobbról balra halad.",
  "A képírás rajzokkal üzen. Az ábécé betűkből áll. Magyarul latin betűkkel írunk. A rovásírás jobbról balra halad.",
  "☀️ = nap, 🌙 = hold. Ezek mai képi jelek, nem eredeti ókori írásjelek.",
  "A magyar szavak írásához 40 betűt használunk. A teljes ábécé 44 betűs: a q, w, x, y is szerepel benne. A kétjegyű betűk: cs, dz, gy, ly, ny, sz, ty, zs. A dzs háromjegyű. A betűrendben az első eltérő betű dönt. A kis- és nagybetű azonos értékű. Az egyjegyű betű megelőzi a vele kezdődő többjegyűt. A kettőzött betűket két betűként vesszük figyelembe. A rövid és hosszú magánhangzók azonos értékűek, de ha csak a hosszúság tér el, a rövid kerül előre. A szóhatárokat nem vesszük figyelembe.",
  "A magyar szavak írásához 40 betűt használunk. A teljes ábécé 44 betűs: a q, w, x, y is szerepel benne. A kétjegyű betűk: cs, dz, gy, ly, ny, sz, ty, zs. A dzs háromjegyű. A betűrendben az első eltérő betű dönt.",
  "A kis- és nagybetű azonos értékű. Az egyjegyű betű megelőzi a vele kezdődő többjegyűt. A kettőzött betűket két betűként vesszük figyelembe. A rövid és hosszú magánhangzók azonos értékűek, de ha csak a hosszúság tér el, a rövid kerül előre.",
  "A szóhatárokat nem vesszük figyelembe.",
  "A magyar ábécé 40 betűből áll. A teljes ábécé 44 betűs. A cs és a gy kétjegyű. A dzs háromjegyű. Betűrendben az első eltérő betű dönt. A c megelőzi a cs betűt. Az a és á azonos értékű, de azonos szavaknál a rövid kerül előre.",
  "Az ábécé betűk sorrendje. Az a előbb van, mint a b. A c előbb van, mint a cs. A cs egy betű. A dzs is egy betű.",
  "alma – barack – citrom – csiga. A c a cs előtt áll.",
  "A szóban annyi szótag van, ahány magánhangzó. A magánhangzó önálló szótag is lehet. Egyszerű szavaknál a szótaghatáron választunk el. Két magánhangzó közötti egy mássalhangzó a következő szótagba kerül. Több mássalhangzó közül csak az utolsó kerül át. A kettőzött többjegyű betűt teljes alakban írjuk ki: hosz-szú. A régies családnévi betűk írásjegyeit nem bontjuk szét. Az idegen szavakat kiejtés szerint választjuk el. Az összetett szavakat az összetételi határon választjuk el: vas-út. Az igekötő határán is elválaszthatunk: el-ered.",
  "A szóban annyi szótag van, ahány magánhangzó. A magánhangzó önálló szótag is lehet. Egyszerű szavaknál a szótaghatáron választunk el. Két magánhangzó közötti egy mássalhangzó a következő szótagba kerül.",
  "Több mássalhangzó közül csak az utolsó kerül át. A kettőzött többjegyű betűt teljes alakban írjuk ki: hosz-szú. A régies családnévi betűk írásjegyeit nem bontjuk szét. Az idegen szavakat kiejtés szerint választjuk el.",
  "Az összetett szavakat az összetételi határon választjuk el: vas-út. Az igekötő határán is elválaszthatunk: el-ered.",
  "Annyi szótag van, ahány magánhangzó. Például: ci-ca. A ny egy betű, nem bontjuk szét: a-nya. A hosszú sz elválasztva: hosz-szú. Az összetett szó határán is elválasztunk: vas-út.",
  "Tapsolj minden szótagra! Ci-ca: két szótag. Al-ma: két szótag. Ba-nán: két szótag. A ny együtt marad: a-nya.",
  "alma → al-ma; banán → ba-nán; hosszú → hosz-szú; vasút → vas-út."
].map(text => ['female', clean(text)]));
// NyelvtanKaland 5 lessons 13-24 exact rules and examples; source blob 658e906252ba372fda9f00074fc68da3c8e58c7e
narration.push(...[
  "A levél megszólítással kezdődik. A levél tartalmát bekezdésekre tagoljuk. A megszólítás illeszkedik a címzetthez. A végén levélzáró fordulat, elköszönés és aláírás áll. A keltezés megadja a helyet és az időt. A dátumban az év és a nap után pont áll. A hónap kiírható, rövidíthető vagy számmal jelölhető. Névutó előtt és birtokviszonyban az évszám után nincs pont. A toldalékot kötőjellel kapcsoljuk: 2026-ban, május 5-én. Az utóirat jele: Ui.",
  "A levél megszólítással kezdődik. A levél tartalmát bekezdésekre tagoljuk. A megszólítás illeszkedik a címzetthez. A végén levélzáró fordulat, elköszönés és aláírás áll. A keltezés megadja a helyet és az időt.",
  "A dátumban az év és a nap után pont áll. A hónap kiírható, rövidíthető vagy számmal jelölhető. Névutó előtt és birtokviszonyban az évszám után nincs pont. A toldalékot kötőjellel kapcsoljuk: 2026-ban, május 5-én. Az utóirat jele: Ui.",
  "A levél részei: megszólítás, tartalom, elköszönés, aláírás, keltezés. A dátumban az év és a nap után pont áll. A hónapot kiírhatjuk. Toldalék előtt kötőjelet írunk: 2026-ban.",
  "A levelet megszólítással kezdjük. A végén elköszönünk és aláírjuk. A dátum megmutatja, mikor írtuk.",
  "Kedves Bence! Szombaton kirándulni megyünk. Szeretettel: Anna. Kelt: Szeged, 2026. május 5.",
  "A kiejtés elve szerint a helyes kiejtést követjük az írásban. A főnevek végén az ó és ő hosszú. A melléknevek végén az ú és ű hosszú: hosszú, gyönyörű. A főnevek végén az ú és ű általában hosszú, de vannak kivételek: kapu, falu, áru, eskü, menü. A szóvégi i általában rövid: kicsi. Kivételek: sí, rí, gyí. Az alakőrző szavak megtartják hosszú magánhangzójukat: szív, szíves. Az alakváltoztató szavak egyes toldalékok előtt rövidülnek: víz, vizet. Az a és e gyakran megnyúlik toldalék előtt: alma, almát. A hang hosszúsága jelentést is változtathat: hal, hall.",
  "A kiejtés elve szerint a helyes kiejtést követjük az írásban. A főnevek végén az ó és ő hosszú. A melléknevek végén az ú és ű hosszú: hosszú, gyönyörű.",
  "A főnevek végén az ú és ű általában hosszú, de vannak kivételek: kapu, falu, áru, eskü, menü. A szóvégi i általában rövid: kicsi. Kivételek: sí, rí, gyí. Az alakőrző szavak megtartják hosszú magánhangzójukat: szív, szíves.",
  "Az alakváltoztató szavak egyes toldalékok előtt rövidülnek: víz, vizet. Az a és e gyakran megnyúlik toldalék előtt: alma, almát. A hang hosszúsága jelentést is változtathat: hal, hall.",
  "A kiejtés elve szerint a helyes kiejtést követjük. A hajó és az erdő végén hosszú a magánhangzó. A hosszú és a gyönyörű végén is hosszú. Kivételek: falu, kapu, menü. Figyeld a szó változását: víz – vizet, szív – szíves. A hal és a hall mást jelent.",
  "A kiejtés elve szerint a helyes kiejtést követjük. A hajó és az erdő végén hosszú a magánhangzó. A hosszú és a gyönyörű végén is hosszú. Kivételek: falu, kapu, menü. Figyeld a szó változását: víz – vizet, szív – szíves.",
  "A hal és a hall mást jelent.",
  "Figyeld a rövid és hosszú hangokat! Hajó, erdő: hosszú a szó vége. Kapu, falu: rövid u. A hal állat. A hall azt jelenti, hogy érzékeli a hangot.",
  "A hal a vízben úszik. Anna zenét hall. A víz hideg. Vizet iszom.",
  "A szövegszerkesztés a mondanivaló megtervezése és elrendezése. Először válassz témát, célt és gondolj az olvasóra. Az anyaggyűjtés során olvass, figyelj meg, kérdezz és jegyzetelj. Ellenőrizd a források hitelességét. Jegyezd fel a szerzőt, címet, kiadót, évet és oldalszámot. A gondolattérkép összekapcsolja az ötleteket. A vázlat rendszerezi őket. A tételmondat a bekezdés lényegét foglalja össze. A címszavas vázlat kulcsszavakból áll. A jó vázlat pontos, arányos és áttekinthető.",
  "A szövegszerkesztés a mondanivaló megtervezése és elrendezése. Először válassz témát, célt és gondolj az olvasóra. Az anyaggyűjtés során olvass, figyelj meg, kérdezz és jegyzetelj. Ellenőrizd a források hitelességét.",
  "Jegyezd fel a szerzőt, címet, kiadót, évet és oldalszámot. A gondolattérkép összekapcsolja az ötleteket. A vázlat rendszerezi őket. A tételmondat a bekezdés lényegét foglalja össze. A címszavas vázlat kulcsszavakból áll.",
  "A jó vázlat pontos, arányos és áttekinthető.",
  "Először válassz témát. Gyűjts hozzá információkat. Ellenőrizd a forrásokat. Írd le a fontos gondolatokat. A vázlat segít sorrendbe tenni őket. A tételmondat a bekezdés lényegét mondja el.",
  "Válassz témát! Gyűjts ötleteket! Írd le a fontos szavakat! A vázlat segít a sorrendben.",
  "Téma: A mókus. Szöveg: A mókus ügyesen mászik a fákra. Magvakat és diót is eszik. Télre táplálékot gyűjt. Vázlat: mozgás – táplálék – téli készülődés.",
  "A szóelemzés elve szerint a szóelemek eredeti alakját felismerhetően írjuk le. A kiejtés eltérhet az írástól: barát + ság = barátság. Az összetett szavak tagjait is megőrizzük: vas + út = vasút. Az együtt szóban egy gy betűt írunk. A kisebbség szóban egy s betűt írunk a két b után. A h végű szavakban a h-t akkor is jelöljük, ha nem ejtjük: méh, méhtől. Egyes alakok kétféleképpen helyesek: méhvel és méhhel. Bizonyos felszólító alakokban a kiejtés változását jelöljük: fut + j = fuss. Az e-mailben is ügyelj a helyesírásra és az udvarias megszólításra.",
  "A szóelemzés elve szerint a szóelemek eredeti alakját felismerhetően írjuk le. A kiejtés eltérhet az írástól: barát + ság = barátság. Az összetett szavak tagjait is megőrizzük: vas + út = vasút. Az együtt szóban egy gy betűt írunk.",
  "A kisebbség szóban egy s betűt írunk a két b után. A h végű szavakban a h-t akkor is jelöljük, ha nem ejtjük: méh, méhtől. Egyes alakok kétféleképpen helyesek: méhvel és méhhel.",
  "Bizonyos felszólító alakokban a kiejtés változását jelöljük: fut + j = fuss. Az e-mailben is ügyelj a helyesírásra és az udvarias megszólításra.",
  "A szóelemzés segít felismerni a szó részeit. Barát + ság = barátság. Kert + ben = kertben. A szó részeit akkor is megőrizzük, ha másképp halljuk. A méh szó végén leírjuk a h-t. A fuss szó felszólító alak.",
  "A szavaknak részei vannak. Kert + ben = kertben. Barát + ság = barátság. Figyeld meg a szó részeit!",
  "ad + ja = adja; barát + ság = barátság; vas + út = vasút.",
  "A hagyomány elve őrzi a régies családnevek írását. Például Móricz Zsigmond és Kossuth Lajos. A j és az ly ma ugyanazt a hangot jelöli. Az ly-os szavak írását meg kell jegyeznünk. Az egyszerűsítés elve szerint toldalékoláskor három egyforma mássalhangzó helyett általában kettőt írunk. Például toll + val = tollal. A hosszú többjegyű mássalhangzóknak csak az első írásjegyét kettőzzük meg. Például meggy + vel = meggyel. Kivétel a kettőzött mássalhangzóra végződő tulajdonnevek és az összetételek határa. Például Kiss-sel, sakk-kör, jegygyűrű.",
  "A hagyomány elve őrzi a régies családnevek írását. Például Móricz Zsigmond és Kossuth Lajos. A j és az ly ma ugyanazt a hangot jelöli. Az ly-os szavak írását meg kell jegyeznünk.",
  "Az egyszerűsítés elve szerint toldalékoláskor három egyforma mássalhangzó helyett általában kettőt írunk. Például toll + val = tollal. A hosszú többjegyű mássalhangzóknak csak az első írásjegyét kettőzzük meg. Például meggy + vel = meggyel.",
  "Kivétel a kettőzött mássalhangzóra végződő tulajdonnevek és az összetételek határa. Például Kiss-sel, sakk-kör, jegygyűrű.",
  "A hagyomány megőrzi a régi nevek és az ly-os szavak írását. Például Móricz, sólyom. Az egyszerűsítés miatt toll + val = tollal. Meggy + vel = meggyel. A neveknél és az összetételek határán figyelj a kivételekre: Kiss-sel, sakk-kör.",
  "A j és az ly ugyanazt a hangot jelöli. Az ly-os szavakat jegyezd meg! Például sólyom, lyuk. Egyszerűsítés: toll + val = tollal. Három l helyett két l-t írunk.",
  "🦅 sólyom – 🧀 sajt – toll + val = tollal – Kiss + vel = Kiss-sel.",
  "A jó cím rövid, érdekes és kapcsolódik a tartalomhoz. A bevezetés előkészíti a témát. Bemutathatja a szereplőket, az időt és a helyszínt. A tárgyalás fejti ki a témát vagy az eseményeket. A befejezés lezárja a szöveget. Tartalmazhat véleményt, tanulságot. A vázlat a fő gondolatokat foglalja össze. A nyelvhelyességhez a szavak pontos és a helyzethez illő használata is hozzátartozik. Én olvasnék, ők olvasnák a könyvet.",
  "A jó cím rövid, érdekes és kapcsolódik a tartalomhoz. A bevezetés előkészíti a témát. Bemutathatja a szereplőket, az időt és a helyszínt. A tárgyalás fejti ki a témát vagy az eseményeket. A befejezés lezárja a szöveget.",
  "Tartalmazhat véleményt, tanulságot. A vázlat a fő gondolatokat foglalja össze. A nyelvhelyességhez a szavak pontos és a helyzethez illő használata is hozzátartozik. Én olvasnék, ők olvasnák a könyvet.",
  "A cím utal a témára. A bevezetés elindítja a történetet. A tárgyalás elmondja, mi történt. A befejezés lezárja a történetet. A vázlatban csak a lényeget írjuk le.",
  "A történetnek három része van. Bevezetés: hol és kivel? Tárgyalás: mi történt? Befejezés: hogyan ért véget? A cím a történethez illik.",
  "Cím: Az elveszett sapka. Bevezetés: Reggel a buszmegállóba siettem. Tárgyalás: Észrevettem, hogy eltűnt a sapkám. Visszamentem, és a kapunál megtaláltam. Befejezés: Megkönnyebbültem.",
  "A magyar írás betűíró és hangjelölő. A négy helyesírási alapelv segít a szabályok alkalmazásában. Kiejtés: ahol lehet, a helyes kiejtést követjük. Szóelemzés: a szóelemek alakját felismerhetően megőrizzük. Hagyomány: megtartjuk a régies nevek és a j vagy ly hagyományos írásmódját. Egyszerűsítés: bizonyos betűkapcsolatokat rövidebben írunk. Figyelj a kivételekre is! Egy szó írásában több alapelv is érvényesülhet.",
  "A magyar írás betűíró és hangjelölő. A négy helyesírási alapelv segít a szabályok alkalmazásában. Kiejtés: ahol lehet, a helyes kiejtést követjük. Szóelemzés: a szóelemek alakját felismerhetően megőrizzük.",
  "Hagyomány: megtartjuk a régies nevek és a j vagy ly hagyományos írásmódját. Egyszerűsítés: bizonyos betűkapcsolatokat rövidebben írunk. Figyelj a kivételekre is! Egy szó írásában több alapelv is érvényesülhet.",
  "Négy helyesírási alapelv van. Kiejtés: figyelj a hangokra! Szóelemzés: keresd a szó részeit! Hagyomány: jegyezd meg a j és ly írását, a régi neveket! Egyszerűsítés: például sakk + vá = sakká.",
  "Kiejtés: szúnyog. Szóelemzés: dob + ta = dobta. Hagyomány: erkély. Egyszerűsítés: sakk + vá = sakká. Figyeld meg a példákat!",
  "Kiejtés: derűs. Szóelemzés: fogja. Hagyomány: páholy. Egyszerűsítés: füttyel.",
  "Az állandósult szókapcsolat több szóból álló, megszokott alakú kifejezés. Ilyen a társalgási fordulat és a közhely is. A szólás képszerű kifejezés. Jelentése gyakran átvitt: két legyet üt egy csapásra. A szóláshasonlat összehasonlítást tartalmaz. A közmondás általános tapasztalatot vagy tanácsot fogalmaz meg. A közmondásként idézett felszólító alakú mondat végére is pont kerülhet az általános tanács miatt. A szállóige ismert irodalmi, történelmi vagy más forrásból elterjedt idézet. A közhely elcsépelt fordulat.",
  "Az állandósult szókapcsolat több szóból álló, megszokott alakú kifejezés. Ilyen a társalgási fordulat és a közhely is. A szólás képszerű kifejezés. Jelentése gyakran átvitt: két legyet üt egy csapásra.",
  "A szóláshasonlat összehasonlítást tartalmaz. A közmondás általános tapasztalatot vagy tanácsot fogalmaz meg. A közmondásként idézett felszólító alakú mondat végére is pont kerülhet az általános tanács miatt.",
  "A szállóige ismert irodalmi, történelmi vagy más forrásból elterjedt idézet. A közhely elcsépelt fordulat.",
  "A szólás képszerű kifejezés. Például: lógatja az orrát. Ez azt jelenti, hogy szomorú. A szóláshasonlat összehasonlít: lassú, mint a csiga. A közmondás tanácsot vagy tapasztalatot közöl. A szállóige ismert idézet. A köszönés is lehet állandósult fordulat.",
  "A szólás képszerű kifejezés. Például: lógatja az orrát. Ez azt jelenti, hogy szomorú. A szóláshasonlat összehasonlít: lassú, mint a csiga. A közmondás tanácsot vagy tapasztalatot közöl. A szállóige ismert idézet.",
  "A köszönés is lehet állandósult fordulat.",
  "A szólás jelentését nem mindig szó szerint értjük. Lógatja az orrát = szomorú. A szóláshasonlat összehasonlít. Lassú, mint a csiga. A közmondás tanácsot ad. A szállóige ismert idézet.",
  "🐌 Lassú, mint a csiga. 💡 Két legyet üt egy csapásra = egy tettével két célt ér el.",
  "A könyvtár dokumentumokat gyűjt, rendez és hozzáférhetővé tesz. Lehet iskolai, települési, egyetemi vagy szakkönyvtár. A katalógus megmutatja a gyűjtemény adatait. A raktári jelzet segít megtalálni a könyvet. A szabadpolcon közvetlenül kereshetünk. Az olvasójegy a könyvtári tagsághoz kapcsolódik. A szótár szavakról, a lexikon és az enciklopédia ismeretekről tájékoztat. A kereséskor jegyezd fel a szerzőt, címet és a forrást. Ellenőrizd, megbízható-e az információ.",
  "A könyvtár dokumentumokat gyűjt, rendez és hozzáférhetővé tesz. Lehet iskolai, települési, egyetemi vagy szakkönyvtár. A katalógus megmutatja a gyűjtemény adatait. A raktári jelzet segít megtalálni a könyvet.",
  "A szabadpolcon közvetlenül kereshetünk. Az olvasójegy a könyvtári tagsághoz kapcsolódik. A szótár szavakról, a lexikon és az enciklopédia ismeretekről tájékoztat. A kereséskor jegyezd fel a szerzőt, címet és a forrást.",
  "Ellenőrizd, megbízható-e az információ.",
  "A könyvtárban könyveket és más dokumentumokat találunk. A katalógusban keresünk. A raktári jelzet megmutatja, hol keressük a könyvet. A szótár a szavakhoz, az enciklopédia a témákhoz ad segítséget. Jegyezd fel, honnan származik az információ!",
  "A könyvtárban könyveket és más dokumentumokat találunk. A katalógusban keresünk. A raktári jelzet megmutatja, hol keressük a könyvet. A szótár a szavakhoz, az enciklopédia a témákhoz ad segítséget.",
  "Jegyezd fel, honnan származik az információ!",
  "A könyvtáros segít keresni. A katalógus a könyvek adatait mutatja. A jelzet segít megtalálni a könyvet. A szótárban szavakat keresünk.",
  "Példa: A vidám szó rokon értelmű párját a szinonimaszótárban keresem. A könyv címét megkeresem a katalógusban, majd a jelzet alapján a polcon.",
  "A szólásokat és közmondásokat a helyzethez illően használjuk. A szólás jelentését gyakran átvitt értelemben kell megérteni. Az állandósult szókapcsolatok megszokott alakját megőrizzük. A történet eseményei kapcsolódjanak a közmondás tanulságához. A jó fogalmazásnak van eleje, közepe és vége. Ha egy közmondást választasz címnek, a történet mutassa meg a jelentését. A befejezésben fogalmazd meg a tanulságot.",
  "A szólásokat és közmondásokat a helyzethez illően használjuk. A szólás jelentését gyakran átvitt értelemben kell megérteni. Az állandósult szókapcsolatok megszokott alakját megőrizzük.",
  "A történet eseményei kapcsolódjanak a közmondás tanulságához. A jó fogalmazásnak van eleje, közepe és vége. Ha egy közmondást választasz címnek, a történet mutassa meg a jelentését. A befejezésben fogalmazd meg a tanulságot.",
  "A szólás illeszkedjen a történethez. Ne cseréld fel a szólás szavait! A közmondás lehet a történet címe vagy tanulsága. Az eseményeket érthető sorrendben mondd el.",
  "Figyeld meg, mit jelent a szólás! Válaszd a történethez illő mondást! A történetnek legyen eleje, közepe és vége.",
  "Példa: Áron és barátai külön-külön nem tudták elmozdítani a padot. Együtt sikerült. Sok lúd disznót győz.",
  "Az elbeszélés történetet mond el. Bemutatja a szereplőket, a helyszínt és az események idejét. A cselekményt általában időrendben mutatjuk be. Saját élményt gyakran egyes szám első személyben, mások történetét egyes szám harmadik személyben mondunk el. A dialógus párbeszéd, a monológ egy szereplő hosszabb önálló megszólalása. A bevezetés megteremti a kiinduló helyzetet. A tárgyalás kibontja az eseményeket. A befejezés lezárja a történetet. A párhuzamos szerkesztés hasonló vagy ellentétes élményeket állít egymás mellé.",
  "Az elbeszélés történetet mond el. Bemutatja a szereplőket, a helyszínt és az események idejét. A cselekményt általában időrendben mutatjuk be.",
  "Saját élményt gyakran egyes szám első személyben, mások történetét egyes szám harmadik személyben mondunk el. A dialógus párbeszéd, a monológ egy szereplő hosszabb önálló megszólalása. A bevezetés megteremti a kiinduló helyzetet.",
  "A tárgyalás kibontja az eseményeket. A befejezés lezárja a történetet. A párhuzamos szerkesztés hasonló vagy ellentétes élményeket állít egymás mellé.",
  "Az elbeszélés egy történet. Mondd el, kivel, hol és mikor történt! Rendezd időrendbe az eseményeket! Saját élményedről mondhatod: elindultam. Más történetéről: elindult. A dialógus párbeszéd. A monológ egy szereplő önálló megszólalása.",
  "Az elbeszélés történetet mond el. Ki? Hol? Mikor? Mi történt? A történetnek van eleje, közepe és vége. A párbeszédben a szereplők beszélgetnek.",
  "Szombat reggel a kertben voltam. Egy kismadár berepült a fészerbe. Kinyitottam az ajtót, és a madár kirepült. Megkönnyebbültem.",
  "A leírás tárgyat, élőlényt, helyszínt vagy tájat mutat be. A tulajdonságokat pontos szavakkal fejezzük ki. Figyelj a színekre, alakokra, hangokra és más érzékelhető részletekre. Használj kifejező igéket: magasodik, kanyarog, csillog. A térbeli sorrend segít követni a látványt. Haladhatsz közelről távolra, távolról közelre vagy az egésztől a részletek felé.",
  "A leírás tárgyat, élőlényt, helyszínt vagy tájat mutat be. A tulajdonságokat pontos szavakkal fejezzük ki. Figyelj a színekre, alakokra, hangokra és más érzékelhető részletekre. Használj kifejező igéket: magasodik, kanyarog, csillog.",
  "A térbeli sorrend segít követni a látványt. Haladhatsz közelről távolra, távolról közelre vagy az egésztől a részletek felé.",
  "A leírás megmutatja, milyen valami. Használj pontos szavakat a színére, alakjára és méretére! Haladj választott sorrendben, például közelről távolra.",
  "A leírás megmutatja, milyen egy tárgy, állat vagy hely. Milyen a színe? Milyen az alakja? Hol van? Figyeld meg a részleteket!",
  "A pad előtt apró virágok nyílnak. Mögötte keskeny patak csillog. A távolban zöld domb magasodik."
].map(text => ['female', clean(text)]));
// NyelvtanKaland 5 lessons 25-36 exact rules and examples; source blob 658e906252ba372fda9f00074fc68da3c8e58c7e
narration.push(...[
  "Az állandósult szókapcsolatok közé tartoznak a társalgási fordulatok, a szólások, a szóláshasonlatok, a közmondások és a szállóigék. Az elbeszélés eseményeket mond el, általában időrendben. A leírás tulajdonságokat mutat be, gyakran térbeli sorrendben. A jellemzés egy személy külső és belső tulajdonságait tárja fel. A szöveg megalkotását vázlattal készítjük elő. A könyvtárban a katalógus és a megfelelő segédkönyv segíti az információkeresést.",
  "Az állandósult szókapcsolatok közé tartoznak a társalgási fordulatok, a szólások, a szóláshasonlatok, a közmondások és a szállóigék. Az elbeszélés eseményeket mond el, általában időrendben.",
  "A leírás tulajdonságokat mutat be, gyakran térbeli sorrendben. A jellemzés egy személy külső és belső tulajdonságait tárja fel. A szöveg megalkotását vázlattal készítjük elő.",
  "A könyvtárban a katalógus és a megfelelő segédkönyv segíti az információkeresést.",
  "A szólás képszerű kifejezés, a közmondás tapasztalat vagy tanács. Az elbeszélés történetet mond el. A leírás megmutatja, milyen valami. A jellemzés személyt mutat be. A szöveg előtt készíts vázlatot!",
  "Elbeszélés: mi történt? Leírás: milyen valami? Jellemzés: milyen valaki? A közmondás tanácsot ad. A szólás gyakran képszerűen fejez ki valamit.",
  "Elbeszélés: Elmentem a tóhoz. Leírás: A tó vize zöldeskék. Jellemzés: A barátom figyelmes és türelmes.",
  "A nyelv egymásra épülő egységeit nyelvi szinteknek nevezzük. A hangokat kimondjuk és halljuk, írásban betűkkel jelöljük őket. A szóelemek közé tartoznak a szótövek és toldalékok: kert + ben. A szavakból szószerkezeteket alkothatunk: zöld kert. A szavak és szószerkezetek mondatokká rendeződnek. Az összetartozó mondatokból szöveg épülhet. A palindrom olyan szó vagy kifejezés, amely megfelelő olvasási szabály szerint visszafelé is ugyanúgy olvasható. Például radar.",
  "A nyelv egymásra épülő egységeit nyelvi szinteknek nevezzük. A hangokat kimondjuk és halljuk, írásban betűkkel jelöljük őket. A szóelemek közé tartoznak a szótövek és toldalékok: kert + ben.",
  "A szavakból szószerkezeteket alkothatunk: zöld kert. A szavak és szószerkezetek mondatokká rendeződnek. Az összetartozó mondatokból szöveg épülhet.",
  "A palindrom olyan szó vagy kifejezés, amely megfelelő olvasási szabály szerint visszafelé is ugyanúgy olvasható. Például radar.",
  "A nyelvi szintek egymásra épülnek. Hangok → szóelemek → szavak → szószerkezetek → mondatok → szöveg. A szóelem lehet szótő vagy toldalék. Például kert + ben = kertben. A hangot halljuk, a betűt látjuk.",
  "A hangot kimondjuk. A hangokból szóelemek és szavak épülnek. Kert + ben = kertben. A szavakból szószerkezetek és mondatok állnak össze. Az összetartozó mondatok szöveget alkothatnak.",
  "k, e, r, t → kert + ben → kertben → szép kertben → A szép kertben játszunk. → A szép kertben játszunk. Később bemegyünk a házba.",
  "A fonéma a nyelv legkisebb jelentésmegkülönböztető hangegysége. Önálló jelentése általában nincs, de cseréje megváltoztathatja a szó jelentését: kar – kár. Az iskolai felosztás szerint a magyarban 39 beszédhang van, a j és ly ugyanazt a hangot jelöli. Beszédkor a levegő a tüdőből a légcsövön át a gégébe, majd a garatba jut. Innen a szájüregen vagy az orrüregen át távozik. A nyelv, az ajkak, a fogak és a szájpadlás alakítják a hangokat. A zöngés hangoknál rezegnek a hangszalagok. A zöngétlen hangoknál nincs ilyen rezgés. Magánhangzóink zöngések. A mássalhangzók képzésekor zár vagy szűkület alakulhat ki. Az m, n, ny orrhangok.",
  "A fonéma a nyelv legkisebb jelentésmegkülönböztető hangegysége. Önálló jelentése általában nincs, de cseréje megváltoztathatja a szó jelentését: kar – kár.",
  "Az iskolai felosztás szerint a magyarban 39 beszédhang van, a j és ly ugyanazt a hangot jelöli. Beszédkor a levegő a tüdőből a légcsövön át a gégébe, majd a garatba jut. Innen a szájüregen vagy az orrüregen át távozik.",
  "A nyelv, az ajkak, a fogak és a szájpadlás alakítják a hangokat. A zöngés hangoknál rezegnek a hangszalagok. A zöngétlen hangoknál nincs ilyen rezgés. Magánhangzóink zöngések. A mássalhangzók képzésekor zár vagy szűkület alakulhat ki.",
  "Az m, n, ny orrhangok.",
  "A beszédhang segít megkülönböztetni a szavakat. Például kar – kár. A levegő a tüdőből a légcsövön át a gégébe jut. A szánkon vagy az orrunkon át távozik. A hangszalagok rezgése adja a zöngét. Próbáld ki: zzz és szszsz! A z hangnál érezheted a rezgést. A magánhangzók zöngések.",
  "A beszédhang segít megkülönböztetni a szavakat. Például kar – kár. A levegő a tüdőből a légcsövön át a gégébe jut. A szánkon vagy az orrunkon át távozik. A hangszalagok rezgése adja a zöngét. Próbáld ki: zzz és szszsz!",
  "A z hangnál érezheted a rezgést. A magánhangzók zöngések.",
  "A beszédhangokat a beszélőszerveinkkel képezzük. A levegő a tüdőből indul. A hangszalagok rezeghetnek. Mondd ki: zzz! Most: szszsz! Figyeld meg a különbséget!",
  "Tüdő → légcső → gége → garat → szájüreg vagy orrüreg. A z zöngés, az sz zöngétlen.",
  "A magyar nyelvben 14 magánhangzó van. Képzésükkor a hangszalagok rezegnek, a szájüregben a levegő nem ütközik zárba vagy szűkületbe. Időtartam szerint rövidek: a, e, i, o, ö, u, ü; hosszúak: á, é, í, ó, ő, ú, ű. A nyelv vízszintes helyzete szerint magasak: e, é, i, í, ö, ő, ü, ű; mélyek: a, á, o, ó, u, ú. Ajakműködés szerint ajakkerekítésesek: a, o, ó, ö, ő, u, ú, ü, ű; ajakrésesek: á, e, é, i, í. Az a–á és e–é párok képzése nemcsak időtartamban tér el.",
  "A magyar nyelvben 14 magánhangzó van. Képzésükkor a hangszalagok rezegnek, a szájüregben a levegő nem ütközik zárba vagy szűkületbe. Időtartam szerint rövidek: a, e, i, o, ö, u, ü; hosszúak: á, é, í, ó, ő, ú, ű.",
  "A nyelv vízszintes helyzete szerint magasak: e, é, i, í, ö, ő, ü, ű; mélyek: a, á, o, ó, u, ú. Ajakműködés szerint ajakkerekítésesek: a, o, ó, ö, ő, u, ú, ü, ű; ajakrésesek: á, e, é, i, í.",
  "Az a–á és e–é párok képzése nemcsak időtartamban tér el.",
  "14 magánhangzónk van. Rövidek: a, e, i, o, ö, u, ü. Hosszúak: á, é, í, ó, ő, ú, ű. Magasak: e, é, i, í, ö, ő, ü, ű. Mélyek: a, á, o, ó, u, ú. Figyeld meg az ajkad: az ö kerekített, az é ajakréses.",
  "A magánhangzókat akadály nélkül ejtjük. Rövid például az o, hosszú az ó. Magas például az é, mély az a. Figyeld meg a hangokat!",
  "öt – őt: a hang hosszúsága megváltoztatja a szó jelentését. A tűz szóban egy hosszú, magas, ajakkerekítéses magánhangzó van.",
  "A hangrend a szó magánhangzóinak rendje. Magas hangrendű: csak magas magánhangzót tartalmaz (fenyő). Mély hangrendű: csak mélyet (galamb). Vegyes hangrendű: magasat és mélyet is (zsiráf). Az illeszkedés során a többalakú toldalék alakja igazodik a szóhoz. Mély: házban. Magas: kertben. A vegyes hangrendű szavak gyakran mély, de olykor magas toldalékot kapnak: papírban, októberben. Összetett szónál az utolsó tag a meghatározó: napfényben, üvegpohárban. Háromalakú toldaléknál az ajakműködés is számít: házhoz, székhez, tükörhöz. Az egyalakú toldalék alakja nem változik: házig, kertig.",
  "A hangrend a szó magánhangzóinak rendje. Magas hangrendű: csak magas magánhangzót tartalmaz (fenyő). Mély hangrendű: csak mélyet (galamb). Vegyes hangrendű: magasat és mélyet is (zsiráf).",
  "Az illeszkedés során a többalakú toldalék alakja igazodik a szóhoz. Mély: házban. Magas: kertben. A vegyes hangrendű szavak gyakran mély, de olykor magas toldalékot kapnak: papírban, októberben.",
  "Összetett szónál az utolsó tag a meghatározó: napfényben, üvegpohárban. Háromalakú toldaléknál az ajakműködés is számít: házhoz, székhez, tükörhöz. Az egyalakú toldalék alakja nem változik: házig, kertig.",
  "Magas hangrend: csak magas magánhangzók (körte). Mély hangrend: csak mélyek (alma). Vegyes hangrend: mindkettő (ceruza). Az illeszkedésnél a toldalék alakját választjuk ki: házban, kertben. A vegyes szavaknál figyelj a megszokott alakra. Összetett szónál az utolsó tag számít.",
  "Magas hangrend: csak magas magánhangzók (körte). Mély hangrend: csak mélyek (alma). Vegyes hangrend: mindkettő (ceruza). Az illeszkedésnél a toldalék alakját választjuk ki: házban, kertben. A vegyes szavaknál figyelj a megszokott alakra.",
  "Összetett szónál az utolsó tag számít.",
  "Alma: mély. Körte: magas. Ceruza: vegyes. A megfelelő toldalékot válaszd: házban, kertben. Ez az illeszkedés.",
  "asztalhoz – székhez – tükörhöz. papírban – októberben. napfényben – üvegpohárban.",
  "A mássalhangzók képzésekor a levegő útjában zár vagy szűkület alakul ki. Időtartamuk lehet rövid vagy hosszú. A hosszú egyjegyű betűt megkettőzzük: l → ll. A hosszú két- és háromjegyű betű első írásjegyét kettőzzük: ny → nny, dzs → ddzs. Összetételi határon megőrizzük mindkét tag alakját: kulcscsomó. A mássalhangzók zöngések vagy zöngétlenek. A képzés helye szerint a tankönyvi felosztásban ajakhangok, foghangok, szájpadláshangok és gégehang szerepelnek. A képzés módja szerint például zárhangokat, réshangokat és zár-réshangokat különböztetünk meg.",
  "A mássalhangzók képzésekor a levegő útjában zár vagy szűkület alakul ki. Időtartamuk lehet rövid vagy hosszú. A hosszú egyjegyű betűt megkettőzzük: l → ll. A hosszú két- és háromjegyű betű első írásjegyét kettőzzük: ny → nny, dzs → ddzs.",
  "Összetételi határon megőrizzük mindkét tag alakját: kulcscsomó. A mássalhangzók zöngések vagy zöngétlenek. A képzés helye szerint a tankönyvi felosztásban ajakhangok, foghangok, szájpadláshangok és gégehang szerepelnek.",
  "A képzés módja szerint például zárhangokat, réshangokat és zár-réshangokat különböztetünk meg.",
  "A mássalhangzó lehet rövid vagy hosszú, zöngés vagy zöngétlen. A hosszú betűt kettőzzük: l → ll, ny → nny. A b zöngés, a p zöngétlen. A hang képzésében az ajkak, fogak, szájpadlás és gége is részt vehet.",
  "A mássalhangzó lehet rövid (l) vagy hosszú (ll). A hosszúságot írásban is jelöljük. Hal: állat. Hall: érzékeli a hangot. A b és p hang különbözik zöngésségében.",
  "hal – hall; megy – meggy; vér – fér. ny → nny; sz → ssz; dzs → ddzs.",
  "A szövegértés során megkeressük az adatokat, összekapcsoljuk őket és következtetünk belőlük. Táblázat olvasásakor figyelj a sorokra, oszlopokra és a jelmagyarázatra. A kiselőadás egy témát mutat be a hallgatóságnak. Gyűjts megbízható információkat, válogasd ki a lényeget, készíts vázlatot! Szólítsd meg a hallgatóságot, vezesd be a témát, fejtsd ki, majd foglald össze! A lecke 3–4 perces előadást javasol. A beszámoló egy eseményről vagy elvégzett munkáról tájékoztat, szóban vagy írásban. Az élménybeszámoló személyesebb.",
  "A szövegértés során megkeressük az adatokat, összekapcsoljuk őket és következtetünk belőlük. Táblázat olvasásakor figyelj a sorokra, oszlopokra és a jelmagyarázatra. A kiselőadás egy témát mutat be a hallgatóságnak.",
  "Gyűjts megbízható információkat, válogasd ki a lényeget, készíts vázlatot! Szólítsd meg a hallgatóságot, vezesd be a témát, fejtsd ki, majd foglald össze! A lecke 3–4 perces előadást javasol.",
  "A beszámoló egy eseményről vagy elvégzett munkáról tájékoztat, szóban vagy írásban. Az élménybeszámoló személyesebb.",
  "A kiselőadás egy téma bemutatása. Keress információkat, készíts rövid vázlatot, és gyakorolj! Az előadásnak van bevezetése, tárgyalása és befejezése. A beszámoló elmondja, mi történt vagy milyen munkát végeztünk. A táblázatban a sorokat és oszlopokat együtt olvasd!",
  "A kiselőadás egy téma bemutatása. Keress információkat, készíts rövid vázlatot, és gyakorolj! Az előadásnak van bevezetése, tárgyalása és befejezése. A beszámoló elmondja, mi történt vagy milyen munkát végeztünk.",
  "A táblázatban a sorokat és oszlopokat együtt olvasd!",
  "A kiselőadásban bemutatsz egy témát. Először készülj fel! Mondd el érthetően a lényeget! A beszámolóban elmondod, mi történt. A táblázat segít megtalálni az adatokat.",
  "Téma: A kert madarai. Vázlat: 1. Milyen madarakat látunk? 2. Mit esznek? 3. Hogyan figyelhetjük meg őket? A végén összefoglalom a lényeget.",
  "Az egymás mellett álló mássalhangzók hatnak egymásra. Zöngésség szerinti részleges hasonulás: az első mássalhangzó zöngés vagy zöngétlen párját ejtjük a következő hang hatására. Például népdal: p → b; jégpálya: g → k. A v az előtte álló hangot nem teszi zöngéssé: hetven. Képzés helye szerinti részleges hasonulás: az n képzési helye megváltozik, például szénpor: n → m; ponty: n → ny. Ezeket a változásokat rendszerint nem jelöljük írásban. Ritka, rögzült kivétel például a lélegzik és a kesztyű.",
  "Az egymás mellett álló mássalhangzók hatnak egymásra. Zöngésség szerinti részleges hasonulás: az első mássalhangzó zöngés vagy zöngétlen párját ejtjük a következő hang hatására. Például népdal: p → b; jégpálya: g → k.",
  "A v az előtte álló hangot nem teszi zöngéssé: hetven. Képzés helye szerinti részleges hasonulás: az n képzési helye megváltozik, például szénpor: n → m; ponty: n → ny. Ezeket a változásokat rendszerint nem jelöljük írásban.",
  "Ritka, rögzült kivétel például a lélegzik és a kesztyű.",
  "A részleges hasonulás során a két egymás mellé kerülő mássalhangzó közül az egyik megváltozik. Népdal: p helyett b-t ejtünk. Jégpálya: g helyett k-t ejtünk. Ez zöngésség szerinti hasonulás. Szénpor: n helyett m-et ejtünk. Ez képzés helye szerinti hasonulás. A példákban az eredeti betűket írjuk le.",
  "A részleges hasonulás során a két egymás mellé kerülő mássalhangzó közül az egyik megváltozik. Népdal: p helyett b-t ejtünk. Jégpálya: g helyett k-t ejtünk. Ez zöngésség szerinti hasonulás. Szénpor: n helyett m-et ejtünk.",
  "Ez képzés helye szerinti hasonulás. A példákban az eredeti betűket írjuk le.",
  "Két egymás melletti mássalhangzó hat egymásra. Népdal: p-t írunk, b-t ejtünk. Színpad: n-t írunk, m-et ejtünk. Figyeld meg a különbséget!",
  "népdal: p → b; jégpálya: g → k; színpad: n → m; ponty: n → ny.",
  "Teljes hasonulás történik, ha két egymás mellett álló mássalhangzó közül az egyik teljesen azonossá válik a másikkal. Írásban jelölt teljes hasonulás: a változást le is írjuk. Például pad + -val → paddal; tündér + -vé → tündérré; ez + -ben → ebben. Írásban jelöletlen teljes hasonulás: csak a kiejtésben történik változás, írásban megtartjuk az eredeti szóelemeket. Például üljön [üjjön], hagyja [haggya], egészség [egésség]. Magánhangzó után a -val/-vel v-je megmarad: ceruzával.",
  "Teljes hasonulás történik, ha két egymás mellett álló mássalhangzó közül az egyik teljesen azonossá válik a másikkal. Írásban jelölt teljes hasonulás: a változást le is írjuk.",
  "Például pad + -val → paddal; tündér + -vé → tündérré; ez + -ben → ebben. Írásban jelöletlen teljes hasonulás: csak a kiejtésben történik változás, írásban megtartjuk az eredeti szóelemeket.",
  "Például üljön [üjjön], hagyja [haggya], egészség [egésség]. Magánhangzó után a -val/-vel v-je megmarad: ceruzával.",
  "Teljes hasonulás: az egyik mássalhangzó ugyanolyan lesz, mint a másik. Írásban jelölt: pad + val = paddal. Írásban jelöletlen: üljön; ejtve üjjön. A jelöletlen változást nem írjuk le!",
  "Pad + val = paddal. A v d-vé változik. Ezt le is írjuk. Üljön: üjjönnek ejtjük, de üljönnek írjuk. Ez a teljes hasonulás két fajtája.",
  "szék + -vel → székkel; hagy + -ja → hagyja, kiejtve [haggya].",
  "Összeolvadás: két különböző mássalhangzó találkozásakor egy harmadik hangot ejtünk. Például adjon [aggyon], tanítja [taníttya]. Rövidülés: a hosszú mássalhangzó egy másik mássalhangzó mellett kiejtve rövidülhet: varrt [vart]. Kiesés: mássalhangzók torlódásakor az egyik, gyakran a középső hang elmaradhat: mondta [monta]. Nyúlás: egy rövid mássalhangzó kiejtve hosszabbá válhat: szalag [szallag]. Ezeket a változásokat nem jelöljük írásban. A szögletes zárójel a szemléltető kiejtett alakot jelzi.",
  "Összeolvadás: két különböző mássalhangzó találkozásakor egy harmadik hangot ejtünk. Például adjon [aggyon], tanítja [taníttya]. Rövidülés: a hosszú mássalhangzó egy másik mássalhangzó mellett kiejtve rövidülhet: varrt [vart].",
  "Kiesés: mássalhangzók torlódásakor az egyik, gyakran a középső hang elmaradhat: mondta [monta]. Nyúlás: egy rövid mássalhangzó kiejtve hosszabbá válhat: szalag [szallag]. Ezeket a változásokat nem jelöljük írásban.",
  "A szögletes zárójel a szemléltető kiejtett alakot jelzi.",
  "Összeolvadás: d + j → hosszú gy (adjon). Rövidülés: hallgat [halgat]. Kiesés: mondta [monta]. Nyúlás: szalag [szallag]. A kiejtés változásait nem írjuk le.",
  "Adjon: aggyon. Hallgat: halgat. Mondta: monta. Szalag: szallag. A bal oldali alak a helyes írásmód. Kiejtéskor a hangok megváltozhatnak.",
  "tanítja [taníttya]; jobbra [jobra]; nézd meg [néz meg]; utána [utánna].",
  "A beszédhangokat betűkkel jelöljük. Egy betű több írásjegyből is állhat: cs, dzs. A kiejtés és a helyesírás nem mindig azonos. A magánhangzók időtartamuk, képzésük helye és ajakműködésük szerint csoportosíthatók. A hangrend és az illeszkedés a magánhangzók kapcsolatára vonatkozik. A mássalhangzók kapcsolatában részleges és teljes hasonulás, összeolvadás, rövidülés, kiesés vagy nyúlás fordulhat elő. Ismételd át az írásban jelölt és jelöletlen változásokat!",
  "A beszédhangokat betűkkel jelöljük. Egy betű több írásjegyből is állhat: cs, dzs. A kiejtés és a helyesírás nem mindig azonos. A magánhangzók időtartamuk, képzésük helye és ajakműködésük szerint csoportosíthatók.",
  "A hangrend és az illeszkedés a magánhangzók kapcsolatára vonatkozik. A mássalhangzók kapcsolatában részleges és teljes hasonulás, összeolvadás, rövidülés, kiesés vagy nyúlás fordulhat elő.",
  "Ismételd át az írásban jelölt és jelöletlen változásokat!",
  "A hangot ejtjük, a betűt írjuk. A magánhangzók lehetnek rövidek, hosszúak, magasak vagy mélyek. A hangrend a szó magánhangzóinak rendje. A mássalhangzók találkozásakor változhat a kiejtés. A legtöbb változást nem írjuk le.",
  "A hangot halljuk, a betűt látjuk. A hangok találkozásakor megváltozhat a kiejtés. Népdal: nébdal. Székkel: így ejtjük és írjuk. Tanítja: taníttya. Írásban a helyes alakot kell használni.",
  "népdal [nébdal] – részleges hasonulás; székkel – írásban jelölt teljes hasonulás; tanítja [taníttya] – összeolvadás.",
  "A magyar nyelvben az iskolai felosztás szerint 14 magánhangzó és 25 mássalhangzó van. A magánhangzó önmagában is alkothat szótagot: a-pa. A mássalhangzó a magyar szótagban magánhangzóhoz kapcsolódik. A magánhangzókat időtartam, nyelvhelyzet és ajakműködés, a mássalhangzókat időtartam, zöngésség, képzési hely és mód szerint csoportosítjuk. A magánhangzótörvények közül a hangrendet és illeszkedést, a mássalhangzótörvények közül a hasonulást, összeolvadást, rövidülést, kiesést és nyúlást ismételjük. A helyesírásban figyelj a szóelemekre!",
  "A magyar nyelvben az iskolai felosztás szerint 14 magánhangzó és 25 mássalhangzó van. A magánhangzó önmagában is alkothat szótagot: a-pa. A mássalhangzó a magyar szótagban magánhangzóhoz kapcsolódik.",
  "A magánhangzókat időtartam, nyelvhelyzet és ajakműködés, a mássalhangzókat időtartam, zöngésség, képzési hely és mód szerint csoportosítjuk.",
  "A magánhangzótörvények közül a hangrendet és illeszkedést, a mássalhangzótörvények közül a hasonulást, összeolvadást, rövidülést, kiesést és nyúlást ismételjük. A helyesírásban figyelj a szóelemekre!",
  "A magyarban 14 magánhangzót és 25 mássalhangzót különböztetünk meg. A hangrend lehet magas, mély vagy vegyes. A toldalék alakját az illeszkedés szabályai szerint választjuk ki. A mássalhangzók egymásra hatnak: hasonulhatnak, összeolvadhatnak, rövidülhetnek vagy kieshetnek. A kiejtett alak nem mindig azonos a helyes írásmóddal.",
  "A magyarban 14 magánhangzót és 25 mássalhangzót különböztetünk meg. A hangrend lehet magas, mély vagy vegyes. A toldalék alakját az illeszkedés szabályai szerint választjuk ki.",
  "A mássalhangzók egymásra hatnak: hasonulhatnak, összeolvadhatnak, rövidülhetnek vagy kieshetnek. A kiejtett alak nem mindig azonos a helyes írásmóddal.",
  "Magánhangzók: a, e, i, o, u és társaik. Mássalhangzók: például b, p, sz, ny. Mondd ki és figyeld meg a hangokat! A helyes szóalakot írd le: üljön, székkel, tanítja.",
  "apa → a-pa; fenyőhöz → illeszkedés; zsebkendő → b helyett p; fordítja → t + j helyett tty."
].map(text => ['female', clean(text)]));
export { tracks, words, narration };
