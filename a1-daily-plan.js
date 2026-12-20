/* One next useful action from the existing local A1 journals. */
(function(){
'use strict';
const A=window.TanmuhelyAdaptive;if(!A)return;
function readRoute(){try{return JSON.parse(localStorage.getItem('magyarorosz.lesson-route.v1')||'{}')||{}}catch(_){return {}}}
function dictionary(){const unique=new Map();for(const row of window.MAGYAR_OROSZ_DATA?.A1||[]){if(!unique.has(A.norm(row[0])))unique.set(A.norm(row[0]),row)}return [...unique.values()]}
function verified(r){const best=Number.isFinite(r?.bestScore)&&Number.isFinite(r?.bestMax)&&r.bestMax>0;if(!r)return false;const score=best?r.bestScore:r.score,max=best?r.bestMax:r.max;return Number.isFinite(score)&&Number.isFinite(max)&&max>0&&score>=0&&score<=max&&score/max>=.9}
const skillLinks={build:['Собрать фразы','a1-oktatokjatekok.html?mode=build'],hunt:['Вставить пропущенные слова','a1-oktatokjatekok.html?mode=hunt'],fix:['Исправить ошибки','a1-oktatokjatekok.html?mode=fix'],dict:['Повторить диктант','a1-oktatokjatekok.html?mode=dict'],dialog:['Повторить диалоги','a1-oktatokjatekok.html?mode=dialog'],lessonGrammar:['Повторить правила','a1-nyelvtani-ismetles.html'],reading:['Повторить чтение','a1-szovegertes.html'],listening:['Повторить аудирование','a1-hallasertes.html'],basket:['Повторить покупки с Анной','a1-anna-kosar.html?review=1'],city:['Повторить путь с Анной','a1-anna-varos.html?review=1'],routine:['Повторить распорядок дня','a1-anna-napirend.html?review=1'],home:['Повторить слова и формы дома','a1-anna-otthona.html?review=1'],mission:['Повторить миссии с Анной','a1-anna-missziok.html?review=1']};
function plan(words,data,route,rewards,now=Date.now(),skillDue=null,reviewQueue=null,actualRoute=null){
 const stats=A.summary(words,data,now),completed=route?.completed||{};
 const passed=Array.from({length:46},(_,i)=>completed['A1:'+i]).filter(verified).length;
 const goal=Number(rewards?.goal)||10,today=Number(rewards?.today?.count)||0;
 const savedIndex=Number.isInteger(route?.A1?.lessonIndex)?route.A1.lessonIndex:0;
 const frontier=route?.guidedPath?.A1?.frontier;
 const legacy=savedIndex>0&&!route?.migratedFirstUnit20261121?savedIndex+1:savedIndex;
 const index=Number.isInteger(actualRoute?.index)?actualRoute.index:Math.max(0,Math.min(45,Number.isInteger(frontier)?frontier:legacy));
 const stage=Number.isInteger(actualRoute?.step)?actualRoute.step:Math.max(0,Math.min(5,Number(route?.a1LessonStages?.[index]??route?.A1?.step)||0));
 let action,label,description,href,kind=null,count=0,weak=0,repeated=0;
 const item=Array.isArray(reviewQueue)?reviewQueue[0]:null;
 if(item){action=item.id==='cards'?'review':['mistakes','written','grammar'].includes(item.id)?'review':'skill';kind=item.id;label=item.title;description=item.detail;href=item.href;count=item.count;weak=item.weak;repeated=item.repeated||0}
 // Compatibility for pages or callers without the shared review journal.
 else if(!Array.isArray(reviewQueue)&&stats.due>0){action='review';kind='cards';label='Повторить слова';description=stats.weak?'Начните со слов, в которых были ошибки.':'Пора повторить ранее изученные слова.';href='a1-szokincs-trener.html?mode=review';count=stats.due;weak=stats.weak}
 else if(!Array.isArray(reviewQueue)&&skillDue&&skillLinks[skillDue.kind]){action='skill';kind=skillDue.kind;[label,href]=skillLinks[kind];description='Вернитесь к заданиям, которые пора повторить.';count=1;weak=Number(skillDue.weak===true)}
 else if(passed===46&&stats.total>0&&stats.seen===stats.total){action='exam';label='Пройти пробный экзамен';description='Все уроки проверены; оцените остальные языковые навыки.';href='a1-komplex-vizsga.html'}
 else if(passed===46&&stats.unseen>0){action='new';label='Изучить новые слова';description='Изучите оставшиеся слова A1 блоками до пяти.';href='a1-szokincs-trener.html?mode=new'}
 else {action='lesson';label='Продолжить учебный маршрут';description=passed===0&&!route?.A1?'Начните с Анной: первые фразы и учебный маршрут.':'Урок '+(index+1)+' · '+['Слова','Правило','Разговор','Письмо','Текст','Проверка'][stage]+'. Продолжите с сохранённого места.';href='index.html?level=A1'}
 return {stats,passed,goal,today,index,stage,action,kind,count,weak,repeated,label,description,href,goalDone:today>=goal}
}
function current(now=Date.now()){return plan(dictionary(),A.read(),readRoute(),window.TanmuhelyRewards?.summary(),now,window.TanmuhelySkillReview?.next(undefined,now),window.TanmuhelyPersonalReview?.current(now),window.TanuloWorkbook?.guidedOverview?.('A1'))}
const el=(tag,text,cls)=>{const x=document.createElement(tag);if(text!==undefined)x.textContent=text;if(cls)x.className=cls;return x};
function render(){
 const target=document.getElementById('a1PersonalNext'),home=document.getElementById('a1HomeDaily'),note=document.getElementById('a1HomeDailyNote');if(!target&&!home)return;
 const level=document.querySelector('input[name=landingLevel]:checked')?.value||document.querySelector('.welcome .level.active')?.dataset.level||'A1';
 const micro=document.getElementById('a1HomeMicro');if(micro)micro.hidden=level!=='A1';
 if(target)target.hidden=level!=='A1';if(home)home.hidden=true;if(note)note.hidden=true;
 if(level!=='A1')return;
 const p=current(),due=p.action==='review'||p.action==='skill';
 const reason=due?(p.repeated?'Начнём с заданий, в которых ошибки повторялись.':p.weak?'Сначала исправим ошибки.':'Пора повторить изученное.'):'';
 const optional=p.goalDone?'Цель на сегодня достигнута. Можно отдохнуть или продолжить по желанию.':'';
 function body(root,compact){
  root.replaceChildren();root.dataset.action=p.action;root.dataset.kind=p.kind||'';
  root.append(el('h3','Анна рекомендует'));
  if(compact||p.action!=='lesson'){root.append(el('strong',p.label,'anna-daily-topic'));if(reason)root.append(el('p',reason,'anna-daily-reason'))}
  if(due&&p.count>0)root.append(el('p','К повторению: '+p.count+(p.weak?' · с ошибками: '+p.weak:'')+(p.repeated?' · повторные ошибки: '+p.repeated:''),'anna-daily-count'));
  root.append(el('p',p.description));
  if(optional)root.append(el('p',optional,'anna-daily-rest'));
  if(!compact&&!optional)root.append(el('p','Сегодня: '+p.today+'/'+p.goal+' верных заданий','muted'));
  const button=el('a',due?'Начать повторение →':p.action==='lesson'?'К учебному маршруту →':p.label+' →','a1-personal-action');button.href=p.href;
  if(compact)button.id='a1HomeDailyStart';
  if(p.action==='lesson'&&document.getElementById('lessonsPrimary'))button.onclick=e=>{e.preventDefault();document.getElementById('lessonsPrimary').click()};
  root.append(button);
 }
 if(target)body(target,false);
 if(home&&p.action!=='lesson'){body(home,true);home.hidden=false}
 if(note&&p.action==='lesson'){note.hidden=false;note.textContent=optional||(p.passed===0&&p.index===0&&p.stage===0?'Анна рекомендует начать с первых фраз или продолжить первый урок.':'Анна рекомендует продолжить маршрут. Запланированных повторений нет.')}
}
window.TanmuhelyDailyPlan={plan,current,render};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',render);else render();
window.addEventListener('pageshow',render);window.addEventListener('storage',render);window.addEventListener('a1rewardchange',render);
document.addEventListener('change',e=>{if(e.target.name==='landingLevel')setTimeout(render,0)});
document.addEventListener('click',e=>{if(e.target.closest?.('.welcome .level,#studyBack,[data-workshop-page="home"]'))setTimeout(render,0)});
document.addEventListener('visibilitychange',()=>{if(!document.hidden)render()});
})();

