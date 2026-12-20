/* One next useful action, computed from local A1 progress. */
(function(){
'use strict';
const A=window.TanmuhelyAdaptive;if(!A)return;
function readRoute(){try{return JSON.parse(localStorage.getItem('magyarorosz.lesson-route.v1')||'{}')||{}}catch(_){return {}}}
function dictionary(){const unique=new Map();for(const row of window.MAGYAR_OROSZ_DATA?.A1||[]){if(!unique.has(A.norm(row[0])))unique.set(A.norm(row[0]),row)}return [...unique.values()]}
function plan(words,data,route,rewards,now=Date.now(),skillDue=null){
 const stats=A.summary(words,data,now);const completed=route?.completed||{};const passed=Array.from({length:46},(_,i)=>completed['A1:'+i]).filter(r=>r&&Number(r.max)>0&&Number(r.score)/Number(r.max)>=.9).length;
 const goal=Number(rewards?.goal)||10, today=Number(rewards?.today?.count)||0;
 const index=Number.isInteger(route?.A1?.lessonIndex)?Math.max(0,Math.min(45,route.A1.lessonIndex)):0;
 let action,label,description,href;
 if(stats.due>0){action='review';label='Повторить слова (до '+Math.min(5,stats.due)+')';description=stats.weak?'Начните со слов, в которых были ошибки.':'Пора повторить ранее изученные слова.';href='a1-szokincs-trener.html?mode=review'}
 else if(skillDue){action='skill';const titles={build:'Собрать фразы',hunt:'Вставить пропущенные слова',fix:'Исправить ошибки',dict:'Повторить диктант',dialog:'Повторить диалоги',lessonGrammar:'Повторить правила',reading:'Повторить чтение',listening:'Повторить аудирование',basket:'Повторить покупки с Анной',city:'Повторить путь с Анной',routine:'Повторить распорядок дня',home:'Повторить слова и формы дома'};label=titles[skillDue.kind]||'Повторить упражнения';description='Вернитесь к заданиям, которые пора повторить.';href=skillDue.kind==='home'?'a1-anna-otthona.html?review=1':skillDue.kind==='routine'?'a1-anna-napirend.html?review=1':skillDue.kind==='city'?'a1-anna-varos.html?review=1':skillDue.kind==='basket'?'a1-anna-kosar.html?review=1':skillDue.kind==='listening'?'a1-hallasertes.html':skillDue.kind==='reading'?'a1-szovegertes.html':skillDue.kind==='lessonGrammar'?'a1-nyelvtani-ismetles.html':'a1-oktatokjatekok.html?mode='+encodeURIComponent(skillDue.kind)}
 else if(passed===46&&stats.total>0&&stats.seen===stats.total){action='exam';label='Пройти пробный экзамен';description='Все уроки проверены; оцените остальные языковые навыки.';href='a1-komplex-vizsga.html'}
 else if(today<goal&&stats.unseen>0&&passed>0){action='new';label='Изучить новые слова (до '+Math.min(5,stats.unseen)+')';description='Слова из основного словаря A1.';href='a1-szokincs-trener.html?mode=new'}
 else {action='lesson';label='Продолжить учебный маршрут';description=passed===0?'Начните с учебного маршрута: слова, правила и речь.':'Продолжите учебный маршрут с сохранённого места.';href='index.html'}
 return {stats,passed,goal,today,index,action,label,description,href}
}
function current(){return plan(dictionary(),A.read(),readRoute(),window.TanmuhelyRewards?.summary(),Date.now(),window.TanmuhelySkillReview?.next())}
function render(){const target=document.getElementById('a1PersonalNext');if(!target)return;const level=document.querySelector('.welcome .level.active')?.dataset.level||'A1';target.hidden=level!=='A1';if(target.hidden)return;const p=current();target.replaceChildren();const el=(tag,text)=>{const x=document.createElement(tag);x.textContent=text;return x};target.append(el('h3','Ваш следующий шаг'),el('p',p.description));const info=el('p','К повторению: '+p.stats.due+' · Новые: '+p.stats.unseen+' · Уроки ≥90%: '+p.passed+'/46');info.className='muted';target.append(info);const goal=el('p','Сегодня: '+p.today+'/'+p.goal+' верных заданий');target.append(goal);const button=el('a',p.label);button.href=p.href;button.className='a1-personal-action';if(p.action==='lesson'&&document.getElementById('lessonsPrimary'))button.onclick=e=>{e.preventDefault();document.getElementById('lessonsPrimary').click()};target.append(button)}
window.TanmuhelyDailyPlan={plan,current,render};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',render);else render();
window.addEventListener('pageshow',render);window.addEventListener('storage',render);
document.addEventListener('click',e=>{if(e.target.closest?.('.welcome .level,#studyBack'))setTimeout(render,0)});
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
