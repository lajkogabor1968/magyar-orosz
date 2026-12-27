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
const first=Number(process.env.A2_VOCAB_FIRST||24),last=Number(process.env.A2_VOCAB_LAST||28);
assert.ok(first>=24&&last>=first&&last<=46);
const expected=(last-first+1)*2;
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
  for(let n=first;n<=last;n++){
   try{
    const u=units[n-4],r=readings[u.id],added=u.lesson.grammarTable.slice(n===46?4:3);
    await open(n,'grammar');await p.locator('#lessonGrammar').waitFor({state:'visible'});
    const practice=p.locator('#a2GrammarProduction');await practice.locator(':scope > summary').click();
    const before=await snap();
    for(const [hu,ru] of added){
     const section=practice.locator('section').filter({hasText:ru});
     const input=section.locator('input'),check=section.getByRole('button',{name:'Проверить образец'});
     await input.fill('zzz');await check.click();assert.match(await section.locator('p[aria-live]').textContent(),/Другие правильные формулировки возможны/);
     await input.fill(hu);await check.click();assert.match(await section.locator('p[aria-live]').textContent(),/Совпадает с образцом/);
    }
    assert.deepEqual(await snap(),before,'Optional production must not change scores or progress');
    await open(n,'composition');const panel=p.locator('#a2IndependentReading');await panel.locator(':scope > summary').click();
    for(const [hu,ru] of r.lines){
     const row=panel.locator('.a2-learning-pair').filter({hasText:hu});
     const detail=row.locator('details');await detail.locator('summary').focus();await detail.locator('summary').press('Enter');
     assert.ok((await detail.textContent()).includes(ru));assert.equal(await detail.getAttribute('open'),'');
    }
    const beforeReading=await snap(),opts=panel.locator('.lesson-answer-options button');
    await opts.getByText(r.options.find((_,i)=>i!==r.answer),{exact:true}).click();
    assert.match(await panel.locator('p[aria-live]').textContent(),/Пока неверно/);
    await opts.getByText(r.options[r.answer],{exact:true}).click();
    assert.match(await panel.locator('p[aria-live]').textContent(),/Верно/);
    assert.deepEqual(await snap(),beforeReading,'Optional reading must not change scores or progress');
    assert.deepEqual(errors,[]);console.log('PASS',width,n,added.length,'new productive forms; 5 translations; wrong→right, no saved changes');
   }catch(e){failures.push({width,n,error:String(e)});console.log('FAIL',width,n,String(e));}
  }
  await c.close();
 }));
} finally{await browser.close();}
console.log('SUMMARY',JSON.stringify({expected,passed:expected-failures.length,failures}));assert.equal(failures.length,0);
