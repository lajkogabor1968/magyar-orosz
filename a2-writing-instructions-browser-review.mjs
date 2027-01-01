import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import {chromium} from 'playwright';
import {revealA2CompositionInstructions} from './a2-writing-test-helper.mjs';
const folder=path.resolve(process.env.A2_REVIEW_DIR||'.')+path.sep;
const read=f=>fs.readFileSync(folder+f,'utf8');
const book=read('lesson-book.js'),courses=JSON.parse(book.match(/const courses=(\{[\s\S]*?\});\nconst dialogueTranslations=/)[1]);
assert(book.includes("optional.id='a2CompositionOptional'"),'Use candidate, not baseline');
const env={window:{}};vm.runInNewContext(read('a2-guided-lessons.js'),env);
const units=[...courses.A2,...env.window.A2Units.map(u=>u.lesson)];assert.equal(units.length,46);
const selected=(process.env.A2_INSTRUCTIONS_ONLY||units.map((_,i)=>i+1).join(',')).split(',').map(Number);
const lanes=Number(process.env.A2_INSTRUCTIONS_SHARDS||2);
const origin='https://lajkogabor1968.github.io/magyar-orosz/';
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE,proxy:process.env.HTTPS_PROXY?{server:new URL(process.env.HTTPS_PROXY).origin}:undefined});
const passes=[],controls=[],failures=[];
try{await Promise.all([320,820].flatMap(width=>Array.from({length:lanes},(_,lane)=>async()=>{
 const group=selected.filter((_,i)=>i%lanes===lane);if(!group.length)return;
 const ctx=await browser.newContext({locale:'ru-RU',viewport:{width,height:800},serviceWorkers:'block',ignoreHTTPSErrors:true});
 await ctx.route(origin+'**',async r=>{
  const rel=decodeURIComponent(new URL(r.request().url()).pathname.slice(new URL(origin).pathname.length));
  const file=path.resolve(folder,rel||'index.html');
  if(file.startsWith(folder)&&fs.existsSync(file)&&fs.statSync(file).isFile())return r.fulfill({path:file});
  return r.continue();
 });
 await ctx.addInitScript(()=>{
  if(!localStorage.getItem('magyarorosz.lesson-route.v1'))localStorage.setItem('magyarorosz.lesson-route.v1',JSON.stringify({A2:{lessonIndex:4,step:3},completed:{'A2:1':{score:9,max:10,bestScore:10,bestMax:10}},a2LessonStages:{4:3}}));
  if(!localStorage.getItem('magyarorosz.lesson-writing.v1'))localStorage.setItem('magyarorosz.lesson-writing.v1',JSON.stringify({'A2:45':'Saját piszkozat.','A1:0':'Ez egy telefon.'}));
 });
 const p=await ctx.newPage(),errors=[];p.setDefaultTimeout(15000);p.on('pageerror',e=>errors.push(String(e)));
 const input=p.locator('#integratedCompositionText'),prompt=p.locator('#integratedCompositionPrompt'),panel=p.locator('details#a2CompositionOptional'),summary=panel.locator(':scope > summary'),optional=panel.locator(':scope > p'),models=p.locator('details#a2WritingModels');
 const activate=async target=>{if(width===320)await target.press('Enter');else await target.click();};
 const open=async(n,level='A2')=>{
  await p.goto(origin+'index.html?review=1&level='+level+'&lesson='+(n-1)+'&section=composition',{waitUntil:'domcontentloaded',timeout:60000});
  await p.waitForFunction(n=>document.querySelector('#integratedLessonCounter')?.textContent?.startsWith('Урок '+n+' из '),n);
  await input.waitFor({state:'visible'});
 };
 const snap=()=>p.evaluate(()=>{
  const out=Object.fromEntries(Object.keys(localStorage).sort().map(k=>[k,localStorage.getItem(k)])),key='tm:habit:1:guest';
  if(out[key]){const habit=JSON.parse(out[key]);for(const [day,r] of Object.entries(habit.days||{})){delete r.ms;delete r.end;if(!Object.keys(r.answers||{}).length&&r.practiced===false&&Object.keys(r).every(k=>['answers','practiced'].includes(k)))delete habit.days[day];}
   if(!Object.keys(habit.days||{}).length&&habit.goal===5&&!Object.keys(habit.review||{}).length&&Object.keys(habit).every(k=>['days','goal','review'].includes(k)))delete out[key];else out[key]=JSON.stringify(habit);}
  return out;
 });
 const noOverflow=async()=>assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'No horizontal overflow');
 for(const n of group){try{
  await open(n);const l=units[n-1],raw=l.composition[1],at=raw.indexOf(' По желанию, устно:'),main=l.composition[0]+'. '+raw.slice(0,at),tail=raw.slice(at+1);
  assert.equal(await panel.count(),1);assert.equal(await prompt.textContent(),main);assert.equal(await panel.getAttribute('open'),null);
  assert.equal(await summary.textContent(),'Дополнительно: устная практика и повторение (по желанию)Открыть');
  const indicator=summary.locator('span');assert.equal(await indicator.getAttribute('aria-hidden'),'true');assert(await indicator.isVisible());
  assert.equal(await optional.textContent(),tail);assert.equal(await optional.isVisible(),false);assert.equal(await models.getAttribute('open'),null);assert(await input.isEditable());
  const before=await snap(),draft=await input.inputValue();await input.focus();assert.equal(await panel.getAttribute('open'),null);await noOverflow();
  if(n%2===0)assert.equal(await revealA2CompositionInstructions(p),l.composition[0]+'. '+raw);
  else{await activate(summary);assert.equal(await prompt.textContent()+' '+await optional.textContent(),l.composition[0]+'. '+raw);}
  assert(await optional.isVisible());assert.equal(await models.getAttribute('open'),null);await noOverflow();
  await activate(summary);assert.equal(await optional.isVisible(),false);assert.equal(await input.inputValue(),draft);assert.deepEqual(await snap(),before);
  if(n===4||n===46){
   // Normal structural writing check succeeds without opening either optional disclosure.
   const valid=l.composition[2].split(/\s+\/\s+/).join(' ');
   await input.fill(valid);await activate(p.locator('#integratedCompositionCheck'));
   assert.match(await p.locator('#integratedCompositionFeedback').textContent(),/Формальные условия выполнены/);
   assert(await p.locator('#integratedStepNext').isEnabled());assert.equal(await panel.getAttribute('open'),null);assert.equal(await models.getAttribute('open'),null);
   const after=await snap(),key='magyarorosz.lesson-writing.v1';
   assert.equal(JSON.parse(after[key])['A2:'+(n-1)],valid);assert.deepEqual({...after,[key]:before[key]},before);
   await p.reload({waitUntil:'domcontentloaded'});await input.waitFor({state:'visible'});assert.equal(await input.inputValue(),valid);assert.equal(await panel.getAttribute('open'),null);
   controls.push({width,n,type:'no optional gate'});
  }
  assert.equal(errors.length,0);passes.push([width,n]);console.log('PASS',width,n,raw.length,'→',at);
 }catch(e){failures.push({width,n,error:String(e.stack||e).slice(0,900),errors});console.log('FAIL',JSON.stringify(failures.at(-1)));}}
 if(lane===0){try{
  // Actual same-document lesson switch removes old optional content and never persists disclosure state.
  await open(4);await revealA2CompositionInstructions(p);
  const menu=p.locator('details#lessonMenu');
  if(await menu.getAttribute('open')===null)await activate(menu.locator(':scope > summary'));
  assert(await p.locator('#integratedLessonSelect').isVisible());
  await p.locator('#integratedLessonSelect').selectOption({value:'4'});
  await p.waitForFunction(()=>document.querySelector('#integratedLessonCounter')?.textContent?.startsWith('Урок 5 из '));
  assert.equal(await panel.count(),1);assert.equal(await panel.getAttribute('open'),null);
  assert.equal(await optional.textContent(),units[4].composition[1].slice(units[4].composition[1].indexOf('По желанию, устно:')));
  controls.push({width,n:5,type:'same document switch'});
  await open(1,'A1');assert.equal(await panel.count(),0);assert.equal(await prompt.textContent(),courses.A1[0].composition[0]+'. '+courses.A1[0].composition[1]);
  assert.equal(await input.inputValue(),'Ez egy telefon.');assert(await p.locator('#integratedCompositionSelfcheck').isVisible());assert.equal(errors.length,0);
  controls.push({width,level:'A1',type:'original full prompt'});console.log('A1 GUARD PASS',width);
 }catch(e){failures.push({width,control:true,error:String(e.stack||e).slice(0,900)});console.log('FAIL CONTROL',JSON.stringify(failures.at(-1)));}}
 await ctx.close();
}) .map(f=>f())));}
finally{await browser.close();}
console.log('SUMMARY',JSON.stringify({expected:selected.length*2,passed:passes.length,controls,failures}));assert.equal(passes.length,selected.length*2);assert.equal(failures.length,0);
