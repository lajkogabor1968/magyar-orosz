'use strict';
(()=>{
const norm=s=>String(s).normalize('NFC').trim().toLocaleLowerCase('hu-HU');
const senseKey=r=>JSON.stringify([norm(r.hu),String(r.ru).normalize('NFC').trim()]);
function describe(lessons,index,cards,required,verified={},priorCards){
 const exact=Array.isArray(priorCards);
 const prior=new Set(exact?priorCards.map(r=>norm(r.hu)):lessons.slice(0,index).flatMap(l=>(l.words||[]).map(norm)));
 const senses=new Set(exact?priorCards.map(senseKey):[]);
 if(window.TanmuhelyA1SenseHistory)verified=window.TanmuhelyA1SenseHistory(verified);
 const core=cards.slice(0,required),listed=lessons[index]?.words||[];
 const newListed=listed.filter(w=>!prior.has(norm(w))).length;
 const status=core.map(r=>{
  if(verified[senseKey(r)]?.typedVerified===true)return 'verified';
  if(!prior.has(norm(r.hu)))return 'new';
  return exact&&!senses.has(senseKey(r))?'newSense':'earlier';
 });
 const counts=values=>({newCore:values.filter(x=>x==='new').length,newSense:values.filter(x=>x==='newSense').length,earlier:values.filter(x=>x==='earlier').length,verified:values.filter(x=>x==='verified').length});
 const totals=counts(status),blocks=[];
 for(let first=0;first<core.length;first+=5){const last=Math.min(first+5,core.length);blocks.push({first,last,...counts(status.slice(first,last))})}
 return {newListed,highLoad:totals.newCore+totals.newSense>8,core:core.length,optional:Math.max(0,cards.length-core.length),...totals,status,blocks};
}
// Two questions remain mandatory. Prefer an unverified meaning or unfamiliar
// word, then a historically seen word; never disturb saved card indices.
function checkpointTargets(info,first,last){
 const rank={newSense:0,new:1,earlier:2,verified:3};
 const order=[1,3,0,2,4].map(i=>first+i).filter(i=>i<last);
 return order.sort((a,b)=>(rank[info?.status?.[a]]??1)-(rank[info?.status?.[b]]??1)).slice(0,2);
}
window.TanmuhelyA1LoadGuide={describe,checkpointTargets};
})();
