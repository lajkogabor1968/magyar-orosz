'use strict';
// Shared grammar journal adapter. No learner-entered text is stored.
window.GrammarHabit = (function grammarHabit(){
  function normalize(value){return String(value??'').normalize('NFC').trim().toLocaleLowerCase('hu-HU').replace(/[.!?]+$/u,'').replace(/\s+/gu,' ').trim()}
  function record(habit,level,title,index,q,ok,explanation){
    if(!habit)return;
    const id='grammar:'+level+':'+encodeURIComponent(title)+':'+index;
    const accept=q.type==='input'?[...q.accept]:[q.options[q.answer]];
    const task={prompt:q.q+(q.instructionRu?' — '+q.instructionRu:''),answer:accept[0],accept,choices:q.type==='input'?[]:[...q.options],hint:explanation,normalization:'grammar'};
    habit.answer(id,ok);
    habit.practice(id,ok,task);
  }
  return {normalize,record};
})();
