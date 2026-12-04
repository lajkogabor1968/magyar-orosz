/* A1 daily situational mission. Local first answers and recovery are separate evidence. */
(()=>{
'use strict';
const KEY='magyarorosz.a1-daily-mission.v1', DAY=86400000;
const scenarios=[["bureau","Бюро находок","Вы уточняете, что находится на стойке.",[["Вам показывают ключ. Спросите: «Что это?»",null,["Mi ez?","Ki ő?","Hogy van?"],0,"Mi ez? — «Что это?» О человеке спросили бы Ki ő?"],["Что означает реплика сотрудника?","Ez egy kulcs.",["Это ключ.","Это телефон.","Где ключ?"],0,"Kulcs — ключ. Ez egy … — «Это …»."],["Вы узнаёте свой телефон. Скажите: «Это мой телефон».",null,["Ez a telefonom.","Ez egy kulcs.","Ez a telefonod."],0,"Telefonom — «мой телефон», telefonod — «твой телефон»."],["Что ответить, если телефон не ваш?","Ez a telefonod?",["Nem, nem az enyém.","Igen, az enyém.","Jó reggelt!"],0,"Az enyém — «мой». Nem, nem az enyém. — «Нет, не мой»."],["Сотрудник вернул ваш телефон. Поблагодарите.",null,["Köszönöm szépen!","Elnézést!","Nem értem."],0,"Köszönöm szépen! — «Большое спасибо!»"]]],["neighbor","Встреча с соседом","Вы знакомитесь с соседом в подъезде.",[["Вечером вы встречаете незнакомого соседа. Поздоровайтесь вежливо.",null,["Jó estét kívánok!","Jó reggelt kívánok!","Viszontlátásra!"],0,"Jó estét kívánok! — «Добрый вечер!»"],["Что вас спрашивают?","Hogy hívják?",["Как вас зовут?","Как вы себя чувствуете?","Где вы живёте?"],0,"Hogy hívják? — вежливый вопрос об имени."],["Назовите своё имя: «Меня зовут Анна».",null,["Annának hívnak.","Annával megyek.","Anna itt lakik."],0,"Annának hívnak. — «Меня зовут Анна»."],["Сосед представился. Скажите: «Очень приятно!»",null,["Örülök, hogy megismerhetem.","Most hazamegyek.","Jó étvágyat!"],0,"Örülök, hogy megismerhetem. — вежливое «Рад(а) познакомиться»."],["Вы прощаетесь с соседом на «вы».",null,["Viszontlátásra!","Jó étvágyat!","Hogy hívják?"],0,"Viszontlátásra! — «До свидания!»"]]],["bakery","В пекарне","Вы покупаете одну булочку и уточняете цену.",[["Попросите одну булочку.",null,["Egy zsemlét kérek.","Egy kiflit kérek.","Két zsemlét kérek."],0,"Zsemle — круглая булочка; kérek — «я прошу». Здесь zsemle → zsemlét."],["Что спрашивает продавец?","Mást is kér?",["Хотите что-нибудь ещё?","Как вас зовут?","Сколько это стоит?"],0,"Mást is kér? — «Ещё что-нибудь?»"],["Больше ничего не нужно. Ответьте: «Нет, спасибо».",null,["Nem, köszönöm.","Igen, kérem.","Két zsemlét kérek."],0,"Nem, köszönöm. — «Нет, спасибо»."],["Уточните цену.",null,["Mennyibe kerül?","Mikor nyitnak?","Hol van a pékség?"],0,"Mennyibe kerül? — «Сколько это стоит?»"],["Что отвечает продавец?","Háromszáz forint.",["Триста форинтов.","Тридцать форинтов.","Три тысячи форинтов."],0,"Háromszáz — 300, harminc — 30, háromezer — 3000."]]],["bus","Поездка на автобусе","Вы ищете остановку и узнаёте, когда отправляется автобус.",[["Спросите, где автобусная остановка.",null,["Hol van a buszmegálló?","Hol van a mosdó?","Mikor indul a busz?"],0,"Buszmegálló — автобусная остановка. Hol van …? — «Где находится …?»"],["Что вас просят сделать?","Menjen egyenesen!",["Идите прямо!","Поверните направо!","Подождите здесь!"],0,"Egyenesen — «прямо». Menjen — вежливое «идите»."],["Спросите: «Когда отправляется автобус?»",null,["Mikor indul a busz?","Hol áll meg a busz?","Mennyibe kerül a jegy?"],0,"Mikor? — «когда?». Indul — «отправляется»."],["Что вам ответили?","A busz nyolckor indul.",["Автобус отправляется в восемь.","Автобус отправляется в девять.","Автобус уже ушёл."],0,"Nyolc — восемь, nyolckor — в восемь часов."],["Попросите один билет.",null,["Egy jegyet kérek.","Egy kávét kérek.","Két jegyet kérek."],0,"Jegy — билет. Egy jegyet kérek. — «Один билет, пожалуйста»."]]],["cafe","В кафе","Вы заказываете кофе и просите счёт.",[["Закажите один кофе.",null,["Egy kávét kérek.","Egy teát kérek.","Két kávét kérek."],0,"Kávé — кофе; egy — один. В этой фразе kávé → kávét."],["Что вас спрашивают?","Tejjel vagy tej nélkül?",["С молоком или без молока?","С сахаром или без сахара?","Здесь или с собой?"],0,"Tej — молоко. Tejjel — с молоком; tej nélkül — без молока."],["Отметьте, что хотите кофе без молока.",null,["Tej nélkül kérem.","Tejjel kérem.","Két kávét kérek."],0,"Nélkül — «без». Tej nélkül kérem. — «Без молока, пожалуйста»."],["Попросите счёт.",null,["A számlát kérem.","Egy pohár vizet kérek.","Hol van a bejárat?"],0,"Számla — счёт. A számlát kérem. — «Счёт, пожалуйста»."],["Спросите, можно ли оплатить картой.",null,["Lehet kártyával fizetni?","Mikor nyitnak?","Hol van az állomás?"],0,"Kártyával — «картой», fizetni — «платить»."]]],["market","На рынке","Вы покупаете яблоки и проверяете количество.",[["Что вы услышали?","Egy kiló almát kérek.",["Килограмм яблок, пожалуйста.","Килограмм груш, пожалуйста.","Два килограмма яблок, пожалуйста."],0,"Alma — яблоко; egy kiló — один килограмм."],["Попросите два килограмма яблок.",null,["Két kiló almát kérek.","Egy kiló almát kérek.","Két kiló körtét kérek."],0,"Перед существительным «два» — két; körte — груша."],["Что говорит продавец?","Van zöld alma.",["Есть зелёные яблоки.","Есть красные яблоки.","Зелёных яблок нет."],0,"Van — «есть», zöld — «зелёный»."],["Спросите о цене яблок за килограмм.",null,["Mennyibe kerül egy kiló alma?","Hol van egy kiló alma?","Mikor jön a busz?"],0,"Mennyibe kerül …? — «Сколько стоит …?»"],["Яблок достаточно. Скажите: «Больше ничего не нужно, спасибо».",null,["Mást nem kérek, köszönöm.","Még egy kilót kérek.","Köszönöm, de nem értem."],0,"Mást nem kérek. — «Больше ничего не нужно»."]]],["appointment","Запись на приём","Вы согласовываете день и время приёма.",[["Попросите назначить приём.",null,["Időpontot szeretnék kérni.","Egy jegyet szeretnék kérni.","Egy kávét szeretnék kérni."],0,"Időpont — назначенные дата и время; szeretnék — «я хотел(а) бы»."],["Что вам предлагают?","Hétfőn tízkor jó?",["В понедельник в десять подходит?","Во вторник в десять подходит?","В понедельник в два подходит?"],0,"Hétfőn — в понедельник; tízkor — в десять часов."],["Подтвердите, что время подходит.",null,["Igen, jó.","Nem, nem jó.","Hol van a rendelő?"],0,"Igen, jó. — «Да, подходит»."],["Уточните, где находится кабинет врача.",null,["Hol van a rendelő?","Mikor indul a busz?","Mennyibe kerül a kenyér?"],0,"Rendelő — кабинет или амбулатория."],["Что вам ответили?","A rendelő a földszinten van.",["Кабинет на первом этаже, на уровне входа.","Кабинет этажом выше.","Кабинет на улице."],0,"Földszint — этаж на уровне земли. Первый этаж над ним называется első emelet."]]],["work","Первый день на работе","Вы знакомитесь с коллегой и узнаёте расписание.",[["Скажите коллеге: «Я здесь работаю».",null,["Itt dolgozom.","Itt lakom.","Most hazamegyek."],0,"Itt — здесь; dolgozom — я работаю."],["Что о себе говорит коллега?","Reggel nyolckor kezdek.",["Я начинаю утром в восемь.","Я начинаю утром в семь.","Я заканчиваю в восемь."],0,"Kezdek — я начинаю; nyolckor — в восемь."],["Спросите, когда будет перерыв.",null,["Mikor van a szünet?","Hol van a szünet?","Mikor indul a busz?"],0,"Szünet — перерыв; mikor — когда."],["Скажите: «Я не понимаю».",null,["Nem értem.","Nem kérem.","Nem dolgozom."],0,"Értem — «понимаю». Nem értem. — «Не понимаю»."],["Вежливо попросите повторить фразу.",null,["Megismételné, kérem?","Hogy hívják?","Jó étvágyat kívánok!"],0,"Megismételné, kérem? — «Не могли бы вы повторить, пожалуйста?»"]]]];
const items=new Map(scenarios.flatMap(([id,title,goal,questions])=>questions.map(([cue,source,options,correct,note],i)=>{const key=id+':'+(i+1);return [key,{key,title,cue,source,options,correct,note}]})));
function days(){const d=new Date();return Math.trunc(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/DAY);}
const plain=x=>x!==null&&typeof x==='object'&&!Array.isArray(x);
const fresh=()=>({version:1,next:0,mission:null,mistakes:{},doneDays:0});
function repair(input){
 if(!plain(input)||input.version!==1)return fresh();
 const {next,mission,mistakes,doneDays}=input;
 const validState=fresh();
 validState.next=Number.isSafeInteger(next)&&next>=0?next%scenarios.length:0;
 validState.doneDays=Number.isSafeInteger(doneDays)&&doneDays>=0?doneDays:0;
 if(plain(mission)&&Number.isSafeInteger(mission.day)&&Number.isInteger(mission.index)&&scenarios[mission.index]){
  const answers=[];
  if(Array.isArray(mission.answers))for(const a of mission.answers.slice(0,5)){const count=scenarios[mission.index][3][answers.length][2].length;if(!Number.isInteger(a)||a<0||a>=count)break;answers.push(a);}
  const cursor=Number.isInteger(mission.cursor)?Math.max(0,Math.min(mission.cursor,answers.length,5)):0;
  validState.mission={day:mission.day,index:mission.index,cursor,answers};
 }
 if(plain(mistakes))for(const [id,m] of Object.entries(mistakes)){
  if(!items.has(id)||!plain(m)||!Number.isSafeInteger(m.due))continue;
  validState.mistakes[id]={due:m.due,weak:m.weak===true,streak:Number.isInteger(m.streak)?Math.max(0,Math.min(4,m.streak)):0,lastError:Number.isSafeInteger(m.lastError)?m.lastError:m.due};
 }
 return validState;
}
function ensure(data,day){
 if(data.mission?.day===day || (data.mission && data.mission.day>day))return false;
 if(data.mission&&data.mission.cursor<5){data.mission={day,index:data.mission.index,cursor:data.mission.cursor,answers:data.mission.answers.slice()};return true;}
 data.mission={day,index:data.next,cursor:0,answers:[]};return true;
}
function recordError(data,id,day){
 data.mistakes[id]={due:day,weak:true,streak:0,lastError:day};
}
function reviewQueue(data,day){return Object.entries(data.mistakes).filter(([,m])=>m.due<=day).sort((a,b)=>Number(b[1].weak)-Number(a[1].weak)||a[1].due-b[1].due||a[0].localeCompare(b[0])).map(([k])=>k);}
function reviewResult(data,id,chosen,day){
 const m=data.mistakes[id],q=items.get(id);if(!q||!m||m.due>day||!Number.isInteger(chosen)||chosen<0||chosen>=q.options.length)return false;
 if(chosen!==q.correct){recordError(data,id,day);return true;}
 if(m.lastError===day){data.mistakes[id]={...m,due:day+1,weak:false,streak:0};return true;}
 const streak=Math.min(m.streak+1,4);
 data.mistakes[id]={...m,due:day+[3,7,14,30][streak-1],weak:false,streak};
 return true;
}
function question(m){const id=scenarios[m.index][0];return items.get(id+':'+(m.cursor+1));}
function answer(data,id,chosen,day){
 const m=data.mission,q=m&&question(m);
 if(!q||q.key!==id||m.answers.length!==m.cursor||!Number.isInteger(chosen)||chosen<0||chosen>=q.options.length)return false;
 m.answers.push(chosen);if(chosen!==q.correct)recordError(data,id,day);return true;
}
function advance(data,id){
 const m=data.mission,q=m&&question(m);
 if(!q||q.key!==id||m.answers.length!==m.cursor+1)return false;
 m.cursor++;if(m.cursor===5){data.doneDays++;data.next=(m.index+1)%scenarios.length;}
 return true;
}
function ordered(q,secret){const seed=[...q.key].reduce((r,c)=>(r*31+c.charCodeAt(0))>>>0,(secret+1)>>>0);const a=q.options.map((_,i)=>i);
 if(seed%2===0)a.reverse();const shift=seed%a.length;return [...a.slice(shift),...a.slice(0,shift)];
}
const root=document.getElementById('screen'),status=document.getElementById('status');if(!root||!status)return;
let local=fresh(),storage=true,started=false,review=null,reviewRun=0;
function warn(){status.textContent='Не получается сохранить результаты на этом устройстве. Пока эта страница открыта, задание можно закончить.';}
function load(){if(!storage)return local;try{const raw=localStorage.getItem(KEY);return repair(raw&&JSON.parse(raw));}catch(_){storage=false;warn();return local;}}
function save(data){local=data;if(!storage)return;try{localStorage.setItem(KEY,JSON.stringify(data));}catch(_){storage=false;warn();}}
function current(){local=load();if(ensure(local,days()))save(local);return local;}
function el(tag,txt,cls){const n=document.createElement(tag);if(txt!==null&&txt!==undefined)n.textContent=txt;if(cls)n.className=cls;return n;}
function btn(txt,f,cls){const b=el('button',txt,cls);b.type='button';b.onclick=f;return b;}
function link(txt,href){const a=el('a',txt);a.href=href;return a;}
function h(text){const n=el('h2',text);n.tabIndex=-1;root.append(n);return n;}
function focus(n){n.focus({preventScroll:true});root.scrollIntoView({block:'nearest'});}
function actionBox(...children){const p=el('div',null,'actions');p.append(...children);return p;}
function feedback(q,chosen){
 const group=el('div',null,'feedback '+(chosen===q.correct?'correct':'bad'));group.setAttribute('role','status');group.tabIndex=-1;
 const hint=el('p',null);
 hint.append(el('strong',chosen===q.correct?'Верно!':'Правильный ответ: '),el('span',q.options[q.correct]));
 hint.lastChild.lang=q.source?'ru':'hu';
 group.append(hint,el('p',q.note));return group;
}
function drawQuestion(q,chosen,respond,go,nextText,day){
 root.append(el('p',q.cue));
 if(q.source){const phrase=el('p',q.source,'prompt');phrase.lang='hu';root.append(phrase);}
 const options=el('div',null,'options');options.setAttribute('role','group');options.setAttribute('aria-label','Варианты ответа');
 const locked=Number.isInteger(chosen);
 for(const i of ordered(q,day)){
  const b=btn(q.options[i],()=>respond(i));b.lang=q.source?'ru':'hu';b.disabled=locked;
  if(locked&&i===q.correct)b.className='correct';else if(locked&&i===chosen)b.className='bad';
  options.append(b);
 }
 root.append(options);
 if(locked){const report=feedback(q,chosen);root.append(report,btn(nextText,go,'primary'));return report;}
 return null;
}
function beginReview(only=null){
 const d=current(),keys=reviewQueue(d,days()).filter(id=>!only||only.includes(id)).slice(0,5);
 if(!keys.length){review=null;render(true);return;}
 review={keys,pos:0,answers:[],only,run:++reviewRun};render(true);
}
function showReview(jump){
 const {keys,pos,answers,only}=review, day=days();const quit=()=>{review=null;render(true);};
 if(pos===keys.length){
  const n=h('Повторение закончено');const recovered=answers.filter((value,i)=>value===items.get(keys[i]).correct).length;
  root.append(el('p','Верно: '+recovered+' из '+keys.length+'. '+(recovered===keys.length?'Удачные ответы появятся позже, когда придёт время повторить.':'Неверные ответы остались в списке.')));
  const again=reviewQueue(current(),day).some(id=>!only||only.includes(id));
  root.append(actionBox(...(again?[btn('Ещё раз повторить ошибки',()=>beginReview(only),'primary')]:[]),btn('К заданию дня',quit)));
  if(jump)focus(n);return;
 }
 const q=items.get(keys[pos]),chosen=answers[pos];const n=h('Повторение: '+(pos+1)+' из '+keys.length);
 root.append(el('p',q.title,'meta'));
 const next=drawQuestion(q,chosen,i=>{
  if(review?.keys[review.pos]!==q.key||Number.isInteger(review.answers[review.pos]))return;
  const d=current();if(!reviewResult(d,q.key,i,day)){review=null;render(true);return;}
  review.answers[review.pos]=i;save(d);render(true,'feedback');
 },()=>{review.pos++;render(true);},pos===keys.length-1?'Посмотреть результат →':'Дальше →',day+17*review.run);
 root.append(actionBox(btn('К заданию дня',quit)));
 if(jump)focus(jump==='feedback'&&next?next:n);
}
function render(jump=false,part=''){
 const d=current(),m=d.mission,day=days(),[id,title,goal,questions]=scenarios[m.index],due=reviewQueue(d,day);
 root.replaceChildren();
 if(review){showReview(part||jump);return;}
 if(m.cursor===5){
  const n=h('На сегодня готово!');
  const first=m.answers.reduce((n,a,i)=>n+Number(a===questions[i][3]),0);
  root.append(el('p',title,'meta'),el('p','С первого раза: '+first+' из '+questions.length+'.'));
  const missed=m.answers.flatMap((v,i)=>v===questions[i][3]?[]:[id+':'+(i+1)]);
  const need=due.filter(k=>missed.includes(k));
  if(need.length)root.append(btn('Разобрать ошибки ('+need.length+')',()=>beginReview(need),'primary'));
  else root.append(el('p',missed.length?'Ошибки сегодняшнего задания разобраны.':'Все ответы верны!'));
  if(due.some(k=>!missed.includes(k)))root.append(actionBox(btn('Другие задания к повторению',()=>beginReview())));
  root.append(el('p','Следующее задание откроется завтра.'),actionBox(link('Продолжить курс A1','./?level=A1')));
  if(jump)focus(n);return;
 }
 if(!started){
  const n=h(title);root.append(el('p',goal),el('p','5 вопросов · обычно несколько минут · без таймера. После ответа появится объяснение.','muted'));
  const chips=el('div',null,'counts');if(d.doneDays)chips.append(el('span','Миссий завершено: '+d.doneDays));
  if(due.length)chips.append(el('span','К повторению: '+due.length));root.append(chips);
  const a=actionBox(btn(m.answers.length?'Продолжить задание →':'Начать задание →',()=>{started=true;render(true);},'primary'));
  if(due.length)a.append(btn('Повторить сложное',()=>beginReview()));
  root.append(a);
  const more=el('details');more.append(el('summary','Как считается результат?'),el('p','Считается первый ответ. Ошибки можно сразу разобрать; позже они появятся здесь снова. Прогресс сохраняется в этом браузере.'));
  root.append(more);if(jump)focus(n);return;
 }
 const q=question(m),chosen=m.answers[m.cursor],n=h(title);
 const p=el('progress');p.max=5;p.value=m.answers.length;p.setAttribute('aria-label','Ход задания');
 root.append(el('p','Шаг '+(m.cursor+1)+' из 5','meta'),p);
 const next=drawQuestion(q,chosen,i=>{
  const latest=current();if(answer(latest,q.key,i,day))save(latest);render(true,'feedback');
 },()=>{
  const latest=current();if(advance(latest,q.key))save(latest);render(true);
 },m.cursor===4?'Посмотреть результат →':'Дальше →',m.day);
 root.append(actionBox(btn('Отложить задание',()=>{started=false;render(true);})));
 if(jump)focus(part==='feedback'&&next?next:n);
}
render();
window.addEventListener('pageshow',e=>{if(e.persisted&&!review)render();});
})();