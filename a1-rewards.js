/* A1 progress rewards: only verified correct answers, never clicks or time. */
(function(){
'use strict';
const KEY='magyarorosz.a1-achievements.v1',GOAL_KEY='magyarorosz.a1-answer-goal.v1',GOALS=[5,10,20];
function goal(){try{const n=JSON.parse(localStorage.getItem(GOAL_KEY)||'{}')?.goal;return GOALS.includes(n)?n:10}catch{return 10}}
function setGoal(n){if(!GOALS.includes(n))return false;try{localStorage.setItem(GOAL_KEY,JSON.stringify({goal:n}));window.dispatchEvent?.(new Event('a1rewardchange'));return true}catch{return false}}
const day=(d=new Date())=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
function previous(n){const d=new Date();d.setHours(12,0,0,0);d.setDate(d.getDate()-n);return day(d)}
function read(){try{const a=JSON.parse(localStorage.getItem(KEY)||'{}');return {items:a.items&&typeof a.items==='object'&&!Array.isArray(a.items)?a.items:{},days:a.days&&typeof a.days==='object'&&!Array.isArray(a.days)?a.days:{}}}catch(_){return {items:{},days:{}}}}
function normalize(t){return String(t).normalize('NFC').trim().toLocaleLowerCase('hu-HU').replace(/\s+/g,' ').replace(/[.!?]+$/,'')}
function record(type,item){if(!['word','sentence','grammar','dialog','lesson'].includes(type)||!item)return 0;const id=type+':'+normalize(item),d=day(),a=read();if(!id||id.length>350)return 0;const old=a.items[id];if(old&&old.last===d)return 0;const xp=old?1:5;a.items[id]={last:d,first:old?.first||d};const row=a.days[d]||{count:0,xp:0};a.days[d]={count:(Number(row.count)||0)+1,xp:(Number(row.xp)||0)+xp};try{localStorage.setItem(KEY,JSON.stringify(a));window.dispatchEvent?.(new Event('a1rewardchange'));return xp}catch(_){return 0}}
function summary(){const a=read(),today=a.days[day()]||{count:0,xp:0};const week=Array.from({length:7},(_,i)=>{const date=previous(6-i);return {date,count:a.days[date]?.count||0,xp:a.days[date]?.xp||0}});let streak=0;for(let i=today.count?0:1;i<36600&&a.days[previous(i)]?.count>0;i++)streak++;const total=Object.keys(a.items).length,xp=Object.values(a.days).reduce((s,r)=>s+(Number(r.xp)||0),0);return {today,goal:goal(),week,streak,total,xp,badges:[{name:'Первые шаги',description:'10 разных заданий с верным ответом',earned:total>=10},{name:'Уверенный старт',description:'50 разных заданий с верным ответом',earned:total>=50},{name:'Сто побед',description:'100 разных заданий с верным ответом',earned:total>=100},{name:'Неделя практики',description:'Семь дней подряд с верными ответами',earned:streak>=7}]}}
window.TanmuhelyRewards={record,summary,goal,setGoal};
})();