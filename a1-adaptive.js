/* Adaptive A1 vocabulary scheduling. Keeps the original trainer storage key. */
(function(){
'use strict';
const KEY='magyarorosz.a1-coverage-trainer.v1',DAY=86400000;
const norm=t=>String(t).normalize('NFC').trim().toLocaleLowerCase('hu-HU').replace(/[.!?]+$/,'');
function read(){try{const x=JSON.parse(localStorage.getItem(KEY)||'{}');if(!x||typeof x!=='object'||Array.isArray(x))return {};if(Object.prototype.hasOwnProperty.call(x,'bátya')&&!Object.prototype.hasOwnProperty.call(x,'báty'))Object.defineProperty(x,'báty',{get:()=>x['bátya'],enumerable:false,configurable:true});return x}catch(_){return {}}}
function clean(r){return {correct:Math.max(0,Number(r?.correct)||0),streak:Math.max(0,Number(r?.streak)||0),wrong:Math.max(0,Number(r?.wrong)||0),due:Number(r?.due)||0,needsReview:r?.needsReview===true||Boolean(r&&Number(r.streak)===0&&(Number(r.correct)>0||Number(r.wrong)>0)),last:Number(r?.last)||0,huRu:Math.max(0,Number(r?.huRu)||0),ruHu:Math.max(0,Number(r?.ruHu)||0)}}
function dailyResult(previous,good,now){
 const d=new Date(now);if(!Number.isFinite(d.getTime()))return previous||{};
 const date=[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
 const days=previous&&typeof previous==='object'&&!Array.isArray(previous)?{...previous}:{};
 const row=days[date]||{},n=v=>Number.isSafeInteger(v)&&v>=0?v:0;
 days[date]={correct:n(row.correct)+Number(good),wrong:n(row.wrong)+Number(!good)};
 return Object.fromEntries(Object.entries(days).filter(([k,v])=>/^\d{4}-\d{2}-\d{2}$/.test(k)&&v&&typeof v==='object').sort(([a],[b])=>a.localeCompare(b)).slice(-21));
}
function save(word,good,direction,now=Date.now()){const data=read(),wordKey=norm(word),k=wordKey==='báty'&&Object.prototype.hasOwnProperty.call(data,'bátya')&&!Object.prototype.propertyIsEnumerable.call(data,'báty')?'bátya':wordKey;if(!k)return false;const old=clean(data[k]);const streak=good?old.streak+1:0;
 data[k]={...old,correct:old.correct+(good?1:0),wrong:old.wrong+(good?0:1),streak,needsReview:!good,last:now,due:now+(good?[1,3,7,14,30][Math.min(4,streak-1)]*DAY:0),huRu:old.huRu+(good&&direction==='hu-ru'?1:0),ruHu:old.ruHu+(good&&direction==='ru-hu'?1:0),daily:dailyResult(data[k]?.daily,!!good,now)};
 try{localStorage.setItem(KEY,JSON.stringify(data));return true}catch(_){return false}}
function miss(word){return save(word,false,null)}
function select(words,data=read(),now=Date.now(),limit=5){const review=[],fresh=[];for(const row of words){const k=norm(row[0]);if(!Object.prototype.hasOwnProperty.call(data,k)){fresh.push(row);continue}const r=clean(data[k]);if(r.due<=now)review.push({row,r})}
 review.sort((a,b)=>Number(b.r.needsReview)-Number(a.r.needsReview)||a.r.due-b.r.due||a.r.last-b.r.last);
 const n=fresh.length?Math.min(review.length,Math.max(1,limit-2)):Math.min(review.length,limit);
 return [...review.slice(0,n).map(x=>x.row),...fresh.slice(0,limit-n),...review.slice(n).map(x=>x.row)].slice(0,limit)}
function direction(word,data=read()){const r=clean(data[norm(word)]);return r.huRu>r.ruHu?'ru-hu':'hu-ru'}
function difficulty(word,data=read()){const r=clean(data[norm(word)]);if(r.needsReview)return 'support';if(r.streak>=3&&r.huRu>0&&r.ruHu>0)return 'challenge';return 'standard'}
function summary(words,data=read(),now=Date.now()){let unseen=0,due=0,weak=0,mastered=0,seen=0;for(const row of words){const k=norm(row[0]),old=data[k];if(!old){unseen++;continue}const r=clean(old);if(r.correct>0||r.wrong>0)seen++;if(r.due<=now)due++;if(r.needsReview)weak++;if(r.streak>=3&&r.huRu>0&&r.ruHu>0)mastered++}return {total:words.length,unseen,due,weak,mastered,seen}}
window.TanmuhelyAdaptive={read,save,miss,select,direction,difficulty,summary,norm};
})();