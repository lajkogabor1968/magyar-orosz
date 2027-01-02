import assert from 'node:assert/strict';
import {join} from 'node:path';
import {readFile} from 'node:fs/promises';
const {chromium}=process.env.CODEX_PRIMARY_RUNTIME_NODE_MODULES?await import(join(process.env.CODEX_PRIMARY_RUNTIME_NODE_MODULES,'playwright/index.mjs')):await import('playwright');
const base=process.env.QA_BASE_URL||'http://127.0.0.1:8765/', width=Number(process.env.QA_WIDTH||390), level=process.env.QA_LEVEL||'A2';
const route='magyarorosz.lesson-route.v1', cp='magyarorosz.lesson-checkpoint.v1', quiz='magyarorosz.lesson-quiz.v1',id=level+':2';
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE||undefined,headless:true,args:['--no-sandbox']});
const ctx=await browser.newContext({viewport:{width,height:800},serviceWorkers:'block'}),p=await ctx.newPage();
const url=new URL('index.html?level='+level+'&lesson=3',base).href;
const oldScore={score:9,max:10,bestScore:10,bestMax:10,attempts:4,errors:[],date:'2026-12-30T08:00:00.000Z'};
const get=(p,k)=>p.evaluate(k=>JSON.parse(localStorage.getItem(k)||'{}'),k);
const warning=p.locator('#lessonCheckpointWarning'),retry=p.locator('#lessonCheckpointRetry');
async function fail(key){await p.evaluate(k=>{const original=Storage.prototype.setItem;window.restoreQaStorage=()=>Storage.prototype.setItem=original;Storage.prototype.setItem=function(key,value){if(key===k)throw new DOMException('Synthetic quota','QuotaExceededError');return original.call(this,key,value)}},key)}
async function recover(){await p.evaluate(()=>window.restoreQaStorage());await retry.click();await warning.waitFor({state:'hidden'});}
try{
 await p.goto(url);await p.locator('#integratedLessonCounter').waitFor();
 await p.evaluate(({route,cp,level,id,oldScore})=>{
  localStorage.setItem(route,JSON.stringify({migratedFirstUnit20261121:true,[level]:{lessonIndex:2,step:5},[level==='A1'?'a1LessonStages':'a2LessonStages']:{2:5},completed:{[level+':0']:{score:10,max:10},[id]:oldScore}}));
  localStorage.setItem(cp,JSON.stringify({[id]:{flipped:Array.from({length:10},(_,i)=>i),written:[0,1,2],a1CheckedBatches:[0,1],grammar:true,dialogue:true,sentence:'Old sentence.'}}));
 },{route,cp,level,id,oldScore});
 await p.reload();await p.locator('#integratedQuestion button').first().waitFor();
 const question=await p.locator('#integratedQuestion p').first().textContent();
 const prior=await get(p,quiz);await fail(quiz);await p.locator('#integratedQuestion button').first().click();
 if(process.env.QA_BASELINE){
  assert.equal(await warning.count(),0);assert.equal(await p.locator('#integratedNextQuestion').isDisabled(),false);assert.deepEqual(await get(p,quiz),prior);
  console.log('BASELINE',level,width,'quiz silently dropped answer but next was enabled');
 }else{
 await warning.waitFor({state:'visible'});assert(await p.locator('#integratedNextQuestion').isDisabled());assert.deepEqual(await get(p,quiz),prior);
 // Another actual same-origin tab changes the pending quiz. Retry must not replace it.
 const other=await ctx.newPage();await other.goto(new URL('haladas-mentes.html',base).href);
 await other.evaluate(({quiz,id})=>{const q=JSON.parse(localStorage.getItem(quiz));q[id].qaOtherTab=true;localStorage.setItem(quiz,JSON.stringify(q))},{quiz,id});
 await p.evaluate(()=>window.restoreQaStorage());await retry.click();assert.match(await p.locator('#lessonCheckpointNotice').textContent(),/другой вкладке/);
 assert.equal((await get(p,quiz))[id].qaOtherTab,true);assert(await p.locator('#integratedNextQuestion').isDisabled());
 const dl=p.waitForEvent('download');await p.locator('#lessonPendingDownload').click();const downloaded=await dl;
 const emergency=JSON.parse(await readFile(await downloaded.path(),'utf8'));assert.equal(emergency.format,'tanmuhely-progress-backup');assert.equal(JSON.parse(emergency.data[quiz])[id].answers.length,1);assert.equal(JSON.parse(emergency.data[route]).completed[level+':0'].score,10);assert.equal(Object.keys(emergency.data).length,3);
 if(process.env.QA_EMERGENCY){
  const recovery=await browser.newContext({viewport:{width,height:800},serviceWorkers:'block'}),restore=await recovery.newPage();
  await restore.goto(new URL('haladas-mentes.html',base).href);
  await restore.locator('#progressBackupFile').setInputFiles(await downloaded.path());
  await restore.locator('#progressBackupApprove').click();await restore.locator('#progressBackupStatus').filter({hasText:/Готово/}).waitFor();
  assert.equal((await get(restore,quiz))[id].answers.length,1);assert.equal((await get(restore,route)).completed[level+':0'].score,10);
  await restore.goto(url);await restore.locator('#integratedQuestion button').first().waitFor();
  assert.equal(await restore.locator('#integratedQuestion p').first().textContent(),question);
  assert(await restore.locator('#integratedQuestion button').first().isDisabled());await recovery.close();
  console.log('PASS',level,width,'emergency JSON import into clean profile restored exact answer');
 }
 // Restore the synthetic baseline; explicit retry may now persist the original answer.
 await other.evaluate(({quiz,prior})=>localStorage.setItem(quiz,JSON.stringify(prior)),{quiz,prior});await retry.click();await warning.waitFor({state:'hidden'});
 assert.equal((await get(p,quiz))[id].answers.length,1);assert.equal(await p.locator('#integratedQuestion p').first().textContent(),question);assert(!await p.locator('#integratedNextQuestion').isDisabled());
 await p.locator('#integratedNextQuestion').click();
 for(let i=1;i<10;i++){await p.locator('#integratedQuestion button').first().click();await p.locator('#integratedNextQuestion').click();}
 assert.equal((await get(p,quiz))[id].done,true);
 await fail(route);await p.locator('#integratedStepNext').click();await warning.waitFor({state:'visible'});assert.equal(await p.locator('#lessonCompletion').isVisible(),false);assert.deepEqual((await get(p,route)).completed[id],oldScore);
 await recover();assert.equal((await get(p,route)).completed[id].attempts,5);assert.equal((await get(p,route)).completed[id].bestScore,10);
 // Interruption immediately after saving result but before cleanup must not count twice.
 await p.reload();await p.locator('#integratedStepNext').waitFor({state:'visible'});await p.locator('#integratedStepNext').click();
 await p.locator('#lessonCompletion').waitFor({state:'visible'});const record=(await get(p,route)).completed[id];
 assert.equal(record.attempts,5);assert.equal(record.bestScore,10);assert.equal((await get(p,route)).completed[level+':0'].score,10);
 console.log('PASS',level,width,'quiz quota, blocked next, real tab conflict, emergency backup, retry, completion quota and idempotent restart');
 if(process.env.QA_ROUTE){
  await p.evaluate(({route,level})=>{const r=JSON.parse(localStorage.getItem(route));r[level]={lessonIndex:2,step:1};r[level==='A1'?'a1LessonStages':'a2LessonStages'][2]=1;localStorage.setItem(route,JSON.stringify(r))},{route,level});
  await p.goto(url);await p.locator('#integratedRouteProgress').filter({hasText:/Этап 2/}).waitFor();await fail(route);
  await p.locator('#integratedStepNext').click();await p.locator('#integratedRouteProgress').filter({hasText:/Этап 3/}).waitFor();await warning.waitFor({state:'visible'});
  assert.equal((await get(p,route))[level].step,1);await recover();assert.equal((await get(p,route))[level].step,2);
  await p.reload();await p.locator('#integratedRouteProgress').filter({hasText:/Этап 3/}).waitFor();
  console.log('PASS',level,width,'route bookmark quota recovery and reload');
 }
 }
}finally{await ctx.close();await browser.close();}
