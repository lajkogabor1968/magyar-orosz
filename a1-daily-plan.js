'use strict';
(()=>{
function buildPlan(input){
 const n=v=>Number.isFinite(v)&&v>0?Math.floor(v):0;
 const wordDue=n(input.wordDue),grammarDue=n(input.grammarDue),newWords=n(input.newWords),lesson=n(input.nextLesson);
 const tasks=[
 {id:'words',minutes:5,title:wordDue?'Трудные слова':'Словарный маршрут',description:wordDue?'К повторению: '+wordDue+' значений. Начните с пяти трудных слов.':newWords?'Не проверено письменно: '+newWords+' значений. Учите по пять.':'Повторите знакомые слова.',href:'a1-szokincs-trener.html'+(wordDue?'?mode=mistakes':''),done:n(input.wordsToday)>=5,progress:n(input.wordsToday)+' / 5'},
 {id:'grammar',minutes:4,title:'Грамматика',description:grammarDue?'К повторению: '+grammarDue+' правил или вопросов.':'Выберите знакомое правило и выполните короткую проверку.',href:'a1-grammar-review.html'+(grammarDue?'?mode=due':''),done:n(input.grammarToday)>=1,progress:n(input.grammarToday)>=1?'✓':'0 / 1'},
 {id:'lesson',minutes:6,title:lesson?'Продолжить уроки':'Закрепить пройденное',description:lesson?'Первый незавершённый урок: '+lesson+'. Продолжите с сохранённого места или выберите этот урок.':'Все 46 уроков отмечены как завершённые. Можно повторить материал.',target:'lesson',done:n(input.lessonsToday)>=1,progress:n(input.lessonsToday)>=1?'✓':'0 / 1'}
 ];
 return tasks;
}
function read(k){try{const d=JSON.parse(localStorage.getItem(k)||'{}');return d&&typeof d==='object'&&!Array.isArray(d)?d:{}}catch(_){return {}}}
function dateKey(t){const d=new Date(t);return Number.isFinite(d.getTime())?[d.getFullYear(),d.getMonth()+1,d.getDate()].join('-'):''}
function summary(now=Date.now()){
 const today=dateKey(now),v=read('magyarorosz.a1-coverage-trainer-senses.v1'),errors=read('magyarorosz.a1-vocab-mistakes.v1'),g=read('magyarorosz.a1-grammar-journal.v1'),l=read('magyarorosz.lesson-route.v1');
 const senseKey=r=>JSON.stringify([r[0].normalize('NFC').trim().toLocaleLowerCase('hu-HU'),r[1].normalize('NFC').trim()]);
 const keys=[...new Set((window.MAGYAR_OROSZ_DATA?.A1||[]).filter(r=>Array.isArray(r)&&r.length===4&&r.every(x=>typeof x==='string'&&x.trim())).map(senseKey))];
 const active=(x,field)=>x?.active&&(!Number.isFinite(x[field])||x[field]<=now);
 const completed=l.completed||{};
 const next=Array.from({length:46},(_,i)=>i).find(i=>!completed['A1:'+i]);
 return {wordDue:keys.filter(k=>active(errors[k],'nextReview')).length,grammarDue:Object.values(g).filter(x=>active(x,'due')).length,newWords:keys.filter(k=>v[k]?.typedVerified!==true).length,nextLesson:next===undefined?0:next+1,wordsToday:keys.filter(k=>dateKey(v[k]?.lastVerifiedAt)===today).length,grammarToday:Object.values(g).filter(x=>dateKey(x?.lastVerifiedAt)===today).length,lessonsToday:Object.entries(completed).filter(([k,x])=>/^A1:\d+$/.test(k)&&dateKey(x?.date)===today).length};
}
window.TanmuhelyA1DailyPlan={buildPlan,summary};
})();
