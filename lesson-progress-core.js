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
// Fixed schema for one explicitly transferred active A1/A2 lesson.
// No arbitrary storage keys, tokens, profile, recordings or Premium records.
function validActiveLesson(v){
 const obj=x=>x!==null&&typeof x==='object'&&!Array.isArray(x);
 const only=(x,keys)=>obj(x)&&Object.keys(x).every(k=>keys.includes(k));
 const int=(x,max)=>Number.isInteger(x)&&x>=0&&x<=max;
 const text=(x,max)=>typeof x==='string'&&x.length<=max;
 const words=(x,max=100)=>Array.isArray(x)&&x.length<=max&&x.every(s=>text(s,240));
 const ints=(x,max=100)=>Array.isArray(x)&&x.length<=max&&x.every(n=>int(n,1000));
 const pair=x=>only(x,['hu','ru'])&&Object.keys(x).length===2&&text(x.hu,240)&&text(x.ru,240);
 const pairs=(x,max)=>Array.isArray(x)&&x.length<=max&&x.every(pair);
 if(!only(v,['version','level','lessonIndex','step','frontier','checkpoint','quiz','writing','spellingErrors','reviewedErrors','checklist'])||
    Object.keys(v).length!==11||v.version!==1||!['A1','A2'].includes(v.level)||!int(v.lessonIndex,45)||!int(v.step,5)||
    !(v.frontier===null||int(v.frontier,46))||new TextEncoder().encode(JSON.stringify(v)).length>32000)return false;
 const c=v.checkpoint;
 if(c!==null){
  if(!only(c,['flipped','written','grammar','dialogue','dialogueUnderstood','sentence','a1CheckedBatches','a2HousingRowsVersion','compositionVerification','spellingDraft','cardResume','cardCheck']))return false;
  for(const k of ['flipped','written','a1CheckedBatches'])if(k in c&&!ints(c[k]))return false;
  for(const k of ['grammar','dialogue','dialogueUnderstood'])if(k in c&&typeof c[k]!=='boolean')return false;
  if('sentence' in c&&!text(c.sentence,4000))return false;
  if('a2HousingRowsVersion' in c&&c.a2HousingRowsVersion!==2)return false;
  if('compositionVerification' in c&&!(only(c.compositionVerification,['version','draft'])&&c.compositionVerification.version===1&&text(c.compositionVerification.draft,4000)))return false;
  if('spellingDraft' in c&&!(only(c.spellingDraft,['hu','ru','value','misses'])&&text(c.spellingDraft.hu,240)&&text(c.spellingDraft.ru,240)&&text(c.spellingDraft.value,1000)&&int(c.spellingDraft.misses,100000)))return false;
  if('cardResume' in c&&!(only(c.cardResume,['hu','ru','revealed'])&&text(c.cardResume.hu,240)&&text(c.cardResume.ru,240)&&typeof c.cardResume.revealed==='boolean'))return false;
  if('cardCheck' in c){const a=c.cardCheck;if(!(v.level==='A1'&&only(a,['version','batch','step','targets','choices','wrong','answered'])&&a.version===1&&int(a.batch,20)&&int(a.step,1)&&pairs(a.targets,2)&&a.targets.length===2&&pairs(a.choices,3)&&a.choices.length>=1&&words(a.wrong,3)&&typeof a.answered==='boolean'))return false;}
 }
 const q=v.quiz;
 if(q!==null){
  if(!only(q,['order','answers','index','done','choices','attemptId'])||!words(q.order,100)||!q.order.length||!words(q.answers,10)||!int(q.index,9)||q.index>=Math.min(10,q.order.length)||
      ![q.index,q.index+1].includes(q.answers.length)||q.done!==false)return false;
  if('attemptId'in q&&!(text(q.attemptId,100)&&/^[a-z0-9-]{10,100}$/i.test(q.attemptId)))return false;
  if('choices'in q&&!(obj(q.choices)&&Object.entries(q.choices).every(([i,a])=>/^\d$/.test(i)&&Array.isArray(a)&&a.length>=1&&a.length<=4&&a.every(p=>Array.isArray(p)&&p.length===2&&p.every(t=>text(t,240))))))return false;
 }
 return (v.writing===null||text(v.writing,4000))&&(v.spellingErrors===null||words(v.spellingErrors))&&(v.reviewedErrors===null||words(v.reviewedErrors))&&(v.checklist===null||v.level==='A1'&&ints(v.checklist,5)&&v.checklist.every(n=>n<5));
}

