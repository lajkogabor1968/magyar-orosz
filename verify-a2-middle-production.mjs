import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
const load=p=>{const env={window:{}};runInNewContext(readFileSync(new URL(p,import.meta.url),'utf8'),env);return JSON.parse(JSON.stringify(env.window))};
const data=load('./a2-guided-lessons.js');
const expected={
 "invitation": {
  "models": [
   "Ha ráérsz, gyere át hozzánk vacsorára!",
   "A cukrászdában veszek egy citromtortát.",
   "Különleges ételt készítek a vendégeknek.",
   "A desszert legyen meglepetés!"
  ]
 },
 "lost": {
  "models": [
   "Elfelejtettem, hová tettem az irodakulcsomat.",
   "A bőröndöm barna, a fogantyúja fekete.",
   "Az enyémben van egy napszemüveg.",
   "A személyi igazolványomat is keresem."
  ]
 },
 "new-colleague": {
  "models": [
   "Tegnap aláírtam a munkaszerződésemet.",
   "Most teljes munkaidőben dolgozom, váltott műszakban.",
   "A munkarendem rugalmas: néha később kezdek.",
   "Múlt héten túlóráztam, holnap szabadságot kérek."
  ]
 },
 "weekday": {
  "models": [
   "Reggelente korán felkelek, és rendet rakok.",
   "Munka után házimunkát szoktam végezni.",
   "Hétfőn mosogatok, kedden porszívózom.",
   "Szombatonként takarítok, és rendszeresen mozgok."
  ]
 },
 "neighbourhood": {
  "models": [
   "A környéken kiadó lakást keresek.",
   "A lakás hatvan négyzetméteres és bútorral berendezett.",
   "Mennyi a bérleti díj és mennyi a rezsi?",
   "A ház előtt van parkolóhely. A lakásért kauciót kell fizetni."
  ]
 },
 "culture-leisure": {
  "models": [
   "Szeretem a vígjátékokat, de a színházi előadást is megnézném.",
   "A szabadidőmet gyakran természetfotózással töltöm.",
   "Egy magyar hagyományról szóló podcastot hallgatok.",
   "Az előadás előtt tájékozódom a programról."
  ],
  "recall": "Дополнительно, по желанию: прежде чем смотреть на примеры, пригласите друга на ужин после спектакля. 1) Скажите «если у тебя есть время»; 2) предложите купить десерт в кондитерской; 3) сравните фразы с уроком 9. Это самопроверка без оценки."
 },
 "doctor": {
  "models": [
   "Orrfolyásom és torokfájásom van.",
   "Az orvosi vizsgálat előtt megmérik a vérnyomásomat.",
   "Leírom a tüneteket, és elmondom, mennyi a testhőmérsékletem.",
   "Szeretnék orvosi igazolást kérni a betegszabadsághoz."
  ],
  "recall": "Дополнительно, по желанию: прежде чем смотреть на примеры, представьте, что больше не можете прийти на назначенный приём. 1) Попросите перенести запись; 2) отмените старое время и попросите записать на другое; 3) сравните с уроком 5. Это вымышленная языковая ситуация, без оценки."
 },
 "emotions": {
  "models": [
   "Ideges vagyok a vizsga előtt, de szerencsére van időm készülni.",
   "Ne haragudj! Nem akartalak megbántani.",
   "Tegnap rosszkedvű voltam, ma már nyugodt vagyok.",
   "Jókedvű vagyok, ezért sokat mosolygok."
  ]
 },
 "technology": {
  "models": [
   "Töltsd le a fájlt, majd csatold a mellékletet!",
   "Ne oszd meg a bejelentkezési adataidat!",
   "Ha megszakad az internetkapcsolat, indítsd újra a videóhívást!",
   "Nem sikerül belépnem, ezért megváltoztatom a jelszavamat."
  ]
 },
 "wishes": {
  "models": [
   "Ha külföldön élnék, új nyelvet tanulnék.",
   "Ha lenne több időm, a parton sétálnék.",
   "A jövőben szeretnék munkahelyet váltani.",
   "Vannak jövőbeli terveim, de még nem döntöttem el, mikor utazom el."
  ]
 },
 "lost-past": {
  "models": [
   "A pénztárnál hagytam a szatyromat.",
   "Amikor észrevettem, hogy hiányzik a szatyrom, visszamentem.",
   "A könyvtáros segített, és megtaláltam a szatyromat.",
   "Nem volt benne készpénz, csak egy zsebkendő."
  ],
  "recall": "Дополнительно, по желанию: прежде чем смотреть на примеры, представьте, что забыли чемодан в автобусе. 1) Назовите вещь; 2) уточните, что внутри солнцезащитные очки; 3) скажите, что ищете удостоверение личности. Сравните с уроком 10. Это самопроверка без оценки."
 },
 "market-quantity": {
  "models": [
   "Kérek húsz deka sajtot és fél kiló uborkát.",
   "Kérek három sárgabarackot és két fej fokhagymát.",
   "Hol van a zöldséges? Szeretnék egy kiló szilvát venni.",
   "Kártyával fizetek, és szeretnék vásárlást igazoló blokkot kérni."
  ],
  "recall": "Дополнительно, по желанию: прежде чем смотреть на примеры, представьте, что два продавца предлагают разные цены на яблоки. 1) Скажите, что сравниваете цены; 2) объясните, почему покупать более дорогие яблоки не стоит; 3) спросите, какие способы оплаты принимают. Сравните с уроком 6. Это самопроверка без оценки."
 }
};
assert.equal(Object.keys(expected).length,12);
for(const [id,p] of Object.entries(expected)){
 const u=data.A2Units.find(u=>u.id===id);assert.ok(u,id);
 const tail=u.lesson.grammarTable.slice(-4);
 assert.deepEqual(tail.map(r=>r[0]),p.models);
 assert.equal(tail.length,4);
 assert(!u.lesson.preparation.some(r=>p.models.includes(r[0])),id+' no new spoken preparation');
 for(const [hu,ru,tip] of tail)assert.ok(hu&&/[А-Яа-яЁё]/u.test(ru)&&/[А-Яа-яЁё]/u.test(tip));
 if(p.recall){assert(u.lesson.composition[1].endsWith(' '+p.recall));assert.match(p.recall,/по желанию: прежде чем смотреть на примеры/);}
}
if(process.env.A2_MIDDLE_BASE){
 const before=load(process.env.A2_MIDDLE_BASE),after=JSON.parse(JSON.stringify(data));
 for(const u of after.A2Units){const p=expected[u.id];if(!p)continue;u.lesson.grammarTable.splice(-4);if(p.recall)u.lesson.composition[1]=u.lesson.composition[1].slice(0,-p.recall.length-1);}
 assert.deepEqual(after,before,'Only 48 optional models and four optional recall prompts may differ from #57.');
 console.log('PASS: full previous A2 data exactly unchanged after removing additions.');
}
console.log('PASS: 12 A2 units, 48 new Hungarian/Russian models, 4 optional pre-example recall prompts.');
