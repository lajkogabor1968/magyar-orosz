import assert from 'node:assert/strict';
import {join} from 'node:path';
import {randomUUID} from 'node:crypto';
const {chromium}=process.env.CODEX_PRIMARY_RUNTIME_NODE_MODULES?await import(join(process.env.CODEX_PRIMARY_RUNTIME_NODE_MODULES,'playwright/index.mjs')):await import('playwright');
const base=process.env.QA_BASE_URL||'http://127.0.0.1:8765/', width=Number(process.env.QA_WIDTH||390);
const root='https://mockqa.supabase.co', route='magyarorosz.lesson-route.v1', cp='magyarorosz.lesson-checkpoint.v1', draft='magyarorosz.lesson-writing.v1';
const migration='migratedFirstUnit20261121';
const rows=new Map(),requests=[];let lostResponse=false,injectConflict=false;
const origin=new URL(base).origin;
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE||undefined,headless:true,args:['--no-sandbox']});
async function device(identity){
 const context=await browser.newContext({viewport:{width,height:800},serviceWorkers:'block'});
 await context.route('**/*',async r=>{
  const u=new URL(r.request().url()),path=u.pathname;
  if(u.origin===origin){
   if(path.endsWith('/billing-config.js'))return r.fulfill({contentType:'application/javascript',body:'window.TANMUHELY_BILLING={projectUrl:'+JSON.stringify(root)+',publishableKey:"mock-public",sandboxClientToken:"test_mock"};'});
   return r.continue();
  }
  if(u.origin!==root)return r.abort();
  const ok=(v,status=200)=>r.fulfill({status,contentType:'application/json',body:JSON.stringify(v),headers:{'Access-Control-Allow-Origin':'*','Access-Control-Allow-Headers':'*'}});
  if(r.request().method()==='OPTIONS')return r.fulfill({status:204,headers:{'Access-Control-Allow-Origin':'*','Access-Control-Allow-Headers':'*','Access-Control-Allow-Methods':'POST,GET'}});
  if(path==='/auth/v1/token'){const who=r.request().postDataJSON().email.split('@')[0];return ok({access_token:'token-'+who,user:{id:who}});}
  if(path==='/auth/v1/logout')return ok({});
  if(path!=='/functions/v1/tanmuhely-billing')throw Error(path);
  const a=r.request().headers().authorization.slice('Bearer token-'.length),b=r.request().postDataJSON();assert(["a","b"].includes(a));
  if(b.action==='status')return ok({premium:false,blocked:false});
  requests.push({a,...b});
  if(b.action==='free-progress-read')return ok({progress:rows.get(a)||null});
  if(b.action!=='free-progress-write')throw Error('Unexpected '+b.action);
  if(injectConflict){injectConflict=false;const current=rows.get(a);rows.set(a,{revision:randomUUID(),snapshot:{...current.snapshot,completed:{...current.snapshot.completed,"A2:9":{score:10,max:10,bestScore:10,bestMax:10,attempts:1,errors:[]}}}});}
  const old=rows.get(a)||null;
  if(old?.revision===b.operation&&JSON.stringify(old.snapshot)===JSON.stringify(b.snapshot))return ok({progress:old});
  if((old?.revision??null)!==b.expected)return ok({error:'Progress changed'},409);
  assert.equal(b.consent,true);
  assert.deepEqual(Object.keys(b.snapshot).sort(),['completed',migration].sort());
  assert(Object.keys(b.snapshot.completed).every(k=>/^A[12]:\d+$/.test(k)));
  const next={revision:b.operation,snapshot:b.snapshot};rows.set(a,next);
  if(lostResponse){lostResponse=false;return r.abort();}
  return ok({progress:next});
 });

 const p=await context.newPage();
 async function login(who){
  await p.goto(new URL("billing-account.html?level=A1",base).href);
  await p.locator("#accountAccess").evaluate(e=>e.open=true);
  await p.locator("#email").fill(who+"@example.test");await p.locator("#password").fill("Synthetic-only-123");
  await p.locator("#signin").click();await p.locator("#member").waitFor({state:"visible"});
 }
 await login(identity);return {context,p,login};
}
const score=(s,b=s)=>({score:s,max:10,bestScore:b,bestMax:10,attempts:1,errors:[]});
const seed=(p,key,value)=>p.evaluate(({key,value})=>localStorage.setItem(key,JSON.stringify(value)),{key,value});
const read=(p,key)=>p.evaluate(key=>JSON.parse(localStorage.getItem(key)||"{}"),key);
const scopeKey=(who,key)=>"tm:account-workbook:v1:"+who+":"+key;
const status=(p,regex)=>p.locator("#accountStudyStatus").filter({hasText:regex}).waitFor();
async function start(d,level="A1"){
 await d.p.locator("#accountStudyLevel").selectOption(level);await d.p.locator("#accountStudyConsent").check();
 await d.p.locator("#accountStudyStart").click();
 const f=d.p.frameLocator("#accountStudyFrameHost iframe");
 await f.locator("#integratedLessonCounter").waitFor({state:"visible",timeout:30000});
 const frame=d.p.frames().find(f=>f.url().includes("account-study=1"));
 assert(frame);assert.equal(await frame.locator("#integratedLessonLevel").textContent(),level);assert(await d.p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));assert(await frame.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));return frame;
}
async function stop(d){await d.p.locator("#accountStudyStop").click();await d.p.locator("#accountStudyStart").waitFor({state:"visible"});}
let guest={[migration]:true,A2:{lessonIndex:4,step:3},completed:{"A2:4":score(10)}};
try{
 const a=await device("a"),before=requests.length;
 await seed(a.p,route,guest);await seed(a.p,draft,{"A2:4":"PRIVATE_GUEST"});
 await a.p.locator("#accountStudyStart").click();await status(a.p,/Подтвердите/);assert.equal(requests.length,before);
 // Start with a completed score on another device and a locally unfinished
 // isolated lesson at step 5. No guest records can load or upload.
 rows.set("a",{revision:randomUUID(),snapshot:{[migration]:true,completed:{"A2:8":score(9)}}});
 const accountRoute={[migration]:true,A1:{lessonIndex:0,step:5},a1LessonStages:{0:5},guidedPath:{A1:{frontier:0}}};
 await seed(a.p,scopeKey("a",route),accountRoute);
 await seed(a.p,scopeKey("a",cp),{"A1:0":{flipped:Array.from({length:10},(_,i)=>i),written:[0,1,2],a1CheckedBatches:[0,1],grammar:true,dialogue:true,sentence:"Tanulok."}});
 const f=await start(a);assert.deepEqual((await read(f,route)).completed["A2:8"].score,9);
 assert.equal((await read(f,route)).completed["A2:4"],undefined);
 const original=await read(a.p,route);assert.deepEqual(original,guest);
 await f.locator("#integratedQuestion button").first().waitFor({state:"visible"});
 // Actual vocabulary quiz; select a visible answer on every question.
 for(let i=0;i<10;i++){
  await f.locator("#integratedQuestion button").first().click();
  await f.locator("#integratedNextQuestion").click();
 }
 await f.locator("#integratedStepNext").click();await f.locator("#lessonCompletion").waitFor({state:"visible"});
 await a.p.waitForFunction(()=>document.querySelector("#accountStudyStatus").textContent.includes("аккаунте: 2"),{},{timeout:20000});
 assert(rows.get("a").snapshot.completed["A1:0"]);assert.equal(rows.get("a").snapshot.completed["A2:4"],undefined);
 assert.deepEqual(await read(a.p,route),guest);assert(!JSON.stringify(requests).includes("PRIVATE_GUEST"));
 assert.equal(await a.p.evaluate(()=>Object.keys(localStorage).some(k=>k.includes("token-"))),false);
 console.log("PASS",width,"actual course result automatically acknowledged, guest state untouched, no credentials stored");
 // Lost response: persisted result should be recovered via next read,
 // not posted twice. A distinct completion simulates an isolated record.
 lostResponse=true;
 await f.evaluate(k=>{const r=JSON.parse(localStorage.getItem(k));r.completed["A1:2"]={score:8,max:10,bestScore:8,bestMax:10};localStorage.setItem(k,JSON.stringify(r))},route);
 await status(a.p,/Нет подтверждения/);
 await a.p.waitForFunction(()=>document.querySelector("#accountStudyStatus").textContent.includes("аккаунте: 3"),{},{timeout:20000});
 assert.equal(requests.filter(x=>x.action==="free-progress-write"&&x.snapshot.completed["A1:2"]).length,1);
 injectConflict=true;await f.evaluate(k=>{const r=JSON.parse(localStorage.getItem(k));r.completed["A1:3"]={score:9,max:10,bestScore:9,bestMax:10};localStorage.setItem(k,JSON.stringify(r))},route);
 await status(a.p,/Аккаунт изменился/);
 await a.p.waitForFunction(()=>document.querySelector("#accountStudyStatus").textContent.includes("аккаунте: 5"),{},{timeout:20000});
 assert.equal(rows.get("a").snapshot.completed["A2:9"].score,10);assert.equal(rows.get("a").snapshot.completed["A1:3"].score,9);
 await a.p.evaluate(()=>{window.revokedScope=window.TanmuhelyAccountWorkbook.scopeFor(document.querySelector("#accountStudyFrameHost iframe").contentWindow).storage});
 await stop(a);assert(await a.p.evaluate(()=>{try{window.revokedScope.getItem("test");return false}catch{return true}}));
 assert.deepEqual(await read(a.p,route),guest);
 console.log("PASS",width,"lost acknowledgment and concurrent revision recovered; scoped session revoked; all scores preserved");
 // New browser with same verified account sees synced scores without manual transfer.
 const b=await device("a"),g=await start(b,"A2");const gr=await read(g,route);
 assert(gr.completed["A1:0"]);assert.equal(gr.completed["A1:2"].bestScore,8);assert.equal(gr.completed["A2:8"].score,9);assert.equal(gr.completed["A2:9"].score,10);assert.equal(gr.completed["A1:3"].score,9);
 assert.deepEqual(await read(b.p,route),{});
 // A typed answer in account-mode must stay only in the isolated local profile.
 await g.evaluate(k=>localStorage.setItem(k,JSON.stringify({"A2:0":"ACCOUNT_PRIVATE_TEXT"})),draft);
 // Genuine quota failure in the scoped profile must not close the
 // iframe or lose its still-unpersisted card checkpoint.
 await g.locator("#integratedCardFlip").waitFor({state:"visible"});
 await b.p.evaluate(()=>{window.originalScopedSet=Storage.prototype.setItem;Storage.prototype.setItem=function(k,v){if(String(k).startsWith("tm:account-workbook:v1:"))throw new DOMException("quota","QuotaExceededError");return window.originalScopedSet.call(this,k,v)}});
 await g.locator("#integratedCardFlip").click();
 await g.locator("#lessonCheckpointWarning").waitFor({state:"visible"});
 await b.p.locator("#accountStudyStop").click();await status(b.p,/Режим не закрыт/);
 assert(await g.locator("#integratedCardRussian").isVisible());
 await b.p.evaluate(()=>{Storage.prototype.setItem=window.originalScopedSet});
 await stop(b);assert.deepEqual(await read(b.p,draft),{});assert(!JSON.stringify(requests).includes("ACCOUNT_PRIVATE_TEXT"));
 console.log("PASS",width,"quota failure keeps account workbook open; retry before stop retains learner checkpoint");
 // Different verified account in another browser starts with no scores.
 const c=await device("b"),h=await start(c);
 assert.equal(Object.keys((await read(h,route)).completed||{}).length,0);assert(!rows.has("b"));
 await stop(c);
 await a.p.locator("#signout").click();await a.p.locator("#login").waitFor({state:"visible"});
 await a.login("b");const other=await start(a);assert.equal(Object.keys((await read(other,route)).completed||{}).length,0);assert.deepEqual(await read(a.p,route),guest);
 assert((await read(a.p,scopeKey("a",route))).completed["A1:0"]);await stop(a);
 console.log("PASS",width,"second device automatic pull; same browser account switch, guest drafts and private account text isolated");
 // Closing the parent revokes the frame. Reload requires full sign-in; local account history still exists.
 await b.p.reload();await b.p.locator("#login").waitFor({state:"visible"});
 assert.equal(await b.p.locator("#accountStudyFrameHost iframe").count(),0);
 assert.equal((await read(b.p,scopeKey("a",draft)))["A2:0"],"ACCOUNT_PRIVATE_TEXT");
 assert.equal(await b.p.evaluate(()=>Object.keys(localStorage).some(k=>k.includes("token-"))),false);
 await b.login("a");const resumed=await start(b,"A2");assert(await resumed.locator("#integratedCardRussian").isVisible());assert.equal((await read(resumed,draft))["A2:0"],"ACCOUNT_PRIVATE_TEXT");await stop(b);
 await c.p.goto(new URL("?account-study=1&level=A1&a1lesson=1",base).href);await c.p.waitForURL(/billing-account.html/);assert.deepEqual(await read(c.p,route),{});
 console.log("PASS",width,"closed session requires authentication; exact local card resumes; forged direct URL fails closed");
 await Promise.all([a,b,c].map(d=>d.context.close()));
}finally{await browser.close();}
