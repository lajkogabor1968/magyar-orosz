import assert from "node:assert/strict";
import {join} from "node:path";
import {readFile} from "node:fs/promises";
const {chromium}=process.env.CODEX_PRIMARY_RUNTIME_NODE_MODULES?await import(join(process.env.CODEX_PRIMARY_RUNTIME_NODE_MODULES,"playwright/index.mjs")):await import("playwright");
const base=process.env.QA_BASE_URL||"http://127.0.0.1:8765/", level=process.env.QA_LEVEL||"A2",width=Number(process.env.QA_WIDTH||390),id=level+":2";
const route="magyarorosz.lesson-route.v1",cp="magyarorosz.lesson-checkpoint.v1",draft="magyarorosz.lesson-writing.v1",quiz="magyarorosz.lesson-quiz.v1";
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE||undefined,headless:true,args:["--no-sandbox"]});
const ctx=await browser.newContext({viewport:{width,height:800},serviceWorkers:"block"}),p=await ctx.newPage(),q=await ctx.newPage();
const url=new URL("index.html?level="+level+(level==="A1"?"&a1lesson=3":"&lesson=3"),base).href;
const get=(page,key)=>page.evaluate(k=>JSON.parse(localStorage.getItem(k)||"{}"),key);
const seed=async(step)=>{
 await p.goto(base);await p.evaluate(({route,cp,draft,quiz,level,id,step})=>{
  localStorage.setItem(route,JSON.stringify({migratedFirstUnit20261121:true,[level]:{lessonIndex:2,step},[level==="A1"?"a1LessonStages":"a2LessonStages"]:{2:step},completed:{[level+":0"]:{score:10,max:10,bestScore:10,bestMax:10,attempts:1}}}));
  localStorage.setItem(cp,JSON.stringify({[id]:{flipped:step===5?Array.from({length:10},(_,i)=>i):[0,1,2],written:[0],a1CheckedBatches:step===5?[0,1]:[],grammar:true,dialogue:true,sentence:"Régi mondat."}}));
  localStorage.setItem(draft,JSON.stringify({[id]:"Régi szöveg.",[level+":0"]:"Másik lecke."}));
  localStorage.removeItem(quiz);
 },{route,cp,draft,quiz,level,id,step});
 await p.goto(url);await p.locator("#integratedRouteProgress").filter({hasText:new RegExp("Этап "+(step+1)+" из 6")}).waitFor({state:"visible"});await q.goto(url);await q.locator("#integratedRouteProgress").filter({hasText:new RegExp("Этап "+(step+1)+" из 6")}).waitFor({state:"visible"});
};
async function resetTabs(){for(const tab of [p,q]){const accept=d=>d.accept();tab.on("dialog",accept);await tab.goto("about:blank");tab.off("dialog",accept);}}
const warning=page=>page.locator("#lessonCheckpointWarning");
async function download(page){
 const ev=page.waitForEvent("download");await page.locator("#lessonPendingDownload").click();const d=await ev;return {file:await d.path(),data:JSON.parse(await readFile(await d.path(),"utf8")).data};
}
try{
 await seed(3);
 await p.locator("#integratedWritingInput").fill("Első lap");
 await q.locator("#integratedWritingInput").fill("Második lap");
 if(process.env.QA_BASELINE){assert.equal((await get(p,cp))[id].spellingDraft.value,"Második lap");console.log("BASELINE stale tab overwrites spelling draft",level,width);}
 else {
  assert.equal((await get(p,cp))[id].spellingDraft.value,"Első lap");
  await warning(q).waitFor({state:"visible"});assert.match(await q.locator("#lessonCheckpointNotice").textContent(),/другой вкладке/);
  const x=await download(q);assert.equal(JSON.parse(x.data[cp])[id].spellingDraft.value,"Második lap");
  assert.equal(await q.locator("#integratedWritingInput").inputValue(),"Második lap");
  console.log("PASS stale active spelling tab cannot overwrite newer persisted draft",level,width);
 }
 await resetTabs();await seed(4);
 await p.locator("#integratedCompositionText").fill("Első lap szövege.");
 await q.locator("#integratedCompositionText").fill("Második lap szövege.");
 if(process.env.QA_BASELINE){assert.equal((await get(p,draft))[id],"Második lap szövege.");console.log("BASELINE stale tab overwrites composition draft",level,width);}
 else {
  assert.equal((await get(p,draft))[id],"Első lap szövege.");
  await warning(q).waitFor({state:"visible"});assert.match(await q.locator("#lessonCheckpointNotice").textContent(),/другой вкладке/);
  let x=await download(q);assert.equal(JSON.parse(x.data[draft])[id],"Második lap szövege.");assert.equal(JSON.parse(x.data[draft])[level+":0"],"Másik lecke.");
  assert.equal(await q.locator("#integratedCompositionText").inputValue(),"Második lap szövege.");
  if(process.env.QA_EMERGENCY){
   const recovery=await browser.newContext({viewport:{width,height:800},serviceWorkers:"block"}),r=await recovery.newPage();
   await r.goto(new URL("haladas-mentes.html",base).href);await r.locator("#progressBackupFile").setInputFiles(x.file);await r.locator("#progressBackupApprove").click();await r.locator("#progressBackupStatus").filter({hasText:/Готово/}).waitFor();await r.goto(url);
   assert.equal(await r.locator("#integratedCompositionText").inputValue(),"Második lap szövege.");assert.equal((await get(r,route)).completed[level+":0"].bestScore,10);await recovery.close();
  }
  console.log("PASS stale composition tab protected; emergency copy contains pending draft and old score",level,width);
 }
 await resetTabs();await seed(5);
 const first=p.locator("#integratedQuestion button").first(),second=q.locator("#integratedQuestion button").nth(1);
 const firstAnswer=await first.textContent(),secondAnswer=await second.textContent();
 assert.notEqual(firstAnswer,secondAnswer);
 await first.click();await second.click();
 if(process.env.QA_BASELINE){assert.equal((await get(p,quiz))[id].answers[0],secondAnswer);console.log("BASELINE stale quiz overwrites prior answer",level,width);}
 else{
  assert.equal((await get(p,quiz))[id].answers[0],firstAnswer);await warning(q).waitFor({state:"visible"});assert(await q.locator("#integratedNextQuestion").isDisabled());
  const x=await download(q);assert.equal(JSON.parse(x.data[quiz])[id].answers[0],secondAnswer);
  console.log("PASS stale quiz cannot overwrite newer answer; both attempts recoverable",level,width);
 }
 await resetTabs();await seed(4);
 await p.evaluate(k=>{const original=Storage.prototype.setItem;window.restoreQaStorage=()=>Storage.prototype.setItem=original;Storage.prototype.setItem=function(key,value){if(key===k)throw new DOMException("Synthetic quota","QuotaExceededError");return original.call(this,key,value)}},draft);
 const text="Ez egy magyar mondat. A második mondat is magyar. A harmadik mondat rövid. A negyedik mondat szép. Az ötödik mondat kész. A hatodik mondat is magyar.";
 await p.locator("#integratedCompositionText").fill(text);await p.locator("#integratedCompositionCheck").click();
 if(process.env.QA_BASELINE){assert.equal(await warning(p).count(),0);assert.equal((await get(p,draft))[id],"Régi szöveg.");console.log("BASELINE quota failure leaves composition without recoverable warning",level,width);}
 else{
  await warning(p).waitFor({state:"visible"});assert.equal((await get(p,draft))[id],"Régi szöveg.");assert(await p.locator("#integratedStepNext").isDisabled());
  const x=await download(p);assert.equal(JSON.parse(x.data[draft])[id],text);
  await p.evaluate(()=>window.restoreQaStorage());await p.locator("#lessonCheckpointRetry").click();await warning(p).waitFor({state:"hidden"});
  await p.reload();assert.equal(await p.locator("#integratedCompositionText").inputValue(),text);assert.equal((await get(p,draft))[level+":0"],"Másik lecke.");
  assert.equal((await get(p,route)).completed[level+":0"].bestScore,10);
  assert.equal((await get(p,cp))[id].compositionVerification.draft,text);
  assert(!await p.locator("#integratedStepNext").isDisabled(),"verified exact text resumes checked after reload");
  await p.locator("#integratedCompositionText").fill("Új, még nem ellenőrzött mondat.");
  assert(await p.locator("#integratedStepNext").isDisabled());await p.reload();
  assert(await p.locator("#integratedStepNext").isDisabled(),"edited text cannot inherit verified status");
  console.log("PASS quota failure blocks Next, emergency copy then actual retry/reload, other draft/best retained",level,width);
 }
}finally{await ctx.close();await browser.close();}
