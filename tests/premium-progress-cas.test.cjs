"use strict";
const {readFileSync}=require("node:fs"),{join}=require("node:path"),{stripTypeScriptTypes}=require("node:module"),{runInNewContext}=require("node:vm"),{randomUUID}=require("node:crypto");
const {test}=require("node:test"),assert=require("node:assert/strict");
const file=p=>readFileSync(join(__dirname,"../"+p),"utf8");
const {PGlite}=require(process.env.PGLITE_MODULE||"@electric-sql/pglite");
const user="aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa",other="bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb",slug="a2-test";
const oldOp=randomUUID(),origin="https://course.example.test",root="https://db.example.test";
const monthly="pri_"+"a".repeat(26),yearly="pri_"+"b".repeat(26),future=()=>new Date(Date.now()+3600000).toISOString();
const response=(data,status=200)=>new Response(JSON.stringify(data),{status});
test("Actual PostgreSQL engine: migration preserves rows, CAS prevents stale and repeated writes, roles isolated",async()=>{
 const pg=new PGlite();
 try{
  await pg.exec("create role anon; create role authenticated; create role service_role bypassrls; create schema auth; create table auth.users(id uuid primary key); create table public.tm_premium_lesson(slug text primary key);");
  await pg.exec(file("billing-backend/lesson-progress.sql"));
  await pg.query("insert into auth.users values($1),($2)",[user,other]);
  await pg.query("insert into public.tm_premium_lesson values($1)",[slug]);
  await pg.query("select public.tm_save_progress($1,$2,2,2,2)",[user,slug]);
  await pg.exec(file("billing-backend/lesson-progress-cas.sql"));
  const old=(await pg.query("select * from public.tm_lesson_progress where user_id=$1",[user])).rows[0];assert.equal(old.best,2);assert(old.revision);
  const call=async(u,answered,score,expected,op)=>(await pg.query("select public.tm_save_progress_cas($1,$2,2,$3,$4,$5,$6) as result",[u,slug,answered,score,expected,op])).rows[0].result;
  await pg.exec("set role service_role");
  const restart=randomUUID();const r=await call(user,1,0,old.revision,restart);assert.equal(r.best,2);assert.equal(r.score,0);
  assert.deepEqual(await call(user,1,0,old.revision,restart),r);
  assert.equal(await call(user,1,1,old.revision,randomUUID()),null);
  assert.equal(await call(user,1,1,null,randomUUID()),null);
  const finish=randomUUID(),f=await call(user,2,1,restart,finish);assert.equal(f.best,2);assert.equal(f.score,1);
  assert.equal(await call(user,1,0,old.revision,restart),null);
  const o=await call(other,1,1,null,oldOp);assert.equal(o.score,1);assert.equal(o.best,null);
  assert.deepEqual(await call(other,1,1,null,oldOp),o);
  assert.equal(await call(other,2,2,finish,randomUUID()),null);
  await pg.query("select public.tm_save_progress($1,$2,2,1,1)",[user,slug]);
  assert.equal(await call(user,1,1,finish,randomUUID()),null,"legacy write invalidates old CAS revision");
  assert.equal((await pg.query("select best from public.tm_lesson_progress where user_id=$1",[user])).rows[0].best,2);
  await pg.exec("reset role");
  for(const role of ["anon","authenticated"]){
   await pg.exec("set role "+role);
   await assert.rejects(call(user,1,0,finish,randomUUID()),/permission denied/);
   await assert.rejects(pg.query("select * from public.tm_lesson_progress"),/permission denied/);
   await pg.exec("reset role");
  }
 }finally{await pg.close();}
});
test("Actual Edge source: versioned request, idempotency, invalid input, server CAS conflict, unpaid denial",async()=>{
 const source=stripTypeScriptTypes(file("billing-backend/index.ts"));
 let handler, row=null,rpc=0,allow=true,forceRace=false;
 const env={SUPABASE_URL:root,SUPABASE_SERVICE_ROLE_KEY:"test-db",SUPABASE_ANON_KEY:"test-public",PADDLE_SANDBOX_API_KEY:"test-key",PADDLE_SANDBOX_WEBHOOK_SECRET:"test-secret",TANMUHELY_ORIGIN:origin,PADDLE_SANDBOX_MONTHLY_PRICE:monthly,PADDLE_SANDBOX_YEARLY_PRICE:yearly};
 const mock=async(input,init={})=>{
  const u=new URL(input);assert.equal(u.origin,root);
  if(u.pathname==="/auth/v1/user")return response({id:user,email_confirmed_at:"2026-01-01"});
  if(u.pathname==="/rest/v1/tm_subscription")return response(allow?[{status:"active",review_hold:false,price_id:monthly,paid_until:future()}]:[]);
  if(u.pathname==="/rest/v1/tm_premium_lesson")return response([{title:"Test",content:JSON.stringify({format:"dialog1",lines:[["a","b"]],quiz:[["q",["a","b"],0,0],["q2",["c","d"],1,0]]})}]);
  if(u.pathname==="/rest/v1/tm_lesson_progress"){assert.equal(u.searchParams.get("user_id"),"eq."+user);return response(row?[row]:[]);}
  if(u.pathname==="/rest/v1/rpc/tm_save_progress_cas"){
   rpc++;const p=JSON.parse(init.body);assert.equal(p.p_user,user);
   if(forceRace||(row?.revision??null)!==p.p_expected)return response(null);
   row={total:p.p_total,answered:p.p_answered,score:p.p_score,best:p.p_answered===p.p_total?Math.max(row?.best??0,p.p_score):row?.best??null,revision:p.p_operation};
   return response(row);
  }
  throw Error("Unexpected "+u);
 };
 runInNewContext(source,{Deno:{env:{get:k=>env[k]},serve:f=>handler=f},fetch:mock,Request,Response,URL,crypto,TextEncoder,Date,console});
 const send=b=>handler(new Request(root+"/functions/v1/tanmuhely-billing",{method:"POST",headers:{Origin:origin,Authorization:"Bearer mock","Content-Type":"application/json"},body:JSON.stringify({action:"progress",slug,...b})}));
 assert.equal((await send({index:0,answer:0})).status,409);
 assert.equal((await send({index:0,answer:99,expected:null,operation:oldOp})).status,400);
 const one={index:0,answer:0,expected:null,operation:oldOp};assert.equal((await send(one)).status,200);assert.equal(rpc,1);
 assert.equal((await send(one)).status,200);assert.equal(rpc,1);
 assert.equal((await send({...one,operation:randomUUID()})).status,409);assert.equal(rpc,1);
 forceRace=true;const two={index:1,answer:1,expected:oldOp,operation:randomUUID()};assert.equal((await send(two)).status,409);assert.equal(row.answered,1);
 forceRace=false;const result=await send(two);assert.equal(result.status,200);assert.equal((await result.json()).progress.score,2);
 allow=false;assert.equal((await send({...one,expected:row.revision,operation:randomUUID()})).status,403);
});
