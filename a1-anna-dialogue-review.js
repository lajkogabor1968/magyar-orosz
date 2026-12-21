'use strict';
// One source for the dialogue prompts and review counts on both pages.
(()=>{
const option=(hu,ru,variants,branch)=>({hu,ru,variants:[hu,...variants],branch});
const scenarios=[
{id:'cafe',hu:'A kávézóban',ru:'В кафе',art:'0% 100%',endArt:'100% 100%',alt:'Анна в уютном кафе',steps:[
{hu:'Szia! Mit kérsz?',ru:'Привет! Что будешь пить?',options:[option('Egy teát kérek.','Чай, пожалуйста.',['Teát kérek','Kérek egy teát','Kérek teát','Teát kérek szépen'],{hu:'Rendben, teát kérsz.',ru:'Хорошо, ты хочешь чай.'}),option('Egy kávét kérek.','Кофе, пожалуйста.',['Kávét kérek','Kérek egy kávét','Kérek kávét','Kávét kérek szépen'],{hu:'Rendben, kávét kérsz.',ru:'Хорошо, ты хочешь кофе.'})]},
{hu:'Kérsz vizet is?',ru:'Хочешь ещё и воды?',options:[option('Igen, kérek.','Да, хочу.',['Igen','Igen kérek vizet','Igen vizet kérek','Kérek vizet','Igen köszönöm'],{hu:'Tessék, itt a víz.',ru:'Пожалуйста, вот вода.'}),option('Nem, köszönöm.','Нет, спасибо.',['Nem','Nem kérek','Nem kérek vizet','Nem köszönöm szépen'],{hu:'Rendben, akkor csak az ital.',ru:'Хорошо, тогда только напиток.'})]},
{hu:'Tessék, itt az italod.',ru:'Пожалуйста, вот твой напиток.',options:[option('Köszönöm szépen.','Большое спасибо.',['Köszönöm','Köszi','Nagyon köszönöm'],{hu:'Szívesen!',ru:'Пожалуйста!'})]}]},
{id:'bakery',hu:'A pékségben',ru:'В пекарне',art:'0% 0%',endArt:'100% 0%',alt:'Анна у прилавка пекарни',steps:[
{hu:'Szia! Mit kérsz a pékségben?',ru:'Привет! Что хочешь купить в пекарне?',options:[option('Egy kenyeret kérek.','Одну буханку хлеба, пожалуйста.',['Kenyeret kérek','Kérek egy kenyeret','Kérek kenyeret'],{hu:'Rendben, egy kenyeret.',ru:'Хорошо, одну буханку хлеба.'}),option('Két kiflit kérek.','Два рогалика, пожалуйста.',['Kérek két kiflit','Két kiflit kérek szépen','Két kifli lesz'],{hu:'Rendben, két kiflit.',ru:'Хорошо, два рогалика.'})]},
{hu:'Kérsz még egy zsemlét?',ru:'Хочешь ещё булочку?',options:[option('Igen, kérek.','Да, хочу.',['Igen','Igen kérek egy zsemlét','Igen zsemlét kérek','Egy zsemlét kérek','Kérek egy zsemlét'],{hu:'Jó, egy zsemlét is kérünk.',ru:'Хорошо, попросим ещё булочку.'}),option('Nem, köszönöm.','Нет, спасибо.',['Nem','Nem kérek','Nem kérek zsemlét','Nem köszönöm szépen'],{hu:'Rendben, akkor ennyi.',ru:'Хорошо, тогда всё.'})]},
{hu:'Induljunk! Szia!',ru:'Пойдём! Пока!',options:[option('Szia!','Пока!',['Viszlát','Viszontlátásra','Szia Anna','Szia szia','Szervusz'],{hu:'Szia, találkozunk!',ru:'Пока, ещё увидимся!'})]}]},{"id":"intro","hu":"Ismerkedés","ru":"Знакомство","image":"anna-character.webp","size":"contain","art":"center","endArt":"center","alt":"Анна в венгерском народном костюме","new":true,"steps":[{"hu":"Hogy vagy?","ru":"Как дела?","options":[{"hu":"Jól vagyok, köszönöm.","ru":"Хорошо, спасибо.","variants":["Jól vagyok, köszönöm.","Jól vagyok","Jól köszönöm","Köszönöm jól","Jól"],"branch":{"hu":"Örülök!","ru":"Рада!"}},{"hu":"Fáradt vagyok.","ru":"Я устал(а).","variants":["Fáradt vagyok.","Kicsit fáradt vagyok","Nagyon fáradt vagyok"],"branch":{"hu":"Pihenj egy kicsit!","ru":"Немного отдохни!"}}]},{"hu":"Beszélsz magyarul?","ru":"Ты говоришь по-венгерски?","options":[{"hu":"Igen, egy kicsit.","ru":"Да, немного.","variants":["Igen, egy kicsit.","Igen","Egy kicsit","Egy kicsit beszélek magyarul","Igen egy kicsit beszélek magyarul"],"branch":{"hu":"Nagyon jó!","ru":"Очень хорошо!"}},{"hu":"Még nem beszélek magyarul.","ru":"Я ещё не говорю по-венгерски.","variants":["Még nem beszélek magyarul.","Még nem","Nem beszélek magyarul","Nem"],"branch":{"hu":"Semmi baj, tanulunk együtt.","ru":"Ничего страшного, будем учиться вместе."}}]},{"hu":"Köszönöm.","ru":"Спасибо.","options":[{"hu":"Szívesen!","ru":"Пожалуйста!","variants":["Szívesen!","Nagyon szívesen","Nincs mit"],"branch":{"hu":"Szia!","ru":"Пока!"}}]}]},{"id":"home","hu":"Otthon","ru":"Дома","image":"a1-home-tiles.webp","size":"300% 300%","art":"0% 100%","endArt":"0% 0%","alt":"Предметы и комнаты дома","new":true,"steps":[{"hu":"Hol vagy?","ru":"Где ты?","options":[{"hu":"A konyhában vagyok.","ru":"Я на кухне.","variants":["A konyhában vagyok.","A konyhában","Konyhában vagyok"],"branch":{"hu":"Értem.","ru":"Понятно."}},{"hu":"A nappaliban vagyok.","ru":"Я в гостиной.","variants":["A nappaliban vagyok.","A nappaliban","Nappaliban vagyok"],"branch":{"hu":"Rendben.","ru":"Хорошо."}}]},{"hu":"Hol van a könyv?","ru":"Где книга?","options":[{"hu":"Az asztalon van.","ru":"Она на столе.","variants":["Az asztalon van.","Az asztalon","A könyv az asztalon van","Az asztalon van a könyv"],"branch":{"hu":"Köszönöm, megtaláltam.","ru":"Спасибо, я нашла."}},{"hu":"A széken van.","ru":"Она на стуле.","variants":["A széken van.","A széken","A könyv a széken van","A széken van a könyv"],"branch":{"hu":"Köszönöm, látom.","ru":"Спасибо, вижу."}}]},{"hu":"Kérsz teát?","ru":"Хочешь чаю?","options":[{"hu":"Igen, kérek.","ru":"Да, хочу.","variants":["Igen, kérek.","Igen","Kérek teát","Igen teát kérek","Igen köszönöm"],"branch":{"hu":"Tessék!","ru":"Пожалуйста!"}},{"hu":"Nem, köszönöm.","ru":"Нет, спасибо.","variants":["Nem, köszönöm.","Nem","Nem kérek","Nem kérek teát"],"branch":{"hu":"Rendben.","ru":"Хорошо."}}]}]},{"id":"shop","hu":"A boltban","ru":"В магазине","image":"a1-shopping-tiles.webp","size":"300% 300%","art":"0% 0%","endArt":"100% 50%","alt":"Продукты в магазине","new":true,"steps":[{"hu":"Mit szeretne?","ru":"Что бы Вы хотели?","options":[{"hu":"Egy almát kérek.","ru":"Одно яблоко, пожалуйста.","variants":["Egy almát kérek.","Almát kérek","Kérek egy almát","Szeretnék egy almát"],"branch":{"hu":"Tessék, egy alma.","ru":"Пожалуйста, одно яблоко."}},{"hu":"Egy banánt kérek.","ru":"Один банан, пожалуйста.","variants":["Egy banánt kérek.","Banánt kérek","Kérek egy banánt","Szeretnék egy banánt"],"branch":{"hu":"Tessék, egy banán.","ru":"Пожалуйста, один банан."}}]},{"hu":"Még valamit?","ru":"Что-нибудь ещё?","options":[{"hu":"Tejet kérek.","ru":"Молоко, пожалуйста.","variants":["Tejet kérek.","Kérek tejet","Szeretnék tejet","Egy liter tejet kérek"],"branch":{"hu":"Tessék, itt a tej.","ru":"Пожалуйста, вот молоко."}},{"hu":"Nem, köszönöm.","ru":"Нет, спасибо.","variants":["Nem, köszönöm.","Nem","Nem kérek","Ennyi köszönöm","Csak ennyit kérek"],"branch":{"hu":"Rendben.","ru":"Хорошо."}}]},{"hu":"Tessék!","ru":"Пожалуйста!","options":[{"hu":"Köszönöm szépen.","ru":"Большое спасибо.","variants":["Köszönöm szépen.","Köszönöm","Nagyon köszönöm","Köszönöm szépen viszontlátásra"],"branch":{"hu":"Szívesen, viszontlátásra!","ru":"Пожалуйста, до свидания!"}}]}]}];

// Each initial answer selects a different next prompt, not just a different acknowledgement.
const dailyStudy={hu:'Mikor tanulsz?',ru:'Когда ты учишься?',options:[
 option('Reggel tanulok.','Я учусь утром.',['Reggel','Reggel fogok tanulni'],{hu:'Jó tanulást!',ru:'Успехов в учёбе!'}),
 option('Délután tanulok.','Я учусь во второй половине дня.',['Délután','Délután fogok tanulni'],{hu:'Értem.',ru:'Понятно.'})
]};
const dailyWork={hu:'Mikor kezdesz?',ru:'Когда ты начинаешь работу?',options:[
 option('Nyolckor kezdek.','Начинаю в восемь.',['Nyolckor','Nyolc órakor kezdek','Reggel nyolckor kezdek','Nyolc órakor'],{hu:'Értem, nyolckor.',ru:'Понятно, в восемь.'}),
 option('Kilenc órakor kezdek.','Начинаю в девять.',['Kilenckor','Kilenckor kezdek','Reggel kilenckor kezdek','Kilenc órakor'],{hu:'Rendben, kilenckor.',ru:'Хорошо, в девять.'})
]};
const marketApple={hu:'Hány almát kér?',ru:'Сколько яблок Вы хотите?',options:[
 option('Két almát kérek.','Два яблока, пожалуйста.',['Kettőt','Kettőt kérek','Kérek két almát','Két almát'],{hu:'Tessék, két alma.',ru:'Пожалуйста, два яблока.'}),
 option('Három almát kérek.','Три яблока, пожалуйста.',['Hármat','Hármat kérek','Kérek három almát','Három almát'],{hu:'Tessék, három alma.',ru:'Пожалуйста, три яблока.'})
]};
const marketMilk={hu:'Mennyi tejet kér?',ru:'Сколько молока Вы хотите?',options:[
 option('Egy liter tejet kérek.','Один литр молока, пожалуйста.',['Egy litert','Egy litert kérek','Kérek egy liter tejet','Egy liter tejet'],{hu:'Tessék, egy liter tej.',ru:'Пожалуйста, литр молока.'}),
 option('Két liter tejet kérek.','Два литра молока, пожалуйста.',['Két litert','Két litert kérek','Kérek két liter tejet','Két liter tejet'],{hu:'Tessék, két liter tej.',ru:'Пожалуйста, два литра молока.'})
]};
scenarios.push(
 {id:'dayplan',hu:'A mai nap',ru:'Планы на сегодня',image:'anna-character.webp',size:'contain',art:'center',endArt:'center',alt:'Анна в венгерском народном костюме',new:true,steps:[
 {hu:'Mit csinálsz ma?',ru:'Что ты делаешь сегодня?',options:[
  {...option('Ma tanulok.','Сегодня я учусь.',['Tanulok','Ma fogok tanulni','Tanulni fogok'],{hu:'Értem, tanulsz.',ru:'Понятно, ты учишься.'}),next:dailyStudy},
  {...option('Ma dolgozom.','Сегодня я работаю.',['Dolgozom','Ma dolgozok','Dolgozok','Ma fogok dolgozni','Dolgozni fogok'],{hu:'Értem, dolgozol.',ru:'Понятно, ты работаешь.'}),next:dailyWork}
 ]},dailyStudy,
 {hu:'Mit csinálsz este?',ru:'Что ты делаешь вечером?',options:[
  option('Este olvasok.','Вечером читаю.',['Olvasok','Könyvet olvasok','Este könyvet olvasok','Este olvasni fogok'],{hu:'Jó olvasást!',ru:'Приятного чтения!'}),
  option('Este pihenek.','Вечером отдыхаю.',['Pihenek','Este pihenni fogok','Pihenni fogok'],{hu:'Jó pihenést!',ru:'Хорошего отдыха!'})
 ]}]},
 {id:'market',hu:'A piacon',ru:'На рынке',image:'a1-shopping-tiles.webp',size:'300% 300%',art:'0% 0%',endArt:'100% 50%',alt:'Продукты на рынке',new:true,steps:[
 {hu:'Mit szeretne?',ru:'Что бы Вы хотели?',options:[
  {...option('Almát kérek.','Яблоки, пожалуйста.',['Kérek almát','Szeretnék almát','Almát szeretnék','Almát kérek szépen'],{hu:'Rendben.',ru:'Хорошо.'}),next:marketApple},
  {...option('Tejet kérek.','Молоко, пожалуйста.',['Kérek tejet','Szeretnék tejet','Tejet szeretnék','Tejet kérek szépen'],{hu:'Rendben.',ru:'Хорошо.'}),next:marketMilk}
 ]},marketApple,
 {hu:'Még valamit?',ru:'Что-нибудь ещё?',options:[
  option('Kenyeret kérek.','Хлеб, пожалуйста.',['Kérek kenyeret','Egy kenyeret kérek','Kenyeret is kérek','Szeretnék kenyeret'],{hu:'Tessék, viszontlátásra!',ru:'Пожалуйста, до свидания!'}),
  option('Nem, köszönöm.','Нет, спасибо.',['Nem','Nem kérek','Csak ennyit kérek','Ennyi köszönöm','Nem kérek mást'],{hu:'Viszontlátásra!',ru:'До свидания!'})
 ]}]}
);
const reviewLegacyKey='magyarorosz.a1-anna-dialogues.review.v1',reviewKey='magyarorosz.a1-anna-dialogues.review.v2';
const reviewId=(scenario,q)=>JSON.stringify([scenario.id,q.hu]);
const reviewCatalog=new Map();
for(const scenario of scenarios){const visit=q=>{const id=reviewId(scenario,q);if(reviewCatalog.has(id))return;reviewCatalog.set(id,{scenario,q});for(const o of q.options){if(o.next)visit(o.next)}};scenario.steps.forEach(visit)}
const reviewIntervals=[1,3,7];
function reviewToday(){const now=new Date();return Math.floor(Date.UTC(now.getFullYear(),now.getMonth(),now.getDate())/86400000)}

function readSchedule(){const schedule=new Map();let migrated=false;try{const raw=localStorage.getItem(reviewKey);const data=raw===null?null:JSON.parse(raw);if(Array.isArray(data)){for(const entry of data){if(!Array.isArray(entry)||entry.length!==2)continue;const [id,state]=entry;if(reviewCatalog.has(id)&&state&&Number.isInteger(state.stage)&&state.stage>=0&&state.stage<=reviewIntervals.length&&Number.isSafeInteger(state.day)&&state.day>=0)schedule.set(id,{stage:state.stage,day:state.day})}}else{const legacy=JSON.parse(localStorage.getItem(reviewLegacyKey));if(Array.isArray(legacy)){for(const id of legacy){if(reviewCatalog.has(id))schedule.set(id,{stage:0,day:reviewToday()})}migrated=true}}}catch{}return {schedule,migrated}}
function dueIds(schedule){const today=reviewToday();return [...schedule].filter(([,state])=>state.day<=today).sort((a,b)=>a[1].day-b[1].day).map(([id])=>id)}
window.AnnaDialogueReview={scenarios,reviewId,reviewCatalog,reviewIntervals,reviewToday,reviewKey,readSchedule,dueIds};
})();
