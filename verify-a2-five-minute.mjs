import {workshopPanel,workshopPractice} from './test-workshop-navigation.mjs';
import assert from 'node:assert/strict';
import {join} from 'node:path';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
const assets={window:{}};
for(const file of ['audio/elevenlabs-pilot.js','a2-five-minute-data.js'])runInNewContext(readFileSync(new URL(file,import.meta.url),'utf8'),assets);
for(const [id,q] of Object.entries(assets.window.TanmuhelyA2Five.rich)){
 if(q.type==='listen'){
  assert.equal(q.file,assets.window.TanuloElevenLabsPilot.clips[JSON.stringify(['female',q.source])],id+' exact existing recording');
  assert(readFileSync(new URL(q.file,import.meta.url)).length>0,id+' audio asset exists');
 }
}

const {chromium}=process.env.CODEX_PRIMARY_RUNTIME_NODE_MODULES?await import(join(process.env.CODEX_PRIMARY_RUNTIME_NODE_MODULES,'playwright/index.mjs')):await import('playwright');
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE||'/usr/bin/chromium',args:['--no-sandbox']});
const base=process.env.MISSION_COURSE_URL || 'http://127.0.0.1:8765/';
const a1='magyarorosz.a1-daily-mission.v1',a2='magyarorosz.a2-daily-mission.v1',habit='tm:habit:1:guest';
try{
 for(const width of [390,820]){
  const context=await browser.newContext({viewport:{width,height:820}});
  const page=await context.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));
  const open=(path)=>page.goto(new URL(path,base).href);
  const option=name=>page.locator('.options').getByRole('button',{name,exact:true});
  const btn=name=>page.getByRole('button',{name,exact:true});
  const next=()=>btn('Дальше →').click();
  const raw=k=>page.evaluate(k=>localStorage.getItem(k),k);
  const demo=(width===390);
  await open('index.html?level=A2');
  await workshopPractice(page);
  const entry=page.getByRole('link',{name:'Пять минут сегодня · A2',exact:true});
  assert.equal(await entry.getAttribute('href'),'a1-mission.html?level=A2&start=1');
  await page.evaluate(({a1,a2,demo})=>{
   const d=new Date();const day=Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000;
   localStorage.setItem(a1,JSON.stringify({version:1,next:2,mission:{day,index:0,cursor:2,answers:[0,0],variant:2},mistakes:{},doneDays:4}));
   localStorage.setItem(a2,JSON.stringify({version:1,next:demo?2:1,mission:null,mistakes:{},doneDays:3}));
  },{a1,a2,demo});
  const beforeA1=await raw(a1),beforeA2=await raw(a2);
  if(demo)await open('a1-mission.html?level=A2&demo=parcel');
  else await entry.click();
  await page.waitForFunction(level=>document.title.endsWith(level)&&document.querySelector('#screen h2'), 'A2');
  assert.match(await page.title(),/A2$/);
  assert.equal(await page.locator('#missionCourseBack').getAttribute('href'),'./?level=A2');
  if(demo){
   assert.match(await page.locator('#screen h2').textContent(),/В пункте выдачи/);
   await option('A csomagnak jöttem.').click();
   assert.match(await page.locator('.why').textContent(),/за чем/);await next();
   await option('Я получил(а) уведомление от отправителя.').click();await next();
   await option('A csomagponton vagyok.').click();await next();
   assert.equal(await option('Я хотел(а) бы забрать посылку.').isDisabled(),true);
   assert.equal((await page.locator('#screen').innerText()).includes('Szeretnék átvenni egy csomagot.'),false);
   await btn('Слушать медленнее').click();
   await page.waitForFunction(()=>!document.querySelector('.options button').disabled,{}, {timeout:14000});
   assert.match(await page.locator('#screen').innerText(),/Запись прослушана/);
   await option('Я хотел(а) бы забрать посылку.').click();await next();
   await page.getByRole('textbox',{name:'Ответ по-венгерски'}).fill('A csomagomért jöttem.');
   await btn('Проверить ответ').click();assert.match(await page.locator('.feedback').innerText(),/Верно/);
   await btn('Посмотреть результат →').click();assert.match(await page.locator('#screen').innerText(),/С первого раза: 4 из 5/);
   assert.equal(await raw(a1),beforeA1);assert.equal(await raw(a2),beforeA2);assert.equal(await raw(habit),null);
  }else{
   assert.match(await page.locator('#screen h2').textContent(),/Перенос записи/);
   await option('Keddkor nem tudok elmenni.').click();assert.match(await page.locator('.why').textContent(),/для часов/);
   await page.reload();assert.match(await page.locator('.why').textContent(),/для часов/);await next();
   await option('Перенести запись на среду.').click();await next();
   await option('Szerdán tízkor nekem jó.').click();await next();
   assert.equal(await option('Потому что работает.').isDisabled(),true);
   await btn('Без звука: прочитать').click();
   await option('Потому что работает.').click();assert.match(await page.locator('.feedback').innerText(),/Аудирование не оценивалось/);await next();
   await page.getByRole('textbox',{name:'Ответ по-венгерски'}).fill('Nekem jó szerdán tízkor.');
   await btn('Проверить ответ').click();
   await btn('Посмотреть результат →').click();assert.match(await page.locator('#screen').innerText(),/С первого раза: 3 из 4/);
   const state=JSON.parse(await raw(a2));assert.equal(state.doneDays,4);assert.equal(state.next,2);
   assert.equal(await raw(a1),beforeA1);
   const xp=Object.values(JSON.parse(await raw(habit)).days).flatMap(d=>Object.keys(d.answers));
   assert(xp.includes('mission:A2:complete'));assert(!xp.includes('mission:A2:move-visit:4:v2'));assert(!xp.includes('mission:A1:complete'));
   await open('index.html?level=A2');await workshopPanel(page,'review');
   assert.equal(await page.locator('#homeReview').evaluate(panel=>panel.open),true,'Review navigation must open the panel');
   const repair=page.getByRole('link',{name:/Пять минут A2: разобрать ошибки/});
   assert.equal(await repair.isVisible(),true,'Targeted A2 review link must be visible');
   assert.equal(await repair.getAttribute('href'),'a1-mission.html?level=A2&review=1');
   await repair.click();assert.match(await page.locator('#screen').innerText(),/Перенос записи/);
   await option('Kedden nem tudok elmenni.').click();await btn('Посмотреть результат →').click();
   assert.equal(JSON.parse(await raw(a2)).mistakes['move-visit:1'].weak,false);
   await page.evaluate(k=>{const s=JSON.parse(localStorage.getItem(k));s.mission.day--;localStorage.setItem(k,JSON.stringify(s));},a2);
   await open('a1-mission.html?level=A2&start=1');assert.match(await page.locator('#screen h2').textContent(),/Переезд/);
   await option('Új lakásba költözünk.').click();assert.match(await page.locator('.why').textContent(),/Lakásban/);
   await next();
   await option('Из старой квартиры.').click();await next();
   await option('Már az új lakásban lakunk.').click();await next();
   await btn('🔊 Слушать').click();
   await page.waitForFunction(()=>!document.querySelector('.options button').disabled,{}, {timeout:14000});
   await option('В новую квартиру в следующем месяце.').click();await next();
   await page.getByRole('textbox',{name:'Ответ по-венгерски'}).fill('Már az új lakásban élünk.');
   await btn('Проверить ответ').click();await btn('Посмотреть результат →').click();
   assert.match(await page.locator('#screen').innerText(),/С первого раза: 5 из 5/);
   assert.equal(await raw(a1),beforeA1);
  }
  assert.deepEqual(errors,[]);
  console.log(`PASS ${width}px: A2 level separation, ${demo?'parcel five tasks, actual slow MP3 playback and no demo writes':'appointment five tasks, unscored reading, targeted review and moving rotation'}`);
  await context.close();
 }
} finally {await browser.close();}
