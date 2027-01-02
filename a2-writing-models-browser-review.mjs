import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import {chromium} from 'playwright';
import {revealA2WritingModels,revealA2CompositionInstructions} from './a2-writing-test-helper.mjs';
const folder=path.resolve(process.env.A2_REVIEW_DIR||'.')+path.sep;
const book=fs.readFileSync(folder+'lesson-book.js','utf8');
assert(book.includes("const models=el('details');models.id='a2WritingModels';"),'Run against explicitly prepared candidate');
const core=JSON.parse(book.match(/const courses=(\{[\s\S]*?\});\nconst dialogueTranslations=/)[1]);
const translations=vm.runInNewContext(book.match(/const a2WritingTranslations=(\[[\s\S]*?\]);/)[1]);
const data={window:{}};vm.runInNewContext(fs.readFileSync(folder+'a2-guided-lessons.js','utf8'),data);
const units=[...core.A2.map((lesson,i)=>({lesson,writingTranslations:translations[i]})),...data.window.A2Units];
assert.equal(units.length,46);
const origin='https://lajkogabor1968.github.io/magyar-orosz/';
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE,proxy:process.env.HTTPS_PROXY?{server:new URL(process.env.HTTPS_PROXY).origin}:undefined});
const failures=[],passes=[];
const drafts=Object.fromEntries(units.map((_,i)=>['A2:'+i,'Saját piszkozat '+(i+1)+'.']));
drafts['A1:0']='Ez egy telefon.';drafts['A1:2']='Van egy családom.';
const key='magyarorosz.lesson-writing.v1';
const ranges=process.env.A2_WRITING_MODEL_ONLY?process.env.A2_WRITING_MODEL_ONLY.split(',').map(Number):Array.from({length:46},(_,i)=>i+1);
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
 await ctx.addInitScript(({drafts,key})=>{
  if(!localStorage.getItem(key))localStorage.setItem(key,JSON.stringify(drafts));
  if(!localStorage.getItem('magyarorosz.lesson-route.v1'))localStorage.setItem('magyarorosz.lesson-route.v1',JSON.stringify({A2:{lessonIndex:4,step:3},completed:{'A2:1':{score:9,max:10,bestScore:10,bestMax:10}},a2LessonStages:{4:3}}));
  if(!localStorage.getItem('magyarorosz.a1-composition-checklist.v1'))localStorage.setItem('magyarorosz.a1-composition-checklist.v1',JSON.stringify({'A1:0':[0,2]}));
 },{drafts,key});
 const p=await ctx.newPage(),errors=[];p.on('pageerror',e=>errors.push(String(e)));p.setDefaultTimeout(15000);
 const open=async(n,level='A2')=>{
  await p.goto(origin+'index.html?review=1&level='+level+'&lesson='+(n-1)+'&section=composition',{waitUntil:'domcontentloaded',timeout:60000});
  await p.waitForFunction(n=>document.querySelector('#integratedLessonCounter')?.textContent?.startsWith('Урок '+n+' из '),n);
  await p.locator('#integratedCompositionText').waitFor({state:'visible'});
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
 const input=p.locator('#integratedCompositionText');
 const activate=async loc=>{await loc.focus();await loc.press('Enter');};
 for(const n of selected){
  try{
   await open(n);const u=units[n-1],l=u.lesson,hu=l.composition[2].split(/\s+\/\s+/),ru=Array.from(u.writingTranslations);
   const panel=p.locator('details#a2WritingModels'),models=panel.locator('.a2-learning-pair');
   const summary=panel.locator(':scope > summary');
   assert.equal(await panel.count(),1);assert.equal(await panel.getAttribute('open'),null);
   assert.equal(await summary.textContent(),'Показать примеры (по желанию)');
   assert.match(await p.locator('#integratedCompositionHints').textContent(),/Анна: 1\..*2\..*3\./);
   assert.ok((await revealA2CompositionInstructions(p)).includes(l.composition[1]));
   assert.equal(await input.inputValue(),drafts['A2:'+(n-1)]);
   assert.equal(await input.isEditable(),true);
   assert.equal(await models.count(),hu.length);
   assert.deepEqual(await models.locator('p[lang=hu]').allTextContents(),hu);
   assert.deepEqual(await models.locator('details > p[lang=ru]').allTextContents(),ru);
   for(let j=0;j<hu.length;j++)assert.equal(await models.nth(j).locator('p[lang=hu]').isVisible(),false);
   const before=await snap();
   // An independent answer is available immediately; no typing prerequisite for optional examples.
   await input.focus();assert.equal(await panel.getAttribute('open'),null);
   if(n%2===0)await revealA2WritingModels(p);else await summary.click();
   assert.equal(await panel.getAttribute('open'),'');
   for(let j=0;j<hu.length;j++){
    assert.equal(await models.nth(j).locator('p[lang=hu]').isVisible(),true);
    assert.equal(await models.nth(j).locator('details').getAttribute('open'),null);
    assert.equal(await models.nth(j).locator('details > p[lang=ru]').isVisible(),false);
   }
   for(const j of new Set([0,hu.length-1])){
    const d=models.nth(j).locator('details');
    await activate(d.locator('summary'));
    assert.equal(await d.locator('p[lang=ru]').isVisible(),true);
    assert.equal(await d.locator('p[lang=ru]').textContent(),ru[j]);
   }
   await activate(summary);
   assert.equal(await panel.getAttribute('open'),null);
   assert.equal(await models.first().locator('p[lang=hu]').isVisible(),false);
   assert.equal(await input.inputValue(),drafts['A2:'+(n-1)]);
   assert.deepEqual(await snap(),before,'Reveal/close must not change any learner results or draft');
   assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'No horizontal overflow');
   if(n===34||n===46){
    // Use only simulated local storage. Existing structural checker remains truthful and voluntary hints do not gate it.
    const original=await snap();
    await input.fill('Привет.');
    await activate(p.locator('#integratedCompositionCheck'));
    assert.match(await p.locator('#integratedCompositionFeedback').textContent(),/Исправьте отмеченные пункты/);
    const valid='Tegnap Budapesten jártam. Találkoztam egy barátommal. Együtt ebédeltünk. Sétáltunk a Duna mellett. Este hazamentem. Ma korán keltem fel. Magyarul tanulok. Holnap dolgozni fogok. Szeretnék új helyeket megismerni. Jó élmény volt.';
    if(n===46){
     const sentences=valid.match(/[^.!?]+[.!?]+/g).map(s=>s.trim());
     await input.fill(sentences.slice(0,7).join(' '));
     await activate(p.locator('#integratedCompositionCheck'));
     assert.match(await p.locator('#integratedCompositionFeedback').textContent(),/Предложений: 7 \/ 8/);
     assert.equal(await p.locator('#integratedStepNext').isDisabled(),true);
     await input.fill(sentences.slice(0,8).join(' '));
     await activate(p.locator('#integratedCompositionCheck'));
     assert.match(await p.locator('#integratedCompositionFeedback').textContent(),/Предложений: 8 \/ 8/);
     assert.equal(await p.locator('#integratedStepNext').isEnabled(),true);
    }
    await input.fill(valid);
    await activate(p.locator('#integratedCompositionCheck'));
    assert.match(await p.locator('#integratedCompositionFeedback').textContent(),/✓ Формальные условия выполнены.*не полная оценка грамматики и содержания/);
    assert.equal(await p.locator('#integratedStepNext').isEnabled(),true);
    const actual=await snap(),saved=JSON.parse(actual[key]);assert.equal(saved['A2:'+(n-1)],valid);
    assert.deepEqual({...actual,[key]:original[key]},original,'Only explicit writing draft may change');
    await p.reload({waitUntil:'domcontentloaded'});await input.waitFor({state:'visible'});
    assert.equal(await input.inputValue(),valid);
    assert.equal(await p.locator('details#a2WritingModels').getAttribute('open'),null);
   }
   assert.deepEqual(errors,[]);
   passes.push([width,n]);console.log('PASS',width,n,hu.length,'initially hidden HU, optional RU, draft preserved, no reveal writes');
  }catch(e){failures.push({width,n,error:String(e)});console.log('FAIL',width,n,String(e));}
 }
 // Controls exercise the unchanged A1 path after using A2; no A2 wrapper, original hint and self-check.
 try{
  const n=lane?3:1;await open(n,'A1');assert.equal(await p.locator('#a2WritingModels').count(),0);
  assert.equal(await p.locator('#integratedCompositionHints').textContent(),'Примеры начала предложений: '+core.A1[n-1].composition[2]);
  assert.equal(await input.inputValue(),drafts['A1:'+(n-1)]);
  assert.equal(await p.locator('#integratedCompositionSelfcheck').isVisible(),true);
  if(n===1)assert.equal(await p.locator('#integratedCompositionSelfcheck input:checked').count(),2);
  assert.deepEqual(errors,[]);passes.push([width,'A1:'+n]);console.log('PASS',width,'A1',n);
 }catch(e){failures.push({width,n:'A1:'+lane,error:String(e)});console.log('FAIL',width,'A1',String(e));}
 await ctx.close();
})));}finally{await browser.close();}
const expected=ranges.length*2+groups.filter(g=>g.length).length*2;
console.log('SUMMARY',JSON.stringify({expected,passed:passes.length,failures}));assert.equal(passes.length,expected);assert.equal(failures.length,0);
