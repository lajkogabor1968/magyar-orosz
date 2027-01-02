"use strict";
const {readFileSync}=require("node:fs"),{join}=require("node:path"),{stripTypeScriptTypes}=require("node:module"),{runInNewContext}=require("node:vm"),{randomUUID}=require("node:crypto");
const {test}=require("node:test"),assert=require("node:assert/strict");
const file=p=>readFileSync(join(__dirname,"../"+p),"utf8");
const {PGlite}=require(process.env.PGLITE_MODULE||"@electric-sql/pglite");
const user="aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa",other="bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb";
const origin="https://course.example.test",root="https://db.example.test";
const monthly="pri_"+"a".repeat(26),yearly="pri_"+"b".repeat(26);
const response=(data,status=200)=>new Response(JSON.stringify(data),{status});
const snap=(s=8)=>({migratedFirstUnit20261121:true,completed:{"A1:0":{score:s,max:10,bestScore:s,bestMax:10,errors:["telefon"],attempts:1,date:"2027-01-02T08:00:00.000Z"}}});
test("Actual PostgreSQL engine: private free snapshot, CAS and idempotent retry, no role access",async()=>{
 const pg=new PGlite();
 try{
  await pg.exec("create role anon; create role authenticated; create role service_role bypassrls; create schema auth; create table auth.users(id uuid primary key);");
  await pg.query("insert into auth.users values($1),($2)",[user,other]);
  await pg.exec(file("billing-backend/free-progress-snapshot.sql"));
  const write=async(u,expected,op,snapshot=snap())=>(await pg.query("select public.tm_put_free_progress_snapshot($1,$2,$3,$4) as result",[u,expected,op,JSON.stringify(snapshot)])).rows[0].result;
  await pg.exec("set role service_role");
  const op=randomUUID(),first=await write(user,null,op);assert.equal(first.revision,op);
  assert.deepEqual(await write(user,null,op),first);
  assert.equal(await write(user,null,op,snap(9)),null,"operation retry with changed payload rejected");
  assert.equal(await write(user,null,randomUUID()),null);
  const two=randomUUID(),second=await write(user,op,two,snap(9));assert.equal(second.snapshot.completed["A1:0"].score,9);
  assert.equal(await write(user,op,randomUUID()),null);assert.equal(await write(user,null,op),null);
  assert.equal(await write(user,two,randomUUID(),{migratedFirstUnit20261121:true,completed:{}}),null,"cannot omit an existing completion");
  assert.equal(await write(user,two,randomUUID(),snap(8)),null,"cannot reduce existing best");
  const staleDate=snap(9);staleDate.completed["A1:0"].date="2026-01-01T00:00:00.000Z";
  assert.equal(await write(user,two,randomUUID(),staleDate),null,"cannot replace a newer real result with older data");
  const higherAttempts=snap(9);higherAttempts.completed["A1:0"].attempts=4;
  const third=randomUUID();assert.equal((await write(user,two,third,higherAttempts)).revision,third);
  assert.equal(await write(user,third,randomUUID(),snap(9)),null,"cannot reduce attempt count");
  const o=await write(other,null,randomUUID(),snap(4));assert.equal(o.snapshot.completed["A1:0"].score,4);
  assert.equal(await write(other,two,randomUUID()),null,"other account revision must not match");
  await pg.exec("reset role");
  for(const role of ["anon","authenticated"]){
   await pg.exec("set role "+role);await assert.rejects(write(user,two,randomUUID()),/permission denied/);await assert.rejects(pg.query("select * from public.tm_free_progress_snapshot"),/permission denied/);await pg.exec("reset role");
  }
  await pg.query("delete from auth.users where id=$1",[user]);assert.equal((await pg.query("select * from public.tm_free_progress_snapshot where user_id=$1",[user])).rows.length,0);
 }finally{await pg.close();}
});
test("Actual Edge source: verified free account, strict metadata format, separate users, no payment traffic",async()=>{
 const source=stripTypeScriptTypes(file("billing-backend/index.ts"));
 let handler, confirmed=true, who=user, rpc=0;const data=new Map();
 const env={SUPABASE_URL:root,SUPABASE_SERVICE_ROLE_KEY:"test-db",SUPABASE_ANON_KEY:"test-public",PADDLE_SANDBOX_API_KEY:"test-key",PADDLE_SANDBOX_WEBHOOK_SECRET:"test-secret",TANMUHELY_ORIGIN:origin,PADDLE_SANDBOX_MONTHLY_PRICE:monthly,PADDLE_SANDBOX_YEARLY_PRICE:yearly};
 const mock=async(input,init={})=>{
  const u=new URL(input);assert.equal(u.origin,root);
  if(u.pathname==="/auth/v1/user")return response({id:who,email_confirmed_at:confirmed?"2026-01-01":null});
  if(u.pathname==="/rest/v1/tm_free_progress_snapshot"){assert.equal(u.searchParams.get("user_id"),"eq."+who);return response(data.has(who)?[data.get(who)]:[]);}
  if(u.pathname==="/rest/v1/rpc/tm_put_free_progress_snapshot"){
   rpc++;const p=JSON.parse(init.body);assert.equal(p.p_user,who);const old=data.get(who)||null;
   if((old?.revision??null)!==p.p_expected)return response(null);
   const next={revision:p.p_operation,snapshot:p.p_snapshot};data.set(who,next);return response(next);
  }
  throw Error("Unexpected "+u);
 };
 runInNewContext(source,{Deno:{env:{get:k=>env[k]},serve:f=>handler=f},fetch:mock,Request,Response,URL,crypto,TextEncoder,Date,console});
 const send=b=>handler(new Request(root+"/functions/v1/tanmuhely-billing",{method:"POST",headers:{Origin:origin,Authorization:"Bearer mock","Content-Type":"application/json"},body:JSON.stringify(b)}));
 const body={action:"free-progress-write",expected:null,operation:randomUUID(),consent:true,snapshot:snap()};
 confirmed=false;assert.equal((await send(body)).status,401);confirmed=true;
 assert.equal((await send({...body,consent:false})).status,400);
 assert.equal((await send({...body,snapshot:{...snap(),token:"secret"}})).status,400);
 assert.equal((await send({...body,snapshot:{...snap(),completed:{"B1:0":snap().completed["A1:0"]}}})).status,400);
 assert.equal((await send({...body,snapshot:{...snap(),completed:{"A1:0":{...snap().completed["A1:0"],draft:"not allowed"}}}})).status,400);
 assert.equal((await send({...body,snapshot:{...snap(),completed:{"A1:0":{...snap().completed["A1:0"],bestScore:2}}}})).status,400);
 assert.equal(rpc,0);
 assert.equal((await send(body)).status,200);assert.equal(rpc,1);
 assert.equal((await (await send({action:"free-progress-read"})).json()).progress.revision,body.operation);
 assert.equal((await send({...body,operation:randomUUID()})).status,409);
 who=other;assert.equal((await (await send({action:"free-progress-read"})).json()).progress,null);
 assert.equal((await send({...body,expected:body.operation,operation:randomUUID()})).status,409);
 assert.equal((await send({...body,operation:randomUUID(),snapshot:snap(4)})).status,200);
 assert.equal(data.get(user).snapshot.completed["A1:0"].score,8);assert.equal(data.get(other).snapshot.completed["A1:0"].score,4);
});
test("Shared merge: modern score-only import flags numbering, preserves best and excludes legacy/private maps",()=>{
 const ctx={};runInNewContext(file("lesson-progress-core.js"),ctx);const c=ctx.TanmuhelyLessonProgress;
 const raw=JSON.stringify({completed:{"A1:0":{score:3,max:10},"A2:0":{score:4,max:10},"B1:0":{score:9,max:10}},A1:{lessonIndex:0,step:1}});
 const projection=c.scoreProjection(raw);assert.equal(projection.completed["A1:0"],undefined);assert.equal(projection.completed["B1:0"],undefined);assert.equal(projection.completed["A2:0"].score,4);
 const plan=c.syncPlan(snap(),k=>k===c.routeKey?JSON.stringify({completed:{"A2:0":{score:4,max:10}}}):null);
 const merged=JSON.parse(plan.value);assert.equal(merged.migratedFirstUnit20261121,true);assert.equal(merged.completed["A1:0"].score,8);assert.equal(merged.completed["A2:0"].score,4);
 const other=c.joinScores(snap(9),snap(4));assert.equal(other.completed["A1:0"].bestScore,9);
});
