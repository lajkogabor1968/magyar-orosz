import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import {chromium} from 'playwright';
const folder=path.resolve(process.env.A2_REVIEW_DIR||'.')+path.sep;
const env={window:{}};
vm.runInNewContext(fs.readFileSync(folder+'a2-clothing-roleplay.js','utf8'),env);
const only=process.env.A2_HIDDEN_TRANSFER_ONLY?.split(',');
const tasks=Object.entries(env.window.A2TransferRecall).filter(([id])=>!only||only.includes(id));
assert(tasks.length>0);if(only)assert.equal(tasks.length,only.length,'All requested cases must exist');
const origin='https://lajkogabor1968.github.io/magyar-orosz/';
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE,proxy:process.env.HTTPS_PROXY?{server:new URL(process.env.HTTPS_PROXY).origin}:undefined});
const failures=[];
try{await Promise.all([320,820].map(async width=>{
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
 const p=await ctx.newPage(),errors=[];p.on('pageerror',e=>errors.push(String(e)));
 p.setDefaultTimeout(15000);
 const open=async(n,level='A2')=>{
  await p.goto(origin+'index.html?review=1&level='+level+'&lesson='+(n-1)+'&section=dialogue',{waitUntil:'domcontentloaded',timeout:60000});
  await p.waitForFunction(n=>document.querySelector('#integratedLessonCounter')?.textContent?.startsWith('Урок '+n+' из '),n);
  await p.locator('#lessonDialogue').waitFor({state:'visible'});
 };
 const snap=()=>p.evaluate(()=>{
  const out=Object.fromEntries(Object.keys(localStorage).sort().map(k=>[k,localStorage.getItem(k)]));
  const key='tm:habit:1:guest';
  if(out[key]){
   const habit=JSON.parse(out[key]);
   // Real interaction time may legitimately tick. Normalize only time, not answers, results or review.
   for(const [day,r] of Object.entries(habit.days||{})){
    delete r.ms;delete r.end;
    if(!Object.keys(r.answers||{}).length&&r.practiced===false&&Object.keys(r).every(k=>['answers','practiced'].includes(k)))delete habit.days[day];
   }
   if(!Object.keys(habit.days||{}).length&&habit.goal===5&&!Object.keys(habit.review||{}).length&&Object.keys(habit).every(k=>['days','goal','review'].includes(k)))delete out[key];
   else out[key]=JSON.stringify(habit);
  }
  return out;
 });
 for(const [id,t] of tasks){
  try{
   await open(t.lesson);
   const panel=p.locator('#a2TransferRecall'),answer=panel.locator('#a2TransferAnswer'),model=answer.locator('p[lang=hu]');
   await panel.waitFor({state:'visible'});
   assert.equal(await panel.getAttribute('data-a2-transfer-recall'),id);
   assert.equal(await panel.getAttribute('open'),null);
   assert.equal(await answer.getAttribute('open'),null);
   assert.equal(await model.isVisible(),false);
   const before=await snap();
   await panel.locator(':scope > summary').focus();await panel.locator(':scope > summary').press('Enter');
   assert.equal(await panel.getAttribute('open'),'');
   assert.ok((await panel.textContent()).includes(t.prompt));
   assert.equal(await panel.locator('ol li').count(),3);
   assert.equal(await model.isVisible(),false);
   assert.ok(!(await panel.locator(':scope > p').allTextContents()).some(s=>s.includes(t.hu)),'No model in visible prompt');
   const input=panel.getByRole('textbox',{name:'Ваш ответ по-венгерски (необязательно)',exact:true});
   await input.waitFor({state:'visible'});assert.equal(await input.inputValue(),'');
   // Both voluntary paths: type a learner's own answer, or reveal directly without typing.
   if(t.lesson%2===0)await input.fill('Saját mondat.');
   assert.equal(await model.isVisible(),false);
   await answer.locator(':scope > summary').focus();await answer.locator(':scope > summary').press('Enter');
   assert.equal(await model.isVisible(),true);assert.equal(await model.textContent(),t.hu);
   assert.ok((await answer.textContent()).includes(t.ru));assert.ok((await answer.textContent()).includes(t.why));
   if(t.lesson%2===0)assert.equal(await input.inputValue(),'Saját mondat.');
   await answer.locator(':scope > summary').press('Enter');assert.equal(await model.isVisible(),false);
   assert.deepEqual(await snap(),before,'Optional recall must not save any draft or mutate progress, scores or review');
   assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'No horizontal overflow');
   assert.deepEqual(errors,[]);
   console.log('PASS',width,t.lesson,id,'optional, initially hidden model, typed or immediate reveal, no saved change');
  }catch(e){failures.push({width,id,error:String(e)});console.log('FAIL',width,id,String(e));}
 }
 // Controls preserve the old roleplay and ensure no transfer UI appears in A1.
 for(const [lesson,id] of [[4,'a2ParcelRoleplay'],[5,'a2AppointmentRoleplay'],[12,'a2ClothingRoleplay']]){
  try{await open(lesson);const orig=p.locator('#'+id);await orig.waitFor({state:'visible'});assert.equal(await orig.getAttribute('open'),null);assert.equal(await p.locator('#a2TransferRecall').count(),Object.values(env.window.A2TransferRecall).some(t=>t.lesson===lesson)?1:0);
   await orig.locator(':scope > summary').click();assert.ok((await orig.locator('button').count())>0);console.log('PASS',width,lesson,'original roleplay preserved');
  }catch(e){failures.push({width,id,error:String(e)});}
 }
 try{await open(3,'A1');assert.equal(await p.locator('#a2TransferRecall').count(),0);assert.equal(await p.locator('[data-a2-roleplay]').count(),0);assert.deepEqual(errors,[]);console.log('PASS',width,'A1 control');}catch(e){failures.push({width,id:'A1',error:String(e)});}
 await ctx.close();
}));}finally{await browser.close();}
const total=(tasks.length+4)*2;
console.log('SUMMARY',JSON.stringify({expected:total,passed:total-failures.length,failures}));assert.equal(failures.length,0);
