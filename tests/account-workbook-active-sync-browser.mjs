import assert from 'node:assert/strict';
import {join} from 'node:path';
import {randomUUID} from 'node:crypto';
import {qaEngine,qaLaunch,qaEngineName} from "./browser-engine.mjs";
const base=process.env.QA_BASE_URL||'http://127.0.0.1:8765/', width=Number(process.env.QA_WIDTH||390);
const root='https://mockqa.supabase.co', route='magyarorosz.lesson-route.v1', cp='magyarorosz.lesson-checkpoint.v1', draft='magyarorosz.lesson-writing.v1';
const migration='migratedFirstUnit20261121';
const rows=new Map(),requests=[];let lostResponse=false,injectConflict=false,lostNextActive=false;
const origin=new URL(base).origin;
const browser=await qaEngine.launch(qaLaunch);
async function device(identity){
 const context=await browser.newContext({viewport:{width,height:800},...(qaEngineName==="webkit"?{isMobile:true,hasTouch:true}:{}),serviceWorkers:'block'});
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
  const a=r.request().headers().authorization.slice('Bearer token-'.length),b=r.request().postDataJSON();assert(["a","b","c"].includes(a));
  if(b.action==='status')return ok({premium:false,blocked:false});
  requests.push({a,...b});
  if(b.action==='free-progress-read'){const v=rows.get(a);return ok({progress:v?{revision:v.revision,snapshot:v.snapshot}:null});}
  if(b.action==='free-active-read'){const v=rows.get(a);return ok({progress:v?{revision:v.revision,active:v.active??null}:null});}
  if(b.action==='free-active-write'){
   const old=rows.get(a)||null;
   if((old?.revision??null)!==b.expected)return ok({error:'Progress changed'},409);
   assert.equal(b.consent,true);
   const next={revision:b.operation,snapshot:old?.snapshot||{[migration]:true,completed:{}},active:b.active};rows.set(a,next);
   if(lostNextActive){lostNextActive=false;return r.abort();}
   return ok({progress:{revision:next.revision,active:next.active}});
  }
  if(b.action!=='free-progress-write')throw Error('Unexpected '+b.action);
  if(injectConflict){injectConflict=false;const current=rows.get(a);rows.set(a,{revision:randomUUID(),snapshot:{...current.snapshot,completed:{...current.snapshot.completed,"A2:9":{score:10,max:10,bestScore:10,bestMax:10,attempts:1,errors:[]}}}});}
  const old=rows.get(a)||null;
  if(old?.revision===b.operation&&JSON.stringify(old.snapshot)===JSON.stringify(b.snapshot))return ok({progress:old});
  if((old?.revision??null)!==b.expected)return ok({error:'Progress changed'},409);
  assert.equal(b.consent,true);
  assert.deepEqual(Object.keys(b.snapshot).sort(),['completed',migration].sort());
  assert(Object.keys(b.snapshot.completed).every(k=>/^A[12]:\d+$/.test(k)));
  const next={revision:b.operation,snapshot:b.snapshot,active:old?.active??null};rows.set(a,next);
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
async function start(d,level="A1",active=true){
 await d.p.locator("#accountStudyLevel").selectOption(level);await d.p.locator("#accountStudyConsent").check();
 if(active)await d.p.locator("#accountStudyActiveConsent").check();
 await d.p.locator("#accountStudyStart").click();
 const f=d.p.frameLocator("#accountStudyFrameHost iframe");
 await f.locator("#integratedLessonCounter").waitFor({state:"visible",timeout:30000});
 const frame=d.p.frames().find(f=>f.url().includes("account-study=1"));
 assert(frame);assert.equal(await frame.locator("#integratedLessonLevel").textContent(),level);assert(await d.p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));assert(await frame.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));return frame;
}
async function stop(d){await d.p.locator("#accountStudyStop").click();await d.p.locator("#accountStudyStart").waitFor({state:"visible"});}

