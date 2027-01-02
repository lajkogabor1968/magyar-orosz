"use strict";
const {readFileSync}=require("node:fs"),{join}=require("node:path"),{stripTypeScriptTypes}=require("node:module"),{runInNewContext}=require("node:vm"),{randomUUID}=require("node:crypto");
const {test}=require("node:test"),assert=require("node:assert/strict");
const file=p=>readFileSync(join(__dirname,"../"+p),"utf8");
const {PGlite}=require(process.env.PGLITE_MODULE||"@electric-sql/pglite");
const user="aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa",other="bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb";
const origin="https://course.example.test",root="https://db.example.test";
const monthly="pri_"+"a".repeat(26),yearly="pri_"+"b".repeat(26);
const response=(data,status=200)=>new Response(JSON.stringify(data),{status});
const snap={migratedFirstUnit20261121:true,completed:{"A1:0":{score:8,max:10,bestScore:9,bestMax:10,errors:["telefon"],attempts:2,date:"2027-01-02T08:00:00.000Z"}}};
const draft=(level="A2")=>({version:1,level,lessonIndex:2,step:3,frontier:2,checkpoint:{flipped:[0,1,2],written:[0],grammar:true,dialogue:true,sentence:"Tanulok.",spellingDraft:{hu:"telefon",ru:"телефон",value:"tel",misses:1},cardResume:{hu:"telefon",ru:"телефон",revealed:false}},quiz:{order:["telefon","metró"],answers:["телефон"],index:1,done:false,choices:{"1":[["metró","метро"],["telefon","телефон"]]},attemptId:"synthetic-id"},writing:"Egy mondat.",spellingErrors:["telefon"],reviewedErrors:[],checklist:null});
test("Actual PostgreSQL: additive active draft CAS shares revision with scores, precise retry, user isolation and deletion",async()=>{
 const pg=new PGlite();
 try{
  await pg.exec("create role anon; create role authenticated; create role service_role bypassrls; create schema auth; create table auth.users(id uuid primary key);");
  await pg.query("insert into auth.users values($1),($2)",[user,other]);
  await pg.exec(file("billing-backend/free-progress-snapshot.sql"));
  await pg.exec(file("billing-backend/free-active-lesson.sql"));
  const write=async(u,expected,op,active)=>(await pg.query("select public.tm_put_free_progress_active($1,$2,$3,$4) as result",[u,expected,op,active===null?null:JSON.stringify(active)])).rows[0].result;
  const score=async(u,expected,op,snapshot=snap)=>(await pg.query("select public.tm_put_free_progress_snapshot($1,$2,$3,$4) as result",[u,expected,op,JSON.stringify(snapshot)])).rows[0].result;
  await pg.exec("set role service_role");
  const op=randomUUID(),first=await score(user,null,op);assert.equal(first.revision,op);
  const two=randomUUID(),saved=await write(user,op,two,draft());assert.equal(saved.revision,two);assert.deepEqual(saved.active,draft());
  assert.deepEqual(await write(user,op,two,draft()),saved);assert.equal(await write(user,op,two,draft("A1")),null);
  assert.equal(await write(user,op,randomUUID(),draft()),null);
  assert.equal(await score(user,op,randomUUID()),null,"stale score write cannot race newer active draft");
  const three=randomUUID();assert.equal((await score(user,two,three)).revision,three);
  const row=(await pg.query("select revision,snapshot,active_lesson from public.tm_free_progress_snapshot where user_id=$1",[user])).rows[0];
  assert.deepEqual(row.snapshot,snap);assert.deepEqual(row.active_lesson,draft(),"normal score transfer never deletes active");
  assert.equal(await write(other,three,randomUUID(),draft()),null);
  const o=await write(other,null,randomUUID(),draft("A1"));assert.equal(o.active.level,"A1");
  const four=randomUUID();assert.deepEqual(await write(user,three,four,null),{revision:four,active:null});assert.deepEqual(await write(user,three,four,null),{revision:four,active:null});
  assert.deepEqual((await pg.query("select snapshot from public.tm_free_progress_snapshot where user_id=$1",[user])).rows[0].snapshot,snap);
  await pg.exec("reset role");
  for(const role of ["anon","authenticated"]){await pg.exec("set role "+role);await assert.rejects(write(user,four,randomUUID(),draft()),/permission denied/);await assert.rejects(pg.query("select active_lesson from public.tm_free_progress_snapshot"),/permission denied/);await pg.exec("reset role");}
  await pg.query("delete from auth.users where id=$1",[other]);assert.equal((await pg.query("select * from public.tm_free_progress_snapshot where user_id=$1",[other])).rows.length,0);
 }finally{await pg.close();}
});
test("Actual Edge handler: explicit consent, bounded selected draft, normal score reads exclude private text, same user CAS",async()=>{
 let handler,confirmed=true,who=user,rpc=0;const data=new Map();
 const env={SUPABASE_URL:root,SUPABASE_SERVICE_ROLE_KEY:"test-db",SUPABASE_ANON_KEY:"test-public",PADDLE_SANDBOX_API_KEY:"test-key",PADDLE_SANDBOX_WEBHOOK_SECRET:"test-secret",TANMUHELY_ORIGIN:origin,PADDLE_SANDBOX_MONTHLY_PRICE:monthly,PADDLE_SANDBOX_YEARLY_PRICE:yearly};
 const mock=async(input,init={})=>{
  const u=new URL(input);assert.equal(u.origin,root);
  if(u.pathname==="/auth/v1/user")return response({id:who,email_confirmed_at:confirmed?"2026-01-01":null});
  if(u.pathname==="/rest/v1/tm_free_progress_snapshot"){assert.equal(u.searchParams.get("user_id"),"eq."+who);const r=data.get(who);if(!r)return response([]);const keys=u.searchParams.get("select").split(",");return response([Object.fromEntries(keys.map(k=>[k,r[k]]))]);}
  if(u.pathname==="/rest/v1/rpc/tm_put_free_progress_active"){rpc++;const p=JSON.parse(init.body);assert.equal(p.p_user,who);const old=data.get(who)||null;if((old?.revision??null)!==p.p_expected)return response(null);const next={revision:p.p_operation,snapshot:old?.snapshot||snap,active_lesson:p.p_active};data.set(who,next);return response({revision:next.revision,active:next.active_lesson});}
  throw Error("Unexpected "+u);
 };
 runInNewContext(stripTypeScriptTypes(file("billing-backend/index.ts")),{Deno:{env:{get:k=>env[k]},serve:f=>handler=f},fetch:mock,Request,Response,URL,crypto,TextEncoder,Date,console});
 const send=b=>handler(new Request(root+"/functions/v1/tanmuhely-billing",{method:"POST",headers:{Origin:origin,Authorization:"Bearer mock","Content-Type":"application/json"},body:JSON.stringify(b)}));
 const b={action:"free-active-write",expected:null,operation:randomUUID(),consent:true,active:draft()};
 confirmed=false;assert.equal((await send(b)).status,401);confirmed=true;
 for(const invalid of [{...b,consent:false},{...b,active:{...draft(),token:"secret"}},{...b,active:{...draft(),level:"B1"}},{...b,active:{...draft(),writing:"x".repeat(4001)}},{...b,active:{...draft(),checkpoint:{...draft().checkpoint,auth:"secret"}}},{...b,active:{...draft(),quiz:{...draft().quiz,index:9}}}])assert.equal((await send(invalid)).status,400);
 assert.equal(rpc,0);assert.equal((await send(b)).status,200);assert.equal(rpc,1);
 const scoreRead=await (await send({action:"free-progress-read"})).json();assert.deepEqual(Object.keys(scoreRead.progress).sort(),["revision","snapshot"]);
 assert.deepEqual((await (await send({action:"free-active-read"})).json()).progress,{revision:b.operation,active:draft()});
 assert.equal((await send({...b,operation:randomUUID()})).status,409);
 who=other;assert.equal((await (await send({action:"free-active-read"})).json()).progress,null);
 assert.equal((await send({...b,expected:b.operation,operation:randomUUID()})).status,409);
 who=user;const del=await send({...b,expected:b.operation,operation:randomUUID(),active:null});assert.equal(del.status,200);assert.equal(data.get(user).active_lesson,null);
});
test("Shared lesson core: exact active projection, clean-level restore, strict conflict and rollback",()=>{
 const ctx={TextEncoder};runInNewContext(file("lesson-progress-core.js"),ctx);const c=ctx.TanmuhelyLessonProgress;
 const route=c.routeKey,keys=c.lessonMaps,id="A2:2",data=draft();
 const local=new Map([[route,JSON.stringify({migratedFirstUnit20261121:true,A2:{lessonIndex:2,step:3},guidedPath:{A2:{frontier:2}},completed:{...snap.completed,"B1:0":{score:8,max:8}}})],[keys[0],JSON.stringify({[id]:data.checkpoint,"A1:1":{sentence:"privateOther"}})],[keys[1],JSON.stringify({[id]:data.quiz})],[keys[2],JSON.stringify({[id]:data.writing})],[keys[3],JSON.stringify({[id]:data.spellingErrors})],[keys[4],JSON.stringify({[id]:data.reviewedErrors})],["privateToken","SECRET"]]);
 const get=k=>local.get(k)??null;const projected=c.activeProjection("A2",get);assert(c.activeSame(projected,data));assert(!JSON.stringify(projected).includes("privateOther")&&!JSON.stringify(projected).includes("SECRET"));
 const recv=new Map([[route,JSON.stringify({migratedFirstUnit20261121:true,completed:snap.completed,A1:{lessonIndex:1,step:2}})],[keys[0],JSON.stringify({"A1:1":{sentence:"local"}})]]);
 const storage={getItem:k=>recv.get(k)??null,setItem:(k,v)=>recv.set(k,v),removeItem:k=>recv.delete(k)};
 const plan=c.activeRestorePlan(projected,storage.getItem);assert(!plan.conflict);assert.equal(plan.changes.at(-1).k,route);
 assert.equal(c.activeRestoreApply(plan,storage),"ok");assert(c.activeSame(c.activeProjection("A2",storage.getItem),data));assert.equal(JSON.parse(recv.get(route)).completed["A1:0"].bestScore,9);
 assert.equal(JSON.parse(recv.get(keys[0]))["A1:1"].sentence,"local");assert(c.activeRestorePlan(projected,storage.getItem).same);
 const remoteDifferent={...data,step:4};assert(c.activeRestorePlan(remoteDifferent,storage.getItem).conflict);
 const scoreOnly=new Map([[route,JSON.stringify({migratedFirstUnit20261121:true,completed:{"A2:0":{score:5,max:6,bestScore:6,bestMax:6}}})]]);
 const scoreDevice={getItem:k=>scoreOnly.get(k)??null,setItem:(k,v)=>scoreOnly.set(k,v),removeItem:k=>scoreOnly.delete(k)};
 assert.equal(c.activeRestoreApply(c.activeRestorePlan(projected,scoreDevice.getItem),scoreDevice),"ok");
 assert.equal(JSON.parse(scoreOnly.get(route)).completed["A2:0"].bestScore,6);assert(c.activeSame(c.activeProjection("A2",scoreDevice.getItem),projected));
 assert(!c.validActiveLesson({...data,quiz:{...data.quiz,done:true}}),"completed quiz must not be replayed as active");
 const fresh=new Map(),receiver={getItem:k=>fresh.get(k)??null,setItem:(k,v)=>{if(k===route)throw Error("quota");fresh.set(k,v);},removeItem:k=>fresh.delete(k)};
 const p=c.activeRestorePlan(projected,receiver.getItem);assert.equal(c.activeRestoreApply(p,receiver),"failed");assert.equal(fresh.size,0);
 fresh.set(keys[0],JSON.stringify({"A1:1":{sentence:"changed after preview"}}));assert.equal(c.activeRestoreApply(p,receiver),"changed");
});

