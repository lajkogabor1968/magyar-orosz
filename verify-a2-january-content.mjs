import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
const file=(name)=>readFileSync(new URL(name,import.meta.url),'utf8');
const book=file('lesson-book.js');
const read=(base='./')=>{
 const context={window:{}};
 for(const name of ['a2-guided-lessons.js','a2-independent-listening.js'])
  runInNewContext(file(base+name),context);
 return JSON.parse(JSON.stringify(context.window));
};
const {A2Units:units,A2IndependentListening:listening}=read();
const core=JSON.parse(book.match(/const courses=(\{[\s\S]*?\});\nconst dialogueTranslations=/)[1]).A2;
const all=[...core.map((lesson,i)=>({id:'core-'+(i+1),lesson})),...units];
assert.equal(core.length,3);assert.equal(units.length,43);assert.equal(all.length,46);
assert.equal(new Set(all.map(u=>u.id)).size,46);assert.equal(Object.keys(listening).length,46);
for(const {id,lesson:l} of all){
 assert.ok(l.words.length && l.dialogue.length && l.grammar.length && l.composition.length,id);
 const r=l.reading;
 assert.ok(r.lines.length && r.options[r.answer],id+' reading');
 const q=listening[id];
 assert.ok(q.text&&q.q&&q.options[q.answer]&&new Set(q.options).size===3,id+' independent listening');
}
const lesson=id=>all.find(u=>u.id===id).lesson;
const talks=id=>units.find(u=>u.id===id).translations;
assert.match(talks('appointment')[0],/назначенную на вторник/);
assert.match(lesson('train').grammar[1],/приставка át остаётся при инфинитиве/);
assert.ok(lesson('neighbourhood').reading.lines.some(([,ru])=>ru.includes('по венгерскому счёту')));
assert.ok(lesson('family-possessive').reading.lines.some(([,ru])=>ru.includes('в следующем месяце')));
const library=lesson('library');
const libraryUnit=units.find(u=>u.id==='library');
assert.match(library.bridge,/Mikor\?.*pénteken/);
assert.match(library.grammar[1],/Péntekig — до пятницы\..*Péntekre — к пятнице/);
assert.deepEqual(library.grammarTable.map(row=>row[0]),[
 'Péntekig nálam lehet a könyv.','Péntekre visszahozom.','Két hétre kölcsönzöm ki.',
 'A regényt hétfőig olvasom, keddre visszaadom.','A könyvtári határidőt mindig betartom.','Szeretném módosítani a határidőt péntekről hétfőre.'
]);
assert.match(libraryUnit.check.why,/péntekig.*meddig\?.*Péntekre.*mikorra\?/);
assert.deepEqual(library.composition[2].split(' / ').slice(2,4),['Péntekig lehet Önnél.','Péntekre visszahozom.']);
assert.equal(library.composition[2].split(' / ').length,libraryUnit.writingTranslations.length);
assert.equal(library.min,5);
const recap=lesson('a2-recap');
const recapUnit=units.find(u=>u.id==='a2-recap');
assert.ok(recap.grammarTable.some(([hu,ru])=>hu==='Tudna segíteni?'&&ru==='Не могли бы вы помочь?'));
assert.deepEqual(recap.grammarTable.slice(0,recap.preparation.length),recap.preparation);
assert.deepEqual(recap.grammarTable.slice(recap.preparation.length).map(row=>row[0]),[
 'A múlt héten megtanultam magyarul időpontot kérni, holnap álláshirdetéseket fogok olvasni.',
 'Már visszaigazolták a rendelést, de még nem érkezett meg a csomag.',
 'Tudna segíteni? A csatlakozás miatt korábban kell indulnom.'
]);
assert.match(recap.composition[1],/вежливую просьбу.*По желанию, устно: 1\).*2\).*3\)/);
assert.equal(recap.composition[2].split(' / ').length,recapUnit.writingTranslations.length);
assert.equal(recap.min,8);
const a2BridgeCues={
  "weather-change": "Esik az eső",
  "moving-home": "a szobában",
  "course-enrolment": "Hány órakor",
  "gift": "egy könyvet",
  "sports": "szeretek",
  "directions": "Hol van",
  "phone-message": "négykor",
  "rules": "kell",
  "shopping-online": "nem értem",
  "help-neighbour": "Köszönöm"
};
const lateBridges=Object.keys(a2BridgeCues).map(id=>lesson(id).bridge);
assert.equal(new Set(lateBridges).size,10);
for(const [id,cue] of Object.entries(a2BridgeCues)) assert.ok(lesson(id).bridge.includes(cue),id+' review cue');
const wishes=lesson('wishes');
const weekend=lesson('weekend-future');
assert.match(wishes.grammar[1],/и после ha, и в результате.*Ha lenne kertem, virágokat ültetnék/);
assert.match(weekend.grammar[1],/Ha lenne kertem, virágokat ültetnék.*Ha esik az eső, otthon maradunk.*настоящем времени/);
assert.match(weekend.composition[1],/дождь действительно возможен/);
const phone=lesson('phone-message');
const phoneUnit=units.find(u=>u.id==='phone-message');
assert.match(phone.grammar[1],/jövök.*jön.*не нужно заменять прошедшим/);
assert.match(phone.composition[1],/По желанию, устно: 1\).*2\).*3\).*кто кому перезвонит/);
assert.match(phoneUnit.check.why,/érkezem.*érkezik/);
assert.equal(phone.min,5);
const rulesLesson=lesson('rules');
const rulesUnit=units.find(u=>u.id==='rules');
assert.match(rulesLesson.grammar[1],/szabad.*tilos.*nem kell.*необязательно/i);
assert.match(rulesLesson.composition[1],/пять правил.*\(szabad\).*\(tilos\).*\(nem kell\).*По желанию, устно: 1\).*2\).*3\)/);
assert.match(rulesUnit.check.why,/не обязательно.*запрещено/);
assert.equal(rulesLesson.min,5);
const order=lesson('shopping-online');
const orderUnit=units.find(u=>u.id==='shopping-online');
assert.match(order.composition[1],/вымышленный номер.*уведомление.*когда и где.*где стоит meg/);
assert.equal(order.composition[2].split(' / ').length,orderUnit.writingTranslations.length);
assert.equal(order.composition[2].split(' / ').length,5);
assert.match(orderUnit.check.why,/после глагола.*не повторяем/);
assert.match(orderUnit.choiceTranslations[1],/о времени или моменте/);
assert.equal(order.min,5);
const neighbour=lesson('help-neighbour');
const neighbourUnit=units.find(u=>u.id==='help-neighbour');
assert.ok(neighbour.extra.some(([word,ru])=>word==='kölcsönad'&&ru==='давать на время'));
assert.match(neighbour.composition[1],/пять реплик.*kölcsönkér.*kölcsönad.*По желанию, устно: 1\).*2\).*3\)/i);
assert.deepEqual(neighbour.composition[2].split(' / ').slice(0,3),['Kölcsönkérhetem a könyvet?','Persze, kölcsönadom.','Holnap visszaadom.']);
assert.equal(neighbourUnit.writingTranslations.length,5);
assert.equal(neighbour.min,5);
const dinner=lesson('restaurant-order').reading;
assert.ok(dinner.lines.some(([hu])=>hu==='Fizetéskor külön számlát kértünk.'));
assert.equal(dinner.options[dinner.answer],'Отдельные счета.');
assert.match(lesson('moving-home').goal,/где стоят вещи/);
assert.doesNotMatch(lesson('shopping-online').grammar[0],/-on\/-en\/-ön/);
assert.equal(listening['travel-personal'].q,'Сколько времени будет на пересадку?');
assert.match(listening['core-2'].q,/по венгерскому счёту/);
assert.match(listening.rules.q,/при фотосъёмке/);
assert.match(listening['help-neighbour'].q,/дал говорящему на время/);
// #39: explicit subject in an unrecorded reading sentence; answers stay unchanged.
const giftReading=lesson('gift').reading;
assert.ok(giftReading.lines.some(([hu,ru])=>hu==='Viktor szeret főzni, ezért Liza egy szakácskönyvet választ.'&&ru==='Виктор любит готовить, поэтому Лиза выбирает кулинарную книгу.'));
assert.equal(giftReading.options[giftReading.answer],'Кулинарную книгу.');
assert.equal(lesson('market').reading.q,'Какие яблоки выбрать, если важнее цена?');
assert.ok(lesson('culture-leisure').reading.lines.some(([,ru])=>ru==='На прошлой неделе Аги, коллега Кати, пригласила её на музыкальный вечер под открытым небом.'));
assert.ok(lesson('doctor').reading.lines.some(([,ru])=>ru==='Администратор спросил, как давно её беспокоят симптомы.'));

