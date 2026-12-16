import assert from 'node:assert/strict';
import {chromium} from 'playwright';

const base=process.env.MAP_COURSE_URL || 'http://127.0.0.1:8765/';
const version=process.env.MAP_COURSE_VERSION;
const live=base.startsWith('https:');
const proxy=live&&process.env.HTTPS_PROXY?{proxy:{server:new URL(process.env.HTTPS_PROXY).origin}}:{};
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE||undefined,args:['--no-sandbox'],...proxy});
function url(path){
 const u=new URL(path,base);
 if(version)u.searchParams.set('v',version);
 return u.href;
}

try{
 for(const width of [320,820]){
  for(const [level,total] of [['B1',20],['B2',10]]){
   const context=await browser.newContext({viewport:{width,height:820},serviceWorkers:'block',ignoreHTTPSErrors:live});
   const page=await context.newPage(),errors=[];
   page.on('pageerror',e=>errors.push(e.message));
   const scoreKey='hu-ru-'+level.toLowerCase()+'-dialogues-v1';
   const map='tanulasi-terkep.html?level='+level;
   const main=page.locator('#resume');
   const stage=i=>page.locator('#guided-stages li').nth(i);
   const report=()=>page.locator('#progress-text').innerText();
   const ratio=()=>page.locator('#progress').evaluate(el=>[el.value,el.max]);
   const save=s=>page.evaluate(({key,s})=>localStorage.setItem(key,JSON.stringify(s)),{key:scoreKey,s});
   const read=()=>page.evaluate(k=>localStorage.getItem(k),scoreKey);
   const fromCatalogue=async()=>{
    await page.goto(url('tananyag-utvonalak.html'));
    const link=page.getByRole('link',{name:new RegExp(level+' · Карта курса и прогресс')});
    assert.equal(await link.getAttribute('href'),map);
    if(version) await link.evaluate((a,href)=>a.href=href,url(map));
    await link.click();
    await page.locator('#route-next').waitFor();
   };
   const openMap=async()=>{await page.goto(url(map));await page.locator('#route-next').waitFor();};
   await fromCatalogue();
   assert.match(await main.innerText(),/^Начать: /);
   assert.match(await page.locator('#route-next').innerText(),new RegExp('диалог 1 из '+total));
   assert.deepEqual(await ratio(),[0,total]);
   assert.equal(await report(),'Пройдено по маршруту: 0 из '+total+' диалогов');
   assert.equal(await page.locator('#guided-course').evaluate(el=>el.open),false);
   await page.locator('#guided-course summary').click();
   assert.equal(await page.locator('#guided-stages li').count(),total);
   assert.equal(await stage(0).locator('a').getAttribute('aria-current'),'step');
   assert.equal(await stage(1).locator('a').count(),0);
   assert.match(await stage(1).innerText(),/Закрыто/);

   const saved={0:{score:5},1:{score:4},2:{score:5}};
   await save(saved);
   await openMap();
   assert.deepEqual(await ratio(),[1,total],'The bar counts consecutive guided progress, not the later free-study score');
   assert.match(await page.locator('#route-next').innerText(),new RegExp('диалог 2 из '+total+'.*4/5'));
   assert.equal(await main.getAttribute('href'),'./'+level.toLowerCase()+'.html?lesson=1&route=guided');
   await page.locator('#guided-course summary').click();
   assert.equal(await stage(1).locator('a').getAttribute('href'),await main.getAttribute('href'));
   assert.equal(await stage(1).locator('a').getAttribute('aria-current'),'step');
   assert.equal(await stage(0).locator('a').count(),1);
   assert.equal(await stage(2).locator('a').count(),0);
   await page.locator('#free-course summary').click();
   const free=page.locator('#lessons li').nth(2).locator('a');
   assert.match(await free.getAttribute('href'),/[?]lesson=2$/);
   const before=await read();
   await page.goto(url('index.html?level='+level));
   assert.match(await page.locator('#homeLessonPosition').innerText(),new RegExp('Диалог 2 из '+total));
   await openMap();
   await page.locator('#guided-course summary').click();
   await stage(1).locator('a').click();
   assert.equal(new URL(page.url()).searchParams.get('lesson'),'1');
   assert.equal(new URL(page.url()).searchParams.get('route'),'guided');
   assert.equal(await read(),before);

   await save(Object.fromEntries(Array.from({length:total},(_,i)=>[i,{score:5}])));
   await openMap();
   assert.deepEqual(await ratio(),[total,total]);
   assert.match(await page.locator('#route-next').innerText(),/Маршрут завершён/);
   assert.equal(await main.innerText(),'Повторить первый диалог');
   assert.match(await main.getAttribute('href'),/[?]lesson=0&route=guided$/);
   assert.equal(await page.locator('#after-route').getAttribute('href'),level==='B1'?'tanulasi-terkep.html?level=B2':'b2-beszed-es-erveles.html');
   await page.locator('#guided-course summary').click();
   assert.equal(await page.locator('#guided-stages a').count(),total);
   assert.equal(await page.locator('#guided-stages [aria-current=step]').count(),0);
   assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'No horizontal scrolling');
   await page.locator('#after-route').click();
   assert.match(page.url(),level==='B1'?/tanulasi-terkep[.]html[?]level=B2/:/b2-beszed-es-erveles[.]html/);
   assert.deepEqual(errors,[]);
   console.log(`PASS ${width}px ${level}: catalogue, numbered route, same Continue, late free result does not bypass gate, optional next step after completion`);
   await context.close();
  }
 }
} finally { await browser.close(); }