const activeStatus=(p,regex)=>p.locator("#accountStudyActiveStatus").filter({hasText:regex}).waitFor();
const waitActive=async(d,predicate)=>{for(let i=0;i<60;i++){if(predicate(rows.get(d)))return;await new Promise(r=>setTimeout(r,250));}throw Error("Active cloud wait "+d)};
try{
 const a=await device("a"),guest={[migration]:true,A2:{lessonIndex:4,step:3},completed:{"A2:4":score(10)}};
 await seed(a.p,route,guest);await seed(a.p,draft,{"A2:4":"PRIVATE_GUEST"});
 const startRoute={[migration]:true,A2:{lessonIndex:2,step:3},a2LessonStages:{2:3},guidedPath:{A2:{frontier:2}}};
 await seed(a.p,scopeKey("a",route),startRoute);
 await seed(a.p,scopeKey("a",cp),{"A2:2":{flipped:[0,1,2],written:[0],grammar:true,dialogue:true,sentence:"Tanulok."}});
 rows.set("a",{revision:randomUUID(),snapshot:{[migration]:true,completed:{"A1:8":score(9)}},active:null});
 const f=await start(a,"A2");await f.locator("#integratedWritingInput").waitFor({state:"visible"});
 await f.locator("#integratedWritingNext").click();
 const prompt=await f.locator("#integratedWritingPrompt").textContent();
 await f.locator("#integratedWritingInput").fill("félbehagyott");
 await waitActive("a",r=>r?.active?.checkpoint?.spellingDraft?.value==="félbehagyott");
 await activeStatus(a.p,/Черновик сохранён/);
 assert.equal(rows.get("a").snapshot.completed["A1:8"].score,9);
 assert(!JSON.stringify(requests).includes("PRIVATE_GUEST"));assert.deepEqual(await read(a.p,route),guest);
 // Exact lost ACK recognition for private text, not a second write.
 lostNextActive=true;
 await f.locator("#integratedWritingInput").fill("új piszkozat");
 await waitActive("a",r=>r?.active?.checkpoint?.spellingDraft?.value==="új piszkozat");
 await activeStatus(a.p,/Черновик сохранён/);assert.equal(lostNextActive,false);
 const sentIndex=requests.findIndex(x=>x.action==="free-active-write"&&x.active?.checkpoint?.spellingDraft?.value==="új piszkozat");
 for(let i=0;i<80&&!requests.slice(sentIndex+1).some(x=>x.action==="free-active-read");i++)await new Promise(r=>setTimeout(r,250));assert(requests.slice(sentIndex+1).some(x=>x.action==="free-active-read"),"lost reply confirmed by read");
 assert.equal(requests.filter(x=>x.action==="free-active-write"&&x.active?.checkpoint?.spellingDraft?.value==="új piszkozat").length,1);
 console.log("PASS",width,"actual A2 draft automatically saved, explicit consent, guest excluded, lost ACK recovered");
 const b=await device("a"),g=await start(b,"A2");
 assert.equal(await g.locator("#integratedWritingPrompt").textContent(),prompt);
 assert.equal(await g.locator("#integratedWritingInput").inputValue(),"új piszkozat");
 assert.equal((await read(g,route)).completed["A1:8"].score,9);
 await g.locator("#integratedWritingInput").fill("második eszköz");
 await waitActive("a",r=>r?.active?.checkpoint?.spellingDraft?.value==="második eszköz");
 await f.locator("#integratedWritingInput").fill("első eszköz");
 await activeStatus(a.p,/Версии различаются/);
 assert.equal(rows.get("a").active.checkpoint.spellingDraft.value,"második eszköz");
 assert.equal(await f.locator("#integratedWritingInput").inputValue(),"első eszköz");
 assert(await a.p.locator("#accountStudyActiveDownload").isVisible());
 const downloadPromise=a.p.waitForEvent("download");await a.p.locator("#accountStudyActiveDownload").click();const dl=await downloadPromise;assert.match(dl.suggestedFilename(),/tanmuhely-account-draft/);
 await a.p.locator("#accountStudyActiveKeep").click();await activeStatus(a.p,/оставлен без изменений/);
 await stop(a);assert.equal(rows.get("a").active.checkpoint.spellingDraft.value,"második eszköz");
 await stop(b);
 console.log("PASS",width,"exact other-device resume, competing active versions safe, downloadable cloud copy, keep cloud");
 // Explicit re-open conflict: neither device may auto-replace. The learner
 // can deliberately replace the verified cloud preview with the local draft.
 const f2=await start(a,"A2");await activeStatus(a.p,/Версии различаются/);
 assert.equal(await f2.locator("#integratedWritingInput").inputValue(),"első eszköz");
 await a.p.locator("#accountStudyActiveReplace").click();
 await waitActive("a",r=>r?.active?.checkpoint?.spellingDraft?.value==="első eszköz");
 assert.equal(rows.get("a").snapshot.completed["A1:8"].score,9);await stop(a);
 console.log("PASS",width,"explicit replacement uses exact reviewed remote CAS and preserves completed score");
 // A previously used device has a genuinely different unfinished lesson.
 // It may explicitly restore an untouched target without replacing that
 // prior attempt. This is not an automatic conflict relaxation.
 const used=await device("a"),localRoute={[migration]:true,A2:{lessonIndex:0,step:3},a2LessonStages:{0:3},guidedPath:{A2:{frontier:1}},completed:{"A2:1":score(7,9)}};
 await seed(used.p,scopeKey("a",route),localRoute);
 await seed(used.p,scopeKey("a",cp),{"A2:0":{flipped:[0,1,2],written:[0],grammar:true,dialogue:true,sentence:"Tanulok."}});
 const uf=await start(used,"A2",false);await uf.locator("#integratedWritingInput").waitFor({state:"visible"});
 await uf.locator("#integratedWritingNext").click();const localPrompt=await uf.locator("#integratedWritingPrompt").textContent();
 await uf.locator("#integratedWritingInput").fill("helyi külön");await stop(used);
 const oldFrame=await start(used,"A2");await activeStatus(used.p,/Версии различаются/);
 assert.equal(await oldFrame.locator("#integratedWritingInput").inputValue(),"helyi külön");
 await used.p.evaluate(()=>{window.oldScope=window.TanmuhelyAccountWorkbook.scopeFor(document.querySelector("#accountStudyFrameHost iframe").contentWindow).storage});
 const restoreButton=used.p.locator("#accountStudyActiveRestoreOther");assert(await restoreButton.isVisible());
 await restoreButton.click();
 // Wait for this asynchronous action; do not click a soon-to-disappear
 // button while the successful remount is still being processed.
 const restoredOrChanged=()=>used.p.waitForFunction(()=>document.querySelector("#accountStudyFrameHost iframe")?.src.includes("lesson=3")||/данные изменились|Местные данные изменились/.test(document.querySelector("#accountStudyActiveStatus").textContent));
 await restoredOrChanged();
 if(!await used.p.evaluate(()=>document.querySelector("#accountStudyFrameHost iframe")?.src.includes("lesson=3"))){await restoreButton.click();await used.p.waitForFunction(()=>document.querySelector("#accountStudyFrameHost iframe")?.src.includes("lesson=3"));}
 const restored=used.p.frameLocator("#accountStudyFrameHost iframe");await restored.locator("#integratedWritingInput").waitFor({state:"visible"});
 assert.equal(await restored.locator("#integratedLessonLevel").textContent(),"A2");assert.equal(await restored.locator("#integratedLessonCounter").textContent(),"Урок 3 из 46");
 assert.equal(await restored.locator("#integratedWritingPrompt").textContent(),prompt);assert.equal(await restored.locator("#integratedWritingInput").inputValue(),"első eszköz");
 assert(await used.p.evaluate(()=>{try{window.oldScope.getItem("test");return false}catch{return true}}));
 const usedRoute=await read(used.p,scopeKey("a",route));
 assert.equal(usedRoute.completed["A2:1"].bestScore,9);assert.equal(usedRoute.a2LessonStages[0],3);
 assert.equal((await read(used.p,scopeKey("a",cp)))["A2:0"].spellingDraft.value,"helyi külön");
 await restored.locator("#lessonMenu summary").click();await restored.locator("#integratedLessonSelect").selectOption("0");
 await restored.locator("#integratedWritingInput").waitFor({state:"visible"});
 assert.equal(await restored.locator("#integratedWritingPrompt").textContent(),localPrompt);assert.equal(await restored.locator("#integratedWritingInput").inputValue(),"helyi külön");
 await activeStatus(used.p,/Версии различаются/);
 assert.equal(rows.get("a").active.checkpoint.spellingDraft.value,"első eszköz");
 assert(!(await restoreButton.isVisible()),"already started target must never be replaced");
 await used.p.locator("#accountStudyActiveKeep").click();await stop(used);
 console.log("PASS",width,"explicit other-lesson restore on used device, exact previous draft and best preserved, old frame revoked, same target blocked");
 // Opt-out account: no active read or write, even though the course starts.
 const d=await device("b"),before=requests.length;const h=await start(d,"A1",false);
 await h.locator("#integratedCardFlip").click();await stop(d);
 assert(!requests.slice(before).some(x=>x.a==="b"&&x.action.startsWith("free-active")));
 assert(!rows.has("b"));
 console.log("PASS",width,"no active API traffic without separate consent");
 // Actual A1 quiz finishes; only a newly recorded completion may retire
 // this session's own cloud draft. A prior remote score must remain.
 const c=await device("c");
 await seed(c.p,scopeKey("c",route),{[migration]:true,A1:{lessonIndex:0,step:5},a1LessonStages:{0:5},guidedPath:{A1:{frontier:0}}});
 await seed(c.p,scopeKey("c",cp),{"A1:0":{flipped:Array.from({length:10},(_,i)=>i),written:[0,1,2],a1CheckedBatches:[0,1],grammar:true,dialogue:true,sentence:"Tanulok."}});
 const q=await start(c,"A1");await waitActive("c",r=>r?.active?.level==="A1");
 for(let i=0;i<10;i++){await q.locator("#integratedQuestion button").first().click();await q.locator("#integratedNextQuestion").click();}
 await q.locator("#integratedStepNext").click();await q.locator("#lessonCompletion").waitFor({state:"visible"});
 await waitActive("c",r=>r?.active===null&&r.snapshot.completed["A1:0"]);
 assert(rows.get("c").snapshot.completed["A1:0"]);await stop(c);
 console.log("PASS",width,"actual completion ACK retires only own matching cloud draft");
 await Promise.all([a,b,c,d,used].map(x=>x.context.close()));
}finally{await browser.close();}