if(process.env.A2_VERIFY_BASE==='1'){
 const a=read('../');
 assert.deepEqual(units.map(u=>u.id),a.A2Units.map(u=>u.id));
 // Allow only the attested #39 subject clarification when comparing an older baseline.
 const normalizedReading=u=>u.lesson.reading.lines.map(([hu])=>u.id==='gift'&&hu==='Viktor szeret főzni, ezért Liza egy szakácskönyvet választ.'?'Viktor szeret főzni, ezért egy szakácskönyvet választ.':hu);
 const audioFields=u=>[u.lesson.dialogue,normalizedReading(u),u.lesson.extra.map(row=>row[2]),u.check.ok];
 assert.deepEqual(units.map(audioFields),a.A2Units.map(audioFields));
 for(const [id,q] of Object.entries(listening)){
  assert.equal(q.text,a.A2IndependentListening[id].text);
  assert.equal(q.answer,a.A2IndependentListening[id].answer);
 }
}
console.log('PASS: 46 stable A2 lessons, aligned reading/listening, audio texts and listening keys unchanged against optional baseline (except one unrecorded reading clarification).');

const meeting=units.find(u=>u.id==='unexpected-meeting');
assert.match(meeting.lesson.bridge,/Mikor\?.*Tegnap.*Mióta élsz itt/);
assert.match(meeting.lesson.grammar[1],/«два года назад», и «уже два года».*érkeztem.*itt élek/);
assert.match(meeting.lesson.composition[1],/пять реплик.*один и тот же срок.*1\).*2\).*3\)/);
assert.equal(meeting.writingTranslations.length,5);
assert.deepEqual(meeting.lesson.composition[2].split(' / ').slice(1),['Két évvel ezelőtt érkeztem.','És mióta élsz itt?','Két éve itt élek.','Azóta magyarul tanulok.']);
assert.equal(meeting.lesson.min,5);
assert.equal(meeting.check.a[meeting.check.ok],'ezelőtt');

const hotel=units.find(u=>u.id==='hotel-planning');
assert.match(hotel.lesson.bridge,/Pénteken.*Hány éjszakára/);
assert.match(hotel.lesson.grammar[1],/Pénteken.*két éjszakára.*péntektől vasárnapig/);
assert.match(hotel.lesson.composition[1],/Даты и число ночей должны совпадать.*1\).*2\).*3\)/);
const hotelModels=hotel.lesson.composition[2].split(' / ');
assert.equal(hotelModels.length,5);
const dates=[...hotelModels[1].matchAll(/(\d+)-én/g)].map(([,n])=>Number(n));
assert.deepEqual(dates,[12,14]);assert.equal(dates[1]-dates[0],2);
assert.match(hotelModels[2],/^Két éjszakára/);
assert.match(hotelModels[3],/^Az ár tartalmazza a reggelit\?$/);
assert.equal(hotel.writingTranslations.length,5);
assert.equal(hotel.lesson.min,5);
assert.equal(hotel.check.a[hotel.check.ok],'ra');

