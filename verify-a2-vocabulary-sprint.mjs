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
  "Röviden ___ a szöveget. (кратко излагаю основное)",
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
const thirdExpected={
  "culture-leisure": [
    "Szabadidőmben ___. (играю на гитаре)",
    "Szeretek ___ hallgatni. (классическую музыку)",
    "A barátom ___. (музыкант)",
    "Ki ez a ___? (актёр)"
  ],
  "emotions": [
    "___ vagyok magamra. (сердит)",
    "Nagyon ___ a jó hírnek. (радуюсь)",
    "___ vagyok a lányomra. (горжусь)",
    "___ volt ez a nap. (ужасный)"
  ],
  "technology": [
    "Hogyan tudok ___ egy fájlt? (загрузить)",
    "Meg tudja ___ a képernyőt? (включить демонстрацию)",
    "Hogyan állíthatom vissza az ___? (забытый пароль)",
    "___ kell az alkalmazást. (обновить)"
  ],
  "wishes": [
    "Szeretnék egy évig ___ dolgozni. (за границей)",
    "Jövőre a Balatonnál szeretnénk ___. (провести летний отпуск)",
    "A ___ szeretnék lakni. (на морском побережье)",
    "Van egy jó ___. (идея)"
  ],
  "lost-past": [
    "Tegnap a buszon ___ a táskámat. (оставил/оставила)",
    "___ sem találom a szemüvegemet. (нигде)",
    "Az asztalra ___ a telefonomat. (положил/положила)",
    "Biztosan ___ a lakásban van a kulcs. (где-то)"
  ],
  "weekend-future": [
    "Ha jó idő lesz, ___ megyünk. (на экскурсию)",
    "A hídon sok ___ megy át. (велосипедистов)",
    "Vasárnap az ___ sétálunk. (в лесу)",
    "Holnap ___ idő lesz. (солнечная)"
  ],
  "travel-personal": [
    "Két jegyet szeretnék ___. (забронировать)",
    "A repülőtéren ___ kell feladnunk. (багаж)",
    "Hol van a ___? (ручная кладь)",
    "Megmutatná az ___? (ваш заграничный паспорт)"
  ],
  "professions-role": [
    "Egy kis ___ dolgozom. (в компании)",
    "A bátyám egy ___ dolgozik. (на заводе)",
    "Öt éve ___ dolgozom. (инженером)",
    "A raktárban ___ kell viselni. (рабочую одежду)"
  ],
  "family-possessive": [
    "Az ___ szombaton jön hozzánk. (мой отец)",
    "A kislányunk ___ lesz. (пятилетней)",
    "A családban két ___ született. (малыша)",
    "Vasárnap ___ a nagyszüleinket. (навестим)"
  ],
  "memorable-day": [
    "Reggel hétkor ___ otthonról. (отправился/отправилась)",
    "___ megint találkoztunk. (на следующий день)",
    "A vonat a vártnál ___ érkezett. (раньше)",
    "___ kellett, mert késésben voltam. (спешить)"
  ],
  "city-village": [
    "Egy kis ___ nőttem fel. (в деревне)",
    "Itt gyorsabb a ___ közlekedés. (городской)",
    "Ez az utca ___, mint a mi utcánk. (шире)",
    "A pályaudvarra ___ megyünk. (на троллейбусе)"
  ],
  "clothing-description": [
    "A kirakatban kék ___ vannak. (куртки)",
    "Egy szürke ___ szeretnék. (мужской костюм)",
    "Az eladó fehér blúzt ___. (носит)",
    "Ez a pulóver ___, mint a másik. (тоньше)"
  ]
};
Object.assign(expected,thirdExpected);
const thirdRecall={
  "hotel-planning": "Проверка памяти (по желанию, без оценки): прежде чем смотреть на примеры, скажите, что хотите забронировать номер на две ночи, и спросите, где ваша ручная кладь. Сравните с дополнительным спринтом урока 25.",
  "unexpected-meeting": "Проверка памяти (по желанию, без оценки): прежде чем смотреть на примеры, скажите знакомому, что рады встрече, и расскажите, что гордитесь своим ребёнком. Сравните с дополнительным спринтом урока 19.",
  "library": "Проверка памяти (по желанию, без оценки): прежде чем смотреть на примеры, объясните библиотекарю, что вчера оставили книгу в читальном зале, а сегодня нигде её не находите. Сравните с дополнительным спринтом урока 22.",
  "shopping-online": "Проверка памяти (по желанию, без оценки): прежде чем смотреть на примеры, спросите службу поддержки, как загрузить файл, и скажите, что нужно обновить приложение. Сравните с дополнительным спринтом урока 20."
};
Object.assign(recall,thirdRecall);
const fourthExpected={
  "hotel-planning": [
    "Két éjszakát töltünk egy ___. (в пансионе)",
    "Kaphatnék még egy ___? (полотенце)",
    "Szeretnénk ___ cserélni. (номер)",
    "A szobánkból a ___ megyünk ki. (в коридор)"
  ],
  "unexpected-meeting": [
    "___ költöztem ide. (недавно)",
    "Mikor beszéltünk ___? (в последний раз)",
    "___ itt dolgozom. (давно)",
    "Öt évvel ___ találkoztunk először. (назад)"
  ],
  "life-experience": [
    "Tavaly ___ magyarul tanulni. (начал/начала)",
    "Nem szeretném ___ a tanulást. (прекращать)",
    "Három éve Magyarországon ___. (живу)",
    "A vizsgám ___ volt. (успешный)"
  ],
  "library": [
    "A nehéz szót a ___ keresem meg. (в словаре)",
    "Tíz ___ olvastam el. (страниц)",
    "Ezt a mondatot oroszra ___. (перевожу)",
    "Az első ___ olvasom el. (часть)"
  ],
  "weather-change": [
    "Ma ___ az ég. (облачное)",
    "Ha holnap ___, otthon maradunk. (будет идти снег)",
    "A ___ idő miatt nem megyünk biciklizni. (ветреная)",
    "Melyik ___ a kedvenced? (время года)"
  ],
  "gift": [
    "Egy ezüst ___ szeretnék venni. (кольцо)",
    "Két ___ választottam. (серьги)",
    "Viszek egy ___ virágot. (букет)",
    "Van otthon egy szép ___? (ваза)"
  ],
  "sports": [
    "Hetente háromszor ___. (бегаю)",
    "Munka után a ___ edzek. (в тренажёрном зале)",
    "Tudsz ___? (играть в теннис)",
    "Szombaton az ___ találkozunk. (в бассейне)"
  ],
  "directions": [
    "___ van a pályaudvar? (в какую сторону)",
    "A sarkon ___ jobbra! (поверните)",
    "A könyvtár a bank ___ van. (позади)",
    "A téren ___ kell mennünk. (перейти)"
  ],
  "rules": [
    "Itt ___ fényképezni. (запрещено)",
    "___ itt leülni? (можно)",
    "Minden ___ kap egy térképet. (посетитель)",
    "A teremben nem szabad ___ a telefont. (пользоваться)"
  ],
  "shopping-online": [
    "Elolvastam három ___ a termékről. (отзыва покупателя)",
    "Ennél a terméknél ___ van? (бесплатная доставка)",
    "Lehet ___ fizetni? (в рассрочку)",
    "___ szeretnék fizetni. (банковским переводом)"
  ],
  "help-neighbour": [
    "Gyakran segítünk ___. (друг другу)",
    "Holnap ___ a könyvért. (вернусь)",
    "Nem szeretnélek ___. (беспокоить)",
    "___ kérj tőlem segítséget! (не стесняйся)"
  ],
  "a2-recap": [
    "A hivatalban ki kell töltenünk egy ___. (бланк)",
    "A buszon a ___ elkérte a jegyemet. (контролёр)",
    "Olyan állást keresek, ahol ___ van. (гибкий рабочий график)",
    "Már ___ a fájlt a rendszerbe. (загрузил/загрузила)"
  ]
};
Object.assign(expected,fourthExpected);
const fourthRecall={
  "moving-home": "Проверка памяти (по желанию, без оценки): прежде чем смотреть на примеры, расскажите соседу, что вы начали упаковывать вещи, но потом решили прекратить работу и отдохнуть. Сравните с дополнительным спринтом урока 34.",
  "gift": "Проверка памяти (по желанию, без оценки): прежде чем смотреть на примеры, объясните, что недавно встретили друга, который давно живёт в Венгрии, и теперь хотите купить ему подарок. Сравните с дополнительным спринтом урока 33.",
  "phone-message": "Проверка памяти (по желанию, без оценки): прежде чем смотреть на примеры, оставьте короткое голосовое сообщение: скажите, что идёт снег, и предложите перенести прогулку из-за ветреной погоды. Сравните с дополнительным спринтом урока 36.",
  "rules": "Проверка памяти (по желанию, без оценки): прежде чем смотреть на примеры, спросите, можно ли пользоваться словарём в читальном зале, и скажите, что хотите прочитать десять страниц. Сравните с дополнительным спринтом урока 35."
};
Object.assign(recall,fourthRecall);
assert.equal(Object.keys(expected).length,46);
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
 for(const id of [...Object.keys(nextExpected),...Object.keys(thirdExpected),...Object.keys(fourthExpected)])stripped[id].splice(4);
 assert.deepEqual(stripped,orig.A2GrammarDrills,'Preserve every old and first-wave sprint task.');
 const candidate=load('./a2-guided-lessons.js');
 for(const [id,prompt] of Object.entries({...nextRecall,...thirdRecall,...fourthRecall})){
  const u=candidate.A2Units.find(u=>u.id===id);
  u.lesson.composition[1]=u.lesson.composition[1].replace(' '+prompt,'');
 }
 assert.deepEqual(candidate,baseline,'Only four next-wave optional RU recall prompts may differ from earlier data.');
}
if(process.env.A2_THIRD_BASE&&process.env.A2_THIRD_DRILLS_BASE){
 const baseline=load(process.env.A2_THIRD_BASE),orig=load(process.env.A2_THIRD_DRILLS_BASE);
 const stripped=JSON.parse(JSON.stringify(drills));
 for(const id of [...Object.keys(thirdExpected),...Object.keys(fourthExpected)])stripped[id].splice(4);
 assert.deepEqual(stripped,orig.A2GrammarDrills,'Preserve every old and first/second-wave sprint task.');
 const candidate=load('./a2-guided-lessons.js');
 for(const [id,prompt] of Object.entries({...thirdRecall,...fourthRecall})){
  const u=candidate.A2Units.find(u=>u.id===id);
  u.lesson.composition[1]=u.lesson.composition[1].replace(' '+prompt,'');
 }
 assert.deepEqual(candidate,baseline,'Only four third-wave optional RU recall prompts may differ from earlier data.');
}
if(process.env.A2_FOURTH_BASE&&process.env.A2_FOURTH_DRILLS_BASE){
 const baseline=load(process.env.A2_FOURTH_BASE),orig=load(process.env.A2_FOURTH_DRILLS_BASE);
 const stripped=JSON.parse(JSON.stringify(drills));
 for(const id of Object.keys(fourthExpected))stripped[id].splice(4);
 assert.deepEqual(stripped,orig.A2GrammarDrills,'Preserve every old and first/second/third-wave sprint task.');
 const candidate=load('./a2-guided-lessons.js');
 for(const [id,prompt] of Object.entries(fourthRecall)){
  const u=candidate.A2Units.find(u=>u.id===id);
  u.lesson.composition[1]=u.lesson.composition[1].replace(' '+prompt,'');
 }
 assert.deepEqual(candidate,baseline,'Only four fourth-wave optional RU recall prompts may differ from earlier data.');
}
console.log('PASS: 184 appended optional lexical questions (180 distinct + four recap repetitions), 16 earlier-to-later recall prompts; original A2 and sprint data preserved.');
