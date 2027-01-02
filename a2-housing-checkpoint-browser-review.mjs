import {chromium} from 'playwright';
import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';
import assert from 'node:assert/strict';
// Real lesson-review entry, six stages, first-attempt score, repeat and best-score check.
// The candidate is served only to isolated browser profiles, never published.
const folder=path.resolve(process.env.A2_REVIEW_DIR||'.')+path.sep;
const read=f=>fs.readFileSync(folder+f,'utf8');
const book=process.env.A2_FULL_BOOK||'lesson-book.housing-review.js';
const source=read(book),core=JSON.parse(source.match(/const courses=(\{[\s\S]*?\});\nconst dialogueTranslations=/)[1]).A2;
const checks=vm.runInNewContext('('+source.match(/const checks=(\{[\s\S]*?\});/)[1]+')');
const ctx={window:{}};vm.runInNewContext(read('a2-guided-lessons.js'),ctx);
const units=[...core.map((lesson,i)=>({lesson,id:'core-'+(i+1),check:checks['A2:'+i]})),...ctx.window.A2Units];
const selected=[2];
const baseline=process.env.A2_FULL_EXPECT_BASELINE==='1';
const learnerEntry=process.env.A2_FULL_ENTRY==='learner';
const firstOnly=process.env.A2_FULL_FIRST_ONLY==='1';
if(firstOnly&&(!learnerEntry||baseline||process.env.A2_FULL_LEGACY==='1'))throw Error('First-only requires the normal candidate learner route.');
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE,proxy:process.env.HTTPS_PROXY?{server:new URL(process.env.HTTPS_PROXY).origin}:undefined});
const cache=new Map(),failures=[];
try{
 await Promise.all([320,820].map(async width=>{
 const c=await browser.newContext({viewport:{width,height:800},serviceWorkers:'block',ignoreHTTPSErrors:true});
 await c.route('https://lajkogabor1968.github.io/magyar-orosz/**',async r=>{
  const url=r.request().url(),type=r.request().resourceType();
  const isIndex=type==='document'&&new URL(url).pathname.endsWith('/index.html');
  if(!isIndex&&!['script','stylesheet','image','font'].includes(type))return r.continue();
  const key=isIndex?new URL(url).origin+new URL(url).pathname:url;
  try{
   if(!cache.has(key))cache.set(key,(async()=>{const res=await r.fetch({timeout:30000,maxRetries:2});if(!res.ok())throw Error('HTTP '+res.status());return {status:res.status(),headers:res.headers(),body:await res.body()};})());
   return await r.fulfill(await cache.get(key));
  }catch(e){cache.delete(key);console.log('ASSET ERROR',url,String(e).slice(0,150));return r.continue();}
 });
 for(const f of ['lesson-book.js','a2-guided-lessons.js','a2-independent-listening.js'])
  await c.route(new RegExp('/'+f.replace('.','\\.')+'(?:\\?|$)'),r=>r.fulfill({path:folder+(f==='lesson-book.js'?book:f),contentType:'application/javascript; charset=utf-8'}));
 const p=await c.newPage();p.setDefaultTimeout(10000);const errors=[];p.on('pageerror',e=>errors.push(e.message));
 const next=p.locator('#integratedStepNext'), loc=id=>p.locator('#'+id);
 async function step(id){await loc(id).waitFor({state:'visible'});}
 const save=n=>p.evaluate(i=>JSON.parse(localStorage.getItem('magyarorosz.lesson-route.v1')||'{}').completed?.['A2:'+i]||null,n-1);
 const quiz=n=>p.evaluate(i=>JSON.parse(localStorage.getItem('magyarorosz.lesson-quiz.v1')||'{}')['A2:'+i],n-1);
 async function open(n,u){
  const entry=learnerEntry?'?level=A2&lesson='+n:'?review=1&level=A2&lesson='+(n-1)+'&section=words';
  await p.goto('https://lajkogabor1968.github.io/magyar-orosz/index.html'+entry+'&v=20261220-a2-conditional',{waitUntil:'domcontentloaded',timeout:60000});
  await p.waitForFunction(({counter,heading})=>document.querySelector('#integratedLessonCounter')?.textContent===counter&&document.querySelector('#integratedLessonHeading')?.textContent===heading,{counter:'Урок '+n+' из 46',heading:u.lesson.title});
  if(learnerEntry&&!(await loc('lessonWords').isVisible())){
   // Normal learner entry deliberately resumes the saved step. Navigate
   // back through real UI buttons to start a full voluntary review.
   assert.ok(await save(n),'Only a previously completed lesson may resume beyond words in this fixture');
   const before=await save(n);
   assert.match(await loc('integratedRouteProgress').textContent(),/Этап 6 из 6/);
   for(let i=0;i<5;i++){await loc('integratedPreviousStep').click();}
   assert.deepEqual(await save(n),before);
   console.log('RESUME PASS',width,n,'saved step 6, five back buttons, prior result unchanged');
  }
  await step('lessonWords');
 }
 try{
  const ckey='magyarorosz.lesson-checkpoint.v1',n=2,u=units[n-1];
  const checkpoint=()=>p.evaluate(key=>JSON.parse(localStorage.getItem(key)||'{}')['A2:1'],ckey);
  const seed=record=>p.evaluate(({key,record})=>{const s=JSON.parse(localStorage.getItem(key)||'{}');s['A2:1']=record;localStorage.setItem(key,JSON.stringify(s));},{key:ckey,record});
  const reopen=async()=>{await p.reload({waitUntil:'domcontentloaded'});await p.waitForFunction(()=>document.querySelector('#integratedLessonHeading')?.textContent==='Жильё и переезд');await loc('lessonWords').waitFor({state:'visible'});};
  const cards=async()=>{const shown=[];await loc('integratedFlashcardOpen').click();for(let i=0;i<10;i++){shown.push(await loc('integratedCardHungarian').textContent());await loc('integratedCardFlip').click();if(i<9)await loc('integratedCardNext').click();}return shown;};
  await open(n,u);
  const shown=await cards(),before=await checkpoint();assert.deepEqual(shown.slice(-2),['otthonos','Egyidősek vagyunk.']);
  assert.deepEqual(before.flipped,[0,1,2,3,4,5,6,7,8,9]);assert.equal(await next.isEnabled(),true);
  await reopen();const after=await checkpoint();
  if(process.env.A2_HOUSING_EXPECT_BASELINE==='1'){
   assert.equal(before.a2HousingRowsVersion,undefined);assert.equal(await next.isEnabled(),false);assert.match(await loc('a2CardProgress').textContent(),/8 \/ 10/);assert.deepEqual(after,before);
   console.log('BASELINE REPRODUCED',width,'10 of 10 becomes 8 of 10 after reload');
  }else{
   assert.equal(before.a2HousingRowsVersion,2);assert.equal(await next.isEnabled(),true);assert.match(await loc('a2CardProgress').textContent(),/10 \/ 10/);assert.deepEqual(after,before);
   // Versioned records: both learned and written card positions remain their own indices.
   await seed({...before,written:[8,9]});await reopen();await loc('integratedFlashcardOpen').click();await loc('integratedCardFlip').click();
   assert.deepEqual((await checkpoint()).written,[8,9]);assert.equal((await checkpoint()).a2HousingRowsVersion,2);
   // Unversioned historical layout remains conservative: 8/9 were duplicated stairs/lift.
   const legacy={...before,written:[8,9]};delete legacy.a2HousingRowsVersion;await seed(legacy);await reopen();
   assert.equal(await next.isEnabled(),false);assert.match(await loc('a2CardProgress').textContent(),/8 \/ 10/);
   // On normal return the UI has already selected the first missing required card.
   assert.equal(await loc('integratedCardHungarian').textContent(),'otthonos');
   await loc('integratedCardFlip').click();await loc('integratedCardNext').click();
   assert.equal(await loc('integratedCardHungarian').textContent(),'Egyidősek vagyunk.');
   await loc('integratedCardFlip').click();let migrated=await checkpoint();assert.equal(migrated.a2HousingRowsVersion,2);assert.deepEqual(migrated.written,[5,6]);assert.deepEqual(migrated.flipped,[0,1,2,3,4,5,6,7,8,9]);
   await reopen();assert.equal(await next.isEnabled(),true);assert.deepEqual(await checkpoint(),migrated);
   // Other levels: no A2 version field written or mapping applied.
   await p.goto('https://lajkogabor1968.github.io/magyar-orosz/index.html?level=A1&lesson=1&v=20261226-housing-checkpoint',{waitUntil:'domcontentloaded'});
   await p.waitForFunction(()=>document.querySelector('#integratedLessonLevel')?.textContent==='A1');
   await loc('integratedFlashcardOpen').click();await loc('integratedCardFlip').click();
   const a1=await p.evaluate(key=>JSON.parse(localStorage.getItem(key)||'{}')['A1:0'],ckey);assert.ok(a1);assert.equal(a1.a2HousingRowsVersion,undefined);
   assert.deepEqual(await checkpoint(),migrated);assert.equal(errors.length,0);
   console.log('HOUSING PASS',width,'fresh 10/10 retained, legacy mapped once, current written 8/9 retained, A1 unchanged');
  }
 }catch(e){console.log('FAIL',width,String(e.stack||e));failures.push({width,error:String(e)});}
 await c.close();
 }));
}finally{await browser.close();}
console.log('HOUSING SUMMARY',JSON.stringify({expected:selected.length*2,passed:selected.length*2-failures.length,failures}));if(failures.length)process.exitCode=1;
