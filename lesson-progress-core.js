/* Shared A1/A2 merge for local backup and authenticated free score synchronization. */
(()=>{'use strict';
const object=v=>!!v&&typeof v==='object'&&!Array.isArray(v);
// Course records are keyed by lesson, not by device. Never overwrite an
// in-flight local attempt with a different device's checkpoint or quiz order.
const routeKey='magyarorosz.lesson-route.v1',gameKey='magyarorosz.lesson-game-best.v1';
const lessonMaps=[
 'magyarorosz.lesson-checkpoint.v1','magyarorosz.lesson-quiz.v1',
 'magyarorosz.lesson-writing.v1','magyarorosz.lesson-spelling-errors.v1',
 'magyarorosz.lesson-reviewed-errors.v1','magyarorosz.mini-compositions.v1',
 'magyarorosz.a1-composition-checklist.v1'
];
const levels=['A1','A2'],stageField={A1:'a1LessonStages',A2:'a2LessonStages'};
const migrationField='migratedFirstUnit20261121';
const lessonId=k=>/^(A1|A2):(?:[0-9]|[1-3][0-9]|4[0-5])$/.test(k);
const lessonNumber=n=>Number.isInteger(n)&&n>=0&&n<46;
const validStep=s=>Number.isInteger(s)&&s>=0&&s<6;
const recordScore=(s,m)=>Number.isInteger(s)&&Number.isInteger(m)&&m>0&&m<=200&&s>=0&&s<=m;
const completionBest=r=>{
 const current=recordScore(r?.score,r?.max)?{score:r.score,max:r.max}:null;
 const stored=recordScore(r?.bestScore,r?.bestMax)?{score:r.bestScore,max:r.bestMax}:null;
 return stored&&(!current||stored.score*current.max>=current.score*stored.max)?stored:current;
};
const attemptCount=r=>Number.isSafeInteger(r?.attempts)&&r.attempts>0?r.attempts:1;
const recordDate=r=>typeof r?.date==='string'&&Number.isFinite(Date.parse(r.date))?Date.parse(r.date):null;
function readMap(raw){if(raw===null)return {};const v=JSON.parse(raw);if(!object(v))throw Error('lesson map');return v}
function hasLevel(route,kind){
 return object(route[kind])||object(route[stageField[kind]])||object(route.guidedPath?.[kind])||
  Object.keys(route.completed||{}).some(k=>lessonId(k)&&k.startsWith(kind+':'));
}
function betterCompletion(local,incoming){
 if(!object(local)||!object(incoming)||!recordScore(local.score,local.max)||!recordScore(incoming.score,incoming.max))return local;
 const d=recordDate(local),n=recordDate(incoming);
 const latest=d!==null&&n!==null&&n>d?incoming:local;
 const a=completionBest(local),b=completionBest(incoming);
 // Preserve a real best-score/denominator pair, never sum attempts from
 // two backups (they may overlap). A tie keeps the receiving device's best.
 const best=b.score*a.max>a.score*b.max?b:a;
 const next={...local,...latest,bestScore:best.score,bestMax:best.max,attempts:Math.max(attemptCount(local),attemptCount(incoming))};
 // Keep legacy records byte-for-byte when no actual improvement occurs.
 if(latest===local&&best.score===a.score&&best.max===a.max&&attemptCount(local)>=attemptCount(incoming))return local;
 return next;
}
function lessonImportPlan(allowed,getLocal=k=>globalThis.localStorage.getItem(k)){
 const entries=new Map(allowed),original=new Map(),output=new Map();
 const readLocal=k=>{if(!original.has(k))original.set(k,getLocal(k));return original.get(k)};
 const routeRaw=readLocal(routeKey);
 let localRoute,sourceRoute;
 try{localRoute=readMap(routeRaw);sourceRoute=readMap(entries.get(routeKey)??null)}catch{
  for(const k of [routeKey,gameKey,...lessonMaps])if(entries.has(k))output.set(k,readLocal(k));
  return {output,guards:[...original].map(([k,old])=>({k,old})),merged:0,conflicts:1};
 }
 const active=new Set();let unsafeLocalMaps=false;
 for(const k of lessonMaps){
  try{for(const id of Object.keys(readMap(readLocal(k))))if(lessonId(id))active.add(id)}
  catch{unsafeLocalMaps=true}
 }
 for(const kind of levels){
  if(lessonNumber(localRoute[kind]?.lessonIndex))active.add(kind+':'+localRoute[kind].lessonIndex);
  for(const n of Object.keys(localRoute[stageField[kind]]||{}))if(lessonId(kind+':'+n))active.add(kind+':'+n);
 }
 const localA1=hasLevel(localRoute,'A1')||[...active].some(k=>k.startsWith('A1:'));
 const sourceA1=hasLevel(sourceRoute,'A1')||[...lessonMaps,gameKey].some(k=>{
  try{return Object.keys(readMap(entries.get(k)??null)).some(id=>lessonId(id)&&id.startsWith('A1:'))}catch{return false}
 });
 // Introductory-unit migration changed old A1 indices. Only merge maps
 // across devices when both use the same numbering scheme.
 const a1Conflict=localA1&&sourceA1&&Boolean(localRoute[migrationField])!==Boolean(sourceRoute[migrationField]);
 const compatible=id=>lessonId(id)&&!(a1Conflict&&id.startsWith('A1:'));
 const nextRoute={...localRoute};let merged=0,conflicts=Number(a1Conflict);
 const set=(k,v)=>{const raw=JSON.stringify(v);if(raw!==readLocal(k))output.set(k,raw)};
 if(entries.has(routeKey)&&(routeRaw!==null||active.size||unsafeLocalMaps)){
  for(const kind of levels){
   if(kind==='A1'&&a1Conflict)continue;
   if(!Object.hasOwn(localRoute,kind)&&object(sourceRoute[kind])&&lessonNumber(sourceRoute[kind].lessonIndex)&&![...active].some(id=>id.startsWith(kind+':'))&&!unsafeLocalMaps){
    nextRoute[kind]=sourceRoute[kind];merged++;
    if(kind==='A1'&&!localA1&&sourceRoute[migrationField]===true)nextRoute[migrationField]=true;
   }
   const field=stageField[kind],old=localRoute[field],incoming=sourceRoute[field];
   if(object(incoming)&&(old===undefined||object(old))){
    const add={...(old||{})};let changed=false;
    for(const [n,stage] of Object.entries(incoming)){
     const id=kind+':'+n;
     if(!compatible(id)||!validStep(stage))continue;
     if(Object.hasOwn(add,n)||active.has(id)||unsafeLocalMaps){if(add[n]!==stage)conflicts++;continue}
     add[n]=stage;changed=true;merged++;
    }
    if(changed)nextRoute[field]=add;
   }
   const gp=sourceRoute.guidedPath?.[kind],oldGP=localRoute.guidedPath;
   if(object(gp)&&Number.isInteger(gp.frontier)&&gp.frontier>=0&&gp.frontier<=46&&
      (oldGP===undefined||object(oldGP))&&!Object.hasOwn(oldGP||{},kind)&&!hasLevel(localRoute,kind)){
    nextRoute.guidedPath={...nextRoute.guidedPath,[kind]:gp};merged++;
   }
  }
  if(object(sourceRoute.completed)&&(localRoute.completed===undefined||object(localRoute.completed))){
   const completed={...(localRoute.completed||{})};let changed=false;
   for(const [id,value] of Object.entries(sourceRoute.completed)){
    if(!compatible(id)||!object(value)||!recordScore(value.score,value.max))continue;
    if(!Object.hasOwn(completed,id)){completed[id]=value;changed=true;merged++;continue}
    const result=betterCompletion(completed[id],value);
    if(result!==completed[id]){completed[id]=result;changed=true;merged++}
   }
   if(changed)nextRoute.completed=completed;
  }
  if(merged){
   // A modern completed-score-only snapshot may have no A1 bookmark.
   if(!localA1&&sourceA1&&sourceRoute[migrationField]===true)nextRoute[migrationField]=true;
   set(routeKey,nextRoute);
  }else output.set(routeKey,routeRaw);
 }
 // An untouched lesson can be restored as a coherent group. For an active
 // local lesson, even a missing local quiz/draft is not evidence that an
 // imported quiz belongs to that attempt. Keep the receiving device intact.
 for(const k of lessonMaps){
  if(!entries.has(k))continue;
  const raw=readLocal(k);let old,incoming;
  try{old=readMap(raw);incoming=readMap(entries.get(k))}catch{continue}
  if(raw===null&&!unsafeLocalMaps&&!a1Conflict&&![...Object.keys(incoming)].some(id=>lessonId(id)&&active.has(id)))continue;
  const next={...old};let changed=false;
  for(const [id,value] of Object.entries(incoming)){
   if(!compatible(id)||unsafeLocalMaps)continue;
   if(active.has(id)||Object.hasOwn(old,id)){if(JSON.stringify(old[id])!==JSON.stringify(value))conflicts++;continue}
   next[id]=value;changed=true;merged++;
  }
  // An absent key must still be handled here when conflicting entries exist.
  output.set(k,changed?JSON.stringify(next):raw);
 }
 if(entries.has(gameKey)&&(readLocal(gameKey)!==null||a1Conflict)){
  const raw=readLocal(gameKey);
  try{
   const next={...readMap(raw)};
   for(const [id,n] of Object.entries(readMap(entries.get(gameKey)))){
    if(!compatible(id)||!Number.isInteger(n)||n<0||n>5)continue;
    if(!Object.hasOwn(next,id)||(Number.isInteger(next[id])&&n>next[id])){next[id]=n;merged++}
   }
   if(JSON.stringify(next)!==JSON.stringify(readMap(raw)))set(gameKey,next);
   else output.set(gameKey,raw);
  }catch{output.set(gameKey,raw)}
 }
 return {output,guards:[...original].map(([k,old])=>({k,old})),merged,conflicts};
}

// Cloud sync is deliberately narrower than a file backup. It contains only
// completed A1/A2 vocabulary quiz metadata, never learner drafts, profile or
// credentials. Old A1 numbering is not eligible for upload.
function scoreProjection(raw){
 const route=readMap(raw),completed={};
 for(const [id,r] of Object.entries(route.completed||{})){
  if(!lessonId(id)||id.startsWith('A1:')&&route[migrationField]!==true||!object(r)||!recordScore(r.score,r.max))continue;
  const best=completionBest(r);
  const errors=Array.isArray(r.errors)?r.errors.filter(v=>typeof v==='string'&&v.length<=120).slice(0,10):[];
  completed[id]={score:r.score,max:r.max,bestScore:best.score,bestMax:best.max,attempts:Math.min(attemptCount(r),1000000),errors};
  if(recordDate(r)!==null)completed[id].date=new Date(recordDate(r)).toISOString();
 }
 return {completed,[migrationField]:true};
}
function syncPlan(source,getLocal){
 const raw=JSON.stringify(source),course=lessonImportPlan([[routeKey,raw]],getLocal);
 const old=getLocal(routeKey);
 const value=course.output.has(routeKey)?course.output.get(routeKey):old===null?raw:old;
 // The file importer uses this same plan; never overwrite active checkpoints.
 return {value,guards:course.guards,merged:course.merged,conflicts:course.conflicts};
}
function joinScores(remote,local){
 const old=JSON.stringify(remote),plan=syncPlan(local,k=>k===routeKey?old:null);
 return scoreProjection(plan.value);
}
globalThis.TanmuhelyLessonProgress=Object.freeze({routeKey,gameKey,lessonMaps:Object.freeze(lessonMaps),lessonImportPlan,scoreProjection,syncPlan,joinScores});
})();
