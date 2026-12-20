/* First-attempt evidence and spaced practice for non-vocabulary skills. */
(function(){
'use strict';
const KEY='magyarorosz.a1-skill-review.v1',DAY=86400000;
const kinds=['build','hunt','fix','dict','dialog','lessonGrammar','reading','listening','basket','city','routine','home','mission'];
const key=(kind,id)=>kind+':'+String(id).normalize('NFC').trim();
function read(){try{const x=JSON.parse(localStorage.getItem(KEY)||'{}');return x&&typeof x==='object'&&!Array.isArray(x)?x:{}}catch(_){return {}}}
function dailyResult(previous,good,now){
 const d=new Date(now);if(!Number.isFinite(d.getTime()))return previous||{};
 const date=[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
 const days=previous&&typeof previous==='object'&&!Array.isArray(previous)?{...previous}:{};
 const row=days[date]||{},n=v=>Number.isSafeInteger(v)&&v>=0?v:0;
 days[date]={correct:n(row.correct)+Number(good),wrong:n(row.wrong)+Number(!good)};
 return Object.fromEntries(Object.entries(days).filter(([k,v])=>/^\d{4}-\d{2}-\d{2}$/.test(k)&&v&&typeof v==='object').sort(([a],[b])=>a.localeCompare(b)).slice(-21));
}
function record(kind,id,correct,now=Date.now()){if(!kinds.includes(kind)||!id||typeof correct!=='boolean')return false;const data=read(),k=key(kind,id),old=data[k]||{},streak=correct?(Number(old.streak)||0)+1:0;data[k]={kind,id:String(id),correct:(Number(old.correct)||0)+Number(correct),wrong:(Number(old.wrong)||0)+Number(!correct),streak,due:now+(correct?[1,3,7,14,30][Math.min(streak-1,4)]*DAY:0),last:now,weak:!correct,daily:dailyResult(old.daily,correct,now)};try{localStorage.setItem(KEY,JSON.stringify(data));return true}catch(_){return false}}
function select(kind,items,idFor,limit=5,data=read(),now=Date.now()){
 const due=[],fresh=[],later=[];for(const item of items){const r=data[key(kind,idFor(item))];if(!r)fresh.push(item);else if(r.due<=now)due.push({item,r});else later.push(item)}
 due.sort((a,b)=>Number(b.r.weak)-Number(a.r.weak)||a.r.due-b.r.due||a.r.last-b.r.last);
 return [...due.map(x=>x.item),...fresh,...later].slice(0,limit);
}
function difficulty(kind,id,data=read()){const r=data[key(kind,id)];if(r?.weak===true)return 'support';if(r?.streak>=3&&r?.correct>=3)return 'challenge';return 'standard'}
function summary(data=read(),now=Date.now()){const result={};for(const kind of kinds)result[kind]={due:0,weak:0};for(const r of Object.values(data)){if(!r||!result[r.kind])continue;if(r.due<=now)result[r.kind].due++;if(r.weak)result[r.kind].weak++}return result}
function next(data=read(),now=Date.now()){const rows=Object.values(data).filter(r=>r&&kinds.includes(r.kind)&&r.due<=now);rows.sort((a,b)=>Number(b.weak)-Number(a.weak)||a.due-b.due||a.last-b.last);return rows[0]||null}
window.TanmuhelySkillReview={read,record,select,difficulty,summary,next};
})();