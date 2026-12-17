import assert from 'node:assert/strict';
import {chromium} from 'playwright';
const base=process.env.A2_ROLEPLAY_MAP_URL||'http://127.0.0.1:8765/';
const live=base.startsWith('https:');
const proxy=live&&process.env.HTTPS_PROXY?{proxy:{server:new URL(process.env.HTTPS_PROXY).origin}}:{};
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE||undefined,...proxy});
try{
 for(const width of (process.env.A2_ROLEPLAY_MAP_WIDTH?[Number(process.env.A2_ROLEPLAY_MAP_WIDTH)]:[320,820])){
  const c=await browser.newContext({locale:'ru-RU',viewport:{width,height:820},ignoreHTTPSErrors:live,serviceWorkers:'block'});
  if(process.env.A2_ROLEPLAY_MAP_STAGED){
   for(const name of ['tanulasi-terkep.html','index.html','lesson-book.js','a2-clothing-roleplay.js'])
    await c.route(new RegExp('/'+name.replace('.','\\.')+'(?:[?]|$)'),route=>route.fulfill({path:name,contentType:name.endsWith('html')?'text/html; charset=utf-8':'application/javascript; charset=utf-8'}));
  }
  await c.addInitScript(()=>{
   if(!localStorage.getItem('magyarorosz.lesson-route.v1')) localStorage.setItem('magyarorosz.lesson-route.v1',JSON.stringify({guidedPath:{A2:{frontier:2}},A2:{lessonIndex:2,step:1}}));
   if(!localStorage.getItem('magyarorosz.lesson-writing.v1')) localStorage.setItem('magyarorosz.lesson-writing.v1',JSON.stringify({'A2:2':'Elmentett piszkozat.'}));
  });
  const p=await c.newPage(),errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  const open=path=>p.goto(new URL(path,base).href,{waitUntil:'domcontentloaded',timeout:60000});
  const state=()=>p.evaluate(()=>Object.fromEntries(['magyarorosz.lesson-route.v1','magyarorosz.lesson-writing.v1','magyarorosz.lesson-quiz.v1','magyarorosz.lesson-checkpoint.v1'].map(k=>[k,localStorage.getItem(k)])));
  const map=p.locator('#a2-roleplay-links'), panel=id=>p.locator('[data-a2-roleplay="'+id+'"]');
  await open('tanulasi-terkep.html?level=A2&v=roleplay-map');
  assert.equal(await map.isVisible(),false);
  const initial=await state(), resume=await p.locator('#resume').getAttribute('href');
  await p.locator('#free-course > summary').press('Enter');
  assert.equal(await map.locator('a').count(),3);
  assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'No horizontal scrolling');
  for(const [id,title,lesson] of [['parcel','Получить посылку','3'],['appointment','Перенести встречу','4'],['clothes','Выбрать одежду','11']]){
   const link=map.getByRole('link',{name:title,exact:true});
   const target=new URL(await link.getAttribute('href'),base);
   assert.equal(target.searchParams.get('lesson'),lesson);
   await link.press('Enter');
   const scene=panel(id);
   await scene.locator('h4').first().waitFor();
   assert.equal(await scene.evaluate(el=>el.open),true);
   await p.waitForFunction(()=>document.activeElement?.matches('[data-a2-roleplay] > summary'));
   assert.deepEqual(await state(),initial);
   await scene.getByRole('link',{name:/К списку ситуаций A2/}).press('Enter');
   await map.waitFor();
   await p.waitForFunction(()=>document.activeElement?.id==='a2-roleplays-title');
   assert.equal(await p.locator('#resume').getAttribute('href'),resume);
   assert.deepEqual(await state(),initial);
  }
  await open('index.html?review=1&level=A2&lesson=3&section=dialogue&v=roleplay-map');
  await panel('parcel').waitFor();
  assert.equal(await panel('parcel').evaluate(el=>el.open),false);
  await open('tanulasi-terkep.html?level=B1&v=roleplay-map');
  assert.equal(await p.locator('#a2-roleplays').isVisible(),false);
  assert.equal(await map.locator('a').count(),0);
  assert.deepEqual(errors,[]);
  console.log('PASS '+width+'px A2 map: three direct scenes, keyboard focus and return, saved route and draft unchanged');
  await c.close();
 }
} finally { await browser.close(); }