const experience=units.find(u=>u.id==='life-experience');
assert.match(experience.lesson.bridge,/Tegnap.*Azóta magyarul tanulok/);
assert.match(experience.lesson.grammar[1],/Még nem voltam Egerben.*Szeretnék elutazni Egerbe/);
assert.match(experience.lesson.composition[1],/пять фраз.*1\).*2\).*3\)/);
const experienceModels=experience.lesson.composition[2].split(' / ');
assert.equal(experienceModels.length,5);
for(const [i,prefix] of ['Már','Tavaly először','Eddig','Még soha nem','Szeretnék'].entries()) assert.ok(experienceModels[i].startsWith(prefix));
assert.equal(experience.writingTranslations.length,5);
assert.equal(experience.lesson.min,5);
assert.equal(experience.check.a[experience.check.ok],'nem');

const cityVillage=units.find(u=>u.id==='city-village');
assert.match(cityVillage.lesson.bridge,/Itt lakom.*a városban.*a faluban/);
assert.match(cityVillage.lesson.grammar[1],/csendesebb, mint a város.*Sokkal.*viszont/);
assert.match(cityVillage.lesson.composition[1],/пять фраз.*объясните, где.*1\).*2\).*3\)/);
const comparisons=cityVillage.lesson.composition[2].split(' / ');
assert.equal(comparisons.length,5);
for(const [i,marker] of [[1,'mint'],[2,'sokkal'],[3,'viszont'],[4,'mert']]) assert.ok(comparisons[i].includes(marker));
assert.equal(cityVillage.writingTranslations.length,5);
assert.equal(cityVillage.lesson.min,5);
assert.equal(cityVillage.check.a[cityVillage.check.ok],'legjobb');

const clothes=units.find(u=>u.id==='clothing-description');
assert.match(clothes.lesson.bridge,/Ez egy kék kabát.*kék kabátok.*A kabátok kékek/);
assert.match(clothes.lesson.grammar[1],/«синие пальто».*«пальто синие».*kék kabátok.*A kabátok kékek/);
assert.match(clothes.lesson.composition[1],/пять фраз.*По желанию, устно: 1\).*2\).*3\)/);
const fittings=clothes.lesson.composition[2].split(' / ');
assert.equal(fittings.length,5);
for(const [i,marker] of [[0,'Kék kabátokat'],[1,'kabátok kékek'],[2,'túl bő'],[3,'jól áll nekem'],[4,'mert']]) assert.ok(fittings[i].includes(marker));
assert.equal(clothes.writingTranslations.length,5);
assert.equal(clothes.lesson.min,5);
assert.equal(clothes.check.a[clothes.check.ok],'kékek');

const restaurant=units.find(u=>u.id==='restaurant-order');
assert.match(restaurant.lesson.bridge,/Egy zsemlét kérek.*Egy levest kérek.*Ezt a levest kérem/);
assert.match(restaurant.lesson.grammar[1],/egy levest → kérek.*ezt a levest → kérem/);
assert.match(restaurant.lesson.composition[1],/пяти реплик.*По желанию, устно: 1\).*2\).*3\)/);
const orders=restaurant.lesson.composition[2].split(' / ');
assert.equal(orders.length,5);
for(const [i,marker] of [[1,'vizet kérek'],[2,'levest kérem'],[3,'Külön szeretnénk fizetni'],[4,'hozom a számlákat']]) assert.ok(orders[i].includes(marker));
assert.equal(restaurant.writingTranslations.length,5);
assert.equal(restaurant.lesson.min,5);
assert.equal(restaurant.check.a[restaurant.check.ok],'kérem');

const story=units.find(u=>u.id==='memorable-day');
assert.match(story.lesson.bridge,/Tegnap.*először → aztán → végül/);
assert.match(story.lesson.grammar[1],/mert.*потому что.*ezért.*поэтому/);
assert.match(story.lesson.composition[1],/пять предложений.*По желанию, устно: 1\).*2\).*3\)/);
const trip=story.lesson.composition[2].split(' / ');
assert.equal(trip.length,5);
assert.match(trip[1],/^Először .*, mert /);
assert.match(trip[2],/^Aztán .*, ezért /);
assert.match(trip[3],/^Végül /);
assert.equal(story.writingTranslations.length,5);
assert.equal(story.lesson.min,5);
assert.equal(story.check.a[story.check.ok],'ezért');

const family=units.find(u=>u.id==='family-possessive');
assert.match(family.lesson.bridge,/Van testvéred.*a testvérem.*a testvéreim/);
assert.match(family.lesson.grammar[1],/barátom.*barátaim.*-i-.*-m.*Két testvérem van/);
assert.match(family.lesson.composition[1],/пять предложений.*две формы со значением «мои».*testvéreim \(-eim\).*barátaim \(-aim\).*По желанию, устно: 1\).*2\).*3\)/);
const familyInvite=family.lesson.composition[2].split(' / ');
assert.equal(familyInvite.length,5);
assert.match(familyInvite[1],/A nagymamám főz/);
assert.match(familyInvite[2],/testvéreim.*barátaim/);
assert.match(familyInvite[4],/Délre várunk/);
assert.equal(family.writingTranslations.length,5);
assert.equal(family.lesson.min,5);
assert.equal(family.check.a[family.check.ok],'barátaim');

