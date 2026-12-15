import assert from 'node:assert/strict';
import {chromium} from 'playwright';

const base = process.env.CULTURE_TEST_URL || 'http://127.0.0.1:8765/';
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM_EXECUTABLE || undefined,
  args:['--no-sandbox'],
  ...(process.env.CULTURE_TEST_PROXY ? {proxy:{server:process.env.CULTURE_TEST_PROXY}} : {})
});
const themes = ['ujev','karacsony','disznovagas','husvet','majus-1','augusztus-20'];
const levels = ['A1','A2-B1'];
try {
  for (const width of [390,820]) {
    const page = await browser.newPage({viewport:{width,height:800},ignoreHTTPSErrors:true});
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    await page.goto(new URL('tananyag-utvonalak.html',base).href);
    const link = page.locator('a[href^="magyar-szokasok.html?tema=karacsony"]');
    await link.click();
    assert.match(page.url(), /tema=karacsony/);
    const guide = page.locator('.culture-guide');
    assert.match(await guide.locator('h3').innerText(),/представиться/);
    const ask = guide.getByRole('button',{name:'Анна, что дальше?'});
    await ask.click();
    assert.equal(await page.evaluate(()=>document.activeElement.id),'fullReading');
    const first = page.locator('#passage .read-row').nth(0);
    const second = page.locator('#passage .read-row').nth(1);
    await first.locator('summary').click();
    assert.equal(await first.locator('details').getAttribute('open'),'');
    assert.equal(await second.locator('details').getAttribute('open'),null);
    await ask.click();
    assert.equal(await page.evaluate(()=>document.activeElement.id),'lessonQuestions');
    assert.equal(await page.locator('#quiz button.correct').count(),0);
    await page.locator('#quiz .question').nth(0).locator('button:not([data-choice="1"])').first().click();
    assert.match(await page.locator('#quiz .question').nth(0).locator('[role=status]').innerText(), /Максим приходит в шесть/);
    await page.locator('#quiz .question').nth(1).locator('button[data-choice="1"]').click();
    assert.match(await page.locator('#score').innerText(),/1 \/ 2/);
    await ask.click();
    assert.equal(await page.evaluate(()=>document.activeElement.id),'cultureSpeakingTitle');
    assert.equal(await page.locator('#cultureSpeakingTitle').locator('..').getAttribute('open'),'');
    const model = page.locator('#cultureModel');
    assert.equal(await model.getAttribute('open'),null);
    await model.locator(':scope > summary').click();
    assert.equal(await model.locator('.read-source').first().innerText(),'Olga vagyok.');
    await model.locator('.read-row summary').first().click();
    assert.equal(await model.locator('.read-target').first().innerText(),'Я Ольга.');
    assert.equal(await model.locator('.read-row details').nth(1).getAttribute('open'),null);
    const listening = page.locator('#karacsonyi-hallas');
    assert.equal(await listening.locator('.question').count(),0);
    assert.equal(await listening.locator(':scope > details').isVisible(),false);
    await listening.getByRole('button',{name:/80%/}).click();
    await listening.getByText('Диалог закончился.').waitFor({timeout:45000});
    assert.equal(await listening.locator('.question').count(),2);
    assert.equal(await listening.locator(':scope > details').isVisible(),false);
    await listening.locator('.question').nth(0).getByRole('button',{name:'Diósat.'}).click();
    assert.equal(await listening.locator(':scope > details').isVisible(),false);
    await listening.locator('.question').nth(1).getByRole('button',{name:'Terítsen meg.'}).click();
    assert.equal(await listening.locator(':scope > details').isVisible(),true);
    assert.match(await listening.innerText(),/2 \/ 2/);
    await listening.getByRole('button',{name:/Заново/}).click();
    await listening.getByRole('button',{name:/Только текст/}).click();
    assert.equal(await listening.locator('.question').count(),0);
    assert.match(await listening.innerText(),/без оценки/);
    const goals = new Set();
    for (const level of levels) for (const theme of themes) {
      await page.goto(new URL('magyar-szokasok.html?level='+level+'&tema='+theme,base).href);
      assert.equal(await guide.locator('.culture-steps a').count(),3);
      goals.add(await guide.locator('h3').innerText());
      await guide.locator('.culture-steps a').nth(2).click(); // optional jump without reading or scores
      assert.equal(await page.evaluate(()=>document.activeElement.id),'cultureSpeakingTitle');
      assert.match(await page.locator('#score').innerText(),/0 \/ [28] · Отвечено: 0/);
      const turn = page.locator('#cultureSpeakingTitle').locator('..');
      await turn.getByText('Показать перевод задания',{exact:true}).click();
      assert.match(await turn.locator('details[open] p[lang="ru"]').first().innerText(),/[А-Яа-я]/);
      const itemModel = turn.locator('#cultureModel');
      assert.equal(await itemModel.getAttribute('open'),null);
      await itemModel.locator(':scope > summary').click();
      const modelLine = itemModel.locator('.read-row').first();
      assert.equal(await modelLine.locator('.read-source').getAttribute('lang'),'hu');
      assert.equal(await modelLine.locator('.read-target').isVisible(),false);
      await modelLine.locator('summary').click();
      assert.match(await modelLine.locator('.read-target').innerText(),/[А-Яа-я]/);
      for(const row of await page.locator('#quiz .question').all()){
        await row.locator('button[data-choice="1"]').click();
        assert.match(await row.locator('[role=status] span[lang="ru"]').innerText(),/[А-Яа-я]/);
      }
      assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth <= innerWidth),true);
    }
    assert.equal(goals.size,12);
    assert.deepEqual(errors,[]);
    console.log(`PASS ${width}px: catalogue to Christmas, Anna 1–2–3, real gated Christmas MP3, 12 goals and models, Russian quiz feedback, optional skipping`);
    await page.close();
  }
} finally {
  await browser.close();
}
