import assert from 'node:assert/strict';
import {join} from 'node:path';
const {chromium}=process.env.CODEX_PRIMARY_RUNTIME_NODE_MODULES?await import(join(process.env.CODEX_PRIMARY_RUNTIME_NODE_MODULES,'playwright/index.mjs')):await import('playwright');
const base=process.env.QA_BASE_URL||'http://127.0.0.1:8765/', width=Number(process.env.QA_WIDTH||390), level=process.env.QA_LEVEL||'A2';
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE||undefined,headless:true,args:['--no-sandbox']});
const ctx=await browser.newContext({viewport:{width,height:800},serviceWorkers:'block'}),p=await ctx.newPage();
const storage='tm:habit:1:guest';
const low='book:'+level+':2:word:qa-low',high='book:'+level+':3:word:qa-high',grammar='grammar:'+level+':qa';
const b1='book:B1:0:word:qa-control',advanced='advanced:B1:0:0';
const task=(prompt,answer)=>({prompt,answer,choices:['Неверно',answer,'Ещё ошибка'],hint:'Учебный пример.'});
const state=()=>p.evaluate(k=>JSON.parse(localStorage.getItem(k)),storage);
const dueDay=await p.evaluate(()=>{const d=new Date();return Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000});
async function openReview(label){
 await p.getByRole('button',{name:label}).click();await p.locator('#courseReview h2').waitFor();
 assert(await p.locator('#courseReview').evaluate(e=>{const r=e.getBoundingClientRect();return r.left>=-1&&r.right<=innerWidth+1&&document.documentElement.scrollWidth<=innerWidth+1;}),'review dialog fits viewport');
}
const pick=label=>p.locator('#courseReview form').getByRole('button',{name:label,exact:true}).click();
const close=()=>p.locator('#courseReview').getByRole('button',{name:'← Назад',exact:true}).click();
try{
 await p.goto(new URL('index.html?level='+level,base).href);
 await p.evaluate(({storage,low,high,grammar,b1,advanced,dueDay,tasks})=>{
  localStorage.setItem(storage,JSON.stringify({goal:5,days:{},review:{
   [low]:{step:2,due:dueDay,task:tasks.low,lapses:1},
   [high]:{step:2,due:dueDay,task:tasks.high,lapses:5},
   [grammar]:{step:1,due:dueDay,task:tasks.grammar,lapses:2},
   [b1]:{step:1,due:dueDay,task:tasks.b1},
   [advanced]:{step:1,due:dueDay,task:tasks.advanced}
  }}));
 },{storage,low,high,grammar,b1,advanced,dueDay,tasks:{low:task('Простой пример','Верно 1'),high:task('Трудный пример','Верно 2'),grammar:task('Грамматика пример','Верно 3'),b1:task('B1 контроль','Верно 4'),advanced:task('B1 выражение','Верно 5')}});
 const originalCourse=JSON.stringify({migratedFirstUnit20261121:true,completed:{[level+':2']:{score:8,max:10,bestScore:9,bestMax:10,attempts:2}}});
 await p.evaluate(raw=>localStorage.setItem('magyarorosz.lesson-route.v1',raw),originalCourse);
 await p.reload();await p.locator('#workshopNavigation [data-workshop-page="review"]').click();
 const label=new RegExp('Повторить задания '+level+' ·');
 await openReview(label);
 const prompt=await p.locator('#courseReview h2').textContent();
 if(process.env.QA_BASELINE){
  assert.equal(prompt,'Простой пример');await pick('Неверно');await pick('Верно 1');const a=await state();
  assert.equal(a.review[low].step,1);assert.equal(a.review[low].due,dueDay+1);assert.equal(a.days[dueDay].answers[low],5);
  console.log('BASELINE',level,width,'frequently missed item not prioritised; corrected mistake advanced and earned XP');
 }else{
  assert.equal(prompt,'Трудный пример');
  await pick('Неверно');await pick('Ещё ошибка');await pick('Верно 2');const a=await state();
  assert.equal(a.review[high].step,0);assert.equal(a.review[high].due,dueDay);assert.equal(a.review[high].lapses,6);assert.equal(a.days[dueDay].answers[high],undefined);
  assert.match(await p.locator('#courseReview [role=status]').textContent(),/Повторим ещё сегодня/);
  await close();await p.locator('#courseReview').waitFor({state:'detached'});
  // Same-day independent retry may legitimately move the item one step; the
  // corrected answer in the original encounter never moves or awards points.
  await openReview(label);assert.equal(await p.locator('#courseReview h2').textContent(),'Трудный пример');await pick('Верно 2');
  const b=await state();assert.equal(b.review[high].step,1);assert.equal(b.review[high].due,dueDay+1);assert.equal(b.review[high].lapses,6);assert.equal(b.days[dueDay].answers[high],5);
  assert.equal(b.review[low].step,2);await close();await p.locator('#courseReview').waitFor({state:'detached'});
  console.log('PASS',level,width,'priority, wrong attempts counted once, correction remains due/no XP, independent retry advances');
  await openReview(new RegExp('Повторить грамматику '+level+' ·'));await pick('Неверно');await pick('Верно 3');const g=await state();
  assert.equal(g.review[grammar].step,0);assert.equal(g.review[grammar].lapses,3);assert.equal(g.days[dueDay].answers[grammar],undefined);
  await close();await p.locator('#courseReview').waitFor({state:'detached'});
  // Keep the existing B1 behaviour unchanged, including the guard already
  // present for advanced vocabulary. No B1 content or scheduling refactor.
  await openReview(/Повторить задания B1 ·/);await pick('Неверно');await pick('Верно 4');assert.equal((await state()).review[b1].step,1);await close();await p.locator('#courseReview').waitFor({state:'detached'});
  await openReview(/Повторить выражения B1 ·/);await pick('Неверно');await pick('Верно 5');assert.equal((await state()).review[advanced].step,0);await close();
  assert.equal(await p.evaluate(()=>localStorage.getItem('magyarorosz.lesson-route.v1')),originalCourse,'first lesson score and prior result untouched');
  console.log('PASS',level,width,'grammar correction guard, B1 and advanced controls unchanged; lesson score untouched');
  if(process.env.QA_CONTEXT==='1'&&level==='A2'){
   await p.locator('#courseReview').waitFor({state:'detached'});
   const id='book:A2:3:word:csomag',revealId='book:A2:3:word:levél';
   await p.evaluate(({storage,dueDay,id,revealId})=>{
    const s=JSON.parse(localStorage.getItem(storage));
    s.review[id]={step:3,due:dueDay,lapses:51,task:{prompt:'csomag',answer:'посылка',choices:['посылка','письмо'],hint:'Megjött a csomag.',context:{example:'Megjött a csomag.',translation:'Посылка пришла.',words:['csomag','levél']}}};
    s.review[revealId]={step:3,due:dueDay,lapses:50,task:{prompt:'levél',answer:'письмо',choices:['посылка','письмо'],hint:'Itt a levél.',context:{example:'Itt a levél.',translation:'Вот письмо.',words:['csomag','levél']}}};localStorage.setItem(storage,JSON.stringify(s));
   },{storage,dueDay,id,revealId});
   await p.reload();await p.locator('#workshopNavigation [data-workshop-page="review"]').click();
   await openReview(label);assert.match(await p.locator('#courseReview h2').textContent(),/Megjött a _____/);
   await p.locator('#courseReview input').fill('levél');await pick('Проверить');
   await p.locator('#courseReview input').fill('csomag');await pick('Проверить');
   const c=await state();assert.equal(c.review[id].step,0);assert.equal(c.review[id].lapses,52);assert.equal(c.days[dueDay].answers[id],undefined);
   await p.locator('#courseReview').getByRole('button',{name:'Дальше →',exact:true}).click();
   assert.match(await p.locator('#courseReview h2').textContent(),/Itt a _____/);
   await p.locator('#courseReview input').fill('csomag');await pick('Проверить');
   await pick('Показать образец и повторить позже');const r=await state();
   assert.equal(r.review[revealId].step,0);assert.equal(r.review[revealId].lapses,51);assert.equal(r.days[dueDay].answers[revealId],undefined);
   console.log('PASS',level,width,'typed contextual correction and reveal retain due; no duplicate lapse');
  }
 }
}finally{await ctx.close();await browser.close();}
