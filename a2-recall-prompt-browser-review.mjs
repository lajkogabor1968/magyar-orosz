import {revealA2WritingModels,revealA2CompositionInstructions} from './a2-writing-test-helper.mjs';
import {chromium} from 'playwright';
import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';
import assert from 'node:assert/strict';
const folder=path.resolve(process.env.A2_REVIEW_DIR||'.')+path.sep;
const context={window:{}};
vm.runInNewContext(fs.readFileSync(folder+'a2-guided-lessons.js','utf8'),context);
const units=context.window.A2Units,readings=context.window.A2IndependentReading;
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE,proxy:process.env.HTTPS_PROXY?{server:new URL(process.env.HTTPS_PROXY).origin}:undefined});
const cache=new Map(),failures=[];
const selected=[46];
const expected=selected.length*2;
const origin='https://lajkogabor1968.github.io/magyar-orosz/';
const local=['index.html','lesson-book.js','a2-guided-lessons.js','data.js','ecl-vocab.js','quizlet-reviewed.js','quizlet-reviewed-2.js','quizlet-reviewed-3.js','quizlet-lesson-links.js','a1a2-tankonyvi-kiegeszites.js','a2-independent-listening.js'];
try {
 await Promise.all([320,820].map(async width=>{
  const c=await browser.newContext({viewport:{width,height:800},serviceWorkers:'block',ignoreHTTPSErrors:true});
  await c.route(origin+'**',async r=>{
   const url=r.request().url(),type=r.request().resourceType(),f=new URL(url).pathname.split('/').pop();
   if(local.includes(f))return r.fulfill({path:folder+f,contentType:f.endsWith('.html')?'text/html; charset=utf-8':'application/javascript; charset=utf-8'});
   if(!['script','stylesheet','image','font'].includes(type))return r.continue();
   try{
    if(!cache.has(url))cache.set(url,(async()=>{const res=await r.fetch({timeout:30000,maxRetries:2});if(!res.ok())throw Error('HTTP '+res.status());return{status:res.status(),headers:res.headers(),body:await res.body()}})());
    return await r.fulfill(await cache.get(url));
   }catch(e){cache.delete(url);console.log('ASSET ERROR',url,String(e).slice(0,120));return r.continue();}
  });
  const p=await c.newPage(),errors=[];p.setDefaultTimeout(15000);p.on('pageerror',e=>errors.push(String(e)));
  const snap=()=>p.evaluate(()=>Object.fromEntries(Object.keys(localStorage).sort().map(k=>[k,localStorage.getItem(k)])));
  const open=async(n,section)=>{
   await p.goto(origin+'index.html?review=1&level=A2&lesson='+(n-1)+'&section='+section,{waitUntil:'domcontentloaded',timeout:60000});
   await p.waitForFunction(n=>document.querySelector('#integratedLessonCounter')?.textContent==='Урок '+n+' из 46',n);
  };
  for(const n of selected){
   try{
    const u=units[n-4],prompt=u.lesson.composition[1],models=u.lesson.composition[2].split(/\s+\/\s+/);
    await open(n,'composition');
    const before=await snap(),visible=p.locator('#integratedCompositionPrompt');
    await visible.waitFor({state:'visible'});
    assert.ok((await revealA2CompositionInstructions(p)).includes(prompt));
    assert.match(await revealA2CompositionInstructions(p),/по желанию, без оценки/);
    await revealA2WritingModels(p);
    const pairs=p.locator('#a2WritingModels .a2-learning-pair');
    assert.equal(await pairs.count(),8);
    for(let i=0;i<models.length;i++){
     assert.equal(await pairs.nth(i).locator('p[lang=hu]').textContent(),models[i]);
     const d=pairs.nth(i).locator('details');assert.equal(await d.getAttribute('open'),null);
     await d.locator('summary').focus();await d.locator('summary').press('Enter');
     assert.ok((await d.textContent()).includes(u.writingTranslations[i]));
    }
    assert.deepEqual(await snap(),before,'Optional recall prompt and translation must not write progress');
    assert.deepEqual(errors,[]);
    console.log('PASS',width,n,'rail recall prompt and original 8 models; no score/storage changes');
   }catch(e){failures.push({width,n,error:String(e)});console.log('FAIL',width,n,String(e));}
  }
  await c.close();
 }));
} finally{await browser.close();}
console.log('SUMMARY',JSON.stringify({expected,passed:expected-failures.length,failures}));assert.equal(failures.length,0);
