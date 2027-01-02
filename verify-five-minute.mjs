import {workshopPanel,workshopPractice} from './test-workshop-navigation.mjs';
import assert from 'node:assert/strict';
import {join} from 'node:path';
const {chromium}=process.env.CODEX_PRIMARY_RUNTIME_NODE_MODULES?await import(join(process.env.CODEX_PRIMARY_RUNTIME_NODE_MODULES,'playwright/index.mjs')):await import('playwright');
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE||'/usr/bin/chromium',args:['--no-sandbox']});
const base=process.env.MISSION_COURSE_URL || 'http://127.0.0.1:8765/';
const key='magyarorosz.a1-daily-mission.v1',habitKey='tm:habit:1:guest';
try{
 for(const width of [390,820]){
  const context=await browser.newContext({viewport:{width,height:820}});
  const page=await context.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));
  const open=(path)=>page.goto(new URL(path,base).href);
  const option=name=>page.locator('.options').getByRole('button',{name,exact:true});
  const btn=name=>page.getByRole('button',{name,exact:true});
  const next=()=>page.getByRole('button',{name:'Дальше →',exact:true}).click();
  const data=()=>page.evaluate(k=>JSON.parse(localStorage.getItem(k)),key);
  const getHabit=()=>page.evaluate(k=>JSON.parse(localStorage.getItem(k)),habitKey);
  const demo=(width===390);
  await open('index.html?level=A1');
  await workshopPractice(page);
  const entry=page.getByRole('link',{name:'Пять минут сегодня · A1',exact:true});
  assert.equal(await entry.getAttribute('href'),'a1-mission.html?start=1');
  if(demo)await open('a1-mission.html?demo=payment');
  else{
   await page.evaluate(k=>localStorage.setItem(k,JSON.stringify({version:1,next:8,mission:null,mistakes:{},doneDays:7})),key);
   await entry.click();
  }
  assert.match(await page.locator('#screen h2').textContent(),/Оплата в магазине/);
  const summary=page.locator('.anna-lesson-guide > summary');
  assert.equal(await page.locator('.anna-lesson-guide').getAttribute('open'),null);
  await summary.press('Enter');await page.locator('.anna-lesson-guide [aria-current=step]').waitFor();
  assert.match(await page.locator('.anna-lesson-guide [aria-current=step]').textContent(),/Шаг 2/);
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'Fits viewport');
  await option('Hány darab?').click();
  assert.match(await page.locator('.why').textContent(),/цену, а не число предметов/);
  if(!demo){
   assert.equal((await data()).mistakes['payment:1'].weak,true);
   await page.reload();assert.match(await page.locator('.why').textContent(),/цену, а не число предметов/);
  }
  await next();
  await option('Fizethetek kártyával?').click();await next();
  await option('Вот ваш чек.').click();
  const tr=page.locator('.feedback .sentence-disclosure');assert.equal(await tr.locator('p').isVisible(),false);
  await tr.locator('summary').click();assert.equal(await tr.locator('p').isVisible(),true);await next();
  assert.equal(await option('Я хотел(а) бы расплатиться картой.').isDisabled(),true);
  assert.equal((await page.locator('#screen').innerText()).includes('Kártyával szeretnék fizetni.'),false);
  if(demo){
   await btn('Слушать медленнее').click();
   await option('Я хотел(а) бы расплатиться картой.').waitFor();
   await page.waitForFunction(()=>!document.querySelector('.options button').disabled,{}, {timeout:14000});
   assert.match(await page.locator('#screen').innerText(),/Запись прослушана/);
  }else{
   await btn('Без звука: прочитать').click();
   assert.match(await page.locator('#screen').innerText(),/Аудирование не будет оцениваться/);
  }
  await option('Я хотел(а) бы расплатиться картой.').click();
  if(!demo)assert.match(await page.locator('.feedback').innerText(),/Аудирование не оценивалось/);
  await next();
  const input=page.getByRole('textbox',{name:'Ответ по-венгерски'});
  await input.fill('Lehet kártyával fizetni?');
  await btn('Проверить ответ').click();assert.match(await page.locator('.feedback').innerText(),/Верно/);
  await btn('Посмотреть результат →').click();
  if(demo){
   assert.match(await page.locator('#screen').innerText(),/С первого раза: 4 из 5/);
   assert.equal(await data(),null);assert.equal(await getHabit(),null);
  }else{
   assert.match(await page.locator('#screen').innerText(),/С первого раза: 3 из 4/);
   assert.equal((await data()).doneDays,8);assert.equal((await data()).mission.cursor,5);
   const awards=Object.values((await getHabit()).days).flatMap(d=>Object.keys(d.answers));
   assert(awards.includes('mission:A1:complete'));assert(!awards.includes('mission:A1:payment:4:v2'));
   await btn('Разобрать ошибки (1)').click();
   await option('Mennyibe kerül?').click();
   await btn('Посмотреть результат →').click();
   assert.equal((await data()).mistakes['payment:1'].weak,false);
   await btn('К заданию дня').click();
   assert.match(await page.locator('#screen').innerText(),/С первого раза: 3 из 4/);
  }
  assert.deepEqual(errors,[]);
  console.log(`PASS ${width}px: five meaningful A1 tasks, per-error Russian feedback, optional Anna, ${demo?'real slow playback and no demo writes':'reload, unscored reading and targeted retry'}`);
  await context.close();
 }
} finally {await browser.close();}