'use strict';
(()=>{
function buildPlan(input){
 const n=v=>Number.isFinite(v)&&v>0?Math.floor(v):0;
 const wordDue=n(input.wordDue),grammarDue=n(input.grammarDue),newWords=n(input.newWords),lesson=n(input.nextLesson);
 const tasks=[
 {id:'words',minutes:5,title:wordDue?'Трудные слова':'Словарный маршрут',description:wordDue?'К повторению: '+wordDue+' значений. Начните с пяти трудных слов.':newWords?'Не проверено письменно: '+newWords+' значений. Учите по пять.':'Повторите знакомые слова.',href:'a1-szokincs-trener.html'+(wordDue?'?mode=mistakes':'?mode=route'),done:n(input.wordsToday)>=5,progress:n(input.wordsToday)+' / 5'},
 {id:'grammar',minutes:4,title:'Грамматика',description:grammarDue?'К повторению: '+grammarDue+' правил или вопросов.':'Выберите знакомое правило и выполните короткую проверку.',href:'a1-grammar-review.html'+(grammarDue?'?mode=due':''),done:n(input.grammarToday)>=1,progress:n(input.grammarToday)>=1?'✓':'0 / 1'},
 {id:'lesson',minutes:6,title:lesson?'Продолжить уроки':'Закрепить пройденное',description:lesson?'Первый незавершённый урок: '+lesson+'. Продолжите с сохранённого места или выберите этот урок.':'Все 46 уроков отмечены как завершённые. Можно повторить материал.',target:'lesson',done:n(input.lessonsToday)>=1,progress:n(input.lessonsToday)>=1?'✓':'0 / 1'}
 ];
 return tasks;
}
function read(k){try{const d=JSON.parse(localStorage.getItem(k)||'{}');return d&&typeof d==='object'&&!Array.isArray(d)?d:{}}catch(_){return {}}}
function dateKey(t){const d=new Date(t);return Number.isFinite(d.getTime())?[d.getFullYear(),d.getMonth()+1,d.getDate()].join('-'):''}
function summary(now=Date.now()){
 const withHistory=window.TanmuhelyA1SenseHistory || (records=>records);
 const today=dateKey(now),v=withHistory(read('magyarorosz.a1-coverage-trainer-senses.v1')),errors=withHistory(read('magyarorosz.a1-vocab-mistakes.v1')),g=read('magyarorosz.a1-grammar-journal.v1'),l=read('magyarorosz.lesson-route.v1');
 const senseKey=r=>JSON.stringify([r[0].normalize('NFC').trim().toLocaleLowerCase('hu-HU'),r[1].normalize('NFC').trim()]);
 const keys=[...new Set((window.MAGYAR_OROSZ_DATA?.A1||[]).filter(r=>Array.isArray(r)&&r.length===4&&r.every(x=>typeof x==='string'&&x.trim())).map(senseKey))];
 const active=(x,field)=>x?.active&&(!Number.isFinite(x[field])||x[field]<=now);
 const completed=l.completed||{};
 const next=Array.from({length:46},(_,i)=>i).find(i=>!completed['A1:'+i]);
 return {wordDue:keys.filter(k=>active(errors[k],'nextReview')).length,grammarDue:Object.values(g).filter(x=>active(x,'due')).length,newWords:keys.filter(k=>v[k]?.typedVerified!==true).length,nextLesson:next===undefined?0:next+1,wordsToday:keys.filter(k=>dateKey(v[k]?.lastVerifiedAt)===today).length,grammarToday:Object.values(g).filter(x=>dateKey(x?.lastVerifiedAt)===today).length,lessonsToday:Object.entries(completed).filter(([k,x])=>/^A1:\d+$/.test(k)&&dateKey(x?.date)===today).length};
}
window.TanmuhelyA1DailyPlan={buildPlan,summary};
})();
