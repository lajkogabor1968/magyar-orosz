import assert from 'node:assert/strict';
import {join} from 'node:path';
const {chromium}=process.env.CODEX_PRIMARY_RUNTIME_NODE_MODULES
 ?await import(join(process.env.CODEX_PRIMARY_RUNTIME_NODE_MODULES,'playwright/index.mjs')):await import('playwright');

const base = process.env.QUICK_PLACEMENT_URL || 'http://127.0.0.1:8765/';
const live = base.startsWith('https:');
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM_EXECUTABLE || undefined,
  args:['--no-sandbox'],
  ...(live && process.env.HTTPS_PROXY ? {proxy:{server:new URL(process.env.HTTPS_PROXY).origin}} : {})
});
const answerKey = [0,1,2,1,2,0,2,0,1,2];
const cached = process.env.QUICK_PLACEMENT_VERSION;
const url = path => {
  const u = new URL(path,base);
  if(cached) u.searchParams.set('v',cached);
  return u.href;
};

try {
  for(const width of (process.env.QA_WIDTHS?process.env.QA_WIDTHS.split(',').map(Number):[320,820])){
    const context=await browser.newContext({viewport:{width,height:820},serviceWorkers:'block',ignoreHTTPSErrors:live});
    const page=await context.newPage();
    const errors=[];
    page.on('pageerror',err=>errors.push(err.message));
    const storage=()=>page.evaluate(()=>Object.fromEntries(Object.entries(localStorage)));
    const fromPlacement=async (start=true)=>{
      await page.goto(url('gyors-szintfelmero.html'));
      if(start) await page.locator('#start').click();
    };
    const choose=async n=>{
      await page.locator('#choices label').nth(n).click();
      await page.locator('#next').click();
    };
    const assertRussianPlan=async ()=>{
      const guide=page.locator('#result details').first();
      assert.equal(await guide.evaluate(el=>el.open),false);
      await guide.locator('summary').press('Enter');
      assert.equal(await guide.evaluate(el=>el.open),true);
      assert.equal(await page.locator('#annaPlan li').count(),3);
      assert.match(await guide.innerText(),/не обязательный/);
      assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'No horizontal scrolling');
    };

    await page.goto(url('index.html'));
    await page.getByRole('link',{name:/Уже немного говорите/}).click();
    assert.match(page.url(),/gyors-szintfelmero\.html/);
    await page.getByRole('link',{name:/с нуля, без теста/}).click();
    await page.locator('.phrase[lang=hu]').waitFor();
    assert.match(await page.locator('#position').textContent(),/Фраза 1 из 5/);

    await fromPlacement();
    assert.equal(await page.locator('#next').isDisabled(),true);
    assert.equal(await page.locator('#test a').getAttribute('href'),'kezdes.html');
    const before = await storage();
    for(let i=0;i<2;i++) await choose(3);
    await page.locator('#choices label').nth(3).click();
    assert.equal(await page.locator('#next').textContent(),'Получить совет Анны');
    await page.locator('#next').click();
    assert.equal(await page.locator('#test').isVisible(),false);
    assert.equal(await page.locator('#course').getAttribute('href'),'kezdes.html');
    assert.match(await page.locator('#score').textContent(),/3 из 10.*не оценивались/);
    assert.deepEqual(await storage(),before);
    await assertRussianPlan();
    await page.locator('#course').click();
    await page.locator('.phrase[lang=hu]').waitFor();
    assert.equal(await page.locator('.phrase[lang=hu]').textContent(),'Szia!');

    await fromPlacement();
    for(let i=0;i<10;i++) await choose((answerKey[i]+1)%3);
    assert.match(await page.locator('#score').textContent(),/Правильных ответов: 0 из 10. Не знаю: 0/);
    assert.equal(await page.locator('#course').getAttribute('href'),'kezdes.html');

    for(const [level,hits,path,selector] of [
      ['A1',2,/[?]level=A1&a1lesson=1&guided=1$/, '#integratedLessonHeading'],
      ['A2',5,/[?]level=A2&lesson=1&guided=1$/, '#integratedLessonHeading'],
      ['B1',8,/b1[.]html[?]lesson=0&route=guided$/, '#title'],
      ['B2',10,/b2[.]html[?]lesson=0&route=guided$/, '#title']
    ]){
      await fromPlacement();
      const checkpoint=await storage();
      for(let i=0;i<10;i++) await choose(i<hits?answerKey[i]:3);
      assert.equal(await page.locator('#resultHeading').textContent(),'Рекомендуемый раздел: '+level);
      assert.deepEqual(await storage(),checkpoint);
      await assertRussianPlan();
      const href=await page.locator('#course').getAttribute('href');
      assert.match(href,path);
      const destination=new URL(href,base);
      if(cached) destination.searchParams.set('v',cached);
      if(live) await page.locator('#course').evaluate((a,url)=>a.href=url,destination.href);
      await page.locator('#course').click();
      await page.locator(selector).waitFor();
      if(level==='A1') assert.match(await page.locator(selector).innerText(),/знакомых слов|ismerős szó/i);
      if(level==='A2') assert.match(await page.locator(selector).innerText(),/план|terv/i);
      if(level==='B1') assert.match(await page.locator(selector).innerText(),/Állásinterjú|Собеседование/i);
      if(level==='B2') assert.match(await page.locator(selector).innerText(),/Távmunka|Удалённая/i);
    }
    await fromPlacement();
    await page.locator('#test a').click();
    await page.locator('.phrase[lang=hu]').waitFor();
    assert.deepEqual(errors,[]);
    console.log(`PASS ${width}px: no-test entry, early no-guess handoff, honest count, optional Anna plan, exact A1–B2 destinations, and no placement writes`);
    await context.close();
  }
} finally { await browser.close(); }
