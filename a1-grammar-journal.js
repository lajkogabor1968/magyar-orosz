'use strict';
(()=>{
function update(old,good,now){const x=old&&typeof old==='object'?old:{};if(!good)return {...x,errors:(Number.isInteger(x.errors)?x.errors:0)+1,active:true,streak:0,due:now,lastError:now};if(!x.active||x.due>now)return x;const streak=(Number.isInteger(x.streak)?x.streak:0)+1;return {...x,streak,active:streak<2,due:now+86400000,lastSuccess:now}}

const KEY='magyarorosz.a1-grammar-journal.v1';
const bank=()=>window.TanmuhelyA1GrammarBank;
function read(){try{const v=JSON.parse(localStorage.getItem(KEY)||'{}');return v&&typeof v==='object'&&!Array.isArray(v)?v:{}}catch(_){return {}}}
function write(d){try{localStorage.setItem(KEY,JSON.stringify(d));return true}catch(_){return false}}
function capture(id,choice,question){
 if(!/^A1:\d+$/.test(id)||!question||choice===question.ok)return true;
 const d=read(),topic=bank()?.map[id]?.[choice],k=topic||('question:'+id);
 const item=update(d[k],false,Date.now());
 if(!topic){item.question={q:question.q,a:question.a.slice(),ok:question.ok,why:question.why};item.lesson=id}
 d[k]=item;return write(d)
}
function review(k,good){const d=read();if(!d[k]&&!bank()?.topics[k])return false;window.StudyHabit?.answer("A1:grammar:"+k,good);const now=Date.now();d[k]=update(d[k],good,now);if(good)d[k]={...d[k],lastVerifiedAt:now};return write(d)}
window.TanmuhelyA1GrammarJournal={read,capture,review,update};
})();
