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
const grammar={"9": [8, 2], "13": [7, 1], "16": [7, 1], "17": [9, 3], "18": [7, 4], "19": [8, 2], "24": [5, 2], "25": [8, 2], "26": [4, 1], "28": [5, 2], "29": [8, 2], "30": [5, 1], "31": [7, 1], "34": [5, 1], "38": [8, 1], "43": [4, 3], "45": [4, 1]};
const selected=[9, 13, 16, 17, 18, 19, 24, 25, 26, 28, 29, 30, 31, 33, 34, 38, 43, 44, 45];
const expected=selected.length*2;
const origin='https://lajkogabor1968.github.io/magyar-orosz/';
const local=['index.html','lesson-book.js','a2-guided-lessons.js','data.js','ecl-vocab.js','quizlet-reviewed.js','quizlet-reviewed-2.js','quizlet-reviewed-3.js','quizlet-lesson-links.js','a1a2-tankonyvi-kiegeszites.js','a2-independent-listening.js','a2-grammar-drills.js'];
try {
 await Promise.all([320,820].map(async width=>{
  const c=await browser.newContext({viewport:{width,height:800},serviceWorkers:'block',ignoreHTTPSErrors:true});
  await c.route(origin+'**',async r=>{
   const url=r.request().url(),type=r.request().resourceType(),f=new URL(url).pathname.split('/').pop();
   if(f==='elevenlabs-pilot.js'){
    const manifest=[folder+f,folder+'audio/'+f].find(x=>fs.existsSync(x));
    if(manifest)return r.fulfill({path:manifest,contentType:'application/javascript; charset=utf-8'});
   }
   if(local.includes(f))return r.fulfill({path:folder+f,contentType:f.endsWith('.html')?'text/html; charset=utf-8':'application/javascript; charset=utf-8'});
   const rel=decodeURIComponent(new URL(url).pathname.slice(new URL(origin).pathname.length));const asset=path.resolve(folder,rel);if(asset.startsWith(folder)&&fs.existsSync(asset)&&fs.statSync(asset).isFile())return r.fulfill({path:asset});
   if(!['script','stylesheet','image','font'].includes(type))return r.continue();
   try{
    if(!cache.has(url))cache.set(url,(async()=>{const res=await r.fetch({timeout:30000,maxRetries:2});if(!res.ok())throw Error('HTTP '+res.status());return{status:res.status(),headers:res.headers(),body:await res.body()}})());
    return await r.fulfill(await cache.get(url));
   }catch(e){cache.delete(url);console.log('ASSET ERROR',url,String(e).slice(0,120));return r.continue();}
  });
  const p=await c.newPage(),errors=[];p.setDefaultTimeout(15000);p.on('pageerror',e=>errors.push(String(e)));
  const snap=()=>p.evaluate(()=>{
   const out=Object.fromEntries(Object.keys(localStorage).sort().map(k=>[k,localStorage.getItem(k)]));
   const key='tm:habit:1:guest';
   if(out[key]){
    const habit=JSON.parse(out[key]);
    // The existing foreground-time tracker may start a day while the optional sprint is open.
    // Preserve all goal, answer, practiced and review data in the assertion.
    for(const [day,r] of Object.entries(habit.days||{})){
     delete r.ms;delete r.end;
     if(!Object.keys(r.answers||{}).length&&r.practiced===false&&Object.keys(r).every(k=>['answers','practiced'].includes(k)))delete habit.days[day];
    }
    if(!Object.keys(habit.days||{}).length&&habit.goal===5&&!Object.keys(habit.review||{}).length&&Object.keys(habit).every(k=>['days','goal','review'].includes(k)))delete out[key];
    else out[key]=JSON.stringify(habit);
   }
   return out;
  });
  const open=async(n,section)=>{
   await p.goto(origin+'index.html?review=1&level=A2&lesson='+(n-1)+'&section='+section,{waitUntil:'domcontentloaded',timeout:60000});
   await p.waitForFunction(n=>document.querySelector('#integratedLessonCounter')?.textContent==='Урок '+n+' из 46',n);
  };
  for(const n of selected){
   try{
    const u=units[n-4];
    if(grammar[n]){
    const [tail,count]=grammar[n],added=u.lesson.grammarTable.slice(-tail-count,-tail);
    await open(n,'grammar');await p.locator('#lessonGrammar').waitFor({state:'visible'});
    const practice=p.locator('#a2GrammarProduction');await practice.locator(':scope > summary').click();
    const before=await snap();
    for(const [hu,ru,why] of added){
     const section=practice.locator('section').filter({hasText:ru});
     const input=section.locator('input'),check=section.getByRole('button',{name:'Проверить образец'});
     await input.fill('zzz');await check.click();const wrong=await section.locator('p[aria-live]').textContent();assert.match(wrong,/Другие правильные формулировки возможны/);assert.ok(wrong.includes(why));
     await input.fill(hu);await check.click();assert.match(await section.locator('p[aria-live]').textContent(),/Совпадает с образцом/);
    }
    assert.deepEqual(await snap(),before,'Optional production must not change scores or progress');
    for(const [hu,ru,why] of added){
     const pair=p.locator('#integratedGrammarExamples > .a2-learning-pair').filter({hasText:hu});
     const detail=pair.locator('details');
     assert.equal(await detail.getAttribute('open'),null);
     await detail.locator('summary').focus();await detail.locator('summary').press('Enter');
     assert.ok((await detail.textContent()).includes(ru));assert.ok((await detail.textContent()).includes(why));assert.equal(await detail.getAttribute('open'),'');
    }
    assert.deepEqual(await snap(),before,'New examples and translations must not write progress');
    }
    if([33, 44, 45].includes(n)){
     await open(n,'composition');const prompt=p.locator('#integratedCompositionPrompt');await prompt.waitFor({state:'visible'});
     assert.ok((await revealA2CompositionInstructions(p)).includes(u.lesson.composition[1]));
     assert.match(await revealA2CompositionInstructions(p),/Короткая проверка памяти.*по желанию, без оценки.*прежде чем смотреть на примеры/);
     await revealA2WritingModels(p);
     const models=p.locator('#a2WritingModels .a2-learning-pair');
     const expected=u.lesson.composition[2].split(/\s+\/\s+/);
     assert.equal(await models.count(),expected.length);
     const stored=await snap();
     for(let i=0;i<expected.length;i++){
      assert.equal(await models.nth(i).locator('p[lang=hu]').textContent(),expected[i]);
      const d=models.nth(i).locator('details');assert.equal(await d.getAttribute('open'),null);
      await d.locator('summary').focus();await d.locator('summary').press('Enter');
      assert.ok((await d.textContent()).includes(u.writingTranslations[i]));
     }
     assert.deepEqual(await snap(),stored);
    }
    assert.deepEqual(errors,[]);console.log('PASS',width,n,grammar[n]?'contrast model & keyboard RU, mismatch→match, no saved changes':'optional recall / existing writing models unchanged');
   }catch(e){failures.push({width,n,error:String(e)});console.log('FAIL',width,n,String(e));}
  }
  await c.close();
 }));
} finally{await browser.close();}
console.log('SUMMARY',JSON.stringify({expected,passed:expected-failures.length,failures}));assert.equal(failures.length,0);
