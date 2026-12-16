import assert from 'node:assert/strict';
import { join } from 'node:path';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const { chromium } = process.env.CODEX_PRIMARY_RUNTIME_NODE_MODULES
  ? await import(join(process.env.CODEX_PRIMARY_RUNTIME_NODE_MODULES,'playwright/index.mjs'))
  : await import('playwright');
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE||'/usr/bin/chromium',args:['--no-sandbox']});
const base=process.env.ZERO_COURSE_URL || 'http://127.0.0.1:8765/';
const phrases=['Szia!','Jó napot kívánok!','A nevem Anna.','Igen, kérem.','Nem, köszönöm.'];
const manifest={window:{}};
runInNewContext(readFileSync(new URL('audio/elevenlabs-pilot.js',import.meta.url),'utf8'),manifest);
const knownPath=phrase=>manifest.window.TanuloElevenLabsPilot.clips[JSON.stringify(['female',phrase])];

try {
  for(const width of [390,820]){
    const context=await browser.newContext({viewport:{width,height:820},serviceWorkers:'block'});
    const page=await context.newPage();
    const errors=[];
    page.on('pageerror',error=>errors.push(error.message));
    const at=()=>page.locator('#position').textContent();
    const btn=name=>page.getByRole('button',{name,exact:true});
    const course=()=>page.goto(new URL('index.html',base).href);
    if(width===390){
      await course();
      await page.locator('#landingLevelMenu label').filter({hasText:'A2'}).click();
      assert.equal(await page.locator('#zeroStartCard').isVisible(),false);
      await page.locator('#landingLevelMenu label').filter({hasText:'A1'}).click();
      assert.match(await page.locator('#landingStart').textContent(),/Начать с нуля/);
      await page.locator('#landingStart').click();
    }else{
      await page.goto(new URL('gyors-szintfelmero.html',base).href);
      assert.equal(await page.getByRole('link',{name:'Я начинающий → с нуля, без теста'}).getAttribute('href'),'kezdes.html');
      await page.goto(new URL('tananyag-utvonalak.html',base).href);
      await page.getByRole('link',{name:/Начать с нуля с Анной/}).click();
    }
    await page.locator('.phrase[lang=hu]').waitFor();
    assert.match(await at(),/Фраза 1 из 5/);
    assert.equal(await page.locator('#anna-plan li').count(),3);
    assert.match(await page.locator('#anna-plan [aria-current=step]').textContent(),/Шаг 1/);
    assert.equal(await page.locator('#anna-next').isVisible(),false);
    await page.locator('#anna-ask > summary').press('Enter');
    assert.match(await page.locator('#anna-position').textContent(),/фраза 1 из 5/);
    assert.match(await page.locator('#anna-next').textContent(),/Послушать/);
    await page.getByText('Magyarul',{exact:true}).click();
    assert.match(await page.locator('#anna-next-hu').textContent(),/Lejátszás/);
    await page.locator('#anna-ask > summary').click();
    assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'No horizontal scrolling');
    for(let i=0;i<phrases.length;i++){
      assert.equal(await page.locator('.phrase[lang=hu]').textContent(),phrases[i]);
      assert.equal(await page.locator('.translation p').isVisible(),false);
      await page.locator('.translation summary').press('Enter');
      assert.equal(await page.locator('.translation p').isVisible(),true);
      await page.locator(i===1?'#slow':'#play').click();
      await page.waitForFunction(()=>document.querySelector('#clip').ended,{}, {timeout:14000});
      assert(knownPath(phrases[i]), 'Exact female clip exists in the catalogue');
      assert((await page.locator('#clip').getAttribute('src'))===knownPath(phrases[i]), 'Player uses the exact female clip');
      if(i===1)assert.equal(await page.locator('#clip').evaluate(el=>el.playbackRate),.8);
      await btn(i===4?'Попробовать в ситуации':'Следующая фраза').click();
      if(i===0){await page.reload();assert.match(await at(),/Фраза 2 из 5/);assert.match(await page.locator('#anna-position').textContent(),/фраза 2 из 5/);}
    }
    assert.equal(await page.locator('.translation').count(),0);
    assert.match(await page.locator('#anna-plan [aria-current=step]').textContent(),/Шаг 2/);
    await btn('Szia!').click();
    assert.match(await page.locator('#feedback').textContent(),/Попробуйте снова/);
    assert.match(await page.locator('#anna-next').textContent(),/Добрый день/);
    await btn('Jó napot kívánok!').click();
    await page.reload();
    assert.match(await page.locator('#anna-next').textContent(),/Следующая ситуация/);
    await btn('Следующая ситуация').click();
    await btn('A nevem Anna.').click();
    await btn('Следующая ситуация').click();
    await btn('Nem, köszönöm.').click();
    const practiceStats=()=>page.evaluate(()=>{
      const days=Object.values(JSON.parse(localStorage.getItem('tm:habit:1:guest')).days);
      return {
        xp:days.reduce((n,day)=>n+Object.values(day.answers).reduce((a,b)=>a+b,0),0),
        completions:days.filter(day=>Object.hasOwn(day.answers,'daily:anna-starter:complete')).length,
        active:days.some(day=>day.ms>0),
        lessons:days.reduce((n,day)=>n+Object.keys(day.lessons||{}).length,0)
      };
    });
    await btn('Завершить тренировку').click();
    assert.deepEqual(await practiceStats(),{xp:15,completions:1,active:true,lessons:0});
    await page.reload();
    assert.deepEqual(await practiceStats(),{xp:15,completions:1,active:true,lessons:0});
    assert.match(await page.locator('#anna-plan [aria-current=step]').textContent(),/Шаг 3/);
    assert.match(await page.locator('#anna-next').textContent(),/Перейти к уроку 1/);
    assert.equal(await page.evaluate(()=>localStorage.getItem('magyarorosz.lesson-route.v1')),null);
    await btn('Jó napot kívánok!').click();
    assert.equal(await page.locator('.phrase').textContent(),'Jó napot kívánok!');
    await btn('К итогам').click();
    await page.getByRole('link',{name:'Перейти к уроку 1 · A1',exact:true}).click();
    await page.locator('#integratedLessonHeading').waitFor();
    assert.match(page.url(),/a1lesson=1/);
    await page.locator('#annaLesson > summary').press('Enter');
    await page.locator('#annaLessonPlan [aria-current=step]').waitFor();
    assert.equal(await page.locator('#annaLessonPlan li').count(),3);
    assert.match(await page.locator('#annaLessonPosition').textContent(),/урок 1 · «Слова»/);
    assert.match(await page.locator('#annaLessonNext').textContent(),/слова/);
    await course();
    await page.locator('#zeroStartLink').waitFor();
    assert.equal(await page.locator('#zeroStartLink').textContent(),'Повторить первые фразы');
    assert(await page.locator('#zeroStartCard').evaluate(el=>!el.closest('#landingExtras')));
    assert.deepEqual(errors,[]);
    console.log(`PASS ${width}px: entry, five female recordings, hidden translations, saved position, targeted review and handoff to A1 lesson 1`);
    await context.close();
  }
} finally { await browser.close(); }
