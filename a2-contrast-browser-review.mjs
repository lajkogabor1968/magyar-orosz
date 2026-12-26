import {chromium} from 'playwright';
import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';
import assert from 'node:assert/strict';
// Optional error-specific exercises; never write score or main grammar checkpoint.
const folder=path.resolve(process.env.A2_REVIEW_DIR||'.')+path.sep;
const read=f=>fs.readFileSync(folder+f,'utf8');
const book=process.env.A2_CONTRAST_BOOK||'lesson-book.contrast-review.js';
const short=process.env.A2_CONTRAST_SHORT==='1';
const numbers=(process.env.A2_CONTRAST_NUMBERS||'4,11,13,16,18,20,22,23,25,27,29,31,33,35,37,39,44,45').split(',').map(Number);
const total=2*(numbers.length+2);
const source=read(book),checks=vm.runInNewContext('('+source.match(/const checks=(\{[\s\S]*?\});/)[1]+')');
const ctx={window:{}};vm.runInNewContext(read('a2-guided-lessons.js'),ctx);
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
 const next=p.locator('#integratedStepNext'),opts=p.locator('#integratedGrammarOptions button'),panel=p.locator('#a2ContrastRepair'),main=p.locator('#integratedGrammarQuestion');
 const snap=()=>p.evaluate(()=>Object.fromEntries(['magyarorosz.lesson-route.v1','magyarorosz.lesson-checkpoint.v1','magyarorosz.lesson-quiz.v1'].map(k=>[k,localStorage.getItem(k)])));
 const open=(level,n)=>p.goto('https://lajkogabor1968.github.io/magyar-orosz/index.html?review=1&level='+level+'&lesson='+(n-1)+'&section=grammar&v=20261225-a2-contrast',{waitUntil:'domcontentloaded',timeout:60000});
 for(const n of numbers){
  const u=ctx.window.A2Units[n-4],check=u.check;
  try{
   const before=errors.length;await open('A2',n);
   await p.waitForFunction(({counter,heading})=>document.querySelector('#integratedLessonCounter')?.textContent===counter&&document.querySelector('#integratedLessonHeading')?.textContent===heading,{counter:'Урок '+n+' из 46',heading:u.lesson.title});
   assert.equal(await main.textContent(),check.q);assert.equal(await next.isDisabled(),true);
   for(const i of Object.keys(check.a2Repair).map(Number)){
    await opts.getByText(check.a[i],{exact:true}).click();await panel.waitFor({state:'visible'});
    const repair=check.a2Repair[i],input=panel.getByRole('textbox'),status=panel.getByRole('status'),button=panel.getByRole('button',{name:'Проверить',exact:true});
    assert.ok((await panel.textContent()).includes(repair.reason));
    assert.ok((await panel.textContent()).includes(repair.q));
    assert.ok((await panel.textContent()).includes('По желанию. Это тренировка без баллов.'));
    assert.equal(await next.isDisabled(),true);
    const previous=await snap();
    // Check both authored common-error explanations, not just the first one.
    for(const bad of Object.keys(repair.common)){
     await input.fill(bad);await button.click();assert.ok((await status.textContent()).includes(repair.common[bad]));assert.equal(await button.isEnabled(),true);
     const badSentence=repair.answers[1].split(' ').map(word=>word.toLocaleLowerCase('hu-HU')===repair.answers[0].toLocaleLowerCase('hu-HU')?bad:word).join(' ');
     await input.fill(badSentence+'.');await input.press('Enter');assert.ok((await status.textContent()).includes(repair.common[bad]));assert.equal(await button.isEnabled(),true);
    }
    await input.fill('Más szöveg');await input.press('Enter');assert.match(await status.textContent(),/Возможны другие верные фразы/);assert.equal(await button.isEnabled(),true);
    if(n===31&&i===2){
     await input.fill('szukek');await button.click();assert.match(await status.textContent(),/гласных/);
    }
    // One alternative full clause in each responsive profile, or exact short form.
    const expected=repair.answers[short?0:width===320?1:2];
    await input.fill(expected+(short?'':'.'));await input.press('Enter');assert.match(await status.textContent(),/✓ Верно!/);
    assert.ok((await status.textContent()).includes(repair.why));assert.equal(await button.isDisabled(),true);
    assert.equal(await next.isDisabled(),true);assert.deepEqual(await snap(),previous);
    console.log('TRANSFER PASS',width,n,i,expected);
   }
   await opts.getByText(check.a[check.ok],{exact:true}).click();assert.equal(await next.isEnabled(),true);
   assert.match(await p.locator('#integratedGrammarFeedback').textContent(),/Верно/);
   assert.equal(errors.length,before);
   console.log('PASS',width,n,'two targeted repairs, alternatives, source gate unchanged');
  }catch(e){const fail={width,n,error:String(e.stack||e).slice(0,1200),errors:errors.slice(-3)};failures.push(fail);console.log('FAIL',JSON.stringify(fail));}
 }
 // Confirm optionality in this isolated profile by reopening a cleared synthetic
 // grammar checkpoint, choosing a wrong answer, and skipping the transfer entirely.
 try{
  await p.evaluate(()=>{const key='magyarorosz.lesson-checkpoint.v1',s=JSON.parse(localStorage.getItem(key)||'{}');delete s['A2:22'];localStorage.setItem(key,JSON.stringify(s));});
  await open('A2',23);await p.waitForFunction(()=>document.querySelector('#integratedLessonCounter')?.textContent==='Урок 23 из 46');
  const q=ctx.window.A2Units[19].check;
  await opts.getByText(q.a[1],{exact:true}).click();await panel.waitFor({state:'visible'});
  assert.equal(await panel.getByRole('textbox').inputValue(),'');
  await opts.getByText(q.a[q.ok],{exact:true}).click();assert.equal(await next.isEnabled(),true);
  console.log('SKIP PASS',width,'optional transfer left unanswered, main question unlocks');
 }catch(e){const fail={width,control:'skip',error:String(e.stack||e).slice(0,1200),errors:errors.slice(-3)};failures.push(fail);console.log('FAIL',JSON.stringify(fail));}
 // A1 control: original wrong-answer renderer still works without the A2 section.
 try{
  const before=errors.length;await open('A1',1);
  await p.waitForFunction(()=>document.querySelector('#integratedLessonLevel')?.textContent==='A1'&&document.querySelector('#integratedLessonCounter')?.textContent==='Урок 1 из 46');
  const q=checks['A1:0'];await opts.getByText(q.a.find((_,i)=>i!==q.ok),{exact:true}).click();
  assert.equal(await panel.count(),0);assert.equal(await next.isDisabled(),true);
  await opts.getByText(q.a[q.ok],{exact:true}).click();assert.equal(await next.isEnabled(),true);assert.equal(errors.length,before);
  console.log('A1 PASS',width);
 }catch(e){const fail={width,control:'A1',error:String(e.stack||e).slice(0,1200),errors:errors.slice(-3)};failures.push(fail);console.log('FAIL',JSON.stringify(fail));}
 await c.close();
 }));
}finally{await browser.close();}
console.log('CONTRAST SUMMARY',JSON.stringify({expected:total,passed:total-failures.length,failures}));if(failures.length)process.exitCode=1;
