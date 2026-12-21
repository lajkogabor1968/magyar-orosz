import {workshopPanel,workshopPractice} from './test-workshop-navigation.mjs';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { chromium } from 'playwright';
const require = createRequire(import.meta.url);
const { rows, assess } = require('./mondatiras.js');
const base = process.env.TEST_BASE_URL || 'http://127.0.0.1:8765/';
const even = value => String(value).normalize('NFD');
assert.deepEqual(['A1','A2','B1','B2'].map(level=>rows.filter(r=>r.level===level).length),[11,9,4,5]);
const inventory = {accepted:0, known:0};
for (const row of rows) {
  for (const answer of row.ok) {
    inventory.accepted++;
    assert.equal(assess(row,even('  '+answer.toUpperCase()+'  ')).kind,'correct');
  }
  for (const [category, rule] of Object.entries(row.errors)) {
    for (const answer of rule.forms) {
      inventory.known++;
      assert.equal(assess(row,answer).category,category,answer);
    }
  }
  assert.equal(assess(row,'???').kind,'empty');
  assert.equal(assess(row,'Текст для проверки').kind,'unknown');
}
assert.equal(assess(rows[1],'Bemegyek a boltba.').kind,'unknown','a possible valid variant is not marked wrong');
assert.deepEqual(assess(rows[0],'Kerek egy kavet!!'),{kind:'accent',words:['kérek','kávét']});
assert.equal(assess(rows[3],'Elolvastam a levél.').category,'object');
const browser = await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE || undefined,args:['--no-sandbox'],...(process.env.TEST_PROXY?{proxy:{server:process.env.TEST_PROXY}}:{})});
const must = (value,msg) => assert.equal(Boolean(value),true,msg);
const expected = new URL('mondatiras.html',base);
try {
  for (const width of [390,820]) {
    const context = await browser.newContext({viewport:{width,height:800},ignoreHTTPSErrors:true});
    const page = await context.newPage();
    const errors = [];
    let posting = 0;
    page.on('pageerror', e => errors.push(e.message));
    page.on('request', r => {if(r.method() !== 'GET') posting++;});
    if (width === 390) {
      await page.goto(new URL('tananyag-utvonalak.html',base).href);
      await page.getByRole('link',{name:/Пишем по-венгерски/}).click();
    } else {
      await page.goto(base);
      const link = page.locator('a[href="./mondatiras.html"]');
      await workshopPractice(page);
      await link.click();
    }
    assert.equal(page.url(),expected.href);
    await page.locator('#goal').filter({hasText:'Могу вежливо заказать кофе.'}).waitFor();
    const existing = await page.evaluate(()=>JSON.stringify(Object.entries(localStorage)));
    const input=page.locator('#answer');
    const submit=page.getByRole('button',{name:'Проверить',exact:true});
    const reply=page.locator('#feedback');
    const next=page.getByRole('button',{name:'Следующее задание'});
    await submit.click();
    assert.match(await reply.textContent(),/Сначала/);
    must(!(await page.locator('#model').isVisible()),'empty answer leaves example hidden');
    await page.getByText('Анна: что делать дальше?',{exact:true}).click();
    assert.equal(await page.locator('#anna-steps > li').count(),3);
    await input.pressSequentially('Kerek egy kavet');
    await submit.click();
    assert.match(await reply.textContent(),/надстрочные знаки/);
    await page.locator('#model > summary').click();
    must(await page.locator('#sample').isVisible(),'Hungarian example visible first');
    must(!(await page.locator('#ru').isVisible()),'Russian sample initially hidden');
    await page.locator('#translation > summary').click();
    assert.match(await page.locator('#ru').textContent(),/кофе/);
    await input.evaluate(el=>{el.value='Egy kávé kérek'; el.dispatchEvent(new Event('input',{bubbles:true}));});
    await submit.click();
    assert.match(await reply.textContent(),/винительном/);
    await input.evaluate(el=>{el.setSelectionRange(8,8);});
    await page.getByRole('button',{name:'ű',exact:true}).click();
    assert.match(await input.inputValue(),/ű/);
    must(!(await page.locator('#model').isVisible()),'stale model hidden when editing');
    await input.evaluate(el=>{el.value='Egy kávét kérek!'; el.dispatchEvent(new Event('input',{bubbles:true}));});
    await submit.click();
    assert.match(await reply.textContent(),/^Верно/);
    await next.click();
    await input.evaluate(el=>{el.value='Bemegyek a boltba.'; el.dispatchEvent(new Event('input',{bubbles:true}));});
    await submit.click();
    assert.match(await reply.textContent(),/не обязательно неверный/);
    await next.click();
    assert.match(await page.locator('#position').textContent(),/A1 · Задание 3 из 11/);
    await page.getByRole('button',{name:'A2',exact:true}).click();
    for (const [i,row] of rows.filter(r=>r.level==='A2').slice(0,3).entries()) {
      if(i) await next.click();
      const rule=Object.values(row.errors)[0];
      await input.evaluate((el,v)=>{el.value=v; el.dispatchEvent(new Event('input',{bubbles:true}));},rule.forms[0]);
      await submit.click();
      assert.equal(await reply.getAttribute('data-state'),'known');
      assert.ok((await reply.textContent()).includes(rule.fix));
      await input.evaluate((el,v)=>{el.value=v; el.dispatchEvent(new Event('input',{bubbles:true}));},row.ok[1]);
      await submit.click();
      assert.equal(await reply.getAttribute('data-state'),'correct');
    }
    for(const level of ['B1','B2']){
      await page.getByRole('button',{name:level,exact:true}).click();
      for(const [i,row] of rows.filter(r=>r.level===level).entries()){
        if(i)await next.click();
        await input.fill(Object.values(row.errors)[0].forms[0]);await submit.click();
        assert.equal(await reply.getAttribute('data-state'),'known');
        assert.ok((await reply.textContent()).includes(Object.values(row.errors)[0].fix));
        await input.fill(row.ok[1]);await submit.click();
        assert.equal(await reply.getAttribute('data-state'),'correct');
      }
    }
    await page.getByRole('button',{name:'A1',exact:true}).click();
    assert.equal(await input.inputValue(),'Egy kávét kérek!');
    await page.getByText('Варианты ответов и критерии проверки',{exact:true}).click();
    assert.equal(await page.locator('#key > li').count(),29);
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth <= innerWidth));
    assert.deepEqual(errors,[]);
    assert.equal(posting,0);
    assert.equal(await page.evaluate(()=>JSON.stringify(Object.entries(localStorage))),existing);
    await page.goto(new URL('mondatiras.html?level=B2&task=only-on-friday&from=1',base).href);
    await page.locator('#goal').filter({hasText:'когда смогу ответить'}).waitFor();
    assert.match(await page.locator('#position').textContent(),/B2 · Задание 2 из 5/);
    assert.equal(await page.locator('#lessonBack').isVisible(),false);
    assert.equal(await page.locator('#model').isVisible(),false);
    await context.close();
    console.log(`PASS ${width}px: catalog/home entry, optional Anna, accent, B1–B2 specific feedback, valid alternatives, unknown is ungraded, hidden model/translation, no writes.`);
  }
} finally { await browser.close(); }
console.log('PASS '+inventory.accepted+' prepared legitimate variants, '+inventory.known+' exact diagnostic examples, twenty-nine tasks.');
