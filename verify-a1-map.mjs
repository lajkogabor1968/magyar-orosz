import {workshopPanel,workshopPractice} from './test-workshop-navigation.mjs';
import assert from 'node:assert/strict';
import {chromium} from 'playwright';
const base=process.env.A1MAP_URL||'http://127.0.0.1:8765/';
const live=base.startsWith('https:'),version=process.env.A1MAP_VERSION;
const proxy=live&&process.env.HTTPS_PROXY?{proxy:{server:new URL(process.env.HTTPS_PROXY).origin}}:{};
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE||undefined,args:['--no-sandbox'],...proxy});
function url(path){const u=new URL(path,base);if(version)u.searchParams.set('v',version);return u.href}
const key='magyarorosz.lesson-route.v1';
try{
 for(const width of [320,820]){
  const context=await browser.newContext({viewport:{width,height:820},serviceWorkers:'block',ignoreHTTPSErrors:live});
  const p=await context.newPage(),errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  const map=p.locator('#a1RouteMap'),current=p.locator('#a1RouteContinue');
  const currentRow=p.locator('#a1RouteLessons [aria-current=step]');
  const total=()=>p.locator('#a1RouteLessons li').count();
  const read=()=>p.evaluate(key=>JSON.parse(localStorage.getItem(key)),key);
  const close=()=>p.locator('#a1RouteMap .dialog-close').click();
  const open=()=>p.goto(url('index.html?level=A1&map=1'));
  const all=()=>p.locator('#a1RouteAll summary').click();
  const titles=()=>p.evaluate(()=>TanuloWorkbook.guidedOverview('A1').lessons.map(x=>x.title));
  const names=()=>p.locator('#a1RouteLessons li').locator('a, span').allTextContents();

  await p.goto(url('tananyag-utvonalak.html'));
  const link=p.getByRole('link',{name:/A1 · Карта курса и прогресс/});
  assert.equal(await link.getAttribute('href'),'./?level=A1&map=1');
  if(version)await link.evaluate((a,u)=>a.href=u,url('index.html?level=A1&map=1'));
  await link.click();
  await map.waitFor();
  assert.equal(await current.getAttribute('href'),'kezdes.html');
  assert.match(await p.locator('#a1RouteStatus').innerText(),/0 из 46 уроков/);
  assert.equal(await p.locator('#a1RouteAll').evaluate(el=>el.open),false);
  assert.equal(await read(),null);
  await all();
  assert.equal(await total(),46);
  assert.deepEqual(await names(),await titles());
  assert.equal(await p.locator('#a1RouteLessons li a').count(),1);
  assert.match(await currentRow.getAttribute('href'),/a1lesson=1&guided=1/);
  assert(await map.evaluate(el=>el.scrollWidth<=el.clientWidth+1));

  await p.locator('#a1RouteFree').click();
  await p.locator('#courseCatalog').waitFor();
  await p.locator('#courseCatalogList button').nth(7).click();
  await p.locator('#integratedLessonHeading').waitFor();
  assert.match(await p.locator('#integratedLessonCounter').innerText(),/Урок 8/);
  assert.equal((await read()).guidedPath.A1.frontier,0);
  assert.equal(await p.locator('#guidedGateLabel').isVisible(),false);
  await open();await map.waitFor();
  assert.match(await current.getAttribute('href'),/a1lesson=1&guided=1/);
  await close();
  await p.waitForFunction(()=>!new URLSearchParams(location.search).has('map'));
  await workshopPractice(p);
  const recent=p.locator('#recentOpenedA1');
  assert.match(await recent.innerText(),/Последний открытый урок: 8/);
  assert.match(await recent.getAttribute('href'),/a1lesson=8$/);
  await recent.click();
  await p.locator('#integratedLessonHeading').waitFor();
  assert.match(await p.locator('#integratedLessonCounter').innerText(),/Урок 8/);
  assert.equal((await read()).guidedPath.A1.frontier,0);

  const saved={A1:{lessonIndex:2,step:1},a1LessonStages:{2:1},guidedPath:{A1:{frontier:2}},completed:{'A1:0':{score:10,max:10},'A1:1':{score:10,max:10}},migratedFirstUnit20261121:true};
  await p.evaluate(({key,saved})=>localStorage.setItem(key,JSON.stringify(saved)),{key,saved});
  await open();await map.waitFor();
  assert.deepEqual(await read(),saved);
  assert.match(await p.locator('#a1RouteNext').innerText(),/урок 3 из 46/);
  await all();
  const h=await current.getAttribute('href');
  assert.match(h,/a1lesson=3&guided=1/);
  assert.equal(await currentRow.getAttribute('href'),h);
  assert.equal(await p.locator('#a1RouteLessons li').nth(3).locator('a').count(),0);
  await current.click();
  await p.locator('#guidedGateLabel').waitFor();
  assert.match(await p.locator('#integratedLessonCounter').innerText(),/Урок 3/);
  assert.match(await p.locator('#integratedRouteProgress').innerText(),/Этап 2 из 6/);

  await p.goto(url('tanulasi-terkep.html?level=A2'));
  const switcher=p.getByRole('link',{name:'A1',exact:true});
  if(version)await switcher.evaluate((a,u)=>a.href=u,url('index.html?level=A1&map=1'));
  await switcher.click();await map.waitFor();
  assert.match(await p.locator('#a1RouteNext').innerText(),/урок 3 из 46/);
  assert.deepEqual(errors,[]);
  console.log(`PASS ${width}px: 46 canonical A1 titles, optional zero-start Anna, free practice does not advance, exact guided lesson and saved stage, A2 tab entry`);
  await context.close();
 }
} finally {await browser.close();}
