/* Bilingual memory game. Shared by all four levels; optional, untimed, no exam-score changes. */
window.WordMemoryGame=(()=>{
 'use strict';
 const shuffle=items=>{const a=[...items];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a};
 function pairs(rows,limit=5){
  const hu=new Set(),ru=new Set(),result=[];
  for(const row of rows){
   const h=String(row.hu||'').trim(),r=String(row.ru||'').trim();
   const hkey=h.normalize('NFC').toLocaleLowerCase('hu-HU'),rkey=r.normalize('NFC').toLocaleLowerCase('ru-RU');
   if(!h||!r||hu.has(hkey)||ru.has(rkey))continue;
   hu.add(hkey);ru.add(rkey);result.push({hu:h,ru:r});
   if(result.length>=limit)break;
  }return result;
 }
 function deck(rows){return shuffle(rows.flatMap((p,i)=>[{pair:i,lang:'hu',text:p.hu},{pair:i,lang:'ru',text:p.ru}]));}
 function mount(rows,{level='A1',speak}={}){
  const words=pairs(rows,5);if(words.length<2)return null;
  const node=(tag,txt,cls)=>{const n=document.createElement(tag);if(txt!==undefined)n.textContent=txt;if(cls)n.className=cls;return n};
  const details=node('details',undefined,'tm-memory-game');details.id='wordMemoryGame';
  const summary=node('summary','🗝 Игра «Найди пару» · '+words.length+' пар');
  const panel=node('div',undefined,'tm-memory-panel');details.append(summary,panel);
  const css=node('style',`
   .tm-memory-game{margin:.75rem 0;border:1px solid #b8d5cb;border-radius:12px;padding:.65rem;overflow-wrap:anywhere}
   .tm-memory-game summary{cursor:pointer;min-height:44px;padding:.5rem;font-weight:650}
   .tm-memory-panel{display:grid;gap:.65rem}
   .tm-memory-stats{display:flex;flex-wrap:wrap;justify-content:space-between;gap:.4rem;font-size:.95rem;font-weight:600}
   .tm-memory-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
   .tm-memory-tile{min-width:0;min-height:76px;padding:8px!important;border:1px solid #739b9c!important;border-radius:12px!important;font:inherit;white-space:normal!important;overflow-wrap:anywhere;cursor:pointer;background:linear-gradient(145deg,#134b5c,#246d77)!important;color:white!important}
   .tm-memory-tile[data-state=open]{background:#e8f4fc!important;color:#163d50!important;border-color:#377ba5!important}
   .tm-memory-tile[data-state=matched]{background:#dff3e4!important;color:#155a39!important;border-color:#43865a!important;opacity:1!important;cursor:default}
   .tm-memory-tile[data-state=wrong]{background:#fff0d9!important;color:#783e12!important;border-color:#ba7c34!important}
   .tm-memory-tile:focus-visible,.tm-memory-panel button:focus-visible{outline:3px solid #e29b32!important;outline-offset:2px}
   .tm-memory-panel button{min-height:44px}
   .tm-memory-panel [hidden]{display:none!important}
   .tm-memory-panel progress{width:100%;accent-color:#27855b}
   .tm-memory-panel [role=status]{min-height:2em}
   .tm-memory-preview{display:grid;gap:.3rem}
   @media(min-width:660px){.tm-memory-grid{grid-template-columns:repeat(4,minmax(0,1fr))}}
   @media(prefers-reduced-motion:no-preference){.tm-memory-tile[data-state=matched]{animation:tm-memory-win .24s ease-out}@keyframes tm-memory-win{50%{transform:scale(.97)}}}
  `);details.append(css);
  function start(focusBoard=false){
   panel.replaceChildren();
   const cards=deck(words),matched=new Set();let first=null,second=null,moves=0,errors=0,streak=0,bestStreak=0,locked=false,done=false;
   const buttons=[],stats=node('div',undefined,'tm-memory-stats'),progress=node('progress'),status=node('p','Откройте две карточки: венгерское слово и его перевод.');
   status.setAttribute('role','status');progress.max=words.length;progress.value=0;progress.setAttribute('aria-label','Найденные пары');
   const board=node('div',undefined,'tm-memory-grid'),preview=node('details'),previewList=node('div',undefined,'tm-memory-preview');
   preview.append(node('summary','Нужна помощь? Посмотреть слова'));
   for(const p of words){const line=node('p'),hu=node('span',p.hu),ru=node('span',p.ru);hu.lang='hu';ru.lang='ru';line.append(hu,' — ',ru);previewList.append(line);}preview.append(previewList);
   const resume=node('button','Закрыть карточки и продолжить');resume.type='button';resume.hidden=true;
   const reset=node('button','Перемешать и начать заново');reset.type='button';reset.onclick=()=>start(true);
   const checkStats=()=>{stats.textContent='Пары '+matched.size+'/'+words.length+' · Ходы '+moves+' · Ошибки '+errors+' · Серия '+streak;progress.value=matched.size;};
   function paint(i,state){
    const button=buttons[i],card=cards[i];button.dataset.state=state;
    const visible=state!=='closed';button.textContent=visible?(state==='matched'?'✓ ':'')+card.text:'◆ '+(i+1);
    button.lang=visible?card.lang:'ru';
    button.setAttribute('aria-label',visible?card.text+(state==='matched'?' · пара найдена':''):'Карточка '+(i+1)+' · закрыта');
    button.setAttribute('aria-pressed',String(visible));button.disabled=state==='matched';
   }
   resume.onclick=()=>{
    const next=second;paint(first,'closed');paint(second,'closed');first=second=null;locked=false;resume.hidden=true;
    status.textContent='Выберите следующую пару.';buttons[next].focus();
   };
   function pick(i){
    if(locked||done||matched.has(cards[i].pair)||i===first)return;
    paint(i,'open');if(cards[i].lang==='hu'&&typeof speak==='function')speak(cards[i].text);
    if(first===null){first=i;return;}
    second=i;moves++;locked=true;
    if(cards[first].pair===cards[second].pair){
     matched.add(cards[first].pair);streak++;bestStreak=Math.max(streak,bestStreak);
     paint(first,'matched');paint(second,'matched');first=second=null;locked=false;checkStats();
     if(matched.size===words.length){done=true;status.textContent='🏆 Все пары найдены! Ходы: '+moves+'. Лучшая серия: '+bestStreak+'. Попробуйте ещё раз или продолжайте урок.';reset.focus();}
     else{status.textContent='✓ Отлично! Пара найдена.';buttons.find(b=>!b.disabled&&b.dataset.state==='closed')?.focus();}
    }else{
     errors++;streak=0;paint(first,'wrong');paint(second,'wrong');checkStats();
     status.textContent='Это не пара. Можно прочитать обе карточки, а когда будете готовы — продолжить.';
     resume.hidden=false;resume.focus();
    }
   }
   cards.forEach((card,i)=>{const b=node('button',undefined,'tm-memory-tile');b.type='button';buttons.push(b);paint(i,'closed');b.onclick=()=>pick(i);board.append(b);});
   checkStats();panel.append(node('p','Запомните карточки и найдите все пары. Без ограничения времени.'),stats,progress,board,status,resume,preview,reset);
   if(focusBoard)buttons[0]?.focus();
  }
  details.addEventListener('toggle',()=>{if(details.open&&!panel.childElementCount)start();});
  return details;
 }
 return {pairs,deck,mount};
})();
