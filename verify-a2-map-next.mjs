import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import {chromium} from 'playwright';
const base=process.env.QA_BASE_URL||'http://127.0.0.1:8765/';
const unitsContext={window:{}};
vm.runInNewContext(readFileSync(new URL('./a2-guided-lessons.js',import.meta.url),'utf8'),unitsContext);
const total=3+unitsContext.window.A2Units.length;
const mapUrl=new URL('tanulasi-terkep.html?level=A2',base).href;
const live=base.startsWith('https:');
const overlay=process.env.QA_MAP_OVERLAY?readFileSync(new URL('./tanulasi-terkep.html',import.meta.url)):null;
const browser=await chromium.launch({
 executablePath:process.env.CHROMIUM_EXECUTABLE||undefined,
 ...(live&&process.env.HTTPS_PROXY?{proxy:{server:new URL(process.env.HTTPS_PROXY).origin}}:{}),
 headless:true,args:['--no-sandbox']
});
try{
 for(const width of [320,820]){
  for(const [name,state] of [
   ['empty',null],['legacy',{A2:{lessonIndex:4}}],
   ['active',{guidedPath:{A2:{frontier:4}}}],
   ['complete',{guidedPath:{A2:{frontier:total}}}]
  ]){
   const context=await browser.newContext({viewport:{width,height:720},locale:'ru-RU',serviceWorkers:'block',ignoreHTTPSErrors:live});
   try{
    if(state)await context.addInitScript(s=>localStorage.setItem('magyarorosz.lesson-route.v1',JSON.stringify(s)),state);
    if(overlay)await context.route(mapUrl,r=>r.fulfill({contentType:'text/html; charset=utf-8',body:overlay}));
    const page=await context.newPage();
    await page.goto(mapUrl,{waitUntil:'domcontentloaded',timeout:45000});
    const next=page.locator('#route-next'),resume=page.locator('#resume'),more=page.locator('#after-route');
    await next.waitFor({state:'visible',timeout:8000});
    const meter=page.locator('#progress');
    const widthFits=await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth);
    assert.ok(widthFits,name+' '+width+' should not overflow');
    assert.equal(await meter.getAttribute('max'),String(total));
    assert.equal(await more.isVisible(),name==='complete');
    if(name==='complete'){
     assert.equal(await meter.getAttribute('value'),String(total));
     assert.match(await next.textContent(),/диалог маршрута B1/);
     assert.match(await resume.getAttribute('href'),/level=A2&lesson=1&guided=1/);
     assert.match(await more.getAttribute('href'),/level=B1/);
     await more.click();
     await page.locator('#route-next').waitFor({state:'visible',timeout:8000});
     assert.match(await page.locator('#resume').getAttribute('href'),/b1\.html\?lesson=0&route=guided/);
    }else{
     const index=name==='empty'?1:5;
     assert.match(await next.textContent(),new RegExp('Следующий урок: '+index+' из '+total));
     assert.match(await page.locator('#progress-text').textContent(),new RegExp('Урок '+index+' из '+total));
     assert.match(await resume.getAttribute('href'),new RegExp('level=A2&lesson='+index+'&guided=1'));
     assert.equal(await meter.getAttribute('value'),name==='active'?'4':'0');
     if(name==='legacy')assert.match(await meter.getAttribute('aria-valuetext'),/Нет проверенных результатов/);
    }
    assert.deepEqual(await page.evaluate(()=>JSON.parse(localStorage.getItem('magyarorosz.lesson-route.v1'))),state);
    console.log('PASS A2 map:',width,name);
   }finally{await context.close()}
  }
 }
}finally{await browser.close()}
