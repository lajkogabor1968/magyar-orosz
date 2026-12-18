/* Shared UI feedback for the B1/B2 dialogue practice; does not grade or store anything. */
(() => {
 'use strict';
 const $=id=>document.getElementById(id);
 function node(tag,text){const el=document.createElement(tag);if(text!==undefined)el.textContent=text;return el}
 function label(ru,hu){
  const block=node('span');block.className='dtm-dialogue-label';
  for(const [lang,text] of [['ru',ru],['hu',hu]]){
   const el=node('span',text);el.lang=lang;el.dataset.uiLang=lang;block.append(el);
  }
  return block;
 }
 function state(btn,tag,ru,hu){
  const badge=label(ru,hu);badge.classList.add('dtm-dialogue-badge');
  btn.classList.add(tag);btn.append(badge);
 }
 function clear(){
  const result=$('dialogueCorrections');result?.replaceChildren();
  $('orderChosen')?.classList.remove('dtm-order-right','dtm-order-wrong');
 }
 function select(root,index){
  [...root.children].forEach((el,i)=>{
   el.classList.toggle('selected',i===index);
   if(el.tagName==='BUTTON')el.setAttribute('aria-pressed',String(i===index));
  });
 }
 function resultMessage(ru,hu){
  $('result').replaceChildren(label(ru,hu));
 }
 const grammarRu={
  B1:[
   'После условия ha … lenne результат выражается условным наклонением: vállalnék — «я бы взял(а) на себя».',
   'В конструкции szeretném, ha пожелание передаётся условным наклонением: megbeszélnénk — «мы бы обсудили».',
   'Várható означает «ожидается»; mikorra várható a megoldás? — «когда можно ожидать решения?».',
   'Суффикс -hat / -het обозначает возможность: tovább tarthat — «может продлиться дольше».',
   'В результате воображаемого условия используется úsznék — «я бы плавал(а)».',
   'После fontos, hogy речь идёт о желаемом действии; kikapcsoljuk здесь означает «чтобы мы отключали».',
   'Относительное предложение описывает расписание: kezdődik — «начинается».',
   'При простом отрицании отделяем приставку: megírom → nem írom meg.',
   'Még nem означает «ещё не», а kóstoltam в прошедшем времени означает «я пробовал(а)».',
   'Jó lenne, ha вводит пожелание: elmondaná — «высказал(а) бы».'
  ],
  B2:[
   'Условие ha … lenne гипотетично. Egyetértenének — условное наклонение, третье лицо множественного числа: «согласились бы».',
   'Töltenék — первое лицо условного наклонения; здесь «я бы тратил(а) больше времени на дорогу».',
   'Nem feltétlenül значит «не обязательно». Частые публикации сами по себе не подтверждают достоверность.',
   'Feltéve, hogy вводит условие: «при условии, что».',
   'Noha вводит уступку: «хотя». Трудные сцены не отменяют общего впечатления.',
   'После Kérem форму tájékoztassanak используют для вежливой просьбы: «прошу сообщить».',
   'Lennének — условная форма множественного числа, согласованная с tapasztalataim: «если бы у меня был положительный опыт».',
   'Ahelyett, hogy вводит отвергнутую альтернативу: «вместо того чтобы переключиться на русский». Здесь подходит условное váltanék.',
   'Az érdekeket — определённое дополнение. С ним употребляется форма védik, а не védenek.',
   'Tudnánk — условная форма первого лица множественного числа: «мы могли бы». После неё стоит инфинитив dönteni.'
  ]
 };
 function practiceMistakes(tasks){
  if(!tasks.length)return null;
  const panel=node('details'),summary=node('summary'),body=node('div');
  panel.id='dialogueRepair';panel.style.margin='1rem 0';
  summary.style.cssText='cursor:pointer;min-height:44px;padding:.65rem 0';
  summary.append(label('Повторить ошибки без баллов · '+tasks.length,'Hibák újrapróbálása pont nélkül · '+tasks.length));
  panel.append(summary,body);
  let index=0;
  function button(ru,hu,act){
   const b=node('button');b.type='button';b.append(label(ru,hu));b.onclick=act;return b;
  }
  function shuffle(items){
   const copy=items.slice();
   for(let i=copy.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[copy[i],copy[j]]=[copy[j],copy[i]];}
   return copy;
  }
  function render(focus){
   const task=tasks[index];
   const title=node('p');title.tabIndex=-1;
   body.replaceChildren(title);
   if(!task){
    title.append(label('✓ Повторение завершено. Первый результат сохранён.','✓ Az ismétlés kész. Az első eredmény megmaradt.'));
    delete body.dataset.item;
    if(focus)title.focus({preventScroll:true});
    return;
   }
   body.dataset.item=task.key;
   title.append(label('Повторение '+(index+1)+' из '+tasks.length,(index+1)+'. ismétlés / '+tasks.length));
   const question=node('p');question.lang='hu';
   if(task.prompt)question.textContent=task.prompt;
   else question.append(label('Соберите предложение из слов.','Állítsd össze a mondatot a szavakból.'));
   const choices=node('div');choices.className='options';
   const report=node('p');report.setAttribute('role','status');
   const next=button('Далее →','Tovább →',()=>{index++;render(true)});
   next.hidden=true;
   body.append(question,choices,report,next);
   const reportText=(ru,hu)=>report.replaceChildren(label(ru,hu));
   const focusChoice=(root,fallback)=> (root.querySelector('button:not(:disabled)')||fallback)?.focus();
   function correct(){
    for(const b of choices.querySelectorAll('button'))b.disabled=true;
    reportText('✓ Верно. Первый результат не изменился.','✓ Helyes. Az első eredmény nem változott.');
    next.hidden=false;
    next.focus();
   }
   if(task.key==='order'){
    const selected=[], assembled=node('p');assembled.lang='hu';assembled.setAttribute('aria-live','polite');
    const words=node('div');words.className='options';
    const undo=button('Убрать последнее слово','Utolsó szó visszavonása',()=>{const last=selected.pop();if(last)last.disabled=false;refresh();last?.focus();});
    const check=button('Проверить порядок','Szórend ellenőrzése',()=>{
     if(selected.length!==task.expected.length)return;
     if(selected.map(b=>b.textContent).join(' ')===task.expected.join(' ')){correct();return;}
     for(const b of selected.splice(0))b.disabled=false;refresh();
     reportText('Пока неверно. Соберите предложение ещё раз.','Még nem helyes. Állítsd össze újra a mondatot.');
     focusChoice(words);
    });
    function refresh(){assembled.textContent=selected.map(b=>b.textContent).join(' ');undo.disabled=!selected.length;check.disabled=selected.length!==task.expected.length;}
    for(const word of shuffle(task.choices)){
     const pick=node('button',word);pick.type='button';pick.lang='hu';
     pick.onclick=()=>{pick.disabled=true;selected.push(pick);refresh();if(!check.disabled)check.focus();else focusChoice(words,undo);};words.append(pick);
    }
    words.dataset.words='';
    choices.append(assembled,words,undo,check);refresh();
   }else{
    for(const i of shuffle(task.choices.map((_,n)=>n))){
     const pick=node('button');pick.type='button';
     if(task.key==='tf')pick.append(label(i===0?'Верно':'Неверно',task.choices[i]));
     else{pick.textContent=task.choices[i];pick.lang='hu';}
     pick.onclick=()=>{
      if(i===task.expected){correct();return;}
      pick.disabled=true;reportText('Пока неверно. Попробуйте ещё раз.','Még nem helyes. Próbáld újra.');
      focusChoice(choices);
     };
     choices.append(pick);
    }
   }
   if(focus)title.focus({preventScroll:true});
  }
  render(false);
  return panel;
 }
 function show({level,index,answers,checks,order,expectedOrder,orderChoices,prompts,explanation,explanationRu,points,mode}){
  const corrections=$('dialogueCorrections'),head=node('h3');
  head.append(label('Разбор заданий','A feladatok javítása'));
  const list=node('ol'),mistakes=[];
  for(const [i,entry] of checks.entries()){
   const [key,expected,opts]=entry;
   const root=i<2?$('questions').querySelectorAll('.options')[i]:$(key==='tf'?'tfChoices':'gapChoices');
   if(!root)continue;
   const picked=answers[key],correct=picked===expected;
   if(!correct&&prompts?.[i])mistakes.push({key,prompt:prompts[i],expected,choices:opts});
   if(root.children[expected])state(root.children[expected],'dtm-answer-right','✓ Верно','✓ Helyes');
   if(!correct&&root.children[picked])state(root.children[picked],'dtm-answer-wrong','✗ Ваш ответ','✗ A válaszod');
   const row=node('li');
   row.append(label(correct?'✓ Верно':'✗ Правильный ответ: ',correct?'✓ Helyes':'✗ Helyes válasz: '));
   if(!correct){
    if(key==='tf')row.append(label(expected===0?'Верно':'Неверно',opts[expected]));
    else {const answer=node('strong',opts[expected]);answer.lang='hu';row.append(answer);}
   }
   list.append(row);
  }
  const rightOrder=order.join(' ')===expectedOrder.join(' ');
  $('orderChosen').classList.add(rightOrder?'dtm-order-right':'dtm-order-wrong');
  for(const button of $('orderChosen').querySelectorAll('button'))button.disabled=true;
  const orderRow=node('li');
  orderRow.append(label(rightOrder?'✓ Порядок слов верный':'✗ Правильный порядок: ',rightOrder?'✓ Helyes szórend':'✗ Helyes sorrend: '));
  if(!rightOrder){
   const sentence=node('strong',expectedOrder.join(' '));sentence.lang='hu';orderRow.append(sentence);
   if(orderChoices?.length>=expectedOrder.length)mistakes.push({key:'order',expected:expectedOrder,choices:orderChoices});
  }
  list.append(orderRow);
  const note=node('p'),ru=explanationRu||grammarRu[level]?.[index];
  if(ru&&explanation)note.append(label('Грамматическая подсказка: '+ru,'Nyelvtani segítség: '+explanation));
  else if(explanation){note.lang='hu';note.textContent=explanation;}
  const self=node('p');self.append(label('Свободный ответ — самопроверка; он не входит в эти 5 баллов.','A szabad válasz önellenőrzésre szolgál, nem része az 5 pontnak.'));
  const repair=practiceMistakes(mistakes);
  corrections.replaceChildren(head,list,note,...(repair?[repair]:[]),self);
  const scope=mode==='listen'?['Аудирование','Hallásértés']:mode==='read'?['Чтение','Olvasás']:['Результат','Eredmény'];
  resultMessage(scope[0]+': '+points+' из 5.',scope[1]+': '+points+' / 5.');
 }
 // A completed dialogue belongs only to the current uninterrupted playback.
 function listeningGate(){
  let generation=0, ready=false;
  function reset(){ready=false;return ++generation}
  function play(lines, options){
   const current=reset();
   let index=0, failed=false;
   const active=()=>current===generation&&!failed;
   function fail(){if(!active())return;failed=true;options.onError()}
   function next(){
    if(!active())return;
    if(index===lines.length){
     if(!index){fail();return}
     ready=true;options.onComplete();return;
    }
    options.onProgress(index+1,lines.length);
    let settled=false;
    const advance=()=>{if(!active()||settled)return;settled=true;index++;next()};
    const error=()=>{if(settled)return;settled=true;fail()};
    try{if(!options.speak(lines[index],advance,error))error()}catch{error()}
   }
   next();
  }
  return {reset,play,ready:()=>ready};
 }
 window.DialoguePracticeUI={label,clear,select,resultMessage,show,listeningGate};
})();
