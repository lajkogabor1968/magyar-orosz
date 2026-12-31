import {workshopPanel,workshopPractice} from './test-workshop-navigation.mjs';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { chromium } from 'playwright';
const require=createRequire(import.meta.url),spacing=require('./mission-spacing.js');
const root=process.env.TEST_BASE_URL||'http://127.0.0.1:8765/';
const old=spacing.hydrate({due:100,lastError:90,streak:3,weak:false});
assert.equal(old.due,100); assert.equal(old.interval,14);
assert.deepEqual(spacing.recall(old,95),old,'premature review must not postpone');
let step=spacing.miss(undefined,100);
assert.deepEqual([step.due,step.ease,step.lapses],[100,2.18,1]);
assert.deepEqual(spacing.miss(step,100),step,'same-day error does not compound');
step=spacing.recall(step,100); assert.deepEqual([step.due,step.streak],[101,0]);
step=spacing.recall(step,101); assert.deepEqual([step.due,step.streak],[102,1]);
step=spacing.recall(step,102); assert.deepEqual([step.due,step.streak],[108,2]);
step=spacing.recall(step,108); assert.deepEqual([step.due,step.streak],[122,3]);
const cases=[
 {level:'A1', id:'bureau', answers:['Mi ez?','Это ключ.'], bad:'Это телефон.'},
 {level:'A2', id:'parcel', answers:['A csomagért jöttem.','Я получил(а) уведомление от отправителя.'], bad:'Я отправил(а) уведомление отправителю.'},
 {level:'B1', id:'tap-repair', answers:['Tudna szerelőt hívni?','Я уже перекрыл(а) воду, но кран всё ещё капает.'], bad:'Я ещё не перекрыл(а) воду, но кран перестал капать.'},
 {level:'B2', id:'hybrid', answers:['Bár otthon csendesebb, a vitás kérdéseket személyesen könnyebb egyeztetni.','Два дня вместе в офисе, остальные дни каждый выбирает сам.'], bad:'Два дня дома обязательно, остальные дни в офисе.'}
];
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE||undefined,args:['--no-sandbox']});
const ms=86400000,t0=Date.UTC(2026,11,15,12),day0=Math.floor(t0/ms);
try{
 for(const width of [390,820]) for(const c of cases) {
  const {level,id,answers,bad}=c;
  const key='magyarorosz.'+level.toLowerCase()+'-daily-mission.v1';
  const reviewUrl='a1-mission.html?'+(level==='A1'?'':('level='+level+'&'))+'review=1';
  const context=await browser.newContext({viewport:{width,height:820},timezoneId:'Europe/Budapest'});
  const page=await context.newPage();
  const errors=[];page.on('pageerror',err=>errors.push(err.message));
  const open=path=>page.goto(new URL(path,root).href);
  const fixed=days=>page.clock.setFixedTime(new Date(t0+days*ms));
  const button=n=>page.getByRole('button',{name:n,exact:true});
  const option=n=>page.locator('.options').getByRole('button',{name:n,exact:true});
  const heading=()=>page.locator('#screen h2').textContent();
  const get=()=>page.evaluate(k=>JSON.parse(localStorage.getItem(k)),key);
  const row=async i=>(await get()).mistakes[id+':'+i];
  await fixed(0);
  await open('a1-mission.html?level='+level);
  await page.evaluate(({key,id,day0})=>{
   const less={due:day0,weak:false,lastError:day0-3,streak:2,interval:6,ease:1.3,lapses:5};
   const more={due:day0,weak:false,lastError:day0-3,streak:2,interval:6,ease:2.5,lapses:1};
   const legacy={due:day0+40,weak:false,lastError:day0-5,streak:4};
   localStorage.setItem(key,JSON.stringify({version:1,next:3,doneDays:4,mission:{day:day0,index:0,cursor:1,answers:[0],variant:1},mistakes:{[id+':1']:more,[id+':2']:less,[id+':4']:legacy}}));
  },{key,id,day0});
  await open('index.html?level='+level);
  await workshopPanel(page,'review');await page.locator('#homeReview[open]').waitFor({state:'visible'});
  const link=page.locator('a[href="'+reviewUrl+'"]');
  assert.match(await link.textContent(),/ · 2$/);
  await link.click();
  assert.match(await heading(),/Повторение: 1 из 2/);
  await option(answers[1]).click(); // Frequently missed item first on a due-date tie.
  await button('Дальше →').click(); await option(answers[0]).click();
  await button('Посмотреть результат →').click();
  assert.equal(await page.locator('[data-next-review]').getAttribute('data-next-review'),String(day0+8));
  assert.deepEqual([(await row(1)).interval,(await row(2)).interval,(await row(4)).due],[15,8,day0+40]);
  assert.deepEqual((await get()).mission.answers,[0]);assert.equal((await get()).doneDays,4);
  await open(reviewUrl); assert.match(await page.locator('#screen').textContent(),/На сегодня нет заданий/);
  await fixed(7);await open(reviewUrl);assert.match(await page.locator('#screen').textContent(),/На сегодня нет заданий/);
  await fixed(8);await open(reviewUrl);assert.match(await heading(),/Повторение: 1 из 1/);
  await option(bad).click();await button('Посмотреть результат →').click();
  assert.deepEqual([(await row(2)).due,(await row(2)).lapses,(await row(2)).weak],[day0+8,6,true]);
  await button('Ещё раз повторить ошибки').click();await option(answers[1]).click();
  await button('Посмотреть результат →').click();
  assert.match(await page.locator('[data-next-review]').textContent(),/завтра/);
  assert.deepEqual([(await row(2)).due,(await row(2)).streak,(await row(2)).lapses],[day0+9,0,6]);
  await fixed(9);await open(reviewUrl);await option(answers[1]).click();
  await button('Посмотреть результат →').click();
  assert.deepEqual([(await row(2)).due,(await row(2)).streak,(await row(2)).lapses],[day0+10,1,6]);
  await fixed(10);await open(reviewUrl);await option(answers[1]).click();
  await button('Посмотреть результат →').click();
  assert.deepEqual([(await row(2)).due,(await row(2)).interval,(await row(4)).due],[day0+16,6,day0+40]);
  assert.deepEqual((await get()).mission.answers,[0]);assert.equal((await get()).doneDays,4);
  assert.deepEqual(errors,[]);
  console.log(`PASS ${width}px ${level}: home review, due 8 vs 15 days, no early appearance, relapse/retry with no same-day promotion, legacy date and scores preserved`);
  await context.close();
 }
}finally{await browser.close();}
