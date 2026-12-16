import assert from 'node:assert/strict';
import {chromium} from 'playwright';
const base=process.env.TEST_BASE_URL||'http://127.0.0.1:8765/';
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE||undefined,args:['--no-sandbox'],...(process.env.TEST_PROXY?{proxy:{server:process.env.TEST_PROXY}}:{})});
const cases=[
 ['A1','coffee','Egy kávé kérek.','Kerek egy kavet.','Egy kávét kérek.'],
 ['A2','move-into-flat','Egy kisebb lakásban költözöm.','Egy kisebb lakasba koltozom.','Egy kisebb lakásba költözöm.'],
 ['B1','return-item','Szeretnék kicserélni ezt a terméket.','Szeretnem kicserelni ezt a termeket.','Szeretném kicserélni ezt a terméket.'],
 ['B2','verify-before-sharing','Addig nem küldöm tovább a hírt, amikor nem találok független megerősítést.','Addig nem kuldom tovabb a hirt, amig nem talalok fuggetlen megerositest.','Addig nem küldöm tovább a hírt, amíg nem találok független megerősítést.']
];
try{
 for(const width of [320,820]){
  const page=await browser.newPage({viewport:{width,height:800},ignoreHTTPSErrors:true});
  const errors=[],posts=[];
  page.on('pageerror',e=>errors.push(e.message));
  page.on('request',r=>{if(r.method()==='POST')posts.push(r.url())});
  for(const [level,id,bad,accent,good] of cases){
   await page.goto(new URL('mondatiras.html?level='+level+'&task='+id+'&origin=daily',base).href);
   const submit=page.locator('#writing button[type=submit]:enabled'),input=page.locator('#answer');
   const tip=page.locator('#anna-next'),hu=page.locator('#anna-next-hu'),model=page.locator('#model');
   const returnLink=page.locator('#anna-return'),summary=page.locator('#anna > summary');
   await submit.waitFor();
   const snapshot=()=>page.evaluate(()=>JSON.stringify(Object.entries(localStorage)));
   const saved=await snapshot();
   assert.equal(await tip.isVisible(),false);
   assert.equal(await model.isVisible(),false);
   const step=async n=>{
    assert.equal(await page.locator('#anna-steps > li').count(),3);
    assert.deepEqual(await page.locator('#anna-steps > li').evaluateAll(nodes=>nodes.map((x,i)=>x.hasAttribute('aria-current')?i+1:null).filter(Boolean)),[n]);
   };
   await summary.press('Enter');
   await step(1);
   assert.match(await tip.textContent(),/^Прочитайте/);
   assert.equal(await hu.isVisible(),false);
   await page.locator('#anna-hungarian > summary').click();
   assert.match(await hu.textContent(),/^Olvasd el/);
   assert.equal(await page.locator('#anna-hungarian li').count(),3);
   await submit.click();
   assert.match(await tip.textContent(),/^Введите/);
   assert.equal(await model.isVisible(),false);
   await input.fill(bad);
   await step(2);
   assert.match(await tip.textContent(),/Проверить/);
   assert.equal(await returnLink.isVisible(),false);
   await submit.click();
   await step(3);
   assert.match(await tip.textContent(),/^Исправьте/);
   assert.equal(await page.locator('#model').evaluate(x=>x.open),false);
   await input.fill(accent);
   await step(2);
   assert.equal(await model.isVisible(),false);
   await submit.click();
   assert.match(await tip.textContent(),/надстрочные знаки/);
   await input.fill('Valami más');
   await submit.click();
   assert.match(await tip.textContent(),/не обязательно неверный/);
   await input.fill(good);
   await summary.click();
   await submit.click();
   assert.equal(await page.locator('#feedback').getAttribute('data-state'),'correct');
   assert.equal(await tip.isVisible(),false);
   await summary.click();
   await step(3);
   assert.match(await tip.textContent(),/^Вернитесь/);
   assert.match(await hu.textContent(),/^Térj vissza/);
   assert.equal(await returnLink.getAttribute('href'),new URL('a1-mission.html?level='+level,base).href);
   assert.equal(await snapshot(),saved);
   assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
   if(level==='B2'){
    await returnLink.click();
    assert.equal(new URL(page.url()).searchParams.get('level'),'B2');
   }
  }
  await page.goto(new URL('mondatiras.html?level=B2&task=rainy-day-transport',base).href);
  await page.locator('#writing button[type=submit]:enabled').waitFor();
  await page.locator('#anna > summary').click();
  await page.locator('#answer').fill('Ha eleredne az eső, inkább busszal mennénk, nem biciklivel.');
  await page.getByRole('button',{name:'Проверить',exact:true}).click();
  assert.match(await page.locator('#anna-next').textContent(),/можно закончить/);
  assert.equal(await page.locator('#anna-return').isVisible(),false);
  assert.deepEqual(errors,[]);
  assert.deepEqual(posts,[]);
  await page.close();
  console.log('PASS '+width+'px: optional bilingual Anna guides actual writing states across A1–B2, with no answer leak, scores or writes');
 }
} finally { await browser.close(); }