const activeFields={checkpoint:lessonMaps[0],quiz:lessonMaps[1],writing:lessonMaps[2],spellingErrors:lessonMaps[3],reviewedErrors:lessonMaps[4],checklist:lessonMaps[6]};
function activeProjection(kind,getLocal=k=>globalThis.localStorage.getItem(k)){
 if(!levels.includes(kind))throw Error('level');
 const state=readMap(getLocal(routeKey)),pos=state[kind];
 if(!object(pos)||!lessonNumber(pos.lessonIndex)||!validStep(pos.step))return null;
 if(kind==='A1'&&state[migrationField]!==true)throw Error('legacy numbering');
 const id=kind+':'+pos.lessonIndex,frontier=state.guidedPath?.[kind]?.frontier;
 const draft={version:1,level:kind,lessonIndex:pos.lessonIndex,step:pos.step,frontier:Number.isInteger(frontier)?frontier:null};
 for(const [field,k] of Object.entries(activeFields))draft[field]=readMap(getLocal(k))[id]??null;
 // Completed quizzes are transferred through completed-score sync, not
 // replayed as incomplete work on another device.
 if(draft.quiz?.done===true)return null;
 if(!validActiveLesson(draft))throw Error('unsupported active lesson');
 return draft;
}
// Same directional lesson merger as manual score/backup. Restoring to a
// device with active work on this level is deliberately refused, not merged
// field-by-field between two distinct attempts.
function activeSame(a,b){
 const stable=v=>Array.isArray(v)?v.map(stable):object(v)?Object.fromEntries(Object.keys(v).sort().map(k=>[k,stable(v[k])])):v;
 return JSON.stringify(stable(a))===JSON.stringify(stable(b));
}
function activeRestorePlan(draft,getLocal=k=>globalThis.localStorage.getItem(k),{preserveOtherDrafts=false}={}){
 if(!validActiveLesson(draft))throw Error('invalid active lesson');
 const initial=new Map(),read=k=>{if(!initial.has(k))initial.set(k,getLocal(k));return initial.get(k)};
 const kind=draft.level,id=kind+':'+draft.lessonIndex,raw=read(routeKey),state=readMap(raw);
 const same=()=>{try{return activeSame(activeProjection(kind,read),draft)}catch{return false}};
 if(same())return {changes:[],guards:[...initial].map(([k,old])=>({k,old})),same:true,conflict:false};
 // A previously used device is eligible only when every stored position
 // on this level is provably a completed attempt and the new target has
 // never been started locally. A completed score alone does not prove a
 // later retake or partial lesson is safe to replace.
 const conflict=()=>({changes:[],guards:[],same:false,conflict:true});
 const maps=lessonMaps.map(k=>readMap(read(k))),stages=state[stageField[kind]],guide=state.guidedPath?.[kind],localIds=new Set();
 if((stages!==undefined&&!object(stages))||(state.completed!==undefined&&!object(state.completed))||(state.guidedPath!==undefined&&!object(state.guidedPath))||(guide!==undefined&&(!object(guide)||!Number.isInteger(guide.frontier)||guide.frontier<0||guide.frontier>46)))return conflict();
 if(Object.hasOwn(state,kind)){
  if(!lessonNumber(state[kind]?.lessonIndex)||!validStep(state[kind]?.step))return conflict();
  localIds.add(kind+':'+state[kind].lessonIndex);
 }
 for(const [n,stage] of Object.entries(stages||{})){
  if(!lessonId(kind+':'+n)||!validStep(stage))return conflict();
  localIds.add(kind+':'+n);
 }
 for(const m of maps)for(const key of Object.keys(m))if(key.startsWith(kind+':')){
  if(!lessonId(key))return conflict();
  localIds.add(key);
 }
 const pastOnly=key=>{const r=state.completed?.[key],q=maps[1][key];
  return key!==id&&recordScore(r?.score,r?.max)&&object(q)&&q.done===true;
 };
 // The default remains conservative. An explicitly reviewed separate
 // lesson may be imported into a never-started target while retaining
 // all other attempts, including the previous bookmark as its stage.
 // Never infer that a missing quiz means a partially completed target
 // can be overwritten; the real workbook clears a completed quiz.
 const game=readMap(read(gameKey));
 if(localIds.has(id)||Object.hasOwn(state.completed||{},id)||Object.hasOwn(game,id)||
    (!preserveOtherDrafts&&[...localIds].some(key=>!pastOnly(key)))||
    (kind==='A1'&&hasLevel(state,'A1')&&state[migrationField]!==true))return conflict();
 if(preserveOtherDrafts&&state[kind]&&Object.keys(state[kind]).some(k=>!["lessonIndex","step"].includes(k)))return conflict();
 const used=localIds.size>0||guide!==undefined;
 const incomingRoute={[migrationField]:true,[kind]:{lessonIndex:draft.lessonIndex,step:draft.step},[stageField[kind]]:{[draft.lessonIndex]:draft.step}};
 if(draft.frontier!==null)incomingRoute.guidedPath={[kind]:{frontier:draft.frontier}};
 const entries=[[routeKey,JSON.stringify(incomingRoute)]];
 for(const [field,k] of Object.entries(activeFields))if(draft[field]!==null)entries.push([k,JSON.stringify({[id]:draft[field]})]);
 const plan=lessonImportPlan(entries,read);
 if(plan.conflicts) return {changes:[],guards:[],same:false,conflict:true};
 const changes=[];
 for(const [k,v] of entries){
  let next=plan.output.has(k)?plan.output.get(k):v;
  if(k===routeKey){
   // Completed scores alone are not active work: restore the verified
   // frontier when one exists without changing any saved score.
   const route=readMap(next);
   // Only the bookmark changes on a previously used device. Preserve
   // every historical stage/quiz and never regress its guided frontier.
   if(used){
    const previous=state[kind];
    const nextStages={...route[stageField[kind]],[draft.lessonIndex]:draft.step};
    if(preserveOtherDrafts&&previous&&!Object.hasOwn(nextStages,String(previous.lessonIndex)))nextStages[previous.lessonIndex]=previous.step;
    route[kind]={lessonIndex:draft.lessonIndex,step:draft.step};
    route[stageField[kind]]=nextStages;
   }
   if(draft.frontier!==null){
    const oldFrontier=route.guidedPath?.[kind]?.frontier;
    route.guidedPath={...route.guidedPath,[kind]:{...route.guidedPath?.[kind],frontier:Number.isInteger(oldFrontier)?Math.max(oldFrontier,draft.frontier):draft.frontier}};
   }
   if(route[kind]?.lessonIndex!==draft.lessonIndex||route[kind]?.step!==draft.step)return conflict();
   next=JSON.stringify(route);
  }
  const old=read(k);if(next!==null&&next!==old)changes.push({k,old,v:next});
 }
 // Write the actual work first; only then move the course bookmark.
 changes.sort((a,b)=>Number(a.k===routeKey)-Number(b.k===routeKey));
 return {changes,guards:[...initial].map(([k,old])=>({k,old})),same:false,conflict:false};
}
function activeRestoreApply(plan,storage=globalThis.localStorage){
 if(plan.conflict)return 'conflict';
 if(!plan.guards.every(({k,old})=>storage.getItem(k)===old))return 'changed';
 const done=[];
 try{
  const applied=new Map();
  const unchanged=()=>plan.guards.every(({k,old})=>storage.getItem(k)===(applied.has(k)?applied.get(k):old));
  for(const c of plan.changes){
   if(!unchanged()||storage.getItem(c.k)!==c.old)throw Error('changed');
   storage.setItem(c.k,c.v);done.push(c);applied.set(c.k,c.v);
  }
  if(!unchanged())throw Error('changed');
  return 'ok';
 }catch{
  let partial=false;
  for(const c of done.reverse())try{
   // Never undo a separate tab's newer successful write.
   if(storage.getItem(c.k)!==c.v){partial=true;continue;}
   if(c.old===null)storage.removeItem(c.k);else storage.setItem(c.k,c.old);
  }catch{partial=true;}
  return partial?'partial':'failed';
 }
}
globalThis.TanmuhelyLessonProgress=Object.freeze({routeKey,gameKey,lessonMaps:Object.freeze(lessonMaps),lessonImportPlan,scoreProjection,syncPlan,joinScores,validActiveLesson,activeProjection,activeRestorePlan,activeRestoreApply,activeSame});
})();