const job=units.find(u=>u.id==='professions-role');
assert.match(job.lesson.bridge,/Hol dolgozol.*raktárosként dolgozom.*tudok/);
assert.match(job.lesson.grammar[1],/tanárként, mérnökként.*tudok \+ инфинитив/);
assert.match(job.lesson.composition[1],/пять коротких фраз.*По желанию, устно: 1\).*2\).*3\)/);
const calls=job.lesson.composition[2].split(' / ');
assert.equal(calls.length,5);
for(const [i,t] of [[1,'raktárosként dolgoztam'],[2,'Tudok árut átvenni'],[3,'Mikor kezdődik a műszak'],[4,'Hová küldhetem az önéletrajzomat']]) assert.ok(calls[i].includes(t));
assert.equal(job.writingTranslations.length,5);
assert.equal(job.lesson.min,5);
assert.equal(job.check.a[job.check.ok],'ként');
assert.equal(listening['professions-role'].q,'Какая смена нужна говорящему?');
assert.equal(listening['professions-role'].options[listening['professions-role'].answer],'Утренняя смена.');

const transferTrip=units.find(u=>u.id==='travel-personal');
assert.match(transferTrip.lesson.bridge,/Mikor indul a vonat.*где нам нужно пересесть/);
assert.match(transferTrip.lesson.grammar[1],/Hol kell átszállnunk.*Át kell szállnunk/);
assert.match(transferTrip.lesson.composition[1],/8 или 20 минут.*не расписание.*По желанию, устно: 1\).*2\).*3\)/);
const trainOptions=transferTrip.lesson.composition[2].split(' / ');
assert.equal(trainOptions.length,5);
assert.match(trainOptions[1],/Sárbogárdon át kell szállnunk/);
assert.match(trainOptions[2],/nyolc percünk/);
assert.match(trainOptions[3],/választjuk, mert.*húsz percünk/);
assert.equal(transferTrip.writingTranslations.length,5);
assert.equal(transferTrip.lesson.min,5);
assert.equal(transferTrip.check.a[transferTrip.check.ok],'szállnunk');

const weekendPlanUnit=units.find(u=>u.id==='weekend-future');
assert.match(weekendPlanUnit.lesson.bridge,/holnap.*Ha lenne/);
assert.match(weekendPlanUnit.lesson.grammar[1],/Ha lenne kertem.*Ha esik az eső/);
assert.match(weekendPlanUnit.lesson.composition[1],/пять фраз.*ha \+ настоящее время.*fog \+ инфинитив.*не нужно «бы».*По желанию, устно: 1\).*2\).*3\)/);
const weekendPlans=weekendPlanUnit.lesson.composition[2].split(' / ');
assert.equal(weekendPlans.length,5);
assert.match(weekendPlans[2],/^Ha esik az eső,.*múzeumba megyünk/);
assert.match(weekendPlans[3],/fogok ebédelni/);
assert.match(weekendPlans[4],/Neked megfelel/);
assert.equal(weekendPlanUnit.writingTranslations.length,5);
assert.equal(weekendPlanUnit.lesson.min,5);
assert.equal(weekendPlanUnit.check.a[weekendPlanUnit.check.ok],'sütni');

const marketQuantity=units.find(u=>u.id==='market-quantity');
assert.match(marketQuantity.lesson.bridge,/Egy almát kérek.*három almát, fél kiló almát/);
assert.match(marketQuantity.lesson.grammar[1],/három alma.*három almát.*fél kilót kérek.*kártyával.*készpénzzel/);
assert.match(marketQuantity.lesson.composition[1],/пять реплик.*по весу.*поштучно.*По желанию, устно: 1\).*2\).*3\)/);
const marketLines=marketQuantity.lesson.composition[2].split(' / ');
assert.equal(marketLines.length,5);
assert.match(marketLines[2],/^Fél kiló almát kérek/);
assert.match(marketLines[3],/^Három fej hagymát/);
assert.match(marketLines[4],/^Fizethetek kártyával/);
assert.equal(marketQuantity.writingTranslations.length,5);
assert.equal(marketQuantity.lesson.min,5);
assert.equal(marketQuantity.check.a[marketQuantity.check.ok],'almát');

const lostProperty=units.find(u=>u.id==='lost-past');
assert.match(lostProperty.lesson.bridge,/Hol van a kulcs.*Hol hagytam a kulcsot/);
assert.match(lostProperty.lesson.grammar[1],/Megtaláltam a táskámat.*Találtam egy táskát.*nem találtam meg/);
assert.match(lostProperty.lesson.composition[1],/5–8 предложений.*конкретной вещью.*По желанию, устно: 1\).*2\).*3\)/);
const propertyLines=lostProperty.lesson.composition[2].split(' / ');
assert.equal(propertyLines.length,5);
assert.match(propertyLines[0],/^Tegnap este.*buszon hagytam a táskámat/);
assert.match(propertyLines[1],/^Egy fekete hátizsákot/);
assert.match(propertyLines[2],/^Egy piros füzet/);
assert.match(propertyLines[4],/^Még nem találtam meg.*tudna segíteni/);
assert.equal(lostProperty.writingTranslations.length,5);
assert.equal(lostProperty.lesson.min,5);
assert.equal(lostProperty.check.a[lostProperty.check.ok],'hívtam');