test("Previously used receiving device: transfer only to a never-started lesson after verified completed history",()=>{
 const ctx={TextEncoder};runInNewContext(file("lesson-progress-core.js"),ctx);const c=ctx.TanmuhelyLessonProgress;
 const route=c.routeKey,keys=c.lessonMaps;
 for(const level of ["A1","A2"]){
  const incoming=draft(level),prior=level+":0",target=level+":2",stage=level.toLowerCase()+"LessonStages";
  const history={migratedFirstUnit20261121:true,[level]:{lessonIndex:0,step:5},[stage]:{0:5},guidedPath:{[level]:{frontier:4}},completed:{[prior]:{score:5,max:6,bestScore:6,bestMax:6,attempts:2}}};
  const oldQuiz={done:true,order:["telefon"],answers:["телефон"],index:0};
  const receiver=new Map([[route,JSON.stringify(history)],[keys[0],JSON.stringify({[prior]:{sentence:"completed prior"}})],[keys[1],JSON.stringify({[prior]:oldQuiz})],[keys[2],JSON.stringify({[prior]:"old text"})]]);
  const dev={getItem:k=>receiver.get(k)??null,setItem:(k,v)=>receiver.set(k,v),removeItem:k=>receiver.delete(k)};
  const original=new Map(receiver),plan=c.activeRestorePlan(incoming,dev.getItem);assert(!plan.conflict,level);
  assert.equal(c.activeRestoreApply(plan,dev),"ok");
  const restored=JSON.parse(receiver.get(route));
  assert.deepEqual(restored.completed,history.completed);
  assert.deepEqual(restored[level],{lessonIndex:2,step:3});
  assert.equal(restored[stage][0],5);assert.equal(restored[stage][2],3);assert.equal(restored.guidedPath[level].frontier,4);
  assert.equal(JSON.parse(receiver.get(keys[2]))[prior],"old text");assert.equal(JSON.parse(receiver.get(keys[2]))[target],incoming.writing);
  assert.deepEqual(JSON.parse(receiver.get(keys[1]))[prior],oldQuiz);
  assert(c.activeSame(c.activeProjection(level,dev.getItem),{...incoming,frontier:4}));
  // A prior score is not enough if a retake has begun, the target was
  // already started, the quiz is absent, or numbering is incompatible.
  for(const kind of ["retake","target","missing","legacy"]){
   receiver.clear();for(const [k,v] of original)receiver.set(k,v);
   if(kind==="retake")receiver.set(keys[1],JSON.stringify({[prior]:{...oldQuiz,done:false}}));
   if(kind==="target")receiver.set(keys[0],JSON.stringify({[prior]:{},[target]:{sentence:"private newer draft"}}));
   if(kind==="missing")receiver.delete(keys[1]);
   if(kind==="legacy"){if(level!=="A1")continue;receiver.set(route,JSON.stringify({...history,migratedFirstUnit20261121:false}));}
   assert(c.activeRestorePlan(incoming,dev.getItem).conflict,level+":"+kind);
  }
 }
});

