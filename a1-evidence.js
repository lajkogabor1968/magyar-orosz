/* A1 evidence summary: exposure, first-attempt performance and saved mock-exam results. */
(function(){
'use strict';
const numeric=v=>Math.max(0,Math.floor(Number(v)||0));
const read=(key)=>{try{const x=JSON.parse(localStorage.getItem(key)||'{}');return x&&typeof x==='object'&&!Array.isArray(x)?x:{}}catch(_){return {}}};
const groups=[
 {id:'listening',label:'Понимание на слух',kinds:['listening'],href:'a1-hallasertes.html'},
 {id:'reading',label:'Понимание прочитанного',kinds:['reading'],href:'a1-szovegertes.html'},
 {id:'grammar',label:'Грамматика',kinds:['lessonGrammar','fix','hunt'],href:'a1-nyelvtani-ismetles.html'},
 {id:'build',label:'Порядок слов',kinds:['build'],href:'a1-oktatokjatekok.html?mode=build'},
 {id:'dict',label:'Диктант: слух и орфография',kinds:['dict'],href:'a1-oktatokjatekok.html?mode=dict'},
 {id:'dialog',label:'Выбор реплик в диалоге',kinds:['dialog'],href:'a1-oktatokjatekok.html?mode=dialog'}];
function calculate(words,vocab,skills,route,exam,now=Date.now()){
 const A=window.TanmuhelyAdaptive;
 const vocabulary=A.summary(words,vocab,now);
 const rows=groups.map(g=>{const items=Object.values(skills||{}).filter(r=>r&&g.kinds.includes(r.kind));let correct=0,wrong=0,stable=0,due=0;for(const r of items){correct+=numeric(r.correct);wrong+=numeric(r.wrong);if(numeric(r.streak)>=3&&!r.weak)stable++;if(Number(r.due)<=now)due++}const attempts=correct+wrong;return {...g,items:items.length,correct,wrong,attempts,accuracy:attempts>=5?Math.round(correct/attempts*100):null,stable,due}});
 const passed=Array.from({length:44},(_,i)=>route?.completed?.['A1:'+i]).filter(r=>r&&Number(r.max)>0&&Number(r.score)/Number(r.max)>=.9).length;
 const names=['Лексика','Грамматика','Чтение','Аудирование'];const valid=!!exam?.date&&exam.sections&&names.slice(0,3).every(k=>Number.isInteger(exam.sections[k])&&exam.sections[k]>=0&&exam.sections[k]<=20);
 const sections=valid?names.map(k=>({name:k,score:k==='Аудирование'&&!exam.validAudio?null:Number.isInteger(exam.sections[k])&&exam.sections[k]>=0&&exam.sections[k]<=20?exam.sections[k]:null,max:20})):[];
 const marks=valid&&Array.isArray(exam.teacherMarks)&&exam.teacherMarks.length===2&&exam.teacherMarks.every(v=>Number.isInteger(v)&&v>=0&&v<=10)?exam.teacherMarks:null;
 return {vocabulary,rows,passed,exam:valid?{date:exam.date,sections,marks}:null}
}
function current(){const A=window.TanmuhelyAdaptive;const unique=new Map();for(const row of window.MAGYAR_OROSZ_DATA?.A1||[]){const k=A.norm(row[0]);if(!unique.has(k))unique.set(k,row)}return calculate([...unique.values()],A.read(),window.TanmuhelySkillReview?.read()||{},read('magyarorosz.lesson-route.v1'),read('magyarorosz.a1-complex-exam.v1'))}
function render(){const root=document.getElementById('a1Evidence');if(!root||!window.TanmuhelyAdaptive)return;root.replaceChildren();const d=current();const el=(tag,text)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;return n};const add=(tag,text,parent=root)=>{const n=el(tag,text);parent.append(n);return n};add('h2','Мои языковые навыки');add('p','Это данные практики, не оценка уровня CEFR. Проценты показываются после 5 попыток; повторные попытки в одном задании не считаются самостоятельными ответами.');add('h3','Словарный запас');add('p','Правильно хотя бы раз: '+d.vocabulary.seen+' / '+d.vocabulary.total);add('p','Три верных ответа подряд и верно в обоих направлениях: '+d.vocabulary.mastered+' / '+d.vocabulary.total);const p=add('progress');p.max=Math.max(1,d.vocabulary.total);p.value=d.vocabulary.mastered;p.setAttribute('aria-label','Три верных ответа подряд и оба направления');add('p','Уроки с результатом ≥90%: '+d.passed+'/44');
 for(const row of d.rows){const box=add('div');box.className='evidence-skill';add('h3',row.label,box);add('p',row.attempts===0?'Пока нет данных.':row.accuracy===null?'Пока мало данных: '+row.attempts+' самостоятельных попыток.':'Верно с первого раза: '+row.accuracy+'% ('+row.correct+'/'+row.attempts+')',box);if(row.accuracy!==null){const m=add('progress',undefined,box);m.max=100;m.value=row.accuracy;m.setAttribute('aria-label',row.label+': точность первых ответов')}add('p','Разных заданий: '+row.items+' · Три верных подряд: '+row.stable+' · К повторению: '+row.due,box);const a=add('a','Практиковаться',box);a.href=row.href}
 add('h3','Последний сохранённый пробный экзамен');if(!d.exam){add('p','Нет сохранённого результата.');const a=add('a','Открыть пробный экзамен');a.href='a1-komplex-vizsga.html';return}
 add('p','Дата: '+(Number.isNaN(Date.parse(d.exam.date))?'—':new Date(d.exam.date).toLocaleDateString('ru-RU')));for(const s of d.exam.sections)add('p',s.name+': '+(s.score===null?'не оценено':s.score+'/'+s.max));add('p',d.exam.marks?'Введённые баллы (без подтверждения): письмо '+d.exam.marks[0]+'/10, устная речь '+d.exam.marks[1]+'/10.':'Письмо и устная речь: нет сохранённой оценки.');add('p','Выбор реплики и диктант не заменяют самостоятельную устную речь и полную проверку аудирования.')
}
window.TanmuhelyEvidence={calculate,current,render};if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',render);else render();window.addEventListener('pageshow',render);window.addEventListener('storage',render);
})();