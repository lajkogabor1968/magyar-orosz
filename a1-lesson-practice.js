/* Five short tasks per A1 lesson; a separate local practice record, never the workbook grade. */
(()=>{
'use strict';
window.StudyHabit?.track(()=>true);
const bank=window.TanmuhelyLessonPracticeData||[], root=document.getElementById('path');
const KEY='magyarorosz.a1-lesson-practice.v1', BOOK='magyarorosz.lesson-route.v1';
const read=k=>{try{const x=JSON.parse(localStorage.getItem(k)||'{}');return x&&typeof x==='object'&&!Array.isArray(x)?x:{}}catch{return {}}};
let data=read(KEY), audio=null, soundId=0;
function save(){
 try{localStorage.setItem(KEY,JSON.stringify(data));return true;}catch{return false;}
}
const qparams=new URLSearchParams(location.search);
const requested=qparams.get('lesson');
const validId=n=>Number.isInteger(n)&&n>=1&&n<=bank.length;
const selected=validId(Number(requested))?Number(requested):0;
const practice=id=>'a1-lesson-practice.html'+(id?'?lesson='+id:'');
const textbook=id=>'./?level=A1&a1lesson='+id;
const el=(tag,txt,c)=>{const a=document.createElement(tag);if(txt!==undefined)a.textContent=txt;if(c)a.className=c;return a;};
const append=(p,tag,txt,c)=>{const a=el(tag,txt,c);p.append(a);return a;};
const link=(p,txt,href,c='btn')=>{const a=append(p,'a',txt,c);a.href=href;return a;};
const button=(p,txt,fn,c)=>{const b=append(p,'button',txt,c);b.type='button';b.onclick=fn;return b;};
const focus=a=>{a.tabIndex=-1;a.focus({preventScroll:true});a.scrollIntoView({block:'nearest'});};
const norm=x=>String(x).normalize('NFC').trim().toLocaleLowerCase('hu-HU').replace(/[.!?]+$/u,'').trim().replace(/\s+/gu,' ');
const unaccent=x=>norm(x).normalize('NFD').replace(/\p{M}/gu,'');
const repeat=a=>Array.from(new Set(a));
const unfinished=a=>active(a)&&a.scored!==true;
function pause(){
 soundId++;
 if(audio){audio.onended=null;audio.onerror=null;audio.pause();audio=null;}
}
window.addEventListener('pagehide',pause);
function record(id){
 if(!data[id]||typeof data[id]!=='object'||Array.isArray(data[id]))data[id]={};
 return data[id];
}
function newAttempt(items,mode){
 const order=[0,1,2].map(n=>[n,Math.random()]).sort((a,b)=>a[1]-b[1]).map(a=>a[0]);
 return {mode,items,answers:[],order};
}
function active(value){
 return value&&['first','retry'].includes(value.mode)&&Array.isArray(value.items)&&value.items.length>0&&value.items.length<=5&&
  value.items.every(i=>Number.isInteger(i)&&i>=0&&i<5)&&new Set(value.items).size===value.items.length&&
  Array.isArray(value.answers)&&value.answers.length<=value.items.length&&
  value.answers.every(x=>x&&typeof x.value==='string'&&typeof x.good==='boolean')&&
  Array.isArray(value.order)&&[...value.order].sort().join(',')==='0,1,2';
}
function announceStorage(parent,ok){if(!ok)append(parent,'p','Браузер не сохранил результат. Не закрывайте страницу, если хотите продолжить.','muted');}
function clear(){
 pause();root.replaceChildren();
}
function head(txt){return append(root,'h1',txt,'screen-title');}
function home(){
 clear();
 append(root,'p','Венгерский · A1','kicker');
 const heading=head('Учебный маршрут');
 if(bank.length!==46){append(root,'p','Уроки не загрузились. Обновите страницу или откройте курс.');link(root,'К курсу A1','./?level=A1');return;}
 const done=bank.filter(x=>data[x.id]?.completed===true).length;
 const activeLesson=bank.find(x=>unfinished(data[x.id]?.attempt));
 const next=activeLesson||bank.find(x=>data[x.id]?.completed!==true)||bank[0];
 append(root,'p','46 уроков. Вы можете изучить полный урок или закрепить его за пять коротких заданий.');
 const bar=append(root,'progress',undefined,'prog');bar.max=bank.length;bar.value=done;bar.setAttribute('aria-label','Завершённые короткие тренировки');
 append(root,'p','Коротких тренировок завершено: '+done+' / '+bank.length,'meta');
 link(root,(activeLesson?'Продолжить: ':done===46?'Повторить: ':'Следующий шаг: ')+next.id+'. '+next.title,practice(next.id),'btn primary');
 const all=append(root,'details');append(all,'summary','Все 46 уроков');const list=append(all,'ol',undefined,'lessons');
 const book=read(BOOK).completed||{};
 for(const row of bank){
  const li=append(list,'li');
  const label=row.id+'. '+row.title;
  const a=link(li,label,practice(row.id));
  const result=data[row.id]?.latest;
  const badges=[data[row.id]?.completed===true?'Практика ✓':null,book['A1:'+(row.id-1)]?'Урок ✓':null].filter(Boolean).join(' · ');
  if(badges)append(a,'small',badges,'muted');
  if(result)append(li,'small',' Последняя попытка: '+result.score+' / '+result.total,'muted');
 }
 focus(heading);
}
function practiceAnna(heading,unit,phase,ru,hu) {
 window.AnnaLessonGuide?.mount(heading,()=>({phase,ru,hu,where:'Сейчас: короткая тренировка к уроку '+unit.id+'.'}));
}
function landing(unit){
 clear();
 append(root,'p','Урок '+unit.id+' из 46','kicker');
 const h=head(unit.title);
 practiceAnna(h,unit,0,'Откройте «Подготовка» и прочитайте один пример. Знакомую тему можно сразу практиковать.','Nyisd meg a felkészítőt, és olvass el egy példát. Ismerős témánál rögtön gyakorolhatsz.');
 append(root,'p','Изучите правило и примеры, затем проверьте себя. Если тема уже знакома, можно начать сразу.');
 const options=append(root,'div',undefined,'actions'), r=record(unit.id);
 const run=unfinished(r.attempt);
 button(options,run?'Продолжить тренировку':'Начать 5 заданий',()=>{
  if(!run){r.attempt=newAttempt([0,1,2,3,4],'first');save();}
  show(unit);
 },'primary');
 link(options,'Открыть полный урок',textbook(unit.id));
 if(r.latest)append(root,'p','Последняя попытка: '+r.latest.score+' / '+r.latest.total,'muted');
 const panel=append(root,'details');append(panel,'summary','Подготовка: правило, слова и пример');
 const preview=append(panel,'div',undefined,'preview');
 append(preview,'h2',unit.rule[0]);append(preview,'p',unit.rule[1]);
 if(unit.rule[2])append(preview,'p',unit.rule[2]);
 unit.examples.forEach(([hu,ru,ex,trans])=>{append(preview,'p',hu+' — '+ru);append(preview,'p',ex+' — '+trans,'muted');});
 append(preview,'p',unit.model[0]+' — '+unit.model[1]);
 if(unit.model[2])append(preview,'p',unit.model[2],'muted');
 link(root,'Все уроки',practice(0));
 focus(h);
}
function show(unit){
 const r=record(unit.id), a=r.attempt;
 if(!active(a)){landing(unit);return;}
 if(a.answers.length===a.items.length&&a.scored===true){finish(unit);return;}
 const index=Math.min(a.answers.length,a.items.length-1);
 question(unit,index);
}
function question(unit,index){
 clear();
 const r=record(unit.id), a=r.attempt, item=a.items[index], task=unit.tasks[item], result=a.answers[index];
 const first=!result;let listenAsText=!!result?.asText, heard=false;
 append(root,'p',(a.mode==='retry'?'Работа над ошибками':'Урок '+unit.id)+' · '+(index+1)+' / '+a.items.length,'kicker');
 const prog=append(root,'progress',undefined,'prog');prog.max=a.items.length;prog.value=index;prog.setAttribute('aria-label','Задания в этой тренировке');
 const heading=head(task.ask);
 practiceAnna(heading,unit,result?2:1,result?'Посмотрите обратную связь и перейдите к следующему заданию.':task.type==='listen'?'Прослушайте фразу или воспользуйтесь режимом чтения.':'Прочитайте задание и дайте один ответ.',result?'Nézd meg a visszajelzést, majd lépj tovább.':task.type==='listen'?'Hallgasd meg a mondatot, vagy válaszd az olvasó módot.':'Olvasd el a feladatot, és adj egy választ.');

 const alternative=task.type==='listen'?'Прочитайте реплику. Что она значит?':'';
 if(task.cue)append(root,'p',task.cue,'meta');
 let area, feedback, chooseButtons=[], input, go, playNormal, playSlow;
 if(task.source&&(task.type!=='listen'||listenAsText)){
  const s=append(root,'p',task.source,'prompt');s.lang='hu';
 }
 function grade(value){
  if(!first||a.answers.length!==index||typeof value!=='string'||!value.trim())return;
  if(task.type==='listen'&&!heard&&!listenAsText)return;
  pause();
  const good=task.type==='type'?norm(value)===norm(task.expected):value===task.options[0];
  const id='book:A1:practice:'+unit.id+':'+item;
  window.StudyHabit?.answer(id,good);
  window.StudyHabit?.practice?.(id,good,{
   prompt:[task.source,task.ask,task.cue].filter(Boolean).join(' '),
   answer:task.type==='type'?task.expected:task.options[0],choices:task.options||[],hint:task.feedback
  });
  a.answers.push({value:value.trim().slice(0,100),good,asText:listenAsText});
  const ok=save();
  question(unit,index);
  announceStorage(root,ok);
 }
 if(task.type==='listen'&&first&&!listenAsText){
  const tools=append(root,'div',undefined,'actions'), msg=append(root,'p','','muted');msg.setAttribute('role','status');
  function play(rate){
   pause();const seq=soundId;
   const player=new Audio(task.file);audio=player;player.playbackRate=rate;player.preservesPitch=true;
   playNormal.disabled=playSlow.disabled=true;msg.textContent='Слушайте реплику…';
   const fail=()=>{if(seq!==soundId)return;pause();playNormal.disabled=playSlow.disabled=false;msg.textContent='Аудио недоступно. Попробуйте ещё раз или прочитайте реплику.';};
   player.onerror=fail;player.onended=()=>{if(seq!==soundId)return;pause();heard=true;playNormal.disabled=playSlow.disabled=false;chooseButtons.forEach(x=>x.disabled=false);msg.textContent='Теперь выберите ответ.';chooseButtons[0]?.focus();};
   try{player.play().catch(fail);}catch{fail();}
  }
  playNormal=button(tools,'🔊 Слушать',()=>play(1),'primary');
  playSlow=button(tools,'Медленнее',()=>play(.75));
  button(tools,'Прочитать вместо аудио',()=>{
   pause();listenAsText=true;heading.textContent=alternative;const t=el('p',task.source,'prompt');t.lang='hu';tools.replaceWith(t);
   msg.textContent='Это будет чтение, не аудирование.';chooseButtons.forEach(x=>x.disabled=false);chooseButtons[0]?.focus();
  });
 }
 if(task.type==='type'){
  const form=append(root,'form',undefined,'forms'), label=append(form,'label','Ваш ответ по-венгерски');
  input=append(label,'input');input.lang='hu';input.maxLength=80;input.autocomplete='off';input.spellcheck=false;input.required=true;
  const accents=append(form,'div',undefined,'accents');
  for(const letter of 'áéíóöőúüű')button(accents,letter,()=>{input.setRangeText(letter,input.selectionStart,input.selectionEnd,'end');input.focus();});
  const submit=append(form,'button','Проверить','primary');submit.type='submit';form.onsubmit=e=>{e.preventDefault();grade(input.value);};
  if(result){input.value=result.value;input.readOnly=true;submit.disabled=true;accents.hidden=true;}
 }else{
  area=append(root,'div',undefined,'options');
  // Shift the saved permutation across tasks so the right position is not constant.
  const order=a.order.map(n=>(n+item)%3);
  for(const n of order){
   const b=button(area,task.options[n],()=>grade(task.options[n]));
   if(result){b.disabled=true;if(n===0)b.className='answer-correct';else if(task.options[n]===result.value)b.className='answer-missed';}
   if(task.type==='listen'&&first&&!listenAsText)b.disabled=true;
   chooseButtons.push(b);
  }
 }
 if(result){
  feedback=append(root,'div',undefined,'feedback '+(result.good?'answer-correct':'answer-missed'));
  feedback.setAttribute('role','status');
  const mismatch=task.type==='type'&&unaccent(result.value)===unaccent(task.expected);
  append(feedback,'p',result.good?'✓ Верно.':mismatch?'Проверьте венгерские диакритические знаки.':task.type==='type'?'Не совпало с формой из урока.':'Пока неверно.');
  if(task.type==='type')append(feedback,'p','Форма из урока: '+task.expected).lang='ru';
  if(task.type==='listen'){
   append(feedback,'p',task.source).lang='hu';
   if(result.asText)append(feedback,'p','Задание выполнено как чтение.','muted');
  }
  append(feedback,'p',task.feedback);
  if(task.translations){const d=append(feedback,'details');append(d,'summary','Перевод текста');append(d,'p',task.translations,'prompt');}
  go=button(root,index+1===a.items.length?'Результат':'Дальше →',()=>{
   if(index+1===a.items.length){
    a.scored=true;
    if(a.mode==='first'){
     const full=a.answers.filter(x=>x.good).length;
     r.latest={score:full,total:a.items.length};
     r.completed=true;
     r.missed=a.items.filter((_,k)=>!a.answers[k].good || a.answers[k].asText);
    }
    const ok=save();finish(unit);announceStorage(root,ok);
   }else question(unit,index+1);
  },'primary');go.focus();
 }else focus(heading);
 const footer=append(root,'div',undefined,'actions');
 link(footer,'К этому уроку',practice(unit.id));
 link(footer,'Все уроки',practice(0));
}
function finish(unit){
 clear();
 const r=record(unit.id), a=r.attempt;
 append(root,'p','Урок '+unit.id+' · '+unit.title,'kicker');const h=head(a.mode==='retry'?'Повторение завершено':'Тренировка завершена');
 practiceAnna(h,unit,2,'Посмотрите результат. Можно повторить трудные задания или открыть следующий урок.','Nézd meg az eredményt. Ismételhetsz, vagy megnyithatod a következő leckét.');

 append(root,'p','Верно с первой попытки: '+a.answers.filter(x=>x.good).length+' / '+a.items.length,'prompt');
 if(a.answers.some(x=>x.asText))append(root,'p','Одно задание выполнено как чтение; аудирование в этой попытке не засчитано.');
 if(a.mode==='retry'&&r.latest)append(root,'p','Основной результат не изменился: '+r.latest.score+' / '+r.latest.total+'.','muted');
 const miss=repeat(a.items.filter((_,k)=>!a.answers[k].good||a.answers[k].asText));
 const row=append(root,'div',undefined,'actions');
 if(miss.length)button(row,'Повторить трудные задания ('+miss.length+')',()=>{r.attempt=newAttempt(miss,'retry');const ok=save();show(unit);announceStorage(root,ok);},'primary');
 if(unit.id<bank.length)link(row,'Следующий урок →',practice(unit.id+1),miss.length?'btn':'btn primary');
 link(row,'Открыть полный урок',textbook(unit.id));link(row,'Все 46 уроков',practice(0));
 button(root,'Начать эту тренировку заново',()=>{r.attempt=newAttempt([0,1,2,3,4],'first');const ok=save();show(unit);announceStorage(root,ok);});
 focus(h);
}
if(bank.length!==46||!selected)home();else landing(bank[selected-1]);
})();
