/* Optional vocabulary practice; enroll only explicitly attempted words. */
window.AdvancedVocabulary=(()=>{
 'use strict';
 function tasks(level,index,words,bridge){
  return words.map(([hu,ru],i)=>{
   const others=words.filter((_,j)=>i!==j);
   const context=bridge?.[0]===hu?{prompt:bridge[1],translation:bridge[2],choices:bridge[3],answer:bridge[3][bridge[4]]}:null;
   return {id:'advanced:'+level+':'+index+':'+i,task:{prompt:hu,answer:ru,choices:[...new Set([ru,...others.map(x=>x[1])])],hint:hu+' — '+ru,reverseChoices:words.map(x=>x[0]),...(context?{advancedContext:context}:{})}};
  });
 }
 function mount(level,index,words,bridge){
  const entries=tasks(level,index,words,bridge),node=(tag,txt)=>{const n=document.createElement(tag);n.textContent=txt;return n};
  const details=node('details',''),summary=node('summary','Закрепить выражения · '+entries.length+' задания');
  summary.style.cssText='cursor:pointer;min-height:44px;padding:.5rem 0;font-weight:650';
  const body=node('div','');details.append(summary,body);let position=0;
  function draw(){
   body.replaceChildren();
   if(position===entries.length){body.append(node('p','✓ Готово! Слова будут возвращаться в разделе «Повторить».'));return;}
   const {id,task}=entries[position];
   body.append(node('p','Словарь · '+(position+1)+' / '+entries.length));
   const question=node('h3',task.prompt);question.lang='hu';body.append(question);
   const group=node('div','');group.className='options';
   const report=node('p','');report.setAttribute('role','status');
   const choices=[...task.choices];for(let i=choices.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[choices[i],choices[j]]=[choices[j],choices[i]];}
   let incorrect=false;
   for(const choice of choices){
    const button=node('button',choice);button.type='button';button.lang='ru';group.append(button);
    button.onclick=()=>{
     const ok=choice===task.answer;
     if(!ok){incorrect=true;window.StudyHabit?.practice(id,false,task,true);window.StudyHabit?.answer(id,false);button.disabled=true;report.textContent='Попробуйте ещё раз. '+task.hint;return;}
     // A corrected error remains due today. It is not counted as independent recall.
     if(!incorrect){window.StudyHabit?.practice(id,true,task,true);window.StudyHabit?.answer(id,true);}
     group.querySelectorAll('button').forEach(b=>b.disabled=true);
     report.textContent='✓ '+task.hint+(incorrect?' · Повторим ещё сегодня.':' · Слово добавлено к повторению.');
     const next=node('button',position===entries.length-1?'Готово':'Далее →');next.type='button';next.onclick=()=>{position++;draw();};body.append(next);next.focus();
    };
   }
   body.append(group,report);
  }
  details.addEventListener('toggle',()=>{if(details.open&&!body.childElementCount)draw();});
  return details;
 }
 return {tasks,mount};
})();
