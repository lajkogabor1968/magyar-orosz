(()=>{
'use strict';
const variant=document.body.dataset.trainer,possessive=variant==='possessive',past=variant==='past',conjugation=past||variant==='conjugation';
const m=past?window.MultIdoMotor:conjugation?window.IgeragozasMotor:possessive?window.BirtokosMotor:window.HelyragMotor,$=id=>document.getElementById(id),root=$('case-view');
if(!m||!root)return;
const params=new URLSearchParams(location.search),key='magyarorosz.'+(past?'past-tense-trainer':conjugation?'conjugation-trainer':possessive?'possessive-trainer':'case-trainer')+'.v1';
const initial=Object.prototype.hasOwnProperty.call(m.topics,params.get('topic'))?params.get('topic'):(possessive||conjugation?'mixed':'inner');
const back=$('courseBack');
if((possessive||conjugation)&&params.get('level')==='B1'){back.href='./?level=B1';back.textContent='← К курсу B1';}
else if(params.get('level')==='A2')back.href='./?level=A2';
const tag=(kind,txt,lang)=>{const n=document.createElement(kind);if(txt!==undefined)n.textContent=txt;if(lang)n.lang=lang;return n;};
const add=(parent,kind,txt,lang)=>{const n=tag(kind,txt,lang);parent.append(n);return n;};
const btn=(parent,text,fn,primary=false)=>{const b=add(parent,'button',text);b.type='button';b.onclick=fn;if(primary)b.className='primary';return b;};
const row=(p)=>{const d=add(p,'div');d.className='buttons';return d;};
const notice=$('storage-note');
function load(){
 const state={topic:initial,mode:'choose',errors:{},run:null,parked:null,last:null};
 let s;try{s=JSON.parse(localStorage.getItem(key));}catch(_){}
 if(!s||s.version!==1)return state;
 if(Object.prototype.hasOwnProperty.call(m.topics,s.topic))state.topic=s.topic;
 if(s.mode==='write')state.mode='write';
 if(s.errors&&typeof s.errors==='object')for(const [id,count] of Object.entries(s.errors)){
  if(m.find.has(id)&&Number.isSafeInteger(count)&&count>0)state.errors[id]=count;
 }
 if(s.last&&Number.isInteger(s.last.total)&&s.last.total>0&&s.last.total<=6&&Number.isInteger(s.last.good)&&s.last.good>=0&&s.last.good<=s.last.total)state.last=s.last;
 const parseRun=r=>{
 if(r&&Array.isArray(r.ids)&&r.ids.length>0&&r.ids.length<=6&&new Set(r.ids).size===r.ids.length&&r.ids.every(id=>m.find.has(id))&&Array.isArray(r.answers)&&r.answers.length<=r.ids.length&&r.answers.every(a=>typeof a==='string'&&a.length<=70)&&Number.isInteger(r.at)&&r.at>=0&&r.at<=r.ids.length&&r.answers.length>=r.at&&r.answers.length<=r.at+1&&['choose','write'].includes(r.mode)&&Object.prototype.hasOwnProperty.call(m.topics,r.topic)&&Number.isInteger(r.seed)){
  return {ids:r.ids,answers:r.answers,at:r.at,mode:r.mode,topic:r.topic,seed:r.seed,review:r.review===true};
 }
 return null;
 };
 state.run=parseRun(s.run);
 const parked=parseRun(s.parked);
 if(parked&&!parked.review&&parked.at<parked.ids.length)state.parked=parked;
 return state;
}
let state=load(),stage=state.run?'run':'intro';
function save(){
 try{localStorage.setItem(key,JSON.stringify({...state,version:1}));}
 catch(_){notice.textContent='Сохранение на устройстве недоступно. Можно продолжить в этой вкладке.';}
}
const errors=()=>Object.entries(state.errors).sort((a,b)=>b[1]-a[1]).map(e=>e[0]);
function seeded(seed,id){
 let n=seed>>>0;
 for(const c of id)n=(Math.imul(n,31)+c.codePointAt(0))>>>0;
 return ()=>{n=(Math.imul(n,1664525)+1013904223)>>>0;return n/4294967296;};
}
const unfinished=r=>r&&r.at<r.ids.length;
function resumeRegular(){
 state.run=state.parked;state.parked=null;
 stage='run';save();render(true);
}
function begin(review=false){
 if(!review&&state.parked){resumeRegular();return;}
 if(review&&unfinished(state.run)){
  if(state.run.review){stage='run';render(true);return;}
  if(!state.parked)state.parked=state.run;
 }
 const previous=state.run?.ids||[];
 const ids=review?errors().slice(0,6):m.round(state.topic,previous);
 if(!ids.length)return;
 state.run={ids,answers:[],at:0,topic:state.topic,mode:state.mode,seed:Math.floor(Math.random()*2**31),review};
 stage='run';save();render(true);
}
function pick(q,entered){
 const r=state.run;
 if(!r||r.ids[r.at]!==q.id||r.answers.length!==r.at)return;
 const value=m.normalize(entered).slice(0,70);
 if(!value)return;
 const result=m.diagnose(q,value);
 r.answers.push(value);
 if(result.correct)delete state.errors[q.id];else state.errors[q.id]=(state.errors[q.id]||0)+1;
 save();render(true,true);
}
function advance(){
 const r=state.run;if(!r||r.answers.length!==r.at+1)return;
 r.at++;
 if(r.at===r.ids.length&&!r.review)state.last={good:score(r),total:r.ids.length};
 save();render(true);
}
const score=r=>r.answers.reduce((n,value,i)=>n+Number(m.diagnose(m.find.get(r.ids[i]),value).correct),0);
function anna(anchor,phase,ru,hu){
 window.AnnaLessonGuide?.mount(anchor,()=>({phase,where:past?'Тренажёр: глаголы в прошедшем времени':conjugation?'Тренажёр: определённое или неопределённое спряжение?':possessive?'Тренажёр: чей это предмет?':'Тренажёр: куда, где или откуда?',ru,hu}));
}
function choose(labels,value,name,onchange){
 const label=add(root,'label',name),select=add(label,'select');
 for(const [k,v] of Object.entries(labels)){const item=add(select,'option',v);item.value=k;}
 select.value=value;
 select.onchange=()=>{onchange(select.value);save();};
 return label;
}
function intro(focus){
 const title=add(root,'h2',past?'Выберите форму прошедшего времени':conjugation?'Выберите форму глагола':possessive?'Выберите окончание по владельцу':'Выберите окончание по смыслу');
 anna(title,0,'Нажмите «Начать». Если хотите, сначала откройте примеры.','Nyomd meg a Kezdés gombot. Előtte megnézheted a példákat.');
 add(root,'p',past?'Tegnap значит «вчера». Найдите, кто выполнял действие (te, ő или mi), и посмотрите, какой у глагола объект.':conjugation?'Сначала найдите прямое дополнение, затем определите, кто выполняет действие. В русском эта разница обычно не выражается окончанием глагола.':possessive?'Сначала определите: предмет мой, твой, его или её? По-венгерски владелец виден в окончании существительного.':'Сначала решите: куда, где или откуда. Потом подберите венгерское окончание.');
 const actions=row(root);
 const active=unfinished(state.run)?state.run:null;
 const saved=active||state.parked;
 const action=active?.review?'Продолжить повторение':saved?'Продолжить обычный подход':'Начать 6 заданий';
 btn(actions,action,()=>{if(active){stage='run';render(true);}else begin();},true);
 if(errors().length&&!active?.review)btn(actions,'Повторить ошибки ('+errors().length+')',()=>begin(true));
 if(saved)add(root,'p','В сохранённом подходе выполнено: '+saved.answers.length+' / '+saved.ids.length+'.').className='case-meta';
 if(params.get('review')==='1'&&!errors().length)add(root,'p','В этом тренажёре сейчас нет ошибок к повторению.').className='case-meta';
 const settings=add(root,'details');add(settings,'summary','Тема и способ ответа');
 settings.append(choose(m.topics,state.topic,conjugation?'Тип спряжения':'Группа окончаний',v=>state.topic=v));
 settings.append(choose({choose:'Выбрать вариант',write:'Написать слово'},state.mode,'Формат',v=>state.mode=v));
 add(settings,'p','Настройки действуют со следующего подхода.');
 const examples=add(root,'details');add(examples,'summary',past?'Примеры: один объект или конкретный?':conjugation?'Пример: прошу кофе и прошу счёт':possessive?'Пример: мой дом, твой дом, его дом':'Пример: дом, стол и врач');
 const list=add(examples,'ul');
 for(const [hu,ru] of (past?[['Te tegnap írtál egy e-mailt.','Ты вчера написал(а) письмо.'],['Te tegnap írtad az üzenetet.','Ты вчера написал(а) это сообщение.'],['Mi tegnap vettünk egy jegyet.','Мы вчера купили билет.'],['Mi tegnap vettük ezt a jegyet.','Мы вчера купили этот билет.'],['Tegnap írtam egy e-mailt. / Tegnap írtam az üzenetet.','Я вчера написал(а) письмо. / Я вчера написал(а) это сообщение. При én формы могут совпадать, поэтому в этой тренировке мы отрабатываем te, ő и mi.']]:conjugation?[['Kérek egy kávét.','Чашку кофе, пожалуйста.'],['Kérem a számlát.','Счёт, пожалуйста.'],['Felhívom Annát.','Позвоню Анне: имя, даже без артикля, обозначает определённый объект.']]:possessive?[['házam · házad · háza','мой дом · твой дом · его или её дом'],['nevem · neved · neve','моё имя · твоё имя · его или её имя'],['telefonja · könyve','его или её телефон · его или её книга']]: [['házba · házban · házból','в дом · в доме · из дома'],['asztalra · asztalon · asztalról','на стол · на столе · со стола'],['orvoshoz · orvosnál · orvostól','к врачу · у врача · от врача']])){
  const item=add(list,'li');
  if(past){add(item,'p',hu,'hu');const translation=add(item,'details');add(translation,'summary','Перевод и пояснение');add(translation,'p',ru,'ru');}
  else item.append(tag('span',hu,'hu'),document.createTextNode(' — '+ru));
 }
 if(state.last)add(root,'p','Предыдущий обычный подход: '+state.last.good+' / '+state.last.total+'.').className='case-meta';
 if(focus){title.tabIndex=-1;title.focus();}
}
function question(r,focus,afterAnswer){
 const q=m.find.get(r.ids[r.at]),w=q.w,d=q.dir,f=m.frame(w,d),entered=r.answers[r.at];
 add(root,'p',(r.review?'Повторение':'Тренировка')+' · '+(r.at+1)+' / '+r.ids.length).className='case-meta';
 const meter=add(root,'progress');meter.max=r.ids.length;meter.value=r.answers.length;meter.setAttribute('aria-label','Выполненные задания');
 const title=add(root,'h2',m.direction[d].ru);title.tabIndex=-1;
 anna(title,entered===undefined?1:2,entered===undefined?(past?'Найдите «te», «ő» или «mi» и объект. Поставьте глагол в прошедшее время.':conjugation?'Определите, кто действует и о каком объекте речь.':possessive?'Определите, чей предмет, и заполните пропуск.':'Сравните смысл фразы с вопросом и заполните пропуск.'):'Посмотрите разбор окончания и переходите дальше.',entered===undefined?'Olvasd el a mondatot és egészítsd ki.':'Nézd meg a rag magyarázatát, majd lépj tovább.');
 const frame=add(root,'p',f.hu,'hu');frame.className='case-frame';
 const lemma=add(root,'p',conjugation?'Исходный глагол: ':'Исходное слово: ');add(lemma,'strong',w.lemma,'hu');
 if(past){const translation=add(root,'details');add(translation,'summary','Перевод предложения');add(translation,'p',f.ru,'ru');}
 else add(root,'p',f.ru,'ru');
 if(entered===undefined){
  if(r.mode==='write'){
   const form=add(root,'form'),label=add(form,'label',conjugation?'Введите венгерскую форму глагола':'Введите венгерское слово с окончанием');
   const input=add(label,'input');input.lang='hu';input.required=true;input.maxLength=70;input.autocomplete='off';input.spellcheck=false;
   const letters=add(form,'div');letters.className='letters';letters.setAttribute('aria-label','Венгерские буквы');
   for(const c of 'áéíóöőúüű'){const k=btn(letters,c,()=>{input.setRangeText(c,input.selectionStart,input.selectionEnd,'end');input.focus();});k.lang='hu';}
   const submit=add(form,'button','Проверить');submit.className='primary';submit.type='submit';
   form.onsubmit=e=>{e.preventDefault();if(!input.value.trim()){input.focus();return;}pick(q,input.value);};
  }else{
   const buttons=add(root,'div');buttons.className='choices';buttons.setAttribute('role','group');buttons.setAttribute('aria-label','Выберите слово');
   for(const candidate of m.options(q,r.topic,seeded(r.seed,q.id))){const b=btn(buttons,candidate,()=>pick(q,candidate));b.lang='hu';}
  }
 }else{
  const c=m.diagnose(q,entered), box=add(root,'div');box.className='case-feedback'+(c.correct?'':' bad');box.setAttribute('role','status');box.tabIndex=-1;
  add(box,'strong', c.correct?'✓ Верно.':'Пока неверно.');
  if(!c.correct){const a=add(box,'p','Ваш ответ: ');add(a,'span',entered,'hu');}
  const a=add(box,'p','Форма: ');add(a,'strong',c.expected,'hu');if(!past)a.append(document.createTextNode(c.ending?' ('+c.stem+' + -'+c.ending+').':' (без личного окончания).'));
  add(box,'p',c.reason);add(box,'p',c.rule);
  btn(row(root),r.at+1===r.ids.length?'Посмотреть результат':'Следующее задание',advance,true);
  if(afterAnswer)box.focus();
 }
 btn(row(root),'В меню тренажёра',()=>{stage='intro';render(true);});
 if(focus&&!afterAnswer)title.focus();
}
function done(r,focus){
 const title=add(root,'h2',r.review?'Повторение завершено':'Подход завершён');title.tabIndex=-1;
 anna(title,2,'Повторите трудные формы или начните новый подход.','Ismételd a nehéz alakokat, vagy indíts új kört.');
 add(root,'p',(r.review?'Верно при повторении: ':'Верно с первого раза: ')+score(r)+' из '+r.ids.length+'.');
 if(r.review&&state.last)add(root,'p','Результат обычного подхода не изменился: '+state.last.good+' / '+state.last.total+'.');
 if(r.review&&state.parked)add(root,'p','Ваш незаконченный обычный подход сохранён.');
 const box=row(root);
 if(errors().length)btn(box,'Повторить ошибки ('+errors().length+')',()=>begin(true),true);
 btn(box,state.parked?'Продолжить обычный подход':'Новый подход',()=>begin(),!errors().length);
 btn(box,'В меню тренажёра',()=>{stage='intro';render(true);});
 if(focus)title.focus();
}
function render(focus=false,afterAnswer=false){
 root.replaceChildren();
 if(stage==='intro'||!state.run){intro(focus);return;}
 const r=state.run;
 if(r.at>=r.ids.length)done(r,focus);else question(r,focus,afterAnswer);
}
if(params.get('review')==='1'&&errors().length)begin(true);
else render();
})();
