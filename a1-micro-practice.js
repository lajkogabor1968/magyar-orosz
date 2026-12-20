/* A bounded optional A1 review. Uses the existing evidence journals; does not change lesson completion. */
(()=>{
'use strict';
const A=window.TanmuhelyAdaptive,W=window.TanmuhelyA1Writing,J=window.TanmuhelyA1GrammarJournal,M=window.TanmuhelyA1Mistakes,R=window.TanmuhelyRewards;
const SENSE='magyarorosz.a1-coverage-trainer-senses.v1',MISTAKES='magyarorosz.a1-vocab-mistakes.v1',DAY=86400000;
const read=k=>{try{const x=JSON.parse(localStorage.getItem(k)||'{}');return x&&typeof x==='object'&&!Array.isArray(x)?x:{}}catch{return {}}};
const write=(k,x)=>{try{localStorage.setItem(k,JSON.stringify(x));return true}catch{return false}};
const history=x=>window.TanmuhelyA1SenseHistory?.(x)||x;
const senseKey=r=>JSON.stringify([r[0].normalize('NFC').trim().toLocaleLowerCase('hu-HU'),r[1].normalize('NFC').trim()]);
const due=(r,f,now)=>Number.isFinite(r?.[f])&&r[f]<=now;
const active=(r,f,now)=>r?.active===true&&(!Number.isFinite(r[f])||r[f]<=now);
const uniq=rows=>[...new Map(rows.filter(r=>Array.isArray(r)&&r.length===4&&r.every(x=>typeof x==='string'&&x.trim())).map(r=>[senseKey(r),r])).values()];
function build({rows=[],mistakes={},senses={},cards={},grammar={},topics={}},now=Date.now()){
 const words=uniq(rows),groups=[],used=new Set();
 const senseErrors=words.filter(r=>active(mistakes[senseKey(r)],'nextReview',now)).sort((a,b)=>(mistakes[senseKey(b)].errors||0)-(mistakes[senseKey(a)].errors||0)||(mistakes[senseKey(a)].lastAt||0)-(mistakes[senseKey(b)].lastAt||0));
 const gram=Object.entries(grammar).filter(([k,r])=>active(r,'due',now)&&(topics[k]?.items?.length||r?.question?.a?.length)).sort((a,b)=>(b[1].errors||0)-(a[1].errors||0));
 const makeGrammar=([k,r])=>{const t=topics[k],fallback=r.question,items=t?t.items.map(([q,...a])=>({q,a,correct:a[0],why:t.rule})):[{q:fallback.q,a:fallback.a,correct:fallback.a[fallback.ok],why:fallback.why}];return {kind:'grammar',key:k,items,title:t?.title||'Повторение вопроса'}};
 const makeSense=r=>({kind:'sense',key:senseKey(r),row:r,items:[{type:'recognize'},{type:'write'}]});
 let left=5;const add=g=>{if(!g||!g.items.length||g.items.length>left)return false;groups.push(g);left-=g.items.length;if(g.row)used.add(A.norm(g.row[0]));return true};
 // Keep a full grammar-topic check and a bilingual word check within five tasks.
 // Repeated unresolved errors lead; ties retain the original vocabulary-first order.
 const grammarFirst=gram.length>0&&Number(gram[0][1].errors)>=2&&(!senseErrors.length||(Number(mistakes[senseKey(senseErrors[0])].errors)||0)<2);
 const addGrammar=()=>{for(const entry of gram)if(add(makeGrammar(entry)))break};
 if(grammarFirst)addGrammar();
 if(senseErrors.length)add(makeSense(senseErrors[0]));
 if(!grammarFirst)addGrammar();
 for(const r of senseErrors)if(!used.has(A.norm(r[0])))add(makeSense(r));
 const wordMap=new Map();for(const r of words)if(!wordMap.has(A.norm(r[0])))wordMap.set(A.norm(r[0]),r);const uniqueWords=[...wordMap.values()];
 const cardList=uniqueWords.filter(r=>due(cards[A.norm(r[0])],'due',now)).sort((a,b)=>{const x=cards[A.norm(a[0])],y=cards[A.norm(b[0])];return Number(y.needsReview===true||y.streak===0)-Number(x.needsReview===true||x.streak===0)||x.due-y.due});
 const makeCard=r=>({kind:'card',row:r,key:A.norm(r[0]),items:[{type:'card',level:A.difficulty(r[0],cards),direction:A.direction(r[0],cards)}]});
 for(const r of cardList)if(!used.has(A.norm(r[0])))add(makeCard(r));
 for(const r of words)if(!used.has(A.norm(r[0]))&&!mistakes[senseKey(r)]?.active&&senses[senseKey(r)]?.typedVerified===true&&due(senses[senseKey(r)],'due',now))add(makeSense(r));
 return groups;
}
const el=(tag,t,cls)=>{const n=document.createElement(tag);if(t!==undefined)n.textContent=t;if(cls)n.className=cls;return n};
const btn=(t,fn,cls)=>{const b=el('button',t,cls);b.type='button';b.onclick=fn;return b};
const link=(t,href,cls)=>{const a=el('a',t,cls);a.href=href;return a};
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
function mount(root){
 const rows=uniq(window.MAGYAR_OROSZ_DATA?.A1||[]),topics=window.TanmuhelyA1GrammarBank?.topics||{};
 const groups=build({rows,mistakes:history(read(MISTAKES)),senses:history(read(SENSE)),cards:A.read(),grammar:J.read(),topics});
 const count=groups.reduce((n,g)=>n+g.items.length,0);let gi=0,qi=0,done=0,score=0,results=[],saved=true,locked=false;
 root.replaceChildren();
 if(!count){root.append(el('h2','Нет заданий для короткого повторения'),el('p','Продолжите урок или откройте остальные виды практики. Сюда попадут трудные слова и правила, когда придёт время их повторить.'),link('Продолжить обучение','index.html?level=A1','primary'));return}
 const head=el('h2','Готовы?');root.append(head,el('p','Сегодня: '+count+' заданий. Обычно это занимает около пяти минут. Без таймера.'),btn('Начать',ask,'primary'));
 function options(row,index,n){const target=row[index],glosses=new Set(rows.filter(x=>A.norm(x[0])===A.norm(row[0])).map(x=>x[1])),others=shuffle(rows.filter(x=>A.norm(x[0])!==A.norm(row[0])&&!glosses.has(x[1])).map(x=>x[index]));return shuffle([target,...[...new Set(others)].filter(x=>x!==target).slice(0,n-1)])}
 function record(g){
  const good=results.every(x=>x.good);
  if(g.kind==='grammar')return J.review(g.key,good);
  if(g.kind==='card'){const ok=A.save(g.row[0],good,results[0].direction);window.StudyHabit?.answer('A1:word:'+g.row[0],good);if(ok&&good)R?.record('word',g.row[0]);return ok}
  const now=Date.now(),d=history(read(SENSE)),m=history(read(MISTAKES)),old=d[g.key]||{},streak=good?(Number.isInteger(old.streak)&&old.streak>0?old.streak:0)+1:0;
  d[g.key]={...old,correct:(Number.isFinite(old.correct)?old.correct:0)+Number(good),streak,dualVerified:old.dualVerified===true||good,typedVerified:old.typedVerified===true||good,due:now+(good?[1,3,7,14,30][Math.min(streak-1,4)]*DAY:0),lastResult:good?'both':'retry',...(good?{lastVerifiedAt:now}:{})};
  for(const x of results)if(!x.good)m[g.key]=M.record(m[g.key],x.error||'unknown',now);
  if(good&&m[g.key]?.active)m[g.key]=M.complete(m[g.key],true,now);
  const a=write(SENSE,d),b=write(MISTAKES,m);window.StudyHabit?.answer('A1:word:'+g.row[0],good);if(a&&b&&good)R?.record('word',g.row[0]);return a&&b;
 }
 function ask(){
  root.replaceChildren();locked=false;const g=groups[gi],item=g.items[qi];const bar=el('progress');bar.max=count;bar.value=done;bar.setAttribute('aria-label','Выполнено заданий');root.append(el('p',(done+1)+' / '+count,'muted'),bar);
  const grammar=g.kind==='grammar',row=g.row,typed=!grammar&&(item.type==='write'||item.type==='card'&&item.level==='challenge'),reverse=typed||item.type==='card'&&item.level!=='support'&&item.direction==='ru-hu',direction=reverse?'ru-hu':'hu-ru';
  const correct=grammar?item.correct:reverse?row[0]:row[1],question=grammar?item.q:reverse?row[1]:row[0];
  const title=el('h2',question);title.id='microQuestion';title.tabIndex=-1;root.append(el('p',grammar?g.title:typed?'Напишите по-венгерски':reverse?'Выберите венгерское слово':'Выберите перевод','muted'),title);if(!grammar&&reverse&&row[3])root.append(el('p','Контекст: '+row[3],'muted'));
  const buttons=[],feedback=el('p','');feedback.id='microFeedback';feedback.setAttribute('role','status');let input=null;
  function answer(value,error){
   if(locked)return;const good=typed?error==='correct':value===correct;locked=true;done++;bar.value=done;if(good)score++;
   results.push({good,direction,error:good?null:error||'recognition'});buttons.forEach(b=>{b.disabled=true;if(!typed&&b.dataset.option===correct)b.classList.add('correct');else if(!typed&&b.dataset.option===value)b.classList.add('wrong')});if(input)input.disabled=true;
   feedback.textContent=(good?'✓ Верно!':'Правильный ответ: '+correct)+(grammar?' · '+(item.why||''):' · '+row[2]+' — '+row[3]);
   if(qi===g.items.length-1){if(!record(g))saved=false}
   const next=btn(done===count?'Результат':'Далее',()=>{if(++qi>=g.items.length){gi++;qi=0;results=[]}if(gi>=groups.length)finish();else ask()},'primary next');root.append(next);next.focus();
  }
  if(typed){const form=el('form');input=el('input');input.lang='hu';input.autocomplete='off';input.spellcheck=false;input.required=true;input.setAttribute('aria-label','Ответ по-венгерски');form.append(input);const keys=el('div',undefined,'keys');for(const ch of 'áéíóöőúüű'){const k=btn(ch,()=>{input.setRangeText(ch,input.selectionStart??input.value.length,input.selectionEnd??input.value.length,'end');input.focus()});buttons.push(k);keys.append(k)}form.append(keys);const check=el('button','Проверить','primary');check.type='submit';buttons.push(check);form.append(check);form.onsubmit=e=>{e.preventDefault();const result=W.grade(input.value,row,rows);if(result.kind==='empty')return;if(result.kind==='alternative'){feedback.textContent='Такой перевод тоже возможен. Введите изученное слово или выберите «Не знаю».';return}answer(input.value,result.correct?'correct':result.kind==='accent'?'accent':'writing')};root.append(form)}
  else{for(const value of grammar?shuffle(item.a):options(row,reverse?0:1,item.level==='support'?2:4)){const b=btn(value,()=>answer(value),'option');b.dataset.option=value;buttons.push(b);root.append(b)}}
  const skip=btn('Не знаю',()=>answer(null,'unknown'));buttons.push(skip);root.append(skip,feedback);title.focus();
 }
 function finish(){root.replaceChildren();const h=el('h2','Короткое повторение завершено!');h.tabIndex=-1;root.append(h,el('p','Верных ответов: '+score+' / '+count),el('p',saved?(score===count?'Отлично! Результаты сохранены.':'Результаты сохранены. Ошибки вернутся в очередь повторения.'):'Не удалось сохранить часть результатов.'),link('К учебному маршруту','index.html?level=A1','primary'));h.focus()}
}
window.TanmuhelyMicroPractice={build};
const root=document.getElementById('microRoot');if(root){if(A&&W&&J&&M&&window.MAGYAR_OROSZ_DATA?.A1)mount(root);else root.textContent='Не удалось загрузить задания. Обновите страницу.';}
})();
