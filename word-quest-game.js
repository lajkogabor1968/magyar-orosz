/* Optional lesson-linked vocabulary quest, independent of exam grades. */
window.WordQuestGame=(()=>{
 'use strict';
 const themes={
 A1:{name:'Первый день в Венгрии',goal:'Соберите всё необходимое для первого дня.',icon:'🧳',stops:[['🏠','Дом','🔑','Ключ'],['🚏','Остановка','🎫','Билет'],['☕','Кафе','☕','Чашка'],['🛍️','Магазин','🛍️','Покупки'],['🏁','Встреча','⭐','Звезда']]},
 A2:{name:'Дела в городе',goal:'Пройдите маршрут по городу и соберите отметки на маршруте.',icon:'🗺️',stops:[['📮','Почта','✉️','Письмо'],['🏪','Рынок','🧺','Корзина'],['🚉','Вокзал','🎫','Билет'],['🏢','Учреждение','📄','Документ'],['🏁','Дом','⭐','Звезда']]},
 B1:{name:'Встреча и договорённость',goal:'Подготовьте встречу, восстановив изученные выражения.',icon:'🤝',stops:[['📞','Связь','📱','Контакт'],['📋','Подготовка','📝','План'],['🤝','Переговоры','✅','Договорённость'],['📅','Согласование','📅','Дата'],['🏁','Итог','⭐','Звезда']]},
 B2:{name:'Городской проект',goal:'Соберите ресурсы для обоснованного решения.',icon:'🏛️',stops:[['📚','Информация','📚','Источник'],['🔎','Анализ','🔎','Данные'],['💬','Обсуждение','💬','Аргумент'],['⚖️','Решение','⚖️','Компромисс'],['🏁','Презентация','⭐','Звезда']]}
 };
 const shuffle=items=>{const a=[...items];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a};
 const norm=s=>String(s||'').trim().normalize('NFC').toLocaleLowerCase('hu-HU');
 function tasks(rows,level){
  const theme=themes[level];if(!theme)return [];
  const words=window.WordMemoryGame?.pairs(rows,5)||[];
  return words.map((w,i)=>{
   const reverse=i%2===1, key=reverse?'hu':'ru',prompt=reverse?w.ru:w.hu;
   return {word:w,prompt,answer:w[key],lang:reverse?'ru':'hu',answerLang:key,choices:shuffle(words.map(x=>x[key])),stop:i===words.length-1?theme.stops[4]:theme.stops[i]};
  });
 }
 function mount(rows,{level='A1',speak}={}){
  const theme=themes[level];if(!theme)return null;
  let deck=tasks(rows,level);if(deck.length<2)return null;
  const n=(tag,text,cls)=>{const a=document.createElement(tag);if(text!==undefined)a.textContent=text;if(cls)a.className=cls;return a};
  const details=n('details',undefined,'tm-quest');details.id='wordQuestGame';
  const summary=n('summary',theme.icon+' Квест · '+theme.name),body=n('div',undefined,'tm-quest-body');
  details.append(summary,body,n('style',`
   .tm-quest{margin:.75rem 0;padding:.65rem;border:1px solid #b5cfc4;border-radius:12px;overflow-wrap:anywhere}
   .tm-quest summary{min-height:44px;padding:.5rem;cursor:pointer;font-weight:650}
   .tm-quest-body{display:grid;gap:.65rem}
   .tm-quest-route{display:grid;grid-template-columns:repeat(auto-fit,minmax(78px,1fr));gap:5px}
   .tm-quest-stop{padding:.5rem .3rem;border:1px solid #bad0c5;border-radius:10px;text-align:center;background:#f0f5f2;color:#23483f;min-width:0;font-size:.83rem}
   .tm-quest-stop strong{display:block;font-size:1.55rem}
   .tm-quest-stop[data-state=current]{background:#e2effd;border:2px solid #3978a8}
   .tm-quest-stop[data-state=done]{background:#dff4e3;border-color:#48865a}
   .tm-quest-scene{padding:.8rem;border-radius:14px;background:linear-gradient(145deg,#174f60,#256c64);color:white;overflow-wrap:anywhere}
   .tm-quest-scene h3,.tm-quest-scene p{color:white;margin:.25rem 0}
   .tm-quest-choices{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px}
   .tm-quest-choices button{min-width:0;white-space:normal!important;overflow-wrap:anywhere}
   .tm-quest-body button{min-height:44px;font:inherit;cursor:pointer}
   .tm-quest-body button:focus-visible{outline:3px solid #ad720c;outline-offset:2px}
   .tm-quest-inventory{min-height:40px;padding:.5rem;border-radius:8px;background:#eef5e5;color:#264732;font-size:.95rem}
   .tm-quest-body progress{width:100%;accent-color:#27855b}
   .tm-quest-choices button[data-state=correct]{background:#dff4e3!important;color:#21573c!important;border-color:#48865a!important}
   @media(max-width:390px){.tm-quest-choices{grid-template-columns:1fr}}
  `));
  let pos=0,errors=0,firstTry=0,bag=[],mistake=false,solved=false;
  const start=(moveFocus=false)=>{deck=tasks(rows,level);pos=0;errors=0;firstTry=0;bag=[];draw(moveFocus)};
  function draw(moveFocus=false){
   body.replaceChildren();mistake=false;solved=false;
   const route=n('div',undefined,'tm-quest-route');
   deck.forEach((t,i)=>{const box=n('div',undefined,'tm-quest-stop');box.dataset.state=i<pos?'done':i===pos?'current':'locked';box.append(n('strong',i<pos?'✓ '+t.stop[0]:i===pos?t.stop[0]:'🔒'),n('span',t.stop[1]));if(i===pos)box.setAttribute('aria-current','step');route.append(box);});
   const progress=n('progress');progress.max=deck.length;progress.value=pos;progress.setAttribute('aria-label','Пройденные этапы');
   const inventory=n('div','🎒 '+(bag.length?bag.map(x=>x[2]+' '+x[3]).join(' · '):'Рюкзак пока пуст'),'tm-quest-inventory');inventory.setAttribute('aria-live','polite');
   body.append(n('p',theme.goal),route,progress,inventory);
   if(pos===deck.length){const title=n('h3','🏆 Квест завершён!');title.tabIndex=-1;body.append(title,n('p','Этапы: '+pos+'/'+deck.length+' · С первого раза: '+firstTry+' · Ошибки: '+errors));const again=n('button','Новый маршрут');again.type='button';again.onclick=()=>start(true);body.append(again);title.focus();return;}
   const t=deck[pos],scene=n('div',undefined,'tm-quest-scene');
   scene.append(n('p',t.stop[0]+' '+t.stop[1]+' · '+(pos+1)+'/'+deck.length),n('p',t.lang==='hu'?'Вспомните русский перевод, чтобы открыть этап.':'Вспомните венгерское выражение, чтобы открыть этап.'));
   const prompt=n('h3',t.prompt);prompt.lang=t.lang;prompt.tabIndex=-1;scene.append(prompt);body.append(scene);
   if(t.lang==='hu'&&typeof speak==='function'){const audio=n('button','🔊 Слушать');audio.type='button';audio.onclick=()=>speak(t.word.hu);body.append(audio);}
   const group=n('div',undefined,'tm-quest-choices'),report=n('p','');report.setAttribute('role','status');
   const hint=n('details'),label=n('summary','Нужна подсказка?');hint.append(label,n('p',t.word.hu+' — '+t.word.ru));hint.addEventListener('toggle',()=>{if(hint.open&&!solved)mistake=true;});
   for(const choice of t.choices){const b=n('button',choice);b.type='button';b.lang=t.answerLang;group.append(b);b.onclick=()=>{
    if(solved)return;
    if(norm(choice)!==norm(t.answer)){
     const buttons=[...group.querySelectorAll('button')], index=buttons.indexOf(b);
     errors++;mistake=true;b.disabled=true;
     report.textContent='Не совсем. Попробуйте ещё раз или откройте подсказку.';
     const following=buttons.slice(index+1).concat(buttons.slice(0,index)).find(button=>!button.disabled);
     (following||label).focus();
     return;
    }
    solved=true;if(!mistake)firstTry++;bag.push(t.stop);inventory.textContent='🎒 '+bag.map(x=>x[2]+' '+x[3]).join(' · ');
    group.querySelectorAll('button').forEach(x=>x.disabled=true);b.dataset.state='correct';
    report.textContent='✓ '+t.word.hu+' — '+t.word.ru+' · '+t.stop[2]+' '+t.stop[3]+' получено!';
    const next=n('button',pos===deck.length-1?'Завершить квест':'Открыть следующий этап →');next.type='button';next.onclick=()=>{pos++;draw(true);};body.append(next);next.focus();
   };}
   body.append(group,report,hint);
   if(moveFocus)prompt.focus();
  }
  details.addEventListener('toggle',()=>{if(details.open&&!body.childElementCount)start();});
  return details;
 }
 return {tasks,mount,themes};
})();
