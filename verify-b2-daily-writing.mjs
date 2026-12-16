import assert from 'node:assert/strict';
import {chromium} from 'playwright';
const base=process.env.TEST_BASE_URL||'http://127.0.0.1:8765/';
const launch={executablePath:process.env.CHROMIUM_EXECUTABLE||undefined,args:['--no-sandbox'],...(process.env.TEST_PROXY?{proxy:{server:process.env.TEST_PROXY}}:{})};
const browser=await chromium.launch(launch);
const cases=[
  [
    "Договориться о гибридной работе",
    "hybrid-trial",
    "Próbáljuk ki egy hónap múlva a hibrid munkarendet, aztán értékeljük az eredményt",
    "Próbáljuk ki egy hónapig a hibrid munkarendet, aztán értékeljük az eredményt.",
    "через месяц"
  ],
  [
    "Проверить новость перед пересылкой",
    "verify-before-sharing",
    "Addig nem küldöm tovább a hírt, amikor nem találok független megerősítést",
    "Addig nem küldöm tovább a hírt, amíg nem találok független megerősítést.",
    "границу ожидания"
  ],
  [
    "Выбрать транспорт для поездки",
    "rainy-day-transport",
    "Ha eleredne az eső, inkább busszal mennék, nem biciklivel",
    "Ha eleredne az eső, inkább busszal mennénk, nem biciklivel.",
    "От лица группы"
  ]
];
try{
 for(const width of [390,820]){
  const page=await browser.newPage({viewport:{width,height:800},ignoreHTTPSErrors:true});
  const errors=[],posts=[];
  page.on('pageerror',e=>errors.push(e.message));
  page.on('request',r=>{if(r.method()==='POST')posts.push(r.url())});
  const daily=new URL('a1-mission.html?level=B2',base).href;
  const snapshot=()=>page.evaluate(()=>localStorage.getItem('magyarorosz.b2-daily-mission.v1'));
  const seed=(index,cursor)=>page.evaluate(({index,cursor})=>{
   const d=new Date();const day=Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000);
   localStorage.setItem('magyarorosz.b2-daily-mission.v1',JSON.stringify({version:1,next:(index+1)%3,doneDays:1,mistakes:{},mission:{day,index,cursor,answers:Array(cursor).fill(0),variant:2}}));
  },{index,cursor});
  await page.goto(daily);
  await seed(1,2);
  await page.reload();
  await page.getByRole('heading',{name:cases[1][0],exact:true}).waitFor();
  assert.equal(await page.getByText('Дополнительно: написать одну фразу',{exact:true}).count(),0);
  for(const [index,[title,task,bad,good,rule]] of cases.entries()){
   await seed(index,5);
   await page.reload();
   await page.getByRole('heading',{name:'На сегодня готово!',exact:true}).waitFor();
   const result=await page.getByText(/С первого раза:/).textContent();
   assert.equal(await page.locator('#screen .meta').textContent(),title);
   const saved=await snapshot();
   assert.equal(await page.getByRole('link',{name:'Открыть упражнение по письму'}).isVisible(),false);
   await page.getByText('Дополнительно: написать одну фразу',{exact:true}).click();
   await page.getByRole('link',{name:'Открыть упражнение по письму'}).click();
   const submit=page.locator('#writing button[type=submit]:enabled');
   await submit.waitFor();
   assert.equal(new URL(page.url()).searchParams.get('task'),task);
   assert.equal(await page.locator('#model').isVisible(),false);
   await page.locator('#answer').fill(bad);
   await submit.click();
   assert.equal(await page.locator('#feedback').getAttribute('data-state'),'known');
   assert.ok((await page.locator('#feedback').textContent()).includes(rule));
   await page.locator('#answer').fill(good);
   await submit.click();
   assert.equal(await page.locator('#feedback').getAttribute('data-state'),'correct');
   assert.equal(await snapshot(),saved);
   await page.getByRole('link',{name:'← К заданию дня'}).click();
   await page.getByRole('heading',{name:'На сегодня готово!',exact:true}).waitFor();
   assert.equal(await page.getByText(/С первого раза:/).textContent(),result);
   assert.equal(await snapshot(),saved);
  }
  await page.goto(new URL('mondatiras.html?level=B2&task=only-on-friday&origin=daily',base).href);
  await page.locator('#writing button[type=submit]:enabled').waitFor();
  assert.equal(await page.locator('#lessonBack').isVisible(),false);
  assert.deepEqual(errors,[]);
  assert.deepEqual(posts,[]);
  await page.close();
  console.log('PASS '+width+'px: all three B2 mission results link to matching optional writing and return with scores unchanged');
 }
} finally { await browser.close(); }
