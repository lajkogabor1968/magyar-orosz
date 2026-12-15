(() => {
 'use strict';
 const steps=['Познакомьтесь с материалом','Потренируйтесь','Проверьте себя'];
 const huSteps=['Ismerd meg a tananyagot','Gyakorolj','Ellenőrizd magad'];
 const make=(tag,text,lang)=>{const n=document.createElement(tag);if(text)n.textContent=text;if(lang)n.lang=lang;return n;};
 const text=(node,value)=>{if(node.textContent!==value)node.textContent=value;};
 function mount(anchor,get){
  if(!anchor||typeof get!=='function')return ()=>{};
  const box=make('details','','ru');box.className='anna-lesson-guide';
  box.style.cssText='max-width:100%;margin:.65rem 0;padding:.3rem .65rem;border:1px solid currentColor;border-radius:.65rem;overflow-wrap:anywhere';
  const ask=make('summary','Анна, что дальше?');
  ask.style.cssText='cursor:pointer;min-height:44px;align-content:center;font-weight:650';
  const pos=make('p'), list=make('ol'), next=make('p');
  list.style.cssText='list-style:none;padding-inline-start:0';
  next.setAttribute('aria-live','polite');
  const marks=steps.map((s,i)=>make('li','Шаг '+(i+1)+'. '+s));list.append(...marks);
  const optional=make('p','Это подсказка. Можно продолжить в своём порядке.');
  const hungarian=make('details','','hu'), huTitle=make('summary','Magyarul'), huList=make('ol'), recommendation=make('p');
  huList.append(...huSteps.map(s=>make('li',s))); hungarian.append(huTitle,huList,recommendation,make('p','Ez csak javaslat, nem kötelező követni.'));
  box.append(ask,pos,list,next,optional,hungarian);anchor.after(box);
  function refresh(){
   if(!box.open)return;
   const state=get();
   if(!state)return;
   text(pos,state.where);
   marks.forEach((item,i)=>{if(i===state.phase){item.setAttribute('aria-current','step');item.style.fontWeight='700';}else{item.removeAttribute('aria-current');item.style.fontWeight='';}});
   text(next,state.ru);text(recommendation,state.hu);
  }
  box.addEventListener('toggle',refresh);
  return refresh;
 }
 window.AnnaLessonGuide={mount};
})();
