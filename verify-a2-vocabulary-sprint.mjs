import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
const load=p=>{const env={window:{}};runInNewContext(readFileSync(new URL(p,import.meta.url),'utf8'),env);return JSON.parse(JSON.stringify(env.window))};
const {A2GrammarDrills:drills}=load('./a2-grammar-drills.js');
const data=load('./a2-guided-lessons.js');
const expected={
 "core-1": [
  "Nyárra egy utazást ___. (планирую)",
  "___ találkozunk. (на следующей неделе)",
  "Holnap időpontot ___. (согласуем)",
  "___, hogy holnap ráérek. (не уверен)"
 ],
 "core-2": [
  "A ___ van a lift. (в подъезде)",
  "Hol van a ___? (договор аренды квартиры)",
  "Megbeszéljük a ___? (дату заселения)",
  "Mennyi a ___ havonta? (плата за содержание дома)"
 ],
 "core-3": [
  "___ új helyen dolgoztam. (на прошлой неделе)",
  "Tegnap ___. (уехал)",
  "Tegnap szobát ___. (забронировал)",
  "A pályaudvaron egy ___ találkoztam. (со знакомым)"
 ],
 "parcel": [
  "Szeretnék ___ egy csomagot. (отправить почтой)",
  "Mennyibe kerül a ___? (ускоренная доставка)",
  "Megadom a ___. (адрес доставки)",
  "Holnap ___ a csomagot. (доставят)"
 ],
 "pharmacy": [
  "Fáj a ___. (зуб)",
  "Melyik polcon van a ___? (зубная паста)",
  "A ___ szeretnék időpontot kérni. (к стоматологу)",
  "Mit jelent az, hogy ___? (два раза в день)"
 ],
 "workhelp": [
  "Köszönöm a magyarázatot, most már ___. (понятно)",
  "Meg tudnád ___ ezt a mondatot? (повторить)",
  "Azt hiszem, ___ a kérdést. (неправильно понял)",
  "Szeretném ___ ezt az adatot. (уточнить)"
 ],
 "doctor": [
  "Megcsúsztam, és a földre ___. (упал)",
  "Mi a ___? (жалоба, симптом)",
  "A barátom rosszul ___ magát. (чувствует себя)",
  "Tegnap rosszul volt, ma már ___. (ему лучше)"
 ],
 "market-quantity": [
  "Ez a paprika túl ___ nekem. (острый)",
  "Nekem ___ ez a sajt. (нравится на вкус)",
  "Szeretnék friss ___ venni. (овощи)",
  "Milyen ___ kapható itt? (сладость)"
 ],
 "restaurant-order": [
  "Nem szeretem a ___. (фастфуд)",
  "Egy adag ___ krumplit kérek. (жареный)",
  "A céges ebéd után ___ kérek. (счёт-фактуру)",
  "Az ___ országonként különböznek. (пищевые привычки)"
 ],
 "moving-home": [
  "Holnap ___ a szerződést. (подпишем)",
  "Mennyi a ___? (ежемесячная арендная плата)",
  "A ___ külön fizetjük. (коммунальные расходы)",
  "Hol vannak a ___? (счётчики коммунальных услуг)"
 ],
 "course-enrolment": [
  "Röviden ___ a szöveget. (пересказываю вкратце)",
  "Meg tudja ___ a válaszát? (обосновать)",
  "Szeretnék ___ mondani. (мнение)",
  "___ ezzel a javaslattal. (согласен)"
 ],
 "phone-message": [
  "Szeretném ___ az ügyfélszolgálatot. (позвонить)",
  "Szeretnék ___ tenni. (подать жалобу)",
  "Tudna ___ javasolni? (решение)",
  "E-mailben kapok ___. (уведомление)"
 ]
};
const recall={
 "doctor": "Проверка памяти (по желанию, без оценки): прежде чем смотреть на примеры, сообщите, что у вас болит зуб, и попросите записать вас к стоматологу. Сравните с дополнительным спринтом урока 11. Ситуация вымышленная.",
 "course-enrolment": "Проверка памяти (по желанию, без оценки): прежде чем смотреть на примеры, поблагодарите преподавателя за объяснение, скажите, что теперь понятно, и попросите повторить ещё одно предложение. Сравните с дополнительным спринтом урока 13.",
 "sports": "Проверка памяти (по желанию, без оценки): прежде чем смотреть на примеры, расскажите о вымышленной тренировке: вы поскользнулись и упали на землю, но теперь вам лучше. Сравните с дополнительным спринтом урока 18.",
 "restaurant-order": "Проверка памяти (по желанию, без оценки): прежде чем смотреть на примеры, скажите, что перец для вас слишком острый, но вкус блюда вам нравится. Сравните с дополнительным спринтом урока 23."
};
assert.equal(Object.keys(drills).length,46);
const nextExpected={
  "appointment": [
    "Van holnap ___? (свободное время для приёма)",
    "Mikor kezdődik az ___? (приём посетителей)",
    "Először ___ kell húzni. (талон электронной очереди)",
    "Ki kell töltenem az ___. (бланк)"
  ],
  "market": [
    "Kérek húsz deka ___. (грецких орехов)",
    "Mennyibe kerül egy kiló ___? (грибов)",
    "Szabad ___ ebből a sajtból? (попробовать на вкус)",
    "A ___ két kiló almát kér. (покупатель)"
  ],
  "train": [
    "A ___ elkéri a jegyet. (контролёр)",
    "A ___ szállunk le. (на конечной остановке)",
    "A ___ miatt késik a busz. (дорожная пробка)",
    "Gyalog megyek a ___. (на железнодорожную станцию)"
  ],
  "repair": [
    "A fürdőszobában ___ a csap. (капает)",
    "Tegnap ___ a mosógép. (сломалась)",
    "A hiba miatt ___ hívok. (электрика)",
    "Este ___ a villanyt. (включаю)"
  ],
  "invitation": [
    "Holnap ___ sütök. (шоколадный торт)",
    "Hozok néhány ___. (солёных булочек)",
    "Szombaton lesz Anna ___. (именины)",
    "Pénteken ___ megyünk. (на вечеринку)"
  ],
  "lost": [
    "Ez a fekete táska az ___. (моя)",
    "Ez a kulcs a ___? (твой)",
    "Ez a két bőrönd a ___. (наши)",
    "Az utcán ___ egy kulcsot. (нашёл/нашла)"
  ],
  "clothes": [
    "A kirakatban ___ ruhák vannak. (модные)",
    "Egy ___ blúzt keresek. (элегантную)",
    "Kérek egy meleg ___. (шарф)",
    "Sajnos ___ a nadrág. (порваны)"
  ],
  "new-colleague": [
    "Holnap egy állásinterjún ___ részt. (участвую)",
    "A cégnél ___ van. (гибкий рабочий график)",
    "Mikor van a ___? (день выплаты зарплаты)",
    "Mennyi a havi ___? (зарплата)"
  ],
  "weekday": [
    "Mindennap hatkor ___. (просыпаюсь)",
    "Reggeli előtt ___. (одеваюсь)",
    "Este tízkor ___. (ложусь спать)",
    "Elalvás előtt ___ a villanyt. (выключаю)"
  ],
  "neighbourhood": [
    "A bolt a ___ van. (на первом этаже, на уровне земли)",
    "A ___ sétálunk. (в центр города)",
    "A posta egy magas ___ mellett van. (здание)",
    "Hol van a legközelebbi ___? (парковка)"
  ]
};
Object.assign(expected,nextExpected);
const nextRecall={
  "professions-role": "Проверка памяти (по желанию, без оценки): прежде чем смотреть на примеры, скажите, что завтра будете проходить собеседование, и спросите, есть ли в компании гибкий рабочий график. Сравните с дополнительным спринтом урока 14.",
  "clothing-description": "Проверка памяти (по желанию, без оценки): прежде чем смотреть на примеры, попросите тёплый шарф и скажите продавцу, что брюки порваны. Сравните с дополнительным спринтом урока 12.",
  "directions": "Проверка памяти (по желанию, без оценки): прежде чем смотреть на примеры, объясните, что магазин находится на первом этаже (на уровне земли), и скажите, что затем идёте пешком в центр города. Сравните с дополнительным спринтом урока 16.",
  "help-neighbour": "Проверка памяти (по желанию, без оценки): прежде чем смотреть на примеры, разыграйте два отдельных обращения к соседу: сообщите, что в ванной капает кран, а затем попросите помочь найти электрика для другой неисправности. Сравните с дополнительным спринтом урока 8."
};
Object.assign(recall,nextRecall);
assert.equal(Object.keys(expected).length,22);
for(const [id,items] of Object.entries(drills)){
 assert.equal(items.length,expected[id]?8:4,id);
 if(!expected[id])continue;
 assert.deepEqual(items.slice(4).map(x=>x[0]),expected[id]);
 for(const [prompt,right,wrong1,wrong2,why] of items.slice(4)){
  assert.equal((prompt.match(/___/g)||[]).length,1);
  assert.equal(new Set([right,wrong1,wrong2]).size,3);
  assert.match(why,/[А-Яа-яЁё]/u);
 }
}
for(const [id,prompt] of Object.entries(recall)){
 const u=data.A2Units.find(u=>u.id===id);assert.ok(u);
 assert(u.lesson.composition[1].includes(' '+prompt));
 assert.match(prompt,/по желанию, без оценки.*прежде чем смотреть на примеры/);
}
if(process.env.A2_SPRINT_BASE&&process.env.A2_SPRINT_DRILLS_BASE){
 const baseline=load(process.env.A2_SPRINT_BASE),orig=load(process.env.A2_SPRINT_DRILLS_BASE);
 const result=JSON.parse(JSON.stringify(drills));
 for(const id of Object.keys(expected))result[id].splice(4);
 assert.deepEqual(result,orig.A2GrammarDrills,'Preserve every old grammar task and order.');
 for(const [id,prompt] of Object.entries(recall)){
  const u=data.A2Units.find(u=>u.id===id);u.lesson.composition[1]=u.lesson.composition[1].replace(' '+prompt,'');
 }
 assert.deepEqual(data,baseline,'Only four optional RU recall prompts may differ from earlier course data.');
}
if(process.env.A2_NEXT_BASE&&process.env.A2_NEXT_DRILLS_BASE){
 const baseline=load(process.env.A2_NEXT_BASE),orig=load(process.env.A2_NEXT_DRILLS_BASE);
 const stripped=JSON.parse(JSON.stringify(drills));
 for(const id of Object.keys(nextExpected))stripped[id].splice(4);
 assert.deepEqual(stripped,orig.A2GrammarDrills,'Preserve every old and first-wave sprint task.');
 const candidate=load('./a2-guided-lessons.js');
 for(const [id,prompt] of Object.entries(nextRecall)){
  const u=candidate.A2Units.find(u=>u.id===id);
  u.lesson.composition[1]=u.lesson.composition[1].replace(' '+prompt,'');
 }
 assert.deepEqual(candidate,baseline,'Only four next-wave optional RU recall prompts may differ from earlier data.');
}
console.log('PASS: 88 appended optional lexical selections, 8 earlier-to-later recall prompts; original A2 and sprint data preserved.');
