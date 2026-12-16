import assert from 'node:assert/strict';
import {chromium} from 'playwright';
const base=process.env.TEST_BASE_URL||'http://127.0.0.1:8765/';
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE||undefined,args:['--no-sandbox'],...(process.env.TEST_PROXY?{proxy:{server:process.env.TEST_PROXY}}:{})});
try{
 for(const width of [320,820]){
  const page=await browser.newPage({viewport:{width,height:800},ignoreHTTPSErrors:true});
  const posts=[],errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  page.on('request',r=>{if(r.method()==='POST')posts.push(r.url())});
  const variants=[
    ['?level=A1&task=coffee&origin=daily','Egy kávét kérek.','a1-mission.html?level=A1'],
    ['?level=A2&task=parcel&from=4&guided=1','Egy csomagot szeretnék átvenni.','./?level=A2&lesson=4&guided=1'],
    ['?level=B2&task=only-on-friday&origin=grammar&map=1','Csak pénteken tudok válaszolni.','kontrasztiv-nyelvtan.html?level=B2&topic=6&resumeWriting=1&from=map#transfer']
  ];
  for(const [query,text,returnPath] of variants){
   await page.goto(new URL('mondatiras.html'+query,base).href);
   const submit=page.locator('#writing button[type=submit]:enabled'),extra=page.locator('#writing-extra');
   const input=page.locator('#answer');
   await submit.waitFor();
   const snapshot=()=>page.evaluate(()=>JSON.stringify(Object.entries(localStorage)));
   const saved=await snapshot();
   assert.match(await page.locator('#position').textContent(),/Дополнительное упражнение/);
   assert.equal(await page.locator('#lessonBack').evaluate(a=>a.href),new URL(returnPath,base).href);
   assert.equal(await extra.isVisible(),true);
   assert.equal(await extra.evaluate(e=>e.open),false);
   for(const selector of ['#writingLevels','#next','#prev','#writing-criteria','#writingCatalog','#writingHome']) assert.equal(await page.locator(selector).isVisible(),false,selector);
   assert.equal(await page.locator('#answer').isVisible(),true);
   await input.fill(text);
   await submit.click();
   assert.equal(await page.locator('#feedback').getAttribute('data-state'),'correct');
   assert.equal(await extra.evaluate(e=>e.open),false);
   await extra.locator(':scope > summary').press('Enter');
   assert.equal(await page.locator('#writingLevels').isVisible(),true);
   assert.equal(await page.locator('#writing-criteria').isVisible(),true);
   assert.equal(await page.locator('#writing-criteria').evaluate(e=>e.open),false);
   await page.locator('#next').click();
   assert.match(await page.locator('#position').textContent(),/Задание \d+ из \d+/);
   await page.locator('#prev').click();
   assert.equal(await input.inputValue(),text);
   assert.equal(await page.locator('#feedback').getAttribute('data-state'),'correct');
   await extra.locator(':scope > summary').click();
   assert.equal(await extra.evaluate(e=>e.open),false);
   assert.equal(await page.locator('#next').isVisible(),false);
   assert.equal(await snapshot(),saved);
   assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
  }
  await page.goto(new URL('mondatiras.html?level=B1&task=finish-shift&origin=daily',base).href);
  await page.locator('#writing button[type=submit]:enabled').waitFor();
  assert.equal(await page.locator('#lessonBack').isVisible(),false);
  assert.equal(await page.locator('#writing-extra').isVisible(),false);
  assert.equal(await page.locator('#writingLevels').isVisible(),true);
  assert.equal(await page.locator('#next').isVisible(),true);
  assert.equal(await page.locator('#writing-criteria').isVisible(),true);
  assert.deepEqual(posts,[]);
  assert.deepEqual(errors,[]);
  await page.close();
  console.log('PASS '+width+'px: one linked writing task upfront; optional catalogue preserves drafts, feedback and exact return');
 }
} finally { await browser.close(); }
