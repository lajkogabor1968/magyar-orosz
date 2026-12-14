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
 const items=t?t.items.map(([q,...a])=>({q,a,correct:a[0]})):[{q:fallback.q,a:fallback.a,correct:fallback.a[fallback.ok]}];
 let i=0,correct=0;const rule=t?.rule||fallback.why;
 function ask(){
  root.replaceChildren();add('h2',title(k,record||{}));add('p',rule);add('p',(i+1)+' / '+items.length);const item=items[i];add('h3',item.q);let locked=false;const buttons=[];
  function answer(value){if(locked)return;locked=true;buttons.forEach(b=>b.disabled=true);const good=value===item.correct;if(good)correct++;
   for(const b of buttons){
    if(b.textContent===item.correct)b.style.cssText='opacity:1;color:#124935;background:#dcf7de;border:2px solid #29734a';
    else if(b.textContent===value)b.style.cssText='opacity:1;color:#892d23;background:#ffe4dd;border:2px solid #ac3025';
   }
   const feedback=add('p',good?'✓ Верно!':'Правильный ответ: '+item.correct);feedback.setAttribute('role','status');
   root.append(button('Далее',()=>{i++;if(i<items.length)ask();else finish()}))
  }
  for(const v of shuffle(item.a)){const b=button(v,()=>answer(v));b.className='option';buttons.push(b);root.append(b)}
  const skip=button('Не знаю',()=>answer(null));buttons.push(skip);root.append(skip,button('К списку правил',home))
 }
 function finish(){
  root.replaceChildren();const good=correct===items.length;const ok=journal.review(k,good);add('h2',correct+' / '+items.length);
  add('p',!ok?'Не удалось сохранить результат.':good?'Все ответы верны. Следующая проверка учитывается не раньше чем через сутки, если тема ещё в работе.':'Повторите правило и попробуйте снова.');
  add('p',rule);root.append(button('К списку правил',home),button('Повторить',()=>start(k)))
 }
 ask()
}
if(new URLSearchParams(location.search).get('mode')==='due'){const ready=Object.entries(journal.read()).filter(([k,x])=>(bank.topics[k]||x?.question)&&due(x)).sort((a,b)=>(b[1].errors||0)-(a[1].errors||0));if(ready.length)start(ready[0][0]);else home()}else home();
})();
