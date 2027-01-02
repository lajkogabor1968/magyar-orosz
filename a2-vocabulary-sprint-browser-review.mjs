import {revealA2WritingModels,revealA2CompositionInstructions} from './a2-writing-test-helper.mjs';
import {chromium} from 'playwright';
import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';
import assert from 'node:assert/strict';
const folder=path.resolve(process.env.A2_REVIEW_DIR||'.')+path.sep;
const context={window:{}};
vm.runInNewContext(fs.readFileSync(folder+'a2-guided-lessons.js','utf8'),context);
vm.runInNewContext(fs.readFileSync(folder+'a2-grammar-drills.js','utf8'),context);
const units=context.window.A2Units,drills=context.window.A2GrammarDrills;
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE,proxy:process.env.HTTPS_PROXY?{server:new URL(process.env.HTTPS_PROXY).origin}:undefined});
const cache=new Map(),failures=[];
const previous=[1,2,3,4,11,13,18,23,29,37,38,40,42];
const next=[5,6,7,8,9,10,12,14,15,16,26,31,41,45];
const third=[17,19,20,21,22,24,25,26,27,28,30,31,32,33,35,44];
const fourth=[32,33,34,35,36,37,39,40,41,42,43,44,45,46];
const selected=process.env.A2_SPRINT_WAVE==="fourth"?fourth:process.env.A2_SPRINT_WAVE==="third"?third:process.env.A2_SPRINT_WAVE==="next"?next:[...new Set([...previous,...next,...third,...fourth])];
const expected=selected.length*2;
const origin='https://lajkogabor1968.github.io/magyar-orosz/';
const local=['index.html','lesson-book.js','a2-guided-lessons.js','data.js','ecl-vocab.js','quizlet-reviewed.js','quizlet-reviewed-2.js','quizlet-reviewed-3.js','quizlet-lesson-links.js','a1a2-tankonyvi-kiegeszites.js','a2-independent-listening.js','a2-grammar-drills.js'];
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
    const u=units[n-4],id=n<4?'core-'+n:u.id,items=drills[id];
    if(items.length===8){
     await open(n,'grammar');const panel=p.locator('#a2GrammarDrill');
     await panel.locator(':scope > summary').click();const before=await snap();
     assert.equal(items.length,8);
     for(const [i,[prompt,right,wrong1,wrong2,why]] of items.entries()){
      assert.equal(await panel.locator('p[role=status]').textContent(),'Вопрос '+(i+1)+' / 8');
      assert.ok(await panel.getByText(prompt,{exact:true}).isVisible());
      const choice=panel.locator('.lesson-actions button'),feedback=panel.locator('p[aria-live]');
      assert.equal(await choice.count(),3);
      if(i>=4){
       await choice.getByText(wrong1,{exact:true}).click();
       assert.match(await feedback.textContent(),/Попробуйте ещё раз/);
       assert.equal(await choice.getByText(wrong1,{exact:true}).isDisabled(),true);
       assert.equal(await panel.getByRole('button',{name:'Далее',exact:true}).isVisible(),false);
      }
      await choice.getByText(right,{exact:true}).click();
      assert.equal(await feedback.textContent(),'✓ Верно. '+why);
      await panel.getByRole('button',{name:'Далее',exact:true}).click();
     }
     assert.equal(await panel.locator('p[role=status]').textContent(),'С первого раза: 4 / 8');
     await panel.getByRole('button',{name:'Повторить',exact:true}).click();
     assert.equal(await panel.locator('p[role=status]').textContent(),'Вопрос 1 / 8');
     assert.deepEqual(await snap(),before,'Sprint cannot write lesson scores or progress');
    }
    if([18,29,38,40,26,31,41,45,32,33,35,44,37,39,42,43].includes(n)){
     await open(n,'composition');const prompt=p.locator('#integratedCompositionPrompt');await prompt.waitFor({state:'visible'});
     assert.ok((await revealA2CompositionInstructions(p)).includes(u.lesson.composition[1]));
     assert.match(await revealA2CompositionInstructions(p),/Проверка памяти \(по желанию, без оценки\): прежде чем смотреть на примеры/);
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
    assert.deepEqual(errors,[]);console.log('PASS',width,n,items.length!==8?'optional recall only':'4 original + 4 extra sprint items, wrong→right, first-try count, retry, no writes');
   }catch(e){failures.push({width,n,error:String(e)});console.log('FAIL',width,n,String(e));}
  }
  await c.close();
 }));
} finally{await browser.close();}
console.log('SUMMARY',JSON.stringify({expected,passed:expected-failures.length,failures}));assert.equal(failures.length,0);
