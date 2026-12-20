/* Rolling seven-day report: only dated evidence, never backfill lifetime totals. */
(()=>{
'use strict';
const read=k=>{try{const x=JSON.parse(localStorage.getItem(k)||'{}');return x&&typeof x==='object'&&!Array.isArray(x)?x:{}}catch{return {}}};
const n=v=>Number.isSafeInteger(v)&&v>=0?v:0;
const day=d=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
function dates(now=Date.now(),offset=0){const t=new Date(now);t.setHours(12,0,0,0);return Array.from({length:7},(_,i)=>{const d=new Date(t);d.setDate(t.getDate()-offset-6+i);return day(d)})}
const groups=[
 {id:'vocabulary',label:'Словарные карточки',kinds:[],href:'a1-szokincs-trener.html?mode=review'},
 {id:'grammar',label:'Грамматика и исправление фраз',kinds:['lessonGrammar','fix','hunt'],href:'a1-nyelvtani-ismetles.html'},
 {id:'reading',label:'Понимание прочитанного',kinds:['reading'],href:'a1-szovegertes.html'},
 {id:'listening',label:'Понимание на слух',kinds:['listening'],href:'a1-hallasertes.html'},
 {id:'build',label:'Порядок слов',kinds:['build'],href:'a1-oktatokjatekok.html?mode=build'},
 {id:'dict',label:'Диктант',kinds:['dict'],href:'a1-oktatokjatekok.html?mode=dict'},
 {id:'dialog',label:'Выбор реплик',kinds:['dialog'],href:'a1-oktatokjatekok.html?mode=dialog'},
 {id:'scenes',label:'Ситуации с Анной',kinds:['basket','city','routine','home','mission'],href:'index.html?level=A1&practice=1'}
];
function activity(keys,ledger){const rows=keys.map(date=>({date,count:n(ledger?.days?.[date]?.count),xp:n(ledger?.days?.[date]?.xp),saved:Object.hasOwn(ledger?.days||{},date)}));return {rows,active:rows.filter(r=>r.count>0).length,correct:rows.reduce((s,r)=>s+r.count,0),xp:rows.reduce((s,r)=>s+r.xp,0),hasData:rows.some(r=>r.saved)}}
function measured(records,keys){let correct=0,wrong=0,items=0;const dated=new Set();for(const r of records){let itemCount=0;for(const k of keys){const a=r?.daily?.[k];if(!a)continue;const c=n(a.correct),w=n(a.wrong);if(!c&&!w)continue;correct+=c;wrong+=w;itemCount+=c+w;dated.add(k)}if(itemCount)items++}
 const attempts=correct+wrong;return {correct,wrong,items,attempts,dated:[...dated].sort(),accuracy:attempts>=5&&items>=3?Math.round(correct/attempts*100):null}}
function summarize({ledger={},vocab={},skills={}}={},now=Date.now()){
 const keys=dates(now),prevKeys=dates(now,7),current=activity(keys,ledger),previous=activity(prevKeys,ledger);
 const rows=groups.map(g=>{const records=g.id==='vocabulary'?Object.values(vocab):Object.values(skills).filter(r=>r&&g.kinds.includes(r.kind));const current=measured(records,keys),previous=measured(records,prevKeys);return {...g,...current,previousAccuracy:previous.accuracy,change:current.accuracy!==null&&previous.accuracy!==null?current.accuracy-previous.accuracy:null}});
 const evidenceDates=[...new Set(rows.flatMap(r=>r.dated))].sort();
 const rated=rows.filter(r=>r.accuracy!==null),strong=rated.filter(r=>r.accuracy>=80).sort((a,b)=>b.accuracy-a.accuracy||b.items-a.items)[0]||null,focus=rated.filter(r=>r.accuracy<80).sort((a,b)=>a.accuracy-b.accuracy||b.items-a.items)[0]||null;
 return {current,previous,rows,strong,focus,evidenceDates,start:keys[0],end:keys[6]};
}
function current(now=Date.now()){return summarize({ledger:read('magyarorosz.a1-achievements.v1'),vocab:read('magyarorosz.a1-coverage-trainer.v1'),skills:read('magyarorosz.a1-skill-review.v1')},now)}
const el=(tag,text,cls)=>{const e=document.createElement(tag);if(text!==undefined)e.textContent=text;if(cls)e.className=cls;return e};
const add=(p,t,v,c)=>{const e=el(t,v,c);p.append(e);return e};
const fmt=s=>s.split('-').reverse().join('.');
function render(){
 const root=document.getElementById('week');if(!root)return;
 const m=current();root.replaceChildren();add(root,'h2','Отчёт за 7 дней');add(root,'p',fmt(m.start)+' — '+fmt(m.end),'muted');
 const metrics=add(root,'div',undefined,'weekly-metrics');
 for(const [id,value,label] of [['days',m.current.active+' / 7','Дней с верными ответами'],['correct',String(m.current.correct),'Верных заданий'],['xp',String(m.current.xp),'XP за неделю']]){const card=add(metrics,'div',undefined,'weekly-metric');card.dataset.metric=id;add(card,'strong',value);add(card,'span',label)}
 const comparison=add(root,'p',m.previous.hasData?'Предыдущие 7 дней: '+m.previous.correct+' верных заданий, '+m.previous.active+' дней с верными ответами.':'За предыдущие 7 дней нет сохранённых данных.','muted');comparison.id='weeklyComparison';
 const graph=add(root,'div',undefined,'weekly-graph');graph.setAttribute('role','group');graph.setAttribute('aria-label','Верные задания по дням');const max=Math.max(1,...m.current.rows.map(r=>r.count));
 for(const r of m.current.rows){const box=add(graph,'div',undefined,'weekly-day');box.dataset.date=r.date;const label=add(box,'span',r.date.slice(5).split('-').reverse().join('.'));label.className='weekly-date';const track=add(box,'div',undefined,'weekly-track');const fill=add(track,'div',undefined,'weekly-fill');fill.style.width=r.count/max*100+'%';fill.setAttribute('aria-hidden','true');add(box,'strong',String(r.count))}
 if(!m.current.correct)add(root,'p','Пока нет сохранённых верных заданий за этот период. Даже короткая практика — хороший первый шаг.');
 add(root,'h3','Проверка по навыкам');
 add(root,'p',m.evidenceDates.length?'Доступна дневная статистика с '+fmt(m.evidenceDates[0])+'. Проценты показываются после 5 ответов на 3 разных задания.':'Дневная статистика по навыкам пока не накоплена. Ранее сохранённые результаты смотрите в карте навыков ниже.','muted');
 const skills=add(root,'div',undefined,'weekly-skills');
 for(const r of m.rows){const box=add(skills,'div',undefined,'weekly-skill');box.dataset.weeklySkill=r.id;const top=add(box,'div',undefined,'weekly-skill-head');add(top,'strong',r.label);add(top,'span',r.accuracy===null?(r.attempts?'Мало данных':'Нет данных'):r.accuracy+'%');
  if(r.attempts){add(box,'p',r.correct+' из '+r.attempts+' · разных заданий: '+r.items,'muted');if(r.accuracy!==null){const meter=add(box,'progress');meter.max=100;meter.value=r.accuracy;meter.setAttribute('aria-label',r.label+': доля верных ответов');}
   if(r.change!==null)add(box,'p','Прошлые 7 дней: '+r.previousAccuracy+'% · '+(r.change>0?'+':'')+r.change+' п. п.','muted');
  }
 }
 const advice=add(root,'div',undefined,'weekly-advice');add(advice,'h3','Анна рекомендует');
 if(m.strong)add(advice,'p','Сильная сторона за этот период: '+m.strong.label+' ('+m.strong.accuracy+'%).');
 else add(advice,'p','Для вывода о сильных сторонах нужно больше проверенных заданий.');
 if(m.focus)add(advice,'p','Стоит потренировать: '+m.focus.label+' ('+m.focus.accuracy+'%).');
 const suggestion=window.TanmuhelyPersonalReview?.current()?.[0];
 if(suggestion){const a=add(advice,'a','Сначала повторить: '+suggestion.title,'map-action');a.id='weeklyFocusLink';a.href=suggestion.href}
 else if(m.focus){const a=add(advice,'a','Практиковаться: '+m.focus.label,'map-action');a.id='weeklyFocusLink';a.href=m.focus.href}
 else{const a=add(advice,'a','Продолжить учебный маршрут','map-action');a.id='weeklyFocusLink';a.href='index.html?level=A1'}
 add(root,'p','Учитываются только сохранённые ответы. Для карточек — зарегистрированные ответы, для заданий — первые самостоятельные ответы; подсказка не считается самостоятельным успехом. Самопроверка речи и письма не является оценкой преподавателя.','muted');
}
window.TanmuhelyWeeklyReport={summarize,current,render};if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',render);else render();window.addEventListener('pageshow',render);window.addEventListener('storage',render);window.addEventListener('a1rewardchange',render);
})();
