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
      const vocabularyIds=StudyHabit.due('advanced:'+level+':').filter(id=>StudyHabit.task(id));
      if(vocabularyIds.length){
        count+=vocabularyIds.length;
        const btn=node('button','Повторить выражения '+level+' · '+vocabularyIds.length+' (по 5)');
        btn.onclick=()=>practice(vocabularyIds.slice(0,5),refresh);list.append(btn);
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
          if(Number.isInteger(idx)&&idx>=0&&idx<(level==='A1'?15:(window.CourseRoutes?.names[level]?.length||10)))groups.set(idx,(groups.get(idx)||0)+1);
        }
        groups.forEach((n,idx)=>link(n,level+' · Диалог '+(idx+1),level.toLowerCase()+'.html?lesson='+idx));
      }
    }
    return count;
  }
  // Use only the example actually taught with the card. Do not invent a
  // missing inflection or silently mark a different plausible form wrong.
  function variant(id,task,step){
    if(/^advanced:B[12]:\d+:\d+$/.test(id)){
      if(step>=3&&task.advancedContext){
        const c=task.advancedContext;
        return {...task,...c,choices:[],accept:[c.answer],instruction:'Дополните знакомое выражение в новом контексте.',hint:c.prompt.replace('_____',c.answer)+' — '+c.translation,contextExercise:true};
      }
      if(step>=2&&task.reverseChoices?.length>1)return {...task,prompt:task.answer,answer:task.prompt,choices:task.reverseChoices,instruction:'Вспомните венгерское выражение.'};
      return task;
    }
    if(!/^book:A2:\d+:word:/.test(id)||step<2||!task?.context)return task;
    const {example,translation,words}=task.context;
    const target=String(task.prompt||'').trim();
    if(!target)return task;
    const alternatives=[...new Set((Array.isArray(words)?words:[]).filter(w=>typeof w==='string'&&w.trim()))];
    const reverse={...task,prompt:task.answer,answer:target,choices:[...new Set([target,...alternatives])],
      instruction:'Выберите венгерское слово из изученного урока.',hint:task.hint};
    if(step<3||typeof example!=='string'||typeof translation!=='string'||!translation.trim()){
      return reverse.choices.length>1?reverse:task;
    }
    // A2-only teacher-reviewed inflected forms for the existing late recall.
    const reviewed=window.A2ReviewedSpacedForms?.variant(id,task,step);
    if(reviewed)return reviewed;
    const tokens=[...example.matchAll(/\p{L}+/gu)];
    const matches=tokens.filter(m=>m[0].toLocaleLowerCase('hu-HU')===target.toLocaleLowerCase('hu-HU'));
    if(matches.length!==1)return reverse.choices.length>1?reverse:task;
    const match=matches[0];
    const blank=example.slice(0,match.index)+'_____'+example.slice(match.index+match[0].length);
    return {...task,prompt:blank.trim(),answer:match[0],choices:[],accept:[match[0]],
      instruction:'Восстановите слово из знакомого примера (значение: '+task.answer+').',
      translation,hint:example+' — '+translation,contextExercise:true};
  }
  function practice(ids,refresh){
    const dialog=node('dialog','');
    dialog.id='courseReview';dialog.setAttribute('aria-label','Повторение');
    document.body.append(dialog);
    dialog.onclose=()=>{dialog.remove();refresh();};
    const total=ids.length;
    let position=0;
    function draw(){
      const id=ids.shift(),original=StudyHabit.task(id);
      if(!original){dialog.close();return;}
      const task=variant(id,original,StudyHabit.reviewStep?.(id)||0);
      const quit=node('button','← Назад');quit.onclick=()=>dialog.close();
      const form=node('form',''),report=node('p','');
      report.setAttribute('role','status');
      position++;
      const heading=node('h2',task.prompt);
      if(task.contextExercise)heading.lang='hu';
      dialog.replaceChildren(quit,node('p','Повторение · '+position+' / '+total));
      if(task.instruction)dialog.append(node('p',task.instruction));
      dialog.append(heading);
      if(task.translation)dialog.append(node('p',task.translation));
      dialog.append(form,report);
      const norm=task.normalization==='grammar' ? window.GrammarHabit.normalize : s=>s.trim().normalize('NFC').toLocaleLowerCase('hu-HU');
      let hadError=false;
      const prioritized=/^(book|grammar):A[12]:/.test(id);
      function answer(value,btn){
        if(!value.trim())return;
        const ok=(task.accept||[task.answer]).some(a=>norm(value)===norm(a));
        const advanced=id.startsWith('advanced:'),firstError=!ok&&!hadError;
        if(!ok)hadError=true;
        // A corrected error completes this encounter, not an independent
        // retrieval. Keep it due today and count the first lapse once.
        if(prioritized?firstError||(ok&&!hadError):(!advanced||!ok||!hadError)){
          StudyHabit.answer(id,ok);StudyHabit.practice(id,ok,original);
        }

        if(btn){btn.className=ok?'right':'wrong';btn.disabled=true;}
        report.textContent=ok?'✓ Верно! '+task.answer+' · '+(task.hint||'')+(prioritized&&hadError?' Повторим ещё сегодня: это исправление без новых баллов.':''):'Попробуйте ещё раз. '+(task.hint||'');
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
        if(task.contextExercise){
          const reveal=node('button','Показать образец и повторить позже');reveal.type='button';
          reveal.onclick=()=>{
            if(!prioritized||!hadError)StudyHabit.practice(id,false,original);
            hadError=true;
            report.textContent=task.hint+' · Это повторение без баллов.';
            for(const field of form.elements)field.disabled=true;
            const next=node('button',ids.length?'Дальше →':'Готово');next.onclick=draw;dialog.append(next);next.focus();
          };
          form.append(reveal);
        }
      }
    }
    dialog.showModal();draw();
  }
  return {links,variant};
})();
