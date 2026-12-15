import assert from 'node:assert/strict';
import {chromium} from 'playwright';
const base=process.env.TEST_BASE_URL||'http://127.0.0.1:8765/';
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE||undefined,args:['--no-sandbox'],...(process.env.TEST_PROXY?{proxy:{server:process.env.TEST_PROXY}}:{})});
try{
 for(const width of [390,820]){
  const page=await browser.newPage({viewport:{width,height:800},ignoreHTTPSErrors:true});
  const errors=[];const posts=[];
  page.on('pageerror',e=>errors.push(e.message));page.on('request',r=>{if(r.method()!=='GET')posts.push(r.url())});
  for(const [topic,task,bad,good] of [[5,'leave-suggestion','Érdemes lenne korábban elindulnom','Érdemes lenne korábban elindulnod'],[6,'only-on-friday','Pénteken csak válaszolni tudok','Csak pénteken tudok válaszolni']]){
   await page.goto(new URL('tanulasi-terkep.html?level=B2#b2-grammar-path',base).href);
   await page.evaluate(()=>localStorage.setItem('magyar-orosz.kontrasztiv.v1',JSON.stringify({'B2:4':75,'B2:5':100})));
   await page.locator('#b2-grammar-topics a[href*="topic='+topic+'&"]').click();
   const radios=page.locator('#questions fieldset').first().locator('input');
   await radios.first().waitFor();
   await radios.first().check();
   const selected=await radios.first().getAttribute('value');
   const snapshot=async()=>page.evaluate(()=>localStorage.getItem('magyar-orosz.kontrasztiv.v1'));
   const scores=await snapshot();
   assert.equal(await page.locator('#result').innerText(),'');
   await page.locator('#transfer a').click();
   await page.locator('#writing button[type=submit]:enabled').waitFor();
   assert.equal(new URL(page.url()).searchParams.get('task'),task);
   assert.equal(await page.locator('#model').isVisible(),false);
   await page.locator('#answer').fill(bad);
   await page.getByRole('button',{name:'Проверить',exact:true}).click();
   assert.equal(await page.locator('#feedback').getAttribute('data-state'),'known');
   await page.locator('#answer').fill(good);
   await page.getByRole('button',{name:'Проверить',exact:true}).click();
   assert.equal(await page.locator('#feedback').getAttribute('data-state'),'correct');
   assert.equal(await snapshot(),scores);
   await page.locator('#lessonBack').click();
   assert.equal(new URL(page.url()).searchParams.get('topic'),String(topic));
   assert.equal(new URL(page.url()).searchParams.get('from'),'map');
   await radios.first().waitFor();
   assert.equal(await page.locator('#questions fieldset').first().locator('input:checked').getAttribute('value'),selected);
   assert.equal(await page.locator('#questions input:checked').count(),1);
   assert.equal(await page.evaluate(()=>sessionStorage.getItem('magyar-orosz.kontrasztiv.writing-draft.v1')),null);
   assert.equal(await page.locator('#result').innerText(),'');
   assert.equal(await snapshot(),scores);
   assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
  }
  await page.goto(new URL('kontrasztiv-nyelvtan.html?level=B2&topic=4',base).href);
  await page.locator('#questions input').first().waitFor();
  assert.equal(await page.locator('#transfer a').count(),0);
  assert.deepEqual(errors,[]);assert.deepEqual(posts,[]);
  console.log(`PASS ${width}px: both B2 topics link to matching unscored writing; exact map return restores quiz draft without writing scores`);
  await page.close();
 }
}finally{await browser.close()}
