/* SM-2 intervals for failed daily mission items, with immediate repair.
 * Source: P. A. Woźniak, Optimization of learning (1990), SuperMemo history.
 * https://www.supermemo.com/en/blog/developing-supermemo
 * Binary evidence only: remembered on a later day = q4, missed = q2.
 */
((host,factory)=>{
 const api=factory();
 if(typeof module!=='undefined'&&module.exports)module.exports=api;
 else host.MissionSpacing=api;
})(typeof globalThis==='undefined'?window:globalThis,()=>{
 'use strict';
 const bounded=(n,min,max,fallback)=>Number.isInteger(n)?Math.min(max,Math.max(min,n)):fallback;
 const earliest=1.3,initial=2.5;
 const EF=(previous,quality)=>Math.max(earliest,Math.round((previous+0.1-(5-quality)*(0.08+(5-quality)*0.02))*100)/100);
 function hydrate(record){
  const legacy=bounded(record.streak,0,4,0);
  return {
   due:record.due,weak:record.weak===true,
   lastError:Number.isSafeInteger(record.lastError)?record.lastError:(record.weak===true?record.due:record.due-1),
   streak:bounded(record.streak,0,100,0),
   interval:bounded(record.interval,0,365,[0,3,7,14,30][legacy]),
   ease:Number.isFinite(record.ease)?Math.min(initial,Math.max(earliest,record.ease)):initial,
   lapses:bounded(record.lapses,0,999,1)
  };
 }
 function miss(old,day){
  const row=old?hydrate(old):{lastError:null,ease:initial,lapses:0};
  const repeated=row.lastError===day;
  return {due:day,weak:true,lastError:day,streak:0,interval:0,
   ease:repeated?row.ease:EF(row.ease,2),lapses:Math.min(999,row.lapses+(repeated?0:1))};
 }
 function recall(old,day){
  const row=hydrate(old);
  if(row.due>day)return row;
  // Immediate repair is useful, but is not evidence of durable recall.
  if(row.lastError===day)return {...row,due:day+1,weak:false,streak:0,interval:0};
  const streak=Math.min(100,row.streak+1);
  const ease=EF(row.ease,4);
  const interval=streak===1?1:streak===2?6:Math.min(365,Math.ceil(Math.max(1,row.interval)*ease));
  return {...row,due:day+interval,weak:false,streak,interval,ease};
 }
 function compare([keyA,a],[keyB,b]){
  return Number(b.weak)-Number(a.weak)||a.due-b.due||b.lapses-a.lapses||keyA.localeCompare(keyB);
 }
 return {hydrate,miss,recall,compare};
});