const imagined=units.find(u=>u.id==='wishes');
assert.match(imagined.lesson.grammar[1],/elolvasnék egy könyvet.*elolvasnám ezt a könyvet/);
assert.match(imagined.lesson.composition[1],/пять предложений.*egy.*ezt a.*По желанию, устно: 1\).*2\).*3\)/);
const wishLines=imagined.lesson.composition[2].split(' / ');
assert.equal(wishLines.length,5);
assert.match(wishLines[0],/^Szeretnék többet olvasni/);
assert.match(wishLines[2],/^Ha több időm lenne, elolvasnék egy/);
assert.match(wishLines[3],/^Ha lenne egy szabad hétvégém, elolvasnám ezt a könyvet/);
assert.equal(imagined.writingTranslations.length,5);
assert.equal(imagined.lesson.min,5);
assert.equal(imagined.check.a[imagined.check.ok],'ültetnék');

const techInstructions=units.find(u=>u.id==='technology');
assert.match(techInstructions.lesson.bridge,/Nem értem.*Tudsz segíteni/);
assert.match(techInstructions.lesson.grammar[1],/Nyiss meg egy böngészőt.*Nyisd meg az óra linkjét.*Ne kapcsold ki/);
assert.match(techInstructions.lesson.composition[1],/пять реплик.*По желанию, устно: 1\).*2\).*3\)/);
const techLines=techInstructions.lesson.composition[2].split(' / ');
assert.equal(techLines.length,5);
assert.match(techLines[2],/^Nyiss meg egy böngészőt/);
assert.match(techLines[3],/^Nyisd meg az óra linkjét/);
assert.match(techLines[4],/^Ne kapcsold ki/);
assert.equal(techInstructions.writingTranslations.length,5);
assert.equal(techInstructions.lesson.min,5);
assert.equal(techInstructions.check.a[techInstructions.check.ok],'Kapcsold');

const feelings=units.find(u=>u.id==='emotions');
assert.match(feelings.lesson.bridge,/Miért\?.*Miért vagy ideges/);
assert.match(feelings.lesson.grammar[1],/Örülök minek\?.*Félek mitől\?.*Büszke vagyok mire\?/);
assert.match(feelings.lesson.composition[1],/пять реплик.*По желанию, устно: 1\).*2\).*3\)/);
const feelingLines=feelings.lesson.composition[2].split(' / ');
assert.equal(feelingLines.length,5);
assert.match(feelingLines[0],/ideges vagyok, mert/);
assert.match(feelingLines[1],/^Félek a vizsgától/);
assert.match(feelingLines[3],/^Örülök a segítségednek/);
assert.match(feelingLines[4],/megnyugodtam.*büszke vagyok magamra/);
assert.equal(feelings.writingTranslations.length,5);
assert.equal(feelings.lesson.min,5);
assert.equal(feelings.check.a[feelings.check.ok],'nek');

const doctorPractice=units.find(u=>u.id==='doctor');
assert.match(doctorPractice.lesson.grammar[1],/Fáj a fejem.*Fájnak az izmaim.*Mit kell magammal hoznom/);
assert.match(doctorPractice.lesson.composition[1],/пяти реплик.*не медицинская консультация.*По желанию, устно: 1\).*2\).*3\)/);
const doctorLines=doctorPractice.lesson.composition[2].split(' / ');
assert.equal(doctorLines.length,5);
assert.match(doctorLines[2],/^Tegnap óta fáj a fejem, és fájnak az izmaim/);
assert.match(doctorLines[3],/^Holnap tízkor tudjuk fogadni/);
assert.match(doctorLines[4],/Mit kell magammal hoznom/);
assert.equal(doctorPractice.writingTranslations.length,5);
assert.equal(doctorPractice.lesson.min,5);
assert.equal(doctorPractice.check.a[doctorPractice.check.ok],'fejem');

const cultural=units.find(u=>u.id==='culture-leisure');
assert.match(cultural.lesson.grammar[1],/Szeretem a zenét.*tetszik ez a dal.*tetszenek ezek a dalok/);
assert.match(cultural.lesson.composition[1],/пять фраз.*По желанию, устно: 1\).*2\).*3\)/);
const cultureLines=cultural.lesson.composition[2].split(' / ');
assert.equal(cultureLines.length,5);
assert.match(cultureLines[2],/^Tetszenek ezek a dalok/);
assert.match(cultureLines[4],/^Találkozzunk fél hatkor a bejáratnál/);
assert.equal(cultural.writingTranslations.length,5);
assert.equal(cultural.lesson.min,5);
assert.equal(cultural.check.a[cultural.check.ok],'hallgatni');
assert.equal(listening['culture-leisure'].q,'Во сколько договорились встретиться?');
assert.equal(listening['culture-leisure'].options[listening['culture-leisure'].answer],'В половине седьмого.');

const weekday=units.find(u=>u.id==='weekday');
assert.match(weekday.lesson.bridge,/Hétkor kelek fel/);
assert.match(weekday.lesson.grammar[1],/Szoktam \+ инфинитив.*Nyolckor.*nyolctól négyig/);
assert.match(weekday.lesson.composition[1],/пять предложений.*По желанию, устно: 1\).*2\).*3\)/);
assert.equal(weekday.lesson.composition[2].split(' / ').length,5);
assert.equal(weekday.writingTranslations.length,5);
assert.match(weekday.lesson.composition[2],/Ma azonban.*mert/);
assert.equal(weekday.check.a[weekday.check.ok],'inni');
const neighbourhood=units.find(u=>u.id==='neighbourhood');
assert.match(neighbourhood.lesson.bridge,/Hol van a bolt/);
assert.match(neighbourhood.lesson.grammar[1],/az utca végéig.*gyógyszertárral szemben.*földszint.*második emelet/);
assert.match(neighbourhood.lesson.composition[1],/пять фраз.*По желанию, устно: 1\).*2\).*3\)/);
assert.equal(neighbourhood.lesson.composition[2].split(' / ').length,5);
assert.equal(neighbourhood.writingTranslations.length,5);
assert.match(neighbourhood.lesson.composition[2],/Menjen egyenesen az utca végéig, aztán forduljon jobbra!/);
assert.equal(neighbourhood.check.a[neighbourhood.check.ok],'ra');

