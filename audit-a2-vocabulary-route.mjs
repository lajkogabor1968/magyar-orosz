import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
const read=p=>readFileSync(new URL(p,import.meta.url),'utf8');
const env={window:{}};
for(const name of ['data.js','ecl-vocab.js'])runInNewContext(read(name),env);
const base=JSON.parse(JSON.stringify(env.window.MAGYAR_OROSZ_DATA.A2));
assert.equal(base.length,1200,'Declared A2 base dictionary changed; review scope');
for(const name of ['quizlet-reviewed.js','quizlet-reviewed-2.js','quizlet-reviewed-3.js','quizlet-lesson-links.js','a1a2-tankonyvi-kiegeszites.js',process.env.A2_VOCAB_SOURCE||'a2-guided-lessons.js','a2-independent-listening.js'])runInNewContext(read(name),env);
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
function material(l,i){
 const id=ids[i],rows=rowsFor(i,'A2'),required=rows.slice(0,10),optional=rows.slice(10);
 const active=[...(l.grammarTable||[]).map(r=>r[0]),phrases?.[id]?.[0],...l.composition[2].split(/\s+\/\s+/)];
 const context=[...active,...l.dialogue,...l.reading.lines.map(r=>r[0]),...(l.preparation||[]).map(r=>r[0]),...rows.map(r=>r.example),...(independent?.[id]?.lines||[]).map(r=>r[0])];
 return {rows,required,optional,active,context,listen:listening?.[id]?.text};
}
const materials=courses.A2.map(material);
const byEntry=db.A2.map((r,i)=>{
 const head=norm(r[0]),sense=norm(r[1]),required=[],optional=[],exactSense=[],active=[],context=[],listeningText=[];
 for(const [j,l] of materials.entries()){
  if(l.required.some(x=>norm(x.hu)===head))required.push(j+1);
  if(l.optional.some(x=>norm(x.hu)===head))optional.push(j+1);
  if(l.rows.some(x=>norm(x.hu)===head&&norm(x.ru)===sense))exactSense.push(j+1);
  if(l.active.some(t=>inText(head,t)))active.push(j+1);
  if(l.context.some(t=>inText(head,t)))context.push(j+1);
  if(inText(head,l.listen))listeningText.push(j+1);
 }
 return {index:i,head:r[0],meaning:r[1],required,optional,exactSense,active,context,listeningText};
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
 report.base.reviewedExistingActive=existingActive.length;
 report.base.reviewedExistingContext=existingContext.length;
 report.base.cardContextOrReviewed=byEntry.slice(0,1200).filter(r=>r.required.length||r.optional.length||r.context.length||r.reviewed||r.reviewedProduction||r.reviewedExistingActive||r.reviewedExistingContext).length;
 report.base.activeExactOrReviewed=byEntry.slice(0,1200).filter(r=>r.active.length||r.reviewed||r.reviewedProduction||r.reviewedExistingActive).length;
}
if(process.argv.includes('--json'))console.log(JSON.stringify({report,entries:byEntry},null,2));
else console.log(JSON.stringify(report,null,2));
