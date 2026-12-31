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
const changed={
 1:[1],2:[0],4:[3],5:[3],15:[3],17:[2,3],18:[1],20:[1],24:[3],25:[2,3],28:[1,2],29:[2,6],37:[2],38:[4],39:[0,2],40:[3],45:[1]
};
const selected=Object.keys(changed).map(Number);
const expected=selected.length*2;
const origin='https://lajkogabor1968.github.io/magyar-orosz/';
try {
 await Promise.all([320,820].map(async width=>{
  const c=await browser.newContext({locale:'ru-RU',viewport:{width,height:800},serviceWorkers:'block',ignoreHTTPSErrors:true});
  await c.route(origin+'**',async r=>{
   const rel=decodeURIComponent(new URL(r.request().url()).pathname.slice(new URL(origin).pathname.length));
   const file=path.resolve(folder,rel||'index.html');
   if(file.startsWith(folder)&&fs.existsSync(file)&&fs.statSync(file).isFile())return r.fulfill({path:file});
   return r.continue();
  });
  await c.addInitScript(()=>{
   if(!localStorage.getItem('magyarorosz.lesson-route.v1'))localStorage.setItem('magyarorosz.lesson-route.v1',JSON.stringify({A2:{lessonIndex:4,step:3},completed:{'A2:1':{score:9,max:10,bestScore:10,bestMax:10}},a2LessonStages:{4:3}}));
   if(!localStorage.getItem('magyarorosz.lesson-writing.v1'))localStorage.setItem('magyarorosz.lesson-writing.v1',JSON.stringify({'A2:11':'Szeretném felpróbálni.'}));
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
  const activate=async loc=>{await loc.focus();await loc.press('Enter');};
  const open=async(n,section)=>{
   await p.goto(origin+'index.html?review=1&level=A2&lesson='+(n-1)+'&section='+section,{waitUntil:'domcontentloaded',timeout:60000});
   await p.waitForFunction(n=>document.querySelector('#integratedLessonCounter')?.textContent==='Урок '+n+' из 46',n);
  };
  for(const n of selected){
   try{
    const u=units[n-4],id=n<4?'core-'+n:u.id,items=drills[id];
    if(items.length===8){
     await open(n,'grammar');const panel=p.locator('#a2GrammarDrill');
     await activate(panel.locator(':scope > summary'));const before=await snap();
     assert.equal(items.length,8);
     for(const [i,[prompt,right,wrong1,wrong2,why]] of items.entries()){
      assert.equal(await panel.locator('p[role=status]').textContent(),'Вопрос '+(i+1)+' / 8');
      assert.ok(await panel.getByText(prompt,{exact:true}).isVisible());
      const choice=panel.locator('.lesson-actions button'),feedback=panel.locator('p[aria-live]');
      assert.equal(await choice.count(),3);
      if(changed[n].includes(i)){
       await activate(choice.getByText(wrong1,{exact:true}));
       assert.match(await feedback.textContent(),/Попробуйте ещё раз/);
       assert.equal(await choice.getByText(wrong1,{exact:true}).isDisabled(),true);
       assert.equal(await panel.getByRole('button',{name:'Далее',exact:true}).isVisible(),false);
      }
      await activate(choice.getByText(right,{exact:true}));
      assert.equal(await feedback.textContent(),'✓ Верно. '+why);
      await activate(panel.getByRole('button',{name:'Далее',exact:true}));
     }
     assert.equal(await panel.locator('p[role=status]').textContent(),'С первого раза: '+(8-changed[n].length)+' / 8');
     await activate(panel.getByRole('button',{name:'Повторить',exact:true}));
     assert.equal(await panel.locator('p[role=status]').textContent(),'Вопрос 1 / 8');
     assert.deepEqual(await snap(),before,'Sprint cannot write lesson scores or progress');
    }
    if(n===18){
     // The existing mandatory guided feedback is a separate, preserved #60 correction.
     // Its exact Russian string and the unchanged HU data are also verified in the Node test.
     assert.match(items[1][4],/Fáj a lábam/);
     // Open the mandatory grammar question, choose the specific wrong option
     // with Feje, then try the optional contrast practice in the genuine renderer.
     const wrong=p.locator('#integratedGrammarOptions button').filter({hasText:/^feje$/});
     assert.equal(await wrong.count(),1);
     await activate(wrong);
     const repair=p.locator('#a2ContrastRepair');
     await repair.waitFor({state:'visible'});
     await repair.locator('input').fill('lábam');
     await activate(repair.getByRole('button',{name:'Проверить',exact:true}));
     assert.match(await repair.getByRole('status').textContent(),/одну ногу, и обе ноги.*Fáj a lábam/);
     await repair.locator('input').fill('lábaim');
     await activate(repair.getByRole('button',{name:'Проверить',exact:true}));
     assert.match(await repair.getByRole('status').textContent(),/✓ Верно/);
    }
    assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'No horizontal overflow');
    assert.deepEqual(errors,[]);console.log('PASS',width,n,'8 sprint items, corrected rows wrong→right, first-try count, retry, no writes');
   }catch(e){failures.push({width,n,error:String(e)});console.log('FAIL',width,n,String(e));}
  }
  await c.close();
 }));
} finally{await browser.close();}
console.log('SUMMARY',JSON.stringify({expected,passed:expected-failures.length,failures}));assert.equal(failures.length,0);
