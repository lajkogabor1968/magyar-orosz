import {workshopPanel,workshopPractice} from './test-workshop-navigation.mjs';
import assert from 'node:assert/strict';
import {join} from 'node:path';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
const assets={window:{}};
for(const file of ['audio/elevenlabs-pilot.js','b1-five-minute-data.js'])runInNewContext(readFileSync(new URL(file,import.meta.url),'utf8'),assets);
for(const [id,q] of Object.entries(assets.window.TanmuhelyB1Five.rich)){
 if(q.type==='listen'){
  assert.equal(q.file,assets.window.TanuloElevenLabsPilot.clips[JSON.stringify(['female',q.source])],id+' exact existing recording');
  assert(readFileSync(new URL(q.file,import.meta.url)).length>0,id+' audio asset exists');
 }
}
const {chromium}=process.env.CODEX_PRIMARY_RUNTIME_NODE_MODULES?await import(join(process.env.CODEX_PRIMARY_RUNTIME_NODE_MODULES,'playwright/index.mjs')):await import('playwright');
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE||'/usr/bin/chromium',args:['--no-sandbox']});
const base=process.env.MISSION_COURSE_URL || 'http://127.0.0.1:8765/';
const a1='magyarorosz.a1-daily-mission.v1',a2='magyarorosz.a2-daily-mission.v1',b1='magyarorosz.b1-daily-mission.v1',habit='tm:habit:1:guest';
try{
 for(const width of [390,820]){
  const context=await browser.newContext({viewport:{width,height:820}});
  const page=await context.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));
  const open=(path)=>page.goto(new URL(path,base).href);
  const option=name=>page.locator('.options').getByRole('button',{name,exact:true});
  const btn=name=>page.getByRole('button',{name,exact:true});
  const choose=async name=>{await option(name).click();await btn('Дальше →').click();};
  const raw=k=>page.evaluate(k=>localStorage.getItem(k),k);
  const demo=(width===390);
  await open('index.html?level=B1');
  await workshopPractice(page);
  const entry=page.getByRole('link',{name:'Пять минут сегодня · B1',exact:true});
  assert.equal(await entry.getAttribute('href'),'a1-mission.html?level=B1&start=1');
  await page.evaluate(({a1,a2,b1,demo})=>{
   const d=new Date();const day=Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000;
   localStorage.setItem(a1,JSON.stringify({version:1,next:2,mission:null,mistakes:{},doneDays:4}));
   localStorage.setItem(a2,JSON.stringify({version:1,next:2,mission:{day,index:0,cursor:2,answers:[0,0],variant:2},mistakes:{},doneDays:6}));
   localStorage.setItem(b1,JSON.stringify({version:1,next:demo?2:1,mission:null,mistakes:{},doneDays:3}));
  },{a1,a2,b1,demo});
  const beforeA1=await raw(a1),beforeA2=await raw(a2),beforeB1=await raw(b1);
  if(demo)await open('a1-mission.html?level=B1&demo=tap-repair');
  else await entry.click();
  await page.waitForFunction(level=>document.title.endsWith(level)&&document.querySelector('#screen h2'), 'B1');
  assert.match(await page.title(),/B1$/);
  assert.equal(await page.locator('#missionCourseBack').getAttribute('href'),'./?level=B1');
  async function write(text,score){
   await page.getByRole('textbox',{name:'Ответ по-венгерски'}).fill(text);
   await btn('Проверить ответ').click();assert.match(await page.locator('.feedback').innerText(),/Верно/);
   await btn('Посмотреть результат →').click();assert.match(await page.locator('#screen').innerText(),score);
  }
  async function heard(s,optionText,slow=false){
   assert.equal(await option(optionText).isDisabled(),true);
   assert.equal((await page.locator('#screen').innerText()).includes(s),false);
   await btn(slow?'Слушать медленнее':'🔊 Слушать').click();
   await page.waitForFunction(()=>!document.querySelector('.options button').disabled,{}, {timeout:14000});
   assert.match(await page.locator('#screen').innerText(),/Запись прослушана/);
   await choose(optionText);
  }
  if(demo){
   assert.match(await page.locator('#screen h2').textContent(),/Ремонт в съёмной квартире/);
   assert.equal(await page.locator('.anna-lesson-guide').getAttribute('open'),null);
   await option('Tudok szerelőt hívni.').click();
   assert.match(await page.locator('.why').textContent(),/утверждение «я могу/);await btn('Дальше →').click();
   await choose('Я уже перекрыл(а) воду, но кран всё ещё капает.');
   await choose('Megoldható lenne, hogy hat után jöjjön?');
   await heard('Azért, mert csöpög a csap.','Потому что капает кран.',true);
   await write('Nem tudna hívni egy szerelőt?',/С первого раза: 4 из 5/);
   assert.equal(await raw(b1),beforeB1);assert.equal(await raw(habit),null);
  }else{
   assert.match(await page.locator('#screen h2').textContent(),/Возврат покупки/);
   await option('Szeretném felpróbálni ezt a kabátot.').click();assert.match(await page.locator('.why').textContent(),/примерить/);
   await page.reload();assert.match(await page.locator('.why').textContent(),/примерить/);await btn('Дальше →').click();
   await choose('Молния сломалась уже при первой примерке.');
   await choose('Ha nem tudják visszaadni a pénzt, cserét szeretnék kérni.');
   assert.equal(await option('Достаточно принести чек в любое время.').isDisabled(),true);
   await btn('Без звука: прочитать').click();
   await option('Принести в течение 30 дней, иметь чек и не носить куртку.').click();
   assert.match(await page.locator('.feedback').innerText(),/Аудирование не оценивалось/);
   assert.match(await page.locator('.why').innerText(),/не общее правило возврата/);await btn('Дальше →').click();
   await write('Lehet ezt a kabátot visszahozni?',/С первого раза: 3 из 4/);
   const state=JSON.parse(await raw(b1));assert.equal(state.doneDays,4);assert.equal(state.next,2);
   const xp=Object.values(JSON.parse(await raw(habit)).days).flatMap(d=>Object.keys(d.answers));
   assert(xp.includes('mission:B1:complete'));assert(!xp.includes('mission:B1:shop-return:4:v2'));assert(!xp.some(x=>x.startsWith('mission:A')));
   await open('index.html?level=B1');await workshopPanel(page,'review');await page.locator('#homeReview[open]').waitFor({state:'visible'});
   const repair=page.getByRole('link',{name:/Пять минут B1: разобрать ошибки/});
   assert.equal(await repair.getAttribute('href'),'a1-mission.html?level=B1&review=1');
   await repair.click();assert.match(await page.locator('#screen').innerText(),/Возврат покупки/);
   await option('Szeretném visszavinni ezt a kabátot.').click();await btn('Посмотреть результат →').click();
   assert.equal(JSON.parse(await raw(b1)).mistakes['shop-return:1'].weak,false);
   await page.evaluate(k=>{const s=JSON.parse(localStorage.getItem(k));s.mission.day--;localStorage.setItem(k,JSON.stringify(s));},b1);
   await open('a1-mission.html?level=B1&start=1');assert.match(await page.locator('#screen h2').textContent(),/Обмен сменами/);
   await choose('Tudnánk műszakot cserélni?');
   await choose('Он должен забрать ребёнка из детского сада.');
   await choose('Megkérjük a műszakvezetőt, hogy hagyja jóvá a cserét.');
   await heard('Ha Réka hatra odaér','Попросят руководителя смены одобрить обмен.');
   await write('Cserélnél műszakot velem?',/С первого раза: 5 из 5/);
  }
  assert.equal(await raw(a1),beforeA1);assert.equal(await raw(a2),beforeA2);
  assert.deepEqual(errors,[]);
  console.log(`PASS ${width}px: B1 return/request/negotiation, ${demo?'read-only demo and actual slow playback':'review, unscored fallback, next-day rotation and real playback'}; A1 and A2 unchanged`);
  await context.close();
 }
} finally {await browser.close();}
