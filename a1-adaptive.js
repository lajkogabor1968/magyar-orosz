/* Adaptive A1 vocabulary scheduling. Keeps the original trainer storage key. */
(function(){
'use strict';
const KEY='magyarorosz.a1-coverage-trainer.v1',DAY=86400000;
const norm=t=>String(t).normalize('NFC').trim().toLocaleLowerCase('hu-HU').replace(/[.!?]+$/,'');
function read(){try{const x=JSON.parse(localStorage.getItem(KEY)||'{}');return x&&typeof x==='object'&&!Array.isArray(x)?x:{}}catch(_){return {}}}
function clean(r){return {correct:Math.max(0,Number(r?.correct)||0),streak:Math.max(0,Number(r?.streak)||0),wrong:Math.max(0,Number(r?.wrong)||0),due:Number(r?.due)||0,needsReview:r?.needsReview===true||Boolean(r&&Number(r.streak)===0&&(Number(r.correct)>0||Number(r.wrong)>0)),last:Number(r?.last)||0,huRu:Math.max(0,Number(r?.huRu)||0),ruHu:Math.max(0,Number(r?.ruHu)||0)}}
function save(word,good,direction,now=Date.now()){const data=read(),k=norm(word);if(!k)return false;const old=clean(data[k]);const streak=good?old.streak+1:0;
 data[k]={...old,correct:old.correct+(good?1:0),wrong:old.wrong+(good?0:1),streak,needsReview:!good,last:now,due:now+(good?[1,3,7,14,30][Math.min(4,streak-1)]*DAY:0),huRu:old.huRu+(good&&direction==='hu-ru'?1:0),ruHu:old.ruHu+(good&&direction==='ru-hu'?1:0)};
 try{localStorage.setItem(KEY,JSON.stringify(data));return true}catch(_){return false}}
function miss(word){return save(word,false,null)}
function select(words,data=read(),now=Date.now(),limit=5){const review=[],fresh=[];for(const row of words){const k=norm(row[0]);if(!Object.prototype.hasOwnProperty.call(data,k)){fresh.push(row);continue}const r=clean(data[k]);if(r.due<=now)review.push({row,r})}
 review.sort((a,b)=>Number(b.r.needsReview)-Number(a.r.needsReview)||a.r.due-b.r.due||a.r.last-b.r.last);
 const n=fresh.length?Math.min(review.length,Math.max(1,limit-2)):Math.min(review.length,limit);
 return [...review.slice(0,n).map(x=>x.row),...fresh.slice(0,limit-n),...review.slice(n).map(x=>x.row)].slice(0,limit)}
function direction(word,data=read()){const r=clean(data[norm(word)]);return r.huRu>r.ruHu?'ru-hu':'hu-ru'}
function summary(words,data=read(),now=Date.now()){let unseen=0,due=0,weak=0,mastered=0,seen=0;for(const row of words){const k=norm(row[0]),old=data[k];if(!old){unseen++;continue}const r=clean(old);if(r.correct>0||r.wrong>0)seen++;if(r.due<=now)due++;if(r.needsReview)weak++;if(r.streak>=3&&r.huRu>0&&r.ruHu>0)mastered++}return {total:words.length,unseen,due,weak,mastered,seen}}
window.TanmuhelyAdaptive={read,save,miss,select,direction,summary,norm};
})();