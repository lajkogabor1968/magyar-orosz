import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {chromium} from 'playwright';
import {applyA2SpacedContextReview,gitBlobSha} from './a2-spaced-context-januari-review.mjs';
import {workshopPanel} from './test-workshop-navigation.mjs';
const folder=path.resolve(process.env.A2_REVIEW_DIR||'.')+path.sep;
const read=p=>fs.readFileSync(folder+p,'utf8');
assert.equal(gitBlobSha(read('data.js')),'6238f49399dd0babc6c644e19432b30f8a0a900e','#60 corrected dictionary required');
const candidate=applyA2SpacedContextReview(read('course-review.js'),'ff9839d6725a4c4b3d29123a7634ebeb9cbfdc38');
const origin='https://lajkogabor1968.github.io/magyar-orosz/';
const id='book:A2:1:word:emelet',example='A harmadik emeleten lakunk.';
const pairs=[
 {mode:'legacy',ru:'этаж над уровнем земли (földszint — уровень земли)',translation:'Мы живём на третьем этаже по венгерскому счёту (над уровнем земли).'},
 {mode:'corrected',ru:'этаж (венгерская нумерация: földszint — первый этаж; első emelet — второй этаж по российскому счёту)',translation:'Мы живём на четвёртом этаже.'}
];
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE,proxy:process.env.HTTPS_PROXY?{server:new URL(process.env.HTTPS_PROXY).origin}:undefined});
try{
 for(const width of [320,820])for(const pair of pairs){
  const context=await browser.newContext({locale:'ru-RU',viewport:{width,height:800},serviceWorkers:'block',ignoreHTTPSErrors:true});
  await context.route(origin+'**',async r=>{
   const rel=decodeURIComponent(new URL(r.request().url()).pathname.slice(new URL(origin).pathname.length));
   if(rel==='course-review.js')return r.fulfill({body:candidate,contentType:'application/javascript; charset=utf-8'});
   const file=path.resolve(folder,rel||'index.html');
   if(file.startsWith(folder)&&fs.existsSync(file)&&fs.statSync(file).isFile())return r.fulfill({path:file});
   return r.continue();
  });
  const p=await context.newPage(),errors=[];p.on('pageerror',e=>errors.push(String(e)));
  const seed=await p.goto(origin+'index.html?level=A2',{waitUntil:'domcontentloaded'});assert(seed?.ok());
  const task={prompt:'emelet',answer:pair.ru,choices:[pair.ru,'другое слово'],hint:example+' — '+pair.translation,context:{example,translation:pair.translation,words:['emelet']}};
  const state=await p.evaluate(({id,task})=>{
   const d=new Date();const day=Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000;
   const review={[id]:{step:3,due:day-1,task},'book:A1:0:word:alma':{step:2,due:day+2,task:{prompt:'alma',answer:'яблоко',choices:['яблоко','груша']}}};
   localStorage.setItem('tm:habit:1:guest',JSON.stringify({goal:5,days:{},review}));
   const learner={A2:{lessonIndex:1,step:3},completed:{'A2:1':{score:9,max:10,bestScore:10,bestMax:10}},a2LessonStages:{1:3}};
   localStorage.setItem('magyarorosz.lesson-route.v1',JSON.stringify(learner));
   return {day,review,learner:localStorage.getItem('magyarorosz.lesson-route.v1')};
  },{id,task});
  await p.reload({waitUntil:'domcontentloaded'});await workshopPanel(p,'review');
  if(await p.locator('#homeReview').getAttribute('open')===null)await p.locator('#homeReview > summary').click();
  const due=p.locator('#reviewLinks').getByRole('button',{name:'Повторить задания A2 · 1 (по 5)',exact:true});
  await due.waitFor({state:'visible'});await due.click();
  const dialog=p.locator('#courseReview');
  const heading=dialog.getByRole('heading',{name:'A harmadik _____ lakunk.',exact:true});
  await heading.waitFor({state:'visible'});
  assert.equal(await heading.getAttribute('lang'),'hu');assert.ok((await dialog.textContent()).includes(pair.translation));
  assert.ok((await dialog.textContent()).includes(pair.ru));
  const input=dialog.getByRole('textbox',{name:'Ответ по-венгерски',exact:true});
  assert.equal(await input.inputValue(),'');assert.equal(await dialog.locator('form button').count(),2);
  assert.ok(!(await dialog.locator('[role=status]').textContent()).includes(example),'Model hidden initially');
  await input.fill('emeleten');await dialog.getByRole('button',{name:'Проверить',exact:true}).click();
  assert.match(await dialog.locator('[role=status]').textContent(),/✓ Верно!/);
  await dialog.getByRole('button',{name:'Готово',exact:true}).click();await dialog.waitFor({state:'detached'});
  const final=await p.evaluate(()=>({habit:JSON.parse(localStorage.getItem('tm:habit:1:guest')),learner:localStorage.getItem('magyarorosz.lesson-route.v1')}));
  assert.deepEqual(final.habit.review[id].task,task,'Original stored task preserved');
  assert.equal(final.habit.review[id].step,4);assert.equal(final.habit.review[id].due,state.day+21);
  assert.deepEqual(final.habit.review['book:A1:0:word:alma'],state.review['book:A1:0:word:alma']);
  assert.equal(final.learner,state.learner);assert.deepEqual(errors,[]);
  console.log('PASS',width,pair.mode,'emelet → emeleten, original stored pair, 21-day schedule and A1/result preserved');
  await context.close();
 }
}finally{await browser.close();}
console.log('PASS: 4/4 real browser cases with #60 data + reviewed old/new exact pairs.');
