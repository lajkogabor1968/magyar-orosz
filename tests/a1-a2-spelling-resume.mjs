import assert from 'node:assert/strict';
import {mkdtemp,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
const {chromium}=process.env.CODEX_PRIMARY_RUNTIME_NODE_MODULES?await import(join(process.env.CODEX_PRIMARY_RUNTIME_NODE_MODULES,'playwright/index.mjs')):await import('playwright');
const base=process.env.QA_BASE_URL||'http://127.0.0.1:8765/';
const launch={executablePath:process.env.CHROMIUM_EXECUTABLE||undefined,headless:true,args:['--no-sandbox']};
const route='magyarorosz.lesson-route.v1', cp='magyarorosz.lesson-checkpoint.v1';
const level=process.env.QA_LEVEL||'A2',width=Number(process.env.QA_WIDTH||390),id=level+':2';
const dir=await mkdtemp(join(tmpdir(),'spelling-resume-'));
let ctx;
const url=new URL('index.html?level='+level+'&lesson=3',base).href;
const old={flipped:[0,1,2],written:[0],grammar:true,dialogue:true,sentence:'Egy régi mondat.'};
async function open(){
 ctx=await chromium.launchPersistentContext(dir,{...launch,viewport:{width,height:800},serviceWorkers:'block'});
 const p=ctx.pages()[0];await p.goto(url);await p.locator('#integratedLessonCounter').waitFor({state:'visible',timeout:15000});return p;
}
try{
 let p=await open();
 await p.evaluate(({route,cp,level,id,old})=>{
   localStorage.setItem(route,JSON.stringify({migratedFirstUnit20261121:true,[level]:{lessonIndex:2,step:3},[level==='A1'?'a1LessonStages':'a2LessonStages']:{2:3},completed:{[level+':0']:{score:10,max:10}}}));
   localStorage.setItem(cp,JSON.stringify({[id]:old}));
 },{route,cp,level,id,old});
 await p.reload();await p.locator('#integratedWritingInput').waitFor({state:'visible'});
 const originalPrompt=await p.locator('#integratedWritingPrompt').textContent();
 await p.locator('#integratedWritingNext').click();await p.locator('#integratedWritingNext').click();
 const expected=await p.locator('#integratedWritingPrompt').textContent();assert.notEqual(expected,originalPrompt);
 await p.locator('#integratedWritingInput').fill('prób');
 await p.locator('#integratedAccentKeys button').filter({hasText:'á'}).click();
 const draft=await p.locator('#integratedWritingInput').inputValue();assert.match(draft,/á/);
 await ctx.close();ctx=null;p=await open();await p.locator('#integratedWritingInput').waitFor({state:'visible'});
 if(process.env.QA_BASELINE){assert.equal(await p.locator('#integratedWritingPrompt').textContent(),originalPrompt);assert.equal(await p.locator('#integratedWritingInput').inputValue(),'');console.log('BASELINE reproduced',level,width,'lost spelling position and draft');}
 else{
  assert.equal(await p.locator('#integratedWritingPrompt').textContent(),expected);assert.equal(await p.locator('#integratedWritingInput').inputValue(),draft);
  let snapshot=await p.evaluate(k=>JSON.parse(localStorage.getItem(k)),cp);
  assert.deepEqual(snapshot[id].written,[0]);assert.equal(snapshot[id].sentence,'Egy régi mondat.');
  assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'layout fits');
  // Simulate browser storage quota failure for this checkpoint only; no real user data.
  await p.evaluate(k=>{const original=Storage.prototype.setItem;window.restoreQaStorage=()=>Storage.prototype.setItem=original;Storage.prototype.setItem=function(key,value){if(key===k)throw new DOMException('Synthetic quota','QuotaExceededError');return original.call(this,key,value)}},cp);
  await p.locator('#integratedWritingInput').fill('Új piszkozat');
  await p.locator('#lessonCheckpointWarning').waitFor({state:'visible'});
  assert.equal(await p.locator('#integratedWritingInput').inputValue(),'Új piszkozat');
  await p.evaluate(()=>window.restoreQaStorage());
  await p.locator('#lessonCheckpointRetry').click();await p.locator('#lessonCheckpointWarning').waitFor({state:'hidden'});
  await p.reload();await p.locator('#integratedWritingInput').waitFor({state:'visible'});
  assert.equal(await p.locator('#integratedWritingInput').inputValue(),'Új piszkozat');
  await p.locator('#integratedWritingNext').click();assert.equal(await p.locator('#integratedWritingInput').inputValue(),'');
  await p.reload();await p.locator('#integratedWritingInput').waitFor({state:'visible'});assert.equal(await p.locator('#integratedWritingInput').inputValue(),'');
  const results=await p.evaluate(k=>JSON.parse(localStorage.getItem(k)),route);assert.equal(results.completed[level+':0'].score,10);
  console.log('PASS',level,width,'spelling prompt/draft incl accent, closure, storage failure/retry, clear next draft, old result');
  if(process.env.QA_CONFLICT){
   const before=await p.evaluate(k=>JSON.parse(localStorage.getItem(k)),cp);
   await p.evaluate(k=>{const original=Storage.prototype.setItem;window.restoreQaStorage=()=>Storage.prototype.setItem=original;Storage.prototype.setItem=function(key,value){if(key===k)throw new DOMException('Synthetic quota','QuotaExceededError');return original.call(this,key,value)}},cp);
   await p.locator('#integratedWritingInput').fill('Helyi függő');
   await p.locator('#lessonCheckpointWarning').waitFor({state:'visible'});
   await p.evaluate(()=>window.restoreQaStorage());
   const other=await ctx.newPage();await other.goto(new URL('haladas-mentes.html',base).href);
   await other.evaluate(({cp,id})=>{const data=JSON.parse(localStorage.getItem(cp));data[id].sentence='Másik lap mentése.';localStorage.setItem(cp,JSON.stringify(data))},{cp,id});
   await p.locator('#lessonCheckpointRetry').click();
   assert.match(await p.locator('#lessonCheckpointNotice').textContent(),/другой вкладке/);
   assert.equal(await p.locator('#integratedWritingInput').inputValue(),'Helyi függő');
   assert.equal((await p.evaluate(k=>JSON.parse(localStorage.getItem(k)),cp))[id].sentence,'Másik lap mentése.');
   // Restore the baseline in the synthetic other tab; the pending operation may now be saved.
   await other.evaluate(({cp,before})=>localStorage.setItem(cp,JSON.stringify(before)),{cp,before});
   await p.locator('#lessonCheckpointRetry').click();await p.locator('#lessonCheckpointWarning').waitFor({state:'hidden'});
   assert.equal((await p.evaluate(k=>JSON.parse(localStorage.getItem(k)),cp))[id].spellingDraft.value,'Helyi függő');
   console.log('PASS',level,width,'another tab conflict preserved both pending and persisted checkpoints');
  }
 }
}finally{await ctx?.close();await rm(dir,{recursive:true,force:true});}
