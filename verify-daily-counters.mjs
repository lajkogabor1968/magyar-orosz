import assert from 'node:assert/strict';
import {chromium} from 'playwright';
const local='http://127.0.0.1:8765/';
const base=process.env.COUNTER_COURSE_URL || local;
const proxy=base.startsWith('https:')&&process.env.HTTPS_PROXY ? {proxy:{server:new URL(process.env.HTTPS_PROXY).origin}} : {};
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE||undefined,args:['--no-sandbox'],...proxy});
const key='tm:habit:1:guest';
const at=iso=>new Date(iso);
try {
  for(const width of [390,820]){
    const context=await browser.newContext({viewport:{width,height:820},timezoneId:'Europe/Budapest',serviceWorkers:'block',ignoreHTTPSErrors:true});
    const p=await context.newPage(),errors=[];
    p.on('pageerror',err=>errors.push(err.message));
    await p.clock.install({time:at('2026-12-16T10:00:00+01:00')});
    const go=path=>p.goto(new URL(path,base).href);
    const stats=()=>p.locator('#homeHabit p').innerText();
    const day=async()=>p.evaluate(key=>{
      const d=new Date(); const day=Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000;
      return JSON.parse(localStorage.getItem(key))?.days?.[day]||{};
    },key);
    await go('a1-mission.html?level=A1');
    await p.clock.fastForward(95000);
    assert.equal((await day()).ms??0,0,'Opening the mission intro is not practice');
    await p.getByRole('button',{name:'Начать задание →',exact:true}).click();
    await p.clock.fastForward(35000);
    assert((await day()).ms>=35000);
    // Rendering, focus, history restoration and scrollIntoView can all
    // scroll the page without a learner doing anything.
    await p.evaluate(()=>{window.scrollTo(0,0);document.dispatchEvent(new Event('scroll'));});
    await p.clock.fastForward(80000);
    const idle=(await day()).ms;
    assert(idle>=60000&&idle<62000,'Active time stops after one minute without interaction; got '+idle);
    const before=(await day()).ms;
    await p.getByRole('button',{name:'Отложить задание',exact:true}).click();
    await p.clock.fastForward(90000);
    assert((await day()).ms<=before+300,'Paused mission must not collect more practice minutes');

    // Finish a real fifth answer from a saved in-progress round.
    await p.evaluate(()=>{
      const now=new Date(),day=Date.UTC(now.getFullYear(),now.getMonth(),now.getDate())/86400000;
      localStorage.setItem('magyarorosz.a1-daily-mission.v1',JSON.stringify({version:1,next:8,doneDays:0,mistakes:{},mission:{day,index:8,cursor:4,answers:[0,0,0,0],variant:0}}));
    });
    await go('a1-mission.html?level=A1&start=1');
    const options=p.locator('#screen .options button:enabled');
    if(await options.count()){
      await options.first().click();
    }else{
      await p.locator('#screen form input').fill('Kártyával szeretnék fizetni.');
      await p.getByRole('button',{name:'Проверить ответ',exact:true}).click();
    }
    await p.getByRole('button',{name:'Посмотреть результат →',exact:true}).click();
    await p.getByRole('heading',{name:'На сегодня готово!',exact:true}).waitFor();
    assert.equal((await day()).answers['mission:A1:complete'],5);
    const done=await day();
    await p.clock.fastForward(70000);
    assert.deepEqual(await day(),done);
    await go('a1-mission.html?level=A1&demo=payment');
    await p.clock.fastForward(90000);
    assert.deepEqual(await day(),done,'The demo does not contribute to any counter');

    await go('index.html?level=A1');
    assert.match(await stats(),/Сегодня: 1 \/ 5 мин.*Дней подряд: 1.*[1-9][0-9]* XP.*Практик сегодня: 1 · Уроков пройдено сегодня: 0/);
    const h=await day();
    await p.evaluate(()=>{StudyHabit.completeLesson('A1:0');StudyHabit.completeLesson('A1:0');StudyHabit.completeLesson('not-a-lesson');});
    assert.match(await stats(),/Уроков пройдено сегодня: 1/);
    assert.deepEqual((await day()).answers,h.answers,'A completed lesson must not create artificial XP');
    assert.deepEqual((await day()).lessons,{'A1:0':true});
    assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'No horizontal scrolling');

    await p.clock.setFixedTime(at('2026-12-17T10:00:00+01:00'));
    await p.reload();
    assert.match(await stats(),/Сегодня: 0 \/ 5 мин.*Дней подряд: 1.*Практик сегодня: 0 · Уроков пройдено сегодня: 0/);
    assert.deepEqual(errors,[]);
    console.log(`PASS ${width}px: real active time, idle/pause/demo excluded, mission and course counters separate, no double credit, local day reset`);
    await context.close();
  }
} finally { await browser.close(); }