const colleague=units.find(u=>u.id==='new-colleague');
assert.match(colleague.lesson.bridge,/Péter vagyok/);
assert.match(colleague.lesson.grammar[1],/most dolgozom.*tegnap dolgoztam.*holnap dolgozni fogok.*Holnap dolgozom/);
assert.match(colleague.lesson.composition[1],/пять коротких предложений.*По желанию, устно: 1\).*2\).*3\)/);
assert.equal(colleague.lesson.composition[2].split(' / ').length,5);
assert.equal(colleague.writingTranslations.length,5);
assert.equal(colleague.check.a[colleague.check.ok],'dolgoztam');
const help=units.find(u=>u.id==='workhelp');
assert.match(help.lesson.bridge,/Tudsz segíteni/);
assert.match(help.lesson.grammar[1],/Tudnál segíteni.*Tudna segíteni.*Megmutatnál egy példát.*Megmutatnád a példát.*Megmutatná a példát/);
assert.match(help.lesson.composition[1],/пять предложений.*По желанию, устно: 1\).*2\).*3\)/i);
assert.equal(help.lesson.composition[2].split(' / ').length,5);
assert.equal(help.writingTranslations.length,5);
assert.equal(help.check.a[help.check.ok],'Tudnál');

const pharmacy=units.find(u=>u.id==='pharmacy');
assert.match(pharmacy.lesson.bridge,/Nem értem/);
assert.match(pharmacy.lesson.grammar[1],/Magyarázzon el egy mondatot.*Magyarázza el ezt a mondatot.*Betegtájékoztató/);
assert.match(pharmacy.lesson.composition[1],/не медицинская консультация.*По желанию, устно: 1\).*2\).*3\)/);
assert.equal(pharmacy.lesson.composition[2].split(' / ').length,5);
assert.equal(pharmacy.writingTranslations.length,5);
assert.equal(pharmacy.check.a[pharmacy.check.ok],'Olvassa');
const clothesShop=units.find(u=>u.id==='clothes');
assert.match(clothesShop.lesson.bridge,/Egy kabátot kérek/);
assert.match(clothesShop.lesson.grammar[1],/megveszek egy kabátot.*megveszem ezt a kabátot.*Felpróbálhatok egy kabátot.*Felpróbálhatom ezt a kabátot/);
assert.match(clothesShop.lesson.composition[1],/По желанию, устно: 1\).*2\).*3\)/);
assert.equal(clothesShop.lesson.composition[2].split(' / ').length,5);
assert.equal(clothesShop.writingTranslations.length,5);
assert.equal(clothesShop.check.a[clothesShop.check.ok],'megveszem');

const invitation=units.find(u=>u.id==='invitation');
assert.match(invitation.lesson.bridge,/Hány órakor/);
assert.match(invitation.lesson.grammar[1],/Ha ráérek, elmegyek.*Vigyek valamit.*Hozz süteményt/);
assert.match(invitation.lesson.composition[1],/По желанию, устно: 1\).*2\).*3\)/);
assert.equal(invitation.lesson.composition[2].split(' / ').length,5);
assert.equal(invitation.writingTranslations.length,5);
assert.equal(invitation.check.a[invitation.check.ok],'Ha');
const lostIdentification=units.find(u=>u.id==='lost');
assert.match(lostIdentification.lesson.bridge,/Hol a kulcsom/);
assert.match(lostIdentification.lesson.grammar[1],/A táskám.*Ez az enyém.*Ez a tiéd.*Ez az öné.*Az enyémen két zseb van/);
assert.match(lostIdentification.lesson.composition[1],/две особые приметы.*По желанию, устно: 1\).*2\).*3\)/);
assert.equal(lostIdentification.lesson.composition[2].split(' / ').length,5);
assert.equal(lostIdentification.writingTranslations.length,5);
assert.equal(lostIdentification.check.a[lostIdentification.check.ok],'az enyém');

const trainBasics=units.find(u=>u.id==='train');
assert.match(trainBasics.lesson.bridge,/Hová mész/);
assert.match(trainBasics.lesson.grammar[1],/Hol kell átszállni.*Melyik vágányról.*Mennyi időnk van az átszállásra/);
assert.match(trainBasics.lesson.composition[1],/вымышленный маршрут.*не реальное расписание/);
assert.equal(trainBasics.lesson.composition[2].split(' / ').length,5);
assert.equal(trainBasics.writingTranslations.length,5);
assert.equal(trainBasics.check.a[trainBasics.check.ok],'átszállni');
const repair=units.find(u=>u.id==='repair');
assert.match(repair.lesson.bridge,/Nincs meleg víz/);
assert.match(repair.lesson.grammar[1],/mert.*ezért.*hatkor.*hat után.*Ki tudna jönni/);
assert.match(repair.lesson.composition[1],/По желанию, устно: 1\).*2\).*3\)/);
assert.equal(repair.lesson.composition[2].split(' / ').length,5);
assert.equal(repair.writingTranslations.length,5);
assert.equal(repair.check.a[repair.check.ok],'mert');

