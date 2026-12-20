'use strict';
(()=>{
function describe(lessons,index,cards,required,verified={},priorCards){
 const norm=s=>String(s).normalize('NFC').trim().toLocaleLowerCase('hu-HU');
 const prior=new Set(Array.isArray(priorCards)?priorCards.map(r=>norm(r.hu)):lessons.slice(0,index).flatMap(l=>(l.words||[]).map(norm)));
 if(window.TanmuhelyA1SenseHistory)verified=window.TanmuhelyA1SenseHistory(verified);
 const core=cards.slice(0,required),listed=lessons[index]?.words||[];
 const newListed=listed.filter(w=>!prior.has(norm(w))).length;
 const status=core.map(r=>{
  const key=JSON.stringify([norm(r.hu),String(r.ru).normalize('NFC').trim()]);
  return verified[key]?.typedVerified===true?'verified':prior.has(norm(r.hu))?'earlier':'new';
 });
 return {newListed,highLoad:status.filter(x=>x==='new').length>8,core:core.length,optional:Math.max(0,cards.length-core.length),newCore:status.filter(x=>x==='new').length,earlier:status.filter(x=>x==='earlier').length,verified:status.filter(x=>x==='verified').length,status};
}
window.TanmuhelyA1LoadGuide={describe};
})();
