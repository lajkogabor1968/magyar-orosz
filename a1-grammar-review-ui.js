'use strict';
(()=>{
const bank=window.TanmuhelyA1GrammarBank,journal=window.TanmuhelyA1GrammarJournal,root=document.getElementById('journal');
const el=(t,s)=>{const n=document.createElement(t);if(s!==undefined)n.textContent=s;return n};
const add=(t,s)=>{const n=el(t,s);root.append(n);return n};
const button=(s,fn)=>{const b=el('button',s);b.type='button';b.onclick=fn;return b};
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const due=x=>x?.active&&(!Number.isFinite(x.due)||x.due<=Date.now());
const title=(k,x)=>bank.topics[k]?.title||('Урок '+(Number(x.lesson?.split(':')[1])+1)+' · Повторение вопроса');
function home(){
 root.replaceChildren();const data=journal.read(),entries=Object.entries(data).filter(([k,x])=>(bank.topics[k]||x?.question)&&((x?.errors||0)>0||x?.active));
 const active=entries.filter(([,x])=>x.active),ready=active.filter(([,x])=>due(x)).sort((a,b)=>(b[1].errors||0)-(a[1].errors||0));
 add('h2','Мои трудности');add('p','К повторению: '+ready.length+' · В работе: '+active.length+' · Закреплено: '+(entries.length-active.length));
 if(ready.length)root.append(button('Начать рекомендованное повторение',()=>start(ready[0][0])));
 if(!entries.length)add('p','Ошибки из уроков появятся здесь. Можно также выбрать правило для самостоятельной практики.');
 for(const [k,x] of [...active,...entries.filter(([,v])=>!v.active)]){
  const a=el('article');a.append(el('h3',title(k,x)),el('p','Ошибочных ответов: '+(x.errors||0)+' · '+(x.active?'Успешные повторения: '+(x.streak||0)+'/2':'✓ Закреплено')));
  const b=button(due(x)?'Повторить':'Открыть правило и практику',()=>start(k));a.append(b);root.append(a)
 }
 add('h2','Все правила');for(const [k,t] of Object.entries(bank.topics))root.append(button(t.title,()=>start(k)))
}
function start(k){
 const record=journal.read()[k],t=bank.topics[k],fallback=record?.question;if(!t&&!fallback)return home();
 const base=t?t.items.map(([q,...a])=>({q,a,correct:a[0]})):[{q:fallback.q,a:fallback.a,correct:fallback.a[fallback.ok]}];
 // Only curated topic answers are suitable for exact typed recall. Lesson
 // fallback questions may ask for translations with several valid phrasings.
 const items=[...shuffle(base).map(x=>({...x,mode:'choice'})),...(t?shuffle(base).map(x=>({...x,mode:'type'})):[])];
 const repairs=[];let i=0,correct=0,repaired=0,assisted=0,hadError=false,saveOK=true;
 const rule=t?.rule||fallback.why;
 const norm=s=>s.normalize('NFC').trim().toLocaleLowerCase('hu-HU').replace(/[.!?]+$/u,'').trim();
 function recordError(){if(!hadError){saveOK=journal.review(k,false);hadError=true}}
 function ask(){
  const repair=i>=items.length,item=repair?repairs[i-items.length]:items[i];
  root.replaceChildren();add('h2',title(k,record||{}));
  const heading=add('h3',repair?'Закрепляем трудное':item.mode==='type'?'Вспомните и напишите':'Выберите ответ');heading.tabIndex=-1;heading.focus();
  add('p',repair?'Повторение '+(i-items.length+1)+' / '+repairs.length:'Задание '+(i+1)+' / '+items.length);
  const meter=el('progress');meter.max=items.length+repairs.length;meter.value=i;meter.setAttribute('aria-label','Выполненные задания');root.append(meter);
  let usedHint=false,locked=false;const buttons=[];
  const explanation=el('details'),summary=el('summary','Правило и подсказка');explanation.append(summary,el('p',rule));
  explanation.open=item.mode==='choice';
  explanation.addEventListener('toggle',()=>{if(explanation.open&&item.mode==='type'&&!locked)usedHint=true});
  root.append(explanation);add('p',item.q);
  function answer(value){if(locked)return;locked=true;buttons.forEach(b=>b.disabled=true);const good=value!==null&&norm(value)===norm(item.correct);
   if(repair){if(good)repaired++}else if(good&&!usedHint)correct++;else if(good)assisted++;
   if(!good)recordError();
   if(!repair&&(!good||usedHint))repairs.push({...item,mode:t?'type':'choice'});
   for(const b of buttons){
    if(b.textContent===item.correct)b.style.cssText='opacity:1;color:#124935;background:#dcf7de;border:2px solid #29734a';
    else if(b.textContent===value)b.style.cssText='opacity:1;color:#892d23;background:#ffe4dd;border:2px solid #ac3025';
   }
   const feedback=add('p',good?(usedHint?'✓ Верно с подсказкой.':'✓ Верно!'):'Правильный ответ: '+item.correct);feedback.setAttribute('role','status');
   if(!good){add('p',rule);const parts=item.q.split(' — ');if(parts.length===2&&parts[1].includes('___')){const sample=add('p',parts[1].replace('___',item.correct));sample.lang='hu'}}
   const next=button(i+1<items.length+repairs.length?'Далее →':'Мой результат',()=>{i++;if(i<items.length+repairs.length)ask();else finish()});root.append(next);next.focus()
  }
  if(item.mode==='type'){
   add('p',item.q.includes('___')?'Впишите только пропущенное слово или окончание.':'Напишите перевод по-венгерски.');
   const form=el('form'),label=el('label','Ответ по-венгерски'),input=el('input');input.id='grammar-answer';input.lang='hu';input.autocomplete='off';input.spellcheck=false;input.required=true;label.htmlFor=input.id;
   const check=el('button','Проверить');check.type='submit';form.append(label,input,check);root.append(form);buttons.push(input,check);
   form.onsubmit=e=>{e.preventDefault();if(input.value.trim())answer(input.value)};
   const keys=el('div');keys.className='accent-keys';keys.setAttribute('aria-label','Венгерские буквы');
   for(const letter of 'áéíóöőúüű'){const b=button(letter,()=>{const from=input.selectionStart??input.value.length,to=input.selectionEnd??from;input.setRangeText(letter,from,to,'end');input.focus()});keys.append(b);buttons.push(b)}root.append(keys);
  }else for(const v of shuffle(item.a)){const b=button(v,()=>answer(v));b.className='option';buttons.push(b);root.append(b)}
  const skip=button('Не знаю',()=>answer(null));buttons.push(skip);root.append(skip,button('К списку правил',home))
 }
 function finish(){
  root.replaceChildren();const good=correct===items.length;
  if(good)saveOK=journal.review(k,true);else if(!hadError)saveOK=journal.review(k,false);
  const result=add('h2','Самостоятельно: '+correct+' / '+items.length);result.tabIndex=-1;result.focus();
  if(assisted)add('p','С подсказкой: '+assisted);
  if(repairs.length)add('p','Повторение трудного: '+repaired+' / '+repairs.length+'. Эти ответы не меняют первоначальный результат.');
  add('p',!saveOK?'Не удалось сохранить результат.':good?'Все ответы верны. Следующая проверка учитывается не раньше чем через сутки, если тема ещё в работе.':'Тема остаётся в повторении. Вернитесь к ней позже и попробуйте без подсказки.');
  add('p',rule);
  const ready=Object.entries(journal.read()).filter(([id,x])=>id!==k&&(bank.topics[id]||x?.question)&&due(x)).sort((a,b)=>(b[1].errors||0)-(a[1].errors||0));
  if(ready.length)root.append(button('Следующая трудная тема →',()=>start(ready[0][0])));
  root.append(button('К списку правил',home),button('Повторить',()=>start(k)))
 }
 ask()
}
if(new URLSearchParams(location.search).get('mode')==='due'){const ready=Object.entries(journal.read()).filter(([k,x])=>(bank.topics[k]||x?.question)&&due(x)).sort((a,b)=>(b[1].errors||0)-(a[1].errors||0));if(ready.length)start(ready[0][0]);else home()}else home();
})();