const appointmentPractice=units.find(u=>u.id==='appointment');
assert.match(appointmentPractice.lesson.bridge,/Mikor.*Kedden/);
assert.match(appointmentPractice.lesson.grammar[1],/Kettőtől négyig.*Háromkor.*Kedden.*a keddi időpont/);
assert.match(appointmentPractice.lesson.composition[1],/перенести запись.*По желанию, устно: 1\).*2\).*3\)/);
assert.equal(appointmentPractice.lesson.composition[2].split(' / ').length,5);
assert.equal(appointmentPractice.writingTranslations.length,5);
assert.equal(appointmentPractice.check.a[appointmentPractice.check.ok],'négyig');
const marketComparison=units.find(u=>u.id==='market');
assert.match(marketComparison.lesson.bridge,/Mennyibe kerül/);
assert.match(marketComparison.lesson.grammar[1],/mint az alma.*az almánál.*Háromszáz forinttal olcsóbb/);
assert.match(marketComparison.lesson.composition[1],/600 Ft.*900 Ft.*По желанию, устно: 1\).*2\).*3\)/);
assert.equal(marketComparison.lesson.composition[2].split(' / ').length,5);
assert.equal(marketComparison.writingTranslations.length,5);
assert.equal(marketComparison.check.a[marketComparison.check.ok],'zöldnél');

const parcelPractice=units.find(u=>u.id==='parcel');
assert.match(parcelPractice.lesson.bridge,/Egy zsemlét kérek/);
assert.match(parcelPractice.lesson.grammar[1],/Szeretnék átvenni egy csomagot.*Szeretném átvenni a csomagomat.*Hol írjam alá/);
assert.match(parcelPractice.lesson.composition[1],/Не вводите настоящий код.*По желанию, устно: 1\).*2\).*3\)/);
assert.equal(parcelPractice.lesson.composition[2].split(' / ').length,5);
assert.equal(parcelPractice.writingTranslations.length,5);
assert.equal(parcelPractice.check.a[parcelPractice.check.ok],'Szeretnék');

for (const id of ['library','weather-change','moving-home','course-enrolment','gift','sports','directions']) {
 const u=units.find(x=>x.id===id);
 assert.match(u.lesson.composition[1],/По желанию, устно: 1\).*2\).*3\)/,id);
 assert.equal(u.lesson.composition[2].split(' / ').length,5,id);
 assert.equal(u.writingTranslations.length,5,id);
}

for(const id of ['phone-message','rules','shopping-online','a2-recap']){
 const u=units.find(x=>x.id===id);
 assert.match(u.lesson.composition[1],/По желанию, устно: 1\).*2\).*3\)/,id);
 assert.equal(u.lesson.composition[2].split(' / ').length,id==='a2-recap'?8:5,id);
 assert.equal(u.writingTranslations.length,id==='a2-recap'?8:5,id);
}
assert.match(phone.composition[2],/Márta telefonált.*négykor érkezik.*Engem hív vissza, nem téged/);
assert.match(rulesLesson.composition[2],/szabad olvasni.*Tilos hangosan telefonálni.*Nem kell jegyet venni/);
assert.match(order.composition[2],/MINTA123.*még nem érkezett meg/);
assert.match(recap.composition[2],/Szegedre utaztam.*Jó élmény volt.*Hétvégén oda szeretnék menni.*Tudna segíteni/);

// All 43 A2 extension lessons now follow the same optional three-step scaffold.
// The first three shared core lessons have a separately reviewed integration script.
for (const u of units) {
 const models=u.lesson.composition[2].split(/\s+\/\s+/);
 const expected=u.id==='a2-recap'?8:5;
 assert.equal(models.length,expected,u.id);
 assert.equal(u.writingTranslations.length,expected,u.id);
 assert.ok(models.every(x=>x.trim().length>0)&&u.writingTranslations.every(x=>x.trim().length>0),u.id);
 assert.match(u.lesson.composition[1],/По желанию, устно: 1\).*2\).*3\)/,u.id);
}
assert.equal(units.reduce((n,u)=>n+u.writingTranslations.length,0),218);

// Long-distance retrieval: reuse taught forms and the existing dialogue/model;
// these suggestions are optional, not new cards, audio or assessment items.
const lexicalChains=[
 {early:'train',late:'travel-personal',n:7,labels:['vágány','átszáll'],anchors:['vágány','átszállás','átszállnunk'],cue:'«железнодорожный путь» и «пересесть»'},
 {early:'clothes',late:'clothing-description',n:12,labels:['kabát','felpróbál'],anchors:['kabát','Felpróbálom'],cue:'глагол «примерить»'},
 {early:'parcel',late:'shopping-online',n:4,labels:['csomag','átvesz','kód'],anchors:['csomagszám','vehetem át'],cue:'«посылка» и «забрать посылку»'}
];
for(const {early,late,n,labels,anchors,cue} of lexicalChains){
 const a=lesson(early),b=lesson(late);
 assert.ok(labels.every(w=>a.words.includes(w)),early);
 const material=[...b.words,...b.dialogue,b.composition[2]].join(' ');
 assert.ok(anchors.every(w=>material.includes(w)),late);
 assert.ok(b.bridge.includes('По желанию, 30 секунд (A2, урок '+n+')')&&b.bridge.includes(cue),late);
 assert.match(b.composition[1],new RegExp('По желанию, устно: 1\\).*2\\).*3\\).*'),late);
 assert.match(b.composition[1],new RegExp('урок[ае] '+n),late);
}
console.log('PASS: three optional A2 retrieval chains reuse earlier vocabulary and existing materials.');

