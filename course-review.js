// Merge due items without duplicating the schedules already owned by daily missions.
window.CourseReview = (() => {
  function read(key) {
    try { return JSON.parse(localStorage.getItem(key)) || {}; } catch { return {}; }
  }
  function node(tag,text) {
    const n=document.createElement(tag); n.textContent=text; return n;
  }
  function links(list,refresh) {
    const now=new Date(),day=Date.UTC(now.getFullYear(),now.getMonth(),now.getDate())/86400000;
    let count=0;
    function link(n,label,href) {
      if(!n)return;
      count+=n;
      const a=node('a',label+' · '+n);a.href=href;list.append(a);
    }
    const due=map=>Object.values(map||{}).filter(x=>x&&Number.isFinite(x.due)&&x.due<=day).length;
    link(due(read('magyarorosz.a1-daily-mission.v1').mistakes),'Задание дня A1','a1-mission.html?review=1');
    link(due(read('magyarorosz.a2-daily-mission.v1').mistakes),'Пять минут A2: разобрать ошибки','a1-mission.html?level=A2&review=1');
    link(due(read('magyarorosz.b1-daily-mission.v1').mistakes),'Пять минут B1: разобрать ошибки','a1-mission.html?level=B1&review=1');
    link(due(read('magyarorosz.b2-daily-mission.v1').mistakes),'Пять минут B2: разобрать ошибки','a1-mission.html?level=B2&review=1');
    const trainerLevel=new URLSearchParams(location.search).get('level');
    const trainerSuffix=['A2','B1'].includes(trainerLevel)?'&level='+trainerLevel:'';
    const trainers=[
      ['case-trainer','Место: куда, где, откуда?','helyrag-edzo'],
      ['possessive-trainer','Принадлежность: чей предмет?','birtokos-edzo'],
      ['conjugation-trainer','Спряжение: kérek или kérem?','igeragozas-edzo'],
      ['past-tense-trainer','Прошедшее время: írtál или írtad?','mult-ido-edzo']
    ];
    for(const [key,label,path] of trainers){
      const session=read('magyarorosz.'+key+'.v1');
      if(session.version!==1)continue;
      const n=Object.values(session.errors||{}).filter(x=>Number.isSafeInteger(x)&&x>0).length;
      link(n,label,path+'.html?review=1'+trainerSuffix);
    }
    for(const level of ['A1','A2','B1','B2']){
      link(due(read('napi-hu-v1-'+level).cards),'Повторение ситуаций '+level,'napi-magyar.html?level='+level+'&review=1');
      const ids=StudyHabit.due('book:'+level+':').filter(id=>StudyHabit.task(id));
      if(ids.length){
        count+=ids.length;
        const btn=node('button','Повторить задания '+level+' · '+ids.length+(level==='A2'?' (по 5)':''));
        btn.onclick=()=>practice(level==='A2'?ids.slice(0,5):[...ids],refresh);list.append(btn);
      }
      const grammarIds=StudyHabit.due('grammar:'+level+':').filter(id=>StudyHabit.task(id));
      if(grammarIds.length){
        count+=grammarIds.length;
        const btn=node('button','Повторить грамматику '+level+' · '+grammarIds.length);
        btn.onclick=()=>practice([...grammarIds],refresh);list.append(btn);
      }
      {
        const groups=new Map();
        for(const id of StudyHabit.due('dialogue:'+level+':')){
          const idx=Number(id.split(':')[2]);
          if(Number.isInteger(idx)&&idx>=0&&idx<(level==='A1'?15:10))groups.set(idx,(groups.get(idx)||0)+1);
        }
        groups.forEach((n,idx)=>link(n,level+' · Диалог '+(idx+1),level.toLowerCase()+'.html?lesson='+idx));
      }
    }
    return count;
  }
  function practice(ids,refresh){
    const dialog=node('dialog','');
    dialog.id='courseReview';dialog.setAttribute('aria-label','Повторение');
    document.body.append(dialog);
    dialog.onclose=()=>{dialog.remove();refresh();};
    const total=ids.length;
    let position=0;
    function draw(){
      const id=ids.shift(),task=StudyHabit.task(id);
      if(!task){dialog.close();return;}
      const quit=node('button','← Назад');quit.onclick=()=>dialog.close();
      const form=node('form',''),report=node('p','');
      report.setAttribute('role','status');
      position++;
      dialog.replaceChildren(quit,node('p','Повторение · '+position+' / '+total),node('h2',task.prompt),form,report);
      const norm=task.normalization==='grammar' ? window.GrammarHabit.normalize : s=>s.trim().normalize('NFC').toLocaleLowerCase('hu-HU');
      function answer(value,btn){
        if(!value.trim())return;
        const ok=(task.accept||[task.answer]).some(a=>norm(value)===norm(a));
        StudyHabit.answer(id,ok);StudyHabit.practice(id,ok,task);
        if(btn){btn.className=ok?'right':'wrong';btn.disabled=true;}
        report.textContent=ok?'✓ Верно! '+task.answer+' · '+(task.hint||''):'Попробуйте ещё раз. '+(task.hint||'');
        if(!ok)return;
        for(const field of form.elements)field.disabled=true;
        const next=node('button',ids.length?'Дальше →':'Готово');next.onclick=draw;dialog.append(next);next.focus();
      }
      if(task.choices.length){
        const choices=[...new Set(task.choices)];
        for(let i=choices.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[choices[i],choices[j]]=[choices[j],choices[i]];}
        for(const choice of choices){
          const btn=node('button',choice);btn.type='button';btn.onclick=()=>answer(choice,btn);form.append(btn);
        }
      } else {
        const input=node('input','');input.lang='hu';input.required=true;input.setAttribute('aria-label','Ответ по-венгерски');
        form.append(input,node('button','Проверить'));
        form.onsubmit=e=>{e.preventDefault();answer(input.value);};
      }
    }
    dialog.showModal();draw();
  }
  return {links};
})();
