/* A1 evidence summary: exposure, first-attempt performance and saved mock-exam results. */
(function(){
'use strict';
const numeric=v=>Number.isFinite(Number(v))?Math.max(0,Math.floor(Number(v))):0;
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
 const rows=groups.map(g=>{const items=Object.values(skills||{}).filter(r=>r&&g.kinds.includes(r.kind));let correct=0,wrong=0,stable=0,due=0;for(const r of items){correct+=numeric(r.correct);wrong+=numeric(r.wrong);if(numeric(r.streak)>=3&&!r.weak)stable++;if(Number.isFinite(r.due)&&r.due<=now)due++}const attempts=correct+wrong;return {...g,items:items.length,correct,wrong,attempts,accuracy:attempts>=5?Math.round(correct/attempts*100):null,stable,due}});
 const passed=Array.from({length:46},(_,i)=>route?.completed?.['A1:'+i]).filter(r=>{const best=Number.isFinite(r?.bestScore)&&Number.isFinite(r?.bestMax)&&r.bestMax>0;const score=best?r.bestScore:r?.score,max=best?r.bestMax:r?.max;return Number.isFinite(score)&&Number.isFinite(max)&&max>0&&score>=.9*max&&score<=max}).length;
 const names=['Лексика','Грамматика','Чтение','Аудирование'];const valid=!!exam?.date&&exam.sections&&names.slice(0,3).every(k=>Number.isInteger(exam.sections[k])&&exam.sections[k]>=0&&exam.sections[k]<=20);
 const sections=valid?names.map(k=>({name:k,score:k==='Аудирование'&&!exam.validAudio?null:Number.isInteger(exam.sections[k])&&exam.sections[k]>=0&&exam.sections[k]<=20?exam.sections[k]:null,max:20})):[];
 const marks=valid&&Array.isArray(exam.teacherMarks)&&exam.teacherMarks.length===2&&exam.teacherMarks.every(v=>Number.isInteger(v)&&v>=0&&v<=10)?exam.teacherMarks:null;
 return {vocabulary,rows,passed,exam:valid?{date:exam.date,sections,marks}:null}
}
function current(){const A=window.TanmuhelyAdaptive;const unique=new Map();for(const row of window.MAGYAR_OROSZ_DATA?.A1||[]){const k=A.norm(row[0]);if(!unique.has(k))unique.set(k,row)}return calculate([...unique.values()],A.read(),window.TanmuhelySkillReview?.read()||{},read('magyarorosz.lesson-route.v1'),read('magyarorosz.a1-complex-exam.v1'))}
// Counts distinct current dictionary meanings, preserving previous translations'
 // records through the existing migration helper. No new progress keys.
function mapData(d,rows,senses,writing,speaking,writingBank,speakingBank,stories,roles){
 const unique=new Map();
 for(const r of rows||[])if(Array.isArray(r)&&r.length===4&&r.every(x=>typeof x==='string'&&x.trim())){
  const k=JSON.stringify([r[0].normalize('NFC').trim().toLocaleLowerCase('hu-HU'),r[1].normalize('NFC').trim()]);if(!unique.has(k))unique.set(k,r);
 }
 const meaning={total:unique.size,verified:[...unique.keys()].filter(k=>senses[k]?.typedVerified===true).length};
 const entries=(bank,records,valid)=>bank.map(x=>({id:x.id,title:x.title,done:valid(records[x.id+':solo'])}));
 const written=entries(writingBank,writing,r=>r?.completed===true&&typeof r.text==='string'&&Boolean(r.text.trim()));
 const spoken=entries(speakingBank,speaking,r=>Number.isInteger(r?.checked)&&Number.isInteger(r?.total)&&r.total>0&&r.checked>=0&&r.checked<=r.total&&typeof r.date==='string'&&Number.isFinite(Date.parse(r.date)));
 const score=(r,max)=>Number.isInteger(r)&&r>=0&&r<=max?r:null;
 const scenes=[{id:'bakery',label:'В пекарне'},{id:'cafe',label:'В кафе'}].map(x=>({...x,story:score(stories[x.id],2),role:score(roles[x.id],3)}));
 return {meaning,written,spoken,scenes,passed:d.passed};
}
function currentMap(d){
 const history=window.TanmuhelyA1SenseHistory||(x=>x);
 return mapData(d,window.MAGYAR_OROSZ_DATA?.A1||[],history(read('magyarorosz.a1-coverage-trainer-senses.v1')),
 read('magyarorosz.a1-writing-practice.v1'),read('magyarorosz.a1-speaking-practice.v1'),
 window.TanmuhelyWritingBank||[],window.TanmuhelySpeakingBank||[],
 read('magyarorosz.a1-stories.v1'),read('magyarorosz.a1-anna-dialogues.v1'));
}
function render(){
 const root=document.getElementById('a1Evidence');if(!root||!window.TanmuhelyAdaptive)return;
 root.replaceChildren();const d=current(),m=currentMap(d);
 const el=(tag,text,cls)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(cls)n.className=cls;return n};
 const add=(parent,tag,text,cls)=>{const n=el(tag,text,cls);parent.append(n);return n};
 const link=(parent,label,href)=>{const a=add(parent,'a',label,'map-action');a.href=href;return a};
 function meter(parent,value,max,label){if(!max)return;const p=add(parent,'progress');p.max=max;p.value=Math.min(max,value);p.setAttribute('aria-label',label);}
 add(root,'h2','Мои языковые навыки');
 const journey=add(root,'div',undefined,'map-journey');
 const heading=add(journey,'div',undefined,'map-journey-label');
 add(heading,'strong','Учебный маршрут A1');add(heading,'span',m.passed+' из 46','map-number');
 meter(journey,m.passed,46,'Уроки с результатом не ниже 90 процентов');
 add(journey,'p','Уроки с результатом ≥90%.','muted');link(journey,'Открыть маршрут','index.html?level=A1&map=1');
 add(root,'p','Карта отражает ваши сохранённые результаты, а не сертификат уровня A1. Самооценка письма и речи показана отдельно.','muted');
 const grid=add(root,'div',undefined,'map-grid');
 function card(id,title,tag){const box=add(grid,'article',undefined,'map-card');box.dataset.skill=id;add(box,'h3',title);add(box,'span',tag,'map-tag');return box;}
 const vocab=card('vocabulary','Словарный запас','Проверка');
 add(vocab,'div',m.meaning.verified+' / '+m.meaning.total,'map-value');
 add(vocab,'p','Значений проверено: распознавание перевода и самостоятельное написание.');
 meter(vocab,m.meaning.verified,m.meaning.total,'Значения с самостоятельным написанием');
 add(vocab,'p','Словарные карточки: '+d.vocabulary.mastered+' закреплено из '+d.vocabulary.total+' (три верных подряд и оба направления).','muted');
 link(vocab,'Практиковать слова','a1-szokincs-trener.html?mode=route');
 function skill(id,title){const r=d.rows.find(x=>x.id===id);const box=card(id,title,'Первые ответы');
  if(r.accuracy===null){add(box,'div',r.attempts===0?'Нет данных':r.attempts===1?'1 попытка':r.attempts+' попытки','map-value');add(box,'p',r.attempts===0?'Начните практику.':'Точность появится после 5 самостоятельных попыток.');}
  else {add(box,'div',r.accuracy+'%','map-value');add(box,'p','Верно с первого раза: '+r.correct+' из '+r.attempts+'.');meter(box,r.accuracy,100,title+': точность первых ответов');}
  add(box,'p','Три верных подряд: '+r.stable+' из '+r.items+' проверенных заданий. К повторению: '+r.due+'.','muted');link(box,'Практиковаться',r.href);
 }
 skill('grammar','Грамматика');skill('reading','Понимание прочитанного');skill('listening','Понимание на слух');
 function selfCard(id,title,rows,href,action,description){
  const box=card(id,title,'Самопроверка'),completed=rows.filter(x=>x.done).length;
  add(box,'div',completed+' / '+rows.length,'map-value');add(box,'p',description);meter(box,completed,rows.length,title+': завершённые самостоятельные задания');
  const more=add(box,'details');add(more,'summary','Мои ситуации');const list=add(more,'ul',undefined,'map-situations');
  for(const item of rows){const li=add(list,'li');add(li,'span',item.done?'✓':'○',item.done?'map-done':'muted');add(li,'span',item.title+' — '+(item.done?'самопроверка завершена':'ещё не завершена'));}
  link(box,action,href);
 }
 selfCard('writing','Самостоятельная письменная практика',m.written,'a1-irasgyakorlas.html','Практиковать письмо','Сохранённые работы без подсказок. Самопроверка не является оценкой преподавателя.');
 selfCard('speaking','Самостоятельная устная практика',m.spoken,'a1-beszedgyakorlas.html','Практиковать говорение','Завершённые самопроверки без подсказок. Это не оценка произношения.');
 const stories=add(root,'div',undefined,'map-extra');
 add(stories,'h3','Истории и диалоги с Анной');
 const storyGrid=add(stories,'div',undefined,'map-story-grid');
 for(const scene of m.scenes){const box=add(storyGrid,'article',undefined,'map-story');const art=add(box,'div',undefined,'map-scene-art');art.style.backgroundPosition=scene.id==='bakery'?'0% 0%':'0% 100%';art.setAttribute('aria-hidden','true');add(box,'h4',scene.label);add(box,'p','Чтение: '+(scene.story===null?'ещё нет результата':scene.story+' из 2'));add(box,'p','Диалог без подсказок: '+(scene.role===null?'ещё нет результата':scene.role+' из 3'));}
 add(stories,'p','Лучшие сохранённые результаты первых ответов; для диалогов — без подсказок.','muted');
 const storyLinks=add(stories,'div',undefined,'map-links');link(storyLinks,'Читать истории','a1-tortenetek.html');link(storyLinks,'Диалоги с Анной','a1-anna-dialogus.html');
 const more=add(root,'details',undefined,'map-extra');
 add(more,'summary','Другие проверенные задания');
 for(const r of d.rows.filter(x=>['build','dict','dialog'].includes(x.id))){
  const box=add(more,'div',undefined,'evidence-skill');add(box,'h3',r.label);add(box,'p',r.accuracy===null?(r.attempts?r.attempts+' самостоятельных попыток.':'Пока нет данных.'):'Верно с первого раза: '+r.accuracy+'% ('+r.correct+'/'+r.attempts+')');
  if(r.accuracy!==null)meter(box,r.accuracy,100,r.label+': точность первых ответов');
  add(box,'p','Разных заданий: '+r.items+' · Три верных подряд: '+r.stable+' · К повторению: '+r.due);link(box,'Практиковаться',r.href);
 }
 const exam=add(root,'div',undefined,'map-extra');
 add(exam,'h3','Последний сохранённый пробный экзамен');
 if(!d.exam){add(exam,'p','Нет сохранённого результата.');link(exam,'Открыть пробный экзамен','a1-komplex-vizsga.html');return}
 add(exam,'p','Дата: '+(Number.isNaN(Date.parse(d.exam.date))?'—':new Date(d.exam.date).toLocaleDateString('ru-RU')));
 for(const r of d.exam.sections)add(exam,'p',r.name+': '+(r.score===null?'не оценено':r.score+'/'+r.max));
 add(exam,'p',d.exam.marks?'Введённые баллы (без подтверждения): письмо '+d.exam.marks[0]+'/10, устная речь '+d.exam.marks[1]+'/10.':'Письмо и устная речь: нет сохранённой оценки.');
 add(exam,'p','Выбор реплики и диктант не заменяют самостоятельную устную речь и полную проверку аудирования.','muted');
 link(exam,'Открыть пробный экзамен','a1-komplex-vizsga.html');
}
window.TanmuhelyEvidence={calculate,current,mapData,currentMap,render};if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',render);else render();window.addEventListener('pageshow',render);window.addEventListener('storage',render);
})();