// Sandbox-only Edge Function. No live credentials accepted.
const env=(k:string)=>Deno.env.get(k)||"";
const URL_ROOT=env("SUPABASE_URL").replace(/\/$/,"");
const DB=env("SUPABASE_SERVICE_ROLE_KEY");
const PUBLIC=env("SUPABASE_ANON_KEY");
const API=env("PADDLE_SANDBOX_API_KEY");
const SECRET=env("PADDLE_SANDBOX_WEBHOOK_SECRET");
const ORIGIN=env("TANMUHELY_ORIGIN");
const PRICES={monthly:env("PADDLE_SANDBOX_MONTHLY_PRICE"),yearly:env("PADDLE_SANDBOX_YEARLY_PRICE")};
const allowed=(p:string)=>Object.values(PRICES).includes(p)&&/^pri_[a-z0-9]{26}$/.test(p);
const ident=(p:unknown,prefix:string)=>typeof p==="string"&&new RegExp("^"+prefix+"_[a-z0-9]{26}$").test(p);
const date=(v:unknown)=>typeof v==="string"&&Number.isFinite(Date.parse(v));
const headers=(origin:string)=>({"Content-Type":"application/json","Cache-Control":"no-store","Vary":"Origin",...(origin&&origin===ORIGIN?{"Access-Control-Allow-Origin":origin,"Access-Control-Allow-Headers":"authorization, content-type, apikey","Access-Control-Allow-Methods":"POST, OPTIONS"}:{})});
function reply(status:number,body:unknown,origin=""){return new Response(JSON.stringify(body),{status,headers:headers(origin)});}
async function json(url:string,init:RequestInit){
 const r=await fetch(url,init);if(!r.ok)throw Error("Upstream "+r.status);const raw=await r.text();return raw?JSON.parse(raw):null;
}
function db(path:string,method="GET",body?:unknown){
 return json(URL_ROOT+"/rest/v1/"+path,{method,headers:{apikey:DB,Authorization:"Bearer "+DB,"Content-Type":"application/json",Prefer:path.startsWith("rpc/")?"return=representation":"return=minimal"},...(body===undefined?{}:{body:JSON.stringify(body)})});
}
function paddle(path:string,method="GET",body?:unknown){
 return json("https://sandbox-api.paddle.com"+path,{method,headers:{Authorization:"Bearer "+API,"Content-Type":"application/json"},...(body===undefined?{}:{body:JSON.stringify(body)})});
}
async function auth(req:Request){
 const token=req.headers.get("Authorization")||"";
 if(!token.startsWith("Bearer "))return null;
 const r=await fetch(URL_ROOT+"/auth/v1/user",{headers:{apikey:PUBLIC,Authorization:token}});
 if(!r.ok)return null;
 const user=await r.json();
 return user.id&&user.email_confirmed_at?user:null;
}
async function account(userId:string){
 const rows=await db("tm_subscription?select=subscription_id,status,paid_until,price_id,review_hold&order=paid_until.desc&user_id=eq."+encodeURIComponent(userId));
 // Fail closed if a stored plan is no longer configured or hold metadata is missing.
 const current=rows.find((r:any)=>r.status==="active"&&r.review_hold===false&&allowed(r.price_id)&&Date.parse(r.paid_until)>Date.now());
 const open=rows.find((r:any)=>r.status!=="canceled");
 return {premium:!!current,blocked:!!open,row:current||open||rows[0]};
}
async function active(userId:string){return (await account(userId)).premium;}
async function accountInfo(userId:string,detail:boolean){
 const {premium,blocked,row}=await account(userId);
 if(!row)return {premium,blocked};
 const plan=row.price_id===PRICES.monthly?"monthly":row.price_id===PRICES.yearly?"yearly":null;
 const needsReview=row.review_hold!==false||(!allowed(row.price_id)&&row.status!=="canceled");
 const info={premium,blocked,plan,until:row.paid_until,state:needsReview?"review":row.status};
 if(!detail||!ident(row.subscription_id,"sub"))return info;
 const sub=(await paddle("/subscriptions/"+row.subscription_id)).data;
 if(sub.id!==row.subscription_id)throw Error("Subscription mismatch");
 // Only the generic portal address. Paddle verifies the billing email separately.
 let portal=null;
 for(const link of Object.values(sub.management_urls||{})){
  if(typeof link!=="string")continue;
  const match=link.match(/^https:\/\/sandbox-customer-portal\.paddle\.com\/(cpl_[a-z0-9]{26})(?:[/?#]|$)/);
  if(match){portal="https://sandbox-customer-portal.paddle.com/"+match[1];break;}
 }
 const change=sub.scheduled_change;
 return {...info,portal,next:date(sub.next_billed_at)?sub.next_billed_at:null,
 cancelAt:change?.action==="cancel"&&date(change.effective_at)?change.effective_at:null};
}
async function signature(raw:string,header:string){
 const parts=header.split(";").map(s=>s.trim().split("="));
 const ts=parts.find(p=>p[0]==="ts")?.[1]||"";
 if(!/^\d+$/.test(ts)||Math.abs(Date.now()/1000-Number(ts))>300)return false;
 const enc=new TextEncoder();
 const key=await crypto.subtle.importKey("raw",enc.encode(SECRET),{name:"HMAC",hash:"SHA-256"},false,["verify"]);
 for(const p of parts.filter(p=>p[0]==="h1"&&/^[a-f0-9]{64}$/i.test(p[1]||""))){
  const bytes=new Uint8Array(p[1].match(/../g)!.map(x=>parseInt(x,16)));
  if(await crypto.subtle.verify("HMAC",key,bytes,enc.encode(ts+":"+raw)))return true;
 }
 return false;
}
async function webhook(req:Request){
 const raw=await req.text();if(raw.length>1000000||!await signature(raw,req.headers.get("Paddle-Signature")||""))return reply(401,{error:"Invalid signature"});
 const e=JSON.parse(raw),d=e.data||{},type=e.event_type;
 if(type==="transaction.completed"){
  if(d.status!=="completed"||!ident(d.id,"txn")||!ident(d.subscription_id,"sub"))return reply(200,{ignored:true});
  const items=d.items||[];
  if(items.length!==1||items[0].quantity!==1||!allowed(items[0].price?.id))return reply(200,{ignored:true});
  const price=items[0].price.id;
  const pending=await db("tm_checkout?select=transaction_id&transaction_id=eq."+d.id);
  const known=await db("tm_subscription?select=subscription_id&subscription_id=eq."+d.subscription_id);
  if(!pending.length&&!known.length)return reply(200,{ignored:true});
  const sub=(await paddle("/subscriptions/"+d.subscription_id)).data;
  if(sub?.id!==d.subscription_id||!date(sub.updated_at)||!date(d.billing_period?.ends_at))return reply(503,{error:"Billing period not yet available"});
  const ok=await db("rpc/tm_apply_payment","POST",{p_tx:d.id,p_sub:d.subscription_id,p_price:price,p_status:sub.items?.length===1&&sub.items[0].price?.id===price?sub.status:"review",p_updated:sub.updated_at,p_until:d.billing_period.ends_at});
  if(ok!==true)return reply(409,{error:"Payment mapping failed"});
 }else if(typeof type==="string"&&type.startsWith("subscription.")){
  if(!ident(d.id,"sub"))return reply(200,{ignored:true});
  const known=await db("tm_subscription?select=subscription_id,price_id&subscription_id=eq."+d.id);
  if(!known.length)return reply(200,{ignored:true});
  const sub=(await paddle("/subscriptions/"+d.id)).data;
  if(sub?.id!==d.id||!date(sub.updated_at))return reply(503,{error:"Subscription state unavailable"});
  const price=sub.items?.length===1?sub.items[0].price?.id:null;
  // Plan changes and unknown plans fail closed; manually review before supporting migrations.
  await db("tm_subscription?subscription_id=eq."+d.id+"&provider_updated_at=lte."+encodeURIComponent(sub.updated_at),"PATCH",{status:allowed(price)&&known[0].price_id===price?sub.status:"review",provider_updated_at:sub.updated_at});
 }else if((type==="adjustment.created"||type==="adjustment.updated")&&ident(d.id,"adj")&&ident(d.transaction_id,"txn")&&(d.status==="approved"||d.action==="chargeback")){
  // Conservative: any approved adjustment blocks premium until reviewed.
  await db("rpc/tm_hold_adjustment","POST",{p_id:d.id,p_tx:d.transaction_id});
 }
 return reply(200,{ok:true});
}
// Strict, bounded projection; client-side merge is not a security boundary.
// No free text, credentials, Premium records, or arbitrary backup keys.
const snapshotUUID=(v:unknown)=>typeof v==="string"&&/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(v);
function validFreeSnapshot(v:any){
 const obj=(x:any)=>x!==null&&typeof x==="object"&&!Array.isArray(x);
 const score=(n:any,m:any)=>Number.isInteger(n)&&Number.isInteger(m)&&m>0&&m<=200&&n>=0&&n<=m;
 if(!obj(v)||Object.keys(v).length!==2||v.migratedFirstUnit20261121!==true||!obj(v.completed)||
    Object.keys(v.completed).length>92||new TextEncoder().encode(JSON.stringify(v)).length>60000)return false;
 return Object.entries(v.completed).every(([id,x]:[string,any])=>/^(A1|A2):(?:[0-9]|[1-3][0-9]|4[0-5])$/.test(id)&&obj(x)
  &&Object.keys(x).every(k=>["score","max","bestScore","bestMax","attempts","errors","date"].includes(k))
  &&score(x.score,x.max)&&score(x.bestScore,x.bestMax)&&x.bestScore*x.max>=x.score*x.bestMax
  &&Number.isInteger(x.attempts)&&x.attempts>=1&&x.attempts<=1000000
  &&Array.isArray(x.errors)&&x.errors.length<=10&&x.errors.every((w:any)=>typeof w==="string"&&w.length<=120)
  &&(x.date===undefined||(typeof x.date==="string"&&/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/.test(x.date)&&date(x.date))));
}
// Fixed schema for one explicitly transferred active A1/A2 lesson.
// No arbitrary storage keys, tokens, profile, recordings or Premium records.
function validActiveLesson(v:any){
 const obj=(x:any)=>x!==null&&typeof x==='object'&&!Array.isArray(x);
 const only=(x:any,keys:string[])=>obj(x)&&Object.keys(x).every(k=>keys.includes(k));
 const int=(x:any,max:number)=>Number.isInteger(x)&&x>=0&&x<=max;
 const text=(x:any,max:number)=>typeof x==='string'&&x.length<=max;
 const words=(x:any,max=100)=>Array.isArray(x)&&x.length<=max&&x.every(s=>text(s,240));
 const ints=(x:any,max=100)=>Array.isArray(x)&&x.length<=max&&x.every(n=>int(n,1000));
 const pair=(x:any)=>only(x,['hu','ru'])&&Object.keys(x).length===2&&text(x.hu,240)&&text(x.ru,240);
 const pairs=(x:any,max:number)=>Array.isArray(x)&&x.length<=max&&x.every(pair);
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
Deno.serve(async(req)=>{
 const origin=req.headers.get("Origin")||"";
 if(req.method==="OPTIONS")return origin===ORIGIN?new Response(null,{status:204,headers:headers(origin)}):reply(403,{error:"Origin"});
 if(req.method!=="POST")return reply(405,{error:"POST required"},origin);
 const contentLength=Number(req.headers.get("Content-Length")||0);
 if(contentLength>1000000)return reply(413,{error:"Request too large"},origin);
 if(!URL_ROOT||!DB||!PUBLIC||!API||!SECRET||!ORIGIN||!Object.values(PRICES).every(allowed)||PRICES.monthly===PRICES.yearly)return reply(503,{error:"Sandbox not configured"},origin);
 try{
  if(req.headers.has("Paddle-Signature"))return await webhook(req);
  if(!origin)return reply(401,{error:"Webhook signature required"});
  if(origin!==ORIGIN)return reply(403,{error:"Origin"},origin);
  const user=await auth(req);if(!user)return reply(401,{error:"Sign in and verify email"},origin);
  const body=await req.json();
  // Available to any verified account; it is NOT a paid entitlement.
  // Same account row and revision as completed scores. Never include a
  // learner's draft in a routine score read, and never upload implicitly.
  if(body.action==="free-active-read"){
   const rows=await db("tm_free_progress_snapshot?select=revision,active_lesson&user_id=eq."+encodeURIComponent(user.id)+"&limit=1");
   return reply(200,{progress:rows.length?{revision:rows[0].revision,active:rows[0].active_lesson}:null},origin);
  }
  if(body.action==="free-active-write"){
   const {expected,operation,active}=body;
   if(body.consent!==true||!snapshotUUID(operation)||!(expected===null||snapshotUUID(expected))||operation===expected||!(active===null||validActiveLesson(active)))
    return reply(400,{error:"Invalid active lesson"},origin);
   const saved=await db("rpc/tm_put_free_progress_active","POST",{p_user:user.id,p_expected:expected,p_operation:operation,p_active:active});
   if(!saved||saved.revision!==operation)return reply(409,{error:"Progress changed"},origin);
   return reply(200,{progress:saved},origin);
  }
  if(body.action==="free-progress-read"){
   const rows=await db("tm_free_progress_snapshot?select=revision,snapshot&user_id=eq."+encodeURIComponent(user.id)+"&limit=1");
   return reply(200,{progress:rows[0]||null},origin);
  }
  if(body.action==="free-progress-write"){
   const {expected,operation,snapshot}=body;
   if(body.consent!==true||!snapshotUUID(operation)||!(expected===null||snapshotUUID(expected))||operation===expected||!validFreeSnapshot(snapshot))
    return reply(400,{error:"Invalid free progress snapshot"},origin);
   const saved=await db("rpc/tm_put_free_progress_snapshot","POST",{p_user:user.id,p_expected:expected,p_operation:operation,p_snapshot:snapshot});
   if(!saved||saved.revision!==operation)return reply(409,{error:"Progress changed"},origin);
   return reply(200,{progress:saved},origin);
  }
  if(body.action==="status"||body.action==="manage")return reply(200,await accountInfo(user.id,body.action==="manage"),origin);
  if(["lesson","catalog","progress","audio"].includes(body.action)){
   const access=await account(user.id);
   if(!access.premium)return reply(403,{error:"Active paid subscription required"},origin);
   const history="tm_lesson_progress?select=slug,total,answered,score,best,revision&user_id=eq."+encodeURIComponent(user.id);
   if(body.action==="catalog"){
    const lessons=await db("tm_premium_lesson?select=slug,title&published=is.true&order=slug.asc");
    const progress=await db(history);
    return reply(200,{lessons,progress,until:access.row.paid_until},origin);
   }
   const slug=body.slug===undefined?"a2-idopontcsere":body.slug;
   if(typeof slug!=="string"||!/^[a-z0-9-]{1,70}$/.test(slug))return reply(400,{error:"Invalid lesson"},origin);
   const rows=await db("tm_premium_lesson?select=title,content&slug=eq."+slug+"&published=is.true&limit=1");
   if(!rows.length)return reply(404,{error:"Lesson not available"},origin);
   if(rows[0].content.startsWith('{"format":"dialog1"')){
    const activity=JSON.parse(rows[0].content);
    if(body.action==="audio"){
     const n=body.line;
     if(!Number.isInteger(n)||n<0||n>=activity.lines.length)return reply(400,{error:"Invalid line"},origin);
     const sentence=activity.lines[n][0];
     const clips=await db("tm_lesson_audio?select=mp3_base64&published=is.true&limit=1&sentence=eq."+encodeURIComponent(sentence));
     return reply(200,{audio:clips[0]?.mp3_base64||null},origin);
    }
    const progress=(await db(history+"&slug=eq."+slug))[0]||null;
    if(body.action==="progress"){
     const {index,answer}=body,total=activity.quiz.length;
     if(!Number.isInteger(index)||index<0||index>=total||!Number.isInteger(answer)||answer<0||answer>=activity.quiz[index][1].length)return reply(400,{error:"Invalid answer"},origin);
     // A1/A2 require a revision and a stable operation ID; stale clients fail closed.
     if(/^a[12]-/.test(slug)){
      const uuid=(v:unknown)=>typeof v==="string"&&/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(v);
      const {expected,operation}=body;
      if(!uuid(operation)||!(expected===null||uuid(expected))||operation===expected)
       return reply(409,{error:"Reload updated lesson"},origin);
      if(progress?.revision===operation&&progress.total===total&&progress.answered===index+1)
       return reply(200,{saved:true,score:progress.score,progress},origin);
      if((progress?.revision??null)!==expected||(index!==0&&(!progress||progress.answered!==index||progress.total!==total)))
       return reply(409,{error:"Progress changed"},origin);
      const score=(index?progress.score:0)+Number(answer===activity.quiz[index][2]);
      const updated=await db("rpc/tm_save_progress_cas","POST",{p_user:user.id,p_slug:slug,p_total:total,p_answered:index+1,p_score:score,p_expected:expected,p_operation:operation});
      if(!updated||updated.revision!==operation)return reply(409,{error:"Progress changed"},origin);
      return reply(200,{saved:true,score:updated.score,progress:updated},origin);
     }
     if(index!==0&&(!progress||progress.answered!==index||progress.total!==total))return reply(409,{error:"Reload lesson"},origin);
     const score=(index?progress.score:0)+Number(answer===activity.quiz[index][2]);
     await db("rpc/tm_save_progress","POST",{p_user:user.id,p_slug:slug,p_total:total,p_answered:index+1,p_score:score});
     return reply(200,{saved:true,score},origin);
    }
    const available=await db("tm_lesson_audio?select=sentence&published=is.true&sentence=in."+encodeURIComponent("("+activity.lines.map((l:string[])=>JSON.stringify(l[0])).join(",")+")")).catch(()=>[]);
    const recorded=activity.lines.map((l:string[])=>available.some((x:any)=>x.sentence===l[0]));
    return reply(200,{until:access.row.paid_until,title:rows[0].title,activity,progress,recorded},origin);
   }
   if(body.action!=="lesson")return reply(400,{error:"Not interactive"},origin);
   return reply(200,{until:access.row.paid_until,title:rows[0].title,text:rows[0].content},origin);
  }
  if(body.action!=="checkout"||!(body.plan==="monthly"||body.plan==="yearly"))return reply(400,{error:"Unknown action"},origin);
  if((await account(user.id)).blocked)return reply(409,{error:"Already subscribed"},origin);
  const recent=await db("tm_checkout?select=transaction_id,price_id&user_id=eq."+encodeURIComponent(user.id)+"&created_at=gt."+encodeURIComponent(new Date(Date.now()-60000).toISOString())+"&order=created_at.desc&limit=1");
  if(recent.length)return reply(429,{error:"Recent checkout exists; retry after one minute"},origin);
  const price=PRICES[body.plan as keyof typeof PRICES];
  const txn=(await paddle("/transactions","POST",{items:[{price_id:price,quantity:1}],collection_mode:"automatic"})).data;
  if(!ident(txn.id,"txn"))throw Error("Missing transaction");
  await db("tm_checkout","POST",{transaction_id:txn.id,user_id:user.id,price_id:price});
  return reply(200,{transactionId:txn.id},origin);
 }catch(e){console.error("billing operation failed",e instanceof Error?e.message:"Unknown error");return reply(503,{error:"Service unavailable; retry later"},origin);}
});
