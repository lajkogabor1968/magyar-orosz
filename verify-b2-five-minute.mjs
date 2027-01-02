import {workshopPanel,workshopPractice} from './test-workshop-navigation.mjs';
import assert from 'node:assert/strict';
import {join} from 'node:path';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
const assets={window:{}};
for(const file of ['audio/elevenlabs-pilot.js','b2-five-minute-data.js'])runInNewContext(readFileSync(new URL(file,import.meta.url),'utf8'),assets);
for(const [id,q] of Object.entries(assets.window.TanmuhelyB2Five.rich)){
 if(q.type==='listen'){
  assert.equal(q.file,assets.window.TanuloElevenLabsPilot.clips[JSON.stringify(['female',q.source])],id+' exact existing recording');
  assert(readFileSync(new URL(q.file,import.meta.url)).length>0,id+' audio asset exists');
 }
}
const {chromium}=process.env.CODEX_PRIMARY_RUNTIME_NODE_MODULES?await import(join(process.env.CODEX_PRIMARY_RUNTIME_NODE_MODULES,'playwright/index.mjs')):await import('playwright');
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE||'/usr/bin/chromium',args:['--no-sandbox']});
const base=process.env.MISSION_COURSE_URL || 'http://127.0.0.1:8765/';
const lower=['a1','a2','b1'].map(l=>'magyarorosz.'+l+'-daily-mission.v1'),b2='magyarorosz.b2-daily-mission.v1',habit='tm:habit:1:guest';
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
  await open('index.html?level=B2');
  await workshopPractice(page);
  const entry=page.getByRole('link',{name:'Пять минут сегодня · B2',exact:true});
  assert.equal(await entry.getAttribute('href'),'a1-mission.html?level=B2&start=1');
  await page.evaluate(({lower,b2,demo})=>{
   const d=new Date();const day=Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000;
   lower.forEach((k,i)=>localStorage.setItem(k,JSON.stringify({version:1,next:2,mission:{day,index:0,cursor:i,answers:Array(i).fill(0),variant:2},mistakes:{},doneDays:4+i})));
   localStorage.setItem(b2,JSON.stringify({version:1,next:demo?2:1,mission:null,mistakes:{},doneDays:3}));
  },{lower,b2,demo});
  const beforeLower=await Promise.all(lower.map(raw)),beforeB2=await raw(b2);
  if(demo)await open('a1-mission.html?level=B2&demo=hybrid');
  else await entry.click();
  await page.waitForFunction(level=>document.title.endsWith(level)&&document.querySelector('#screen h2'), 'B2');
  assert.match(await page.title(),/B2$/);
  assert.equal(await page.locator('#missionCourseBack').getAttribute('href'),'./?level=B2');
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
   assert.match(await page.locator('#screen h2').textContent(),/гибридной работе/);
   assert.equal(await page.locator('.anna-lesson-guide').getAttribute('open'),null);
   await option('Mivel otthon csendesebb, a vitás kérdéseket személyesen könnyebb egyeztetni.').click();
   assert.match(await page.locator('.why').textContent(),/причиной/);await btn('Дальше →').click();
   await choose('Два дня вместе в офисе, остальные дни каждый выбирает сам.');
   await choose('Elfogadom, feltéve, hogy egy hónap múlva felülvizsgáljuk.');
   await heard('Hetente kétszer beutazom','Дважды в неделю ездит в город, в остальные дни работает дома.',true);
   await write('Javaslom, hogy próbáljuk ki egy hónapig.',/С первого раза: 4 из 5/);
   assert.equal(await raw(b2),beforeB2);assert.equal(await raw(habit),null);
  }else{
   assert.match(await page.locator('#screen h2').textContent(),/Проверить новость/);
   await option('Biztosan nem marad el a program.').click();assert.match(await page.locator('.why').textContent(),/Отсутствие подтверждения/);
   await page.reload();assert.match(await page.locator('.why').textContent(),/Отсутствие подтверждения/);await btn('Дальше →').click();
   await choose('Много пересылок не делает сообщение достовернее.');
   await choose('Csak akkor továbbítom a hírt, ha a szervezők megerősítik.');
   assert.equal(await option('Найти актуальное сообщение самого организатора.').isDisabled(),true);
   await btn('Без звука: прочитать').click();
   await option('Найти актуальное сообщение самого организатора.').click();
   assert.match(await page.locator('.feedback').innerText(),/Аудирование не оценивалось/);
   assert.match(await page.locator('.why').innerText(),/первичный источник/);await btn('Дальше →').click();
   await write('Először ellenőrzöm a forrást, majd továbbítom a hírt.',/С первого раза: 3 из 4/);
   const state=JSON.parse(await raw(b2));assert.equal(state.doneDays,4);assert.equal(state.next,2);
   const xp=Object.values(JSON.parse(await raw(habit)).days).flatMap(d=>Object.keys(d.answers));
   assert(xp.includes('mission:B2:complete'));assert(!xp.includes('mission:B2:source-check:4:v2'));assert(!xp.some(x=>/^mission:(A1|A2|B1):/.test(x)));
   await open('index.html?level=B2');await workshopPanel(page,'review');await page.locator('#homeReview[open]').waitFor({state:'visible'});
   const repair=page.getByRole('link',{name:/Пять минут B2: разобрать ошибки/});
   assert.equal(await repair.getAttribute('href'),'a1-mission.html?level=B2&review=1');
   await repair.click();assert.match(await page.locator('#screen').innerText(),/Проверить новость/);
   await option('Egyelőre nem erősítették meg, hogy elmarad a program.').click();await btn('Посмотреть результат →').click();
   assert.equal(JSON.parse(await raw(b2)).mistakes['source-check:1'].weak,false);
   await page.evaluate(k=>{const s=JSON.parse(localStorage.getItem(k));s.mission.day--;localStorage.setItem(k,JSON.stringify(s));},b2);
   await open('a1-mission.html?level=B2&start=1');assert.match(await page.locator('#screen h2').textContent(),/Выбрать транспорт/);
   await choose('A vonat kényelmesebb, viszont át kell szállnunk.');
   await choose('В хорошую погоду выбрать поезд, а в плохую рассмотреть машину.');
   await choose('Akkor is vonattal megyünk, ha drágább a jegy.');
   await heard('Vonattal szeretnénk utazni','Он удобнее и не нужно искать парковку.');
   await write('Busszal megyünk, ha a vonat késik.',/С первого раза: 5 из 5/);
  }
  assert.deepEqual(await Promise.all(lower.map(raw)),beforeLower);
  assert.deepEqual(errors,[]);
  console.log(`PASS ${width}px: B2 argument, evidence and compromise, ${demo?'read-only demo and actual slow playback':'targeted review, unscored fallback, next-day rotation and real playback'}; A1–B1 unchanged`);
  await context.close();
 }
} finally {await browser.close();}