// Targeted A2 contrast repair metadata is optional and attached only to wrong
// options. It must not replace the required main task or its answer index.
for(const [id,expected] of [

 ["workhelp", [["Megmutatná", "Megmutatná a példát", "A példát megmutatná"], ["Elmagyaráznád", "Elmagyaráznád a szabályt", "A szabályt elmagyaráznád"]]],
 ["doctor", [["torkom", "Fáj a torkom", "A torkom fáj"], ["lábaim", "Fájnak a lábaim", "A lábaim fájnak"]]],
 ["travel-personal", [["vennünk", "Meg kell vennünk a jegyet", "A jegyet meg kell vennünk"], ["átszállnod", "Hol kell átszállnod", "Neked hol kell átszállnod"]]],
 ["family-possessive", [["testvéreim", "Ők a testvéreim", "Ők az én testvéreim"], ["könyvem", "Ez a könyvem", "Ez az én könyvem"]]],

 ["pharmacy", [["mutassa", "Mutassa meg a dobozt", "Kérem, mutassa meg a dobozt"], ["magyarázzon", "Magyarázzon el egy mondatot", "Kérem, magyarázzon el egy mondatot"]]],
 ["technology", [["nyisd", "Nyisd meg a linket", "Kérlek, nyisd meg a linket"], ["töltsd", "Töltsd fel a telefont", "Kérlek, töltsd fel a telefont"]]],
 ["gift", [["annának", "Annának adok egy könyvet", "Egy könyvet adok Annának"], ["testvéremnek", "A testvéremnek választok ajándékot", "Ajándékot választok a testvéremnek"]]],
 ["help-neighbour", [["egymástól", "Egymástól kérünk segítséget", "Segítséget kérünk egymástól"], ["egymással", "Egymással beszélgetünk", "Beszélgetünk egymással"]]],
 ["parcel",[["szeretnék","Szeretnék megmutatni egy üzenetet","Egy üzenetet szeretnék megmutatni"],["szeretném","Szeretném megmutatni az igazolványomat","Az igazolványomat szeretném megmutatni"]]],
 ["neighbourhood",[["térre","A térre megyek","Megyek a térre"],["térről","A térről jövök","Jövök a térről"]]],
 ["restaurant-order",[["kérem","Ezt a desszertet kérem","Kérem ezt a desszertet"],["kérek","Egy előételt kérek","Kérek egy előételt"]]],
 ["moving-home",[["ajtónál","A doboz az ajtónál van","Az ajtónál van a doboz"],["ajtóhoz","A dobozt az ajtóhoz viszem","Az ajtóhoz viszem a dobozt"]]],
 ["lost-past",[["hívtam","Tegnap nem hívtam fel az eladót","Az eladót tegnap nem hívtam fel"],["találtam","Még nem találtam meg a kulcsot","A kulcsot még nem találtam meg"]]],
 ["unexpected-meeting",[["óta","Szeptember óta itt élek","Itt élek szeptember óta"],["múlva","Két hét múlva találkozunk","Találkozunk két hét múlva"]]],
 ["library",[["hétfőig","A könyv hétfőig lehet nálam","Hétfőig lehet nálam a könyv"],["keddtől","Keddtől nálam lesz a könyv","A könyv keddtől nálam lesz"]]],
 ["shopping-online",[["megérkezett","A rendelésem tegnap megérkezett","Tegnap megérkezett a rendelésem"],["érkezett","A rendelésem még nem érkezett meg","Még nem érkezett meg a rendelésem"]]],
 ['market-quantity',[['kiflit','Kérek két kiflit','Két kiflit kérek'],['sajtot','Fél kiló sajtot kérek','Kérek fél kiló sajtot']]],
 ['clothing-description',[['kényelmesek','A csizmák kényelmesek','Kényelmesek a csizmák'],['szűkek','A kabátok szűkek','Szűkek a kabátok']]]
]){
 const u=units.find(x=>x.id===id);assert.equal(u.check.ok,0);
 assert.deepEqual(Object.keys(u.check.a2Repair),['1','2']);
 for(const [i,answers] of expected.entries()){
  const r=u.check.a2Repair[i+1];
  assert.ok(r.reason.trim()&&r.q.includes('___')&&r.why.trim(),id);
  assert.deepEqual(r.answers,answers,id);
  assert.equal(new Set(r.answers).size,3);
  assert.equal(Object.keys(r.common).length,2);
  assert.ok(Object.entries(r.common).every(([wrong,explanation])=>!r.answers.includes(wrong)&&explanation.trim()));
 }
}
console.log('PASS: thirty-six optional A2 contrast repair entries with explicit equivalent formulations.');

// Russian-language task cues must not give the inflected Hungarian answer away.
for(const [n,prompt,answer] of [
 [18,'Fáj a ___. (У меня болит голова.)','fejem'],
 [20,'___ be a telefont! (Включи телефон! Обращение на «ты».)','Kapcsold'],
 [21,'Ha lenne kertem, virágokat ___. (Если бы у меня был сад, я бы посадил(а) цветы.)','ültetnék'],
 [22,'Nem ___ fel a kávézót. (Я не позвонил(а) в кафе.)','hívtam'],
 [25,'Át kell ___. (Нам нужно пересесть.)','szállnunk'],
 [27,'Ők az én ___. (Это мои друзья.)','barátaim'],
 [29,'Ezt a levest ___. (Мне вот этот суп, пожалуйста.)','kérem'],
 [46,'Tegnap ___ a jegyet. (Вчера я купил(а) билет.)','megvettem']
]){
 const c=all[n-1].check;
 assert.equal(c.q,prompt,'Russian task cue, lesson '+n);
 assert.equal(c.a[c.ok],answer);
 assert.ok(!c.q.toLowerCase().includes(answer.toLowerCase()),'Answer visible before solving: '+n);
}
assert.deepEqual(lesson('professions-role').reading.lines.slice(-2),[
 ['A következő héten személyes beszélgetésre hívják.','На следующей неделе его приглашают на собеседование.'],
 ['Előtte a feleségével gyakorolja, hogyan mutassa be magyarul a korábbi munkáját.','Перед собеседованием он вместе с женой тренируется рассказывать по-венгерски о своей прежней работе.']
]);
console.log('PASS: eight Russian grammar cues without pre-revealed Hungarian inflection, two interview reading translations.');
