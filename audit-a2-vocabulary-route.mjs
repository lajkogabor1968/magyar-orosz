import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
const read=p=>readFileSync(new URL(p,import.meta.url),'utf8');
const env={window:{}};
for(const name of ['data.js','ecl-vocab.js'])runInNewContext(read(name),env);
const base=JSON.parse(JSON.stringify(env.window.MAGYAR_OROSZ_DATA.A2));
assert.equal(base.length,1200,'Declared A2 base dictionary changed; review scope');
for(const name of ['quizlet-reviewed.js','quizlet-reviewed-2.js','quizlet-reviewed-3.js','quizlet-lesson-links.js','a1a2-tankonyvi-kiegeszites.js',process.env.A2_VOCAB_SOURCE||'a2-guided-lessons.js','a2-independent-listening.js'])runInNewContext(read(name),env);
if(!process.env.A2_VOCAB_SOURCE)runInNewContext(read('a2-grammar-drills.js'),env);
const db=env.window.MAGYAR_OROSZ_DATA,book=read('lesson-book.js');
const courses=JSON.parse(book.match(/const courses=(\{[\s\S]*?\});\nconst dialogueTranslations=/)[1]);
env.window.TanmuhelyLinkQuizletLessons(courses);env.window.TanmuhelyEnrichA1A2(courses);
const {A2Units:units,A2ContextPhrases:phrases,A2IndependentReading:independent,A2IndependentListening:listening}=env.window;
courses.A2.push(...units.map(u=>u.lesson));assert.equal(courses.A2.length,46);
const rowSource=book.match(/function rowsFor\(lessonIndex,level\)\{[\s\S]*?\nreturn result\}/)?.[0];
assert.ok(rowSource,'Runtime card renderer changed; review manually');
const rowsFor=runInNewContext(rowSource+';rowsFor',{window:env.window,courses});
const norm=s=>String(s||'').normalize('NFC').toLocaleLowerCase('hu-HU').trim().replace(/\s+/gu,' ');
const tokens=s=>norm(s).match(/[\p{L}\p{M}\p{N}]+/gu)||[];
const inText=(label,text)=>{const a=tokens(label),b=tokens(text);return a.length>0&&b.some((_,i)=>a.every((t,j)=>t===b[i+j]))};
const ids=courses.A2.map((_,i)=>i<3?'core-'+(i+1):units[i-3].id);
// Text before a dialogue colon identifies the speaker, not spoken lexical content.
// Keep historical raw headword metrics separately from cleaned candidate hits.
const stripSpeaker=s=>String(s||'').replace(/^[\p{L}\p{M}][\p{L}\p{M} .-]{0,40}:\s+/u,'');
assert.equal(stripSpeaker('Beteg: Jó napot kívánok!'),'Jó napot kívánok!');
assert.equal(stripSpeaker('A beteg vár.'),'A beteg vár.');
function material(l,i){
 const id=ids[i],rows=rowsFor(i,'A2'),required=rows.slice(0,10),optional=rows.slice(10);
 const active=[...(l.grammarTable||[]).map(r=>r[0]),phrases?.[id]?.[0],...l.composition[2].split(/\s+\/\s+/)];
 const context=[...active,...l.dialogue,...l.reading.lines.map(r=>r[0]),...(l.preparation||[]).map(r=>r[0]),...rows.map(r=>r.example),...(independent?.[id]?.lines||[]).map(r=>r[0])];
 const modelPairs=[...(l.grammarTable||[]),phrases?.[id],...l.composition[2].split(/\s+\/\s+/).map((hu,j)=>[hu,units[i-3]?.writingTranslations?.[j]])].filter(r=>r?.[0]&&r?.[1]);
 const readingPairs=independent?.[id]?.lines||[];
 const visiblePairs=[...modelPairs,...l.reading.lines,...(l.preparation||[]),...rows.map(r=>[r.example,r.translation]),...readingPairs,...l.dialogue.map((hu,j)=>[stripSpeaker(hu),stripSpeaker(units[i-3]?.translations?.[j])])].filter(r=>r?.[0]&&r?.[1]);
 const cleanContext=[...active,...l.dialogue.map(stripSpeaker),...l.reading.lines.map(r=>r[0]),...(l.preparation||[]).map(r=>r[0]),...rows.map(r=>r.example),...readingPairs.map(r=>r[0])];
 return {rows,required,optional,active,context,cleanContext,modelPairs,readingPairs,visiblePairs,listen:listening?.[id]?.text};
}
const materials=courses.A2.map(material);
const byEntry=db.A2.map((r,i)=>{
 const head=norm(r[0]),sense=norm(r[1]),required=[],optional=[],exactSense=[],active=[],context=[],cleanContext=[],listeningText=[];
 for(const [j,l] of materials.entries()){
  if(l.required.some(x=>norm(x.hu)===head))required.push(j+1);
  if(l.optional.some(x=>norm(x.hu)===head))optional.push(j+1);
  if(l.rows.some(x=>norm(x.hu)===head&&norm(x.ru)===sense))exactSense.push(j+1);
  if(l.active.some(t=>inText(head,t)))active.push(j+1);
  if(l.context.some(t=>inText(head,t)))context.push(j+1);
  if(l.cleanContext.some(t=>inText(head,t)))cleanContext.push(j+1);
  if(inText(head,l.listen))listeningText.push(j+1);
 }
 return {index:i,head:r[0],meaning:r[1],required,optional,exactSense,active,context,cleanContext,listeningText};
});
function counts(entries){
 const count=f=>entries.filter(f).length;
 return {rows:entries.length,distinctHeads:new Set(entries.map(r=>norm(r.head))).size,requiredHead:count(r=>r.required.length),optionalHead:count(r=>r.optional.length),anyCardHead:count(r=>r.required.length||r.optional.length),exactCardSense:count(r=>r.exactSense.length),activeExactHead:count(r=>r.active.length),contextExactHead:count(r=>r.context.length),listeningTextExactHead:count(r=>r.listeningText.length),cardOrContext:count(r=>r.required.length||r.optional.length||r.context.length),noExactRouteEvidence:count(r=>!r.required.length&&!r.optional.length&&!r.context.length)};
}
const report={base:counts(byEntry.slice(0,1200)),runtime:counts(byEntry),requiredCards:materials.reduce((a,m)=>a+m.required.length,0),optionalCards:materials.reduce((a,m)=>a+m.optional.length,0)};


// Hand-reviewed inflections must have a concrete production model AND a reading
// occurrence, with the original dictionary row preserved. Not inferred lemmatization.
const reviewed=[
 [24,956,'közös program','közös program','közös programot'],
 [24,1195,'attól függ','attól függ','attól függ'],
 [24,990,'elhalasztja a kirándulást','elhalasztja a kirándulást','elhalasztja a kirándulást'],
 [24,989,'kulturális program','kulturális programot','kulturális program'],
 [25,1087,'késés miatt','késés miatt','késés miatt'],
 [25,1083,'átszállási idő','átszállási idő','átszállási idő'],
 [25,1082,'csatlakozás','csatlakozás','csatlakozást'],
 [25,1095,'visszaútra jegyet vesz','visszaútra is jegyet kell vennünk','visszaútra is jegyet kell venniük'],
 [26,1127,'álláshirdetés','álláshirdetés','álláshirdetés'],
 [26,1130,'munkatapasztalat','munkatapasztalatom','munkatapasztalata'],
 [26,1133,'részmunkaidő','részmunkaidőben','részmunkaidőben'],
 [26,1128,'önéletrajzot küld','önéletrajzot küldök','önéletrajzot küld'],
 [27,873,'unoka','unokáim','unokái'],
 [27,874,'unokatestvér','unokatestvéreim','unokatestvére'],
 [27,183,'esküvő','esküvőn','esküvő'],
 [27,223,'fénykép','fényképeim','fényképeket'],
 [28,1187,'útközben','útközben','útközben'],
 [28,1188,'váratlanul','váratlanul','váratlanul'],
 [28,1186,'időben odaér','időben odaértünk','időben odaértek'],
 [28,1189,'mindenképpen','mindenképpen','mindenképpen'],
 [29,284,'gulyásleves','gulyáslevest','gulyáslevest'],
 [29,300,'halászlé','halászlevet','halászlevet'],
 [29,696,'rántott hús','rántott húst','rántott húst'],
 [29,35,'bankkártya','bankkártyával','bankkártyával'],
 [29,423,'kifizet (fizet) valamit','a számlát most kifizetem','fizeti ki a saját számláját'],
 [30,925,'vidék','vidéken','vidéken'],
 [30,1042,'lakást bérel','lakást bérelni','lakást bérelni'],
 [30,481,'lakótárs','lakótársam','lakótárssal'],
 [30,480,'lakó','lakó','lakója'],
 [30,1092,'közlekedési lámpa','közlekedési lámpa','közlekedési lámpa'],
 [31,689,'pulóver','pulóverek','pulóvert'],
 [31,202,'farmernadrág','farmernadrágok','farmernadrág'],
 [31,715,'ruhadarab','ruhadarabot','ruhadarabot'],
 [31,184,'esőkabát','esőkabátot','esőkabátot'],
 [31,1063,'másik méretet kér','másik méretet kérek','másik méretet kér'],
 [32,1100,'szállásfoglalás','szállásfoglalás','szállásfoglalása'],
 [32,1101,'bejelentkezik a szállodába','bejelentkezünk a szállodába','bejelentkezik a szállodába'],
 [32,1102,'kijelentkezik a szállodából','kijelentkezünk a szállodából','kijelentkezik a szállodából'],
 [32,1103,'reggelit tartalmaz','reggelit tartalmaz','reggelit tartalmaz'],
 [32,1104,'szobakulcsot kér','szobakulcsot kérek','szobakulcsot kér'],
 [33,698,'régen','régen','régen'],
 [33,812,'találkozik (valakivel)','találkoztam Annával','találkoztak'],
 [33,1197,'időközben','időközben','időközben'],
 [33,1198,'még mindig','még mindig','még mindig'],
 [33,1199,'már nem','már nem','már nem'],
 [33,1146,'találkozót egyeztet','találkozót egyeztetünk','találkozót egyeztetnek'],
 [34,558,'megtanul (tanul) valamit','megtanultam magyarul időpontot kérni','megtanulta'],
 [34,160,'elolvas (olvas) valamit','elolvastam','elolvasott'],
 [34,556,'megpróbál (próbál) valamit csinálni','nem próbáltam meg magyarul telefonálni','megpróbált magyarul telefonálni'],
 [34,736,'sikerül','nem sikerült','nem sikerült'],
 [35,699,'regény','regényt','regényt'],
 [35,938,'visszaad (ad) valamit','visszaadom','visszaadja a könyvet'],
 [35,1143,'határidőt betart','határidőt mindig betartom','betartja az új határidőt'],
 [35,1144,'határidőt módosít','módosítani a határidőt','módosíthatja-e a határidőt'],
 [36,957,'időjárás-előrejelzés','időjárás-előrejelzés','időjárás-előrejelzés'],
 [36,185,'esős','esős','esős'],
 [36,347,'hűvös','hűvös','hűvös'],
 [36,958,'napos idő várható','napos idő várható','napos idő várható'],
 [36,993,'áttesz egy programot','teszünk át egy programot','teszi át a programot'],
 [37,675,'polc','polcot','polcot'],
 [37,117,'dolgozószoba','dolgozószobába','dolgozószobába'],
 [37,450,'konyhaasztal','konyhaasztalt','konyhaasztal'],
 [37,162,'előszoba','előszobából','előszobában'],
 [37,967,'bútorozott','bútorozott','bútorozott'],
 [37,972,'beköltözik','költözünk be','beköltöznek'],
 [38,619,'nyelviskola','nyelviskolában','nyelviskolába'],
 [38,620,'nyelvtan','nyelvtant','nyelvtant'],
 [38,1164,'szavakat ismétel','szavakat ismételünk','szavakat ismételnek'],
 [38,1165,'mondatot alkot','mondatokat alkotunk','mondatokat alkotnak'],
 [38,1167,'kérdést feltesz','felteszek egy kérdést','feltesz egy kérdést'],
 [38,1178,'lassabban beszél','lassabban beszélni','lassabban beszéljen'],
 [39,933,'virágbolt','virágboltban','virágboltban'],
 [39,143,'ékszerbolt','ékszerboltban','ékszerboltban'],
 [39,39,'becsomagol (csomagol) valamit','becsomagolja nekem az ajándékot','becsomagolja neki az ajándékot'],
 [39,156,'elkészít valamit (készít)','elkészítem a tortát','elkészíti a tortát'],
 [40,127,'edző','edző','edző'],
 [40,878,'úszás','úszás','úszás'],
 [40,1000,'rendszeresen úszik','rendszeresen úszhatok','rendszeresen úszik'],
 [40,48,'bérlet','bérlettel','bérletet'],
 [41,376,'járda','járdán','járdán'],
 [41,286,'gyalogol','gyalogolok','gyalogolnia'],
 [41,1091,'gyalogosátkelőhely','gyalogosátkelőhelynél','gyalogosátkelőhelynél'],
 [41,1094,'útvonalat tervez','útvonalat tervezek','útvonalat tervez'],
 [41,1093,'megállót keres','megállót keresek','buszmegállót keres'],
 [42,211,'felhív (hív) valakit','felhívja az ügyintézőt','felhívja az irodát'],
 [42,1148,'üzenetet hagy','hagyjak neki üzenetet','üzenetet hagy'],
 [42,1147,'visszahív valakit','visszahívja Annát','visszahívja Dórát'],
 [42,980,'üzenetre válaszol','válaszol az üzenetre','válaszol az üzenetre'],
 [43,105,'diákigazolvány','diákigazolványt','diákigazolványt'],
 [43,716,'ruhatár','ruhatárban','ruhatárban'],
 [43,224,'fényképez','fényképezni','fényképezni'],
 [43,1004,'fényképezőgép','fényképezőgépen','fényképezőgépen'],
 [44,1067,'online rendelés','online rendelés','online rendelést'],
 [44,1070,'rendelési szám','rendelési számot','rendelési számot'],
 [44,1068,'szállítási díj','szállítási díjat','szállítási díjat'],
 [44,1071,'rendelést visszaigazol','visszaigazolták a rendelést','visszaigazolják a rendelést'],
 [44,1034,'csomagot nyomon követ','nyomon követni a csomagot','nyomon tudja követni a csomagot'],
 [45,1056,'szerelőt hív','szerelőt hívunk','szerelőt hívunk'],
 [45,1184,'előre szól','előre szól','előre szól'],
 [45,1183,'segítséget ajánl','segítséget ajánlok','segítséget ajánl'],
 [45,1182,'megköszöni a segítséget','megköszönöm a segítséget','megköszöni a segítséget']
];
if(!process.env.A2_VOCAB_SOURCE)for(const [n,i,head,model,reading] of reviewed){
 assert.equal(base[i][0],head,'Stable dictionary index');
 assert(courses.A2[n-1].grammarTable.some(r=>inText(model,r[0])),head+' productive model');
 assert(independent[ids[n-1]].lines.some(r=>inText(reading,r[0])),head+' reading reuse');
 byEntry[i].reviewed={lesson:n,productiveForm:model,readingForm:reading};
}
assert.equal(new Set(reviewed.map(r=>r[1])).size,101);
if(!process.env.A2_VOCAB_SOURCE)console.error('PASS: 101 explicitly reviewed dictionary entries in productive models + independent reading (including inflections).');
// Final recap retrieves earlier vocabulary without declaring any new target.
if(!process.env.A2_VOCAB_SOURCE){
 const l=courses.A2[45],r=independent['a2-recap'];
 for(const [earlier,index,recapForm] of [
  [34,558,'megtanultam magyarul időpontot kérni'],
  [26,1127,'álláshirdetéseket'],
  [44,1071,'visszaigazolták a rendelést'],
  [25,1082,'csatlakozás miatt']
 ]){
  assert.equal(byEntry[index].reviewed.lesson,earlier);
  assert(l.grammarTable.some(row=>inText(recapForm,row[0])),recapForm);
 }
 assert(r.lines.some(row=>inText('önéletrajzot küldött',row[0])));
 assert(r.lines.some(row=>inText('csatlakozás miatt',row[0])));
 assert(r.lines.some(row=>inText('megtanulta',row[0])));
 assert(!reviewed.some(row=>row[0]===46),'Recap adds no new vocabulary targets');
 console.error('PASS: recap retrieves earlier reviewed vocabulary without new targeted entries.');
}

// Production-only additions are independently counted; do not imply a second reading occurrence.
const earlyProduction = [
 [
  4,
  1036,
  "átvételi értesítő",
  "átvételi értesítőt"
 ],
 [
  4,
  1035,
  "csomagkövetési szám",
  "csomagkövetési szám"
 ],
 [
  4,
  986,
  "címzett",
  "címzett"
 ],
 [
  4,
  1037,
  "ajánlott levél",
  "ajánlott levelet"
 ],
 [
  4,
  1038,
  "csomag feladása",
  "csomag feladása"
 ],
 [
  4,
  984,
  "normál szállítás",
  "normál szállítással"
 ],
 [
  4,
  357,
  "igazolvány",
  "igazolványát"
 ],
 [
  4,
  554,
  "megmutat (mutat) valamit",
  "Megmutatná"
 ],
 [
  5,
  1009,
  "időpontot módosít",
  "módosítani az orvosi időpontomat"
 ],
 [
  5,
  1106,
  "orvosi időpont",
  "orvosi időpontomat"
 ],
 [
  5,
  1010,
  "időpontot lemond",
  "lemondom az időpontot"
 ],
 [
  5,
  1011,
  "új időpontot kér",
  "Kérhetek új időpontot"
 ],
 [
  5,
  1013,
  "megfelel az időpont",
  "Megfelel az időpont"
 ],
 [
  5,
  1014,
  "várakozási idő",
  "várakozási idő"
 ],
 [
  6,
  1076,
  "árat összehasonlít",
  "Összehasonlítom a két árus árait"
 ],
 [
  6,
  1077,
  "nem éri meg",
  "nem éri meg"
 ],
 [
  6,
  1078,
  "fizetési mód",
  "fizetési módot"
 ],
 [
  6,
  522,
  "málna",
  "málnát"
 ],
 [
  7,
  973,
  "közvetlen járat",
  "közvetlen járat"
 ],
 [
  7,
  1080,
  "menetrendet megnéz",
  "Megnézem a menetrendet"
 ],
 [
  7,
  976,
  "kijelző",
  "kijelzőn"
 ],
 [
  7,
  1081,
  "járatot lekésik",
  "lekésem a járatot"
 ],
 [
  7,
  974,
  "másodosztályú jegy",
  "Másodosztályú jegyet"
 ],
 [
  7,
  1084,
  "jegyet érvényesít",
  "Hol kell érvényesíteni"
 ],
 [
  8,
  1054,
  "nem folyik a víz",
  "Nem folyik a víz"
 ],
 [
  8,
  1052,
  "vízóraállás",
  "vízóraállást"
 ],
 [
  8,
  1053,
  "áramszünet",
  "áramszünet"
 ],
 [
  8,
  978,
  "megfelelően működik",
  "megfelelően működik"
 ],
 [
  8,
  979,
  "felmelegíti a vizet",
  "nem melegíti fel a vizet"
 ],
 [
  8,
  1057,
  "készülék meghibásodik",
  "A készülék meghibásodott"
 ],
 [
  8,
  1058,
  "garanciális javítás",
  "garanciális javítás"
 ],
 [
  11,
  1113,
  "gyógyszert kivált",
  "kiváltani ezt a gyógyszert"
 ],
 [
  11,
  1114,
  "receptre kapható",
  "Receptre kapható"
 ],
 [
  11,
  1115,
  "gyógyszer adagolása",
  "gyógyszer adagolásáról"
 ],
 [
  11,
  1116,
  "mellékhatás",
  "mellékhatások"
 ],
 [
  11,
  1117,
  "étkezés után",
  "étkezés után"
 ],
 [
  12,
  1064,
  "felpróbál egy ruhát",
  "Felpróbálhatok egy másik ruhát"
 ],
 [
  12,
  220,
  "felpróbál (próbál) valamit",
  "Felpróbálhatok"
 ],
 [
  12,
  1065,
  "kiárusítás",
  "Kiárusítás"
 ],
 [
  12,
  1060,
  "hibás termék",
  "a hibás terméket"
 ],
 [
  12,
  1061,
  "terméket visszavisz",
  "Visszavihetem a hibás terméket"
 ],
 [
  12,
  1062,
  "pénzvisszatérítést kér",
  "Pénzvisszatérítést szeretnék kérni"
 ],
 [
  13,
  1141,
  "feladatot kap",
  "feladatot kaptam"
 ],
 [
  13,
  1142,
  "feladatot elvégez",
  "Mikor kell elvégeznem"
 ],
 [
  13,
  1145,
  "megbeszélésen részt vesz",
  "részt veszek egy megbeszélésen"
 ],
 [
  13,
  542,
  "megbeszélés",
  "megbeszélésen"
 ],
 [
  13,
  1162,
  "visszajelzést ad",
  "visszajelzést adni"
 ],
 [
  13,
  1163,
  "hibát kijavít",
  "Kijavítom a hibákat"
 ],
 [
  13,
  1138,
  "szabadnapot vesz ki",
  "kivehetek egy szabadnapot"
 ]
];
const middleProduction = [
 [
  9,
  1192,
  "ha ráérsz",
  "Ha ráérsz"
 ],
 [
  9,
  82,
  "cukrászda",
  "cukrászdában"
 ],
 [
  9,
  80,
  "citromtorta",
  "citromtortát"
 ],
 [
  9,
  964,
  "különleges étel",
  "Különleges ételt"
 ],
 [
  9,
  104,
  "desszert",
  "desszert"
 ],
 [
  9,
  552,
  "meglepetés",
  "meglepetés"
 ],
 [
  10,
  153,
  "elfelejt valamit (felejt)",
  "Elfelejtettem"
 ],
 [
  10,
  367,
  "irodakulcs",
  "irodakulcsomat"
 ],
 [
  10,
  68,
  "bőrönd",
  "bőröndöm"
 ],
 [
  10,
  604,
  "napszemüveg",
  "napszemüveg"
 ],
 [
  10,
  778,
  "személyi igazolvány",
  "személyi igazolványomat"
 ],
 [
  10,
  407,
  "keres valamit",
  "keresem"
 ],
 [
  14,
  1140,
  "munkaszerződés",
  "munkaszerződésemet"
 ],
 [
  14,
  1134,
  "teljes munkaidő",
  "teljes munkaidőben"
 ],
 [
  14,
  1135,
  "műszakban dolgozik",
  "dolgozom, váltott műszakban"
 ],
 [
  14,
  1131,
  "munkarend",
  "munkarendem"
 ],
 [
  14,
  1136,
  "túlórázik",
  "túlóráztam"
 ],
 [
  14,
  1137,
  "szabadságot kér",
  "szabadságot kérek"
 ],
 [
  15,
  215,
  "felkel (kel)",
  "felkelek"
 ],
 [
  15,
  963,
  "rendet rak",
  "rendet rakok"
 ],
 [
  15,
  962,
  "házimunkát végez",
  "házimunkát szoktam végezni"
 ],
 [
  15,
  586,
  "mosogat",
  "mosogatok"
 ],
 [
  15,
  679,
  "porszívózik",
  "porszívózom"
 ],
 [
  15,
  810,
  "takarít",
  "takarítok"
 ],
 [
  15,
  1125,
  "rendszeresen mozog",
  "rendszeresen mozgok"
 ],
 [
  16,
  965,
  "kiadó lakás",
  "kiadó lakást"
 ],
 [
  16,
  1041,
  "lakást keres",
  "lakást keresek"
 ],
 [
  16,
  966,
  "négyzetméter",
  "négyzetméteres"
 ],
 [
  16,
  968,
  "berendezett",
  "berendezett"
 ],
 [
  16,
  969,
  "bérleti díj",
  "bérleti díj"
 ],
 [
  16,
  970,
  "rezsi",
  "rezsi"
 ],
 [
  16,
  960,
  "parkolóhely",
  "parkolóhely"
 ],
 [
  16,
  1048,
  "kauciót fizet",
  "kauciót kell fizetni"
 ],
 [
  16,
  971,
  "kaució",
  "kauciót"
 ],
 [
  17,
  988,
  "vígjáték",
  "vígjátékokat"
 ],
 [
  17,
  987,
  "színházi előadás",
  "színházi előadást"
 ],
 [
  17,
  1005,
  "szabadidejét tölti",
  "szabadidőmet gyakran természetfotózással töltöm"
 ],
 [
  17,
  1003,
  "természetfotózás",
  "természetfotózással"
 ],
 [
  17,
  1007,
  "magyar hagyomány",
  "magyar hagyományról"
 ],
 [
  17,
  1001,
  "podcast",
  "podcastot"
 ],
 [
  17,
  1002,
  "tájékozódik",
  "tájékozódom"
 ],
 [
  18,
  996,
  "orrfolyás",
  "Orrfolyásom"
 ],
 [
  18,
  997,
  "torokfájás",
  "torokfájásom"
 ],
 [
  18,
  994,
  "orvosi vizsgálat",
  "orvosi vizsgálat"
 ],
 [
  18,
  1107,
  "vérnyomást mér",
  "megmérik a vérnyomásomat"
 ],
 [
  18,
  1109,
  "tünetet leír",
  "Leírom a tüneteket"
 ],
 [
  18,
  1108,
  "testhőmérséklet",
  "testhőmérsékletem"
 ],
 [
  18,
  1121,
  "orvosi igazolás",
  "orvosi igazolást"
 ],
 [
  18,
  1120,
  "betegszabadság",
  "betegszabadsághoz"
 ],
 [
  19,
  349,
  "ideges",
  "Ideges vagyok"
 ],
 [
  19,
  942,
  "vizsga",
  "vizsga"
 ],
 [
  19,
  785,
  "szerencsére",
  "szerencsére"
 ],
 [
  19,
  607,
  "Ne haragudj!",
  "Ne haragudj"
 ],
 [
  19,
  713,
  "rosszkedvű",
  "rosszkedvű voltam"
 ],
 [
  19,
  627,
  "nyugodt",
  "nyugodt vagyok"
 ],
 [
  19,
  383,
  "jókedvű",
  "Jókedvű"
 ],
 [
  19,
  587,
  "mosolyog",
  "mosolygok"
 ],
 [
  20,
  1151,
  "fájlt letölt",
  "Töltsd le a fájlt"
 ],
 [
  20,
  1150,
  "mellékletet csatol",
  "csatold a mellékletet"
 ],
 [
  20,
  1155,
  "bejelentkezési adat",
  "bejelentkezési adataidat"
 ],
 [
  20,
  1156,
  "internetkapcsolat megszakad",
  "megszakad az internetkapcsolat"
 ],
 [
  20,
  1158,
  "videóhívást indít",
  "indítsd újra a videóhívást"
 ],
 [
  20,
  1161,
  "nem sikerül belépni",
  "Nem sikerül belépnem"
 ],
 [
  20,
  1153,
  "jelszót megváltoztat",
  "megváltoztatom a jelszavamat"
 ],
 [
  21,
  952,
  "külföldön él",
  "külföldön élnék"
 ],
 [
  21,
  959,
  "a parton sétál",
  "a parton sétálnék"
 ],
 [
  21,
  1126,
  "munkahelyet vált",
  "munkahelyet váltani"
 ],
 [
  21,
  119,
  "dönt",
  "döntöttem el"
 ],
 [
  21,
  955,
  "jövőbeli terv",
  "jövőbeli terveim"
 ],
 [
  22,
  665,
  "pénztár",
  "pénztárnál"
 ],
 [
  22,
  770,
  "szatyor",
  "szatyromat"
 ],
 [
  22,
  328,
  "hiányzik",
  "hiányzik a szatyrom"
 ],
 [
  22,
  940,
  "visszamegy (megy)",
  "visszamentem"
 ],
 [
  22,
  460,
  "könyvtáros",
  "könyvtáros"
 ],
 [
  22,
  557,
  "megtalál (talál)",
  "megtaláltam"
 ],
 [
  22,
  415,
  "készpénz",
  "készpénz"
 ],
 [
  22,
  950,
  "zsebkendő",
  "zsebkendő"
 ],
 [
  23,
  102,
  "deka",
  "húsz deka"
 ],
 [
  23,
  866,
  "uborka",
  "uborkát"
 ],
 [
  23,
  722,
  "sárgabarack",
  "sárgabarackot"
 ],
 [
  23,
  246,
  "fokhagyma",
  "fokhagymát"
 ],
 [
  23,
  949,
  "zöldséges",
  "zöldséges"
 ],
 [
  23,
  789,
  "szilva",
  "szilvát"
 ],
 [
  23,
  977,
  "kártyával fizet",
  "Kártyával fizetek"
 ],
 [
  23,
  1059,
  "vásárlást igazoló blokk",
  "vásárlást igazoló blokkot"
 ]
];
const existingActive = [
 [
  7,
  25,
  "átszáll (száll)",
  "át kell szállni"
 ],
 [
  44,
  544,
  "megérkezik (érkezik)",
  "Már megérkezett a csomag"
 ],
 [
  12,
  559,
  "megvesz (vesz) valamit",
  "ezt megveszem"
 ]
];
const existingContext = [
 [
  11,
  1176,
  "elmagyaráz valamit",
  "magyarázza el neki az utasítást"
 ],
 [
  7,
  976,
  "kijelző",
  "Megnézi a kijelzőt"
 ],
 [
  13,
  1141,
  "feladatot kap",
  "új feladatot kapott"
 ],
 [
  12,
  220,
  "felpróbál (próbál) valamit",
  "Kata felpróbálja"
 ],
 [
  4,
  544,
  "megérkezik (érkezik)",
  "megérkezett a csomagja"
 ],
 [
  46,
  1080,
  "menetrendet megnéz",
  "megnézi a menetrendet"
 ],
 [
  4,
  357,
  "igazolvány",
  "igazolványát"
 ],
 [
  7,
  25,
  "átszáll (száll)",
  "át kell szállnia"
 ]
];
if(!process.env.A2_VOCAB_SOURCE){
 assert.equal(new Set(earlyProduction.map(r=>r[1])).size,earlyProduction.length);
 for(const [lesson,index,head,form] of earlyProduction){
  assert.equal(base[index][0],head);
  assert(courses.A2[lesson-1].grammarTable.slice(-4).some(r=>inText(form,r[0])),head+' new production');
  byEntry[index].reviewedProduction={lesson,form};
 }
 assert.equal(new Set(middleProduction.map(r=>r[1])).size,middleProduction.length);
 for(const [lesson,index,head,form] of middleProduction){
  assert.equal(base[index][0],head);
  assert(courses.A2[lesson-1].grammarTable.slice(-4).some(r=>inText(form,r[0])),head+' middle production');
  byEntry[index].reviewedMiddleProduction={lesson,form};
 }
 console.error('PASS: '+middleProduction.length+' middle production links.');
 for(const [lesson,index,head,form] of existingActive){
  assert.equal(base[index][0],head);
  assert(materials[lesson-1].active.some(t=>inText(form,t)),head+' existing production');
  byEntry[index].reviewedExistingActive={lesson,form};
 }
 for(const [lesson,index,head,form] of existingContext){
  assert.equal(base[index][0],head);
  assert(independent[ids[lesson-1]].lines.some(r=>inText(form,r[0])),head+' existing independent reading');
  byEntry[index].reviewedExistingContext={lesson,form};
 }
 console.error('PASS: '+earlyProduction.length+' early production links; '+existingActive.length+' existing active / '+existingContext.length+' contextual inflections, kept separate.');
}
if(!process.env.A2_VOCAB_SOURCE){
 report.base.reviewedEntries=reviewed.length;
 report.base.reviewedProductionOnly=earlyProduction.length;
 report.base.reviewedMiddleProduction=middleProduction.length;
 report.base.reviewedExistingActive=existingActive.length;
 report.base.reviewedExistingContext=existingContext.length;
 report.base.cardContextOrReviewed=byEntry.slice(0,1200).filter(r=>r.required.length||r.optional.length||r.context.length||r.reviewed||r.reviewedProduction||r.reviewedMiddleProduction||r.reviewedExistingActive||r.reviewedExistingContext).length;
 report.base.activeExactOrReviewed=byEntry.slice(0,1200).filter(r=>r.active.length||r.reviewed||r.reviewedProduction||r.reviewedMiddleProduction||r.reviewedExistingActive).length;
}
// A headword hit is a discovery lead, never sufficient for sense confirmation.
// Confirm only exact bilingual cards or explicitly reviewed HU/RU examples.
if(!process.env.A2_VOCAB_SOURCE){
 const evidence=(index,lesson,kind,form,pairs)=>{
  const pair=pairs.find(r=>inText(form,r[0]));
  assert(pair&&pair[1],byEntry[index].head+' / '+form+' bilingual evidence');
  const obj={lesson,kind,hu:pair[0],ru:pair[1]};
  const e=byEntry[index].senseEvidence??=[];
  if(!e.some(x=>x.lesson===lesson&&x.kind===kind&&x.hu===obj.hu&&x.ru===obj.ru))e.push(obj);
  return obj;
 };
 for(const e of byEntry.slice(0,1200))for(const lesson of e.exactSense){
  const card=materials[lesson-1].rows.find(r=>norm(r.hu)===norm(e.head)&&norm(r.ru)===norm(e.meaning));
  assert(card);
  (e.senseEvidence??=[]).push({lesson,kind:'card',hu:card.hu,ru:card.ru});
 }
 for(const [lesson,index,head,model,reading] of reviewed){
  evidence(index,lesson,'reviewed-active-model',model,materials[lesson-1].modelPairs);
  evidence(index,lesson,'reviewed-reading',reading,materials[lesson-1].readingPairs);
 }
 for(const [lesson,index,head,form] of [...earlyProduction,...middleProduction,...existingActive])evidence(index,lesson,'reviewed-active-model',form,materials[lesson-1].modelPairs);
 for(const [lesson,index,head,form] of existingContext)evidence(index,lesson,'reviewed-reading',form,materials[lesson-1].readingPairs);
 // Homonym fixtures: the exact same written form cannot confirm a different meaning.
 const senseFixtures=[
  [178,36,'reviewed-active-model','Ma erős szél fúj','Сегодня дует сильный ветер.'],
  [182,24,'reviewed-active-model','Ha esik az eső, otthon maradunk','Если пойдёт дождь, останемся дома.'],
  [182,36,'reviewed-active-model','Esik az eső, ezért otthon maradunk','Идёт дождь, поэтому мы останемся дома.'],
  [240,24,'reviewed-reading','Szása süteményt fog sütni','Саша испечёт пирог, а Анна купит цветы.'],
  [929,2,'reviewed-context','A lakás világos','Квартира светлая.']
 ];
 for(const [index,lesson,kind,form,ru] of senseFixtures){
  const pairs=kind==='reviewed-active-model'?materials[lesson-1].modelPairs:materials[lesson-1].visiblePairs;
  const e=evidence(index,lesson,kind,form,pairs.filter(p=>p[1]===ru));
  assert.equal(e.ru,ru);
 }
 for(const [wrong,right] of [[177,178],[181,182],[239,240],[928,929]]){
  assert(byEntry[wrong].context.length,'fixture must exercise ambiguous raw headword');
  assert(!byEntry[wrong].senseEvidence?.length,byEntry[wrong].meaning+' incorrectly confirmed');
  assert(byEntry[right].senseEvidence?.length,byEntry[right].meaning+' missing verified HU/RU evidence');
 }
 for(const [index,lesson] of [[52,18],[53,18],[905,23]]){
  // The new explicit noun model in #18 creates a legitimate clean headword hit in
  // the same lesson. Preserve the negative control on the original dialogue itself.
  const head=byEntry[index].head,dialogue=courses.A2[lesson-1].dialogue;
  assert(dialogue.some(t=>inText(head,t)),'historical label-only hit fixture');
  assert(!dialogue.some(t=>inText(head,stripSpeaker(t))),'speaker label counted as spoken vocabulary');
  assert(!byEntry[index].senseEvidence?.length,'label-only evidence before explicit model review');
 }
 // More than one occurrence is not the same as a later retrieval task.
 // A later optional prompt explicitly asks for a new-situation formulation BEFORE examples.
 const recall=[
  [1192, 9, 17, "прежде чем смотреть на примеры", "Скажите «если у тебя есть время»", "Ha ráérsz, gyere át hozzánk vacsorára!", "Если у тебя есть время, приходи к нам на ужин!"],
  [82, 9, 17, "прежде чем смотреть на примеры", "предложите купить десерт в кондитерской", "A cukrászdában veszek egy citromtortát.", "Я куплю лимонный торт в кондитерской."],
  [104, 9, 17, "прежде чем смотреть на примеры", "предложите купить десерт в кондитерской", "A desszert legyen meglepetés!", "Пусть десерт будет сюрпризом!"],
  [1009, 5, 18, "прежде чем смотреть на примеры", "Попросите перенести запись", "Szeretném módosítani az orvosi időpontomat.", "Я хотел(а) бы перенести запись к врачу."],
  [1010, 5, 18, "прежде чем смотреть на примеры", "отмените старое время", "Ha nem érek rá kedden, lemondom az időpontot.", "Если во вторник я занят(а), отменю запись."],
  [1011, 5, 18, "прежде чем смотреть на примеры", "попросите записать на другое", "Kérhetek új időpontot szerdára?", "Можно записаться на другое время, на среду?"],
  [68, 10, 22, "прежде чем смотреть на примеры", "Назовите вещь", "A bőröndöm barna, a fogantyúja fekete.", "Мой чемодан коричневый, его ручка чёрная."],
  [604, 10, 22, "прежде чем смотреть на примеры", "уточните, что внутри солнцезащитные очки", "Az enyémben van egy napszemüveg.", "В моём есть солнцезащитные очки."],
  [778, 10, 22, "прежде чем смотреть на примеры", "скажите, что ищете удостоверение личности", "A személyi igazolványomat is keresem.", "Я также ищу своё удостоверение личности."],
  [1076, 6, 23, "прежде чем смотреть на примеры", "Скажите, что сравниваете цены", "Összehasonlítom a két árus árait.", "Я сравню цены у двух продавцов."],
  [1077, 6, 23, "прежде чем смотреть на примеры", "объясните, почему покупать более дорогие яблоки не стоит", "Ez drágább, nem éri meg megvenni.", "Это дороже, покупать не стоит."],
  [1078, 6, 23, "прежде чем смотреть на примеры", "спросите, какие способы оплаты принимают", "Milyen fizetési módot fogadnak el?", "Какие способы оплаты вы принимаете?"],
  [25,7,25,'Сверьте вопросы с диалогом и моделями.','вспомните вопрос из урока 7 и спросите, где нам пересесть','Hol kell átszállni?','Где нужно пересесть?'],
  [975,7,25,'Сверьте вопросы с диалогом и моделями.','уточните путь отправления и время на пересадку','Melyik vágányról indul a vonat?','С какого пути отправляется поезд?'],
  [25,7,46,'прежде чем смотреть на примеры','где нужно пересесть','Hol kell átszállni?','Где нужно пересесть?'],
  [975,7,46,'прежде чем смотреть на примеры','с какого пути отправляется следующий поезд','Melyik vágányról indul a vonat?','С какого пути отправляется поезд?'],
  [1083,25,46,'прежде чем смотреть на примеры','сколько времени у вас на пересадку','Az átszállási idő tíz perc, ezért sietnünk kell.','Время на пересадку — десять минут, поэтому нам нужно спешить.'],
  [1082,25,46,'прежде чем смотреть на примеры','почему вам нужно отправиться раньше (например, из-за пересадки)','A csatlakozás miatt korábban kell indulnunk','Из-за стыковки нам нужно отправиться раньше.']
 ];
 for(const [index,earlier,later,orderMarker,prompt,hu,ru] of recall){
  assert(later>earlier);
  const target=courses.A2[later-1].composition[1];
  assert(target.includes(orderMarker)&&target.includes(prompt),prompt);
  // Only confirm a previous bilingual example with the same intended sense.
  const source=materials[earlier-1].modelPairs.find(r=>inText(hu,r[0])&&norm(r[1])===norm(ru));
  assert(source,'previous bilingual model missing: '+hu);
  evidence(index,earlier,'reviewed-active-model',hu,[source]);
  (byEntry[index].laterRecall??=[]).push({earlier,later,prompt,hu:source[0],ru:source[1],beforeExamples:orderMarker==='прежде чем смотреть на примеры'});
 }
 // Selection is not free production. Confirm only the authored, rendered bilingual item.
 const sprintSelection = [
 [
  1,
  834,
  "tervez",
  "Nyárra egy utazást ___. (планирую)",
  "tervezek",
  "Nyárra egy utazást tervezek.",
  "На лето я планирую поездку."
 ],
 [
  1,
  385,
  "jövő hét",
  "___ találkozunk. (на следующей неделе)",
  "Jövő héten",
  "Jövő héten találkozunk.",
  "Мы встретимся на следующей неделе."
 ],
 [
  1,
  961,
  "egyeztet",
  "Holnap időpontot ___. (согласуем)",
  "egyeztetünk",
  "Holnap időpontot egyeztetünk.",
  "Завтра согласуем время встречи."
 ],
 [
  1,
  1194,
  "nem vagyok benne biztos",
  "___, hogy holnap ráérek. (не уверен)",
  "Nem vagyok benne biztos",
  "Nem vagyok benne biztos, hogy holnap ráérek.",
  "Я не уверен(а), что завтра буду свободен(-на)."
 ],
 [
  2,
  500,
  "lépcsőház",
  "A ___ van a lift. (в подъезде)",
  "lépcsőházban",
  "A lépcsőházban van a lift.",
  "Лифт находится в подъезде."
 ],
 [
  2,
  1044,
  "lakásbérleti szerződés",
  "Hol van a ___? (договор аренды квартиры)",
  "lakásbérleti szerződés",
  "Hol van a lakásbérleti szerződés?",
  "Где договор аренды квартиры?"
 ],
 [
  2,
  1049,
  "beköltözési dátum",
  "Megbeszéljük a ___? (дату заселения)",
  "beköltözési dátumot",
  "Megbeszéljük a beköltözési dátumot?",
  "Обсудим дату заселения?"
 ],
 [
  2,
  1050,
  "közös költség",
  "Mennyi a ___ havonta? (плата за содержание дома)",
  "közös költség",
  "Mennyi a közös költség havonta?",
  "Какова ежемесячная плата за содержание дома?"
 ],
 [
  3,
  590,
  "múlt héten",
  "___ új helyen dolgoztam. (на прошлой неделе)",
  "Múlt héten",
  "Múlt héten új helyen dolgoztam.",
  "На прошлой неделе я работал(а) на новом месте."
 ],
 [
  3,
  164,
  "elutazik (utazik)",
  "Tegnap ___. (уехал)",
  "elutaztam",
  "Tegnap elutaztam.",
  "Вчера я уехал(а)."
 ],
 [
  3,
  242,
  "foglal",
  "Tegnap szobát ___. (забронировал)",
  "foglaltam",
  "Tegnap szobát foglaltam.",
  "Вчера я забронировал(а) номер."
 ],
 [
  3,
  371,
  "ismerős",
  "A pályaudvaron egy ___ találkoztam. (со знакомым)",
  "ismerőssel",
  "A pályaudvaron egy ismerőssel találkoztam.",
  "На вокзале я встретился(-лась) со знакомым человеком."
 ],
 [
  4,
  982,
  "csomagot felad",
  "Szeretnék ___ egy csomagot. (отправить почтой)",
  "feladni",
  "Szeretnék feladni egy csomagot.",
  "Я хотел(а) бы отправить посылку."
 ],
 [
  4,
  983,
  "gyorsított szállítás",
  "Mennyibe kerül a ___? (ускоренная доставка)",
  "gyorsított szállítás",
  "Mennyibe kerül a gyorsított szállítás?",
  "Сколько стоит ускоренная доставка?"
 ],
 [
  4,
  1039,
  "kézbesítési cím",
  "Megadom a ___. (адрес доставки)",
  "kézbesítési címet",
  "Megadom a kézbesítési címet.",
  "Я сообщу адрес доставки."
 ],
 [
  4,
  1040,
  "csomagot kézbesít",
  "Holnap ___ a csomagot. (доставят)",
  "kézbesítik",
  "Holnap kézbesítik a csomagot.",
  "Завтра доставят посылку."
 ],
 [
  11,
  239,
  "fog",
  "Fáj a ___. (зуб)",
  "fogam",
  "Fáj a fogam.",
  "У меня болит зуб."
 ],
 [
  11,
  241,
  "fogkrém",
  "Melyik polcon van a ___? (зубная паста)",
  "fogkrém",
  "Melyik polcon van a fogkrém?",
  "На какой полке зубная паста?"
 ],
 [
  11,
  243,
  "fogorvos",
  "A ___ szeretnék időpontot kérni. (к стоматологу)",
  "fogorvoshoz",
  "A fogorvoshoz szeretnék időpontot kérni.",
  "Я хотел(а) бы записаться к стоматологу."
 ],
 [
  11,
  1118,
  "napi kétszer",
  "Mit jelent az, hogy ___? (два раза в день)",
  "napi kétszer",
  "Mit jelent az, hogy napi kétszer?",
  "Что означает «два раза в день»?"
 ],
 [
  13,
  928,
  "világos",
  "Köszönöm a magyarázatot, most már ___. (понятно)",
  "világos",
  "Köszönöm a magyarázatot, most már világos.",
  "Спасибо за объяснение, теперь всё понятно."
 ],
 [
  13,
  1177,
  "megismétel egy mondatot",
  "Meg tudnád ___ ezt a mondatot? (повторить)",
  "ismételni",
  "Meg tudnád ismételni ezt a mondatot?",
  "Не мог(ла) бы ты повторить это предложение?"
 ],
 [
  13,
  1180,
  "félreért valamit",
  "Azt hiszem, ___ a kérdést. (неправильно понял)",
  "félreértettem",
  "Azt hiszem, félreértettem a kérdést.",
  "Думаю, я неправильно понял(а) вопрос."
 ],
 [
  13,
  1181,
  "pontosít egy adatot",
  "Szeretném ___ ezt az adatot. (уточнить)",
  "pontosítani",
  "Szeretném pontosítani ezt az adatot.",
  "Я хотел(а) бы уточнить эти данные."
 ],
 [
  18,
  181,
  "esik",
  "Megcsúsztam, és a földre ___. (упал)",
  "estem",
  "Megcsúsztam, és a földre estem.",
  "Я поскользнулся(-лась) и упал(а) на землю."
 ],
 [
  18,
  995,
  "panasz",
  "Mi a ___? (жалоба, симптом)",
  "panasza",
  "Mi a panasza?",
  "Что вас беспокоит?"
 ],
 [
  18,
  1122,
  "rosszul érzi magát",
  "A barátom rosszul ___ magát. (чувствует себя)",
  "érzi",
  "A barátom rosszul érzi magát.",
  "Мой друг плохо себя чувствует."
 ],
 [
  18,
  1123,
  "jobban van",
  "Tegnap rosszul volt, ma már ___. (ему лучше)",
  "jobban van",
  "Tegnap rosszul volt, ma már jobban van.",
  "Вчера ему было плохо, сегодня ему уже лучше."
 ],
 [
  23,
  177,
  "erős",
  "Ez a paprika túl ___ nekem. (острый)",
  "erős",
  "Ez a paprika túl erős nekem.",
  "Этот перец слишком острый для меня."
 ],
 [
  23,
  374,
  "ízlik",
  "Nekem ___ ez a sajt. (нравится на вкус)",
  "ízlik",
  "Nekem ízlik ez a sajt.",
  "Мне нравится вкус этого сыра."
 ],
 [
  23,
  948,
  "zöldség",
  "Szeretnék friss ___ venni. (овощи)",
  "zöldséget",
  "Szeretnék friss zöldséget venni.",
  "Я хотел(а) бы купить свежие овощи."
 ],
 [
  23,
  126,
  "édesség",
  "Milyen ___ kapható itt? (сладость)",
  "édesség",
  "Milyen édesség kapható itt?",
  "Какие сладости здесь продаются?"
 ],
 [
  29,
  294,
  "gyorsétel",
  "Nem szeretem a ___. (фастфуд)",
  "gyorsételt",
  "Nem szeretem a gyorsételt.",
  "Я не люблю фастфуд."
 ],
 [
  29,
  752,
  "sült",
  "Egy adag ___ krumplit kérek. (жареный)",
  "sült",
  "Egy adag sült krumplit kérek.",
  "Мне порцию жареного картофеля, пожалуйста."
 ],
 [
  29,
  1075,
  "számlát kér",
  "A céges ebéd után ___ kérek. (счёт-фактуру)",
  "számlát",
  "A céges ebéd után számlát kérek.",
  "После корпоративного обеда я попрошу счёт-фактуру."
 ],
 [
  29,
  1008,
  "étkezési szokás",
  "Az ___ országonként különböznek. (пищевые привычки)",
  "étkezési szokások",
  "Az étkezési szokások országonként különböznek.",
  "Пищевые привычки различаются в разных странах."
 ],
 [
  37,
  1045,
  "szerződést aláír",
  "Holnap ___ a szerződést. (подпишем)",
  "aláírjuk",
  "Holnap aláírjuk a szerződést.",
  "Завтра мы подпишем договор."
 ],
 [
  37,
  1046,
  "havi bérleti díj",
  "Mennyi a ___? (ежемесячная арендная плата)",
  "havi bérleti díj",
  "Mennyi a havi bérleti díj?",
  "Какова ежемесячная арендная плата?"
 ],
 [
  37,
  1047,
  "rezsiköltség",
  "A ___ külön fizetjük. (коммунальные расходы)",
  "rezsiköltséget",
  "A rezsiköltséget külön fizetjük.",
  "Коммунальные расходы мы оплачиваем отдельно."
 ],
 [
  37,
  1051,
  "közműóra",
  "Hol vannak a ___? (счётчики коммунальных услуг)",
  "közműórák",
  "Hol vannak a közműórák?",
  "Где счётчики коммунальных услуг?"
 ],
 [
  38,
  1166,
  "szöveget összefoglal",
  "Röviden ___ a szöveget. (кратко излагаю основное)",
  "összefoglalom",
  "Röviden összefoglalom a szöveget.",
  "Я кратко изложу основное содержание текста."
 ],
 [
  38,
  1168,
  "választ megindokol",
  "Meg tudja ___ a válaszát? (обосновать)",
  "indokolni",
  "Meg tudja indokolni a válaszát?",
  "Можете обосновать свой ответ?"
 ],
 [
  38,
  1169,
  "véleményt mond",
  "Szeretnék ___ mondani. (мнение)",
  "véleményt",
  "Szeretnék véleményt mondani.",
  "Я хотел(а) бы высказать мнение."
 ],
 [
  38,
  1170,
  "egyetért valamivel",
  "___ ezzel a javaslattal. (согласен)",
  "Egyetértek",
  "Egyetértek ezzel a javaslattal.",
  "Я согласен (согласна) с этим предложением."
 ],
 [
  42,
  1072,
  "ügyfélszolgálatot felhív",
  "Szeretném ___ az ügyfélszolgálatot. (позвонить)",
  "felhívni",
  "Szeretném felhívni az ügyfélszolgálatot.",
  "Я хотел(а) бы позвонить в службу поддержки."
 ],
 [
  42,
  1073,
  "panaszt tesz",
  "Szeretnék ___ tenni. (подать жалобу)",
  "panaszt",
  "Szeretnék panaszt tenni.",
  "Я хотел(а) бы подать жалобу."
 ],
 [
  42,
  1074,
  "megoldást javasol",
  "Tudna ___ javasolni? (решение)",
  "megoldást",
  "Tudna megoldást javasolni?",
  "Не могли бы вы предложить решение?"
 ],
 [
  42,
  1159,
  "értesítést kap",
  "E-mailben kapok ___. (уведомление)",
  "értesítést",
  "E-mailben kapok értesítést.",
  "Я получу уведомление по электронной почте."
 ]
];
 sprintSelection.push(...[
  [
    5,
    1012,
    "szabad időpont",
    "Van holnap ___? (свободное время для приёма)",
    "szabad időpont",
    "Van holnap szabad időpont?",
    "Есть ли свободное время для приёма завтра?"
  ],
  [
    5,
    1015,
    "ügyfélfogadás",
    "Mikor kezdődik az ___? (приём посетителей)",
    "ügyfélfogadás",
    "Mikor kezdődik az ügyfélfogadás?",
    "Когда начинается приём посетителей?"
  ],
  [
    5,
    1016,
    "sorszámot húz",
    "Először ___ kell húzni. (талон электронной очереди)",
    "sorszámot",
    "Először sorszámot kell húzni.",
    "Сначала нужно взять талон электронной очереди."
  ],
  [
    5,
    1017,
    "űrlapot kitölt",
    "Ki kell töltenem az ___. (бланк)",
    "űrlapot",
    "Ki kell töltenem az űrlapot.",
    "Мне нужно заполнить бланк."
  ],
  [
    6,
    108,
    "dió",
    "Kérek húsz deka ___. (грецких орехов)",
    "diót",
    "Kérek húsz deka diót.",
    "Мне, пожалуйста, двести граммов грецких орехов."
  ],
  [
    6,
    276,
    "gomba",
    "Mennyibe kerül egy kiló ___? (грибов)",
    "gomba",
    "Mennyibe kerül egy kiló gomba?",
    "Сколько стоит килограмм грибов?"
  ],
  [
    6,
    455,
    "kóstol",
    "Szabad ___ ebből a sajtból? (попробовать на вкус)",
    "kóstolni",
    "Szabad kóstolni ebből a sajtból?",
    "Можно попробовать этот сыр?"
  ],
  [
    6,
    905,
    "vásárló",
    "A ___ két kiló almát kér. (покупатель)",
    "vásárló",
    "A vásárló két kiló almát kér.",
    "Покупатель просит два килограмма яблок."
  ],
  [
    7,
    1085,
    "jegyellenőr",
    "A ___ elkéri a jegyet. (контролёр)",
    "jegyellenőr",
    "A jegyellenőr elkéri a jegyet.",
    "Контролёр просит предъявить билет."
  ],
  [
    7,
    1086,
    "végállomás",
    "A ___ szállunk le. (на конечной остановке)",
    "végállomáson",
    "A végállomáson szállunk le.",
    "Мы выходим на конечной остановке."
  ],
  [
    7,
    1088,
    "forgalmi dugó",
    "A ___ miatt késik a busz. (дорожная пробка)",
    "forgalmi dugó",
    "A forgalmi dugó miatt késik a busz.",
    "Автобус опаздывает из-за пробки."
  ],
  [
    7,
    908,
    "vasútállomás",
    "Gyalog megyek a ___. (на железнодорожную станцию)",
    "vasútállomásra",
    "Gyalog megyek a vasútállomásra.",
    "Я иду пешком на железнодорожную станцию."
  ],
  [
    8,
    1055,
    "csöpög a csap",
    "A fürdőszobában ___ a csap. (капает)",
    "csöpög",
    "A fürdőszobában csöpög a csap.",
    "В ванной капает кран."
  ],
  [
    8,
    163,
    "elromlik (romlik)",
    "Tegnap ___ a mosógép. (сломалась)",
    "elromlott",
    "Tegnap elromlott a mosógép.",
    "Вчера сломалась стиральная машина."
  ],
  [
    8,
    932,
    "villanyszerelő",
    "A hiba miatt ___ hívok. (электрика)",
    "villanyszerelőt",
    "A hiba miatt villanyszerelőt hívok.",
    "Я вызову электрика из-за неисправности."
  ],
  [
    8,
    214,
    "felkapcsolja (kapcsol) a villanyt",
    "Este ___ a villanyt. (включаю)",
    "felkapcsolom",
    "Este felkapcsolom a villanyt.",
    "Вечером я включаю свет."
  ],
  [
    9,
    92,
    "csokitorta",
    "Holnap ___ sütök. (шоколадный торт)",
    "csokitortát",
    "Holnap csokitortát sütök.",
    "Завтра я испеку шоколадный торт."
  ],
  [
    9,
    674,
    "pogácsa",
    "Hozok néhány ___. (солёных булочек)",
    "pogácsát",
    "Hozok néhány pogácsát.",
    "Я принесу несколько погач."
  ],
  [
    9,
    614,
    "névnap",
    "Szombaton lesz Anna ___. (именины)",
    "névnapja",
    "Szombaton lesz Anna névnapja.",
    "В субботу у Анны именины."
  ],
  [
    9,
    69,
    "buli",
    "Pénteken ___ megyünk. (на вечеринку)",
    "buliba",
    "Pénteken buliba megyünk.",
    "В пятницу мы идём на вечеринку."
  ],
  [
    10,
    169,
    "enyém",
    "Ez a fekete táska az ___. (моя)",
    "enyém",
    "Ez a fekete táska az enyém.",
    "Эта чёрная сумка моя."
  ],
  [
    10,
    838,
    "tied",
    "Ez a kulcs a ___? (твой)",
    "tied",
    "Ez a kulcs a tied?",
    "Этот ключ твой?"
  ],
  [
    10,
    575,
    "miénk",
    "Ez a két bőrönd a ___. (наши)",
    "miénk",
    "Ez a két bőrönd a miénk.",
    "Эти два чемодана наши."
  ],
  [
    10,
    811,
    "talál",
    "Az utcán ___ egy kulcsot. (нашёл/нашла)",
    "találtam",
    "Az utcán találtam egy kulcsot.",
    "Я нашёл/нашла ключ на улице."
  ],
  [
    12,
    111,
    "divatos",
    "A kirakatban ___ ruhák vannak. (модные)",
    "divatos",
    "A kirakatban divatos ruhák vannak.",
    "В витрине модные платья."
  ],
  [
    12,
    149,
    "elegáns",
    "Egy ___ blúzt keresek. (элегантную)",
    "elegáns",
    "Egy elegáns blúzt keresek.",
    "Я ищу элегантную блузку."
  ],
  [
    12,
    720,
    "sál",
    "Kérek egy meleg ___. (шарф)",
    "sálat",
    "Kérek egy meleg sálat.",
    "Мне, пожалуйста, тёплый шарф."
  ],
  [
    12,
    762,
    "szakadt",
    "Sajnos ___ a nadrág. (порваны)",
    "szakadt",
    "Sajnos szakadt a nadrág.",
    "К сожалению, брюки порваны."
  ],
  [
    14,
    1129,
    "állásinterjún részt vesz",
    "Holnap egy állásinterjún ___ részt. (участвую)",
    "veszek",
    "Holnap egy állásinterjún veszek részt.",
    "Завтра я буду проходить собеседование."
  ],
  [
    14,
    1132,
    "rugalmas munkaidő",
    "A cégnél ___ van. (гибкий рабочий график)",
    "rugalmas munkaidő",
    "A cégnél rugalmas munkaidő van.",
    "В компании гибкий рабочий график."
  ],
  [
    14,
    1139,
    "fizetési nap",
    "Mikor van a ___? (день выплаты зарплаты)",
    "fizetési nap",
    "Mikor van a fizetési nap?",
    "Когда день выплаты зарплаты?"
  ],
  [
    14,
    235,
    "fizetés",
    "Mennyi a havi ___? (зарплата)",
    "fizetés",
    "Mennyi a havi fizetés?",
    "Какова месячная зарплата?"
  ],
  [
    15,
    123,
    "ébred",
    "Mindennap hatkor ___. (просыпаюсь)",
    "ébredek",
    "Mindennap hatkor ébredek.",
    "Каждый день я просыпаюсь в шесть."
  ],
  [
    15,
    219,
    "felöltözik (öltözik)",
    "Reggeli előtt ___. (одеваюсь)",
    "felöltözöm",
    "Reggeli előtt felöltözöm.",
    "Перед завтраком я одеваюсь."
  ],
  [
    15,
    488,
    "lefekszik (fekszik)",
    "Este tízkor ___. (ложусь спать)",
    "lefekszem",
    "Este tízkor lefekszem.",
    "Вечером я ложусь спать в десять."
  ],
  [
    15,
    495,
    "lekapcsolja (kapcsol) a villanyt",
    "Elalvás előtt ___ a villanyt. (выключаю)",
    "lekapcsolom",
    "Elalvás előtt lekapcsolom a villanyt.",
    "Перед сном я выключаю свет."
  ],
  [
    16,
    257,
    "földszint",
    "A bolt a ___ van. (на первом этаже, на уровне земли)",
    "földszinten",
    "A bolt a földszinten van.",
    "Магазин на первом этаже (на уровне земли)."
  ],
  [
    16,
    43,
    "belváros",
    "A ___ sétálunk. (в центр города)",
    "belvárosba",
    "A belvárosba sétálunk.",
    "Мы идём пешком в центр города."
  ],
  [
    16,
    172,
    "épület",
    "A posta egy magas ___ mellett van. (здание)",
    "épület",
    "A posta egy magas épület mellett van.",
    "Почта находится рядом с высоким зданием."
  ],
  [
    16,
    660,
    "parkoló",
    "Hol van a legközelebbi ___? (парковка)",
    "parkoló",
    "Hol van a legközelebbi parkoló?",
    "Где ближайшая парковка?"
  ]
]);
 sprintSelection.push(...[
  [
    17,
    275,
    "gitározik",
    "Szabadidőmben ___. (играю на гитаре)",
    "gitározom",
    "Szabadidőmben gitározom.",
    "В свободное время я играю на гитаре."
  ],
  [
    17,
    438,
    "klasszikus zene",
    "Szeretek ___ hallgatni. (классическую музыку)",
    "klasszikus zenét",
    "Szeretek klasszikus zenét hallgatni.",
    "Я люблю слушать классическую музыку."
  ],
  [
    17,
    947,
    "zenész",
    "A barátom ___. (музыкант)",
    "zenész",
    "A barátom zenész.",
    "Мой друг — музыкант."
  ],
  [
    17,
    793,
    "színész",
    "Ki ez a ___? (актёр)",
    "színész",
    "Ki ez a színész?",
    "Кто этот актёр?"
  ],
  [
    19,
    568,
    "mérges",
    "___ vagyok magamra. (сердит)",
    "Mérges",
    "Mérges vagyok magamra.",
    "Я сержусь на себя."
  ],
  [
    19,
    644,
    "örül",
    "Nagyon ___ a jó hírnek. (радуюсь)",
    "örülök",
    "Nagyon örülök a jó hírnek.",
    "Я очень рад(а) хорошей новости."
  ],
  [
    19,
    73,
    "büszke",
    "___ vagyok a lányomra. (горжусь)",
    "Büszke",
    "Büszke vagyok a lányomra.",
    "Я горжусь своей дочерью."
  ],
  [
    19,
    65,
    "borzalmas",
    "___ volt ez a nap. (ужасный)",
    "Borzalmas",
    "Borzalmas volt ez a nap.",
    "Это был ужасный день."
  ],
  [
    20,
    1152,
    "fájlt feltölt",
    "Hogyan tudok ___ egy fájlt? (загрузить)",
    "feltölteni",
    "Hogyan tudok feltölteni egy fájlt?",
    "Как я могу загрузить файл?"
  ],
  [
    20,
    1157,
    "képernyőt megoszt",
    "Meg tudja ___ a képernyőt? (включить демонстрацию)",
    "osztani",
    "Meg tudja osztani a képernyőt?",
    "Не могли бы вы включить демонстрацию экрана?"
  ],
  [
    20,
    1154,
    "elfelejtett jelszó",
    "Hogyan állíthatom vissza az ___? (забытый пароль)",
    "elfelejtett jelszavamat",
    "Hogyan állíthatom vissza az elfelejtett jelszavamat?",
    "Как восстановить забытый пароль?"
  ],
  [
    20,
    1160,
    "alkalmazást frissít",
    "___ kell az alkalmazást. (обновить)",
    "Frissíteni",
    "Frissíteni kell az alkalmazást.",
    "Нужно обновить приложение."
  ],
  [
    21,
    474,
    "külföldön",
    "Szeretnék egy évig ___ dolgozni. (за границей)",
    "külföldön",
    "Szeretnék egy évig külföldön dolgozni.",
    "Я хотел(а) бы год поработать за границей."
  ],
  [
    21,
    616,
    "nyaral",
    "Jövőre a Balatonnál szeretnénk ___. (провести летний отпуск)",
    "nyaralni",
    "Jövőre a Balatonnál szeretnénk nyaralni.",
    "В следующем году мы хотели бы отдохнуть летом на Балатоне."
  ],
  [
    21,
    825,
    "tengerpart",
    "A ___ szeretnék lakni. (на морском побережье)",
    "tengerparton",
    "A tengerparton szeretnék lakni.",
    "Я хотел(а) бы жить на морском побережье."
  ],
  [
    21,
    649,
    "ötlet",
    "Van egy jó ___. (идея)",
    "ötletem",
    "Van egy jó ötletem.",
    "У меня есть хорошая идея."
  ],
  [
    22,
    297,
    "hagy",
    "Tegnap a buszon ___ a táskámat. (оставил/оставила)",
    "hagytam",
    "Tegnap a buszon hagytam a táskámat.",
    "Вчера я оставил(а) сумку в автобусе."
  ],
  [
    22,
    727,
    "sehol",
    "___ sem találom a szemüvegemet. (нигде)",
    "Sehol",
    "Sehol sem találom a szemüvegemet.",
    "Я нигде не могу найти свои очки."
  ],
  [
    22,
    503,
    "letesz (tesz) valamit",
    "Az asztalra ___ a telefonomat. (положил/положила)",
    "tettem le",
    "Az asztalra tettem le a telefonomat.",
    "Я положил(а) телефон на стол."
  ],
  [
    22,
    894,
    "valahol",
    "Biztosan ___ a lakásban van a kulcs. (где-то)",
    "valahol",
    "Biztosan valahol a lakásban van a kulcs.",
    "Ключ наверняка где-то в квартире."
  ],
  [
    24,
    433,
    "kirándul",
    "Ha jó idő lesz, ___ megyünk. (на экскурсию)",
    "kirándulni",
    "Ha jó idő lesz, kirándulni megyünk.",
    "Если будет хорошая погода, мы поедем на экскурсию."
  ],
  [
    24,
    59,
    "biciklis",
    "A hídon sok ___ megy át. (велосипедистов)",
    "biciklis",
    "A hídon sok biciklis megy át.",
    "По мосту проезжает много велосипедистов."
  ],
  [
    24,
    173,
    "erdő",
    "Vasárnap az ___ sétálunk. (в лесу)",
    "erdőben",
    "Vasárnap az erdőben sétálunk.",
    "В воскресенье мы гуляем в лесу."
  ],
  [
    24,
    601,
    "napos",
    "Holnap ___ idő lesz. (солнечная)",
    "napos",
    "Holnap napos idő lesz.",
    "Завтра будет солнечная погода."
  ],
  [
    25,
    490,
    "lefoglal (foglal)",
    "Két jegyet szeretnék ___. (забронировать)",
    "lefoglalni",
    "Két jegyet szeretnék lefoglalni.",
    "Я хотел(а) бы забронировать два билета."
  ],
  [
    25,
    1096,
    "poggyászt felad",
    "A repülőtéren ___ kell feladnunk. (багаж)",
    "poggyászt",
    "A repülőtéren poggyászt kell feladnunk.",
    "В аэропорту нам нужно сдать багаж."
  ],
  [
    25,
    1097,
    "kézipoggyász",
    "Hol van a ___? (ручная кладь)",
    "kézipoggyász",
    "Hol van a kézipoggyász?",
    "Где ручная кладь?"
  ],
  [
    25,
    884,
    "útlevél",
    "Megmutatná az ___? (ваш заграничный паспорт)",
    "útlevelét",
    "Megmutatná az útlevelét?",
    "Не могли бы вы показать свой заграничный паспорт?"
  ],
  [
    26,
    74,
    "cég",
    "Egy kis ___ dolgozom. (в компании)",
    "cégnél",
    "Egy kis cégnél dolgozom.",
    "Я работаю в небольшой компании."
  ],
  [
    26,
    287,
    "gyár",
    "A bátyám egy ___ dolgozik. (на заводе)",
    "gyárban",
    "A bátyám egy gyárban dolgozik.",
    "Мой старший брат работает на заводе."
  ],
  [
    26,
    569,
    "mérnök",
    "Öt éve ___ dolgozom. (инженером)",
    "mérnökként",
    "Öt éve mérnökként dolgozom.",
    "Я работаю инженером пять лет."
  ],
  [
    26,
    593,
    "munkaruha",
    "A raktárban ___ kell viselni. (рабочую одежду)",
    "munkaruhát",
    "A raktárban munkaruhát kell viselni.",
    "На складе нужно носить рабочую одежду."
  ],
  [
    27,
    125,
    "édesapa",
    "Az ___ szombaton jön hozzánk. (мой отец)",
    "édesapám",
    "Az édesapám szombaton jön hozzánk.",
    "Мой отец приедет к нам в субботу."
  ],
  [
    27,
    647,
    "ötéves",
    "A kislányunk ___ lesz. (пятилетней)",
    "ötéves",
    "A kislányunk ötéves lesz.",
    "Нашей дочке исполнится пять лет."
  ],
  [
    27,
    32,
    "baba",
    "A családban két ___ született. (малыша)",
    "baba",
    "A családban két baba született.",
    "В семье родились два малыша."
  ],
  [
    27,
    551,
    "meglátogat (látogat) valakit",
    "Vasárnap ___ a nagyszüleinket. (навестим)",
    "meglátogatjuk",
    "Vasárnap meglátogatjuk a nagyszüleinket.",
    "В воскресенье мы навестим наших бабушку и дедушку."
  ],
  [
    28,
    154,
    "elindul (indul)",
    "Reggel hétkor ___ otthonról. (отправился/отправилась)",
    "elindultam",
    "Reggel hétkor elindultam otthonról.",
    "В семь утра я отправился/отправилась из дома."
  ],
  [
    28,
    530,
    "másnap",
    "___ megint találkoztunk. (на следующий день)",
    "Másnap",
    "Másnap megint találkoztunk.",
    "На следующий день мы снова встретились."
  ],
  [
    28,
    303,
    "hamarabb",
    "A vonat a vártnál ___ érkezett. (раньше)",
    "hamarabb",
    "A vonat a vártnál hamarabb érkezett.",
    "Поезд прибыл раньше, чем ожидалось."
  ],
  [
    28,
    734,
    "siet",
    "___ kellett, mert késésben voltam. (спешить)",
    "Sietnem",
    "Sietnem kellett, mert késésben voltam.",
    "Мне пришлось спешить, потому что я опаздывал(а)."
  ],
  [
    30,
    200,
    "falu",
    "Egy kis ___ nőttem fel. (в деревне)",
    "faluban",
    "Egy kis faluban nőttem fel.",
    "Я вырос(ла) в маленькой деревне."
  ],
  [
    30,
    904,
    "városi",
    "Itt gyorsabb a ___ közlekedés. (городской)",
    "városi",
    "Itt gyorsabb a városi közlekedés.",
    "Городской транспорт здесь быстрее."
  ],
  [
    30,
    776,
    "széles",
    "Ez az utca ___, mint a mi utcánk. (шире)",
    "szélesebb",
    "Ez az utca szélesebb, mint a mi utcánk.",
    "Эта улица шире, чем наша."
  ],
  [
    30,
    856,
    "troli",
    "A pályaudvarra ___ megyünk. (на троллейбусе)",
    "trolival",
    "A pályaudvarra trolival megyünk.",
    "Мы поедем на вокзал на троллейбусе."
  ],
  [
    31,
    120,
    "dzseki",
    "A kirakatban kék ___ vannak. (куртки)",
    "dzsekik",
    "A kirakatban kék dzsekik vannak.",
    "В витрине синие куртки."
  ],
  [
    31,
    639,
    "öltöny",
    "Egy szürke ___ szeretnék. (мужской костюм)",
    "öltönyt",
    "Egy szürke öltönyt szeretnék.",
    "Я хотел(а) бы серый костюм."
  ],
  [
    31,
    934,
    "visel",
    "Az eladó fehér blúzt ___. (носит)",
    "visel",
    "Az eladó fehér blúzt visel.",
    "Продавец носит белую блузку."
  ],
  [
    31,
    913,
    "vékony",
    "Ez a pulóver ___, mint a másik. (тоньше)",
    "vékonyabb",
    "Ez a pulóver vékonyabb, mint a másik.",
    "Этот свитер тоньше другого."
  ]
]);
 sprintSelection.push(...[
  [
    32,
    653,
    "panzió",
    "Két éjszakát töltünk egy ___. (в пансионе)",
    "panzióban",
    "Két éjszakát töltünk egy panzióban.",
    "Мы проведём две ночи в пансионе."
  ],
  [
    32,
    854,
    "törölköző",
    "Kaphatnék még egy ___? (полотенце)",
    "törölközőt",
    "Kaphatnék még egy törölközőt?",
    "Можно мне ещё одно полотенце?"
  ],
  [
    32,
    1105,
    "szobát cserél",
    "Szeretnénk ___ cserélni. (номер)",
    "szobát",
    "Szeretnénk szobát cserélni.",
    "Мы хотели бы поменять номер."
  ],
  [
    32,
    248,
    "folyosó",
    "A szobánkból a ___ megyünk ki. (в коридор)",
    "folyosóra",
    "A szobánkból a folyosóra megyünk ki.",
    "Мы выходим из номера в коридор."
  ],
  [
    33,
    611,
    "nemrég",
    "___ költöztem ide. (недавно)",
    "Nemrég",
    "Nemrég költöztem ide.",
    "Я недавно переехал(а) сюда."
  ],
  [
    33,
    885,
    "utoljára",
    "Mikor beszéltünk ___? (в последний раз)",
    "utoljára",
    "Mikor beszéltünk utoljára?",
    "Когда мы разговаривали в последний раз?"
  ],
  [
    33,
    700,
    "régóta",
    "___ itt dolgozom. (давно)",
    "Régóta",
    "Régóta itt dolgozom.",
    "Я давно здесь работаю."
  ],
  [
    33,
    192,
    "ezelőtt",
    "Öt évvel ___ találkoztunk először. (назад)",
    "ezelőtt",
    "Öt évvel ezelőtt találkoztunk először.",
    "Мы впервые встретились пять лет назад."
  ],
  [
    34,
    157,
    "elkezd (kezd) valamit",
    "Tavaly ___ magyarul tanulni. (начал/начала)",
    "elkezdtem",
    "Tavaly elkezdtem magyarul tanulni.",
    "В прошлом году я начал(а) учить венгерский."
  ],
  [
    34,
    1,
    "abbahagy (hagy)",
    "Nem szeretném ___ a tanulást. (прекращать)",
    "abbahagyni",
    "Nem szeretném abbahagyni a tanulást.",
    "Я не хотел(а) бы прекращать учёбу."
  ],
  [
    34,
    145,
    "él",
    "Három éve Magyarországon ___. (живу)",
    "élek",
    "Három éve Magyarországon élek.",
    "Я живу в Венгрии три года."
  ],
  [
    34,
    735,
    "sikeres",
    "A vizsgám ___ volt. (успешный)",
    "sikeres",
    "A vizsgám sikeres volt.",
    "Я успешно сдал(а) экзамен."
  ],
  [
    35,
    802,
    "szótár",
    "A nehéz szót a ___ keresem meg. (в словаре)",
    "szótárban",
    "A nehéz szót a szótárban keresem meg.",
    "Я ищу трудное слово в словаре."
  ],
  [
    35,
    632,
    "oldal",
    "Tíz ___ olvastam el. (страниц)",
    "oldalt",
    "Tíz oldalt olvastam el.",
    "Я прочитал(а) десять страниц."
  ],
  [
    35,
    250,
    "fordít",
    "Ezt a mondatot oroszra ___. (перевожу)",
    "fordítom",
    "Ezt a mondatot oroszra fordítom.",
    "Я перевожу это предложение на русский."
  ],
  [
    35,
    708,
    "rész",
    "Az első ___ olvasom el. (часть)",
    "részt",
    "Az első részt olvasom el.",
    "Я прочитаю первую часть."
  ],
  [
    36,
    212,
    "felhős",
    "Ma ___ az ég. (облачное)",
    "felhős",
    "Ma felhős az ég.",
    "Сегодня облачное небо."
  ],
  [
    36,
    315,
    "havazik",
    "Ha holnap ___, otthon maradunk. (будет идти снег)",
    "havazik",
    "Ha holnap havazik, otthon maradunk.",
    "Если завтра будет идти снег, мы останемся дома."
  ],
  [
    36,
    775,
    "szeles",
    "A ___ idő miatt nem megyünk biciklizni. (ветреная)",
    "szeles",
    "A szeles idő miatt nem megyünk biciklizni.",
    "Из-за ветреной погоды мы не поедем кататься на велосипеде."
  ],
  [
    36,
    191,
    "évszak",
    "Melyik ___ a kedvenced? (время года)",
    "évszak",
    "Melyik évszak a kedvenced?",
    "Какое твоё любимое время года?"
  ],
  [
    39,
    296,
    "gyűrű",
    "Egy ezüst ___ szeretnék venni. (кольцо)",
    "gyűrűt",
    "Egy ezüst gyűrűt szeretnék venni.",
    "Я хотел(а) бы купить серебряное кольцо."
  ],
  [
    39,
    266,
    "fülbevaló",
    "Két ___ választottam. (серьги)",
    "fülbevalót",
    "Két fülbevalót választottam.",
    "Я выбрал(а) две серьги."
  ],
  [
    39,
    93,
    "csokor",
    "Viszek egy ___ virágot. (букет)",
    "csokor",
    "Viszek egy csokor virágot.",
    "Я принесу букет цветов."
  ],
  [
    39,
    909,
    "váza",
    "Van otthon egy szép ___? (ваза)",
    "váza",
    "Van otthon egy szép váza?",
    "Есть дома красивая ваза?"
  ],
  [
    40,
    263,
    "fut",
    "Hetente háromszor ___. (бегаю)",
    "futok",
    "Hetente háromszor futok.",
    "Я бегаю три раза в неделю."
  ],
  [
    40,
    448,
    "konditerem",
    "Munka után a ___ edzek. (в тренажёрном зале)",
    "konditeremben",
    "Munka után a konditeremben edzek.",
    "После работы я тренируюсь в спортзале."
  ],
  [
    40,
    826,
    "teniszezik",
    "Tudsz ___? (играть в теннис)",
    "teniszezni",
    "Tudsz teniszezni?",
    "Ты умеешь играть в теннис?"
  ],
  [
    40,
    879,
    "uszoda",
    "Szombaton az ___ találkozunk. (в бассейне)",
    "uszodában",
    "Szombaton az uszodában találkozunk.",
    "В субботу мы встретимся в бассейне."
  ],
  [
    41,
    570,
    "Merre?",
    "___ van a pályaudvar? (в какую сторону)",
    "Merre",
    "Merre van a pályaudvar?",
    "В какой стороне вокзал?"
  ],
  [
    41,
    251,
    "fordul",
    "A sarkon ___ jobbra! (поверните)",
    "forduljon",
    "A sarkon forduljon jobbra!",
    "На углу поверните направо!"
  ],
  [
    41,
    589,
    "mögött",
    "A könyvtár a bank ___ van. (позади)",
    "mögött",
    "A könyvtár a bank mögött van.",
    "Библиотека находится за банком."
  ],
  [
    41,
    23,
    "átmegy (megy)",
    "A téren ___ kell mennünk. (перейти)",
    "át",
    "A téren át kell mennünk.",
    "Нам нужно перейти площадь."
  ],
  [
    43,
    840,
    "tilos",
    "Itt ___ fényképezni. (запрещено)",
    "tilos",
    "Itt tilos fényképezni.",
    "Здесь запрещено фотографировать."
  ],
  [
    43,
    759,
    "szabad",
    "___ itt leülni? (можно)",
    "Szabad",
    "Szabad itt leülni?",
    "Здесь можно сесть?"
  ],
  [
    43,
    484,
    "látogató",
    "Minden ___ kap egy térképet. (посетитель)",
    "látogató",
    "Minden látogató kap egy térképet.",
    "Каждый посетитель получает карту."
  ],
  [
    43,
    312,
    "használ",
    "A teremben nem szabad ___ a telefont. (пользоваться)",
    "használni",
    "A teremben nem szabad használni a telefont.",
    "В зале нельзя пользоваться телефоном."
  ],
  [
    44,
    1066,
    "vásárlói vélemény",
    "Elolvastam három ___ a termékről. (отзыва покупателя)",
    "vásárlói véleményt",
    "Elolvastam három vásárlói véleményt a termékről.",
    "Я прочитал(а) три отзыва покупателей о товаре."
  ],
  [
    44,
    1069,
    "ingyenes szállítás",
    "Ennél a terméknél ___ van? (бесплатная доставка)",
    "ingyenes szállítás",
    "Ennél a terméknél ingyenes szállítás van?",
    "У этого товара бесплатная доставка?"
  ],
  [
    44,
    1079,
    "részletre fizet",
    "Lehet ___ fizetni? (в рассрочку)",
    "részletre",
    "Lehet részletre fizetni?",
    "Можно заплатить в рассрочку?"
  ],
  [
    44,
    1030,
    "banki átutalás",
    "___ szeretnék fizetni. (банковским переводом)",
    "Banki átutalással",
    "Banki átutalással szeretnék fizetni.",
    "Я хотел(а) бы заплатить банковским переводом."
  ],
  [
    45,
    137,
    "egymás",
    "Gyakran segítünk ___. (друг другу)",
    "egymásnak",
    "Gyakran segítünk egymásnak.",
    "Мы часто помогаем друг другу."
  ],
  [
    45,
    939,
    "visszajön (jön)",
    "Holnap ___ a könyvért. (вернусь)",
    "visszajövök",
    "Holnap visszajövök a könyvért.",
    "Завтра я вернусь за книгой."
  ],
  [
    45,
    945,
    "zavar",
    "Nem szeretnélek ___. (беспокоить)",
    "zavarni",
    "Nem szeretnélek zavarni.",
    "Я не хотел(а) бы тебя беспокоить."
  ],
  [
    45,
    628,
    "nyugodtan",
    "___ kérj tőlem segítséget! (не стесняйся)",
    "Nyugodtan",
    "Nyugodtan kérj tőlem segítséget!",
    "Не стесняйся просить у меня помощи!"
  ]
]);
 assert.equal(sprintSelection.length,180);
 assert.equal(new Set(sprintSelection.map(r=>r[1])).size,180);
 for(const [lesson,index,head,prompt,right,hu,ru] of sprintSelection){
  assert.equal(base[index][0],head);
  const items=env.window.A2GrammarDrills[ids[lesson-1]];
  assert.equal(items.length,8,'four original + four optional lexical selections');
  const item=items.slice(4).find(x=>x[0]===prompt&&x[1]===right);
  assert(item&&new Set(item.slice(1,-1)).size===3);
  assert.equal(prompt.split(' (')[0].replace('___',right),hu,head+' completed sentence');
  assert(item.at(-1).startsWith(hu+' — '+ru+' '),head+' exact bilingual feedback');
  evidence(index,lesson,'reviewed-selection',hu,[[hu,ru]]);
  byEntry[index].reviewedSelection={lesson,prompt,right,hu,ru};
 }
 const recapSelections=[
  [
    46,
    1017,
    "űrlapot kitölt",
    "A hivatalban ki kell töltenünk egy ___. (бланк)",
    "űrlapot",
    "A hivatalban ki kell töltenünk egy űrlapot.",
    "В учреждении нам нужно заполнить бланк."
  ],
  [
    46,
    1085,
    "jegyellenőr",
    "A buszon a ___ elkérte a jegyemet. (контролёр)",
    "jegyellenőr",
    "A buszon a jegyellenőr elkérte a jegyemet.",
    "В автобусе контролёр попросил предъявить мой билет."
  ],
  [
    46,
    1132,
    "rugalmas munkaidő",
    "Olyan állást keresek, ahol ___ van. (гибкий рабочий график)",
    "rugalmas munkaidő",
    "Olyan állást keresek, ahol rugalmas munkaidő van.",
    "Я ищу работу с гибким рабочим графиком."
  ],
  [
    46,
    1152,
    "fájlt feltölt",
    "Már ___ a fájlt a rendszerbe. (загрузил/загрузила)",
    "feltöltöttem",
    "Már feltöltöttem a fájlt a rendszerbe.",
    "Я уже загрузил(а) файл в систему."
  ]
];
 assert.equal(recapSelections.length,4);
 for(const [lesson,index,head,prompt,right,hu,ru] of recapSelections){
  const source=byEntry[index].reviewedSelection;
  assert(source&&source.lesson<lesson&&lesson===46);
  assert.equal(base[index][0],head);
  const items=env.window.A2GrammarDrills[ids[lesson-1]];
  assert.equal(items.length,8);
  const item=items.slice(4).find(x=>x[0]===prompt&&x[1]===right);
  assert(item&&new Set(item.slice(1,-1)).size===3);
  assert.equal(prompt.split(' (')[0].replace('___',right),hu);
  assert(item.at(-1).startsWith(hu+' — '+ru+' '));
  evidence(index,lesson,'reviewed-repeat-selection',hu,[[hu,ru]]);
  byEntry[index].reviewedRepeatSelection={lesson,earlier:source.lesson,prompt,right,hu,ru};
 }
 // An earlier token collision is still not evidence for the other sense;
 // now the previously missing sense has its own explicit selection feedback.
 for(const [index,lesson] of [[177,23],[181,18],[239,11],[928,13]]){
  assert.deepEqual(byEntry[index].senseEvidence.map(e=>[e.lesson,e.kind]),[[lesson,'reviewed-selection']]);
 }
 const selectionRecall=[
  [239,11,18,'что у вас болит зуб'],
  [243,11,18,'попросите записать вас к стоматологу'],
  [177,23,29,'что перец для вас слишком острый'],
  [374,23,29,'вкус блюда вам нравится'],
  [928,13,38,'что теперь понятно'],
  [1177,13,38,'попросите повторить ещё одно предложение'],
  [181,18,40,'вы поскользнулись и упали на землю'],
  [1123,18,40,'теперь вам лучше']
 ];
 selectionRecall.push(...[
  [
    1129,
    14,
    26,
    "завтра будете проходить собеседование"
  ],
  [
    1132,
    14,
    26,
    "есть ли в компании гибкий рабочий график"
  ],
  [
    720,
    12,
    31,
    "попросите тёплый шарф"
  ],
  [
    762,
    12,
    31,
    "брюки порваны"
  ],
  [
    257,
    16,
    41,
    "магазин находится на первом этаже"
  ],
  [
    43,
    16,
    41,
    "идёте пешком в центр города"
  ],
  [
    1055,
    8,
    45,
    "в ванной капает кран"
  ],
  [
    932,
    8,
    45,
    "помочь найти электрика"
  ]
]);
 selectionRecall.push(...[
  [
    490,
    25,
    32,
    "хотите забронировать номер"
  ],
  [
    1097,
    25,
    32,
    "где ваша ручная кладь"
  ],
  [
    644,
    19,
    33,
    "рады встрече"
  ],
  [
    73,
    19,
    33,
    "гордитесь своим ребёнком"
  ],
  [
    297,
    22,
    35,
    "вчера оставили книгу"
  ],
  [
    727,
    22,
    35,
    "нигде её не находите"
  ],
  [
    1152,
    20,
    44,
    "как загрузить файл"
  ],
  [
    1160,
    20,
    44,
    "нужно обновить приложение"
  ]
]);
 selectionRecall.push(...[
  [
    157,
    34,
    37,
    "начали упаковывать вещи"
  ],
  [
    1,
    34,
    37,
    "прекратить работу"
  ],
  [
    611,
    33,
    39,
    "недавно встретили друга"
  ],
  [
    700,
    33,
    39,
    "давно живёт в Венгрии"
  ],
  [
    315,
    36,
    42,
    "что идёт снег"
  ],
  [
    775,
    36,
    42,
    "из-за ветреной погоды"
  ],
  [
    802,
    35,
    43,
    "пользоваться словарём"
  ],
  [
    632,
    35,
    43,
    "прочитать десять страниц"
  ]
]);
 for(const [index,earlier,later,prompt] of selectionRecall){
  const source=byEntry[index].reviewedSelection;
  assert(source&&source.lesson===earlier&&later>earlier);
  const target=courses.A2[later-1].composition[1];
  assert(target.includes('прежде чем смотреть на примеры')&&target.includes(prompt),prompt);
  (byEntry[index].laterRecall??=[]).push({earlier,later,prompt,hu:source.hu,ru:source.ru,beforeExamples:true,sourceKind:'selection-feedback'});
 }
 console.error('PASS: 180 separate lexical selections, 4 recap repetitions and 32 later oral recall links; four formerly ambiguous meanings have explicit new evidence.');
 const activeWave=[
  [
    24,
    601,
    "napos",
    "napos",
    "Ha napos az idő, a tó mellett napozunk.",
    "Если будет солнечная погода, мы позагораем у озера."
  ],
  [
    24,
    845,
    "tó",
    "tó",
    "Ha napos az idő, a tó mellett napozunk.",
    "Если будет солнечная погода, мы позагораем у озера."
  ],
  [
    24,
    564,
    "mellett",
    "mellett",
    "Ha napos az idő, a tó mellett napozunk.",
    "Если будет солнечная погода, мы позагораем у озера."
  ],
  [
    24,
    602,
    "napozik",
    "napozunk",
    "Ha napos az idő, a tó mellett napozunk.",
    "Если будет солнечная погода, мы позагораем у озера."
  ],
  [
    24,
    991,
    "erős szél",
    "erős szél",
    "Ha erős szél fúj, nem alszunk sátorban.",
    "Если будет дуть сильный ветер, мы не будем спать в палатке."
  ],
  [
    24,
    725,
    "sátor",
    "sátorban",
    "Ha erős szél fúj, nem alszunk sátorban.",
    "Если будет дуть сильный ветер, мы не будем спать в палатке."
  ],
  [
    24,
    841,
    "Tisza-part",
    "Tisza-parton",
    "Vasárnap a Tisza-parton pihenünk.",
    "В воскресенье мы отдохнём на берегу Тисы."
  ],
  [
    24,
    667,
    "pihen",
    "pihenünk",
    "Vasárnap a Tisza-parton pihenünk.",
    "В воскресенье мы отдохнём на берегу Тисы."
  ],
  [
    25,
    707,
    "repülőtér",
    "repülőtéren",
    "A repülőtéren meg kell mutatnom az útlevelemet és a beszállókártyámat.",
    "В аэропорту мне нужно предъявить заграничный паспорт и посадочный талон."
  ],
  [
    25,
    884,
    "útlevél",
    "útlevelemet",
    "A repülőtéren meg kell mutatnom az útlevelemet és a beszállókártyámat.",
    "В аэропорту мне нужно предъявить заграничный паспорт и посадочный талон."
  ],
  [
    25,
    1098,
    "beszállókártya",
    "beszállókártyámat",
    "A repülőtéren meg kell mutatnom az útlevelemet és a beszállókártyámat.",
    "В аэропорту мне нужно предъявить заграничный паспорт и посадочный талон."
  ],
  [
    25,
    1099,
    "biztonsági ellenőrzés",
    "biztonsági ellenőrzés",
    "A biztonsági ellenőrzés után fel kell szállnunk a buszra.",
    "После досмотра нам нужно сесть в автобус."
  ],
  [
    25,
    221,
    "felszáll (száll) a buszra",
    "fel kell szállnunk a buszra",
    "A biztonsági ellenőrzés után fel kell szállnunk a buszra.",
    "После досмотра нам нужно сесть в автобус."
  ],
  [
    25,
    1086,
    "végállomás",
    "végállomáson",
    "A végállomáson le kell szállnunk a buszról.",
    "На конечной остановке нам нужно выйти из автобуса."
  ],
  [
    25,
    502,
    "leszáll (száll) a buszról",
    "le kell szállnunk a buszról",
    "A végállomáson le kell szállnunk a buszról.",
    "На конечной остановке нам нужно выйти из автобуса."
  ],
  [
    26,
    6,
    "aláír (ír) valamit",
    "alá kell írnom",
    "A munkaszerződést alá kell írnom, de előbb elolvasom az összes oldalt.",
    "Мне нужно подписать трудовой договор, но сначала я прочитаю все страницы."
  ],
  [
    26,
    645,
    "összes",
    "összes",
    "A munkaszerződést alá kell írnom, de előbb elolvasom az összes oldalt.",
    "Мне нужно подписать трудовой договор, но сначала я прочитаю все страницы."
  ],
  [
    26,
    632,
    "oldal",
    "oldalt",
    "A munkaszerződést alá kell írnom, de előbb elolvasom az összes oldalt.",
    "Мне нужно подписать трудовой договор, но сначала я прочитаю все страницы."
  ],
  [
    26,
    688,
    "programozó",
    "Programozóként",
    "Programozóként egész nap számítógép előtt dolgozom.",
    "Я работаю программистом и весь день провожу за компьютером."
  ],
  [
    26,
    999,
    "számítógép előtt dolgozik",
    "számítógép előtt dolgozom",
    "Programozóként egész nap számítógép előtt dolgozom.",
    "Я работаю программистом и весь день провожу за компьютером."
  ],
  [
    26,
    1139,
    "fizetési nap",
    "fizetési napon",
    "A fizetési napon az ebédszünetben beszélek a főnökömmel.",
    "В день выплаты зарплаты я поговорю с начальником в обеденный перерыв."
  ],
  [
    26,
    122,
    "ebédszünet",
    "ebédszünetben",
    "A fizetési napon az ebédszünetben beszélek a főnökömmel.",
    "В день выплаты зарплаты я поговорю с начальником в обеденный перерыв."
  ],
  [
    26,
    259,
    "főnök",
    "főnökömmel",
    "A fizetési napon az ebédszünetben beszélek a főnökömmel.",
    "В день выплаты зарплаты я поговорю с начальником в обеденный перерыв."
  ],
  [
    27,
    483,
    "látogat",
    "látogatjuk",
    "Gyakran látogatjuk a nyugdíjas nagyszüleinket.",
    "Мы часто навещаем наших бабушку и дедушку, которые на пенсии."
  ],
  [
    27,
    624,
    "nyugdíjas",
    "nyugdíjas",
    "Gyakran látogatjuk a nyugdíjas nagyszüleinket.",
    "Мы часто навещаем наших бабушку и дедушку, которые на пенсии."
  ],
  [
    27,
    740,
    "sógor",
    "sógorom",
    "A sógorom, a nővérem férje, óvodába viszi a kisgyerekeit.",
    "Мой зять, муж моей старшей сестры, отвозит своих маленьких детей в детский сад."
  ],
  [
    27,
    638,
    "óvoda",
    "óvodába",
    "A sógorom, a nővérem férje, óvodába viszi a kisgyerekeit.",
    "Мой зять, муж моей старшей сестры, отвозит своих маленьких детей в детский сад."
  ],
  [
    27,
    935,
    "visz",
    "viszi",
    "A sógorom, a nővérem férje, óvodába viszi a kisgyerekeit.",
    "Мой зять, муж моей старшей сестры, отвозит своих маленьких детей в детский сад."
  ],
  [
    27,
    434,
    "kisgyerek",
    "kisgyerekeit",
    "A sógorom, a nővérem férje, óvodába viszi a kisgyerekeit.",
    "Мой зять, муж моей старшей сестры, отвозит своих маленьких детей в детский сад."
  ],
  [
    27,
    32,
    "baba",
    "babáink",
    "A babáink nagyon aranyosak, de néha éjjel sírnak.",
    "Наши малыши очень милые, но иногда плачут ночью."
  ],
  [
    27,
    19,
    "aranyos",
    "aranyosak",
    "A babáink nagyon aranyosak, de néha éjjel sírnak.",
    "Наши малыши очень милые, но иногда плачут ночью."
  ],
  [
    27,
    608,
    "néha",
    "néha",
    "A babáink nagyon aranyosak, de néha éjjel sírnak.",
    "Наши малыши очень милые, но иногда плачут ночью."
  ],
  [
    27,
    141,
    "éjjel",
    "éjjel",
    "A babáink nagyon aranyosak, de néha éjjel sírnak.",
    "Наши малыши очень милые, но иногда плачут ночью."
  ],
  [
    28,
    34,
    "baleset",
    "baleset",
    "Egy baleset miatt megállt a busz, ezért azonnal felhívtam a barátomat.",
    "Из-за аварии автобус остановился, поэтому я сразу позвонил(а) другу."
  ],
  [
    28,
    573,
    "miatt",
    "miatt",
    "Egy baleset miatt megállt a busz, ezért azonnal felhívtam a barátomat.",
    "Из-за аварии автобус остановился, поэтому я сразу позвонил(а) другу."
  ],
  [
    28,
    540,
    "megáll (áll)",
    "megállt",
    "Egy baleset miatt megállt a busz, ezért azonnal felhívtam a barátomat.",
    "Из-за аварии автобус остановился, поэтому я сразу позвонил(а) другу."
  ],
  [
    28,
    29,
    "azonnal",
    "azonnal",
    "Egy baleset miatt megállt a busz, ezért azonnal felhívtam a barátomat.",
    "Из-за аварии автобус остановился, поэтому я сразу позвонил(а) другу."
  ],
  [
    28,
    530,
    "másnap",
    "Másnap",
    "Másnap megint elkéstem, mert nem hallottam az ébresztőt.",
    "На следующий день я снова опоздал(а), потому что не услышал(а) будильник."
  ],
  [
    28,
    546,
    "megint",
    "megint",
    "Másnap megint elkéstem, mert nem hallottam az ébresztőt.",
    "На следующий день я снова опоздал(а), потому что не услышал(а) будильник."
  ],
  [
    28,
    155,
    "elkésik (késik)",
    "elkéstem",
    "Másnap megint elkéstem, mert nem hallottam az ébresztőt.",
    "На следующий день я снова опоздал(а), потому что не услышал(а) будильник."
  ],
  [
    28,
    301,
    "hall",
    "hallottam",
    "Másnap megint elkéstem, mert nem hallottam az ébresztőt.",
    "На следующий день я снова опоздал(а), потому что не услышал(а) будильник."
  ],
  [
    28,
    549,
    "megkérdez (kérdez) valakit / valamit",
    "megkérdeztem",
    "Végül megkérdeztem egy rendőrt, mert nem találtam a múzeumot.",
    "В конце концов я спросил(а) полицейского, потому что не нашёл/нашла музей."
  ],
  [
    28,
    703,
    "rendőr",
    "rendőrt",
    "Végül megkérdeztem egy rendőrt, mert nem találtam a múzeumot.",
    "В конце концов я спросил(а) полицейского, потому что не нашёл/нашла музей."
  ],
  [
    29,
    670,
    "pincérnő",
    "pincérnőtől",
    "A pincérnőtől szalvétát és villát kérek.",
    "Я попрошу у официантки салфетку и вилку."
  ],
  [
    29,
    766,
    "szalvéta",
    "szalvétát",
    "A pincérnőtől szalvétát és villát kérek.",
    "Я попрошу у официантки салфетку и вилку."
  ],
  [
    29,
    930,
    "villa",
    "villát",
    "A pincérnőtől szalvétát és villát kérek.",
    "Я попрошу у официантки салфетку и вилку."
  ],
  [
    29,
    260,
    "főtt",
    "Főtt",
    "Főtt krumplit rendelek, a sült krumplit a barátom kéri.",
    "Я заказываю варёный картофель, а жареный картофель просит мой друг."
  ],
  [
    29,
    470,
    "krumpli",
    "krumplit",
    "Főtt krumplit rendelek, a sült krumplit a barátom kéri.",
    "Я заказываю варёный картофель, а жареный картофель просит мой друг."
  ],
  [
    29,
    701,
    "rendel",
    "rendelek",
    "Főtt krumplit rendelek, a sült krumplit a barátom kéri.",
    "Я заказываю варёный картофель, а жареный картофель просит мой друг."
  ],
  [
    29,
    752,
    "sült",
    "sült",
    "Főtt krumplit rendelek, a sült krumplit a barátom kéri.",
    "Я заказываю варёный картофель, а жареный картофель просит мой друг."
  ],
  [
    29,
    783,
    "szénsavmentes",
    "Szénsavmentes",
    "Szénsavmentes vizet kérek, a barátom szénsavas vizet kér.",
    "Мне негазированную воду, пожалуйста, а мой друг просит газированную."
  ],
  [
    29,
    782,
    "szénsavas",
    "szénsavas",
    "Szénsavmentes vizet kérek, a barátom szénsavas vizet kér.",
    "Мне негазированную воду, пожалуйста, а мой друг просит газированную."
  ],
  [
    30,
    200,
    "falu",
    "falunkban",
    "A falunkban kisebb a tér, mint a belvárosban, de a templom régebbi.",
    "В нашей деревне площадь меньше, чем в центре города, но церковь старше."
  ],
  [
    30,
    828,
    "tér",
    "tér",
    "A falunkban kisebb a tér, mint a belvárosban, de a templom régebbi.",
    "В нашей деревне площадь меньше, чем в центре города, но церковь старше."
  ],
  [
    30,
    43,
    "belváros",
    "belvárosban",
    "A falunkban kisebb a tér, mint a belvárosban, de a templom régebbi.",
    "В нашей деревне площадь меньше, чем в центре города, но церковь старше."
  ],
  [
    30,
    824,
    "templom",
    "templom",
    "A falunkban kisebb a tér, mint a belvárosban, de a templom régebbi.",
    "В нашей деревне площадь меньше, чем в центре города, но церковь старше."
  ],
  [
    30,
    43,
    "belváros",
    "belvárosban",
    "A belvárosban nehezebb parkolni, ezért a garázsban hagyom az autót.",
    "В центре города парковаться труднее, поэтому я оставляю машину в гараже."
  ],
  [
    30,
    659,
    "parkol",
    "parkolni",
    "A belvárosban nehezebb parkolni, ezért a garázsban hagyom az autót.",
    "В центре города парковаться труднее, поэтому я оставляю машину в гараже."
  ],
  [
    30,
    270,
    "garázs",
    "garázsban",
    "A belvárosban nehezebb parkolni, ezért a garázsban hagyom az autót.",
    "В центре города парковаться труднее, поэтому я оставляю машину в гараже."
  ],
  [
    30,
    856,
    "troli",
    "trolin",
    "A trolin több turista utazik, mint a buszon.",
    "В троллейбусе едет больше туристов, чем в автобусе."
  ],
  [
    30,
    850,
    "több",
    "több",
    "A trolin több turista utazik, mint a buszon.",
    "В троллейбусе едет больше туристов, чем в автобусе."
  ],
  [
    30,
    858,
    "turista",
    "turista",
    "A trolin több turista utazik, mint a buszon.",
    "В троллейбусе едет больше туристов, чем в автобусе."
  ],
  [
    30,
    882,
    "utazik",
    "utazik",
    "A trolin több turista utazik, mint a buszon.",
    "В троллейбусе едет больше туристов, чем в автобусе."
  ],
  [
    31,
    768,
    "szandál",
    "szandálokat",
    "Fekete szandálokat keresek, de a papucsok olcsóbbak.",
    "Я ищу чёрные сандалии, но тапочки дешевле."
  ],
  [
    31,
    657,
    "papucs",
    "papucsok",
    "Fekete szandálokat keresek, de a papucsok olcsóbbak.",
    "Я ищу чёрные сандалии, но тапочки дешевле."
  ],
  [
    31,
    907,
    "vastag",
    "vastag",
    "A vastag sálak melegebbek, mint a vékony sálak.",
    "Толстые шарфы теплее тонких."
  ],
  [
    31,
    720,
    "sál",
    "sálak",
    "A vastag sálak melegebbek, mint a vékony sálak.",
    "Толстые шарфы теплее тонких."
  ],
  [
    31,
    913,
    "vékony",
    "vékony",
    "A vastag sálak melegebbek, mint a vékony sálak.",
    "Толстые шарфы теплее тонких."
  ],
  [
    31,
    639,
    "öltöny",
    "öltönyben",
    "A férfiak öltönyben vannak, a gyerekek sportos ruhába öltöznek.",
    "Мужчины в костюмах, дети одеваются в спортивную одежду."
  ],
  [
    31,
    750,
    "sportos",
    "sportos",
    "A férfiak öltönyben vannak, a gyerekek sportos ruhába öltöznek.",
    "Мужчины в костюмах, дети одеваются в спортивную одежду."
  ],
  [
    31,
    640,
    "öltözik",
    "öltöznek",
    "A férfiak öltönyben vannak, a gyerekek sportos ruhába öltöznek.",
    "Мужчины в костюмах, дети одеваются в спортивную одежду."
  ],
  [
    32,
    672,
    "piszkos",
    "piszkos",
    "A szobában piszkos a törölköző, ezért kérek egy tisztát.",
    "В номере грязное полотенце, поэтому я попрошу чистое."
  ],
  [
    32,
    854,
    "törölköző",
    "törölköző",
    "A szobában piszkos a törölköző, ezért kérek egy tisztát.",
    "В номере грязное полотенце, поэтому я попрошу чистое."
  ],
  [
    32,
    842,
    "tiszta",
    "tisztát",
    "A szobában piszkos a törölköző, ezért kérek egy tisztát.",
    "В номере грязное полотенце, поэтому я попрошу чистое."
  ],
  [
    32,
    439,
    "klíma",
    "klíma",
    "A szobában nincs klíma, de van elektromos ventilátor.",
    "В номере нет кондиционера, но есть электрический вентилятор."
  ],
  [
    32,
    150,
    "elektromos",
    "elektromos",
    "A szobában nincs klíma, de van elektromos ventilátor.",
    "В номере нет кондиционера, но есть электрический вентилятор."
  ],
  [
    32,
    585,
    "mosdó",
    "mosdóban",
    "A mosdóban van egy nagy tükör.",
    "В ванной комнате есть большое зеркало."
  ],
  [
    32,
    862,
    "tükör",
    "tükör",
    "A mosdóban van egy nagy tükör.",
    "В ванной комнате есть большое зеркало."
  ],
  [
    33,
    951,
    "körülbelül két éve",
    "Körülbelül két éve",
    "Körülbelül két éve nem találkoztunk; azóta sok minden megváltozott.",
    "Мы не виделись около двух лет; с тех пор многое изменилось."
  ],
  [
    33,
    581,
    "Mióta?",
    "Mióta",
    "Mióta élsz itt? Tavaly költöztem ide.",
    "С каких пор ты здесь живёшь? Я переехал(а) сюда в прошлом году."
  ],
  [
    33,
    817,
    "tavaly",
    "Tavaly",
    "Mióta élsz itt? Tavaly költöztem ide.",
    "С каких пор ты здесь живёшь? Я переехал(а) сюда в прошлом году."
  ],
  [
    33,
    1006,
    "magyarul tanul",
    "magyarul tanulok",
    "Azóta magyarul tanulok, és már megszoktam a városi életet.",
    "С тех пор я учу венгерский и уже привык(ла) к городской жизни."
  ],
  [
    33,
    953,
    "megszokik valamit",
    "megszoktam",
    "Azóta magyarul tanulok, és már megszoktam a városi életet.",
    "С тех пор я учу венгерский и уже привык(ла) к городской жизни."
  ],
  [
    33,
    151,
    "élet",
    "életet",
    "Azóta magyarul tanulok, és már megszoktam a városi életet.",
    "С тех пор я учу венгерский и уже привык(ла) к городской жизни."
  ],
  [
    33,
    904,
    "városi",
    "városi",
    "Azóta magyarul tanulok, és már megszoktam a városi életet.",
    "С тех пор я учу венгерский и уже привык(ла) к городской жизни."
  ]
];
 assert.equal(activeWave.length,85);
 const activeWaveIndices=new Set(activeWave.map(r=>r[1]));
 assert.equal(activeWaveIndices.size,84);
 for(const [lesson,index,head,form,hu,ru] of activeWave){
  assert.equal(base[index][0],head);
  const model=courses.A2[lesson-1].grammarTable.slice(-3).find(r=>r[0]===hu&&r[1]===ru);
  assert(model&&inText(form,hu),head+' exact added productive model');
  evidence(index,lesson,'reviewed-active-model',form,[model]);
  (byEntry[index].reviewedActiveWave??=[]).push({lesson,form,hu,ru});
 }
 const activeRecall=[
  [
    581,
    33,
    34,
    "с каких пор"
  ],
  [
    817,
    33,
    34,
    "в прошлом году"
  ],
  [
    725,
    24,
    36,
    "в палатке"
  ],
  [
    991,
    24,
    36,
    "сильного ветра"
  ],
  [
    828,
    30,
    41,
    "через площадь"
  ],
  [
    824,
    30,
    41,
    "у церкви"
  ]
];
 for(const [index,earlier,later,prompt] of activeRecall){
  const source=byEntry[index].reviewedActiveWave?.find(x=>x.lesson===earlier);
  assert(source&&later>earlier);
  const target=courses.A2[later-1].composition[1];
  assert(target.includes('прежде чем смотреть на примеры')&&target.includes(prompt));
  (byEntry[index].laterRecall??=[]).push({earlier,later,prompt,hu:source.hu,ru:source.ru,beforeExamples:true,sourceKind:'active-wave-model'});
 }
 console.error('PASS: 85 reviewed new active model links and six later free retrieval anchors.');

 // Manually reviewed pre-existing HU/RU examples, not merely token matches.
 const reviewedPriorPairs=[
  [
    15,
    14,
    "általában",
    "általában",
    "Reggel általában teát szoktam inni.",
    "Утром я обычно пью чай.",
    true
  ],
  [
    8,
    33,
    "baj",
    "baj",
    "Azért hívlak, mert baj van.",
    "Звоню тебе, потому что возникла проблема.",
    false
  ],
  [
    15,
    56,
    "bevásárol",
    "bevásárol",
    "A többi napon bevásárol vagy otthon főz.",
    "В остальные дни он покупает продукты или готовит дома.",
    false
  ],
  [
    24,
    60,
    "biciklizés",
    "biciklizés",
    "Ha esik az eső, biciklizés helyett múzeumba megyünk.",
    "Если пойдёт дождь, вместо велопрогулки пойдём в музей.",
    true
  ],
  [
    4,
    94,
    "csomag",
    "csomag",
    "Mennyibe kerül a csomag feladása normál szállítással?",
    "Сколько стоит отправка посылки обычной доставкой?",
    true
  ],
  [
    34,
    134,
    "egyedül",
    "egyedül",
    "Még nem sikerült egyedül elintéznem ezt az ügyet.",
    "Мне ещё не удалось решить этот вопрос самостоятельно.",
    true
  ],
  [
    4,
    148,
    "elég",
    "elég",
    "Elég a telefonomon megmutatni?",
    "Достаточно показать на телефоне?",
    true
  ],
  [
    38,
    186,
    "esti",
    "esti",
    "Talál egy esti csoportot, amely hétfőn és szerdán találkozik.",
    "Он находит вечернюю группу, которая занимается по понедельникам и средам.",
    false
  ],
  [
    4,
    193,
    "ezért",
    "ezért",
    "Anna négykor végez a munkahelyén, ezért rögtön a postára megy.",
    "Анна заканчивает работу в четыре, поэтому сразу идёт на почту.",
    false
  ],
  [
    18,
    195,
    "fáj",
    "fáj",
    "Fáj a fejem.",
    "У меня болит голова.",
    true
  ],
  [
    13,
    207,
    "feladat",
    "feladat",
    "Nehéz a feladat.",
    "Задание трудное.",
    false
  ],
  [
    2,
    249,
    "fontos",
    "fontos",
    "Fontos az egészséges életmód.",
    "Здоровый образ жизни важен.",
    false
  ],
  [
    37,
    253,
    "fotel",
    "fotel",
    "A fotel az ablaknál van.",
    "Кресло находится у окна.",
    true
  ],
  [
    6,
    261,
    "friss",
    "friss",
    "Friss az alma.",
    "Яблоки свежие.",
    false
  ],
  [
    16,
    285,
    "gyakran",
    "gyakran",
    "Szombaton gyakran kimegy a piacra, vasárnap pedig a parkban sétál.",
    "В субботу она часто ходит на рынок, а в воскресенье гуляет в парке.",
    false
  ],
  [
    30,
    304,
    "hanem",
    "hanem",
    "Szerintem nem az a fontos, hogy hol élünk, hanem az, hogy jól érezzük magunkat.",
    "По-моему, важно не то, где мы живём, а то, чтобы нам было хорошо.",
    false
  ],
  [
    5,
    351,
    "időpont",
    "időpont",
    "Megfelel az időpont, de mennyi a várakozási idő?",
    "Время подходит, но сколько придётся ждать?",
    true
  ],
  [
    7,
    360,
    "indul",
    "indul",
    "Melyik vágányról indul a vonat?",
    "С какого пути отправляется поезд?",
    true
  ],
  [
    21,
    363,
    "inkább",
    "inkább",
    "A barátja, Viktor inkább utazni szeretne.",
    "Её друг Виктор предпочёл бы путешествовать.",
    false
  ],
  [
    16,
    364,
    "innen",
    "innen",
    "Messze van innen?",
    "Это далеко отсюда?",
    false
  ],
  [
    14,
    375,
    "jár",
    "jár",
    "Irina hetente kétszer jár tanfolyamra.",
    "Ирина ходит на курсы два раза в неделю.",
    false
  ],
  [
    12,
    401,
    "kényelmes",
    "kényelmes",
    "Kata felpróbálja, és ez már kényelmes.",
    "Ката примеряет его, и оно уже удобное.",
    false
  ],
  [
    31,
    402,
    "kényelmetlen",
    "kényelmetlen",
    "A nagyobb nadrág is kényelmetlen, ezért inkább egy esőkabátot választ.",
    "Брюки большего размера тоже неудобные, поэтому она выбирает дождевик.",
    false
  ],
  [
    24,
    405,
    "kerékpározás",
    "kerékpározás",
    "Ha esik az eső, a kerékpározás helyett moziba mennek.",
    "Если пойдёт дождь, вместо велопрогулки они пойдут в кино.",
    false
  ],
  [
    25,
    411,
    "késés",
    "késés",
    "A késés miatt át kell szállnunk egy másik vonatra.",
    "Из-за задержки нам нужно пересесть на другой поезд.",
    true
  ],
  [
    7,
    412,
    "késik",
    "késik",
    "Késik a vonat.",
    "Поезд опаздывает.",
    false
  ],
  [
    9,
    413,
    "kész",
    "kész",
    "Kész a desszert.",
    "Десерт готов.",
    false
  ],
  [
    27,
    414,
    "készít",
    "készít",
    "Éva süteményt hoz, Olga testvére pedig salátát készít.",
    "Ева приносит выпечку, а сестра Ольги готовит салат.",
    false
  ],
  [
    9,
    419,
    "kezdődik",
    "kezdődik",
    "Hány órakor kezdődik a vacsora?",
    "Во сколько начинается ужин?",
    true
  ],
  [
    3,
    451,
    "korábban",
    "korábban",
    "Tegnap korábban értem haza.",
    "Вчера я вернулся(-ась) домой раньше.",
    true
  ],
  [
    41,
    459,
    "könyvesbolt",
    "könyvesbolt",
    "Elnézést, hol van a könyvesbolt?",
    "Извините, где книжный магазин?",
    false
  ],
  [
    16,
    463,
    "körülbelül",
    "körülbelül",
    "Nem, körülbelül öt perc gyalog.",
    "Нет, примерно пять минут пешком.",
    false
  ],
  [
    7,
    464,
    "következő",
    "következő",
    "Tíz percünk van a következő vonatig.",
    "У нас десять минут до следующего поезда.",
    true
  ],
  [
    41,
    468,
    "között",
    "között",
    "A két bolt között van a posta.",
    "Почта между двумя магазинами.",
    true
  ],
  [
    26,
    472,
    "küld",
    "küld",
    "Még ma önéletrajzot küld, és várja a választ.",
    "Сегодня же она отправляет резюме и ждёт ответа.",
    false
  ],
  [
    29,
    475,
    "külön",
    "külön",
    "Kérhetünk külön számlát?",
    "Можем ли мы попросить отдельные счета?",
    true
  ],
  [
    9,
    476,
    "különleges",
    "különleges",
    "Különleges ételt készítek a vendégeknek.",
    "Я приготовлю особенное блюдо для гостей.",
    true
  ],
  [
    18,
    486,
    "lázas",
    "lázas",
    "Fájt a torka, köhögött, és lázas volt.",
    "У неё болело горло, она кашляла, и у неё была температура.",
    false
  ],
  [
    34,
    493,
    "legközelebb",
    "legközelebb",
    "Legközelebb egy barátjával gyakorolja a telefonbeszélgetést.",
    "В следующий раз она отработает телефонный разговор с другом.",
    false
  ],
  [
    30,
    505,
    "levegő",
    "levegő",
    "Itt sokkal jobb a levegő.",
    "Здесь воздух гораздо лучше.",
    true
  ],
  [
    12,
    529,
    "másik",
    "másik",
    "Felpróbálhatok egy másik ruhát?",
    "Можно примерить другое платье?",
    true
  ],
  [
    8,
    533,
    "Meddig?",
    "Meddig?",
    "Meddig tart a javítás?",
    "Сколько продлится ремонт?",
    false
  ],
  [
    21,
    539,
    "még nem",
    "még nem",
    "Vannak jövőbeli terveim, de még nem döntöttem el, mikor utazom el.",
    "У меня есть планы на будущее, но я ещё не решил(а), когда уеду.",
    true
  ],
  [
    37,
    563,
    "mellé",
    "mellé",
    "A dobozokat a szekrény mellé tesszük.",
    "Мы поставим коробки рядом со шкафом.",
    true
  ],
  [
    6,
    580,
    "mint",
    "mint",
    "A zöld olcsóbb, mint a piros.",
    "Зелёное дешевле красного.",
    true
  ],
  [
    7,
    591,
    "múlva",
    "múlva",
    "A következő vonat csak fél óra múlva indul, így még van ideje.",
    "Следующий поезд отправляется только через полчаса, так что у него ещё есть время.",
    false
  ],
  [
    11,
    609,
    "néhány",
    "néhány",
    "Néhány szót nem ért, ezért nem biztos benne, jól értette-e.",
    "Она не понимает нескольких слов, поэтому не уверена, правильно ли поняла инструкцию.",
    false
  ],
  [
    5,
    635,
    "orvosi",
    "orvosi",
    "Szeretném módosítani az orvosi időpontomat.",
    "Я хотел(а) бы перенести запись к врачу.",
    true
  ],
  [
    18,
    637,
    "óta",
    "óta",
    "Tegnap óta fáj a fejem, és fájnak az izmaim.",
    "Со вчерашнего дня у меня болит голова и болят мышцы.",
    true
  ],
  [
    23,
    656,
    "paprika",
    "paprika",
    "Mennyibe kerül a paprika?",
    "Сколько стоит сладкий перец?",
    false
  ],
  [
    13,
    687,
    "probléma",
    "probléma",
    "Persze. Mi a probléma?",
    "Конечно. В чём проблема?",
    true
  ],
  [
    18,
    702,
    "rendelő",
    "rendelő",
    "Hol van a rendelő?",
    "Где амбулатория?",
    false
  ],
  [
    4,
    714,
    "rögtön",
    "rögtön",
    "Anna négykor végez a munkahelyén, ezért rögtön a postára megy.",
    "Анна заканчивает работу в четыре, поэтому сразу идёт на почту.",
    false
  ],
  [
    9,
    753,
    "süt",
    "süt",
    "Ha ötkor végez, otthon süt egy süteményt.",
    "Если она закончит в пять, дома испечёт пирог.",
    false
  ],
  [
    14,
    772,
    "szegedi",
    "szegedi",
    "Egy szegedi pékségben dolgozik.",
    "Она работает в пекарне в Сегеде.",
    false
  ],
  [
    8,
    784,
    "szerelő",
    "szerelő",
    "Megjött a szerelő.",
    "Мастер пришёл.",
    false
  ],
  [
    26,
    787,
    "szerint",
    "szerint",
    "Az álláshirdetés szerint raktárosként dolgozhatok.",
    "Согласно объявлению о вакансии, я могу работать кладовщиком.",
    true
  ],
  [
    38,
    814,
    "tanfolyam",
    "tanfolyam",
    "Érdeklődöm a tanfolyam iránt.",
    "Я интересуюсь курсами.",
    true
  ],
  [
    20,
    823,
    "teljesen",
    "teljesen",
    "Az akkumulátor teljesen fel van töltve.",
    "Аккумулятор полностью заряжен.",
    false
  ],
  [
    12,
    857,
    "túl",
    "túl",
    "Ez túl szűk. Van nagyobb méret?",
    "Оно слишком тесное. Есть размер побольше?",
    true
  ],
  [
    16,
    880,
    "út",
    "út",
    "Forgalmas az út.",
    "Дорога оживлённая.",
    false
  ],
  [
    25,
    881,
    "utazás",
    "utazás",
    "Mindketten örülnek, hogy az utazás alatt több helyzetben is magyarul tudtak beszélni.",
    "Оба рады, что во время поездки смогли поговорить по-венгерски в нескольких ситуациях.",
    false
  ],
  [
    19,
    888,
    "ügyes",
    "ügyes",
    "Ügyes vagy, biztosan menni fog.",
    "У тебя хорошо получается, ты наверняка справишься.",
    false
  ],
  [
    23,
    899,
    "választ",
    "választ",
    "Marina két darabot választ.",
    "Марина выбирает два.",
    false
  ],
  [
    30,
    901,
    "valószínűleg",
    "valószínűleg",
    "Aki szereti a kulturális programokat, annak valószínűleg a nagyváros megfelelőbb.",
    "Тем, кто любит культурные мероприятия, вероятно, больше подходит большой город.",
    false
  ],
  [
    24,
    936,
    "viszont",
    "viszont",
    "Szása szombaton szeretne biciklizni a Tisza mellett, Anna viszont inkább egy kiállításra menne.",
    "В субботу Саша хочет покататься на велосипеде вдоль Тисы, а Анна предпочла бы сходить на выставку.",
    false
  ],
  [
    21,
    1196,
    "egyelőre",
    "egyelőre",
    "Liza azt mondja, hogy egyelőre egy erkély is elég lenne neki.",
    "Лиза говорит, что пока ей хватило бы и балкона.",
    false
  ]
];
 const lateWave=[
  [
    34,
    539,
    "még nem",
    "Még nem",
    "Még nem sikerült egyedül jegyet vennem, de legközelebb megpróbálom.",
    "Мне ещё не удалось самостоятельно купить билет, но в следующий раз попробую."
  ],
  [
    34,
    736,
    "sikerül",
    "sikerült",
    "Még nem sikerült egyedül jegyet vennem, de legközelebb megpróbálom.",
    "Мне ещё не удалось самостоятельно купить билет, но в следующий раз попробую."
  ],
  [
    34,
    134,
    "egyedül",
    "egyedül",
    "Még nem sikerült egyedül jegyet vennem, de legközelebb megpróbálom.",
    "Мне ещё не удалось самостоятельно купить билет, но в следующий раз попробую."
  ],
  [
    34,
    493,
    "legközelebb",
    "legközelebb",
    "Még nem sikerült egyedül jegyet vennem, de legközelebb megpróbálom.",
    "Мне ещё не удалось самостоятельно купить билет, но в следующий раз попробую."
  ],
  [
    34,
    556,
    "megpróbál (próbál) valamit csinálni",
    "megpróbálom",
    "Még nem sikerült egyedül jegyet vennem, de legközelebb megpróbálom.",
    "Мне ещё не удалось самостоятельно купить билет, но в следующий раз попробую."
  ],
  [
    34,
    523,
    "már",
    "Már",
    "Már háromszor részt vettem állásinterjún, de még nem küldtem önéletrajzot magyarul.",
    "Я уже трижды проходил(а) собеседование, но ещё не отправлял(а) резюме на венгерском."
  ],
  [
    34,
    1129,
    "állásinterjún részt vesz",
    "részt vettem állásinterjún",
    "Már háromszor részt vettem állásinterjún, de még nem küldtem önéletrajzot magyarul.",
    "Я уже трижды проходил(а) собеседование, но ещё не отправлял(а) резюме на венгерском."
  ],
  [
    34,
    1128,
    "önéletrajzot küld",
    "küldtem önéletrajzot",
    "Már háromszor részt vettem állásinterjún, de még nem küldtem önéletrajzot magyarul.",
    "Я уже трижды проходил(а) собеседование, но ещё не отправлял(а) резюме на венгерском."
  ],
  [
    34,
    472,
    "küld",
    "küldtem",
    "Már háromszor részt vettem állásinterjún, de még nem küldtem önéletrajzot magyarul.",
    "Я уже трижды проходил(а) собеседование, но ещё не отправлял(а) резюме на венгерском."
  ],
  [
    36,
    212,
    "felhős",
    "felhős",
    "Ha felhős az ég, inkább a múzeumba megyünk, nem a Tisza-partra.",
    "Если небо облачное, мы лучше пойдём в музей, а не на берег Тисы."
  ],
  [
    36,
    128,
    "ég",
    "ég",
    "Ha felhős az ég, inkább a múzeumba megyünk, nem a Tisza-partra.",
    "Если небо облачное, мы лучше пойдём в музей, а не на берег Тисы."
  ],
  [
    36,
    363,
    "inkább",
    "inkább",
    "Ha felhős az ég, inkább a múzeumba megyünk, nem a Tisza-partra.",
    "Если небо облачное, мы лучше пойдём в музей, а не на берег Тисы."
  ],
  [
    36,
    841,
    "Tisza-part",
    "Tisza-partra",
    "Ha felhős az ég, inkább a múzeumba megyünk, nem a Tisza-partra.",
    "Если небо облачное, мы лучше пойдём в музей, а не на берег Тисы."
  ],
  [
    36,
    775,
    "szeles",
    "szeles",
    "A szeles idő miatt elhalasztjuk a biciklizést; holnap valószínűleg jobb idő lesz.",
    "Из-за ветреной погоды мы отложим велопрогулку; завтра, вероятно, погода будет лучше."
  ],
  [
    36,
    573,
    "miatt",
    "miatt",
    "A szeles idő miatt elhalasztjuk a biciklizést; holnap valószínűleg jobb idő lesz.",
    "Из-за ветреной погоды мы отложим велопрогулку; завтра, вероятно, погода будет лучше."
  ],
  [
    36,
    60,
    "biciklizés",
    "biciklizést",
    "A szeles idő miatt elhalasztjuk a biciklizést; holnap valószínűleg jobb idő lesz.",
    "Из-за ветреной погоды мы отложим велопрогулку; завтра, вероятно, погода будет лучше."
  ],
  [
    36,
    901,
    "valószínűleg",
    "valószínűleg",
    "A szeles idő miatt elhalasztjuk a biciklizést; holnap valószínűleg jobb idő lesz.",
    "Из-за ветреной погоды мы отложим велопрогулку; завтра, вероятно, погода будет лучше."
  ],
  [
    37,
    967,
    "bútorozott",
    "bútorozott",
    "A bútorozott lakásban a fotel mellé tesszük az asztalt.",
    "В меблированной квартире мы поставим стол рядом с креслом."
  ],
  [
    37,
    253,
    "fotel",
    "fotel",
    "A bútorozott lakásban a fotel mellé tesszük az asztalt.",
    "В меблированной квартире мы поставим стол рядом с креслом."
  ],
  [
    37,
    563,
    "mellé",
    "mellé",
    "A bútorozott lakásban a fotel mellé tesszük az asztalt.",
    "В меблированной квартире мы поставим стол рядом с креслом."
  ],
  [
    37,
    835,
    "tesz",
    "tesszük",
    "A bútorozott lakásban a fotel mellé tesszük az asztalt.",
    "В меблированной квартире мы поставим стол рядом с креслом."
  ],
  [
    37,
    805,
    "szőnyeg",
    "szőnyeg",
    "A szőnyeg az előszobában van, a függönyt a hálószobába visszük.",
    "Ковёр находится в прихожей, а штору мы отнесём в спальню."
  ],
  [
    37,
    162,
    "előszoba",
    "előszobában",
    "A szőnyeg az előszobában van, a függönyt a hálószobába visszük.",
    "Ковёр находится в прихожей, а штору мы отнесём в спальню."
  ],
  [
    37,
    265,
    "függöny",
    "függönyt",
    "A szőnyeg az előszobában van, a függönyt a hálószobába visszük.",
    "Ковёр находится в прихожей, а штору мы отнесём в спальню."
  ],
  [
    37,
    935,
    "visz",
    "visszük",
    "A szőnyeg az előszobában van, a függönyt a hálószobába visszük.",
    "Ковёр находится в прихожей, а штору мы отнесём в спальню."
  ],
  [
    38,
    419,
    "kezdődik",
    "kezdődik",
    "Mikor kezdődik az esti tanfolyam, és meddig tart?",
    "Когда начинаются вечерние курсы и как долго они продлятся?"
  ],
  [
    38,
    186,
    "esti",
    "esti",
    "Mikor kezdődik az esti tanfolyam, és meddig tart?",
    "Когда начинаются вечерние курсы и как долго они продлятся?"
  ],
  [
    38,
    814,
    "tanfolyam",
    "tanfolyam",
    "Mikor kezdődik az esti tanfolyam, és meddig tart?",
    "Когда начинаются вечерние курсы и как долго они продлятся?"
  ],
  [
    38,
    533,
    "Meddig?",
    "meddig",
    "Mikor kezdődik az esti tanfolyam, és meddig tart?",
    "Когда начинаются вечерние курсы и как долго они продлятся?"
  ],
  [
    38,
    464,
    "következő",
    "következő",
    "A következő órán megismételjük ezt a mondatot, aztán összefoglaljuk a szöveget.",
    "На следующем занятии мы повторим это предложение, а затем кратко перескажем текст."
  ],
  [
    38,
    1177,
    "megismétel egy mondatot",
    "megismételjük ezt a mondatot",
    "A következő órán megismételjük ezt a mondatot, aztán összefoglaljuk a szöveget.",
    "На следующем занятии мы повторим это предложение, а затем кратко перескажем текст."
  ],
  [
    38,
    1166,
    "szöveget összefoglal",
    "összefoglaljuk a szöveget",
    "A következő órán megismételjük ezt a mondatot, aztán összefoglaljuk a szöveget.",
    "На следующем занятии мы повторим это предложение, а затем кратко перескажем текст."
  ],
  [
    39,
    82,
    "cukrászda",
    "cukrászdában",
    "A cukrászdában a barátnőmnek citromtortát rendelek, a virágboltban pedig egy csokor virágot veszek.",
    "В кондитерской я закажу подруге лимонный торт, а в цветочном магазине куплю букет цветов."
  ],
  [
    39,
    80,
    "citromtorta",
    "citromtortát",
    "A cukrászdában a barátnőmnek citromtortát rendelek, a virágboltban pedig egy csokor virágot veszek.",
    "В кондитерской я закажу подруге лимонный торт, а в цветочном магазине куплю букет цветов."
  ],
  [
    39,
    933,
    "virágbolt",
    "virágboltban",
    "A cukrászdában a barátnőmnek citromtortát rendelek, a virágboltban pedig egy csokor virágot veszek.",
    "В кондитерской я закажу подруге лимонный торт, а в цветочном магазине куплю букет цветов."
  ],
  [
    39,
    93,
    "csokor",
    "csokor",
    "A cukrászdában a barátnőmnek citromtortát rendelek, a virágboltban pedig egy csokor virágot veszek.",
    "В кондитерской я закажу подруге лимонный торт, а в цветочном магазине куплю букет цветов."
  ],
  [
    39,
    266,
    "fülbevaló",
    "fülbevalót",
    "A fülbevalót inkább a nővéremnek veszem, mert ő nem hord gyűrűt.",
    "Серьги я лучше куплю старшей сестре, потому что она не носит колец."
  ],
  [
    39,
    363,
    "inkább",
    "inkább",
    "A fülbevalót inkább a nővéremnek veszem, mert ő nem hord gyűrűt.",
    "Серьги я лучше куплю старшей сестре, потому что она не носит колец."
  ],
  [
    39,
    296,
    "gyűrű",
    "gyűrűt",
    "A fülbevalót inkább a nővéremnek veszem, mert ő nem hord gyűrűt.",
    "Серьги я лучше куплю старшей сестре, потому что она не носит колец."
  ],
  [
    40,
    857,
    "túl",
    "túl",
    "Ha túl zsúfolt a konditerem, inkább a parkban futok.",
    "Если в тренажёрном зале слишком людно, я лучше побегаю в парке."
  ],
  [
    40,
    448,
    "konditerem",
    "konditerem",
    "Ha túl zsúfolt a konditerem, inkább a parkban futok.",
    "Если в тренажёрном зале слишком людно, я лучше побегаю в парке."
  ],
  [
    40,
    263,
    "fut",
    "futok",
    "Ha túl zsúfolt a konditerem, inkább a parkban futok.",
    "Если в тренажёрном зале слишком людно, я лучше побегаю в парке."
  ],
  [
    40,
    363,
    "inkább",
    "inkább",
    "Ha túl zsúfolt a konditerem, inkább a parkban futok.",
    "Если в тренажёрном зале слишком людно, я лучше побегаю в парке."
  ],
  [
    40,
    285,
    "gyakran",
    "gyakran",
    "A barátommal gyakran teniszezünk, de ma az uszodába megyünk.",
    "Мы с другом часто играем в теннис, но сегодня пойдём в бассейн."
  ],
  [
    40,
    826,
    "teniszezik",
    "teniszezünk",
    "A barátommal gyakran teniszezünk, de ma az uszodába megyünk.",
    "Мы с другом часто играем в теннис, но сегодня пойдём в бассейн."
  ],
  [
    40,
    879,
    "uszoda",
    "uszodába",
    "A barátommal gyakran teniszezünk, de ma az uszodába megyünk.",
    "Мы с другом часто играем в теннис, но сегодня пойдём в бассейн."
  ],
  [
    41,
    459,
    "könyvesbolt",
    "könyvesbolt",
    "A könyvesbolt a templom mögött van, a tér felől könnyű megtalálni.",
    "Книжный магазин находится за церковью, его легко найти со стороны площади."
  ],
  [
    41,
    824,
    "templom",
    "templom",
    "A könyvesbolt a templom mögött van, a tér felől könnyű megtalálni.",
    "Книжный магазин находится за церковью, его легко найти со стороны площади."
  ],
  [
    41,
    589,
    "mögött",
    "mögött",
    "A könyvesbolt a templom mögött van, a tér felől könnyű megtalálni.",
    "Книжный магазин находится за церковью, его легко найти со стороны площади."
  ],
  [
    41,
    828,
    "tér",
    "tér",
    "A könyvesbolt a templom mögött van, a tér felől könnyű megtalálni.",
    "Книжный магазин находится за церковью, его легко найти со стороны площади."
  ],
  [
    41,
    651,
    "pályaudvar",
    "pályaudvarnál",
    "A pályaudvarnál szálljon le a buszról, a parkoló mellett forduljon jobbra!",
    "У вокзала выйдите из автобуса, затем поверните направо рядом с парковкой!"
  ],
  [
    41,
    502,
    "leszáll (száll) a buszról",
    "szálljon le a buszról",
    "A pályaudvarnál szálljon le a buszról, a parkoló mellett forduljon jobbra!",
    "У вокзала выйдите из автобуса, затем поверните направо рядом с парковкой!"
  ],
  [
    41,
    660,
    "parkoló",
    "parkoló",
    "A pályaudvarnál szálljon le a buszról, a parkoló mellett forduljon jobbra!",
    "У вокзала выйдите из автобуса, затем поверните направо рядом с парковкой!"
  ],
  [
    41,
    251,
    "fordul",
    "forduljon",
    "A pályaudvarnál szálljon le a buszról, a parkoló mellett forduljon jobbra!",
    "У вокзала выйдите из автобуса, затем поверните направо рядом с парковкой!"
  ],
  [
    42,
    221,
    "felszáll (száll) a buszra",
    "szállj fel a buszra",
    "Az állomásnál szállj fel a buszra, és a végállomáson szállj le a buszról!",
    "Сядь в автобус у вокзала и выйди на конечной остановке!"
  ],
  [
    42,
    1086,
    "végállomás",
    "végállomáson",
    "Az állomásnál szállj fel a buszra, és a végállomáson szállj le a buszról!",
    "Сядь в автобус у вокзала и выйди на конечной остановке!"
  ],
  [
    42,
    502,
    "leszáll (száll) a buszról",
    "szállj le a buszról",
    "Az állomásnál szállj fel a buszra, és a végállomáson szállj le a buszról!",
    "Сядь в автобус у вокзала и выйди на конечной остановке!"
  ],
  [
    42,
    472,
    "küld",
    "küldjek",
    "A kollégám azt kérte, hogy küldjek neki üzenetet, ha késik a vonat.",
    "Коллега попросил(а) меня отправить ему/ей сообщение, если поезд опаздывает."
  ],
  [
    42,
    891,
    "üzenet",
    "üzenetet",
    "A kollégám azt kérte, hogy küldjek neki üzenetet, ha késik a vonat.",
    "Коллега попросил(а) меня отправить ему/ей сообщение, если поезд опаздывает."
  ],
  [
    42,
    412,
    "késik",
    "késik",
    "A kollégám azt kérte, hogy küldjek neki üzenetet, ha késik a vonat.",
    "Коллега попросил(а) меня отправить ему/ей сообщение, если поезд опаздывает."
  ],
  [
    43,
    106,
    "diákjegy",
    "diákjegyhez",
    "A diákjegyhez be kell mutatni a diákigazolványt, a többi látogatónak teljes árú jegyet kell vennie.",
    "Для льготного билета нужно предъявить студенческий или ученический билет, остальным посетителям нужно купить билет по полной цене."
  ],
  [
    43,
    105,
    "diákigazolvány",
    "diákigazolványt",
    "A diákjegyhez be kell mutatni a diákigazolványt, a többi látogatónak teljes árú jegyet kell vennie.",
    "Для льготного билета нужно предъявить студенческий или ученический билет, остальным посетителям нужно купить билет по полной цене."
  ],
  [
    43,
    484,
    "látogató",
    "látogatónak",
    "A diákjegyhez be kell mutatni a diákigazolványt, a többi látogatónak teljes árú jegyet kell vennie.",
    "Для льготного билета нужно предъявить студенческий или ученический билет, остальным посетителям нужно купить билет по полной цене."
  ],
  [
    43,
    759,
    "szabad",
    "Szabad",
    "Szabad jegyzetelni, de tilos lefényképezni a ritka könyveket.",
    "Можно делать заметки, но запрещено фотографировать редкие книги."
  ],
  [
    43,
    840,
    "tilos",
    "tilos",
    "Szabad jegyzetelni, de tilos lefényképezni a ritka könyveket.",
    "Можно делать заметки, но запрещено фотографировать редкие книги."
  ],
  [
    43,
    489,
    "lefényképez (fényképez) valamit",
    "lefényképezni",
    "Szabad jegyzetelni, de tilos lefényképezni a ritka könyveket.",
    "Можно делать заметки, но запрещено фотографировать редкие книги."
  ],
  [
    44,
    1066,
    "vásárlói vélemény",
    "vásárlói vélemények",
    "A vásárlói vélemények alapján választok, de a szállítási díjat is ellenőrzöm.",
    "Я выбираю на основе отзывов покупателей, но также проверяю стоимость доставки."
  ],
  [
    44,
    899,
    "választ",
    "választok",
    "A vásárlói vélemények alapján választok, de a szállítási díjat is ellenőrzöm.",
    "Я выбираю на основе отзывов покупателей, но также проверяю стоимость доставки."
  ],
  [
    44,
    1068,
    "szállítási díj",
    "szállítási díjat",
    "A vásárlói vélemények alapján választok, de a szállítási díjat is ellenőrzöm.",
    "Я выбираю на основе отзывов покупателей, но также проверяю стоимость доставки."
  ],
  [
    44,
    1030,
    "banki átutalás",
    "Banki átutalással",
    "Banki átutalással fizetek, de előtte ellenőrzöm a rendelési számot; csak utána indítom az átutalást.",
    "Я плачу банковским переводом, но сначала проверяю номер заказа и лишь затем отправляю перевод."
  ],
  [
    44,
    1070,
    "rendelési szám",
    "rendelési számot",
    "Banki átutalással fizetek, de előtte ellenőrzöm a rendelési számot; csak utána indítom az átutalást.",
    "Я плачу банковским переводом, но сначала проверяю номер заказа и лишь затем отправляю перевод."
  ],
  [
    44,
    1029,
    "átutalást indít",
    "indítom az átutalást",
    "Banki átutalással fizetek, de előtte ellenőrzöm a rendelési számot; csak utána indítom az átutalást.",
    "Я плачу банковским переводом, но сначала проверяю номер заказа и лишь затем отправляю перевод."
  ],
  [
    45,
    1196,
    "egyelőre",
    "Egyelőre",
    "Egyelőre nem tud kijönni a szerelő, mert máshol dolgozik; nálunk még mindig csöpög a csap.",
    "Пока мастер не может приехать, потому что работает в другом месте; у нас всё ещё капает кран."
  ],
  [
    45,
    784,
    "szerelő",
    "szerelő",
    "Egyelőre nem tud kijönni a szerelő, mert máshol dolgozik; nálunk még mindig csöpög a csap.",
    "Пока мастер не может приехать, потому что работает в другом месте; у нас всё ещё капает кран."
  ],
  [
    45,
    1055,
    "csöpög a csap",
    "csöpög a csap",
    "Egyelőre nem tud kijönni a szerelő, mert máshol dolgozik; nálunk még mindig csöpög a csap.",
    "Пока мастер не может приехать, потому что работает в другом месте; у нас всё ещё капает кран."
  ],
  [
    45,
    163,
    "elromlik (romlik)",
    "elromlik",
    "Ha hétfőn elromlik a bojler, előre szólok a szomszédomnak, és szerelőt hívok.",
    "Если в понедельник сломается водонагреватель, я заранее предупрежу соседа и вызову мастера."
  ],
  [
    45,
    1184,
    "előre szól",
    "előre szólok",
    "Ha hétfőn elromlik a bojler, előre szólok a szomszédomnak, és szerelőt hívok.",
    "Если в понедельник сломается водонагреватель, я заранее предупрежу соседа и вызову мастера."
  ],
  [
    45,
    799,
    "szomszéd",
    "szomszédomnak",
    "Ha hétfőn elromlik a bojler, előre szólok a szomszédomnak, és szerelőt hívok.",
    "Если в понедельник сломается водонагреватель, я заранее предупрежу соседа и вызову мастера."
  ],
  [
    45,
    1056,
    "szerelőt hív",
    "szerelőt hívok",
    "Ha hétfőn elromlik a bojler, előre szólok a szomszédomnak, és szerelőt hívok.",
    "Если в понедельник сломается водонагреватель, я заранее предупрежу соседа и вызову мастера."
  ]
];

 assert.equal(reviewedPriorPairs.length,67);
 assert.equal(new Set(reviewedPriorPairs.map(r=>r[1])).size,67);
 for(const [lesson,index,head,form,hu,ru,active] of reviewedPriorPairs){
  assert.equal(base[index][0],head);
  const pairs=active?materials[lesson-1].modelPairs:materials[lesson-1].visiblePairs;
  const pair=pairs.find(r=>r[0]===hu&&r[1]===ru);
  assert(pair&&inText(form,hu),head+' exact existing bilingual pair');
  evidence(index,lesson,active?'reviewed-active-model':'reviewed-existing-context',form,[pair]);
  (byEntry[index].reviewedPriorPairs??=[]).push({lesson,hu,ru,active});
 }
 assert.equal(lateWave.length,79);
 assert.equal(new Set(lateWave.map(r=>r[1])).size,75);
 for(const [lesson,index,head,form,hu,ru] of lateWave){
  assert.equal(base[index][0],head);
  const pair=courses.A2[lesson-1].grammarTable.slice(-2).find(r=>r[0]===hu&&r[1]===ru);
  assert(pair&&inText(form,hu),head+' exact late active model');
  evidence(index,lesson,'reviewed-active-model',form,[pair]);
  (byEntry[index].reviewedActiveWave??=[]).push({lesson,form,hu,ru});
  (byEntry[index].reviewedLateWave??=[]).push({lesson,form,hu,ru});
 }
 const busPrompt=courses.A2[41].composition[1];
 for(const [index,prompt] of [[221,'где сесть в автобус'],[502,'где выйти'],[1086,'до конечной остановки']]){
  const source=byEntry[index].reviewedActiveWave?.find(x=>x.lesson===25);
  assert(source&&busPrompt.includes('Альтернативная проверка памяти')&&busPrompt.includes('прежде чем смотреть на примеры')&&busPrompt.includes(prompt));
  (byEntry[index].laterRecall??=[]).push({earlier:25,later:42,prompt,hu:source.hu,ru:source.ru,beforeExamples:true,sourceKind:'active-wave-model'});
 }
 console.error('PASS: 67 exact previously unconfirmed HU/RU pairs, 79 late active links, 3 bus alternative recall anchors.');

 // Final manual review of earlier clean headword candidates; exact senses remain separate.
 const remainingReviewed=[
  [
    22,
    3,
    "ahol",
    "ahol",
    "Visszament a könyvtárba, ahol a könyvtáros már félretette a pénztárcát.",
    "Она вернулась в библиотеку, где библиотекарь уже отложил кошелёк для неё.",
    false
  ],
  [
    16,
    4,
    "aki",
    "aki",
    "A lakás olyan embernek ideális, aki gyalog vagy busszal közlekedik.",
    "Квартира идеально подходит тому, кто передвигается пешком или на автобусе.",
    false
  ],
  [
    5,
    5,
    "akkor",
    "akkor",
    "Akkor találkozzunk háromkor!",
    "Тогда встретимся в три!",
    true
  ],
  [
    22,
    16,
    "amikor",
    "amikor",
    "Amikor észrevettem, hogy hiányzik a szatyrom, visszamentem.",
    "Когда я заметил(а), что моей сумки нет, вернулся(-лась) обратно.",
    true
  ],
  [
    8,
    28,
    "azért",
    "azért",
    "Azért írok, mert csöpög a csap.",
    "Я пишу, потому что кран капает.",
    true
  ],
  [
    22,
    46,
    "benne",
    "benne",
    "Nem volt benne készpénz, csak egy zsebkendő.",
    "В ней не было наличных, только носовой платок.",
    true
  ],
  [
    16,
    118,
    "dolog",
    "dolog",
    "Egyetlen dolog hiányzik neki: szeretné, ha lenne a közelben egy uszoda is.",
    "Ей не хватает только одного: она хотела бы, чтобы поблизости был и бассейн.",
    false
  ],
  [
    26,
    130,
    "egész",
    "egész",
    "Programozóként egész nap számítógép előtt dolgozom.",
    "Я работаю программистом и весь день провожу за компьютером.",
    true
  ],
  [
    2,
    132,
    "egészséges",
    "egészséges",
    "Fontos az egészséges életmód.",
    "Здоровый образ жизни важен.",
    false
  ],
  [
    27,
    135,
    "egyik",
    "egyik",
    "Az egyik unokatestvére messziről utazik, ezért csak szombaton jön.",
    "Один из её двоюродных братьев или сестёр едет издалека, поэтому приедет только в субботу.",
    false
  ],
  [
    6,
    206,
    "fél",
    "fél",
    "Kérek egy kiló szőlőt és fél kiló málnát.",
    "Мне, пожалуйста, килограмм винограда и полкило малины.",
    true
  ],
  [
    15,
    317,
    "haza",
    "haza",
    "Ma azonban később megyek haza, mert találkozom egy barátommal.",
    "Но сегодня я вернусь домой позже, потому что встречаюсь с другом.",
    true
  ],
  [
    12,
    340,
    "hoz",
    "hoz",
    "Az eladó hoz egy ugyanilyen kabátot negyvenkettes méretben.",
    "Продавец приносит такое же пальто сорок второго размера.",
    false
  ],
  [
    27,
    341,
    "hozzá",
    "hozzá",
    "Az unokái már péntek este megérkeznek hozzá.",
    "Её внуки приедут к ней уже в пятницу вечером.",
    false
  ],
  [
    7,
    358,
    "így",
    "így",
    "A következő vonat csak fél óra múlva indul, így még van ideje.",
    "Следующий поезд отправляется только через полчаса, так что у него ещё есть время.",
    false
  ],
  [
    17,
    359,
    "ilyen",
    "ilyen",
    "Katja örült a meghívásnak, mert még soha nem volt ilyen programon Magyarországon.",
    "Катя обрадовалась приглашению, потому что ещё ни разу не была на таком мероприятии в Венгрии.",
    false
  ],
  [
    33,
    372,
    "ismerős",
    "ismerős",
    "Múlt pénteken, amikor hazafelé mentem a munkából, a buszmegállóban megláttam egy ismerős arcot.",
    "В прошлую пятницу, когда я возвращался/возвращалась домой с работы, на автобусной остановке я увидел(а) знакомое лицо.",
    false
  ],
  [
    28,
    386,
    "jövőre",
    "jövőre",
    "Jövőre is szeretnénk együtt kirándulni.",
    "В следующем году тоже хотим вместе отправиться на прогулку.",
    false
  ],
  [
    44,
    389,
    "kap",
    "kap",
    "E-mailben kap egy rendelési számot, és visszaigazolják a rendelést.",
    "По электронной почте он получает номер заказа, и заказ подтверждают.",
    false
  ],
  [
    15,
    399,
    "kel",
    "kel",
    "Makszim reggel fél hétkor kel.",
    "Максим встаёт в половине седьмого утра.",
    false
  ],
  [
    27,
    400,
    "kellemes",
    "kellemes",
    "Olga örül, hogy ilyen kellemes napot tölthetett a szeretteivel.",
    "Ольга рада, что смогла так приятно провести день с близкими.",
    false
  ],
  [
    21,
    417,
    "kevés",
    "kevés",
    "Most kevés szabadidőm van.",
    "Сейчас у меня мало свободного времени.",
    true
  ],
  [
    20,
    465,
    "közben",
    "közben",
    "Viktor örül az új telefonjának, de elhatározta, hogy vacsora közben nem fogja használni.",
    "Виктор рад новому телефону, но решил не пользоваться им за ужином.",
    false
  ],
  [
    33,
    466,
    "közben",
    "közben",
    "Andrej közben sokat tanult magyarul, de még nehezen érti a gyors beszédet.",
    "Андрей за это время много занимался венгерским, но пока с трудом понимает быструю речь.",
    false
  ],
  [
    14,
    501,
    "lesz",
    "lesz",
    "Délben fél óra ebédszünetünk lesz.",
    "В полдень у нас будет получасовой обеденный перерыв.",
    false
  ],
  [
    20,
    519,
    "majd",
    "majd",
    "Töltsd le a fájlt, majd csatold a mellékletet!",
    "Скачай файл, затем прикрепи вложение!",
    true
  ],
  [
    10,
    536,
    "meg",
    "meg",
    "Akkor nézze meg ezt a másikat!",
    "Тогда посмотрите на другую сумку!",
    true
  ],
  [
    20,
    606,
    "ne",
    "ne",
    "Ne kapcsold ki!",
    "Не выключай!",
    true
  ],
  [
    16,
    633,
    "olyan",
    "olyan",
    "A lakás olyan embernek ideális, aki gyalog vagy busszal közlekedik.",
    "Квартира идеально подходит тому, кто передвигается пешком или на автобусе.",
    false
  ],
  [
    22,
    669,
    "pillanat",
    "pillanat",
    "Egy pillanat!",
    "Одну минуту!",
    false
  ],
  [
    26,
    676,
    "pontos",
    "pontos",
    "A hirdetés szerint fontos a pontos munkavégzés és az alapfokú magyar nyelvtudás.",
    "В объявлении сказано, что важны аккуратность в работе и базовое знание венгерского.",
    false
  ],
  [
    18,
    729,
    "sem",
    "sem",
    "Hazafelé felhívta a munkahelyét, és jelezte, hogy másnap sem tud dolgozni.",
    "По дороге домой она позвонила на работу и предупредила, что и на следующий день не сможет выйти.",
    false
  ],
  [
    23,
    832,
    "természetesen",
    "természetesen",
    "Természetesen.",
    "Конечно.",
    false
  ],
  [
    14,
    852,
    "tőled",
    "tőled",
    "Köszönöm, nagyon kedves tőled.",
    "Спасибо, очень мило с твоей стороны.",
    false
  ],
  [
    18,
    897,
    "valamilyen",
    "valamilyen",
    "A rendelőben az orvos megvizsgálta, és megkérdezte, szed-e valamilyen gyógyszert, illetve allergiás-e valamire.",
    "В поликлинике врач осмотрел её и спросил, принимает ли она какие-либо лекарства и есть ли у неё аллергия на что-либо.",
    false
  ],
  [
    15,
    914,
    "vele",
    "vele",
    "A barátja csütörtök délután négykor szeretne találkozni vele.",
    "Её друг хочет встретиться с ней в четверг в четыре часа дня.",
    false
  ],
  [
    25,
    937,
    "vissza",
    "vissza",
    "Oda-vissza jegyet veszek.",
    "Я покупаю билет туда и обратно.",
    false
  ]
];
 const contrastModels=[
  [
    16,
    7,
    "alatt",
    "alatt",
    "Az erkély alatt van a parkoló; a ház körül fák állnak.",
    "Под балконом находится парковка; вокруг дома стоят деревья."
  ],
  [
    16,
    462,
    "körül",
    "körül",
    "Az erkély alatt van a parkoló; a ház körül fák állnak.",
    "Под балконом находится парковка; вокруг дома стоят деревья."
  ],
  [
    16,
    10,
    "áll",
    "állnak",
    "Az erkély alatt van a parkoló; a ház körül fák állnak.",
    "Под балконом находится парковка; вокруг дома стоят деревья."
  ],
  [
    16,
    660,
    "parkoló",
    "parkoló",
    "Az erkély alatt van a parkoló; a ház körül fák állnak.",
    "Под балконом находится парковка; вокруг дома стоят деревья."
  ],
  [
    29,
    582,
    "Mivel?",
    "Mivel",
    "Mivel eszi a rántott húst? Késsel és villával. Még egy villát kérek.",
    "Чем вы едите отбивную в панировке? Ножом и вилкой. Мне ещё одну вилку, пожалуйста."
  ],
  [
    29,
    537,
    "még",
    "Még egy",
    "Mivel eszi a rántott húst? Késsel és villával. Még egy villát kérek.",
    "Чем вы едите отбивную в панировке? Ножом и вилкой. Мне ещё одну вилку, пожалуйста."
  ],
  [
    29,
    930,
    "villa",
    "villával",
    "Mivel eszi a rántott húst? Késsel és villával. Még egy villát kérek.",
    "Чем вы едите отбивную в панировке? Ножом и вилкой. Мне ещё одну вилку, пожалуйста."
  ],
  [
    29,
    696,
    "rántott hús",
    "rántott húst",
    "Mivel eszi a rántott húst? Késsel és villával. Még egy villát kérek.",
    "Чем вы едите отбивную в панировке? Ножом и вилкой. Мне ещё одну вилку, пожалуйста."
  ],
  [
    31,
    130,
    "egész",
    "Egész télen",
    "Egész télen vastag kabátot hordok, de ez a kabát már túl kicsi.",
    "Всю зиму я ношу толстое пальто, но это пальто уже слишком мало."
  ],
  [
    31,
    337,
    "hord",
    "hordok",
    "Egész télen vastag kabátot hordok, de ez a kabát már túl kicsi.",
    "Всю зиму я ношу толстое пальто, но это пальто уже слишком мало."
  ],
  [
    31,
    907,
    "vastag",
    "vastag",
    "Egész télen vastag kabátot hordok, de ez a kabát már túl kicsi.",
    "Всю зиму я ношу толстое пальто, но это пальто уже слишком мало."
  ],
  [
    31,
    857,
    "túl",
    "túl",
    "Egész télen vastag kabátot hordok, de ez a kabát már túl kicsi.",
    "Всю зиму я ношу толстое пальто, но это пальто уже слишком мало."
  ],
  [
    34,
    131,
    "egész",
    "egész jól",
    "Már egész jól beszélek magyarul, de még mindig nehezen értem a gyors beszédet.",
    "Я уже довольно хорошо говорю по-венгерски, но всё ещё с трудом понимаю быструю речь."
  ],
  [
    34,
    538,
    "még",
    "még mindig",
    "Már egész jól beszélek magyarul, de még mindig nehezen értem a gyors beszédet.",
    "Я уже довольно хорошо говорю по-венгерски, но всё ещё с трудом понимаю быструю речь."
  ],
  [
    34,
    1198,
    "még mindig",
    "még mindig",
    "Már egész jól beszélek magyarul, de még mindig nehezen értem a gyors beszédet.",
    "Я уже довольно хорошо говорю по-венгерски, но всё ещё с трудом понимаю быструю речь."
  ],
  [
    37,
    205,
    "fel",
    "fel",
    "Vidd fel a dobozokat az emeletre, a széket pedig hozd le a földszintre!",
    "Отнеси коробки наверх, на этаж выше, а стул принеси вниз, на первый этаж (на уровне земли)."
  ],
  [
    37,
    487,
    "le",
    "le",
    "Vidd fel a dobozokat az emeletre, a széket pedig hozd le a földszintre!",
    "Отнеси коробки наверх, на этаж выше, а стул принеси вниз, на первый этаж (на уровне земли)."
  ],
  [
    37,
    935,
    "visz",
    "Vidd",
    "Vidd fel a dobozokat az emeletre, a széket pedig hozd le a földszintre!",
    "Отнеси коробки наверх, на этаж выше, а стул принеси вниз, на первый этаж (на уровне земли)."
  ],
  [
    37,
    340,
    "hoz",
    "hozd",
    "Vidd fel a dobozokat az emeletre, a széket pedig hozd le a földszintre!",
    "Отнеси коробки наверх, на этаж выше, а стул принеси вниз, на первый этаж (на уровне земли)."
  ],
  [
    37,
    257,
    "földszint",
    "földszintre",
    "Vidd fel a dobozokat az emeletre, a széket pedig hozd le a földszintre!",
    "Отнеси коробки наверх, на этаж выше, а стул принеси вниз, на первый этаж (на уровне земли)."
  ],
  [
    37,
    144,
    "el",
    "el",
    "Vidd el a régi széket, az új széket pedig hozd be a szobába!",
    "Унеси старый стул, а новый стул принеси в комнату!"
  ],
  [
    37,
    38,
    "be",
    "be",
    "Vidd el a régi széket, az új széket pedig hozd be a szobába!",
    "Унеси старый стул, а новый стул принеси в комнату!"
  ],
  [
    37,
    340,
    "hoz",
    "hozd",
    "Vidd el a régi széket, az új széket pedig hozd be a szobába!",
    "Унеси старый стул, а новый стул принеси в комнату!"
  ],
  [
    37,
    935,
    "visz",
    "Vidd",
    "Vidd el a régi széket, az új széket pedig hozd be a szobába!",
    "Унеси старый стул, а новый стул принеси в комнату!"
  ],
  [
    38,
    161,
    "előadás",
    "előadás",
    "A tanfolyamon az előadás alatt jegyzetelünk, utána pedig kérdéseket teszünk fel.",
    "На курсах во время лекции мы делаем заметки, а после задаём вопросы."
  ],
  [
    38,
    814,
    "tanfolyam",
    "tanfolyamon",
    "A tanfolyamon az előadás alatt jegyzetelünk, utána pedig kérdéseket teszünk fel.",
    "На курсах во время лекции мы делаем заметки, а после задаём вопросы."
  ],
  [
    39,
    535,
    "meg",
    "meg",
    "A testvéremnek könyvet veszek, anyukámnak meg virágot.",
    "Брату или сестре я куплю книгу, а маме — цветы."
  ],
  [
    41,
    22,
    "át",
    "át",
    "A zebrán menj át az úton, aztán erre fordulj!",
    "Перейди дорогу по пешеходному переходу, потом поверни в эту сторону!"
  ],
  [
    41,
    179,
    "erre",
    "erre",
    "A zebrán menj át az úton, aztán erre fordulj!",
    "Перейди дорогу по пешеходному переходу, потом поверни в эту сторону!"
  ],
  [
    41,
    880,
    "út",
    "úton",
    "A zebrán menj át az úton, aztán erre fordulj!",
    "Перейди дорогу по пешеходному переходу, потом поверни в эту сторону!"
  ],
  [
    41,
    251,
    "fordul",
    "fordulj",
    "A zebrán menj át az úton, aztán erre fordulj!",
    "Перейди дорогу по пешеходному переходу, потом поверни в эту сторону!"
  ]
];
 const transferPromptLinks=[
  [
    1162,
    14,
    13,
    "дать обратную связь"
  ],
  [
    1163,
    14,
    13,
    "исправите ошибки"
  ],
  [
    1053,
    15,
    8,
    "отключали электричество"
  ],
  [
    978,
    15,
    8,
    "работает исправно"
  ],
  [
    964,
    27,
    9,
    "особенное блюдо"
  ],
  [
    104,
    27,
    9,
    "десерт"
  ],
  [
    973,
    28,
    7,
    "прямой рейс"
  ],
  [
    1081,
    28,
    7,
    "опоздали на"
  ],
  [
    965,
    30,
    16,
    "квартиру в аренду"
  ],
  [
    969,
    30,
    16,
    "сколько стоит аренда"
  ],
  [
    970,
    30,
    16,
    "коммунальные платежи"
  ]
];

 assert.equal(remainingReviewed.length,37);
 for(const [lesson,index,head,form,hu,ru,active] of remainingReviewed){
  assert.equal(base[index][0],head);
  const pairs=active?materials[lesson-1].modelPairs:materials[lesson-1].visiblePairs;
  const pair=pairs.find(r=>r[0]===hu&&r[1]===ru);
  assert(pair&&inText(form,hu),head+' reviewed contextual sense');
  evidence(index,lesson,active?'reviewed-active-model':'reviewed-existing-context',form,[pair]);
  (byEntry[index].reviewedPriorPairs??=[]).push({lesson,hu,ru,active});
  (byEntry[index].reviewedRemainingPairs??=[]).push({lesson,hu,ru,active});
 }
 assert.equal(contrastModels.length,31);
 assert.equal(new Set(contrastModels.map(r=>r[1])).size,29);
 for(const [lesson,index,head,form,hu,ru] of contrastModels){
  assert.equal(base[index][0],head);
  const pair=courses.A2[lesson-1].grammarTable.find(r=>r[0]===hu&&r[1]===ru);
  assert(pair&&inText(form,hu),head+' exact contrastive model');
  evidence(index,lesson,'reviewed-active-model',form,[pair]);
  (byEntry[index].reviewedActiveWave??=[]).push({lesson,form,hu,ru});
  (byEntry[index].reviewedContrastWave??=[]).push({lesson,form,hu,ru});
 }
 assert.equal(transferPromptLinks.length,11);
 for(const [index,later,earlier,prompt] of transferPromptLinks){
  const source=byEntry[index].senseEvidence?.find(x=>x.kind==='reviewed-active-model'&&x.lesson===earlier);
  const target=courses.A2[later-1].composition[1];
  assert(source&&earlier<later&&target.includes('Короткая проверка памяти')&&target.includes('прежде чем смотреть на примеры')&&target.includes(prompt),byEntry[index].head+' earlier model and later prompt');
  (byEntry[index].laterRecall??=[]).push({earlier,later,prompt,hu:source.hu,ru:source.ru,beforeExamples:true,sourceKind:'reviewed-context-transfer'});
 }
 // Do not count duplicate dictionary rows with equivalent senses, or unrelated headword hits.
 for(const index of [142,147,316,524,62,384,686]){
  assert(!byEntry[index].senseEvidence?.length,byEntry[index].head+' unverified or duplicate sense');
 }
 // Explicit contrasts must retain their own meanings and examples (rather than a token-only hit).
 for(const [a,b] of [[130,131],[465,466],[535,536],[537,538]]){
  assert(byEntry[a].senseEvidence?.length&&byEntry[b].senseEvidence?.length);
  assert(!byEntry[a].senseEvidence.some(x=>byEntry[b].senseEvidence.some(y=>x.hu===y.hu&&x.ru===y.ru)));
 }
 console.error('PASS: 37 reviewed existing pairs, 31 exact contrastive links, 11 later voluntary transfer prompts; duplicate/homonym guards.');

 // Inflection discovery is only a lead; these exact bilingual pairs and forms were manually validated.
 const reviewedInflectionPairs=[
  [
    33,
    20,
    "arc",
    "arcot",
    "Múlt pénteken, amikor hazafelé mentem a munkából, a buszmegállóban megláttam egy ismerős arcot.",
    "В прошлую пятницу, когда я возвращался/возвращалась домой с работы, на автобусной остановке я увидел(а) знакомое лицо.",
    false
  ],
  [
    20,
    42,
    "bekapcsol (kapcsol) valamit",
    "Kapcsold be",
    "Kapcsold be a telefont!",
    "Включи телефон!",
    true
  ],
  [
    23,
    44,
    "bemegy (megy)",
    "bemegy",
    "Hazafelé még bemegy egy kis üzletbe, mert otthon elfogyott a tej.",
    "По дороге домой она ещё заходит в маленький магазин, потому что дома закончилось молоко.",
    false
  ],
  [
    14,
    45,
    "bemutat (mutat) valakit",
    "Bemutatom",
    "Bemutatom az új kollégát a többieknek.",
    "Я представлю нового коллегу остальным.",
    true
  ],
  [
    33,
    86,
    "cserél",
    "cseréltünk",
    "Telefonszámot cseréltünk, aztán hazamentem.",
    "Обменялись номерами телефонов, затем я отправился/отправилась домой.",
    false
  ],
  [
    23,
    100,
    "darab",
    "darabot",
    "Két darabot kérek.",
    "Две штуки, пожалуйста.",
    false
  ],
  [
    20,
    197,
    "fájl",
    "fájlt",
    "Töltsd le a fájlt, majd csatold a mellékletet!",
    "Скачай файл, затем прикрепи вложение!",
    true
  ],
  [
    37,
    198,
    "fal",
    "falhoz",
    "Pavel a falhoz tolja a szekrényt.",
    "Павел придвигает шкаф к стене.",
    false
  ],
  [
    42,
    213,
    "felír valamit (ír)",
    "felírja",
    "A kolléga felírja a telefonszámát.",
    "Коллега записывает его номер телефона.",
    false
  ],
  [
    17,
    302,
    "hallgat",
    "hallgatni",
    "Szeretek zenét hallgatni.",
    "Я люблю слушать музыку.",
    true
  ],
  [
    15,
    322,
    "házimunka",
    "házimunkát",
    "Munka után házimunkát szoktam végezni.",
    "После работы я обычно занимаюсь домашними делами.",
    true
  ],
  [
    25,
    327,
    "helyzet (Mi a helyzet?)",
    "helyzetben",
    "Mindketten örülnek, hogy az utazás alatt több helyzetben is magyarul tudtak beszélni.",
    "Оба рады, что во время поездки смогли поговорить по-венгерски в нескольких ситуациях.",
    false
  ],
  [
    24,
    329,
    "híd",
    "hídnál",
    "Tízkor találkozzunk a hídnál!",
    "Давай встретимся в десять у моста!",
    true
  ],
  [
    19,
    330,
    "hír",
    "hírnek",
    "Örülök a jó hírnek.",
    "Я рад(а) хорошей новости.",
    true
  ],
  [
    45,
    332,
    "hív",
    "hívunk",
    "A szomszédommal szerelőt hívunk, mert elromlott a csap.",
    "Мы с соседом вызываем мастера, потому что сломался кран.",
    true
  ],
  [
    21,
    384,
    "jövő",
    "jövőben",
    "A jövőben szeretnék munkahelyet váltani.",
    "В будущем я хотел(а) бы сменить место работы.",
    true
  ],
  [
    23,
    391,
    "kártya",
    "Kártyával",
    "Kártyával fizetek.",
    "Я плачу картой.",
    true
  ],
  [
    14,
    395,
    "kávézik",
    "kávéztak",
    "Ebédidőben együtt kávéztak.",
    "В обеденный перерыв они вместе выпили кофе.",
    false
  ],
  [
    22,
    396,
    "kávézó",
    "kávézót",
    "Nem hívtam fel a kávézót.",
    "Я не позвонил(а) в кафе.",
    true
  ],
  [
    43,
    403,
    "kép",
    "képeket",
    "Liza betartja a szabályokat, és megnézi a képeket.",
    "Лиза соблюдает правила и рассматривает картины.",
    false
  ],
  [
    6,
    410,
    "kerül valamennyibe",
    "Mennyibe kerül",
    "Mennyibe kerül egy kiló körte?",
    "Сколько стоит килограмм груш?",
    true
  ],
  [
    31,
    422,
    "kicserél (cserél)",
    "kicserélhetem",
    "Fizetés előtt megkérdeztem, hogy kicserélhetem-e a kabátot, ha mégsem tetszik.",
    "Перед оплатой спросил(а), можно ли обменять пальто, если оно всё-таки мне не понравится.",
    false
  ],
  [
    20,
    427,
    "kikapcsol (kapcsol)",
    "kapcsold ki",
    "Ne kapcsold ki!",
    "Не выключай!",
    true
  ],
  [
    30,
    428,
    "kilométer",
    "kilométerre",
    "Azonban a legközelebbi nagyobb üzlet tíz kilométerre van, és ritkábban jár a busz.",
    "Однако ближайший крупный магазин находится в десяти километрах, и автобус ходит реже.",
    false
  ],
  [
    17,
    432,
    "kinyit (nyit)",
    "nyitják ki",
    "A bejáratot délután ötkor nyitják ki, a zene hatkor kezdődik.",
    "Вход открывают в пять часов дня, музыка начинается в шесть.",
    false
  ],
  [
    45,
    541,
    "megbeszél valamit (beszél)",
    "Megbeszéljük",
    "Megbeszéljük egymással.",
    "Мы обсуждаем это друг с другом.",
    true
  ],
  [
    23,
    550,
    "megkóstol (kóstol)",
    "Megkóstolom",
    "Megkóstolom a sajtot.",
    "Я попробую сыр.",
    false
  ],
  [
    7,
    555,
    "megnéz (néz) valamit",
    "Megnézem",
    "Megnézem a menetrendet a kijelzőn.",
    "Я посмотрю расписание на табло.",
    true
  ],
  [
    37,
    603,
    "nappali",
    "nappaliban",
    "A nappaliban még nincs minden a helyén.",
    "В гостиной ещё не всё на своих местах.",
    false
  ],
  [
    11,
    697,
    "recept",
    "Receptre",
    "Receptre kapható? Hol olvashatok a gyógyszer adagolásáról?",
    "Оно отпускается по рецепту? Где можно прочитать о дозировке лекарства?",
    true
  ],
  [
    28,
    710,
    "rétes",
    "rétest",
    "Hazafelé megálltunk egy kis faluban, ahol finom rétest ettünk.",
    "По дороге домой остановились в маленькой деревне, где съели вкусный штрудель.",
    false
  ],
  [
    40,
    733,
    "síel",
    "síelni",
    "Tudok úszni, de nem tudok síelni.",
    "Я умею плавать, но не умею кататься на лыжах.",
    true
  ],
  [
    14,
    760,
    "szabadság",
    "szabadságot",
    "Múlt héten túlóráztam, holnap szabadságot kérek.",
    "На прошлой неделе я работал(а) сверхурочно, завтра попрошу отпуск.",
    true
  ],
  [
    31,
    900,
    "váll",
    "vállamnál",
    "Felpróbáltam, de túl szűk volt a vállamnál.",
    "Я примерил(а) его, но оно оказалось слишком тесным в плечах.",
    false
  ],
  [
    18,
    1019,
    "igazolást kér",
    "orvosi igazolást kérni",
    "Szeretnék orvosi igazolást kérni a betegszabadsághoz.",
    "Я хотел(а) бы попросить справку от врача для больничного.",
    true
  ],
  [
    42,
    1024,
    "ügyintéző",
    "ügyintézőt",
    "Judit azt mondta, hogy délután felhívja az ügyintézőt.",
    "Юдит сказала, что днём позвонит сотруднику учреждения.",
    true
  ],
  [
    36,
    1190,
    "valószínűleg holnap",
    "holnap valószínűleg",
    "A szeles idő miatt elhalasztjuk a biciklizést; holnap valószínűleg jobb idő lesz.",
    "Из-за ветреной погоды мы отложим велопрогулку; завтра, вероятно, погода будет лучше.",
    true
  ],
  [
    18,
    159,
    "elmond (mond)",
    "elmondom",
    "Leírom a tüneteket, és elmondom, mennyi a testhőmérsékletem.",
    "Я опишу симптомы и скажу, какая у меня температура тела.",
    true
  ],
  [
    37,
    165,
    "elvisz (visz) valamit",
    "Elviszem",
    "Elviszem a széket az ablaktól.",
    "Я убираю стул от окна.",
    true
  ],
  [
    17,
    167,
    "énekel",
    "énekelt",
    "A zenekar vidám dalokat játszott, és a közönség is együtt énekelt.",
    "Музыкальная группа играла весёлые песни, а публика подпевала.",
    false
  ],
  [
    22,
    278,
    "gondol valamire / valamit",
    "Erre a táskára gondol",
    "Erre a táskára gondol?",
    "Вы имеете в виду эту сумку?",
    false
  ],
  [
    23,
    298,
    "hagyma",
    "hagymát",
    "Három fej hagymát is kérek.",
    "И ещё три луковицы, пожалуйста.",
    true
  ],
  [
    17,
    378,
    "játszik",
    "játszott",
    "A zenekar vidám dalokat játszott, és a közönség is együtt énekelt.",
    "Музыкальная группа играла весёлые песни, а публика подпевала.",
    false
  ],
  [
    17,
    397,
    "kedv",
    "kedved",
    "Van kedved szombaton koncertre menni?",
    "Хочешь сходить на концерт в субботу?",
    true
  ],
  [
    14,
    418,
    "kezd valamit, valamit csinálni",
    "kezdek",
    "A munkarendem rugalmas: néha később kezdek.",
    "У меня гибкий график работы: иногда я начинаю позже.",
    true
  ],
  [
    23,
    424,
    "kifli",
    "kiflit",
    "Ezután a pékségben vesz egy kenyeret és hat kiflit.",
    "Затем в пекарне она покупает буханку хлеба и шесть рогаликов.",
    false
  ],
  [
    21,
    504,
    "leül (ül)",
    "leülnek",
    "Egy vasárnap leülnek, és beszélgetnek a terveikről.",
    "Однажды в воскресенье они садятся и разговаривают о своих планах.",
    false
  ],
  [
    24,
    525,
    "marad",
    "maradunk",
    "Ha esik az eső, otthon maradunk.",
    "Если пойдёт дождь, останемся дома.",
    true
  ],
  [
    42,
    553,
    "megmond (mond) valamit",
    "Megmondaná",
    "Megmondaná neki, hogy kerestem?",
    "Не могли бы Вы передать, что я звонил(а)?",
    true
  ],
  [
    43,
    831,
    "terem",
    "teremben",
    "A teremben szabad fényképezni, de vaku nélkül.",
    "В зале можно фотографировать, но без вспышки.",
    false
  ]
];
 const newInflectionModels=[
  [
    5,
    903,
    "városháza",
    "városházán",
    "A városházán kérelmet adok be; előtte kitöltök egy nyomtatványt.",
    "В мэрии я подам заявление; перед этим заполню бланк."
  ],
  [
    5,
    1018,
    "kérelmet bead",
    "kérelmet adok be",
    "A városházán kérelmet adok be; előtte kitöltök egy nyomtatványt.",
    "В мэрии я подам заявление; перед этим заполню бланк."
  ],
  [
    5,
    436,
    "kitölt (tölt) valamit",
    "kitöltök",
    "A városházán kérelmet adok be; előtte kitöltök egy nyomtatványt.",
    "В мэрии я подам заявление; перед этим заполню бланк."
  ],
  [
    5,
    1024,
    "ügyintéző",
    "ügyintéző",
    "Az ügyintéző azt kéri, hogy mutassam be a hiányzó dokumentumot, és írjam alá a nyomtatványt.",
    "Сотрудник учреждения просит предъявить недостающий документ и подписать бланк."
  ],
  [
    5,
    1020,
    "dokumentumot bemutat",
    "mutassam be a hiányzó dokumentumot",
    "Az ügyintéző azt kéri, hogy mutassam be a hiányzó dokumentumot, és írjam alá a nyomtatványt.",
    "Сотрудник учреждения просит предъявить недостающий документ и подписать бланк."
  ],
  [
    5,
    1023,
    "hiányzó dokumentum",
    "hiányzó dokumentumot",
    "Az ügyintéző azt kéri, hogy mutassam be a hiányzó dokumentumot, és írjam alá a nyomtatványt.",
    "Сотрудник учреждения просит предъявить недостающий документ и подписать бланк."
  ],
  [
    5,
    1022,
    "aláír egy nyomtatványt",
    "írjam alá a nyomtatványt",
    "Az ügyintéző azt kéri, hogy mutassam be a hiányzó dokumentumot, és írjam alá a nyomtatványt.",
    "Сотрудник учреждения просит предъявить недостающий документ и подписать бланк."
  ],
  [
    7,
    62,
    "biztos",
    "Biztos",
    "Biztos késik a busz, mert már tíz perce várunk.",
    "Автобус наверняка опаздывает, ведь мы ждём уже десять минут."
  ],
  [
    7,
    412,
    "késik",
    "késik",
    "Biztos késik a busz, mert már tíz perce várunk.",
    "Автобус наверняка опаздывает, ведь мы ждём уже десять минут."
  ],
  [
    20,
    622,
    "nyomtató",
    "nyomtató",
    "A nyomtató nem működik. Kikapcsolom, majd újra bekapcsolom, mert szeretnék nyomtatni.",
    "Принтер не работает. Я выключу его, затем снова включу, потому что хочу распечатать кое-что."
  ],
  [
    20,
    427,
    "kikapcsol (kapcsol)",
    "Kikapcsolom",
    "A nyomtató nem működik. Kikapcsolom, majd újra bekapcsolom, mert szeretnék nyomtatni.",
    "Принтер не работает. Я выключу его, затем снова включу, потому что хочу распечатать кое-что."
  ],
  [
    20,
    42,
    "bekapcsol (kapcsol) valamit",
    "bekapcsolom",
    "A nyomtató nem működik. Kikapcsolom, majd újra bekapcsolom, mert szeretnék nyomtatni.",
    "Принтер не работает. Я выключу его, затем снова включу, потому что хочу распечатать кое-что."
  ],
  [
    20,
    621,
    "nyomtat",
    "nyomtatni",
    "A nyomtató nem működik. Kikapcsolom, majd újra bekapcsolom, mert szeretnék nyomtatni.",
    "Принтер не работает. Я выключу его, затем снова включу, потому что хочу распечатать кое-что."
  ],
  [
    31,
    1173,
    "egyik sem",
    "egyik sem",
    "A két kabát közül egyik sem kényelmes; a két pulóver közül mindkettő megfelel.",
    "Ни одно из двух пальто не сидит удобно, а оба свитера подходят."
  ],
  [
    31,
    1174,
    "mindkettő megfelel",
    "mindkettő megfelel",
    "A két kabát közül egyik sem kényelmes; a két pulóver közül mindkettő megfelel.",
    "Ни одно из двух пальто не сидит удобно, а оба свитера подходят."
  ],
  [
    31,
    401,
    "kényelmes",
    "kényelmes",
    "A két kabát közül egyik sem kényelmes; a két pulóver közül mindkettő megfelel.",
    "Ни одно из двух пальто не сидит удобно, а оба свитера подходят."
  ],
  [
    31,
    689,
    "pulóver",
    "pulóver",
    "A két kabát közül egyik sem kényelmes; a két pulóver közül mindkettő megfelel.",
    "Ни одно из двух пальто не сидит удобно, а оба свитера подходят."
  ],
  [
    37,
    603,
    "nappali",
    "nappaliban",
    "A nappaliban a falhoz teszem a porszívót. A dobozokat a polcra rakom.",
    "В гостиной я поставлю пылесос к стене. Коробки положу на полку."
  ],
  [
    37,
    198,
    "fal",
    "falhoz",
    "A nappaliban a falhoz teszem a porszívót. A dobozokat a polcra rakom.",
    "В гостиной я поставлю пылесос к стене. Коробки положу на полку."
  ],
  [
    37,
    678,
    "porszívó",
    "porszívót",
    "A nappaliban a falhoz teszem a porszívót. A dobozokat a polcra rakom.",
    "В гостиной я поставлю пылесос к стене. Коробки положу на полку."
  ],
  [
    37,
    695,
    "rak",
    "rakom",
    "A nappaliban a falhoz teszem a porszívót. A dobozokat a polcra rakom.",
    "В гостиной я поставлю пылесос к стене. Коробки положу на полку."
  ],
  [
    37,
    675,
    "polc",
    "polcra",
    "A nappaliban a falhoz teszem a porszívót. A dobozokat a polcra rakom.",
    "В гостиной я поставлю пылесос к стене. Коробки положу на полку."
  ],
  [
    38,
    213,
    "felír valamit (ír)",
    "felírja",
    "A tanár felírja a táblára a házi feladatot; én otthon lefordítom a mondatokat.",
    "Преподаватель записывает домашнее задание на доске; дома я переведу предложения."
  ],
  [
    38,
    320,
    "házi feladat",
    "házi feladatot",
    "A tanár felírja a táblára a házi feladatot; én otthon lefordítom a mondatokat.",
    "Преподаватель записывает домашнее задание на доске; дома я переведу предложения."
  ],
  [
    38,
    491,
    "lefordít (fordít) valamit",
    "lefordítom",
    "A tanár felírja a táblára a házi feladatot; én otthon lefordítom a mondatokat.",
    "Преподаватель записывает домашнее задание на доске; дома я переведу предложения."
  ],
  [
    42,
    686,
    "próbál",
    "Próbálok",
    "Próbálok telefonon időpontot kérni, de nem hallom jól az ügyintézőt. Megkérhetem, hogy lassabban beszéljen?",
    "Пытаюсь записаться на приём по телефону, но плохо слышу сотрудника. Могу попросить его говорить медленнее?"
  ],
  [
    42,
    1024,
    "ügyintéző",
    "ügyintézőt",
    "Próbálok telefonon időpontot kérni, de nem hallom jól az ügyintézőt. Megkérhetem, hogy lassabban beszéljen?",
    "Пытаюсь записаться на приём по телефону, но плохо слышу сотрудника. Могу попросить его говорить медленнее?"
  ],
  [
    42,
    1179,
    "nem hall jól",
    "nem hallom jól",
    "Próbálok telefonon időpontot kérni, de nem hallom jól az ügyintézőt. Megkérhetem, hogy lassabban beszéljen?",
    "Пытаюсь записаться на приём по телефону, но плохо слышу сотрудника. Могу попросить его говорить медленнее?"
  ],
  [
    42,
    1178,
    "lassabban beszél",
    "lassabban beszéljen",
    "Próbálok telefonon időpontot kérni, de nem hallom jól az ügyintézőt. Megkérhetem, hogy lassabban beszéljen?",
    "Пытаюсь записаться на приём по телефону, но плохо слышу сотрудника. Могу попросить его говорить медленнее?"
  ],
  [
    44,
    1033,
    "lejár a kártya",
    "Lejár a kártyám",
    "Lejár a kártyám, ezért az online rendelést banki átutalással fizetem ki.",
    "Срок действия моей карты истекает, поэтому я оплачу онлайн-заказ банковским переводом."
  ],
  [
    44,
    1067,
    "online rendelés",
    "online rendelést",
    "Lejár a kártyám, ezért az online rendelést banki átutalással fizetem ki.",
    "Срок действия моей карты истекает, поэтому я оплачу онлайн-заказ банковским переводом."
  ],
  [
    44,
    1030,
    "banki átutalás",
    "banki átutalással",
    "Lejár a kártyám, ezért az online rendelést banki átutalással fizetem ki.",
    "Срок действия моей карты истекает, поэтому я оплачу онлайн-заказ банковским переводом."
  ],
  [
    44,
    423,
    "kifizet (fizet) valamit",
    "fizetem ki",
    "Lejár a kártyám, ezért az online rendelést banki átutalással fizetem ki.",
    "Срок действия моей карты истекает, поэтому я оплачу онлайн-заказ банковским переводом."
  ]
];
 const inflectionRecallLinks=[
  [
    1078,
    12,
    6,
    "способы оплаты"
  ],
  [
    410,
    12,
    6,
    "сколько стоит"
  ],
  [
    987,
    24,
    17,
    "театральное представление"
  ],
  [
    302,
    24,
    17,
    "слушать"
  ]
];

 assert.equal(reviewedInflectionPairs.length,50);
 assert.equal(new Set(reviewedInflectionPairs.map(r=>r[1])).size,50);
 for(const [lesson,index,head,form,hu,ru,active] of reviewedInflectionPairs){
  assert.equal(base[index][0],head);
  const pairs=active?materials[lesson-1].modelPairs:materials[lesson-1].visiblePairs;
  const pair=pairs.find(r=>r[0]===hu&&r[1]===ru);
  assert(pair&&inText(form,hu),head+' reviewed inflected form: '+form);
  evidence(index,lesson,active?'reviewed-active-model':'reviewed-existing-context',form,[pair]);
  (byEntry[index].reviewedPriorPairs??=[]).push({lesson,hu,ru,active});
  (byEntry[index].reviewedInflectionPairs??=[]).push({lesson,hu,ru,active,form});
 }
 assert.equal(newInflectionModels.length,33);
 assert.equal(new Set(newInflectionModels.map(r=>r[1])).size,32);
 for(const [lesson,index,head,form,hu,ru] of newInflectionModels){
  assert.equal(base[index][0],head);
  const pair=courses.A2[lesson-1].grammarTable.find(r=>r[0]===hu&&r[1]===ru);
  assert(pair&&inText(form,hu),head+' exact new model form');
  evidence(index,lesson,'reviewed-active-model',form,[pair]);
  (byEntry[index].reviewedActiveWave??=[]).push({lesson,form,hu,ru});
  (byEntry[index].reviewedInflectionWave??=[]).push({lesson,form,hu,ru});
 }
 assert.equal(inflectionRecallLinks.length,4);
 for(const [index,later,earlier,prompt] of inflectionRecallLinks){
  const source=byEntry[index].senseEvidence?.find(x=>x.kind==='reviewed-active-model'&&x.lesson===earlier);
  const target=courses.A2[later-1].composition[1];
  assert(source&&earlier<later&&target.includes('Короткая проверка памяти')&&target.includes(prompt),byEntry[index].head+' earlier model and later prompt');
  (byEntry[index].laterRecall??=[]).push({earlier,later,prompt,hu:source.hu,ru:source.ru,beforeExamples:true,sourceKind:'reviewed-context-transfer'});
 }
 // Four previous unconfirmed terms now have independent sense evidence, not just homonymous/stem matches.
 for(const index of [62,332,384,686])assert(byEntry[index].senseEvidence?.length);
 for(const index of [142,147,316,524])assert(!byEntry[index].senseEvidence?.length);
 console.error('PASS: 50 exact inflection pairs, 33 new model links, 4 transfer prompts; duplicate negatives preserved.');

 // Original, scenario-based communication models and later optional prompts.
 const thematicHealthBankModels=[
  [
    5,
    323,
    "háziorvos",
    "háziorvoshoz",
    "A háziorvoshoz szeretnék időpontot kérni. A doktornő mikor fogad felnőtt betegeket?",
    "Я хотел(а) бы записаться к семейному врачу. Когда доктор принимает взрослых пациентов?"
  ],
  [
    5,
    115,
    "doktornő",
    "doktornő",
    "A háziorvoshoz szeretnék időpontot kérni. A doktornő mikor fogad felnőtt betegeket?",
    "Я хотел(а) бы записаться к семейному врачу. Когда доктор принимает взрослых пациентов?"
  ],
  [
    5,
    217,
    "felnőtt",
    "felnőtt",
    "A háziorvoshoz szeretnék időpontot kérni. A doktornő mikor fogad felnőtt betegeket?",
    "Я хотел(а) бы записаться к семейному врачу. Когда доктор принимает взрослых пациентов?"
  ],
  [
    5,
    52,
    "beteg",
    "betegeket",
    "A háziorvoshoz szeretnék időpontot kérni. A doktornő mikor fogad felnőtt betegeket?",
    "Я хотел(а) бы записаться к семейному врачу. Когда доктор принимает взрослых пациентов?"
  ],
  [
    7,
    50,
    "beszáll (száll)",
    "Beszállok",
    "Beszállok a taxiba, és megkérdezem a sofőrt, mennyibe kerül az út.",
    "Я сажусь в такси и спрашиваю водителя, сколько стоит поездка."
  ],
  [
    7,
    739,
    "sofőr",
    "sofőrt",
    "Beszállok a taxiba, és megkérdezem a sofőrt, mennyibe kerül az út.",
    "Я сажусь в такси и спрашиваю водителя, сколько стоит поездка."
  ],
  [
    7,
    410,
    "kerül valamennyibe",
    "mennyibe kerül",
    "Beszállok a taxiba, és megkérdezem a sofőrt, mennyibe kerül az út.",
    "Я сажусь в такси и спрашиваю водителя, сколько стоит поездка."
  ],
  [
    7,
    880,
    "út",
    "út",
    "Beszállok a taxiba, és megkérdezem a sofőrt, mennyibe kerül az út.",
    "Я сажусь в такси и спрашиваю водителя, сколько стоит поездка."
  ],
  [
    11,
    57,
    "beveszi (vesz) a gyógyszert",
    "bevettem a gyógyszert",
    "Már bevettem a gyógyszert, de még hányingerem van. Ezt szeretném elmondani az orvosnak.",
    "Я уже принял(а) лекарство, но меня всё ещё тошнит. Я хочу сказать об этом врачу."
  ],
  [
    11,
    307,
    "hányinger",
    "hányingerem",
    "Már bevettem a gyógyszert, de még hányingerem van. Ezt szeretném elmondani az orvosnak.",
    "Я уже принял(а) лекарство, но меня всё ещё тошнит. Я хочу сказать об этом врачу."
  ],
  [
    11,
    159,
    "elmond (mond)",
    "elmondani",
    "Már bevettem a gyógyszert, de még hányingerem van. Ezt szeretném elmondani az orvosnak.",
    "Я уже принял(а) лекарство, но меня всё ещё тошнит. Я хочу сказать об этом врачу."
  ],
  [
    11,
    769,
    "száraz",
    "Száraz",
    "Száraz a torkom, és bedugult az orrom. Ezt mondom el a gyógyszerésznek.",
    "У меня сухость в горле и заложен нос. Я рассказываю об этом фармацевту."
  ],
  [
    11,
    848,
    "torok",
    "torkom",
    "Száraz a torkom, és bedugult az orrom. Ezt mondom el a gyógyszerésznek.",
    "У меня сухость в горле и заложен нос. Я рассказываю об этом фармацевту."
  ],
  [
    11,
    1111,
    "bedugult az orrom",
    "bedugult az orrom",
    "Száraz a torkom, és bedugult az orrom. Ezt mondom el a gyógyszerésznek.",
    "У меня сухость в горле и заложен нос. Я рассказываю об этом фармацевту."
  ],
  [
    13,
    369,
    "irodavezető",
    "irodavezető",
    "Az irodavezető megkért, hogy továbbítsam az e-mailt az igazgatónak.",
    "Руководитель офиса попросил меня переслать электронное письмо директору."
  ],
  [
    13,
    1149,
    "e-mailt továbbít",
    "továbbítsam az e-mailt",
    "Az irodavezető megkért, hogy továbbítsam az e-mailt az igazgatónak.",
    "Руководитель офиса попросил меня переслать электронное письмо директору."
  ],
  [
    13,
    355,
    "igazgató",
    "igazgatónak",
    "Az irodavezető megkért, hogy továbbítsam az e-mailt az igazgatónak.",
    "Руководитель офиса попросил меня переслать электронное письмо директору."
  ],
  [
    14,
    467,
    "közgazdász",
    "közgazdász",
    "A férjem közgazdász, én újságíróként keresek pénzt.",
    "Мой муж экономист, а я зарабатываю журналистикой."
  ],
  [
    14,
    869,
    "újságíró",
    "újságíróként",
    "A férjem közgazdász, én újságíróként keresek pénzt.",
    "Мой муж экономист, а я зарабатываю журналистикой."
  ],
  [
    14,
    406,
    "keres (pénzt)",
    "keresek pénzt",
    "A férjem közgazdász, én újságíróként keresek pénzt.",
    "Мой муж экономист, а я зарабатываю журналистикой."
  ],
  [
    18,
    311,
    "has",
    "hasam",
    "Tegnap óta fáj a hasam és a hátam, ma pedig gyengének érzem magam.",
    "Со вчерашнего дня у меня болят живот и спина, а сегодня я чувствую слабость."
  ],
  [
    18,
    313,
    "hát",
    "hátam",
    "Tegnap óta fáj a hasam és a hátam, ma pedig gyengének érzem magam.",
    "Со вчерашнего дня у меня болят живот и спина, а сегодня я чувствую слабость."
  ],
  [
    18,
    288,
    "gyenge",
    "gyengének",
    "Tegnap óta fáj a hasam és a hátam, ma pedig gyengének érzem magam.",
    "Со вчерашнего дня у меня болят живот и спина, а сегодня я чувствую слабость."
  ],
  [
    18,
    174,
    "érez",
    "érzem",
    "Tegnap óta fáj a hasam és a hátam, ma pedig gyengének érzem magam.",
    "Со вчерашнего дня у меня болят живот и спина, а сегодня я чувствую слабость."
  ],
  [
    18,
    52,
    "beteg",
    "beteg",
    "A beteg arra panaszkodik, hogy éjjel köhögési rohamai vannak, és fájdalmat érez a mellkasában.",
    "Пациент жалуется, что ночью у него приступы кашля и он чувствует боль в груди."
  ],
  [
    18,
    652,
    "panaszkodik",
    "panaszkodik",
    "A beteg arra panaszkodik, hogy éjjel köhögési rohamai vannak, és fájdalmat érez a mellkasában.",
    "Пациент жалуется, что ночью у него приступы кашля и он чувствует боль в груди."
  ],
  [
    18,
    1110,
    "köhögési roham",
    "köhögési rohamai",
    "A beteg arra panaszkodik, hogy éjjel köhögési rohamai vannak, és fájdalmat érez a mellkasában.",
    "Пациент жалуется, что ночью у него приступы кашля и он чувствует боль в груди."
  ],
  [
    18,
    196,
    "fájdalom",
    "fájdalmat",
    "A beteg arra panaszkodik, hogy éjjel köhögési rohamai vannak, és fájdalmat érez a mellkasában.",
    "Пациент жалуется, что ночью у него приступы кашля и он чувствует боль в груди."
  ],
  [
    18,
    174,
    "érez",
    "érez",
    "A beteg arra panaszkodik, hogy éjjel köhögési rohamai vannak, és fájdalmat érez a mellkasában.",
    "Пациент жалуется, что ночью у него приступы кашля и он чувствует боль в груди."
  ],
  [
    18,
    485,
    "láz",
    "Lázam",
    "Lázam van, 38 fokot mértem, és fázom. A doktornő szerint torokgyulladásom van.",
    "У меня температура, я измерил(а) 38 градусов, и меня знобит. По словам врача, у меня воспаление горла."
  ],
  [
    18,
    245,
    "fok",
    "fokot",
    "Lázam van, 38 fokot mértem, és fázom. A doktornő szerint torokgyulladásom van.",
    "У меня температура, я измерил(а) 38 градусов, и меня знобит. По словам врача, у меня воспаление горла."
  ],
  [
    18,
    203,
    "fázik",
    "fázom",
    "Lázam van, 38 fokot mértem, és fázom. A doktornő szerint torokgyulladásom van.",
    "У меня температура, я измерил(а) 38 градусов, и меня знобит. По словам врача, у меня воспаление горла."
  ],
  [
    18,
    1112,
    "torokgyulladás",
    "torokgyulladásom",
    "Lázam van, 38 fokot mértem, és fázom. A doktornő szerint torokgyulladásom van.",
    "У меня температура, я измерил(а) 38 градусов, и меня знобит. По словам врача, у меня воспаление горла."
  ],
  [
    18,
    115,
    "doktornő",
    "doktornő",
    "Lázam van, 38 fokot mértem, és fázom. A doktornő szerint torokgyulladásom van.",
    "У меня температура, я измерил(а) 38 градусов, и меня знобит. По словам врача, у меня воспаление горла."
  ],
  [
    25,
    26,
    "autópálya",
    "autópályán",
    "Az autópályán útlezárás van, ezért kerülőúton megyünk a szállodába.",
    "На автомагистрали перекрыта дорога, поэтому мы едем в гостиницу объездным путём."
  ],
  [
    25,
    1089,
    "útlezárás",
    "útlezárás",
    "Az autópályán útlezárás van, ezért kerülőúton megyünk a szállodába.",
    "На автомагистрали перекрыта дорога, поэтому мы едем в гостиницу объездным путём."
  ],
  [
    25,
    1090,
    "kerülőút",
    "kerülőúton",
    "Az autópályán útlezárás van, ezért kerülőúton megyünk a szállodába.",
    "На автомагистрали перекрыта дорога, поэтому мы едем в гостиницу объездным путём."
  ],
  [
    25,
    435,
    "kiszáll (száll)",
    "kiszállunk",
    "A pályaudvarnál kiszállunk a taxiból; a csomagtartóból kivesszük a bőröndöket.",
    "У вокзала мы выходим из такси; из багажника достаём чемоданы."
  ],
  [
    25,
    95,
    "csomagtartó",
    "csomagtartóból",
    "A pályaudvarnál kiszállunk a taxiból; a csomagtartóból kivesszük a bőröndöket.",
    "У вокзала мы выходим из такси; из багажника достаём чемоданы."
  ],
  [
    25,
    651,
    "pályaudvar",
    "pályaudvarnál",
    "A pályaudvarnál kiszállunk a taxiból; a csomagtartóból kivesszük a bőröndöket.",
    "У вокзала мы выходим из такси; из багажника достаём чемоданы."
  ],
  [
    26,
    843,
    "titkárnő",
    "titkárnő",
    "A titkárnő a konferencia előtt egyeztet az irodavezetővel.",
    "Перед конференцией секретарь согласовывает детали с руководителем офиса."
  ],
  [
    26,
    449,
    "konferencia",
    "konferencia",
    "A titkárnő a konferencia előtt egyeztet az irodavezetővel.",
    "Перед конференцией секретарь согласовывает детали с руководителем офиса."
  ],
  [
    26,
    369,
    "irodavezető",
    "irodavezetővel",
    "A titkárnő a konferencia előtt egyeztet az irodavezetővel.",
    "Перед конференцией секретарь согласовывает детали с руководителем офиса."
  ],
  [
    26,
    961,
    "egyeztet",
    "egyeztet",
    "A titkárnő a konferencia előtt egyeztet az irodavezetővel.",
    "Перед конференцией секретарь согласовывает детали с руководителем офиса."
  ],
  [
    34,
    1026,
    "bankszámlát nyit",
    "nyitottam bankszámlát",
    "Már nyitottam bankszámlát, és tudok készpénzt felvenni.",
    "Я уже открыл(а) банковский счёт и умею снимать наличные."
  ],
  [
    34,
    1027,
    "készpénzt felvesz",
    "készpénzt felvenni",
    "Már nyitottam bankszámlát, és tudok készpénzt felvenni.",
    "Я уже открыл(а) банковский счёт и умею снимать наличные."
  ],
  [
    34,
    1028,
    "pénzt befizet",
    "fizettem be pénzt",
    "Már fizettem be pénzt a számlámra. Az ügyintéző elkérte az aláírásomat.",
    "Я уже вносил(а) деньги на свой счёт. Сотрудник попросил мою подпись."
  ],
  [
    34,
    1021,
    "aláírás",
    "aláírásomat",
    "Már fizettem be pénzt a számlámra. Az ügyintéző elkérte az aláírásomat.",
    "Я уже вносил(а) деньги на свой счёт. Сотрудник попросил мою подпись."
  ],
  [
    34,
    1024,
    "ügyintéző",
    "ügyintéző",
    "Már fizettem be pénzt a számlámra. Az ügyintéző elkérte az aláírásomat.",
    "Я уже вносил(а) деньги на свой счёт. Сотрудник попросил мою подпись."
  ],
  [
    40,
    64,
    "boka",
    "bokám",
    "Futás közben megfájdult a bokám és a térdem, ezért leültem.",
    "Во время бега у меня заболели лодыжка и колено, поэтому я сел(а)."
  ],
  [
    40,
    830,
    "térd",
    "térdem",
    "Futás közben megfájdult a bokám és a térdem, ezért leültem.",
    "Во время бега у меня заболели лодыжка и колено, поэтому я сел(а)."
  ],
  [
    40,
    504,
    "leül (ül)",
    "leültem",
    "Futás közben megfájdult a bokám és a térdem, ezért leültem.",
    "Во время бега у меня заболели лодыжка и колено, поэтому я сел(а)."
  ],
  [
    40,
    847,
    "torna",
    "Torna",
    "Torna közben a karomat és a lábfejemet mozgatom, de a combom fáj.",
    "Во время гимнастики я двигаю рукой и стопой, но у меня болит бедро."
  ],
  [
    40,
    390,
    "kar",
    "karomat",
    "Torna közben a karomat és a lábfejemet mozgatom, de a combom fáj.",
    "Во время гимнастики я двигаю рукой и стопой, но у меня болит бедро."
  ],
  [
    40,
    478,
    "lábfej",
    "lábfejemet",
    "Torna közben a karomat és a lábfejemet mozgatom, de a combom fáj.",
    "Во время гимнастики я двигаю рукой и стопой, но у меня болит бедро."
  ],
  [
    40,
    81,
    "comb",
    "combom",
    "Torna közben a karomat és a lábfejemet mozgatom, de a combom fáj.",
    "Во время гимнастики я двигаю рукой и стопой, но у меня болит бедро."
  ],
  [
    42,
    565,
    "mentő",
    "mentőt",
    "Azt mondta, hogy mentőt hívott, mert valaki rosszul érezte magát.",
    "Он(а) сказал(а), что вызвал(а) скорую помощь, потому что кто-то плохо себя чувствовал."
  ],
  [
    42,
    896,
    "valaki",
    "valaki",
    "Azt mondta, hogy mentőt hívott, mert valaki rosszul érezte magát.",
    "Он(а) сказал(а), что вызвал(а) скорую помощь, потому что кто-то плохо себя чувствовал."
  ],
  [
    42,
    332,
    "hív",
    "hívott",
    "Azt mondta, hogy mentőt hívott, mert valaki rosszul érezte magát.",
    "Он(а) сказал(а), что вызвал(а) скорую помощь, потому что кто-то плохо себя чувствовал."
  ],
  [
    42,
    1122,
    "rosszul érzi magát",
    "rosszul érezte magát",
    "Azt mondta, hogy mentőt hívott, mert valaki rosszul érezte magát.",
    "Он(а) сказал(а), что вызвал(а) скорую помощь, потому что кто-то плохо себя чувствовал."
  ],
  [
    44,
    1025,
    "bankkártyát letilt",
    "letiltani a bankkártyámat",
    "Elveszett a kártyám. Hol tudom letiltani a bankkártyámat?",
    "Я потерял(а) карту. Где я могу заблокировать банковскую карту?"
  ],
  [
    44,
    35,
    "bankkártya",
    "bankkártyámat",
    "Elveszett a kártyám. Hol tudom letiltani a bankkártyámat?",
    "Я потерял(а) карту. Где я могу заблокировать банковскую карту?"
  ],
  [
    44,
    1032,
    "számlaszámot megad",
    "megadom a számlaszámot",
    "Átutalás előtt megadom a számlaszámot, a közlemény rovatba pedig beírom a rendelési számot.",
    "Перед переводом я укажу номер счёта, а в поле назначения платежа впишу номер заказа."
  ],
  [
    44,
    1031,
    "közlemény rovat",
    "közlemény rovatba",
    "Átutalás előtt megadom a számlaszámot, a közlemény rovatba pedig beírom a rendelési számot.",
    "Перед переводом я укажу номер счёта, а в поле назначения платежа впишу номер заказа."
  ],
  [
    44,
    1070,
    "rendelési szám",
    "rendelési számot",
    "Átutalás előtt megadom a számlaszámot, a közlemény rovatba pedig beírom a rendelési számot.",
    "Перед переводом я укажу номер счёта, а в поле назначения платежа впишу номер заказа."
  ]
];
 const thematicHealthBankRecall=[
  [
    50,
    10,
    7,
    "сели в такси"
  ],
  [
    739,
    10,
    7,
    "водителя"
  ],
  [
    436,
    13,
    5,
    "заполнить бланк"
  ],
  [
    1022,
    13,
    5,
    "подписать"
  ],
  [
    467,
    21,
    14,
    "экономистом"
  ],
  [
    869,
    21,
    14,
    "журналистом"
  ]
];

 assert.equal(thematicHealthBankModels.length,65);
 assert.equal(new Set(thematicHealthBankModels.map(r=>r[1])).size,61);
 for(const [lesson,index,head,form,hu,ru] of thematicHealthBankModels){
  assert.equal(base[index][0],head);
  const pair=courses.A2[lesson-1].grammarTable.find(r=>r[0]===hu&&r[1]===ru);
  assert(pair&&inText(form,hu),head+' exact new thematic model form');
  evidence(index,lesson,'reviewed-active-model',form,[pair]);
  (byEntry[index].reviewedActiveWave??=[]).push({lesson,form,hu,ru});
  (byEntry[index].reviewedHealthBankWave??=[]).push({lesson,form,hu,ru});
 }
 assert.equal(thematicHealthBankRecall.length,6);
 for(const [index,later,earlier,prompt] of thematicHealthBankRecall){
  const source=byEntry[index].senseEvidence?.find(x=>x.kind==='reviewed-active-model'&&x.lesson===earlier);
  const target=courses.A2[later-1].composition[1];
  assert(source&&earlier<later&&target.includes('Короткая проверка памяти')&&target.includes('прежде чем смотреть на примеры')&&target.includes(prompt),byEntry[index].head+' earlier model and later prompt');
  (byEntry[index].laterRecall??=[]).push({earlier,later,prompt,hu:source.hu,ru:source.ru,beforeExamples:true,sourceKind:'reviewed-context-transfer'});
 }
 // Do not mistake speaker labels for the noun or verb use: explicit patient-in-context and transport senses.
 assert(byEntry[52].reviewedHealthBankWave?.some(r=>r.hu.includes('A beteg arra panaszkodik')));
 assert(!byEntry[53].senseEvidence?.length,'Adjectival beteg requires its own context');
 for(const index of [1025,1026,1027,1028,1031,1032])assert(byEntry[index].senseEvidence?.length);
 console.error('PASS: 65 exact thematic model links, six later transfer prompts, distinct patient/bank senses.');

 const dailyLifeModels=[
  [
    6,
    452,
    "kosár",
    "kosaramba",
    "A kosaramba teszek meggyet, cseresznyét és egy üveg almalevet.",
    "Я кладу в корзину вишню, черешню и бутылку яблочного сока."
  ],
  [
    6,
    560,
    "meggy",
    "meggyet",
    "A kosaramba teszek meggyet, cseresznyét és egy üveg almalevet.",
    "Я кладу в корзину вишню, черешню и бутылку яблочного сока."
  ],
  [
    6,
    87,
    "cseresznye",
    "cseresznyét",
    "A kosaramba teszek meggyet, cseresznyét és egy üveg almalevet.",
    "Я кладу в корзину вишню, черешню и бутылку яблочного сока."
  ],
  [
    6,
    13,
    "almalé",
    "almalevet",
    "A kosaramba teszek meggyet, cseresznyét és egy üveg almalevet.",
    "Я кладу в корзину вишню, черешню и бутылку яблочного сока."
  ],
  [
    6,
    343,
    "húsbolt",
    "húsboltban",
    "A húsboltban marhahúst, kolbászt és egy kevés szalámit kérek.",
    "В мясном магазине я прошу говядину, колбасу и немного салями."
  ],
  [
    6,
    526,
    "marhahús",
    "marhahúst",
    "A húsboltban marhahúst, kolbászt és egy kevés szalámit kérek.",
    "В мясном магазине я прошу говядину, колбасу и немного салями."
  ],
  [
    6,
    442,
    "kolbász",
    "kolbászt",
    "A húsboltban marhahúst, kolbászt és egy kevés szalámit kérek.",
    "В мясном магазине я прошу говядину, колбасу и немного салями."
  ],
  [
    9,
    342,
    "hozzátok",
    "hozzátok",
    "Szombaton átjöttök hozzánk? Vagy inkább mi menjünk hozzátok?",
    "В субботу придёте к нам? Или лучше нам прийти к вам?"
  ],
  [
    9,
    140,
    "éjfél",
    "Éjfélig",
    "Éjfélig kártyázunk, vagy gitározunk és zenélünk.",
    "До полуночи мы играем в карты или на гитаре и музицируем."
  ],
  [
    9,
    392,
    "kártyázik",
    "kártyázunk",
    "Éjfélig kártyázunk, vagy gitározunk és zenélünk.",
    "До полуночи мы играем в карты или на гитаре и музицируем."
  ],
  [
    9,
    946,
    "zenél",
    "zenélünk",
    "Éjfélig kártyázunk, vagy gitározunk és zenélünk.",
    "До полуночи мы играем в карты или на гитаре и музицируем."
  ],
  [
    15,
    209,
    "felébred (ébred)",
    "felébredek",
    "Hétkor felébredek és tusolok. Reggeli után felállok az asztaltól, és megkeresem a fésűmet.",
    "В семь я просыпаюсь и принимаю душ. После завтрака встаю из-за стола и ищу свою расчёску."
  ],
  [
    15,
    208,
    "feláll (áll)",
    "felállok",
    "Hétkor felébredek és tusolok. Reggeli után felállok az asztaltól, és megkeresem a fésűmet.",
    "В семь я просыпаюсь и принимаю душ. После завтрака встаю из-за стола и ищу свою расчёску."
  ],
  [
    15,
    860,
    "tusol",
    "tusolok",
    "Hétkor felébredek és tusolok. Reggeli után felállok az asztaltól, és megkeresem a fésűmet.",
    "В семь я просыпаюсь и принимаю душ. После завтрака встаю из-за стола и ищу свою расчёску."
  ],
  [
    15,
    229,
    "fésű",
    "fésűmet",
    "Hétkor felébredek és tusolok. Reggeli után felállok az asztaltól, és megkeresem a fésűmet.",
    "В семь я просыпаюсь и принимаю душ. После завтрака встаю из-за стола и ищу свою расчёску."
  ],
  [
    15,
    429,
    "kimegy (megy)",
    "kimegyek",
    "Este hazamegyek a boltból, kimegyek a kertbe, majd itthon tévézem, aztán hamar elalszom.",
    "Вечером я возвращаюсь домой из магазина, выхожу в сад, затем дома смотрю телевизор и быстро засыпаю."
  ],
  [
    15,
    318,
    "hazamegy (megy)",
    "hazamegyek",
    "Este hazamegyek a boltból, kimegyek a kertbe, majd itthon tévézem, aztán hamar elalszom.",
    "Вечером я возвращаюсь домой из магазина, выхожу в сад, затем дома смотрю телевизор и быстро засыпаю."
  ],
  [
    15,
    373,
    "itthon",
    "itthon",
    "Este hazamegyek a boltból, kimegyek a kertbe, majd itthon tévézem, aztán hamar elalszom.",
    "Вечером я возвращаюсь домой из магазина, выхожу в сад, затем дома смотрю телевизор и быстро засыпаю."
  ],
  [
    15,
    837,
    "tévézik",
    "tévézem",
    "Este hazamegyek a boltból, kimegyek a kertbe, majd itthon tévézem, aztán hamar elalszom.",
    "Вечером я возвращаюсь домой из магазина, выхожу в сад, затем дома смотрю телевизор и быстро засыпаю."
  ],
  [
    15,
    146,
    "elalszik (alszik)",
    "elalszom",
    "Este hazamegyek a boltból, kimegyek a kertbe, majd itthon tévézem, aztán hamar elalszom.",
    "Вечером я возвращаюсь домой из магазина, выхожу в сад, затем дома смотрю телевизор и быстро засыпаю."
  ],
  [
    17,
    230,
    "fesztivál",
    "fesztiválon",
    "A fesztiválon egy énekes és egy zenész lép fel. A műsor végén gitáron játszanak.",
    "На фестивале выступают певец и музыкант. В конце программы они играют на гитаре."
  ],
  [
    17,
    168,
    "énekes",
    "énekes",
    "A fesztiválon egy énekes és egy zenész lép fel. A műsor végén gitáron játszanak.",
    "На фестивале выступают певец и музыкант. В конце программы они играют на гитаре."
  ],
  [
    17,
    595,
    "műsor",
    "műsor",
    "A fesztiválon egy énekes és egy zenész lép fel. A műsor végén gitáron játszanak.",
    "На фестивале выступают певец и музыкант. В конце программы они играют на гитаре."
  ],
  [
    17,
    274,
    "gitár",
    "gitáron",
    "A fesztiválon egy énekes és egy zenész lép fel. A műsor végén gitáron játszanak.",
    "На фестивале выступают певец и музыкант. В конце программы они играют на гитаре."
  ],
  [
    17,
    228,
    "festő",
    "festő",
    "A festő ecsettel fest. A kiállításon színes festményeket és szobrokat nézünk meg.",
    "Художник пишет картины кистью. На выставке мы смотрим красочные картины и скульптуры."
  ],
  [
    17,
    124,
    "ecset",
    "ecsettel",
    "A festő ecsettel fest. A kiállításon színes festményeket és szobrokat nézünk meg.",
    "Художник пишет картины кистью. На выставке мы смотрим красочные картины и скульптуры."
  ],
  [
    17,
    225,
    "fest",
    "fest",
    "A festő ecsettel fest. A kiállításon színes festményeket és szobrokat nézünk meg.",
    "Художник пишет картины кистью. На выставке мы смотрим красочные картины и скульптуры."
  ],
  [
    17,
    792,
    "színes",
    "színes",
    "A festő ecsettel fest. A kiállításon színes festményeket és szobrokat nézünk meg.",
    "Художник пишет картины кистью. На выставке мы смотрим красочные картины и скульптуры."
  ],
  [
    17,
    227,
    "festmény",
    "festményeket",
    "A festő ecsettel fest. A kiállításon színes festményeket és szobrokat nézünk meg.",
    "Художник пишет картины кистью. На выставке мы смотрим красочные картины и скульптуры."
  ],
  [
    17,
    798,
    "szobor",
    "szobrokat",
    "A festő ecsettel fest. A kiállításon színes festményeket és szobrokat nézünk meg.",
    "Художник пишет картины кистью. На выставке мы смотрим красочные картины и скульптуры."
  ],
  [
    17,
    469,
    "krimi",
    "krimit",
    "Szabadidőmben krimit olvasok, de a magyar irodalom is érdekel. Egy magyar költő versét szeretném elolvasni.",
    "В свободное время я читаю детективы, но меня интересует и венгерская литература. Хочу прочитать стихотворение венгерского поэта."
  ],
  [
    17,
    368,
    "irodalom",
    "irodalom",
    "Szabadidőmben krimit olvasok, de a magyar irodalom is érdekel. Egy magyar költő versét szeretném elolvasni.",
    "В свободное время я читаю детективы, но меня интересует и венгерская литература. Хочу прочитать стихотворение венгерского поэта."
  ],
  [
    17,
    457,
    "költő",
    "költő",
    "Szabadidőmben krimit olvasok, de a magyar irodalom is érdekel. Egy magyar költő versét szeretném elolvasni.",
    "В свободное время я читаю детективы, но меня интересует и венгерская литература. Хочу прочитать стихотворение венгерского поэта."
  ],
  [
    17,
    918,
    "vers",
    "versét",
    "Szabadidőmben krimit olvasok, de a magyar irodalom is érdekel. Egy magyar költő versét szeretném elolvasni.",
    "В свободное время я читаю детективы, но меня интересует и венгерская литература. Хочу прочитать стихотворение венгерского поэта."
  ],
  [
    23,
    511,
    "liszt",
    "lisztet",
    "A süteményhez lisztet, mézet és lekvárt veszek. A hűtőben már van tejföl és túró.",
    "Для пирога я покупаю муку, мёд и варенье. В холодильнике уже есть сметана и творог."
  ],
  [
    23,
    571,
    "méz",
    "mézet",
    "A süteményhez lisztet, mézet és lekvárt veszek. A hűtőben már van tejföl és túró.",
    "Для пирога я покупаю муку, мёд и варенье. В холодильнике уже есть сметана и творог."
  ],
  [
    23,
    496,
    "lekvár",
    "lekvárt",
    "A süteményhez lisztet, mézet és lekvárt veszek. A hűtőben már van tejföl és túró.",
    "Для пирога я покупаю муку, мёд и варенье. В холодильнике уже есть сметана и творог."
  ],
  [
    23,
    346,
    "hűtő",
    "hűtőben",
    "A süteményhez lisztet, mézet és lekvárt veszek. A hűtőben már van tejföl és túró.",
    "Для пирога я покупаю муку, мёд и варенье. В холодильнике уже есть сметана и творог."
  ],
  [
    23,
    820,
    "tejföl",
    "tejföl",
    "A süteményhez lisztet, mézet és lekvárt veszek. A hűtőben már van tejföl és túró.",
    "Для пирога я покупаю муку, мёд и варенье. В холодильнике уже есть сметана и творог."
  ],
  [
    23,
    859,
    "túró",
    "túró",
    "A süteményhez lisztet, mézet és lekvárt veszek. A hűtőben már van tejföl és túró.",
    "Для пирога я покупаю муку, мёд и варенье. В холодильнике уже есть сметана и творог."
  ],
  [
    23,
    281,
    "görögdinnye",
    "görögdinnyét",
    "Kérek egy fél görögdinnyét, két sárgadinnyét és egy cső kukoricát.",
    "Дайте, пожалуйста, половину арбуза, две дыни и один початок кукурузы."
  ],
  [
    23,
    723,
    "sárgadinnye",
    "sárgadinnyét",
    "Kérek egy fél görögdinnyét, két sárgadinnyét és egy cső kukoricát.",
    "Дайте, пожалуйста, половину арбуза, две дыни и один початок кукурузы."
  ],
  [
    23,
    471,
    "kukorica",
    "kukoricát",
    "Kérek egy fél görögdinnyét, két sárgadinnyét és egy cső kukoricát.",
    "Дайте, пожалуйста, половину арбуза, две дыни и один початок кукурузы."
  ],
  [
    27,
    321,
    "háziállat",
    "háziállata",
    "A nagymamámnak van egy háziállata, egy papagáj. A testvéremnek két egere van.",
    "У моей бабушки есть домашний питомец — попугай. У моего брата или сестры две мыши."
  ],
  [
    27,
    654,
    "papagáj",
    "papagáj",
    "A nagymamámnak van egy háziállata, egy papagáj. A testvéremnek két egere van.",
    "У моей бабушки есть домашний питомец — попугай. У моего брата или сестры две мыши."
  ],
  [
    27,
    129,
    "egér",
    "egere",
    "A nagymamámnak van egy háziállata, egy papagáj. A testvéremnek két egere van.",
    "У моей бабушки есть домашний питомец — попугай. У моего брата или сестры две мыши."
  ],
  [
    27,
    741,
    "sógornő",
    "sógornőm",
    "A bátyám felesége, a sógornőm mesélte, hogy az idős édesapja tavaly nyugdíjba ment. Most több ideje van a családjára.",
    "Жена моего старшего брата рассказала, что её пожилой отец в прошлом году вышел на пенсию. Теперь у него больше времени на семью."
  ],
  [
    27,
    352,
    "idős",
    "idős",
    "A bátyám felesége, a sógornőm mesélte, hogy az idős édesapja tavaly nyugdíjba ment. Most több ideje van a családjára.",
    "Жена моего старшего брата рассказала, что её пожилой отец в прошлом году вышел на пенсию. Теперь у него больше времени на семью."
  ],
  [
    27,
    625,
    "nyugdíjba megy",
    "nyugdíjba ment",
    "A bátyám felesége, a sógornőm mesélte, hogy az idős édesapja tavaly nyugdíjba ment. Most több ideje van a családjára.",
    "Жена моего старшего брата рассказала, что её пожилой отец в прошлом году вышел на пенсию. Теперь у него больше времени на семью."
  ],
  [
    29,
    72,
    "büfé",
    "büfében",
    "A büfében sajtos melegszendvicset és egy üdítőt kérek. A barátom sonkásat kér.",
    "В буфете я заказываю горячий бутерброд с сыром и безалкогольный напиток. Мой друг заказывает бутерброд с ветчиной."
  ],
  [
    29,
    719,
    "sajtos",
    "sajtos",
    "A büfében sajtos melegszendvicset és egy üdítőt kérek. A barátom sonkásat kér.",
    "В буфете я заказываю горячий бутерброд с сыром и безалкогольный напиток. Мой друг заказывает бутерброд с ветчиной."
  ],
  [
    29,
    562,
    "melegszendvics",
    "melegszendvicset",
    "A büfében sajtos melegszendvicset és egy üdítőt kérek. A barátom sonkásat kér.",
    "В буфете я заказываю горячий бутерброд с сыром и безалкогольный напиток. Мой друг заказывает бутерброд с ветчиной."
  ],
  [
    29,
    887,
    "üdítő",
    "üdítőt",
    "A büfében sajtos melegszendvicset és egy üdítőt kérek. A barátom sonkásat kér.",
    "В буфете я заказываю горячий бутерброд с сыром и безалкогольный напиток. Мой друг заказывает бутерброд с ветчиной."
  ],
  [
    29,
    744,
    "sonkás",
    "sonkásat",
    "A büfében sajtos melegszendvicset és egy üdítőt kérek. A barátom sonkásat kér.",
    "В буфете я заказываю горячий бутерброд с сыром и безалкогольный напиток. Мой друг заказывает бутерброд с ветчиной."
  ],
  [
    29,
    761,
    "szakács",
    "szakács",
    "A szakács csirkepörköltet készít, a vegetáriánus vendég pedig spenótot választ.",
    "Повар готовит куриное пёркёльт, а гость-вегетарианец выбирает шпинат."
  ],
  [
    29,
    90,
    "csirkepörkölt",
    "csirkepörköltet",
    "A szakács csirkepörköltet készít, a vegetáriánus vendég pedig spenótot választ.",
    "Повар готовит куриное пёркёльт, а гость-вегетарианец выбирает шпинат."
  ],
  [
    29,
    912,
    "vegetáriánus",
    "vegetáriánus",
    "A szakács csirkepörköltet készít, a vegetáriánus vendég pedig spenótot választ.",
    "Повар готовит куриное пёркёльт, а гость-вегетарианец выбирает шпинат."
  ],
  [
    29,
    748,
    "spenót",
    "spenótot",
    "A szakács csirkepörköltet készít, a vegetáriánus vendég pedig spenótot választ.",
    "Повар готовит куриное пёркёльт, а гость-вегетарианец выбирает шпинат."
  ],
  [
    31,
    222,
    "felvesz (vesz) valamit",
    "felveszem",
    "Mielőtt elindulok, felveszem a kesztyűmet és a kalapomat. Bent leveszem mind a kettőt.",
    "Перед выходом я надеваю перчатки и шляпу. В помещении снимаю и то и другое."
  ],
  [
    31,
    416,
    "kesztyű",
    "kesztyűmet",
    "Mielőtt elindulok, felveszem a kesztyűmet és a kalapomat. Bent leveszem mind a kettőt.",
    "Перед выходом я надеваю перчатки и шляпу. В помещении снимаю и то и другое."
  ],
  [
    31,
    388,
    "kalap",
    "kalapomat",
    "Mielőtt elindulok, felveszem a kesztyűmet és a kalapomat. Bent leveszem mind a kettőt.",
    "Перед выходом я надеваю перчатки и шляпу. В помещении снимаю и то и другое."
  ],
  [
    31,
    47,
    "bent",
    "Bent",
    "Mielőtt elindulok, felveszem a kesztyűmet és a kalapomat. Bent leveszem mind a kettőt.",
    "Перед выходом я надеваю перчатки и шляпу. В помещении снимаю и то и другое."
  ],
  [
    31,
    508,
    "levesz (vesz)",
    "leveszem",
    "Mielőtt elindulok, felveszem a kesztyűmet és a kalapomat. Bent leveszem mind a kettőt.",
    "Перед выходом я надеваю перчатки и шляпу. В помещении снимаю и то и другое."
  ],
  [
    31,
    576,
    "mind a kettő",
    "mind a kettőt",
    "Mielőtt elindulok, felveszem a kesztyűmet és a kalapomat. Bent leveszem mind a kettőt.",
    "Перед выходом я надеваю перчатки и шляпу. В помещении снимаю и то и другое."
  ],
  [
    31,
    78,
    "cipőbolt",
    "cipőboltban",
    "A cipőboltban divatosan öltözött eladót látok. Munka után átöltözik, és kényelmes cipőt vesz fel.",
    "В обувном магазине я вижу модно одетого продавца. После работы он переодевается и надевает удобную обувь."
  ],
  [
    31,
    112,
    "divatosan",
    "divatosan",
    "A cipőboltban divatosan öltözött eladót látok. Munka után átöltözik, és kényelmes cipőt vesz fel.",
    "В обувном магазине я вижу модно одетого продавца. После работы он переодевается и надевает удобную обувь."
  ],
  [
    31,
    24,
    "átöltözik (öltözik)",
    "átöltözik",
    "A cipőboltban divatosan öltözött eladót látok. Munka után átöltözik, és kényelmes cipőt vesz fel.",
    "В обувном магазине я вижу модно одетого продавца. После работы он переодевается и надевает удобную обувь."
  ],
  [
    31,
    222,
    "felvesz (vesz) valamit",
    "cipőt vesz fel",
    "A cipőboltban divatosan öltözött eladót látok. Munka után átöltözik, és kényelmes cipőt vesz fel.",
    "В обувном магазине я вижу модно одетого продавца. После работы он переодевается и надевает удобную обувь."
  ],
  [
    37,
    121,
    "ebédlő",
    "ebédlőben",
    "Az ebédlőben van egy asztal, fölötte egy lámpa. A teraszon áll a seprű.",
    "В столовой стоит стол, над ним лампа. На террасе стоит метла."
  ],
  [
    37,
    258,
    "fölött",
    "fölötte",
    "Az ebédlőben van egy asztal, fölötte egy lámpa. A teraszon áll a seprű.",
    "В столовой стоит стол, над ним лампа. На террасе стоит метла."
  ],
  [
    37,
    829,
    "terasz",
    "teraszon",
    "Az ebédlőben van egy asztal, fölötte egy lámpa. A teraszon áll a seprű.",
    "В столовой стоит стол, над ним лампа. На террасе стоит метла."
  ],
  [
    37,
    732,
    "seprű",
    "seprű",
    "Az ebédlőben van egy asztal, fölötte egy lámpa. A teraszon áll a seprű.",
    "В столовой стоит стол, над ним лампа. На террасе стоит метла."
  ],
  [
    37,
    40,
    "becsuk (csuk) valamit",
    "Becsukom",
    "Becsukom az ablakot, lekapcsolom a villanyt, és bezárom az ajtót. Kint hagyom a szemetet a kukában.",
    "Я закрываю окно, выключаю свет и запираю дверь. Оставляю мусор на улице в контейнере."
  ],
  [
    37,
    931,
    "villany",
    "villanyt",
    "Becsukom az ablakot, lekapcsolom a villanyt, és bezárom az ajtót. Kint hagyom a szemetet a kukában.",
    "Я закрываю окно, выключаю свет и запираю дверь. Оставляю мусор на улице в контейнере."
  ],
  [
    37,
    58,
    "bezár (zár) valamit",
    "bezárom",
    "Becsukom az ablakot, lekapcsolom a villanyt, és bezárom az ajtót. Kint hagyom a szemetet a kukában.",
    "Я закрываю окно, выключаю свет и запираю дверь. Оставляю мусор на улице в контейнере."
  ],
  [
    37,
    431,
    "kint",
    "Kint",
    "Becsukom az ablakot, lekapcsolom a villanyt, és bezárom az ajtót. Kint hagyom a szemetet a kukában.",
    "Я закрываю окно, выключаю свет и запираю дверь. Оставляю мусор на улице в контейнере."
  ],
  [
    37,
    779,
    "szemét",
    "szemetet",
    "Becsukom az ablakot, lekapcsolom a villanyt, és bezárom az ajtót. Kint hagyom a szemetet a kukában.",
    "Я закрываю окно, выключаю свет и запираю дверь. Оставляю мусор на улице в контейнере."
  ],
  [
    40,
    382,
    "jógázik",
    "jógázom",
    "Hetente kétszer jógázom, szombaton pedig kosárlabdázom. A hétvégén focimeccset nézek.",
    "Два раза в неделю занимаюсь йогой, а в субботу играю в баскетбол. На выходных смотрю футбольный матч."
  ],
  [
    40,
    454,
    "kosárlabdázik (labdázik)",
    "kosárlabdázom",
    "Hetente kétszer jógázom, szombaton pedig kosárlabdázom. A hétvégén focimeccset nézek.",
    "Два раза в неделю занимаюсь йогой, а в субботу играю в баскетбол. На выходных смотрю футбольный матч."
  ],
  [
    40,
    237,
    "focimeccs",
    "focimeccset",
    "Hetente kétszer jógázom, szombaton pedig kosárlabdázom. A hétvégén focimeccset nézek.",
    "Два раза в неделю занимаюсь йогой, а в субботу играю в баскетбол. На выходных смотрю футбольный матч."
  ],
  [
    40,
    534,
    "medence",
    "medencében",
    "A medencében úszom, a gyerekek labdáznak. Ne felejtsd el a fürdőruhádat!",
    "Я плаваю в бассейне, дети играют в мяч. Не забудь свой купальный костюм!"
  ],
  [
    40,
    477,
    "labdázik",
    "labdáznak",
    "A medencében úszom, a gyerekek labdáznak. Ne felejtsd el a fürdőruhádat!",
    "Я плаваю в бассейне, дети играют в мяч. Не забудь свой купальный костюм!"
  ],
  [
    40,
    268,
    "fürdőruha",
    "fürdőruhádat",
    "A medencében úszom, a gyerekek labdáznak. Ne felejtsd el a fürdőruhádat!",
    "Я плаваю в бассейне, дети играют в мяч. Не забудь свой купальный костюм!"
  ]
];
 const dailyLifeRecall=[
  [
    209,
    16,
    15,
    "просыпаетесь"
  ],
  [
    860,
    16,
    15,
    "принимаете душ"
  ],
  [
    230,
    19,
    17,
    "фестиваль"
  ],
  [
    595,
    19,
    17,
    "программе"
  ],
  [
    222,
    32,
    31,
    "надеваете"
  ],
  [
    416,
    32,
    31,
    "перчатки"
  ],
  [
    508,
    32,
    31,
    "снимаете"
  ]
];
 assert.equal(dailyLifeModels.length,83);
 assert.equal(new Set(dailyLifeModels.map(r=>r[1])).size,82);
 for(const [lesson,index,head,form,hu,ru] of dailyLifeModels){
  assert.equal(base[index][0],head);
  const pair=courses.A2[lesson-1].grammarTable.find(r=>r[0]===hu&&r[1]===ru);
  assert(pair&&inText(form,hu),head+' exact daily life model form');
  evidence(index,lesson,'reviewed-active-model',form,[pair]);
  (byEntry[index].reviewedActiveWave??=[]).push({lesson,form,hu,ru});
  (byEntry[index].reviewedDailyLifeWave??=[]).push({lesson,form,hu,ru});
 }
 assert.equal(dailyLifeRecall.length,7);
 for(const [index,later,earlier,prompt] of dailyLifeRecall){
  const source=byEntry[index].senseEvidence?.find(x=>x.kind==='reviewed-active-model'&&x.lesson===earlier);
  const target=courses.A2[later-1].composition[1];
  assert(source&&earlier<later&&target.includes('Короткая проверка памяти')&&target.includes('прежде чем смотреть на примеры')&&target.includes(prompt),byEntry[index].head+' earlier model and later prompt');
  (byEntry[index].laterRecall??=[]).push({earlier,later,prompt,hu:source.hu,ru:source.ru,beforeExamples:true,sourceKind:'reviewed-context-transfer'});
 }
 console.error('PASS: 83 exact daily life model links and 7 later transfer prompt links.');

 const commonUsageModels=[
  [
    4,
    682,
    "postás",
    "postás",
    "A postás levelet hozott. A nevem szokatlan lehet, ezért szívesen betűzöm.",
    "Почтальон принёс письмо. Моё имя может показаться непривычным, поэтому я охотно произнесу его по буквам."
  ],
  [
    4,
    507,
    "levél",
    "levelet",
    "A postás levelet hozott. A nevem szokatlan lehet, ezért szívesen betűzöm.",
    "Почтальон принёс письмо. Моё имя может показаться непривычным, поэтому я охотно произнесу его по буквам."
  ],
  [
    4,
    55,
    "betűz valamit",
    "betűzöm",
    "A postás levelet hozott. A nevem szokatlan lehet, ezért szívesen betűzöm.",
    "Почтальон принёс письмо. Моё имя может показаться непривычным, поэтому я охотно произнесу его по буквам."
  ],
  [
    4,
    985,
    "azonosítószám",
    "azonosítószámot",
    "Az azonosítószámot pontosan megadom. Ezzel az értesítővel átvehetem a küldeményt?",
    "Я назову точный идентификационный номер. С этим извещением могу получить отправление?"
  ],
  [
    4,
    677,
    "pontosan",
    "pontosan",
    "Az azonosítószámot pontosan megadom. Ezzel az értesítővel átvehetem a küldeményt?",
    "Я назову точный идентификационный номер. С этим извещением могу получить отправление?"
  ],
  [
    4,
    194,
    "ezzel",
    "Ezzel",
    "Az azonosítószámot pontosan megadom. Ezzel az értesítővel átvehetem a küldeményt?",
    "Я назову точный идентификационный номер. С этим извещением могу получить отправление?"
  ],
  [
    8,
    18,
    "áram",
    "áram",
    "Nincs áram a konyhában, és a kávéfőző sem működik. Megcsinálná a gépet?",
    "На кухне нет электричества, и кофеварка тоже не работает. Не могли бы вы починить аппарат?"
  ],
  [
    8,
    394,
    "kávéfőző",
    "kávéfőző",
    "Nincs áram a konyhában, és a kávéfőző sem működik. Megcsinálná a gépet?",
    "На кухне нет электричества, и кофеварка тоже не работает. Не могли бы вы починить аппарат?"
  ],
  [
    8,
    543,
    "megcsinál (csinál) valamit",
    "Megcsinálná a gépet",
    "Nincs áram a konyhában, és a kávéfőző sem működik. Megcsinálná a gépet?",
    "На кухне нет электричества, и кофеварка тоже не работает. Не могли бы вы починить аппарат?"
  ],
  [
    8,
    272,
    "gép",
    "gépet",
    "Nincs áram a konyhában, és a kávéfőző sem működik. Megcsinálná a gépet?",
    "На кухне нет электричества, и кофеварка тоже не работает. Не могли бы вы починить аппарат?"
  ],
  [
    8,
    226,
    "festék",
    "Festéket",
    "Festéket vettem, mert a fal csúnya. A szerelő szerint egyszerű a javítás.",
    "Я купил(а) краску, потому что стена некрасивая. По словам мастера, ремонт несложный."
  ],
  [
    8,
    99,
    "csúnya",
    "csúnya",
    "Festéket vettem, mert a fal csúnya. A szerelő szerint egyszerű a javítás.",
    "Я купил(а) краску, потому что стена некрасивая. По словам мастера, ремонт несложный."
  ],
  [
    8,
    138,
    "egyszerű",
    "egyszerű",
    "Festéket vettem, mert a fal csúnya. A szerelő szerint egyszerű a javítás.",
    "Я купил(а) краску, потому что стена некрасивая. По словам мастера, ремонт несложный."
  ],
  [
    10,
    781,
    "szemüveges",
    "szemüveges",
    "Egy szemüveges, szakállas fiatalember talált egy táskát. Talán az enyém.",
    "Молодой человек в очках и с бородой нашёл сумку. Возможно, она моя."
  ],
  [
    10,
    764,
    "szakállas",
    "szakállas",
    "Egy szemüveges, szakállas fiatalember talált egy táskát. Talán az enyém.",
    "Молодой человек в очках и с бородой нашёл сумку. Возможно, она моя."
  ],
  [
    10,
    231,
    "fiatalember",
    "fiatalember",
    "Egy szemüveges, szakállas fiatalember talált egy táskát. Talán az enyém.",
    "Молодой человек в очках и с бородой нашёл сумку. Возможно, она моя."
  ],
  [
    10,
    813,
    "talán",
    "Talán",
    "Egy szemüveges, szakállas fiatalember talált egy táskát. Talán az enyém.",
    "Молодой человек в очках и с бородой нашёл сумку. Возможно, она моя."
  ],
  [
    10,
    262,
    "furcsa",
    "Furcsa",
    "Furcsa, de a táskában csak egy üres üveg és egy magazin volt. Egy szőke nő mindenhonnan összegyűjtötte az elveszett tárgyakat.",
    "Странно, но в сумке были только пустая бутылка и журнал. Светловолосая женщина собрала потерянные вещи из разных мест."
  ],
  [
    10,
    890,
    "üres",
    "üres",
    "Furcsa, de a táskában csak egy üres üveg és egy magazin volt. Egy szőke nő mindenhonnan összegyűjtötte az elveszett tárgyakat.",
    "Странно, но в сумке были только пустая бутылка и журнал. Светловолосая женщина собрала потерянные вещи из разных мест."
  ],
  [
    10,
    516,
    "magazin",
    "magazin",
    "Furcsa, de a táskában csak egy üres üveg és egy magazin volt. Egy szőke nő mindenhonnan összegyűjtötte az elveszett tárgyakat.",
    "Странно, но в сумке были только пустая бутылка и журнал. Светловолосая женщина собрала потерянные вещи из разных мест."
  ],
  [
    10,
    804,
    "szőke",
    "szőke",
    "Furcsa, de a táskában csak egy üres üveg és egy magazin volt. Egy szőke nő mindenhonnan összegyűjtötte az elveszett tárgyakat.",
    "Странно, но в сумке были только пустая бутылка и журнал. Светловолосая женщина собрала потерянные вещи из разных мест."
  ],
  [
    10,
    578,
    "mindenhonnan",
    "mindenhonnan",
    "Furcsa, de a táskában csak egy üres üveg és egy magazin volt. Egy szőke nő mindenhonnan összegyűjtötte az elveszett tárgyakat.",
    "Странно, но в сумке были только пустая бутылка и журнал. Светловолосая женщина собрала потерянные вещи из разных мест."
  ],
  [
    19,
    718,
    "sajnos",
    "Sajnos",
    "Sajnos ma borzasztóan fáradt vagyok, és egyáltalán nem tudok figyelni.",
    "К сожалению, сегодня я ужасно устал(а) и совсем не могу сосредоточиться."
  ],
  [
    19,
    67,
    "borzasztóan",
    "borzasztóan",
    "Sajnos ma borzasztóan fáradt vagyok, és egyáltalán nem tudok figyelni.",
    "К сожалению, сегодня я ужасно устал(а) и совсем не могу сосредоточиться."
  ],
  [
    19,
    133,
    "egyáltalán nem",
    "egyáltalán nem",
    "Sajnos ma borzasztóan fáradt vagyok, és egyáltalán nem tudok figyelni.",
    "К сожалению, сегодня я ужасно устал(а) и совсем не могу сосредоточиться."
  ],
  [
    19,
    232,
    "figyel",
    "figyelni",
    "Sajnos ma borzasztóan fáradt vagyok, és egyáltalán nem tudok figyelni.",
    "К сожалению, сегодня я ужасно устал(а) и совсем не могу сосредоточиться."
  ],
  [
    19,
    867,
    "ugye",
    "Ugye",
    "Ugye nem haragszol rám? Csak vicceltem. Nyugi, nincs semmi gond!",
    "Ты ведь не сердишься на меня? Я просто пошутил(а). Не волнуйся, всё в порядке!"
  ],
  [
    19,
    309,
    "haragszik",
    "haragszol",
    "Ugye nem haragszol rám? Csak vicceltem. Nyugi, nincs semmi gond!",
    "Ты ведь не сердишься на меня? Я просто пошутил(а). Не волнуйся, всё в порядке!"
  ],
  [
    19,
    922,
    "viccel",
    "vicceltem",
    "Ugye nem haragszol rám? Csak vicceltem. Nyugi, nincs semmi gond!",
    "Ты ведь не сердишься на меня? Я просто пошутил(а). Не волнуйся, всё в порядке!"
  ],
  [
    19,
    626,
    "Nyugi!",
    "Nyugi",
    "Ugye nem haragszol rám? Csak vicceltem. Nyugi, nincs semmi gond!",
    "Ты ведь не сердишься на меня? Я просто пошутил(а). Не волнуйся, всё в порядке!"
  ],
  [
    19,
    277,
    "gond",
    "gond",
    "Ugye nem haragszol rám? Csak vicceltem. Nyugi, nincs semmi gond!",
    "Ты ведь не сердишься на меня? Я просто пошутил(а). Не волнуйся, всё в порядке!"
  ],
  [
    20,
    981,
    "képernyő előtt",
    "képernyő előtt",
    "A képernyő előtt ülök, éppen internetezem. Mindjárt megírom az e-mailt.",
    "Я сижу перед экраном и сейчас пользуюсь интернетом. Сейчас напишу письмо."
  ],
  [
    20,
    171,
    "éppen",
    "éppen",
    "A képernyő előtt ülök, éppen internetezem. Mindjárt megírom az e-mailt.",
    "Я сижу перед экраном и сейчас пользуюсь интернетом. Сейчас напишу письмо."
  ],
  [
    20,
    365,
    "internetezik",
    "internetezem",
    "A képernyő előtt ülök, éppen internetezem. Mindjárt megírom az e-mailt.",
    "Я сижу перед экраном и сейчас пользуюсь интернетом. Сейчас напишу письмо."
  ],
  [
    20,
    579,
    "mindjárt",
    "Mindjárt",
    "A képernyő előtt ülök, éppen internetezem. Mindjárt megírom az e-mailt.",
    "Я сижу перед экраном и сейчас пользуюсь интернетом. Сейчас напишу письмо."
  ],
  [
    20,
    547,
    "megír (ír) valamit",
    "megírom az e-mailt",
    "A képernyő előtt ülök, éppen internetezem. Mindjárt megírom az e-mailt.",
    "Я сижу перед экраном и сейчас пользуюсь интернетом. Сейчас напишу письмо."
  ],
  [
    20,
    518,
    "mai",
    "mai",
    "A mai prezentációhoz egy táblázatot és egy rövid videót készítek.",
    "Для сегодняшней презентации я готовлю таблицу и короткое видео."
  ],
  [
    20,
    684,
    "prezentáció",
    "prezentációhoz",
    "A mai prezentációhoz egy táblázatot és egy rövid videót készítek.",
    "Для сегодняшней презентации я готовлю таблицу и короткое видео."
  ],
  [
    20,
    809,
    "táblázat",
    "táblázatot",
    "A mai prezentációhoz egy táblázatot és egy rövid videót készítek.",
    "Для сегодняшней презентации я готовлю таблицу и короткое видео."
  ],
  [
    20,
    926,
    "videó",
    "videót",
    "A mai prezentációhoz egy táblázatot és egy rövid videót készítek.",
    "Для сегодняшней презентации я готовлю таблицу и короткое видео."
  ],
  [
    21,
    895,
    "valahova",
    "valahova",
    "Szeretnék valahova elmenni, de ma dolgom van. Nemsokára több szabadidőm lesz.",
    "Я хотел(а) бы куда-нибудь сходить, но сегодня у меня дела. Скоро будет больше свободного времени."
  ],
  [
    21,
    158,
    "elmegy (megy)",
    "elmenni",
    "Szeretnék valahova elmenni, de ma dolgom van. Nemsokára több szabadidőm lesz.",
    "Я хотел(а) бы куда-нибудь сходить, но сегодня у меня дела. Скоро будет больше свободного времени."
  ],
  [
    21,
    116,
    "dolgom van",
    "dolgom van",
    "Szeretnék valahova elmenni, de ma dolgom van. Nemsokára több szabadidőm lesz.",
    "Я хотел(а) бы куда-нибудь сходить, но сегодня у меня дела. Скоро будет больше свободного времени."
  ],
  [
    21,
    612,
    "nemsokára",
    "Nemsokára",
    "Szeretnék valahova elmenni, de ma dolgom van. Nemsokára több szabadidőm lesz.",
    "Я хотел(а) бы куда-нибудь сходить, но сегодня у меня дела. Скоро будет больше свободного времени."
  ],
  [
    21,
    492,
    "legalább",
    "legalább",
    "Szeretnék legalább néhányszor lovagolni a nyáron. Kíváncsi vagyok, milyen érzés.",
    "Мне хотелось бы хотя бы несколько раз покататься верхом летом. Мне интересно, каково это."
  ],
  [
    21,
    610,
    "néhányszor",
    "néhányszor",
    "Szeretnék legalább néhányszor lovagolni a nyáron. Kíváncsi vagyok, milyen érzés.",
    "Мне хотелось бы хотя бы несколько раз покататься верхом летом. Мне интересно, каково это."
  ],
  [
    21,
    513,
    "lovagol",
    "lovagolni",
    "Szeretnék legalább néhányszor lovagolni a nyáron. Kíváncsi vagyok, milyen érzés.",
    "Мне хотелось бы хотя бы несколько раз покататься верхом летом. Мне интересно, каково это."
  ],
  [
    21,
    437,
    "kíváncsi",
    "Kíváncsi",
    "Szeretnék legalább néhányszor lovagolni a nyáron. Kíváncsi vagyok, milyen érzés.",
    "Мне хотелось бы хотя бы несколько раз покататься верхом летом. Мне интересно, каково это."
  ],
  [
    28,
    404,
    "Képzeld / Képzeljétek el!",
    "Képzeld el",
    "Képzeld el, hajnalban indultunk! Éjjel hirtelen elromlott az autó, és majdnem lekéstük a vonatot.",
    "Представь себе, мы выехали на рассвете! Ночью внезапно сломалась машина, и мы чуть не опоздали на поезд."
  ],
  [
    28,
    299,
    "hajnal",
    "hajnalban",
    "Képzeld el, hajnalban indultunk! Éjjel hirtelen elromlott az autó, és majdnem lekéstük a vonatot.",
    "Представь себе, мы выехали на рассвете! Ночью внезапно сломалась машина, и мы чуть не опоздали на поезд."
  ],
  [
    28,
    142,
    "éjjel",
    "Éjjel",
    "Képzeld el, hajnalban indultunk! Éjjel hirtelen elromlott az autó, és majdnem lekéstük a vonatot.",
    "Представь себе, мы выехали на рассвете! Ночью внезапно сломалась машина, и мы чуть не опоздали на поезд."
  ],
  [
    28,
    331,
    "hirtelen",
    "hirtelen",
    "Képzeld el, hajnalban indultunk! Éjjel hirtelen elromlott az autó, és majdnem lekéstük a vonatot.",
    "Представь себе, мы выехали на рассвете! Ночью внезапно сломалась машина, и мы чуть не опоздали на поезд."
  ],
  [
    28,
    520,
    "majdnem",
    "majdnem",
    "Képzeld el, hajnalban indultunk! Éjjel hirtelen elromlott az autó, és majdnem lekéstük a vonatot.",
    "Представь себе, мы выехали на рассвете! Ночью внезапно сломалась машина, и мы чуть не опоздали на поезд."
  ],
  [
    28,
    704,
    "rendőrautó",
    "rendőrautó",
    "A rendőrautó már ott állt, amikor odaértünk. Szerencsések voltunk, senki sem sérült meg.",
    "Полицейская машина уже стояла там, когда мы приехали. Нам повезло, никто не пострадал."
  ],
  [
    28,
    786,
    "szerencsés",
    "Szerencsések",
    "A rendőrautó már ott állt, amikor odaértünk. Szerencsések voltunk, senki sem sérült meg.",
    "Полицейская машина уже стояла там, когда мы приехали. Нам повезло, никто не пострадал."
  ],
  [
    30,
    324,
    "hegy",
    "hegy",
    "A hegy alatt folyó van, a parton zöld fű nő. Szép időben sokan jönnek ide.",
    "У подножия горы течёт река, на берегу растёт зелёная трава. В хорошую погоду сюда приезжает много людей."
  ],
  [
    30,
    247,
    "folyó",
    "folyó",
    "A hegy alatt folyó van, a parton zöld fű nő. Szép időben sokan jönnek ide.",
    "У подножия горы течёт река, на берегу растёт зелёная трава. В хорошую погоду сюда приезжает много людей."
  ],
  [
    30,
    264,
    "fű",
    "fű",
    "A hegy alatt folyó van, a parton zöld fű nő. Szép időben sokan jönnek ide.",
    "У подножия горы течёт река, на берегу растёт зелёная трава. В хорошую погоду сюда приезжает много людей."
  ],
  [
    30,
    661,
    "parlament",
    "parlament",
    "A parlament épülete mellett egy régi torony áll. A külföldi turisták az idegenvezetővel odamennek.",
    "Рядом со зданием парламента стоит старая башня. Иностранные туристы идут туда с экскурсоводом."
  ],
  [
    30,
    849,
    "torony",
    "torony",
    "A parlament épülete mellett egy régi torony áll. A külföldi turisták az idegenvezetővel odamennek.",
    "Рядом со зданием парламента стоит старая башня. Иностранные туристы идут туда с экскурсоводом."
  ],
  [
    30,
    473,
    "külföldi",
    "külföldi",
    "A parlament épülete mellett egy régi torony áll. A külföldi turisták az idegenvezetővel odamennek.",
    "Рядом со зданием парламента стоит старая башня. Иностранные туристы идут туда с экскурсоводом."
  ],
  [
    30,
    348,
    "idegenvezető",
    "idegenvezetővel",
    "A parlament épülete mellett egy régi torony áll. A külföldi turisták az idegenvezetővel odamennek.",
    "Рядом со зданием парламента стоит старая башня. Иностранные туристы идут туда с экскурсоводом."
  ],
  [
    30,
    629,
    "odamegy (megy)",
    "odamennek",
    "A parlament épülete mellett egy régi torony áll. A külföldi turisták az idegenvezetővel odamennek.",
    "Рядом со зданием парламента стоит старая башня. Иностранные туристы идут туда с экскурсоводом."
  ],
  [
    38,
    816,
    "tanterem",
    "tanteremben",
    "A tanteremben magyarul tanít a tanár. A mai órán a jelen idő és a ragozás a téma.",
    "В аудитории преподаватель учит на венгерском. На сегодняшнем уроке тема — настоящее время и спряжение."
  ],
  [
    38,
    815,
    "tanít",
    "tanít",
    "A tanteremben magyarul tanít a tanár. A mai órán a jelen idő és a ragozás a téma.",
    "В аудитории преподаватель учит на венгерском. На сегодняшнем уроке тема — настоящее время и спряжение."
  ],
  [
    38,
    379,
    "jelen idő",
    "jelen idő",
    "A tanteremben magyarul tanít a tanár. A mai órán a jelen idő és a ragozás a téma.",
    "В аудитории преподаватель учит на венгерском. На сегодняшнем уроке тема — настоящее время и спряжение."
  ],
  [
    38,
    693,
    "ragozás",
    "ragozás",
    "A tanteremben magyarul tanít a tanár. A mai órán a jelen idő és a ragozás a téma.",
    "В аудитории преподаватель учит на венгерском. На сегодняшнем уроке тема — настоящее время и спряжение."
  ],
  [
    38,
    655,
    "papírbolt",
    "papírboltban",
    "A papírboltban veszek egy radírt és füzetet. A következő szünetben megrajzolom a táblázatot.",
    "В магазине канцтоваров куплю ластик и тетрадь. На следующем перерыве нарисую таблицу."
  ],
  [
    38,
    691,
    "radír",
    "radírt",
    "A papírboltban veszek egy radírt és füzetet. A következő szünetben megrajzolom a táblázatot.",
    "В магазине канцтоваров куплю ластик и тетрадь. На следующем перерыве нарисую таблицу."
  ],
  [
    38,
    808,
    "szünet",
    "szünetben",
    "A papírboltban veszek egy radírt és füzetet. A következő szünetben megrajzolom a táblázatot.",
    "В магазине канцтоваров куплю ластик и тетрадь. На следующем перерыве нарисую таблицу."
  ],
  [
    38,
    694,
    "rajzol",
    "megrajzolom",
    "A papírboltban veszek egy radírt és füzetet. A következő szünetben megrajzolom a táblázatot.",
    "В магазине канцтоваров куплю ластик и тетрадь. На следующем перерыве нарисую таблицу."
  ],
  [
    41,
    216,
    "felmegy (megy)",
    "Menjen fel",
    "Menjen fel az első emeletre, majd jöjjön vissza és menjen le a földszintre.",
    "Поднимитесь на второй этаж (венгерский первый этаж над входом), затем вернитесь и спуститесь на уровень входа."
  ],
  [
    41,
    497,
    "lemegy (megy)",
    "menjen le",
    "Menjen fel az első emeletre, majd jöjjön vissza és menjen le a földszintre.",
    "Поднимитесь на второй этаж (венгерский первый этаж над входом), затем вернитесь и спуститесь на уровень входа."
  ],
  [
    41,
    408,
    "keresztül",
    "keresztül",
    "A téren keresztül megyünk, onnan pedig busszal haza. A barátom a várostól délre lakik.",
    "Мы идём через площадь, а оттуда на автобусе домой. Мой друг живёт к югу от города."
  ],
  [
    41,
    634,
    "onnan",
    "onnan",
    "A téren keresztül megyünk, onnan pedig busszal haza. A barátom a várostól délre lakik.",
    "Мы идём через площадь, а оттуда на автобусе домой. Мой друг живёт к югу от города."
  ],
  [
    41,
    316,
    "haza",
    "haza",
    "A téren keresztül megyünk, onnan pedig busszal haza. A barátom a várostól délre lakik.",
    "Мы идём через площадь, а оттуда на автобусе домой. Мой друг живёт к югу от города."
  ],
  [
    41,
    103,
    "dél",
    "délre",
    "A téren keresztül megyünk, onnan pedig busszal haza. A barátom a várostól délre lakik.",
    "Мы идём через площадь, а оттуда на автобусе домой. Мой друг живёт к югу от города."
  ],
  [
    45,
    1193,
    "ha nem baj",
    "Ha nem baj",
    "Ha nem baj, most becsöngetek a szomszédhoz. Megkérdezem tőle, hogy bejön-e hozzám.",
    "Если вы не против, сейчас позвоню соседу в дверь. Спрошу, зайдёт ли он ко мне."
  ],
  [
    45,
    98,
    "csönget",
    "becsöngetek",
    "Ha nem baj, most becsöngetek a szomszédhoz. Megkérdezem tőle, hogy bejön-e hozzám.",
    "Если вы не против, сейчас позвоню соседу в дверь. Спрошу, зайдёт ли он ко мне."
  ],
  [
    45,
    41,
    "bejön (jön)",
    "bejön-e",
    "Ha nem baj, most becsöngetek a szomszédhoz. Megkérdezem tőle, hogy bejön-e hozzám.",
    "Если вы не против, сейчас позвоню соседу в дверь. Спрошу, зайдёт ли он ко мне."
  ],
  [
    45,
    613,
    "néni",
    "néni",
    "A szomszéd néni sokáig beteg volt. Most már egészen jól érzi magát, és reméli, hogy hamarosan meggyógyul.",
    "Пожилая соседка долго болела. Теперь она чувствует себя вполне хорошо и надеется скоро выздороветь."
  ],
  [
    45,
    742,
    "sokáig",
    "sokáig",
    "A szomszéd néni sokáig beteg volt. Most már egészen jól érzi magát, és reméli, hogy hamarosan meggyógyul.",
    "Пожилая соседка долго болела. Теперь она чувствует себя вполне хорошо и надеется скоро выздороветь."
  ],
  [
    45,
    53,
    "beteg",
    "beteg",
    "A szomszéd néni sokáig beteg volt. Most már egészen jól érzi magát, és reméli, hogy hamarosan meggyógyul.",
    "Пожилая соседка долго болела. Теперь она чувствует себя вполне хорошо и надеется скоро выздороветь."
  ],
  [
    45,
    0,
    "(jól/rosszul) érzi magát",
    "jól érzi magát",
    "A szomszéd néni sokáig beteg volt. Most már egészen jól érzi magát, és reméli, hogy hamarosan meggyógyul.",
    "Пожилая соседка долго болела. Теперь она чувствует себя вполне хорошо и надеется скоро выздороветь."
  ],
  [
    45,
    561,
    "meggyógyul (gyógyul)",
    "meggyógyul",
    "A szomszéd néni sokáig beteg volt. Most már egészen jól érzi magát, és reméli, hogy hamarosan meggyógyul.",
    "Пожилая соседка долго болела. Теперь она чувствует себя вполне хорошо и надеется скоро выздороветь."
  ]
];
 const commonUsageRecall=[
  [
    55,
    5,
    4,
    "произнесите его по буквам"
  ],
  [
    985,
    5,
    4,
    "идентификационный номер"
  ],
  [
    158,
    39,
    21,
    "сходить"
  ],
  [
    116,
    39,
    21,
    "у вас дела"
  ],
  [
    816,
    43,
    38,
    "в какой аудитории"
  ],
  [
    808,
    43,
    38,
    "перерыв"
  ]
];
 assert.equal(commonUsageModels.length,85);
 assert.equal(new Set(commonUsageModels.map(r=>r[1])).size,85);
 for(const [lesson,index,head,form,hu,ru] of commonUsageModels){
  assert.equal(base[index][0],head);
  const pair=courses.A2[lesson-1].grammarTable.find(r=>r[0]===hu&&r[1]===ru);
  assert(pair&&inText(form,hu),head+' exact common usage model form');
  evidence(index,lesson,'reviewed-active-model',form,[pair]);
  (byEntry[index].reviewedActiveWave??=[]).push({lesson,form,hu,ru});
  (byEntry[index].reviewedCommonUsageWave??=[]).push({lesson,form,hu,ru});
 }
 assert.equal(commonUsageRecall.length,6);
 for(const [index,later,earlier,prompt] of commonUsageRecall){
  const source=byEntry[index].senseEvidence?.find(x=>x.kind==='reviewed-active-model'&&x.lesson===earlier);
  const target=courses.A2[later-1].composition[1];
  assert(source&&earlier<later&&target.includes('Короткая проверка памяти')&&target.includes('прежде чем смотреть на примеры')&&target.includes(prompt),byEntry[index].head+' earlier model and later prompt');
  (byEntry[index].laterRecall??=[]).push({earlier,later,prompt,hu:source.hu,ru:source.ru,beforeExamples:true,sourceKind:'reviewed-context-transfer'});
 }
 console.error('PASS: 85 exact common usage model links and 6 later transfer prompt links.');

 const cultureModels=[
  [
    14,
    498,
    "lengyel",
    "lengyel",
    "Az új kollégám lengyel, Lengyelországból érkezett. A szlovák kollégám Szlovákiában nőtt fel.",
    "Мой новый коллега поляк, он приехал из Польши. Мой словацкий коллега вырос в Словакии."
  ],
  [
    14,
    499,
    "Lengyelország",
    "Lengyelországból",
    "Az új kollégám lengyel, Lengyelországból érkezett. A szlovák kollégám Szlovákiában nőtt fel.",
    "Мой новый коллега поляк, он приехал из Польши. Мой словацкий коллега вырос в Словакии."
  ],
  [
    14,
    796,
    "szlovák",
    "szlovák",
    "Az új kollégám lengyel, Lengyelországból érkezett. A szlovák kollégám Szlovákiában nőtt fel.",
    "Мой новый коллега поляк, он приехал из Польши. Мой словацкий коллега вырос в Словакии."
  ],
  [
    14,
    797,
    "Szlovákia",
    "Szlovákiában",
    "Az új kollégám lengyel, Lengyelországból érkezett. A szlovák kollégám Szlovákiában nőtt fel.",
    "Мой новый коллега поляк, он приехал из Польши. Мой словацкий коллега вырос в Словакии."
  ],
  [
    14,
    636,
    "osztrák",
    "osztrák",
    "Az osztrák mérnök Bécsben lakik. Az egyik új munkatársunk cseh, a másik ukrán.",
    "Австрийский инженер живёт в Вене. Один из новых коллег чех, другой украинец."
  ],
  [
    14,
    83,
    "cseh",
    "cseh",
    "Az osztrák mérnök Bécsben lakik. Az egyik új munkatársunk cseh, a másik ukrán.",
    "Австрийский инженер живёт в Вене. Один из новых коллег чех, другой украинец."
  ],
  [
    14,
    870,
    "ukrán",
    "ukrán",
    "Az osztrák mérnök Bécsben lakik. Az egyik új munkatársunk cseh, a másik ukrán.",
    "Австрийский инженер живёт в Вене. Один из новых коллег чех, другой украинец."
  ],
  [
    14,
    49,
    "berlini",
    "berlini",
    "A berlini kollégám jogász. Egy debreceni ügyvéd is részt vesz a megbeszélésen.",
    "Мой коллега из Берлина — юрист. В совещании участвует и адвокат из Дебрецена."
  ],
  [
    14,
    101,
    "debreceni",
    "debreceni",
    "A berlini kollégám jogász. Egy debreceni ügyvéd is részt vesz a megbeszélésen.",
    "Мой коллега из Берлина — юрист. В совещании участвует и адвокат из Дебрецена."
  ],
  [
    14,
    381,
    "jogász",
    "jogász",
    "A berlini kollégám jogász. Egy debreceni ügyvéd is részt vesz a megbeszélésen.",
    "Мой коллега из Берлина — юрист. В совещании участвует и адвокат из Дебрецена."
  ],
  [
    14,
    889,
    "ügyvéd",
    "ügyvéd",
    "A berlini kollégám jogász. Egy debreceni ügyvéd is részt vesz a megbeszélésen.",
    "Мой коллега из Берлина — юрист. В совещании участвует и адвокат из Дебрецена."
  ],
  [
    25,
    339,
    "Horvátország",
    "Horvátországba",
    "Horvátországba utazunk, és horvát ételeket kóstolunk. Jövőre Görögországba szeretnénk menni, hogy görög zenét hallgassunk.",
    "Мы едем в Хорватию и пробуем хорватские блюда. В следующем году хотим поехать в Грецию, чтобы послушать греческую музыку."
  ],
  [
    25,
    338,
    "horvát",
    "horvát",
    "Horvátországba utazunk, és horvát ételeket kóstolunk. Jövőre Görögországba szeretnénk menni, hogy görög zenét hallgassunk.",
    "Мы едем в Хорватию и пробуем хорватские блюда. В следующем году хотим поехать в Грецию, чтобы послушать греческую музыку."
  ],
  [
    25,
    282,
    "Görögország",
    "Görögországba",
    "Horvátországba utazunk, és horvát ételeket kóstolunk. Jövőre Görögországba szeretnénk menni, hogy görög zenét hallgassunk.",
    "Мы едем в Хорватию и пробуем хорватские блюда. В следующем году хотим поехать в Грецию, чтобы послушать греческую музыку."
  ],
  [
    25,
    280,
    "görög",
    "görög",
    "Horvátországba utazunk, és horvát ételeket kóstolunk. Jövőre Görögországba szeretnénk menni, hogy görög zenét hallgassunk.",
    "Мы едем в Хорватию и пробуем хорватские блюда. В следующем году хотим поехать в Грецию, чтобы послушать греческую музыку."
  ],
  [
    25,
    234,
    "Finnország",
    "Finnországban",
    "Finnországban finn barátomnál aludtam. Onnan Észtországba utaztam az észt kollégámhoz.",
    "В Финляндии я остановился у финского друга. Оттуда поехал в Эстонию к эстонскому коллеге."
  ],
  [
    25,
    233,
    "finn",
    "finn",
    "Finnországban finn barátomnál aludtam. Onnan Észtországba utaztam az észt kollégámhoz.",
    "В Финляндии я остановился у финского друга. Оттуда поехал в Эстонию к эстонскому коллеге."
  ],
  [
    25,
    189,
    "Észtország",
    "Észtországba",
    "Finnországban finn barátomnál aludtam. Onnan Észtországba utaztam az észt kollégámhoz.",
    "В Финляндии я остановился у финского друга. Оттуда поехал в Эстонию к эстонскому коллеге."
  ],
  [
    25,
    188,
    "észt",
    "észt",
    "Finnországban finn barátomnál aludtam. Onnan Észtországba utaztam az észt kollégámhoz.",
    "В Финляндии я остановился у финского друга. Оттуда поехал в Эстонию к эстонскому коллеге."
  ],
  [
    25,
    336,
    "Hollandia",
    "Hollandiába",
    "Hollandiába vonatozom, ott holland barátok várnak. Utána Portugáliába repülök, ahol portugál családnál szállok meg.",
    "Я еду поездом в Нидерланды, там меня ждут голландские друзья. Потом лечу в Португалию, где остановлюсь у португальской семьи."
  ],
  [
    25,
    943,
    "vonatozik",
    "vonatozom",
    "Hollandiába vonatozom, ott holland barátok várnak. Utána Portugáliába repülök, ahol portugál családnál szállok meg.",
    "Я еду поездом в Нидерланды, там меня ждут голландские друзья. Потом лечу в Португалию, где остановлюсь у португальской семьи."
  ],
  [
    25,
    335,
    "holland",
    "holland",
    "Hollandiába vonatozom, ott holland barátok várnak. Utána Portugáliába repülök, ahol portugál családnál szállok meg.",
    "Я еду поездом в Нидерланды, там меня ждут голландские друзья. Потом лечу в Португалию, где остановлюсь у португальской семьи."
  ],
  [
    25,
    681,
    "Portugália",
    "Portugáliába",
    "Hollandiába vonatozom, ott holland barátok várnak. Utána Portugáliába repülök, ahol portugál családnál szállok meg.",
    "Я еду поездом в Нидерланды, там меня ждут голландские друзья. Потом лечу в Португалию, где остановлюсь у португальской семьи."
  ],
  [
    25,
    680,
    "portugál",
    "portugál",
    "Hollandiába vonatozom, ott holland barátok várnak. Utána Portugáliába repülök, ahol portugál családnál szállok meg.",
    "Я еду поездом в Нидерланды, там меня ждут голландские друзья. Потом лечу в Португалию, где остановлюсь у португальской семьи."
  ],
  [
    33,
    755,
    "svájci",
    "svájci",
    "Egy svájci barátom Svájcban él, de a testvére Svédországban dolgozik, és jól beszél svédül.",
    "Мой швейцарский друг живёт в Швейцарии, но его брат или сестра работает в Швеции и хорошо говорит по-шведски."
  ],
  [
    33,
    754,
    "Svájc",
    "Svájcban",
    "Egy svájci barátom Svájcban él, de a testvére Svédországban dolgozik, és jól beszél svédül.",
    "Мой швейцарский друг живёт в Швейцарии, но его брат или сестра работает в Швеции и хорошо говорит по-шведски."
  ],
  [
    33,
    756,
    "Svédország",
    "Svédországban",
    "Egy svájci barátom Svájcban él, de a testvére Svédországban dolgozik, és jól beszél svédül.",
    "Мой швейцарский друг живёт в Швейцарии, но его брат или сестра работает в Швеции и хорошо говорит по-шведски."
  ],
  [
    33,
    757,
    "svédül",
    "svédül",
    "Egy svájci barátom Svájcban él, de a testvére Svédországban dolgozik, és jól beszél svédül.",
    "Мой швейцарский друг живёт в Швейцарии, но его брат или сестра работает в Швеции и хорошо говорит по-шведски."
  ],
  [
    33,
    430,
    "kínai",
    "kínai",
    "A régi egyetemi barátom kínai, most Ázsiában dolgozik. Egy ázsiai étteremben találkoztunk egy török ismerősünkkel.",
    "Мой старый университетский друг китаец, сейчас он работает в Азии. В азиатском ресторане мы встретили нашего турецкого знакомого."
  ],
  [
    33,
    30,
    "Ázsia",
    "Ázsiában",
    "A régi egyetemi barátom kínai, most Ázsiában dolgozik. Egy ázsiai étteremben találkoztunk egy török ismerősünkkel.",
    "Мой старый университетский друг китаец, сейчас он работает в Азии. В азиатском ресторане мы встретили нашего турецкого знакомого."
  ],
  [
    33,
    31,
    "ázsiai",
    "ázsiai",
    "A régi egyetemi barátom kínai, most Ázsiában dolgozik. Egy ázsiai étteremben találkoztunk egy török ismerősünkkel.",
    "Мой старый университетский друг китаец, сейчас он работает в Азии. В азиатском ресторане мы встретили нашего турецкого знакомого."
  ],
  [
    33,
    853,
    "török",
    "török",
    "A régi egyetemi barátom kínai, most Ázsiában dolgozik. Egy ázsiai étteremben találkoztunk egy török ismerősünkkel.",
    "Мой старый университетский друг китаец, сейчас он работает в Азии. В азиатском ресторане мы встретили нашего турецкого знакомого."
  ],
  [
    17,
    136,
    "egyiptomi",
    "egyiptomi",
    "A könyvesboltban megismertem egy egyiptomi írót. Egy afrikai utazásról és az egyiptomi piramisokról mesélt.",
    "В книжном магазине я познакомился/познакомилась с египетским писателем. Он рассказал о путешествии по Африке и египетских пирамидах."
  ],
  [
    17,
    366,
    "író",
    "írót",
    "A könyvesboltban megismertem egy egyiptomi írót. Egy afrikai utazásról és az egyiptomi piramisokról mesélt.",
    "В книжном магазине я познакомился/познакомилась с египетским писателем. Он рассказал о путешествии по Африке и египетских пирамидах."
  ],
  [
    17,
    2,
    "afrikai",
    "afrikai",
    "A könyvesboltban megismertem egy egyiptomi írót. Egy afrikai utazásról és az egyiptomi piramisokról mesélt.",
    "В книжном магазине я познакомился/познакомилась с египетским писателем. Он рассказал о путешествии по Африке и египетских пирамидах."
  ],
  [
    17,
    671,
    "piramis",
    "piramisokról",
    "A könyvesboltban megismertem egy egyiptomi írót. Egy afrikai utazásról és az egyiptomi piramisokról mesélt.",
    "В книжном магазине я познакомился/познакомилась с египетским писателем. Он рассказал о путешествии по Африке и египетских пирамидах."
  ],
  [
    17,
    201,
    "fantasztikus",
    "fantasztikus",
    "Az esti színházi műsor fantasztikus volt. A színésznő arab zenéről beszélt, majd a művészek érdekes hangszereket mutattak be.",
    "Вечерняя театральная программа была потрясающей. Актриса рассказала об арабской музыке, затем артисты показали интересные музыкальные инструменты."
  ],
  [
    17,
    794,
    "színésznő",
    "színésznő",
    "Az esti színházi műsor fantasztikus volt. A színésznő arab zenéről beszélt, majd a művészek érdekes hangszereket mutattak be.",
    "Вечерняя театральная программа была потрясающей. Актриса рассказала об арабской музыке, затем артисты показали интересные музыкальные инструменты."
  ],
  [
    17,
    17,
    "arab",
    "arab",
    "Az esti színházi műsor fantasztikus volt. A színésznő arab zenéről beszélt, majd a művészek érdekes hangszereket mutattak be.",
    "Вечерняя театральная программа была потрясающей. Актриса рассказала об арабской музыке, затем артисты показали интересные музыкальные инструменты."
  ],
  [
    17,
    596,
    "művész",
    "művészek",
    "Az esti színházi műsor fantasztikus volt. A színésznő arab zenéről beszélt, majd a művészek érdekes hangszereket mutattak be.",
    "Вечерняя театральная программа была потрясающей. Актриса рассказала об арабской музыке, затем артисты показали интересные музыкальные инструменты."
  ],
  [
    17,
    306,
    "hangszer",
    "hangszereket",
    "Az esti színházi műsor fantasztikus volt. A színésznő arab zenéről beszélt, majd a művészek érdekes hangszereket mutattak be.",
    "Вечерняя театральная программа была потрясающей. Актриса рассказала об арабской музыке, затем артисты показали интересные музыкальные инструменты."
  ],
  [
    43,
    521,
    "majom",
    "majmot",
    "Az állatkertben a majmot, a tigrist és a tevét is megnézhetjük, de tilos etetni az állatokat.",
    "В зоопарке можно посмотреть на обезьяну, тигра и верблюда, но кормить животных запрещено."
  ],
  [
    43,
    839,
    "tigris",
    "tigrist",
    "Az állatkertben a majmot, a tigrist és a tevét is megnézhetjük, de tilos etetni az állatokat.",
    "В зоопарке можно посмотреть на обезьяну, тигра и верблюда, но кормить животных запрещено."
  ],
  [
    43,
    836,
    "teve",
    "tevét",
    "Az állatkertben a majmot, a tigrist és a tevét is megnézhetjük, de tilos etetni az állatokat.",
    "В зоопарке можно посмотреть на обезьяну, тигра и верблюда, но кормить животных запрещено."
  ],
  [
    43,
    79,
    "cirkusz",
    "cirkuszban",
    "A cirkuszban a műsor előtt azt kérik, hogy legyen csönd. A fotós nem használ vakut, amikor a kígyót fényképezi.",
    "В цирке перед представлением просят соблюдать тишину. Фотограф не пользуется вспышкой, когда фотографирует змею."
  ],
  [
    43,
    97,
    "csönd",
    "csönd",
    "A cirkuszban a műsor előtt azt kérik, hogy legyen csönd. A fotós nem használ vakut, amikor a kígyót fényképezi.",
    "В цирке перед представлением просят соблюдать тишину. Фотограф не пользуется вспышкой, когда фотографирует змею."
  ],
  [
    43,
    254,
    "fotós",
    "fotós",
    "A cirkuszban a műsor előtt azt kérik, hogy legyen csönd. A fotós nem használ vakut, amikor a kígyót fényképezi.",
    "В цирке перед представлением просят соблюдать тишину. Фотограф не пользуется вспышкой, когда фотографирует змею."
  ],
  [
    43,
    425,
    "kígyó",
    "kígyót",
    "A cirkuszban a műsor előtt azt kérik, hogy legyen csönd. A fotós nem használ vakut, amikor a kígyót fényképezi.",
    "В цирке перед представлением просят соблюдать тишину. Фотограф не пользуется вспышкой, когда фотографирует змею."
  ],
  [
    23,
    36,
    "barack",
    "Barackot",
    "Barackot szeretnék venni, és egy tököt is. — Őszibarackot vagy sárgabarackot? — Őszibarackot kérek, és egy üveg baracklevet.",
    "Я хочу купить персики или абрикосы и ещё тыкву. — Вам персики или абрикосы? — Персики, пожалуйста, и бутылку персикового сока."
  ],
  [
    23,
    851,
    "tök",
    "tököt",
    "Barackot szeretnék venni, és egy tököt is. — Őszibarackot vagy sárgabarackot? — Őszibarackot kérek, és egy üveg baracklevet.",
    "Я хочу купить персики или абрикосы и ещё тыкву. — Вам персики или абрикосы? — Персики, пожалуйста, и бутылку персикового сока."
  ],
  [
    23,
    37,
    "baracklé",
    "baracklevet",
    "Barackot szeretnék venni, és egy tököt is. — Őszibarackot vagy sárgabarackot? — Őszibarackot kérek, és egy üveg baracklevet.",
    "Я хочу купить персики или абрикосы и ещё тыкву. — Вам персики или абрикосы? — Персики, пожалуйста, и бутылку персикового сока."
  ],
  [
    23,
    345,
    "húszezres",
    "húszezres",
    "Van nálam egy húszezres és egy ötezres. Mennyibe kerül összesen a kosárban lévő áru?",
    "У меня есть купюра в двадцать тысяч и в пять тысяч форинтов. Сколько стоит весь товар в корзине?"
  ],
  [
    23,
    648,
    "ötezres",
    "ötezres",
    "Van nálam egy húszezres és egy ötezres. Mennyibe kerül összesen a kosárban lévő áru?",
    "У меня есть купюра в двадцать тысяч и в пять тысяч форинтов. Сколько стоит весь товар в корзине?"
  ],
  [
    23,
    646,
    "összesen",
    "összesen",
    "Van nálam egy húszezres és egy ötezres. Mennyibe kerül összesen a kosárban lévő áru?",
    "У меня есть купюра в двадцать тысяч и в пять тысяч форинтов. Сколько стоит весь товар в корзине?"
  ],
  [
    29,
    252,
    "forró",
    "forró",
    "Egy forró eszpresszót és egy mézes süteményt kérek. A barátom igazi magyar gulyást szeretne enni.",
    "Я заказываю горячий эспрессо и медовую выпечку. Мой друг хочет съесть настоящий венгерский суп-гуляш."
  ],
  [
    29,
    187,
    "eszpresszó",
    "eszpresszót",
    "Egy forró eszpresszót és egy mézes süteményt kérek. A barátom igazi magyar gulyást szeretne enni.",
    "Я заказываю горячий эспрессо и медовую выпечку. Мой друг хочет съесть настоящий венгерский суп-гуляш."
  ],
  [
    29,
    572,
    "mézes",
    "mézes",
    "Egy forró eszpresszót és egy mézes süteményt kérek. A barátom igazi magyar gulyást szeretne enni.",
    "Я заказываю горячий эспрессо и медовую выпечку. Мой друг хочет съесть настоящий венгерский суп-гуляш."
  ],
  [
    29,
    356,
    "igazi",
    "igazi",
    "Egy forró eszpresszót és egy mézes süteményt kérek. A barátom igazi magyar gulyást szeretne enni.",
    "Я заказываю горячий эспрессо и медовую выпечку. Мой друг хочет съесть настоящий венгерский суп-гуляш."
  ],
  [
    29,
    283,
    "gulyás",
    "gulyást",
    "Egy forró eszpresszót és egy mézes süteményt kérek. A barátom igazi magyar gulyást szeretne enni.",
    "Я заказываю горячий эспрессо и медовую выпечку. Мой друг хочет съесть настоящий венгерский суп-гуляш."
  ],
  [
    29,
    911,
    "vegán",
    "vegán",
    "A vegán vendég nem eszik húst, ezért más ételt választ. Én pörköltet kérek, és megiszom hozzá a gyümölcslevet.",
    "Гость-веган не ест мясо, поэтому выбирает другое блюдо. Я заказываю пёркёльт и выпиваю с ним фруктовый сок."
  ],
  [
    29,
    527,
    "más",
    "más ételt",
    "A vegán vendég nem eszik húst, ezért más ételt választ. Én pörköltet kérek, és megiszom hozzá a gyümölcslevet.",
    "Гость-веган не ест мясо, поэтому выбирает другое блюдо. Я заказываю пёркёльт и выпиваю с ним фруктовый сок."
  ],
  [
    29,
    683,
    "pörkölt",
    "pörköltet",
    "A vegán vendég nem eszik húst, ezért más ételt választ. Én pörköltet kérek, és megiszom hozzá a gyümölcslevet.",
    "Гость-веган не ест мясо, поэтому выбирает другое блюдо. Я заказываю пёркёльт и выпиваю с ним фруктовый сок."
  ],
  [
    29,
    548,
    "megiszik (iszik) valamit",
    "megiszom",
    "A vegán vendég nem eszik húst, ezért más ételt választ. Én pörköltet kérek, és megiszom hozzá a gyümölcslevet.",
    "Гость-веган не ест мясо, поэтому выбирает другое блюдо. Я заказываю пёркёльт и выпиваю с ним фруктовый сок."
  ],
  [
    32,
    618,
    "nyári",
    "nyári",
    "A nyári szabadság alatt a nyaralóban szeretnénk pihenni. Van medence, ahol délután fürödhetünk?",
    "Во время летнего отпуска мы хотим отдохнуть в дачном домике. Есть ли бассейн, в котором можно будет искупаться днём?"
  ],
  [
    32,
    617,
    "nyaraló",
    "nyaralóban",
    "A nyári szabadság alatt a nyaralóban szeretnénk pihenni. Van medence, ahol délután fürödhetünk?",
    "Во время летнего отпуска мы хотим отдохнуть в дачном домике. Есть ли бассейн, в котором можно будет искупаться днём?"
  ],
  [
    32,
    267,
    "fürdik",
    "fürödhetünk",
    "A nyári szabadság alatt a nyaralóban szeretnénk pihenni. Van medence, ahol délután fürödhetünk?",
    "Во время летнего отпуска мы хотим отдохнуть в дачном домике. Есть ли бассейн, в котором можно будет искупаться днём?"
  ],
  [
    40,
    398,
    "kedvenc",
    "kedvenc",
    "A kedvenc sportom a kosárlabda, de a vízilabda is érdekel: szívesen nézek meccseket. Jóga után jobban tudok mozogni.",
    "Мой любимый спорт — баскетбол, но меня интересует и водное поло: я охотно смотрю матчи. После йоги мне легче двигаться."
  ],
  [
    40,
    453,
    "kosárlabda",
    "kosárlabda",
    "A kedvenc sportom a kosárlabda, de a vízilabda is érdekel: szívesen nézek meccseket. Jóga után jobban tudok mozogni.",
    "Мой любимый спорт — баскетбол, но меня интересует и водное поло: я охотно смотрю матчи. После йоги мне легче двигаться."
  ],
  [
    40,
    941,
    "vízilabda",
    "vízilabda",
    "A kedvenc sportom a kosárlabda, de a vízilabda is érdekel: szívesen nézek meccseket. Jóga után jobban tudok mozogni.",
    "Мой любимый спорт — баскетбол, но меня интересует и водное поло: я охотно смотрю матчи. После йоги мне легче двигаться."
  ],
  [
    40,
    532,
    "meccs",
    "meccseket",
    "A kedvenc sportom a kosárlabda, de a vízilabda is érdekel: szívesen nézek meccseket. Jóga után jobban tudok mozogni.",
    "Мой любимый спорт — баскетбол, но меня интересует и водное поло: я охотно смотрю матчи. После йоги мне легче двигаться."
  ],
  [
    40,
    380,
    "jóga",
    "Jóga",
    "A kedvenc sportom a kosárlabda, de a vízilabda is érdekel: szívesen nézek meccseket. Jóga után jobban tudok mozogni.",
    "Мой любимый спорт — баскетбол, но меня интересует и водное поло: я охотно смотрю матчи. После йоги мне легче двигаться."
  ],
  [
    40,
    588,
    "mozog",
    "mozogni",
    "A kedvenc sportom a kosárlabda, de a vízilabda is érdekel: szívesen nézek meccseket. Jóga után jobban tudok mozogni.",
    "Мой любимый спорт — баскетбол, но меня интересует и водное поло: я охотно смотрю матчи. После йоги мне легче двигаться."
  ],
  [
    40,
    738,
    "sípálya",
    "sípályán",
    "A sípályán versenyt rendeznek. Hányszor voltál már ilyen versenyen?",
    "На лыжной трассе организуют соревнование. Сколько раз ты уже бывал(а) на таких соревнованиях?"
  ],
  [
    40,
    919,
    "verseny",
    "versenyt",
    "A sípályán versenyt rendeznek. Hányszor voltál már ilyen versenyen?",
    "На лыжной трассе организуют соревнование. Сколько раз ты уже бывал(а) на таких соревнованиях?"
  ],
  [
    40,
    308,
    "Hányszor?",
    "Hányszor",
    "A sípályán versenyt rendeznek. Hányszor voltál már ilyen versenyen?",
    "На лыжной трассе организуют соревнование. Сколько раз ты уже бывал(а) на таких соревнованиях?"
  ],
  [
    27,
    623,
    "nyugdíj",
    "nyugdíjat",
    "A nagypapám nyugdíjat kap, és a kertjében tyúkokat tart. Az almafa alatt egy játékautó van, az unokájáé.",
    "Мой дедушка получает пенсию и держит кур в своём саду. Под яблоней стоит игрушечная машинка, она принадлежит его внуку или внучке."
  ],
  [
    27,
    865,
    "tyúk",
    "tyúkokat",
    "A nagypapám nyugdíjat kap, és a kertjében tyúkokat tart. Az almafa alatt egy játékautó van, az unokájáé.",
    "Мой дедушка получает пенсию и держит кур в своём саду. Под яблоней стоит игрушечная машинка, она принадлежит его внуку или внучке."
  ],
  [
    27,
    12,
    "almafa",
    "almafa",
    "A nagypapám nyugdíjat kap, és a kertjében tyúkokat tart. Az almafa alatt egy játékautó van, az unokájáé.",
    "Мой дедушка получает пенсию и держит кур в своём саду. Под яблоней стоит игрушечная машинка, она принадлежит его внуку или внучке."
  ],
  [
    27,
    377,
    "játékautó",
    "játékautó",
    "A nagypapám nyugdíjat kap, és a kertjében tyúkokat tart. Az almafa alatt egy játékautó van, az unokájáé.",
    "Мой дедушка получает пенсию и держит кур в своём саду. Под яблоней стоит игрушечная машинка, она принадлежит его внуку или внучке."
  ],
  [
    27,
    643,
    "öreg",
    "öreg",
    "Az öreg bácsi szakálla fehér. A mellette ülő asszony nagyon szimpatikus.",
    "У пожилого мужчины белая борода. Женщина, которая сидит рядом с ним, очень приятная."
  ],
  [
    27,
    763,
    "szakáll",
    "szakálla",
    "Az öreg bácsi szakálla fehér. A mellette ülő asszony nagyon szimpatikus.",
    "У пожилого мужчины белая борода. Женщина, которая сидит рядом с ним, очень приятная."
  ],
  [
    27,
    21,
    "asszony",
    "asszony",
    "Az öreg bácsi szakálla fehér. A mellette ülő asszony nagyon szimpatikus.",
    "У пожилого мужчины белая борода. Женщина, которая сидит рядом с ним, очень приятная."
  ],
  [
    27,
    791,
    "szimpatikus",
    "szimpatikus",
    "Az öreg bácsi szakálla fehér. A mellette ülő asszony nagyon szimpatikus.",
    "У пожилого мужчины белая борода. Женщина, которая сидит рядом с ним, очень приятная."
  ],
  [
    38,
    273,
    "gimnázium",
    "gimnáziumban",
    "A gimnáziumban fizikát, matematikát és történelmet tanultam. A kollégiumban laktam.",
    "В гимназии я изучал(а) физику, математику и историю. Я жил(а) в общежитии."
  ],
  [
    38,
    236,
    "fizika",
    "fizikát",
    "A gimnáziumban fizikát, matematikát és történelmet tanultam. A kollégiumban laktam.",
    "В гимназии я изучал(а) физику, математику и историю. Я жил(а) в общежитии."
  ],
  [
    38,
    531,
    "matematika",
    "matematikát",
    "A gimnáziumban fizikát, matematikát és történelmet tanultam. A kollégiumban laktam.",
    "В гимназии я изучал(а) физику, математику и историю. Я жил(а) в общежитии."
  ],
  [
    38,
    855,
    "történelem",
    "történelmet",
    "A gimnáziumban fizikát, matematikát és történelmet tanultam. A kollégiumban laktam.",
    "В гимназии я изучал(а) физику, математику и историю. Я жил(а) в общежитии."
  ],
  [
    38,
    444,
    "kollégium",
    "kollégiumban",
    "A gimnáziumban fizikát, matematikát és történelmet tanultam. A kollégiumban laktam.",
    "В гимназии я изучал(а) физику, математику и историю. Я жил(а) в общежитии."
  ],
  [
    38,
    788,
    "szigorú",
    "szigorú",
    "A tanár szigorú, de igazságos. A szorgalmas diákok a menzán ebédelnek, majd folytatják a feladatot.",
    "Учитель строгий, но справедливый. Прилежные ученики обедают в столовой, затем продолжают задание."
  ],
  [
    38,
    801,
    "szorgalmas",
    "szorgalmas",
    "A tanár szigorú, de igazságos. A szorgalmas diákok a menzán ebédelnek, majd folytatják a feladatot.",
    "Учитель строгий, но справедливый. Прилежные ученики обедают в столовой, затем продолжают задание."
  ],
  [
    38,
    566,
    "menza",
    "menzán",
    "A tanár szigorú, de igazságos. A szorgalmas diákok a menzán ebédelnek, majd folytatják a feladatot.",
    "Учитель строгий, но справедливый. Прилежные ученики обедают в столовой, затем продолжают задание."
  ],
  [
    36,
    992,
    "kedvenc évszak",
    "kedvenc évszakom",
    "A kedvenc évszakom a tél: hóembert építek, és este gyertyát gyújtok. Ősszel szeretem nézni a színes faleveleket.",
    "Моё любимое время года — зима: леплю снеговика, а вечером зажигаю свечу. Осенью я люблю смотреть на разноцветные листья."
  ],
  [
    36,
    333,
    "hóember",
    "hóembert",
    "A kedvenc évszakom a tél: hóembert építek, és este gyertyát gyújtok. Ősszel szeretem nézni a színes faleveleket.",
    "Моё любимое время года — зима: леплю снеговика, а вечером зажигаю свечу. Осенью я люблю смотреть на разноцветные листья."
  ],
  [
    36,
    170,
    "épít",
    "építek",
    "A kedvenc évszakom a tél: hóembert építek, és este gyertyát gyújtok. Ősszel szeretem nézni a színes faleveleket.",
    "Моё любимое время года — зима: леплю снеговика, а вечером зажигаю свечу. Осенью я люблю смотреть на разноцветные листья."
  ],
  [
    36,
    289,
    "gyertya",
    "gyertyát",
    "A kedvenc évszakom a tél: hóembert építek, és este gyertyát gyújtok. Ősszel szeretem nézni a színes faleveleket.",
    "Моё любимое время года — зима: леплю снеговика, а вечером зажигаю свечу. Осенью я люблю смотреть на разноцветные листья."
  ],
  [
    36,
    199,
    "falevél",
    "faleveleket",
    "A kedvenc évszakom a tél: hóembert építek, és este gyertyát gyújtok. Ősszel szeretem nézni a színes faleveleket.",
    "Моё любимое время года — зима: леплю снеговика, а вечером зажигаю свечу. Осенью я люблю смотреть на разноцветные листья."
  ]
];
 const cultureRecall=[
  [
    49,
    26,
    14,
    "из Берлина"
  ],
  [
    889,
    26,
    14,
    "адвоката"
  ],
  [
    101,
    26,
    14,
    "из Дебрецена"
  ],
  [
    794,
    31,
    17,
    "актрисы"
  ],
  [
    201,
    31,
    17,
    "потрясающей"
  ],
  [
    646,
    37,
    23,
    "в сумме"
  ],
  [
    345,
    37,
    23,
    "20 000"
  ],
  [
    648,
    37,
    23,
    "5 000"
  ]
];
 assert.equal(cultureModels.length,96);
 assert.equal(new Set(cultureModels.map(r=>r[1])).size,96);
 for(const [lesson,index,head,form,hu,ru] of cultureModels){
  assert.equal(base[index][0],head);
  const pair=courses.A2[lesson-1].grammarTable.find(r=>r[0]===hu&&r[1]===ru);
  assert(pair&&inText(form,hu),head+' exact cultural communication model form');
  evidence(index,lesson,'reviewed-active-model',form,[pair]);
  (byEntry[index].reviewedActiveWave??=[]).push({lesson,form,hu,ru});
  (byEntry[index].reviewedCultureWave??=[]).push({lesson,form,hu,ru});
 }
 assert.equal(cultureRecall.length,8);
 for(const [index,later,earlier,prompt] of cultureRecall){
  const source=byEntry[index].senseEvidence?.find(x=>x.kind==='reviewed-active-model'&&x.lesson===earlier);
  const target=courses.A2[later-1].composition[1];
  assert(source&&earlier<later&&target.includes('Короткая проверка памяти')&&target.includes('прежде чем смотреть на примеры')&&target.includes(prompt),byEntry[index].head+' earlier model and later prompt');
  (byEntry[index].laterRecall??=[]).push({earlier,later,prompt,hu:source.hu,ru:source.ru,beforeExamples:true,sourceKind:'reviewed-context-transfer'});
 }
 console.error('PASS: 96 exact cultural communication model links and 8 later transfer prompt links.');

 const remainingTermsModels=[
  [
    5,
    310,
    "háromnegyed",
    "Háromnegyed kilencre",
    "Háromnegyed kilencre kaptam időpontot a fodrászhoz. Még félóra van addig.",
    "Я записался/записалась к парикмахеру на 8:45 (без пятнадцати девять). До этого ещё полчаса."
  ],
  [
    5,
    238,
    "fodrász",
    "fodrászhoz",
    "Háromnegyed kilencre kaptam időpontot a fodrászhoz. Még félóra van addig.",
    "Я записался/записалась к парикмахеру на 8:45 (без пятнадцати девять). До этого ещё полчаса."
  ],
  [
    5,
    218,
    "félóra",
    "félóra",
    "Háromnegyed kilencre kaptam időpontot a fodrászhoz. Még félóra van addig.",
    "Я записался/записалась к парикмахеру на 8:45 (без пятнадцати девять). До этого ещё полчаса."
  ],
  [
    5,
    152,
    "életkor",
    "életkoromat",
    "Az időpontfoglalásnál megkérdezték az életkoromat. Sokat álltam sorban, mert én voltam az utolsó.",
    "При записи спросили мой возраст. Я долго стоял(а) в очереди, потому что был(а) последним(ей)."
  ],
  [
    5,
    745,
    "sor",
    "sorban",
    "Az időpontfoglalásnál megkérdezték az életkoromat. Sokat álltam sorban, mert én voltam az utolsó.",
    "При записи спросили мой возраст. Я долго стоял(а) в очереди, потому что был(а) последним(ей)."
  ],
  [
    5,
    886,
    "utolsó",
    "utolsó",
    "Az időpontfoglalásnál megkérdezték az életkoromat. Sokat álltam sorban, mert én voltam az utolsó.",
    "При записи спросили мой возраст. Я долго стоял(а) в очереди, потому что был(а) последним(ей)."
  ],
  [
    6,
    482,
    "lángos",
    "lángosra",
    "A lángosra fokhagymás olajat kérek. Van nálam egy százas és egy tízezres.",
    "На лангош я прошу чесночное масло. У меня есть монета в сто форинтов и купюра в десять тысяч."
  ],
  [
    6,
    631,
    "olaj",
    "olajat",
    "A lángosra fokhagymás olajat kérek. Van nálam egy százas és egy tízezres.",
    "На лангош я прошу чесночное масло. У меня есть монета в сто форинтов и купюра в десять тысяч."
  ],
  [
    6,
    771,
    "százas",
    "százas",
    "A lángosra fokhagymás olajat kérek. Van nálam egy százas és egy tízezres.",
    "На лангош я прошу чесночное масло. У меня есть монета в сто форинтов и купюра в десять тысяч."
  ],
  [
    6,
    844,
    "tízezres",
    "tízezres",
    "A lángosra fokhagymás olajat kérek. Van nálam egy százas és egy tízezres.",
    "На лангош я прошу чесночное масло. У меня есть монета в сто форинтов и купюра в десять тысяч."
  ],
  [
    6,
    510,
    "lista",
    "listámon",
    "A listámon van müzli, chips és egy csomag rágó. Ez elég hosszú lista, ugye?",
    "В моём списке мюсли, чипсы и упаковка жвачки. Это довольно длинный список, правда?"
  ],
  [
    6,
    598,
    "müzli",
    "müzli",
    "A listámon van müzli, chips és egy csomag rágó. Ez elég hosszú lista, ugye?",
    "В моём списке мюсли, чипсы и упаковка жвачки. Это довольно длинный список, правда?"
  ],
  [
    6,
    75,
    "chips",
    "chips",
    "A listámon van müzli, chips és egy csomag rágó. Ez elég hosszú lista, ugye?",
    "В моём списке мюсли, чипсы и упаковка жвачки. Это довольно длинный список, правда?"
  ],
  [
    6,
    692,
    "rágó",
    "rágó",
    "A listámon van müzli, chips és egy csomag rágó. Ez elég hosszú lista, ugye?",
    "В моём списке мюсли, чипсы и упаковка жвачки. Это довольно длинный список, правда?"
  ],
  [
    6,
    147,
    "elég",
    "elég hosszú",
    "A listámon van müzli, chips és egy csomag rágó. Ez elég hosszú lista, ugye?",
    "В моём списке мюсли, чипсы и упаковка жвачки. Это довольно длинный список, правда?"
  ],
  [
    7,
    70,
    "buszozik",
    "buszozom",
    "A pályaudvarra gyakran buszozom, de ma a taxisofőr visz ki. A taxis ismeri a rövidebb utat.",
    "До вокзала я часто езжу на автобусе, но сегодня меня отвезёт водитель такси. Таксист знает более короткий путь."
  ],
  [
    7,
    819,
    "taxisofőr",
    "taxisofőr",
    "A pályaudvarra gyakran buszozom, de ma a taxisofőr visz ki. A taxis ismeri a rövidebb utat.",
    "До вокзала я часто езжу на автобусе, но сегодня меня отвезёт водитель такси. Таксист знает более короткий путь."
  ],
  [
    7,
    818,
    "taxis",
    "taxis",
    "A pályaudvarra gyakran buszozom, de ma a taxisofőr visz ki. A taxis ismeri a rövidebb utat.",
    "До вокзала я часто езжу на автобусе, но сегодня меня отвезёт водитель такси. Таксист знает более короткий путь."
  ],
  [
    7,
    370,
    "ismer",
    "ismeri",
    "A pályaudvarra gyakran buszozom, de ma a taxisofőr visz ki. A taxis ismeri a rövidebb utat.",
    "До вокзала я часто езжу на автобусе, но сегодня меня отвезёт водитель такси. Таксист знает более короткий путь."
  ],
  [
    8,
    583,
    "modern",
    "modern",
    "A szerelő szerint modern a kávéautomata, de most borzasztó zajt csap. Nagyon hangos. Meg tudná nézni?",
    "По словам мастера, кофейный автомат современный, но сейчас он издаёт ужасный шум. Он очень громкий. Не могли бы вы посмотреть?"
  ],
  [
    8,
    393,
    "kávéautomata",
    "kávéautomata",
    "A szerelő szerint modern a kávéautomata, de most borzasztó zajt csap. Nagyon hangos. Meg tudná nézni?",
    "По словам мастера, кофейный автомат современный, но сейчас он издаёт ужасный шум. Он очень громкий. Не могли бы вы посмотреть?"
  ],
  [
    8,
    305,
    "hangos",
    "hangos",
    "A szerelő szerint modern a kávéautomata, de most borzasztó zajt csap. Nagyon hangos. Meg tudná nézni?",
    "По словам мастера, кофейный автомат современный, но сейчас он издаёт ужасный шум. Он очень громкий. Не могли бы вы посмотреть?"
  ],
  [
    8,
    66,
    "borzasztó",
    "borzasztó zajt",
    "A szerelő szerint modern a kávéautomata, de most borzasztó zajt csap. Nagyon hangos. Meg tudná nézni?",
    "По словам мастера, кофейный автомат современный, но сейчас он издаёт ужасный шум. Он очень громкий. Не могли бы вы посмотреть?"
  ],
  [
    8,
    517,
    "magnó",
    "magnó",
    "A régi magnó nem működik. Lehet, hogy ez a vezeték a hibás?",
    "Старый магнитофон не работает. Может быть, этот провод неисправен?"
  ],
  [
    8,
    494,
    "Lehet, hogy...",
    "Lehet, hogy",
    "A régi magnó nem működik. Lehet, hogy ez a vezeték a hibás?",
    "Старый магнитофон не работает. Может быть, этот провод неисправен?"
  ],
  [
    9,
    344,
    "húsvét",
    "Húsvétkor",
    "Húsvétkor idejössz hozzánk? Lesz házi sütemény, és a gyerekek is itt lesznek.",
    "На Пасху придёшь к нам? Будет домашняя выпечка, дети тоже будут здесь."
  ],
  [
    9,
    350,
    "idejön (jön)",
    "idejössz",
    "Húsvétkor idejössz hozzánk? Lesz házi sütemény, és a gyerekek is itt lesznek.",
    "На Пасху придёшь к нам? Будет домашняя выпечка, дети тоже будут здесь."
  ],
  [
    9,
    319,
    "házi",
    "házi",
    "Húsvétkor idejössz hozzánk? Lesz házi sütemény, és a gyerekek is itt lesznek.",
    "На Пасху придёшь к нам? Будет домашняя выпечка, дети тоже будут здесь."
  ],
  [
    9,
    728,
    "sehova (moving)",
    "sehova",
    "Nem akarok sehova menni ma este, csak pihenésre van szükségem. Holnap szívesen elmegyek a klubba.",
    "Сегодня вечером никуда не хочу идти, мне просто нужен отдых. Завтра охотно пойду в клуб."
  ],
  [
    9,
    1119,
    "pihenésre van szüksége",
    "pihenésre van szükségem",
    "Nem akarok sehova menni ma este, csak pihenésre van szükségem. Holnap szívesen elmegyek a klubba.",
    "Сегодня вечером никуда не хочу идти, мне просто нужен отдых. Завтра охотно пойду в клуб."
  ],
  [
    9,
    440,
    "klub",
    "klubba",
    "Nem akarok sehova menni ma este, csak pihenésre van szükségem. Holnap szívesen elmegyek a klubba.",
    "Сегодня вечером никуда не хочу идти, мне просто нужен отдых. Завтра охотно пойду в клуб."
  ],
  [
    11,
    662,
    "patika",
    "patikában",
    "A patikában azt kérdezték, milyen betegségem van. Influenza miatt jöttem, és fáj a gyomrom.",
    "В аптеке спросили, какое у меня заболевание. Я пришёл/пришла из-за гриппа, и у меня болит желудок."
  ],
  [
    11,
    54,
    "betegség",
    "betegségem",
    "A patikában azt kérdezték, milyen betegségem van. Influenza miatt jöttem, és fáj a gyomrom.",
    "В аптеке спросили, какое у меня заболевание. Я пришёл/пришла из-за гриппа, и у меня болит желудок."
  ],
  [
    11,
    361,
    "influenza",
    "Influenza",
    "A patikában azt kérdezték, milyen betegségem van. Influenza miatt jöttem, és fáj a gyomrom.",
    "В аптеке спросили, какое у меня заболевание. Я пришёл/пришла из-за гриппа, и у меня болит желудок."
  ],
  [
    11,
    293,
    "gyomor",
    "gyomrom",
    "A patikában azt kérdezték, milyen betegségem van. Influenza miatt jöttem, és fáj a gyomrom.",
    "В аптеке спросили, какое у меня заболевание. Я пришёл/пришла из-за гриппа, и у меня болит желудок."
  ],
  [
    11,
    780,
    "szemorvos",
    "szemorvos",
    "A szemorvos azt mondta, hogy sápadt vagyok. Elmeséltem neki, hogy a kórházban injekciót kaptam.",
    "Офтальмолог сказал, что я бледный/бледная. Я рассказал(а) ему, что в больнице мне сделали укол."
  ],
  [
    11,
    721,
    "sápadt",
    "sápadt",
    "A szemorvos azt mondta, hogy sápadt vagyok. Elmeséltem neki, hogy a kórházban injekciót kaptam.",
    "Офтальмолог сказал, что я бледный/бледная. Я рассказал(а) ему, что в больнице мне сделали укол."
  ],
  [
    11,
    362,
    "injekció",
    "injekciót",
    "A szemorvos azt mondta, hogy sápadt vagyok. Elmeséltem neki, hogy a kórházban injekciót kaptam.",
    "Офтальмолог сказал, что я бледный/бледная. Я рассказал(а) ему, что в больнице мне сделали укол."
  ],
  [
    12,
    509,
    "levetkőzik (vetkőzik)",
    "levetkőzöm",
    "A próbafülkében levetkőzöm, és felpróbálok egy másik ruhát. Egy pár cipőt is szeretnék.",
    "В примерочной я раздеваюсь и примеряю другую одежду. Я хотел(а) бы ещё пару обуви."
  ],
  [
    12,
    658,
    "pár",
    "pár",
    "A próbafülkében levetkőzöm, és felpróbálok egy másik ruhát. Egy pár cipőt is szeretnék.",
    "В примерочной я раздеваюсь и примеряю другую одежду. Я хотел(а) бы ещё пару обуви."
  ],
  [
    12,
    944,
    "vörös",
    "vörös",
    "Nem kérem ezt a vörös sálat. Van valami más? A rúzs színe sem tetszik.",
    "Я не хочу этот красный шарф. Есть что-нибудь другое? Цвет помады мне тоже не нравится."
  ],
  [
    12,
    528,
    "más",
    "valami más",
    "Nem kérem ezt a vörös sálat. Van valami más? A rúzs színe sem tetszik.",
    "Я не хочу этот красный шарф. Есть что-нибудь другое? Цвет помады мне тоже не нравится."
  ],
  [
    12,
    717,
    "rúzs",
    "rúzs",
    "Nem kérem ezt a vörös sálat. Van valami más? A rúzs színe sem tetszik.",
    "Я не хочу этот красный шарф. Есть что-нибудь другое? Цвет помады мне тоже не нравится."
  ],
  [
    13,
    642,
    "ön",
    "Ön",
    "Ön tudna segíteni? A véleménye fontos. A „Maga szerint?” kérdés helyett udvariasabban így kérdezek: „Ön szerint?”",
    "Не могли бы Вы помочь? Ваше мнение важно. Вместо «Maga szerint?» я вежливее спрашиваю: «Ön szerint?»"
  ],
  [
    13,
    515,
    "maga",
    "Maga szerint",
    "Ön tudna segíteni? A véleménye fontos. A „Maga szerint?” kérdés helyett udvariasabban így kérdezek: „Ön szerint?”",
    "Не могли бы Вы помочь? Ваше мнение важно. Вместо «Maga szerint?» я вежливее спрашиваю: «Ön szerint?»"
  ],
  [
    13,
    915,
    "vélemény",
    "véleménye",
    "Ön tudna segíteni? A véleménye fontos. A „Maga szerint?” kérdés helyett udvariasabban így kérdezek: „Ön szerint?”",
    "Не могли бы Вы помочь? Ваше мнение важно. Вместо «Maga szerint?» я вежливее спрашиваю: «Ön szerint?»"
  ],
  [
    13,
    1172,
    "szerintem jobb",
    "Szerintem jobb",
    "Szerintem jobb lenne holnap megbeszélni. A kollégám nem ért egyet velem, inkább másik időpontot választ.",
    "По-моему, лучше обсудить это завтра. Коллега не согласен со мной, он предпочитает выбрать другое время."
  ],
  [
    13,
    1171,
    "nem ért egyet",
    "nem ért egyet",
    "Szerintem jobb lenne holnap megbeszélni. A kollégám nem ért egyet velem, inkább másik időpontot választ.",
    "По-моему, лучше обсудить это завтра. Коллега не согласен со мной, он предпочитает выбрать другое время."
  ],
  [
    13,
    1175,
    "inkább választ",
    "inkább másik időpontot választ",
    "Szerintem jobb lenne holnap megbeszélni. A kollégám nem ért egyet velem, inkább másik időpontot választ.",
    "По-моему, лучше обсудить это завтра. Коллега не согласен со мной, он предпочитает выбрать другое время."
  ],
  [
    15,
    600,
    "napi",
    "napi",
    "A napi tervemet beírom a naptáramba. Reggel a tusolás után tojásrántottát eszem.",
    "Я записываю ежедневный план в свой календарь. Утром после душа ем яичницу-болтунью."
  ],
  [
    15,
    605,
    "naptár",
    "naptáramba",
    "A napi tervemet beírom a naptáramba. Reggel a tusolás után tojásrántottát eszem.",
    "Я записываю ежедневный план в свой календарь. Утром после душа ем яичницу-болтунью."
  ],
  [
    15,
    861,
    "tusolás",
    "tusolás",
    "A napi tervemet beírom a naptáramba. Reggel a tusolás után tojásrántottát eszem.",
    "Я записываю ежедневный план в свой календарь. Утром после душа ем яичницу-болтунью."
  ],
  [
    15,
    846,
    "tojásrántotta",
    "tojásrántottát",
    "A napi tervemet beírom a naptáramba. Reggel a tusolás után tojásrántottát eszem.",
    "Я записываю ежедневный план в свой календарь. Утром после душа ем яичницу-болтунью."
  ],
  [
    15,
    584,
    "mos",
    "mosok",
    "A munka után ruhát mosok. Megeszem a vacsorámat, majd ledőlök az ágyra, és egy kicsit fekszem.",
    "После работы стираю одежду. Съедаю ужин, затем ложусь на кровать и немного лежу."
  ],
  [
    15,
    545,
    "megeszik (eszik) valamit",
    "Megeszem",
    "A munka után ruhát mosok. Megeszem a vacsorámat, majd ledőlök az ágyra, és egy kicsit fekszem.",
    "После работы стираю одежду. Съедаю ужин, затем ложусь на кровать и немного лежу."
  ],
  [
    15,
    204,
    "fekszik",
    "fekszem",
    "A munka után ruhát mosok. Megeszem a vacsorámat, majd ledőlök az ágyra, és egy kicsit fekszem.",
    "После работы стираю одежду. Съедаю ужин, затем ложусь на кровать и немного лежу."
  ],
  [
    16,
    1043,
    "lakást megnéz",
    "megnézni a lakást",
    "Szeretném megnézni a lakást. Az ablak felett lámpa van, a földön pedig egy kis szőnyeg.",
    "Я хотел(а) бы осмотреть квартиру. Над окном лампа, а на полу небольшой ковёр."
  ],
  [
    16,
    210,
    "felett",
    "felett",
    "Szeretném megnézni a lakást. Az ablak felett lámpa van, a földön pedig egy kis szőnyeg.",
    "Я хотел(а) бы осмотреть квартиру. Над окном лампа, а на полу небольшой ковёр."
  ],
  [
    16,
    256,
    "föld",
    "földön",
    "Szeretném megnézni a lakást. Az ablak felett lámpa van, a földön pedig egy kis szőnyeg.",
    "Я хотел(а) бы осмотреть квартиру. Над окном лампа, а на полу небольшой ковёр."
  ],
  [
    16,
    269,
    "galamb",
    "galamb",
    "A ház előtt egy galamb és egy csiga van. A kertben egy levél hever a földön.",
    "Перед домом голубь и улитка. В саду на земле лежит лист растения."
  ],
  [
    16,
    88,
    "csiga",
    "csiga",
    "A ház előtt egy galamb és egy csiga van. A kertben egy levél hever a földön.",
    "Перед домом голубь и улитка. В саду на земле лежит лист растения."
  ],
  [
    16,
    506,
    "levél",
    "levél",
    "A ház előtt egy galamb és egy csiga van. A kertben egy levél hever a földön.",
    "Перед домом голубь и улитка. В саду на земле лежит лист растения."
  ],
  [
    19,
    730,
    "Semmi különös.",
    "Semmi különös",
    "Semmi különös. Csak unatkozom. Szóval keresek valamit, ami tényleg érdekel.",
    "Ничего особенного. Просто скучаю. Словом, ищу что-нибудь, что действительно меня интересует."
  ],
  [
    19,
    872,
    "unatkozik",
    "unatkozom",
    "Semmi különös. Csak unatkozom. Szóval keresek valamit, ami tényleg érdekel.",
    "Ничего особенного. Просто скучаю. Словом, ищу что-нибудь, что действительно меня интересует."
  ],
  [
    19,
    803,
    "szóval",
    "Szóval",
    "Semmi különös. Csak unatkozom. Szóval keresek valamit, ami tényleg érdekel.",
    "Ничего особенного. Просто скучаю. Словом, ищу что-нибудь, что действительно меня интересует."
  ],
  [
    19,
    15,
    "ami",
    "ami",
    "Semmi különös. Csak unatkozom. Szóval keresek valamit, ami tényleg érdekel.",
    "Ничего особенного. Просто скучаю. Словом, ищу что-нибудь, что действительно меня интересует."
  ],
  [
    19,
    827,
    "tényleg",
    "tényleg",
    "Semmi különös. Csak unatkozom. Szóval keresek valamit, ami tényleg érdekel.",
    "Ничего особенного. Просто скучаю. Словом, ищу что-нибудь, что действительно меня интересует."
  ],
  [
    19,
    574,
    "Micsoda?",
    "Micsoda",
    "Micsoda? Ez igaz? Komolyan mondod? Ez igazán nagyszerű hír!",
    "Что?! Это правда? Ты серьёзно? Это действительно замечательная новость!"
  ],
  [
    19,
    353,
    "igaz",
    "igaz",
    "Micsoda? Ez igaz? Komolyan mondod? Ez igazán nagyszerű hír!",
    "Что?! Это правда? Ты серьёзно? Это действительно замечательная новость!"
  ],
  [
    19,
    446,
    "komolyan",
    "Komolyan",
    "Micsoda? Ez igaz? Komolyan mondod? Ez igazán nagyszerű hír!",
    "Что?! Это правда? Ты серьёзно? Это действительно замечательная новость!"
  ],
  [
    19,
    354,
    "igazán",
    "igazán",
    "Micsoda? Ez igaz? Komolyan mondod? Ez igazán nagyszerű hír!",
    "Что?! Это правда? Ты серьёзно? Это действительно замечательная новость!"
  ],
  [
    19,
    599,
    "nagyszerű",
    "nagyszerű",
    "Micsoda? Ez igaz? Komolyan mondod? Ez igazán nagyszerű hír!",
    "Что?! Это правда? Ты серьёзно? Это действительно замечательная новость!"
  ],
  [
    22,
    577,
    "mindenhol",
    "Mindenhol",
    "Mindenhol kerestem, de semmilyen iratot nem találtam. A táska sincs itt, a kulcs se.",
    "Я искал(а) везде, но не нашёл/нашла никаких документов. Сумки здесь тоже нет, ключа тоже."
  ],
  [
    22,
    731,
    "semmilyen",
    "semmilyen",
    "Mindenhol kerestem, de semmilyen iratot nem találtam. A táska sincs itt, a kulcs se.",
    "Я искал(а) везде, но не нашёл/нашла никаких документов. Сумки здесь тоже нет, ключа тоже."
  ],
  [
    22,
    737,
    "sincs",
    "sincs",
    "Mindenhol kerestem, de semmilyen iratot nem találtam. A táska sincs itt, a kulcs se.",
    "Я искал(а) везде, но не нашёл/нашла никаких документов. Сумки здесь тоже нет, ключа тоже."
  ],
  [
    22,
    726,
    "se",
    "se",
    "Mindenhol kerestem, de semmilyen iratot nem találtam. A táska sincs itt, a kulcs se.",
    "Я искал(а) везде, но не нашёл/нашла никаких документов. Сумки здесь тоже нет, ключа тоже."
  ],
  [
    22,
    705,
    "rendőrség",
    "rendőrségen",
    "A rendőrségen egy másik személy táskáját mutatták meg. Megkérdezték, hogy az enyém-e.",
    "В полиции мне показали сумку другого человека и спросили, моя ли она."
  ],
  [
    22,
    777,
    "személy",
    "személy",
    "A rendőrségen egy másik személy táskáját mutatták meg. Megkérdezték, hogy az enyém-e.",
    "В полиции мне показали сумку другого человека и спросили, моя ли она."
  ],
  [
    24,
    512,
    "lovaglás",
    "lovaglásra",
    "A hétvégén lovaglásra megyünk, utána pihenés lesz. Nekem ez sokkal jobb, mint egész nap unatkozni.",
    "На выходных мы поедем на конную прогулку, затем будет отдых. Для меня это гораздо лучше, чем скучать весь день."
  ],
  [
    24,
    668,
    "pihenés",
    "pihenés",
    "A hétvégén lovaglásra megyünk, utána pihenés lesz. Nekem ez sokkal jobb, mint egész nap unatkozni.",
    "На выходных мы поедем на конную прогулку, затем будет отдых. Для меня это гораздо лучше, чем скучать весь день."
  ],
  [
    24,
    673,
    "pizzéria",
    "pizzériába",
    "Lehet, hogy esni fog az eső. A pizzériába megyünk, hogy ne maradjunk le a közös vacsoráról.",
    "Возможно, пойдёт дождь. Мы пойдём в пиццерию, чтобы не пропустить общий ужин."
  ],
  [
    24,
    1185,
    "lemarad valamiről",
    "maradjunk le a közös vacsoráról",
    "Lehet, hogy esni fog az eső. A pizzériába megyünk, hogy ne maradjunk le a közös vacsoráról.",
    "Возможно, пойдёт дождь. Мы пойдём в пиццерию, чтобы не пропустить общий ужин."
  ],
  [
    39,
    706,
    "repülőgépmodell",
    "repülőgépmodellt",
    "Egy repülőgépmodellt szeretnék venni a kisfiamnak, a másik gyerek egy sportautó makettjét kéri. A képeslapra azt írom: sok puszi!",
    "Я хотел(а) бы купить сыну модель самолёта, а другой ребёнок просит модель спортивной машины. На открытке пишу: целую!"
  ],
  [
    39,
    749,
    "sportautó",
    "sportautó",
    "Egy repülőgépmodellt szeretnék venni a kisfiamnak, a másik gyerek egy sportautó makettjét kéri. A képeslapra azt írom: sok puszi!",
    "Я хотел(а) бы купить сыну модель самолёта, а другой ребёнок просит модель спортивной машины. На открытке пишу: целую!"
  ],
  [
    39,
    690,
    "puszi",
    "puszi",
    "Egy repülőgépmodellt szeretnék venni a kisfiamnak, a másik gyerek egy sportautó makettjét kéri. A képeslapra azt írom: sok puszi!",
    "Я хотел(а) бы купить сыну модель самолёта, а другой ребёнок просит модель спортивной машины. На открытке пишу: целую!"
  ],
  [
    42,
    875,
    "úr",
    "urat",
    "Kérem, hívja vissza Kovács urat, amint lehet. Komoly ügyről van szó.",
    "Пожалуйста, перезвоните господину Ковачу, как только сможете. Речь идёт о серьёзном деле."
  ],
  [
    42,
    1191,
    "amint lehet",
    "amint lehet",
    "Kérem, hívja vissza Kovács urat, amint lehet. Komoly ügyről van szó.",
    "Пожалуйста, перезвоните господину Ковачу, как только сможете. Речь идёт о серьёзном деле."
  ],
  [
    42,
    445,
    "komoly",
    "Komoly",
    "Kérem, hívja vissza Kovács urat, amint lehet. Komoly ügyről van szó.",
    "Пожалуйста, перезвоните господину Ковачу, как только сможете. Речь идёт о серьёзном деле."
  ],
  [
    42,
    821,
    "tele",
    "tele",
    "Azt mondta, hogy tele van a busz, ezért sokszor kell várnia. Sajnos ma lemaradt a találkozóról.",
    "Он(а) сказал(а), что автобус переполнен, поэтому часто приходится ждать. К сожалению, сегодня он(а) пропустил(а) встречу."
  ],
  [
    42,
    743,
    "sokszor",
    "sokszor",
    "Azt mondta, hogy tele van a busz, ezért sokszor kell várnia. Sajnos ma lemaradt a találkozóról.",
    "Он(а) сказал(а), что автобус переполнен, поэтому часто приходится ждать. К сожалению, сегодня он(а) пропустил(а) встречу."
  ]
];
 const remainingTermsRecall=[
  [
    238,
    7,
    5,
    "к парикмахеру"
  ],
  [
    310,
    7,
    5,
    "без пятнадцати девять"
  ],
  [
    218,
    7,
    5,
    "полчаса"
  ],
  [
    1043,
    25,
    16,
    "осмотреть квартиру"
  ],
  [
    210,
    25,
    16,
    "над окном"
  ],
  [
    256,
    25,
    16,
    "на полу"
  ],
  [
    512,
    40,
    24,
    "верховую езду"
  ],
  [
    668,
    40,
    24,
    "отдых"
  ]
];
 assert.equal(remainingTermsModels.length,90);
 assert.equal(new Set(remainingTermsModels.map(r=>r[1])).size,90);
 for(const [lesson,index,head,form,hu,ru] of remainingTermsModels){
  assert.equal(base[index][0],head);
  const pair=courses.A2[lesson-1].grammarTable.find(r=>r[0]===hu&&r[1]===ru);
  assert(pair&&inText(form,hu),head+' exact remaining term model form');
  evidence(index,lesson,'reviewed-active-model',form,[pair]);
  (byEntry[index].reviewedActiveWave??=[]).push({lesson,form,hu,ru});
  (byEntry[index].reviewedRemainingTermsWave??=[]).push({lesson,form,hu,ru});
 }
 assert.equal(remainingTermsRecall.length,8);
 for(const [index,later,earlier,prompt] of remainingTermsRecall){
  const source=byEntry[index].senseEvidence?.find(x=>x.kind==='reviewed-active-model'&&x.lesson===earlier);
  const target=courses.A2[later-1].composition[1];
  assert(source&&earlier<later&&target.includes('Короткая проверка памяти')&&target.includes('прежде чем смотреть на примеры')&&target.includes(prompt),byEntry[index].head+' earlier model and later prompt');
  (byEntry[index].laterRecall??=[]).push({earlier,later,prompt,hu:source.hu,ru:source.ru,beforeExamples:true,sourceKind:'reviewed-context-transfer'});
 }
 console.error('PASS: 90 exact remaining term model links and 8 later transfer prompt links.');
 const finalDistinctModels=[
  [
    9,
    387,
    "kaja",
    "kaja",
    "Van otthon valami kaja? Vágok két szelet kenyeret, ha éhes vagy.",
    "Дома есть что-нибудь поесть? Я отрежу два ломтика хлеба, если ты голоден (голодна)."
  ],
  [
    9,
    893,
    "vág",
    "Vágok",
    "Van otthon valami kaja? Vágok két szelet kenyeret, ha éhes vagy.",
    "Дома есть что-нибудь поесть? Я отрежу два ломтика хлеба, если ты голоден (голодна)."
  ],
  [
    9,
    902,
    "vanília",
    "vaníliát",
    "A süteménybe egy kis vaníliát teszek. Kérsz belőle?",
    "Я добавлю немного ванили в выпечку. Хочешь попробовать?"
  ],
  [
    13,
    279,
    "gondolkodik / gondolkozik",
    "gondolkodom",
    "Még gondolkodom a válaszon. Megbeszélhetnénk holnap?",
    "Я ещё обдумываю ответ. Не могли бы мы обсудить это завтра?"
  ],
  [
    16,
    426,
    "kijön (jön)",
    "kijön",
    "A szomszéd kijön a házból, és köszön. Az utcán senki sem kiabál.",
    "Сосед выходит из дома и здоровается. На улице никто не кричит."
  ],
  [
    16,
    420,
    "kiabál",
    "kiabál",
    "A szomszéd kijön a házból, és köszön. Az utcán senki sem kiabál.",
    "Сосед выходит из дома и здоровается. На улице никто не кричит."
  ],
  [
    17,
    597,
    "művészet",
    "művészet",
    "A modern művészet érdekel. A kiállítás végén még beszélgethetünk a képekről.",
    "Меня интересует современное искусство. В конце выставки мы ещё можем поговорить о картинах."
  ],
  [
    17,
    910,
    "vég",
    "végén",
    "A modern művészet érdekel. A kiállítás végén még beszélgethetünk a képekről.",
    "Меня интересует современное искусство. В конце выставки мы ещё можем поговорить о картинах."
  ],
  [
    17,
    109,
    "diszkó",
    "diszkóba",
    "Régen gyakran jártam diszkóba. Most inkább a barátaimmal szórakozom egy koncerten.",
    "Раньше я часто ходил(а) на дискотеку. Сейчас предпочитаю веселиться с друзьями на концерте."
  ],
  [
    17,
    800,
    "szórakozik",
    "szórakozom",
    "Régen gyakran jártam diszkóba. Most inkább a barátaimmal szórakozom egy koncerten.",
    "Раньше я часто ходил(а) на дискотеку. Сейчас предпочитаю веселиться с друзьями на концерте."
  ],
  [
    17,
    871,
    "unalmas",
    "unalmas",
    "A film eleje unalmas, de aztán a főszereplő nagyon vicces történeteket mesél. A kedvenc viccemet is elmondja.",
    "Начало фильма скучное, но потом главный герой рассказывает очень смешные истории. Он рассказывает и мой любимый анекдот."
  ],
  [
    17,
    923,
    "vicces",
    "vicces",
    "A film eleje unalmas, de aztán a főszereplő nagyon vicces történeteket mesél. A kedvenc viccemet is elmondja.",
    "Начало фильма скучное, но потом главный герой рассказывает очень смешные истории. Он рассказывает и мой любимый анекдот."
  ],
  [
    17,
    921,
    "vicc",
    "viccemet",
    "A film eleje unalmas, de aztán a főszereplő nagyon vicces történeteket mesél. A kedvenc viccemet is elmondja.",
    "Начало фильма скучное, но потом главный герой рассказывает очень смешные истории. Он рассказывает и мой любимый анекдот."
  ],
  [
    18,
    479,
    "lábujj",
    "lábujjam",
    "Az egyik lábujjam és a jobb kezem egyik ujja fáj. Mikor tudja megnézni az orvos?",
    "У меня болят один палец на ноге и один палец правой руки. Когда врач сможет меня осмотреть?"
  ],
  [
    18,
    868,
    "ujj",
    "ujja",
    "Az egyik lábujjam és a jobb kezem egyik ujja fáj. Mikor tudja megnézni az orvos?",
    "У меня болят один палец на ноге и один палец правой руки. Когда врач сможет меня осмотреть?"
  ],
  [
    18,
    917,
    "vér",
    "vért",
    "Az orvos vért vesz, és meghallgatja, hogyan ver a szívem.",
    "Врач берёт кровь и слушает, как бьётся моё сердце."
  ],
  [
    18,
    795,
    "szív",
    "szívem",
    "Az orvos vért vesz, és meghallgatja, hogyan ver a szívem.",
    "Врач берёт кровь и слушает, как бьётся моё сердце."
  ],
  [
    18,
    292,
    "gyógyul",
    "gyógyul",
    "A beteg már jobban van, de lassan gyógyul. Még segítségre van szüksége.",
    "Пациенту уже лучше, но он выздоравливает медленно. Ему ещё нужна помощь."
  ],
  [
    18,
    807,
    "szükség",
    "szüksége",
    "A beteg már jobban van, de lassan gyógyul. Még segítségre van szüksége.",
    "Пациенту уже лучше, но он выздоравливает медленно. Ему ещё нужна помощь."
  ],
  [
    18,
    1124,
    "egészségesebben étkezik",
    "egészségesebben étkezem",
    "Mostanában egészségesebben étkezem, és figyelek arra, hogy elegendő folyadékot igyak. A testsúlyom változik: lassan fogyok.",
    "В последнее время я питаюсь здоровее и слежу за тем, чтобы пить достаточно жидкости. Мой вес меняется: я постепенно худею."
  ],
  [
    18,
    998,
    "elegendő folyadék",
    "elegendő folyadékot",
    "Mostanában egészségesebben étkezem, és figyelek arra, hogy elegendő folyadékot igyak. A testsúlyom változik: lassan fogyok.",
    "В последнее время я питаюсь здоровее и слежу за тем, чтобы пить достаточно жидкости. Мой вес меняется: я постепенно худею."
  ],
  [
    18,
    244,
    "fogy",
    "fogyok",
    "Mostanában egészségesebben étkezem, és figyelek arra, hogy elegendő folyadékot igyak. A testsúlyom változik: lassan fogyok.",
    "В последнее время я питаюсь здоровее и слежу за тем, чтобы пить достаточно жидкости. Мой вес меняется: я постепенно худею."
  ],
  [
    19,
    615,
    "normális",
    "Normális",
    "Normális, hogy néha izgulok. Nem vagyok lusta, csak ma nagyon fáradt vagyok.",
    "Нормально, что я иногда волнуюсь. Я не ленюсь, просто сегодня очень устал(а)."
  ],
  [
    19,
    514,
    "lusta",
    "lusta",
    "Normális, hogy néha izgulok. Nem vagyok lusta, csak ma nagyon fáradt vagyok.",
    "Нормально, что я иногда волнуюсь. Я не ленюсь, просто сегодня очень устал(а)."
  ],
  [
    19,
    630,
    "okos",
    "Okos",
    "Okos ötlet volt megkérdezni a kollégát. Például ő tudja, hol van a dokumentum.",
    "Разумно было спросить коллегу. Например, он знает, где документ."
  ],
  [
    19,
    664,
    "például",
    "Például",
    "Okos ötlet volt megkérdezni a kollégát. Például ő tudja, hol van a dokumentum.",
    "Разумно было спросить коллегу. Например, он знает, где документ."
  ],
  [
    24,
    110,
    "disznó",
    "disznókat",
    "A hétvégén egy gazdaságba megyünk, ahol disznókat is tartanak. Ha beteg az állat, állatorvoshoz viszik.",
    "На выходных мы поедем на ферму, где держат в том числе свиней. Если животное болеет, его отвозят к ветеринару."
  ],
  [
    24,
    11,
    "állatorvos",
    "állatorvoshoz",
    "A hétvégén egy gazdaságba megyünk, ahol disznókat is tartanak. Ha beteg az állat, állatorvoshoz viszik.",
    "На выходных мы поедем на ферму, где держат в том числе свиней. Если животное болеет, его отвозят к ветеринару."
  ],
  [
    24,
    746,
    "sovány",
    "sovány",
    "A menhelyen láttunk egy nagyon sovány macskát. A gondozó megmutatta, hol lakik.",
    "В приюте мы увидели очень худую кошку. Сотрудник приюта показал, где она живёт."
  ],
  [
    25,
    139,
    "Eiffel-torony",
    "Eiffel-tornyot",
    "Párizsban megnéztük az Eiffel-tornyot. Gyönyörű volt a kilátás a városra.",
    "В Париже мы посмотрели на Эйфелеву башню. Вид на город был великолепный."
  ],
  [
    25,
    295,
    "gyönyörű",
    "Gyönyörű",
    "Párizsban megnéztük az Eiffel-tornyot. Gyönyörű volt a kilátás a városra.",
    "В Париже мы посмотрели на Эйфелеву башню. Вид на город был великолепный."
  ],
  [
    25,
    758,
    "Sydney",
    "Sydney",
    "Sydney Ausztráliában van, New York pedig az USA-ban. Szeretnék egyszer körbeutazni a világot.",
    "Сидней находится в Австралии, а Нью-Йорк — в США. Я хотел(а) бы когда-нибудь объехать весь мир."
  ],
  [
    25,
    877,
    "USA",
    "USA-ban",
    "Sydney Ausztráliában van, New York pedig az USA-ban. Szeretnék egyszer körbeutazni a világot.",
    "Сидней находится в Австралии, а Нью-Йорк — в США. Я хотел(а) бы когда-нибудь объехать весь мир."
  ],
  [
    25,
    927,
    "világ",
    "világot",
    "Sydney Ausztráliában van, New York pedig az USA-ban. Szeretnék egyszer körbeutazni a világot.",
    "Сидней находится в Австралии, а Нью-Йорк — в США. Я хотел(а) бы когда-нибудь объехать весь мир."
  ],
  [
    26,
    892,
    "üzletember",
    "üzletember",
    "Az üzletember gyakran utazik a munkája miatt. Ma ő vezet, a kollégája mellette ül.",
    "Бизнесмен часто ездит в командировки. Сегодня он за рулём, его коллега сидит рядом."
  ],
  [
    26,
    920,
    "vezet",
    "vezet",
    "Az üzletember gyakran utazik a munkája miatt. Ma ő vezet, a kollégája mellette ül.",
    "Бизнесмен часто ездит в командировки. Сегодня он за рулём, его коллега сидит рядом."
  ],
  [
    28,
    876,
    "Úristen!",
    "Úristen",
    "Úristen, szörnyű volt a tegnapi vihar! Tűz ütött ki egy üres épületben, és hamar megérkezett a tűzoltóautó.",
    "Боже мой, вчерашняя буря была ужасной! В пустом здании начался пожар, и вскоре приехала пожарная машина."
  ],
  [
    28,
    806,
    "szörnyű",
    "szörnyű",
    "Úristen, szörnyű volt a tegnapi vihar! Tűz ütött ki egy üres épületben, és hamar megérkezett a tűzoltóautó.",
    "Боже мой, вчерашняя буря была ужасной! В пустом здании начался пожар, и вскоре приехала пожарная машина."
  ],
  [
    28,
    863,
    "tűz",
    "Tűz",
    "Úristen, szörnyű volt a tegnapi vihar! Tűz ütött ki egy üres épületben, és hamar megérkezett a tűzoltóautó.",
    "Боже мой, вчерашняя буря была ужасной! В пустом здании начался пожар, и вскоре приехала пожарная машина."
  ],
  [
    28,
    864,
    "tűzoltóautó",
    "tűzoltóautó",
    "Úristen, szörnyű volt a tegnapi vihar! Tűz ütött ki egy üres épületben, és hamar megérkezett a tűzoltóautó.",
    "Боже мой, вчерашняя буря была ужасной! В пустом здании начался пожар, и вскоре приехала пожарная машина."
  ],
  [
    28,
    325,
    "helikopter",
    "helikopter",
    "Egy helikopter szállt a város fölött, aztán eltűnt a felhők között.",
    "Над городом летел вертолёт, потом он исчез среди облаков."
  ],
  [
    28,
    765,
    "száll",
    "szállt",
    "Egy helikopter szállt a város fölött, aztán eltűnt a felhők között.",
    "Над городом летел вертолёт, потом он исчез среди облаков."
  ],
  [
    29,
    441,
    "koktél",
    "gyümölcskoktélt",
    "Kérek egy alkoholmentes gyümölcskoktélt. A barátom steaket választ a menüről.",
    "Мне, пожалуйста, безалкогольный фруктовый коктейль. Мой друг выбирает стейк из меню."
  ],
  [
    29,
    751,
    "steak",
    "steaket",
    "Kérek egy alkoholmentes gyümölcskoktélt. A barátom steaket választ a menüről.",
    "Мне, пожалуйста, безалкогольный фруктовый коктейль. Мой друг выбирает стейк из меню."
  ],
  [
    29,
    650,
    "pálinka",
    "pálinka",
    "A pálinka erős magyar szeszes ital; a szilvapálinka szilvából készül. Ebben a desszertben nincs alkohol?",
    "Палинка — крепкий венгерский алкогольный напиток, сливовую палинку делают из слив. В этом десерте нет алкоголя?"
  ],
  [
    29,
    790,
    "szilvapálinka",
    "szilvapálinka",
    "A pálinka erős magyar szeszes ital; a szilvapálinka szilvából készül. Ebben a desszertben nincs alkohol?",
    "Палинка — крепкий венгерский алкогольный напиток, сливовую палинку делают из слив. В этом десерте нет алкоголя?"
  ],
  [
    29,
    9,
    "alkohol",
    "alkohol",
    "A pálinka erős magyar szeszes ital; a szilvapálinka szilvából készül. Ebben a desszertben nincs alkohol?",
    "Палинка — крепкий венгерский алкогольный напиток, сливовую палинку делают из слив. В этом десерте нет алкоголя?"
  ],
  [
    30,
    712,
    "ronda",
    "ronda",
    "Szerintem ronda ez az üres épület, de a mellette lévő parkot szeretem.",
    "По-моему, это пустое здание некрасивое, но парк рядом с ним мне нравится."
  ],
  [
    31,
    883,
    "utcai",
    "utcai",
    "Kérjük, utcai cipőben ne lépjen a tornaterembe! Az edzőcipőt bent vegye fel.",
    "Пожалуйста, не входите в спортзал в уличной обуви! Наденьте спортивную обувь в помещении."
  ],
  [
    34,
    334,
    "Hold",
    "Holdat",
    "Még sosem láttam ilyen jól a Holdat. A múzeumban a Földről és a Napról is tanultunk.",
    "Я ещё никогда не видел(а) Луну так хорошо. В музее мы также узнали о Земле и Солнце."
  ],
  [
    34,
    255,
    "Föld",
    "Földről",
    "Még sosem láttam ilyen jól a Holdat. A múzeumban a Földről és a Napról is tanultunk.",
    "Я ещё никогда не видел(а) Луну так хорошо. В музее мы также узнали о Земле и Солнце."
  ],
  [
    38,
    107,
    "dialógus",
    "dialógust",
    "A tanfolyamon egy rövid dialógust írunk a párommal, majd hangosan elolvassuk.",
    "На курсе мы с партнёром пишем короткий диалог, затем читаем его вслух."
  ],
  [
    43,
    77,
    "cigarettázik",
    "cigarettázni",
    "Az étteremben tilos cigarettázni. Az épület más részein sem szabad dohányozni; a bejáratnál ne dobj el cigarettacsikket.",
    "В ресторане запрещено курить сигареты. В других частях здания тоже нельзя курить; не бросай окурки у входа."
  ],
  [
    43,
    114,
    "dohányzik",
    "dohányozni",
    "Az étteremben tilos cigarettázni. Az épület más részein sem szabad dohányozni; a bejáratnál ne dobj el cigarettacsikket.",
    "В ресторане запрещено курить сигареты. В других частях здания тоже нельзя курить; не бросай окурки у входа."
  ],
  [
    43,
    76,
    "cigaretta",
    "cigaretta",
    "A cigaretta nem való a játszótérre. A táblán ez áll: itt tilos a dohányzás.",
    "Сигарете не место на детской площадке. На табличке написано: здесь курение запрещено."
  ],
  [
    43,
    747,
    "sörözik",
    "sörözik",
    "A teraszon néhány vendég sörözik. A részeg vendég ne üljön volán mögé; kérjen taxit.",
    "На террасе несколько гостей пьют пиво. Пьяному посетителю не следует садиться за руль; пусть вызовет такси."
  ],
  [
    43,
    709,
    "részeg",
    "részeg",
    "A teraszon néhány vendég sörözik. A részeg vendég ne üljön volán mögé; kérjen taxit.",
    "На террасе несколько гостей пьют пиво. Пьяному посетителю не следует садиться за руль; пусть вызовет такси."
  ],
  [
    45,
    773,
    "szegény",
    "szegény",
    "Az egyesület a szegény családokat támogatja. Egy gazdag vállalkozó is segített az adománygyűjtésben.",
    "Организация поддерживает бедные семьи. В сборе пожертвований помог и состоятельный предприниматель."
  ],
  [
    45,
    271,
    "gazdag",
    "gazdag",
    "Az egyesület a szegény családokat támogatja. Egy gazdag vállalkozó is segített az adománygyűjtésben.",
    "Организация поддерживает бедные семьи. В сборе пожертвований помог и состоятельный предприниматель."
  ]
];
 const finalDistinctRecall=[
  [
    923,
    33,
    17,
    "смешной"
  ],
  [
    871,
    33,
    17,
    "скучный фильм"
  ],
  [
    758,
    44,
    25,
    "Сидней"
  ],
  [
    139,
    44,
    25,
    "Эйфелеву башню"
  ],
  [
    292,
    45,
    18,
    "выздоравливает"
  ],
  [
    807,
    45,
    18,
    "нужна помощь"
  ]
];
 assert.equal(finalDistinctModels.length,59);
 assert.equal(new Set(finalDistinctModels.map(r=>r[1])).size,59);
 for(const [lesson,index,head,form,hu,ru] of finalDistinctModels){
  assert.equal(base[index][0],head);
  const pair=courses.A2[lesson-1].grammarTable.find(r=>r[0]===hu&&r[1]===ru);
  assert(pair&&inText(form,hu),head+' exact final distinct model form');
  evidence(index,lesson,'reviewed-active-model',form,[pair]);
  (byEntry[index].reviewedActiveWave??=[]).push({lesson,form,hu,ru});
  (byEntry[index].reviewedFinalDistinctWave??=[]).push({lesson,form,hu,ru});
 }
 assert.equal(finalDistinctRecall.length,6);
 for(const [index,later,earlier,prompt] of finalDistinctRecall){
  const source=byEntry[index].senseEvidence?.find(x=>x.kind==='reviewed-active-model'&&x.lesson===earlier);
  const target=courses.A2[later-1].composition[1];
  assert(source&&earlier<later&&target.includes('Короткая проверка памяти')&&target.includes('прежде чем смотреть на примеры')&&target.includes(prompt),byEntry[index].head+' earlier model and later prompt');
  (byEntry[index].laterRecall??=[]).push({earlier,later,prompt,hu:source.hu,ru:source.ru,beforeExamples:true,sourceKind:'reviewed-context-transfer'});
 }
 // Source row 524 is a second example of the exact same headword and meaning as 523.
 // Preserve both dictionary rows and original audio keys; do not inflate distinct sense coverage.
 assert.equal(base[524][0],base[523][0]);assert.equal(base[524][1],base[523][1]);
 assert.equal(base[524][0],'már');assert(byEntry[523].senseEvidence?.length);
 assert(!byEntry[524].senseEvidence?.length);
 byEntry[524].confirmedDuplicateAlias={canonicalIndex:523,head:base[523][0],meaning:base[523][1]};
 console.error('PASS: 59 final reviewed distinct meaning links, six later recall links, one exact duplicate source alias.');
 // Keep actual hidden-model transfer separate from earlier visible model and prompt counts.
 const transferEnv={window:{}};
 runInNewContext(read('a2-clothing-roleplay.js'),transferEnv);
 const hiddenTransfer=transferEnv.window.A2TransferRecall;
 assert.equal(Object.keys(hiddenTransfer).length,39);
 const hiddenTargets=new Set();
 for(const [id,task] of Object.entries(hiddenTransfer)){
  assert.equal(ids[task.lesson-1],id);
  for(const [index,earlier,head,form] of task.anchors){
   const entry=byEntry[index];assert.equal(base[index][0],head);
   assert(!hiddenTargets.has(index));hiddenTargets.add(index);
   assert(task.lesson-earlier>=3);
   const source=entry.senseEvidence?.find(e=>e.lesson===earlier);
   assert(source&& !entry.senseEvidence.some(e=>e.kind==='reviewed-active-model'),head+' earlier meaning not yet active-model reviewed');
   assert(!materials.some(m=>m.required.some(x=>norm(x.hu)===norm(entry.head)&&norm(x.ru)===norm(entry.meaning))),'Do not repeat an exact assessed card: '+head);
   const confirmed=evidence(index,task.lesson,'reviewed-hidden-transfer-model',form,[[task.hu,task.ru]]);
   entry.reviewedHiddenTransfer={earlier,later:task.lesson,form,sourceHu:source.hu,sourceRu:source.ru,prompt:task.prompt,hu:confirmed.hu,ru:confirmed.ru,initiallyHidden:true};
  }
 }
 assert.equal(hiddenTargets.size,113);
 console.error('PASS: 113 exact hidden-response transfer links across 39 lessons, earlier evidence, no exact assessed-card duplication.');
 const rows=byEntry.slice(0,1200);
 assert.equal(rows.length,1200);
 assert.equal(rows.filter(r=>r.senseEvidence?.length).length,1199);
 assert.equal(rows.filter(r=>r.confirmedDuplicateAlias).length,1);
 assert.equal(rows.filter(r=>r.senseEvidence?.length||r.confirmedDuplicateAlias).length,1200);
 assert.equal(new Set(base.slice(0,1200).map(r=>JSON.stringify(r.slice(0,2)))).size,1199,'Exact headword/meaning duplicate inventory');
 // Recalculate the previously reported raw union with the reviewed active-wave inflections included.
 report.base.cardContextOrReviewed=rows.filter(r=>r.required.length||r.optional.length||r.context.length||r.reviewed||r.reviewedProduction||r.reviewedMiddleProduction||r.reviewedExistingActive||r.reviewedExistingContext||r.reviewedPriorPairs?.length||r.reviewedActiveWave?.length).length;
 report.base.activeExactOrReviewed=rows.filter(r=>r.active.length||r.reviewed||r.reviewedProduction||r.reviewedMiddleProduction||r.reviewedExistingActive||r.reviewedPriorPairs?.some(x=>x.active)||r.reviewedActiveWave?.length).length;

 const modelLessons=r=>new Set([...r.active,r.reviewed?.lesson,r.reviewedProduction?.lesson,r.reviewedMiddleProduction?.lesson,r.reviewedExistingActive?.lesson,...(r.reviewedActiveWave||[]).map(x=>x.lesson),...(r.reviewedPriorPairs||[]).filter(x=>x.active).map(x=>x.lesson)].filter(Boolean));
 const candidates=rows.filter(r=>modelLessons(r).size);
 report.base.meaningAndRecall={
  rawActiveCandidates:candidates.length,
  rawActiveOneLesson:candidates.filter(r=>modelLessons(r).size===1).length,
  rawActiveMultipleLessons:candidates.filter(r=>modelLessons(r).size>=2).length,
  rawActiveSpanFourLessons:candidates.filter(r=>{const a=[...modelLessons(r)];return Math.max(...a)-Math.min(...a)>=4}).length,
  cleanHeadwordCardOrContext:rows.filter(r=>r.required.length||r.optional.length||r.cleanContext.length).length,
  confirmedBilingualSense:rows.filter(r=>r.senseEvidence?.length).length,
  confirmedHiddenTransferSense:rows.filter(r=>r.reviewedHiddenTransfer).length,
  confirmedActiveOrHiddenTransferSense:rows.filter(r=>r.senseEvidence?.some(e=>e.kind==='reviewed-active-model'||e.kind==='reviewed-hidden-transfer-model')).length,
  confirmedActiveModelSense:rows.filter(r=>r.senseEvidence?.some(e=>e.kind==='reviewed-active-model')).length,
  reviewedFinalDistinctWaveRows:rows.filter(r=>r.reviewedFinalDistinctWave?.length).length,
  confirmedDuplicateAliasRows:rows.filter(r=>r.confirmedDuplicateAlias).length,
  resolvedSourceRows:rows.filter(r=>r.senseEvidence?.length||r.confirmedDuplicateAlias).length,
  reviewedRemainingTermsWaveRows:rows.filter(r=>r.reviewedRemainingTermsWave?.length).length,
  reviewedCultureWaveRows:rows.filter(r=>r.reviewedCultureWave?.length).length,
  reviewedCommonUsageWaveRows:rows.filter(r=>r.reviewedCommonUsageWave?.length).length,
  reviewedDailyLifeWaveRows:rows.filter(r=>r.reviewedDailyLifeWave?.length).length,
  reviewedHealthBankWaveRows:rows.filter(r=>r.reviewedHealthBankWave?.length).length,
  reviewedInflectionPairRows:rows.filter(r=>r.reviewedInflectionPairs?.length).length,
  reviewedInflectionWaveRows:rows.filter(r=>r.reviewedInflectionWave?.length).length,
  reviewedRemainingPairRows:rows.filter(r=>r.reviewedRemainingPairs?.length).length,
  reviewedContrastWaveRows:rows.filter(r=>r.reviewedContrastWave?.length).length,
  reviewedPriorPairRows:rows.filter(r=>r.reviewedPriorPairs?.length).length,
  reviewedLateWaveRows:rows.filter(r=>r.reviewedLateWave?.length).length,
  confirmedActiveMultipleLessons:rows.filter(r=>new Set((r.senseEvidence||[]).filter(e=>e.kind==='reviewed-active-model').map(e=>e.lesson)).size>=2).length,
  confirmedActiveWithLaterPrompt:rows.filter(r=>r.senseEvidence?.some(e=>e.kind==='reviewed-active-model')&&r.laterRecall?.length).length,
  // This measures wording/links, NOT hidden-model retrieval or learner mastery.
  promptedRecallRows:rows.filter(r=>r.laterRecall?.length).length,
  activeWaveRows:rows.filter(r=>r.reviewedActiveWave?.length).length,
  selectionToActiveWaveRows:rows.filter(r=>r.reviewedSelection&&r.reviewedActiveWave?.length).length,
  confirmedSelectionSense:rows.filter(r=>r.reviewedSelection).length,
  reviewedRepeatSelectionRows:rows.filter(r=>r.reviewedRepeatSelection).length,
  selectionToLaterRecallRows:rows.filter(r=>r.laterRecall?.some(x=>x.sourceKind==='selection-feedback')).length,
  reviewedLaterRecallRows:rows.filter(r=>r.laterRecall?.length).length,
  beforeExamplesRecallRows:rows.filter(r=>r.laterRecall?.some(x=>x.beforeExamples)).length
 };
 console.error('PASS: bilingual meaning fixtures, speaker-label negative controls, rail retrieval prompt; raw candidates not mastery.');
}
if(process.argv.includes('--json'))console.log(JSON.stringify({report,entries:byEntry},null,2));
else console.log(JSON.stringify(report,null,2));
