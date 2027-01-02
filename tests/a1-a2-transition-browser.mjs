import assert from 'node:assert/strict';
import {join} from 'node:path';
const {chromium}=process.env.CODEX_PRIMARY_RUNTIME_NODE_MODULES?await import(join(process.env.CODEX_PRIMARY_RUNTIME_NODE_MODULES,'playwright/index.mjs')):await import('playwright');
const base=process.env.QA_BASE_URL||'http://127.0.0.1:8765/', width=Number(process.env.QA_WIDTH||390);
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE||undefined,headless:true,args:['--no-sandbox']});
const ctx=await browser.newContext({viewport:{width,height:800},serviceWorkers:'block'}),p=await ctx.newPage();
const route='magyarorosz.lesson-route.v1',writing='magyarorosz.lesson-writing.v1',cp='magyarorosz.lesson-checkpoint.v1';
const seed=async(withA2=true)=>p.evaluate(({route,writing,cp,withA2})=>{
 const completed=Object.fromEntries(Array.from({length:46},(_,i)=>['A1:'+i,{score:10,max:10,bestScore:10,bestMax:10,attempts:1}]));
 const s={migratedFirstUnit20261121:true,A1:{lessonIndex:45,step:0},a1LessonStages:{45:0},guidedPath:{A1:{frontier:46}},completed};
 if(withA2){
  s.A2={lessonIndex:8,step:4};s.a2LessonStages={8:4};s.guidedPath.A2={frontier:8};
  s.completed['A2:0']={score:9,max:10,bestScore:10,bestMax:10,attempts:2};
  localStorage.setItem(writing,JSON.stringify({'A2:8':'Régi A2 piszkozat.'}));
  localStorage.setItem(cp,JSON.stringify({'A2:8':{flipped:[0,1,2],written:[0,1,2],grammar:true,dialogue:true,sentence:'Korábbi mondat.'}}));
 }
 localStorage.setItem(route,JSON.stringify(s));
},{route,writing,cp,withA2});
const home=()=>p.goto(new URL('index.html?level=A1',base).href);
try{
 await home();await p.locator('#landingStart').waitFor({state:'visible'});await seed(true);await p.reload();
 await p.locator('#landingStart').waitFor({state:'visible'});
 if(process.env.QA_BASELINE){assert.equal(await p.locator('#landingStart').textContent(),'Повторить');console.log('BASELINE',width,'completed A1 primary action only repeats A1');}
 else{
  assert.match(await p.locator('#landingStart').textContent(),/Продолжить A2/);assert.match(await p.locator('#homeLessonPosition').textContent(),/A2.*Урок 9/);assert.match(await p.locator('#homeLessonGoal').textContent(),/1\..*2\..*3\..*рекомендация/);
  await p.locator('#homeRepeatA1').click();await p.locator('#integratedLessonCounter').waitFor({state:'visible'});assert.equal(await p.locator('#integratedLessonCounter').textContent(),'Урок 46 из 46');
  await p.getByRole('button',{name:'Вернуться на главную страницу'}).click();await p.locator('#landingStart').waitFor({state:'visible'});
  await p.locator('#landingStart').click();await p.locator('#integratedLessonCounter').waitFor({state:'visible'});
  assert.equal(await p.locator('#integratedLessonCounter').textContent(),'Урок 9 из 46');assert.match(await p.locator('#integratedRouteProgress').textContent(),/Этап 5 из 6/);
  assert.equal(await p.locator('#integratedCompositionText').inputValue(),'Régi A2 piszkozat.');
  const saved=await p.evaluate(k=>JSON.parse(localStorage.getItem(k)),route);assert.equal(saved.completed['A2:0'].bestScore,10);assert.equal(saved.completed['A1:45'].score,10);
  console.log('PASS',width,'completed A1 offers optional A2 transition, separate repeat A1, exact A2 resume and best preserved');
  // New A2 learner: A1 completion suggests first A2 lesson rather than
  // requiring registration, placement test or repeating A1.
  await p.evaluate(()=>{localStorage.clear()});await home();await seed(false);await p.reload();
  await p.locator('#landingStart').waitFor({state:'visible'});assert.match(await p.locator('#landingStart').textContent(),/Начать A2/);
  await p.locator('#landingStart').click();await p.locator('#integratedLessonCounter').waitFor({state:'visible'});
  assert.equal(await p.locator('#integratedLessonCounter').textContent(),'Урок 1 из 46');assert.match(await p.locator('#integratedRouteProgress').textContent(),/Этап 1 из 6/);
  await p.getByRole('button',{name:'Вернуться на главную страницу'}).click();await p.locator('#landingStart').waitFor({state:'visible'});
  assert.equal(new URL(p.url()).searchParams.has('lesson'),false);
  await p.reload();await p.locator('#landingStart').waitFor({state:'visible'});
  assert.equal(await p.locator('#landingLevelMenu input:checked').inputValue(),'A2');
  console.log('PASS',width,'new A2 route starts at first stage, no compulsory test; home survives reload');
  if(process.env.QA_COMPLETION){
   // Last A1 lesson with a real guided frontier and existing A2 bookmark:
   // complete all ten actual taught-word questions through the visible UI.
   await p.evaluate(()=>localStorage.clear());await home();await seed(true);
   await p.evaluate(({route,cp})=>{
    const s=JSON.parse(localStorage.getItem(route));s.guidedPath.A1.frontier=45;s.A1.step=5;s.a1LessonStages[45]=5;delete s.completed['A1:45'];localStorage.setItem(route,JSON.stringify(s));
    const c=JSON.parse(localStorage.getItem(cp)||'{}');c['A1:45']={flipped:Array.from({length:10},(_,i)=>i),written:[0,1,2],a1CheckedBatches:[0,1],grammar:true,dialogue:true,sentence:'Teszt.'};localStorage.setItem(cp,JSON.stringify(c));
   },{route,cp});
   await p.goto(new URL('index.html?level=A1&a1lesson=46&guided=1',base).href);
   await p.locator('#integratedQuestion button').first().waitFor({state:'visible'});
   for(let i=0;i<10;i++){
    const hu=await p.locator('#integratedQuestion p').first().textContent();
    const ru=await p.evaluate(hu=>window.TanmuhelyA1Units45to46.lessons[1].extra.find(x=>x[0]===hu)?.[1],hu);
    assert(ru,'taught translation');
    await p.locator('#integratedQuestion').getByRole('button',{name:ru,exact:true}).click();
    await p.locator('#integratedNextQuestion').click();
   }
   await p.locator('#integratedStepNext').click();await p.locator('#lessonCompletion').waitFor({state:'visible'});
   assert.equal(await p.locator('#lessonCompletionPercent').textContent(),'100%');
   assert.match(await p.locator('#lessonCompletionNextTitle').textContent(),/A2 · Урок 9/);
   assert.match(await p.locator('#lessonCompletionContinue').textContent(),/Продолжить A2/);assert(await p.locator('#lessonCompletionLater').isVisible());
   const completed=await p.evaluate(k=>JSON.parse(localStorage.getItem(k)),route);assert.equal(completed.guidedPath.A1.frontier,46);assert.equal(completed.completed['A1:45'].score,10);
   await p.locator('#lessonCompletionContinue').click();await p.locator('#integratedLessonCounter').waitFor({state:'visible'});
   assert.equal(await p.locator('#integratedLessonCounter').textContent(),'Урок 9 из 46');assert.equal(await p.locator('#integratedCompositionText').inputValue(),'Régi A2 piszkozat.');
   console.log('PASS',width,'real final A1 quiz 10/10, optional A2 continuation from completion and saved draft');
  }
 }
}finally{await ctx.close();await browser.close();}
