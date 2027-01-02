import assert from 'node:assert/strict';
import {mkdtemp,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
const {chromium}=process.env.CODEX_PRIMARY_RUNTIME_NODE_MODULES?await import(join(process.env.CODEX_PRIMARY_RUNTIME_NODE_MODULES,'playwright/index.mjs')):await import('playwright');
const base=process.env.QA_BASE_URL||'http://127.0.0.1:8765/';
const level=process.env.QA_LEVEL||'A1',width=Number(process.env.QA_WIDTH||390);
const dir=await mkdtemp(join(tmpdir(),'card-resume-'));
const url=new URL('index.html?level='+level+'&lesson=1',base).href;
const route='magyarorosz.lesson-route.v1',cp='magyarorosz.lesson-checkpoint.v1';
let ctx,page;
async function open(){ctx=await chromium.launchPersistentContext(dir,{executablePath:process.env.CHROMIUM_EXECUTABLE||undefined,headless:true,args:['--no-sandbox'],viewport:{width,height:800},serviceWorkers:'block'});page=ctx.pages()[0];await page.goto(url);await page.locator('#integratedCardFlip').waitFor({state:'visible',timeout:20000});}
const card=()=>page.locator('#integratedCardHungarian').textContent();
const reveal=()=>page.locator('#integratedCardFlip').click();
const next=()=>page.locator('#integratedCardNext').click();
const choices=()=>page.locator('#a1CardCheckOptions button.integrated-answer').allTextContents();
const prompt=()=>page.locator('#a1CardCheckPrompt').textContent();
const restart=async()=>{await ctx.close();ctx=null;await open();};
try{
 await open();
 await page.evaluate(({route,level})=>{localStorage.setItem(route,JSON.stringify({migratedFirstUnit20261121:true,[level]:{lessonIndex:0,step:0},completed:{[level+':2']:{score:8,max:10,bestScore:10,bestMax:10,attempts:2}}}));},{route,level});
 await page.reload();await page.locator('#integratedCardFlip').waitFor({state:'visible'});
 const first=await card();await next();const second=await card();assert.notEqual(first,second);
 await reveal();assert(await page.locator('#integratedCardRussian').isVisible());
 await restart();
 if(process.env.QA_BASELINE){console.log('BASELINE',level,width,'selected card',second,'restored',await card(),'translation visible',await page.locator('#integratedCardRussian').isVisible());assert.notEqual(await card(),second);}
 else {
  assert.equal(await card(),second);assert(await page.locator('#integratedCardRussian').isVisible());
  await reveal();assert(!(await page.locator('#integratedCardRussian').isVisible()));await restart();assert.equal(await card(),second);assert(!(await page.locator('#integratedCardRussian').isVisible()));
  console.log('PASS',level,width,'exact visited card and revealed/hidden translation restored across process restart');
 }
 if(level==='A1'&&!process.env.QA_BASELINE){
  const words={};
  // Walk the actual first five cards and learn each displayed bilingual pair.
  for(let i=0;i<8;i++){
   const h=await card(),r=await page.locator('#integratedCardRussian').textContent();words[r]=h;
   if(!(await page.locator('#integratedCardRussian').isVisible()))await reveal();
   if(await page.locator('#a1CardCheckpoint').isVisible())break;
   await next();
  }
  assert(await page.locator('#a1CardCheckpoint').isVisible());
  const q=await prompt(),opts=await choices();const ru=/«(.+)»/.exec(q)[1],correct=words[ru];assert(correct,'target learned: '+ru);const wrong=opts.find(v=>v!==correct);
  await page.locator('#a1CardCheckOptions button.integrated-answer').filter({hasText:wrong}).click();
  await restart();assert.equal(await prompt(),q);assert.deepEqual(await choices(),opts);
  assert(await page.locator('#a1CardCheckOptions button.integrated-answer').filter({hasText:wrong}).isDisabled());
  await page.locator('#a1CardCheckOptions button.integrated-answer').filter({hasText:correct}).click();
  await restart();assert.equal(await prompt(),q);assert.deepEqual(await choices(),opts);assert(await page.locator('#a1CardCheckOptions button.right').isVisible());
  await page.locator('#a1CardCheckOptions button.primary').click();const q2=await prompt(),opts2=await choices();assert.match(q2,/Вопрос 2/);
  await restart();assert.equal(await prompt(),q2);assert.deepEqual(await choices(),opts2);
  const c2=words[/«(.+)»/.exec(q2)[1]];assert(c2);
  await page.locator('#a1CardCheckOptions button.integrated-answer').filter({hasText:c2}).click();
  await page.locator('#a1CardCheckOptions button.primary').click();
  const saved=await page.evaluate(k=>JSON.parse(localStorage.getItem(k)),cp);assert.deepEqual(saved['A1:0'].a1CheckedBatches,[0]);
  console.log('PASS',level,width,'five-card first wrong/right states, second exact question and options, completion once');
 }
 if(!process.env.QA_BASELINE){
  const prior=await page.evaluate(k=>JSON.parse(localStorage.getItem(k)),route);
  assert.equal(prior.completed[level+':2'].bestScore,10);assert.equal(prior.completed[level+':2'].attempts,2);
  // A failure retains the displayed card and existing warning until retry.
  await page.evaluate(k=>{const set=Storage.prototype.setItem;window.restoreQa=()=>Storage.prototype.setItem=set;Storage.prototype.setItem=function(key,value){if(key===k)throw new DOMException('QA','QuotaExceededError');return set.call(this,key,value);}},cp);
  await next();const pending=await card();await page.locator('#lessonCheckpointWarning').waitFor({state:'visible'});
  await page.evaluate(()=>window.restoreQa());await page.locator('#lessonCheckpointRetry').click();await page.locator('#lessonCheckpointWarning').waitFor({state:'hidden'});
  await restart();assert.equal(await card(),pending);
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  console.log('PASS',level,width,'storage failure warning, retry/restart, prior best and attempt count retained');
 }
} finally {await ctx?.close();await rm(dir,{recursive:true,force:true});}
