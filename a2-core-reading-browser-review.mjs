import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import {chromium} from 'playwright';
const folder=path.resolve(process.env.A2_REVIEW_DIR||'.')+path.sep;
const book=fs.readFileSync(folder+'lesson-book.js','utf8');
assert(book.includes("const id=lessonIndex<3?'core-'+(lessonIndex+1):window.A2Units?.[lessonIndex-3]?.id;\n const reading=window.A2IndependentReading?.[id];"),'Run against explicitly prepared candidate');
const core=JSON.parse(book.match(/const courses=(\{[\s\S]*?\});\nconst dialogueTranslations=/)[1]);
const data={window:{}};vm.runInNewContext(fs.readFileSync(folder+'a2-guided-lessons.js','utf8'),data);
const units=[...core.A2.map((lesson,i)=>({lesson,id:'core-'+(i+1)})),...data.window.A2Units];
const bank=data.window.A2IndependentReading;
assert.equal(units.length,46);assert.equal(Object.keys(bank).length,46);
const origin='https://lajkogabor1968.github.io/magyar-orosz/';
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE,proxy:process.env.HTTPS_PROXY?{server:new URL(process.env.HTTPS_PROXY).origin}:undefined});
const failures=[],passes=[];
const ranges=process.env.A2_READING_ONLY?process.env.A2_READING_ONLY.split(',').map(Number):Array.from({length:46},(_,i)=>i+1);
const groups=[ranges.filter((_,i)=>i%2===0),ranges.filter((_,i)=>i%2===1)];
try{await Promise.all([320,820].flatMap(width=>groups.map(async(selected,lane)=>{
 if(!selected.length)return;
 const ctx=await browser.newContext({locale:'ru-RU',viewport:{width,height:800},serviceWorkers:'block',ignoreHTTPSErrors:true});
 await ctx.route(origin+'**',async r=>{
  const rel=decodeURIComponent(new URL(r.request().url()).pathname.slice(new URL(origin).pathname.length));
  const file=path.resolve(folder,rel||'index.html');
  if(file.startsWith(folder)&&fs.existsSync(file)&&fs.statSync(file).isFile())return r.fulfill({path:file});
  return r.continue();
 });
 await ctx.addInitScript(()=>{
  if(!localStorage.getItem('magyarorosz.lesson-route.v1'))localStorage.setItem('magyarorosz.lesson-route.v1',JSON.stringify({A2:{lessonIndex:4,step:3},completed:{'A2:1':{score:9,max:10,bestScore:10,bestMax:10}},a2LessonStages:{4:3}}));
  if(!localStorage.getItem('magyarorosz.lesson-writing.v1'))localStorage.setItem('magyarorosz.lesson-writing.v1',JSON.stringify({'A2:11':'Szeretném felpróbálni.'}));
 });
 const p=await ctx.newPage(),errors=[];p.on('pageerror',e=>errors.push(String(e)));p.setDefaultTimeout(15000);
 const open=async(n,level='A2')=>{
  await p.goto(origin+'index.html?review=1&level='+level+'&lesson='+(n-1)+'&section=composition',{waitUntil:'domcontentloaded',timeout:60000});
  await p.waitForFunction(n=>document.querySelector('#integratedLessonCounter')?.textContent?.startsWith('Урок '+n+' из '),n);
  await p.locator('#lessonReadingQuestion').waitFor({state:'visible'});
 };
 const snap=()=>p.evaluate(()=>{
  const out=Object.fromEntries(Object.keys(localStorage).sort().map(k=>[k,localStorage.getItem(k)]));
  const key='tm:habit:1:guest';
  if(out[key]){
   const habit=JSON.parse(out[key]);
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
 const panel=p.locator('#a2IndependentReading');
 for(const n of selected){
  try{
   await open(n);const u=units[n-1],r=bank[u.id],hu=Array.from(r.lines,x=>x[0]),ru=Array.from(r.lines,x=>x[1]);
   assert.equal(await panel.count(),1);
   const mainQ=p.locator('#lessonReadingQuestion'),mainA=p.locator('#lessonReadingAnswers button');
   assert.equal(await mainQ.textContent(),u.lesson.reading.q);
   assert.deepEqual((await mainA.allTextContents()).sort(),Array.from(u.lesson.reading.options).sort());
   assert.equal(await p.locator('#lessonReadingPlay').isVisible(),true);
   assert.equal(await panel.getAttribute('open'),null);
   const summary=panel.locator(':scope > summary'),pairs=panel.locator('.a2-learning-pair');
   assert.match(await summary.textContent(),/без аудио/);
   assert.equal(await pairs.count(),5);
   assert.deepEqual(await pairs.locator('p[lang=hu]').allTextContents(),hu);
   assert.deepEqual(await pairs.locator('details > p[lang=ru]').allTextContents(),ru);
   assert.equal(await pairs.first().locator('p[lang=hu]').isVisible(),false);
   const before=await snap(),mainFeedback=await p.locator('#lessonReadingFeedback').textContent();
   if(n%2===0)await activate(summary);else await summary.click();
   assert.equal(await panel.getAttribute('open'),'');
   for(let j=0;j<5;j++){
    assert.equal(await pairs.nth(j).locator('p[lang=hu]').isVisible(),true);
    assert.equal(await pairs.nth(j).locator('details').getAttribute('open'),null);
    assert.equal(await pairs.nth(j).locator('details > p[lang=ru]').isVisible(),false);
   }
   const first=pairs.first().locator('details');
   await activate(first.locator('summary'));assert.equal(await first.locator('p[lang=ru]').isVisible(),true);
   const options=panel.locator('.lesson-answer-options button'),response=panel.locator('p[aria-live=polite]');
   assert.deepEqual((await options.allTextContents()).sort(),Array.from(r.options).sort());
   assert.ok((await panel.textContent()).includes(r.q));
   const wrong=Array.from(r.options).filter((_,j)=>j!==r.answer),right=r.options[r.answer];
   await activate(options.getByText(wrong[0],{exact:true}));
   assert.match(await response.textContent(),/Пока неверно/);
   assert.equal(await options.getByText(wrong[0],{exact:true}).isDisabled(),true);
   assert.equal(await options.getByText(right,{exact:true}).isEnabled(),true);
   await activate(options.getByText(right,{exact:true}));
   assert.equal(await response.textContent(),'✓ Верно! '+r.explanation);
   for(let j=0;j<3;j++)assert.equal(await options.nth(j).isDisabled(),true);
   assert.equal(await p.locator('#lessonReadingFeedback').textContent(),mainFeedback);
   assert.deepEqual(await snap(),before,'Optional reading may not change saved lesson score, progress, review or draft');
   assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'No horizontal overflow');
   if(n<=3){
    await open(n);assert.equal(await panel.getAttribute('open'),null);
    const beforeRetry=await snap();await activate(panel.locator(':scope > summary'));
    for(const text of wrong)await activate(panel.locator('.lesson-answer-options button').getByText(text,{exact:true}));
    assert.equal(await panel.locator('p[aria-live=polite]').textContent(),'Правильный ответ: '+right+' '+r.explanation);
    for(let j=0;j<3;j++)assert.equal(await panel.locator('.lesson-answer-options button').nth(j).isDisabled(),true);
    assert.deepEqual(await snap(),beforeRetry);
   }
   assert.deepEqual(errors,[]);
   passes.push([width,n]);console.log('PASS',width,n,u.id,'five independent pairs, optional RU, wrong→right, no saved change');
  }catch(e){failures.push({width,n,error:String(e)});console.log('FAIL',width,n,String(e));}
 }
 try{const n=lane?3:1;await open(n,'A1');assert.equal(await panel.count(),0);assert.equal(await p.locator('#lessonReadingQuestion').textContent(),core.A1[n-1].reading.q);assert.deepEqual(errors,[]);passes.push([width,'A1:'+n]);console.log('PASS',width,'A1',n);}catch(e){failures.push({width,n:'A1:'+lane,error:String(e)});console.log('FAIL',width,'A1',String(e));}
 await ctx.close();
})));}finally{await browser.close();}
const expected=ranges.length*2+groups.filter(g=>g.length).length*2;
console.log('SUMMARY',JSON.stringify({expected,passed:passes.length,failures}));assert.equal(passes.length,expected);assert.equal(failures.length,0);
