/* A1 motivation: correct-answer goals and calendar-week challenges. No bonus XP. */
(()=>{
'use strict';
const read=k=>{try{const x=JSON.parse(localStorage.getItem(k)||'{}');return x&&typeof x==='object'&&!Array.isArray(x)?x:{}}catch{return {}}};
const day=d=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
const count=n=>Number.isSafeInteger(n)&&n>=0?n:0;
const TYPES=new Set(['word','sentence','grammar','dialog','lesson']);
function weekRange(now=new Date()){
 const today=new Date(now);today.setHours(12,0,0,0);
 const start=new Date(today);start.setDate(start.getDate()-(start.getDay()+6)%7);
 const end=new Date(start);end.setDate(end.getDate()+6);
 return {start:day(start),end:day(end),today:day(today)};
}
function week(ledger,now=new Date()){
 const range=weekRange(now),days=Object.entries(ledger.days||{}).filter(([date])=>/^\d{4}-\d{2}-\d{2}$/.test(date)&&date>=range.start&&date<=range.today);
 const active=days.filter(([,row])=>count(row?.count)>0).length;
 const correct=days.reduce((sum,[,row])=>sum+count(row?.count),0);
 const kinds=new Set();
 for(const [id,row] of Object.entries(ledger.items||{})){
  const kind=id.split(':')[0];if(TYPES.has(kind)&&typeof row?.last==='string'&&row.last>=range.start&&row.last<=range.today)kinds.add(kind);
 }
 const tasks=[{id:'days',title:'Учиться 3 дня',value:active,target:3,detail:'Дни с верными ответами.'},{id:'correct',title:'30 верных заданий',value:correct,target:30,detail:'Новые ответы и повторения в разные дни.'},{id:'variety',title:'3 вида заданий',value:kinds.size,target:3,detail:'Слова, фразы, грамматика, диалоги или уроки.'}];
 return {...range,tasks:tasks.map(t=>({...t,done:t.value>=t.target})),complete:tasks.every(t=>t.value>=t.target)};
}
function badges({senseRows=[],senses={},skills={},route={},roles={},stories={}}){
 const keys=new Set(senseRows.filter(r=>Array.isArray(r)&&r.length===4&&r.every(x=>typeof x==='string'&&x.trim())).map(r=>JSON.stringify([r[0].normalize('NFC').trim().toLocaleLowerCase('hu-HU'),r[1].normalize('NFC').trim()])));
 const verified=[...keys].filter(k=>senses[k]?.typedVerified===true).length;
 const rows=Object.values(skills),firstCorrect=kinds=>rows.filter(r=>r&&kinds.includes(r.kind)&&count(r.correct)>0).length;
 const completed=Array.from({length:46},(_,i)=>route.completed?.['A1:'+i]).filter(r=>{const best=Number.isFinite(r?.bestScore)&&Number.isFinite(r?.bestMax)&&r.bestMax>0;const score=best?r.bestScore:r?.score,max=best?r.bestMax:r?.max;return Number.isFinite(score)&&Number.isFinite(max)&&max>0&&score>=.9*max&&score<=max}).length;
 const successfulRoles=['bakery','cafe'].filter(id=>roles[id]===3).length;
 const successfulStories=['bakery','cafe'].filter(id=>stories[id]===2).length;
 return [
 {id:'words',mark:'АБ',name:'Знаток слов',desc:'5 значений с верным переводом и самостоятельным написанием.',value:verified,target:5,href:'a1-szokincs-trener.html?mode=route'},
 {id:'grammar',mark:'✓',name:'Знаток грамматики',desc:'5 разных грамматических заданий с верным первым ответом.',value:firstCorrect(['lessonGrammar','fix','hunt']),target:5,href:'a1-nyelvtani-ismetles.html'},
 {id:'reading',mark:'📖',name:'Внимательный читатель',desc:'5 разных вопросов по чтению с верным первым ответом.',value:firstCorrect(['reading']),target:5,href:'a1-szovegertes.html'},
 {id:'listening',mark:'♪',name:'Чуткое ухо',desc:'5 разных вопросов на слух с верным первым ответом.',value:firstCorrect(['listening']),target:5,href:'a1-hallasertes.html'},
 {id:'route',mark:'✦',name:'Три шага вперёд',desc:'3 урока A1 с сохранённым результатом не ниже 90%.',value:completed,target:3,href:'index.html?level=A1&map=1'},
 {id:'role',mark:'💬',name:'Собеседник Анны',desc:'Один диалог: 3 из 3 с первого раза, без подсказок.',value:successfulRoles,target:1,href:'a1-anna-dialogus.html'},
 {id:'story',mark:'☀',name:'Любитель историй',desc:'Обе иллюстрированные истории: 2 из 2 с первого ответа.',value:successfulStories,target:2,href:'a1-tortenetek.html'}
 ].map(b=>({...b,earned:b.value>=b.target}));
}
function model(){
 const history=window.TanmuhelyA1SenseHistory||(x=>x);
 return {daily:window.TanmuhelyRewards?.summary(),weekly:week(read('magyarorosz.a1-achievements.v1')),badges:badges({senseRows:window.MAGYAR_OROSZ_DATA?.A1||[],senses:history(read('magyarorosz.a1-coverage-trainer-senses.v1')),skills:read('magyarorosz.a1-skill-review.v1'),route:read('magyarorosz.lesson-route.v1'),roles:read('magyarorosz.a1-anna-dialogues.v1'),stories:read('magyarorosz.a1-stories.v1')})};
}
const el=(tag,text,cls)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(cls)n.className=cls;return n};
const add=(parent,tag,text,cls)=>{const n=el(tag,text,cls);parent.append(n);return n};
function meter(parent,value,max,label){const node=add(parent,'progress');node.max=max;node.value=Math.min(value,max);node.setAttribute('aria-label',label)}
function drawHome(d){
 const root=document.getElementById('workshopDailyReward');if(!root)return;
 const selected=document.querySelector('#landingLevelMenu input:checked')?.value||'A1';root.hidden=selected!=='A1';root.replaceChildren();if(!d||root.hidden)return;add(root,'h3','Дневная цель A1');add(root,'p',d.today.count+' / '+d.goal+' верных заданий'+(d.today.count>=d.goal?' · ✓ Цель достигнута!':''));
 meter(root,count(d.today.count),d.goal,'Верные задания за сегодня');const a=add(root,'a','Цели и награды →');a.href='a1-fejlodes.html#motivation';
}
function render(){
 const m=model(),d=m.daily;drawHome(d);const root=document.getElementById('motivation');
 if(!root||!d)return;
 const active=document.activeElement?.id==='a1AnswerGoal';
 root.replaceChildren();add(root,'h2','Мои цели и награды');
 const row=add(root,'div',undefined,'motivation-goal');
 const label=add(row,'label','Верных заданий в день');label.htmlFor='a1AnswerGoal';const select=add(label,'select');select.id='a1AnswerGoal';
 for(const n of [5,10,20]){const opt=add(select,'option',String(n));opt.value=String(n)}
 select.value=String(d.goal);
 const status=add(row,'p',undefined,'muted');status.setAttribute('role','status');
 select.onchange=()=>{if(!window.TanmuhelyRewards.setGoal(Number(select.value))){select.value=String(d.goal);status.textContent='Не удалось сохранить цель. Попробуйте ещё раз.';return}window.TanmuhelyDailyPlan?.render()};
 add(row,'p',d.today.count+' / '+d.goal+' верных заданий','motivation-count');meter(row,count(d.today.count),d.goal,'Дневная цель по верным заданиям');
 add(row,'p',d.today.count>=d.goal?'✓ Цель достигнута! Можно отдохнуть или продолжить.':'До цели: '+Math.max(0,d.goal-d.today.count)+'. Каждый верный ответ — шаг вперёд.');
 add(row,'p','Всего XP: '+d.xp+' · Дней подряд: '+d.streak,'muted');
 const weekly=add(root,'div',undefined,'motivation-week');add(weekly,'h3','Задание недели');
 const fmt=s=>s.split('-').reverse().join('.');
 add(weekly,'p',fmt(m.weekly.start)+' — '+fmt(m.weekly.end),'muted');
 const grid=add(weekly,'div',undefined,'motivation-grid');
 for(const t of m.weekly.tasks){const box=add(grid,'div',undefined,'motivation-task');box.dataset.challenge=t.id;add(box,'strong',t.title);add(box,'p',Math.min(t.value,t.target)+' / '+t.target+(t.done?' · ✓':'') ,'motivation-count');meter(box,t.value,t.target,t.title);add(box,'p',t.detail,'muted')}
 add(weekly,'p',m.weekly.complete?'✓ Задание недели выполнено!':'Выберите удобные дни. Пропущенный день не отменяет ваш прогресс.');
 const section=document.getElementById('badges');if(section){section.replaceChildren();add(section,'h2','Награды за навыки');add(section,'p','Получены: '+m.badges.filter(b=>b.earned).length+' из '+m.badges.length+' · Только по сохранённым результатам.','muted');
 const grid=add(section,'div',undefined,'motivation-grid');
 for(const b of m.badges){const card=add(grid,'article',undefined,'motivation-badge');card.dataset.badge=b.id;card.dataset.earned=String(b.earned);const icon=add(card,'span',b.mark,'motivation-medal');icon.setAttribute('aria-hidden','true');add(card,'h3',b.name);add(card,'p',b.earned?'✓ Получен':Math.min(b.value,b.target)+' / '+b.target,'motivation-count');if(!b.earned)meter(card,b.value,b.target,b.name);add(card,'p',b.desc,'muted');const a=add(card,'a','Практиковаться');a.href=b.href}
 const more=add(section,'details');add(more,'summary','Награды за регулярную практику');const ul=add(more,'ul');for(const b of d.badges)add(ul,'li',(b.earned?'✓ Получен: ':'○ Цель: ')+b.name+' — '+b.description);
 }
 if(active)select.focus();
}
window.TanmuhelyMotivation={week,weekRange,badges,model,render};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',render);else render();
window.addEventListener('pageshow',render);window.addEventListener('storage',render);window.addEventListener('a1rewardchange',render);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)render()});
document.addEventListener('change',e=>{if(e.target.matches?.('#landingLevelMenu input'))render()});
})();