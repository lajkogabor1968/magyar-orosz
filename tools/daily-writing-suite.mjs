import assert from 'node:assert/strict';
import {chromium} from 'playwright';
const base=process.env.TEST_BASE_URL||'http://127.0.0.1:8765/';
const launch={executablePath:process.env.CHROMIUM_EXECUTABLE||undefined,args:['--no-sandbox'],...(process.env.TEST_PROXY?{proxy:{server:process.env.TEST_PROXY}}:{})};
export async function verifyDailyWriting({level,unlinked,cases,demo}){
 const browser=await chromium.launch(launch);
 try{
  for(const width of [390,820]){
   const page=await browser.newPage({viewport:{width,height:800},ignoreHTTPSErrors:true});
   const errors=[],posts=[];
   page.on('pageerror',e=>errors.push(e.message));
   page.on('request',r=>{if(r.method()==='POST')posts.push(r.url())});
   const daily=new URL('a1-mission.html?level='+level,base).href;
   const key='magyarorosz.'+level.toLowerCase()+'-daily-mission.v1';
   const snapshot=()=>page.evaluate(key=>localStorage.getItem(key),key);
   const seed=(index,cursor)=>page.evaluate(({key,index,cursor,scenarioCount})=>{
    const d=new Date();const day=Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000);
    localStorage.setItem(key,JSON.stringify({version:1,next:(index+1)%scenarioCount,doneDays:1,mistakes:{},mission:{day,index,cursor,answers:Array(cursor).fill(0),variant:2}}));
   },{key,index,cursor,scenarioCount:cases.length});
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
    const feedback=await page.locator('#feedback').textContent();
    if(rule instanceof RegExp)assert.match(feedback,rule);
    else assert.ok(feedback.includes(rule));
    await page.locator('#answer').fill(good);
    await submit.click();
    assert.equal(await page.locator('#feedback').getAttribute('data-state'),'correct');
    assert.equal(await snapshot(),saved);
    await page.getByRole('link',{name:'← К заданию дня'}).click();
    await page.getByRole('heading',{name:'На сегодня готово!',exact:true}).waitFor();
    assert.equal(await page.getByText(/С первого раза:/).textContent(),result);
    assert.equal(await snapshot(),saved);
   }
   await page.goto(new URL('mondatiras.html?level='+level+'&task='+unlinked+'&origin=daily',base).href);
   await page.locator('#writing button[type=submit]:enabled').waitFor();
   assert.equal(await page.locator('#lessonBack').isVisible(),false);
   if(demo){
    const saved=await snapshot();
    await page.goto(new URL('a1-mission.html?level='+level+'&demo='+demo,base).href);
    await page.getByText('Пробный урок · около 5 минут · без XP',{exact:true}).waitFor();
    assert.equal(await page.getByText('Дополнительно: написать одну фразу',{exact:true}).count(),0);
    assert.equal(await snapshot(),saved);
   }
   assert.deepEqual(errors,[]);
   assert.deepEqual(posts,[]);
   await page.close();
   console.log('PASS '+width+'px: all '+(cases.length===3?'three':cases.length)+' '+level+' mission results link to matching optional writing and return with scores unchanged');
  }
 } finally { await browser.close(); }
}