test("Explicit separate never-started lesson import preserves unfinished bookmark, attempts, score and other local maps",()=>{
 const ctx={TextEncoder};runInNewContext(file("lesson-progress-core.js"),ctx);const c=ctx.TanmuhelyLessonProgress;
 const route=c.routeKey,keys=c.lessonMaps;
 for(const level of ["A1","A2"]){
  const incoming=draft(level),prior=level+":0",target=level+":2",stage=level.toLowerCase()+"LessonStages";
  const history={migratedFirstUnit20261121:true,[level]:{lessonIndex:0,step:3},guidedPath:{[level]:{frontier:4}},completed:{[level+":1"]:{score:5,max:6,bestScore:6,bestMax:6,attempts:2,completionAttemptId:"prior-done"}}};
  const oldQuiz={done:false,order:["telefon"],answers:[],index:0};
  const initial=new Map([[route,JSON.stringify(history)],[keys[0],JSON.stringify({[prior]:{sentence:"local draft"}})],[keys[1],JSON.stringify({[prior]:oldQuiz})],[keys[2],JSON.stringify({[prior]:"old text"})],[c.gameKey,JSON.stringify({[prior]:4})]]);
  const receiver=new Map(initial),dev={getItem:k=>receiver.get(k)??null,setItem:(k,v)=>receiver.set(k,v),removeItem:k=>receiver.delete(k)};
  assert(c.activeRestorePlan(incoming,dev.getItem).conflict,"automatic remains conservative");
  const plan=c.activeRestorePlan(incoming,dev.getItem,{preserveOtherDrafts:true});assert(!plan.conflict,level);
  receiver.set(keys[2],JSON.stringify({[prior]:"newer local text"}));assert.equal(c.activeRestoreApply(plan,dev),"changed");
  receiver.set(keys[2],initial.get(keys[2]));assert.equal(c.activeRestoreApply(plan,dev),"ok");
  const result=JSON.parse(receiver.get(route));assert.deepEqual(result.completed,history.completed);
  assert.deepEqual(result[level],{lessonIndex:2,step:3});
  assert.equal(result[stage][0],3);assert.equal(result[stage][2],3);assert.equal(result.guidedPath[level].frontier,4);
  assert.equal(JSON.parse(receiver.get(keys[0]))[prior].sentence,"local draft");assert.deepEqual(JSON.parse(receiver.get(keys[1]))[prior],oldQuiz);assert.equal(JSON.parse(receiver.get(keys[2]))[prior],"old text");assert.equal(JSON.parse(receiver.get(c.gameKey))[prior],4);
  assert(c.activeSame(c.activeProjection(level,dev.getItem),{...incoming,frontier:4}));
  // A started target, previous score or optional game may not be replaced,
  // even with the separate-lesson consent.
  for(const kind of ["checkpoint","score","game","stage","legacy"]){
   receiver.clear();for(const [k,v] of initial)receiver.set(k,v);
   if(kind==="checkpoint")receiver.set(keys[0],JSON.stringify({[prior]:{},[target]:{sentence:"existing target"}}));
   if(kind==="score")receiver.set(route,JSON.stringify({...history,completed:{...history.completed,[target]:{score:3,max:5}}}));
   if(kind==="game")receiver.set(c.gameKey,JSON.stringify({[target]:5}));
   if(kind==="stage")receiver.set(route,JSON.stringify({...history,[stage]:{2:0}}));
   if(kind==="legacy"){if(level!=="A1")continue;receiver.set(route,JSON.stringify({...history,migratedFirstUnit20261121:false}));}
   assert(c.activeRestorePlan(incoming,dev.getItem,{preserveOtherDrafts:true}).conflict,kind);
  }
 }
});
