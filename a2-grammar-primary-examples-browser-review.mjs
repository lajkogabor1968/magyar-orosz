import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import {chromium} from 'playwright';
import {revealA2GrammarExamples} from './a2-writing-test-helper.mjs';
const folder=path.resolve(process.env.A2_REVIEW_DIR||'.')+path.sep;
const read=f=>fs.readFileSync(folder+f,'utf8');
const book=read('lesson-book.js'),courses=JSON.parse(book.match(/const courses=(\{[\s\S]*?\});\nconst dialogueTranslations=/)[1]);
assert(book.includes("extra.id='a2AdditionalGrammarExamples'"));
const checks=vm.runInNewContext('('+book.match(/const checks=(\{[\s\S]*?\});/)[1]+')');
const env={window:{}};
for(const f of ['data.js','ecl-vocab.js','quizlet-reviewed.js','quizlet-reviewed-2.js','quizlet-reviewed-3.js','quizlet-lesson-links.js','a1a2-tankonyvi-kiegeszites.js','a2-guided-lessons.js'])vm.runInNewContext(read(f),env);
// The existing shared runtime enriches the three core tables before adding A2Units.
env.window.TanmuhelyLinkQuizletLessons?.(courses);
env.window.TanmuhelyEnrichA1A2?.(courses);
const units=[...courses.A2.map((lesson,i)=>({lesson,id:'core-'+(i+1),check:checks['A2:'+i]})),...env.window.A2Units];
const original=JSON.parse(read('a2-grammar-primary-prefixes.json')).rows;
const selected=(process.env.A2_GRAMMAR_PRIMARY_ONLY||units.map((_,i)=>i+1).join(',')).split(',').map(Number);
const lanes=Number(process.env.A2_GRAMMAR_PRIMARY_SHARDS||4),origin='https://lajkogabor1968.github.io/magyar-orosz/';
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE,proxy:process.env.HTTPS_PROXY?{server:new URL(process.env.HTTPS_PROXY).origin}:undefined});
const passes=[],controls=[],failures=[];
try{await Promise.all([320,820].flatMap(width=>Array.from({length:lanes},(_,lane)=>async()=>{
 const group=selected.filter((_,i)=>i%lanes===lane);if(!group.length)return;
 const ctx=await browser.newContext({locale:'ru-RU',viewport:{width,height:800},serviceWorkers:'block',ignoreHTTPSErrors:true});
 let mutate=false;
 await ctx.route(origin+'**',async r=>{
  const rel=decodeURIComponent(new URL(r.request().url()).pathname.slice(new URL(origin).pathname.length));
  if(mutate&&rel==='a2-guided-lessons.js')return r.fulfill({contentType:'application/javascript; charset=utf-8',body:read(rel)+"\nwindow.A2Units[0].lesson.grammarTable[0][1]+=' TEST CHANGE';"});
  const file=path.resolve(folder,rel||'index.html');
  if(file.startsWith(folder)&&fs.existsSync(file)&&fs.statSync(file).isFile())return r.fulfill({path:file});
  return r.continue();
 });
 await ctx.addInitScript(()=>{
  if(!localStorage.getItem('magyarorosz.lesson-route.v1'))localStorage.setItem('magyarorosz.lesson-route.v1',JSON.stringify({A2:{lessonIndex:4,step:3},completed:{'A2:1':{score:9,max:10,bestScore:10,bestMax:10}},a2LessonStages:{4:3}}));
  if(!localStorage.getItem('magyarorosz.lesson-writing.v1'))localStorage.setItem('magyarorosz.lesson-writing.v1',JSON.stringify({'A2:45':'Saját piszkozat.','A1:0':'Ez egy telefon.'}));
 });
 const p=await ctx.newPage(),errors=[];p.setDefaultTimeout(15000);p.on('pageerror',e=>errors.push(String(e)));
 const target=p.locator('#integratedGrammarExamples'),base=target.locator(':scope > div.a2-learning-pair'),panel=p.locator('details#a2AdditionalGrammarExamples'),summary=panel.locator(':scope > summary'),more=panel.locator('.a2-learning-pair'),recall=p.locator('#a2ContextRecall'),practice=p.locator('#a2GrammarProduction'),game=p.locator('#a2SentenceBuilder');
 const activate=async target=>{if(width===320)await target.press('Enter');else await target.click();};
 const open=async(n,level='A2')=>{
  await p.goto(origin+'index.html?review=1&level='+level+'&lesson='+(n-1)+'&section=grammar',{waitUntil:'domcontentloaded',timeout:60000});
  await p.waitForFunction(n=>document.querySelector('#integratedLessonCounter')?.textContent?.startsWith('Урок '+n+' из '),n);
  await p.locator('#integratedGrammarQuestion').waitFor({state:'visible'});
 };
 const snap=()=>p.evaluate(()=>{
  const out=Object.fromEntries(Object.keys(localStorage).sort().map(k=>[k,localStorage.getItem(k)])),key='tm:habit:1:guest';
  if(out[key]){const habit=JSON.parse(out[key]);for(const [day,r] of Object.entries(habit.days||{})){delete r.ms;delete r.end;if(!Object.keys(r.answers||{}).length&&r.practiced===false&&Object.keys(r).every(k=>['answers','practiced'].includes(k)))delete habit.days[day];}
   if(!Object.keys(habit.days||{}).length&&habit.goal===5&&!Object.keys(habit.review||{}).length&&Object.keys(habit.days||{}).length===0&&Object.keys(habit).every(k=>['days','goal','review'].includes(k)))delete out[key];else out[key]=JSON.stringify(habit);}
  return out;
 });
 const saved=()=>p.evaluate(()=>({completed:JSON.parse(localStorage.getItem('magyarorosz.lesson-route.v1')||'{}').completed,drafts:localStorage.getItem('magyarorosz.lesson-writing.v1')}));
 const readPairs=async loc=>loc.evaluateAll(nodes=>nodes.map(x=>[x.querySelector(':scope > p[lang=hu]').textContent,...[...x.querySelectorAll(':scope > details p[lang=ru]')].map(y=>y.textContent)]));
 const noOverflow=async()=>assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'No horizontal overflow');
 for(const n of group){try{
  await open(n);const u=units[n-1],rows=JSON.parse(JSON.stringify(u.lesson.grammarTable)),count=original[u.id]?.length??rows.length,extras=rows.length-count;
  assert.equal(await base.count(),count);assert.deepEqual(await readPairs(base),rows.slice(0,count));
  assert.equal(await base.first().isVisible(),true);
  assert.equal(await recall.count(),1);assert.equal(await recall.locator('details').getAttribute('open'),null);
  assert.equal(await practice.getAttribute('open'),null);assert.equal(await practice.locator(':scope > section').count(),rows.length);assert.equal(await game.getAttribute('open'),null);
  assert.equal(await p.locator('#integratedGrammarQuestion').textContent(),u.check.q);
  const opts=p.locator('#integratedGrammarOptions button'),next=p.locator('#integratedStepNext'),correct=u.check.a[u.check.ok];
  assert.deepEqual((await opts.allTextContents()).sort(),Array.from(u.check.a).sort());assert(await next.isDisabled());
  const before=await snap(),beforeMandatory=await saved();await noOverflow();
  if(extras){
   assert.equal(await panel.count(),1);assert.equal(await panel.getAttribute('open'),null);assert.equal(await more.count(),extras);
   assert.equal(await summary.textContent(),'Дополнительные примеры (по желанию) · '+extras+'Открыть');
   assert.equal(await more.first().isVisible(),false);assert.deepEqual(await readPairs(more),rows.slice(count));
   if(n%2===0)await revealA2GrammarExamples(p);else await activate(summary);
   assert(await more.first().isVisible());assert(await more.last().isVisible());
   for(const i of new Set([0,extras-1])){
    const d=more.nth(i).locator('details');assert.equal(await d.getAttribute('open'),null);
    await activate(d.locator('summary'));assert.equal(await d.locator('p[lang=ru]').first().isVisible(),true);
    assert.deepEqual(await d.locator('p[lang=ru]').allTextContents(),rows[count+i].slice(1));
   }
   await noOverflow();await activate(summary);assert.equal(await more.first().isVisible(),false);
  }else assert.equal(await panel.count(),0);
  assert.equal(await practice.getAttribute('open'),null);assert.equal(await recall.locator('details').getAttribute('open'),null);
  assert.deepEqual(await snap(),before,'Optional examples must not change any learner results');
  assert(await next.isDisabled());const wrong=u.check.a.find((_,i)=>i!==u.check.ok);
  await activate(opts.getByText(wrong,{exact:true}));assert(await next.isDisabled());
  assert.match(await p.locator('#integratedGrammarFeedback').textContent(),/Пока неверно/);
  await activate(opts.getByText(correct,{exact:true}));assert(await next.isEnabled());
  assert.match(await p.locator('#integratedGrammarFeedback').textContent(),/Верно/);
  if(extras)assert.equal(await panel.getAttribute('open'),null);
  assert.deepEqual(await saved(),beforeMandatory,'Explicit grammar answer must not alter completed lesson score or writing draft');
  assert.equal(errors.length,0);passes.push([width,n,count,extras]);console.log('PASS',width,n,count,extras);
 }catch(e){failures.push({width,n,error:String(e.stack||e).slice(0,1000),errors});console.log('FAIL',JSON.stringify(failures.at(-1)));}}
 if(lane===0){try{
  // Fail-open real browser probe: if exact prefix changes in future, do not hide any rows.
  mutate=true;await open(4);assert.equal(await panel.count(),0);assert.equal(await base.count(),units[3].lesson.grammarTable.length);assert.match((await readPairs(base))[0][1],/TEST CHANGE/);mutate=false;
  controls.push({width,type:'fail-open changed prefix'});
  await open(4);await revealA2GrammarExamples(p);const menu=p.locator('details#lessonMenu');
  if(await menu.getAttribute('open')===null)await activate(menu.locator(':scope > summary'));
  await p.locator('#integratedLessonSelect').selectOption({value:'4'});
  await p.waitForFunction(()=>document.querySelector('#integratedLessonCounter')?.textContent?.startsWith('Урок 5 из '));
  assert.equal(await panel.count(),1);assert.equal(await panel.getAttribute('open'),null);assert.deepEqual(await readPairs(base),original.appointment);
  controls.push({width,type:'same document switch'});
  await open(1,'A1');assert.equal(await panel.count(),0);assert(await target.isVisible());assert.equal(errors.length,0);
  controls.push({width,type:'A1 no new panel'});console.log('GUARD PASS',width);
 }catch(e){failures.push({width,control:true,error:String(e.stack||e).slice(0,1000)});console.log('FAIL CONTROL',JSON.stringify(failures.at(-1)));}}
 await ctx.close();
}) .map(f=>f())));}
finally{await browser.close();}
console.log('SUMMARY',JSON.stringify({expected:selected.length*2,passed:passes.length,controls,failures}));assert.equal(passes.length,selected.length*2);assert.equal(failures.length,0);
