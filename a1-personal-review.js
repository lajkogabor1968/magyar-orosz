/* A1 personal review: uses existing journals, never invents or resets evidence. */
(()=>{
'use strict';
const KEY={sense:'magyarorosz.a1-coverage-trainer-senses.v1',mistake:'magyarorosz.a1-vocab-mistakes.v1'};
const read=k=>{try{const x=JSON.parse(localStorage.getItem(k)||'{}');return x&&typeof x==='object'&&!Array.isArray(x)?x:{}}catch{return {}}};
const senseKey=row=>JSON.stringify([row[0].normalize('NFC').trim().toLocaleLowerCase('hu-HU'),row[1].normalize('NFC').trim()]);
function unique(rows){const map=new Map();for(const r of rows||[])if(Array.isArray(r)&&r.length===4&&r.every(x=>typeof x==='string'&&x.trim())&&!map.has(senseKey(r)))map.set(senseKey(r),r);return [...map.values()]}
const due=(r,field,now)=>Number.isFinite(r?.[field])&&r[field]<=now;
const overdue=(r,field,now)=>r?.active===true&&(!Number.isFinite(r[field])||r[field]<=now);
function writtenDue(rows,progress,mistakes,now=Date.now()){
 return unique(rows).filter(r=>{const k=senseKey(r);return progress[k]?.typedVerified===true&&due(progress[k],'due',now)&&!mistakes[k]?.active})
 .sort((a,b)=>progress[senseKey(a)].due-progress[senseKey(b)].due||senseKey(a).localeCompare(senseKey(b)));
}
const skillKinds={
 build:['Составление фраз','a1-oktatokjatekok.html?mode=build'],hunt:['Пропущенные слова','a1-oktatokjatekok.html?mode=hunt'],fix:['Исправление ошибок','a1-oktatokjatekok.html?mode=fix'],dict:['Диктант','a1-oktatokjatekok.html?mode=dict'],dialog:['Диалоги','a1-oktatokjatekok.html?mode=dialog'],lessonGrammar:['Грамматические задания','a1-nyelvtani-ismetles.html'],reading:['Чтение','a1-szovegertes.html'],listening:['Аудирование','a1-hallasertes.html'],basket:['Корзина Анны','a1-anna-kosar.html?review=1'],city:['Город Анны','a1-anna-varos.html?review=1'],routine:['День Анны','a1-anna-napirend.html?review=1'],home:['Дом Анны','a1-anna-otthona.html?review=1'],mission:['Миссии с Анной','a1-anna-missziok.html?review=1']
};
function build({rows=[],progress={},mistakes={},legacy={},grammar={},skills={},topics={}},now=Date.now()){
 const result=[],senses=unique(rows),add=(id,title,href,count,weak,detail,repeated=0)=>{if(count>0)result.push({id,title,href,count,weak,detail,repeated})};
 const recurring=(records,field,isWeak=()=>true)=>records.filter(r=>isWeak(r)&&Number.isFinite(r?.[field])&&r[field]>=2).length;
 const trouble=senses.filter(r=>overdue(mistakes[senseKey(r)],'nextReview',now));
 add('mistakes','Трудные слова','a1-szokincs-trener.html?mode=mistakes',trouble.length,trouble.length,'До 5 трудных значений: перевод и написание.',recurring(trouble.map(r=>mistakes[senseKey(r)]),'errors'));
 const g=Object.entries(grammar).filter(([k,r])=>overdue(r,'due',now)&&(Object.hasOwn(topics,k)||r?.question));
 add('grammar','Моя грамматика','a1-grammar-review.html?mode=due',g.length,g.length,'Разберите одно правило, в котором были ошибки.',recurring(g.map(([,r])=>r),'errors'));
 const stats=writtenDue(senses,progress,mistakes,now);
 add('written','Письменное повторение','a1-szokincs-trener.html?mode=due',stats.length,0,'До 5 ранее проверенных значений, без новых слов.');
 // The older flashcard schedule is distinct from meaning-specific written practice.
 // Do not sum its counts with the meaning-level queue.
 const words=new Set(senses.map(r=>window.TanmuhelyAdaptive.norm(r[0])));
 const cards=[...words].map(k=>legacy[k]).filter(r=>due(r,'due',now));
 add('cards','Словарные карточки','a1-szokincs-trener.html?mode=review',cards.length,cards.filter(r=>r.needsReview===true||r.streak===0).length,'До 5 карточек, которые пора повторить.',recurring(cards,'wrong',r=>r.needsReview===true||r.streak===0));
 for(const [kind,[title,href]] of Object.entries(skillKinds)){
  const records=Object.values(skills).filter(r=>r?.kind===kind&&due(r,'due',now));
  add(kind,title,href,records.length,records.filter(r=>r.weak===true).length,'Задания из этого вида практики, которые пора повторить.',recurring(records,'wrong',r=>r.weak===true));
 }
 // Repeated unresolved errors first, then other errors, then scheduled review.
 // Do not compare raw error totals across different kinds of evidence.
 return result.sort((a,b)=>Number(b.repeated>0)-Number(a.repeated>0)||Number(b.weak>0)-Number(a.weak>0));
}
function current(now=Date.now()){
 const history=window.TanmuhelyA1SenseHistory|| (x=>x);
 return build({rows:window.MAGYAR_OROSZ_DATA?.A1||[],progress:history(read(KEY.sense)),mistakes:history(read(KEY.mistake)),legacy:window.TanmuhelyAdaptive?.read()||{},grammar:window.TanmuhelyA1GrammarJournal?.read()||{},skills:window.TanmuhelySkillReview?.read()||{},topics:window.TanmuhelyA1GrammarBank?.topics||{}},now);
}
function render(){
 const root=document.getElementById('workshopPersonalReview');if(!root)return;
 const items=current(),el=(tag,value,cls)=>{const n=document.createElement(tag);if(value!==undefined)n.textContent=value;if(cls)n.className=cls;return n};
 root.replaceChildren();
 const head=el('div',undefined,'personal-review-head'),portrait=el('img');portrait.src='anna-character.webp';portrait.alt='';portrait.width=64;portrait.height=80;const words=el('div');words.append(el('h3','Анна рекомендует · A1'),el('p',items.length?(items[0].repeated?'Начнём с заданий, в которых ошибки повторялись. Затем можно продолжить урок.':'Сначала исправляем ошибки или повторяем изученное. Затем можно продолжить урок.'):'Нет запланированных повторений на сегодня.'));head.append(portrait,words);root.append(head);
 if(!items.length){const b=el('button','Продолжить обучение','personal-review-main');b.type='button';b.onclick=()=>document.querySelector('[data-workshop-page="home"]')?.click();root.append(b);return}
 function row(item,main=false){const div=el('div',undefined,'personal-review-item');div.dataset.reviewKind=item.id;const descriptor=el('div');descriptor.append(el('strong',item.title),el('p',item.detail));const count=el('span','К повторению: '+item.count+(item.weak?' · с ошибками: '+item.weak:'')+(item.repeated?' · повторные ошибки: '+item.repeated:''),'personal-review-count');descriptor.append(count);const a=el('a',main?'Начать рекомендованное':'Открыть практику',main?'personal-review-main':'personal-review-link');a.href=item.href;if(main)a.id='workshopPersonalReviewStart';a.setAttribute('aria-label',(main?'Начать рекомендованное: ':'Открыть практику: ')+item.title);div.append(descriptor,a);return div}
 root.append(row(items[0],true));
 const go=el('button','К урокам без повторения','personal-review-link');go.id='workshopReviewContinue';go.type='button';go.onclick=()=>document.querySelector('[data-workshop-page="home"]')?.click();root.append(go);
 if(items.length>1){const more=el('details');more.append(el('summary','Другие задания на сегодня · '+(items.length-1)));for(const item of items.slice(1))more.append(row(item));root.append(more)}
}
window.TanmuhelyPersonalReview={build,current,writtenDue,render,senseKey};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',render);else render();
window.addEventListener('pageshow',render);window.addEventListener('storage',render);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)render()});
document.addEventListener('click',e=>{if(e.target.closest?.('[data-workshop-page="review"]'))render()});
})();