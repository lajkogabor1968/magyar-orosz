"use strict";
const {readFileSync}=require("node:fs"),{runInNewContext}=require("node:vm"),{test}=require("node:test"),assert=require("node:assert/strict");
const source=readFileSync("study-habit.js","utf8");
const storeKey="tm:habit:1:guest",ms=86400000;
function setup(initial={}){
 let now=Date.UTC(2027,0,2,12);
 class Clock extends Date{constructor(...a){super(...(a.length?a:[now]));}static now(){return now;}}
 const storage=new Map([[storeKey,JSON.stringify({goal:5,days:{},review:initial})]]);
 const context={window:{frameElement:null,addEventListener(){}},document:{hidden:false,addEventListener(){}},localStorage:{getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v)},Date:Clock,setInterval(){}};
 runInNewContext(source,context);const habit=context.window.StudyHabit;
 const day=()=>{const d=new Date(now);return Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/ms;};
 return {habit,day,advance:n=>now+=n*ms,state:()=>JSON.parse(storage.get(storeKey)),storage};
}
const task={prompt:"telefon",answer:"телефон",choices:["телефон","такси"],hint:"Ez egy telefon.",context:{example:"Ez egy telefon.",translation:"Это телефон.",words:["telefon","taxi"]}};
test("real StudyHabit: A1 and A2 existing intervals, repeated failure, no early advancement or context loss",()=>{
 for(const level of ["A1","A2"]){
  const id="book:"+level+":0:word:telefon",s=setup(),h=s.habit;
  h.practice(id,false,task);h.practice(id,false,task);
  let r=s.state().review[id];assert.equal(r.step,0);assert.equal(r.due,s.day());assert.equal(r.lapses,2);
  h.practice(id,true,task);r=s.state().review[id];assert.equal(r.step,1);assert.equal(r.due,s.day()+1);
  h.practice(id,true,task);assert.equal(s.state().review[id].step,1,"early repeat cannot postpone");
  for(const [delta,step,interval] of [[1,2,3],[3,3,7],[7,4,21]]){
   s.advance(delta);assert(h.due("book:"+level+":").includes(id));h.practice(id,true,task);r=s.state().review[id];assert.equal(r.step,step);assert.equal(r.due,s.day()+interval);assert.equal(r.lapses,2);assert.deepEqual(r.task,task);
  }
  s.advance(21);h.practice(id,false,task);r=s.state().review[id];assert.equal(r.step,0);assert.equal(r.due,s.day());assert.equal(r.lapses,3);
  assert.equal(s.storage.size,1,"one existing journal, no parallel SRS");
 }
});
test("due priority: true overdue first, equal due date repeated lapses first, legacy preserved",()=>{
 const s=setup(),h=s.habit;
 const low="book:A2:0:word:low",high="book:A2:0:word:high",past="book:A2:0:word:past";
 h.practice(low,false,task);h.practice(high,false,task);h.practice(high,false,task);h.practice(high,false,task);
 h.practice(past,false,task);
 const state=s.state();state.review[past].due=s.day()-1;state.review[past].lapses=0;
 const legacy="book:A2:0:word:legacy";state.review[legacy]={step:2,due:s.day(),task};
 s.storage.set(storeKey,JSON.stringify(state));
 assert.deepEqual(Array.from(h.due("book:A2:")),[past,high,low,legacy]);
 h.practice(legacy,true,task);assert.equal(s.state().review[legacy].step,3);assert.equal(s.state().review[legacy].lapses,undefined);
 h.practice(legacy,false,task);assert.equal(s.state().review[legacy].lapses,1);
 const gram="grammar:A1:case:0";h.practice(gram,false,task);h.practice(gram,false,task);assert.equal(s.state().review[gram].lapses,2);
});
test("advanced, B1/B2 and other journals retain old behavior; invalid lapse metadata sanitized",()=>{
 const s=setup(),h=s.habit;
 const b1="book:B1:0:word:x",b2="grammar:B2:x",advanced="advanced:B1:0:0",other="clinic:test";
 for(const id of [b1,b2,advanced,other]){h.practice(id,false,task);h.practice(id,false,task);assert.equal(s.state().review[id].lapses,undefined);h.practice(id,true,task);assert.equal(s.state().review[id].step,1);}
 const one="book:B1:0:word:1",two="book:B1:0:word:2";h.practice(one,false,task);h.practice(two,false,task);h.practice(two,false,task);assert.deepEqual(Array.from(h.due("book:B1:")),[one,two]);
 const invalid="book:A1:0:word:invalid",state=s.state();state.review[invalid]={step:0,due:s.day(),task,lapses:-9};s.storage.set(storeKey,JSON.stringify(state));
 h.practice(invalid,false,task);assert.equal(s.state().review[invalid].lapses,1);
});
