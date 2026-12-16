import assert from 'node:assert/strict';
import {chromium} from 'playwright';
const base=process.env.TEST_BASE_URL||'http://127.0.0.1:8765/';
const launch={executablePath:process.env.CHROMIUM_EXECUTABLE||undefined,args:['--no-sandbox'],...(process.env.TEST_PROXY?{proxy:{server:process.env.TEST_PROXY}}:{})};
const browser=await chromium.launch(launch);
const cases=[
 ['Ремонт в съёмной квартире','tap-still-drips','Már elzárom a vizet, de a csap még mindig csöpög','Már elzártam a vizet, de a csap még mindig csöpög',/уже выполнено/],
 ['Возврат покупки','return-item','Szeretnék kicserélni ezt a terméket','Ki szeretném cserélni ezt a terméket',/szeretném/],
 ['Обмен сменами','swap-a-shift','Tudnál veled műszakot cserélni','Tudnál velem műszakot cserélni',/с тобой/]
];
try{
 for(const width of [390,820]){
  const page=await browser.newPage({viewport:{width,height:800},ignoreHTTPSErrors:true});
  const errors=[],posts=[];
  page.on('pageerror',e=>errors.push(e.message));
  page.on('request',r=>{if(r.method()==='POST')posts.push(r.url())});
  const daily=new URL('a1-mission.html?level=B1',base).href;
  const snapshot=()=>page.evaluate(()=>localStorage.getItem('magyarorosz.b1-daily-mission.v1'));
  const seed=(index,cursor)=>page.evaluate(({index,cursor})=>{
   const d=new Date();const day=Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000);
   localStorage.setItem('magyarorosz.b1-daily-mission.v1',JSON.stringify({version:1,next:(index+1)%3,doneDays:1,mistakes:{},mission:{day,index,cursor,answers:Array(cursor).fill(0),variant:2}}));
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
   assert.match(await page.locator('#feedback').textContent(),rule);
   await page.locator('#answer').fill(good);
   await submit.click();
   assert.equal(await page.locator('#feedback').getAttribute('data-state'),'correct');
   assert.equal(await snapshot(),saved);
   await page.getByRole('link',{name:'← К заданию дня'}).click();
   await page.getByRole('heading',{name:'На сегодня готово!',exact:true}).waitFor();
   assert.equal(await page.getByText(/С первого раза:/).textContent(),result);
   assert.equal(await snapshot(),saved);
  }
  await page.goto(new URL('mondatiras.html?level=B1&task=finish-shift&origin=daily',base).href);
  await page.locator('#writing button[type=submit]:enabled').waitFor();
  assert.equal(await page.locator('#lessonBack').isVisible(),false);
  assert.deepEqual(errors,[]);
  assert.deepEqual(posts,[]);
  await page.close();
  console.log('PASS '+width+'px: all three B1 mission results link to matching optional writing and return with scores unchanged');
 }
} finally { await browser.close(); }
