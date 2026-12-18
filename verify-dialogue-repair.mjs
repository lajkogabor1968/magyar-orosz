import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {chromium} from 'playwright';
const base=process.env.DIALOGUE_REPAIR_URL||'http://127.0.0.1:8765/';
const live=base.startsWith('https:'),version=process.env.DIALOGUE_REPAIR_VERSION;
const proxy=live&&process.env.HTTPS_PROXY?{proxy:{server:new URL(process.env.HTTPS_PROXY).origin}}:{};
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE||undefined,args:['--no-sandbox'],...proxy});
function url(path){const u=new URL(path,base);if(version)u.searchParams.set('v',version);return u.href}
const data=level=>JSON.parse(readFileSync(new URL('./'+level+'.html',import.meta.url),'utf8').split('const LESSONS=')[1].split(';</script>')[0]);
try{
 for(const width of [320,820]){
  for(const level of ['b1','b2']){
   const context=await browser.newContext({viewport:{width,height:820},serviceWorkers:'block',ignoreHTTPSErrors:live});
   const p=await context.newPage(),errors=[];
   p.on('pageerror',e=>errors.push(e.message));
   const scoreKey='hu-ru-'+level+'-dialogues-v1', l=data(level)[0];
   const repair=p.locator('#dialogueRepair'),result=p.locator('#result'),advance=p.locator('#next');
   const points=()=>p.evaluate(key=>JSON.parse(localStorage.getItem(key)),scoreKey);
   const diary=()=>p.evaluate(()=>{
    const state=JSON.parse(localStorage.getItem('tm:habit:1:guest'));
    return {answers:Object.fromEntries(Object.entries(state?.days||{}).map(([k,row])=>[k,row.answers])),review:state?.review};
   });
   const choose=async(mistake)=>{
    for(let i=0;i<2;i++)await p.locator('#questions .question').nth(i).locator('button').nth(i===0&&mistake?(l.qs[i][2]+1)%l.qs[i][1].length:l.qs[i][2]).click();
    await p.locator('#tfChoices button').nth(l.tf[1]?0:1).click();
    await p.locator('#gapChoices button').nth(l.gap[2]).click();
    for(const word of mistake?[...l.order[2]].reverse():l.order[2])await p.locator('#orderWords').getByRole('button',{name:word,exact:true}).first().click();
   };
   await p.goto(url(level+'.html?lesson=0&route=guided'));
   await p.locator('#lesson option').first().waitFor({state:'attached'});
   await p.locator('[data-mode=listen]').click();
   assert.equal(await p.locator('#dialogueTasks').isVisible(),false);
   assert.equal(await repair.count(),0);
   await p.locator('[data-mode=read]').click();
   await choose(true);
   assert.equal(await repair.count(),0,'Repair does not expose anything before the scored check');
   await p.locator('#check').click();
   assert.equal((await points())[0].score,3);
   assert.match(await result.innerText(),/3 из 5/);
   assert.equal(await advance.isDisabled(),true);
   assert.equal(await repair.evaluate(el=>el.open),false);
   assert.match(await repair.locator('summary').innerText(),/ · 2/);
   const first=await points(),before=await diary();
   await repair.locator('summary').press('Enter');
   assert.equal(await repair.locator('[data-item=q0]').count(),1);
   const right=l.qs[0][1][l.qs[0][2]],wrong=l.qs[0][1].find(x=>x!==right);
   const wrongBtn=repair.getByRole('button',{name:wrong,exact:true});
   await wrongBtn.press('Enter');
   assert.equal(await repair.locator('[data-item=q0] button:enabled:focus').count(),1,'Wrong answer focuses a remaining choice');
   assert.match(await repair.getByRole('status').innerText(),/Попробуйте ещё раз/);
   await repair.getByRole('button',{name:right,exact:true}).press('Enter');
   assert.equal(await repair.getByRole('button',{name:/Далее/}).evaluate(el=>el===document.activeElement),true);
   assert.match(await repair.getByRole('status').innerText(),/Верно.*не изменился/);
   await p.keyboard.press('Enter');
   assert.equal(await repair.locator('[data-item=order] p:focus').count(),1);
   const checkOrder=repair.getByRole('button',{name:/Проверить порядок/});
   assert.equal(await checkOrder.isDisabled(),true);
   const chooseWords=async words=>{
    for(const word of words)await repair.locator('[data-words] button:enabled').getByText(word,{exact:true}).first().click();
   };
   await chooseWords([...l.order[2]].reverse());
   assert.equal(await checkOrder.evaluate(el=>el===document.activeElement),true,'After choosing the last word, focus is on Check');
   await p.keyboard.press('Enter');
   assert.equal(await repair.locator('[data-words] button:enabled:focus').count(),1);
   assert.match(await repair.getByRole('status').innerText(),/Соберите предложение ещё раз/);
   await chooseWords(l.order[2]);
   await p.keyboard.press('Enter');
   assert.equal(await repair.getByRole('button',{name:/Далее/}).evaluate(el=>el===document.activeElement),true);
   await p.keyboard.press('Enter');
   assert.match(await repair.innerText(),/Первый результат сохранён/);
   assert.deepEqual(await points(),first);
   assert.deepEqual(await diary(),before);
   assert.match(await result.innerText(),/3 из 5/);
   assert.equal(await advance.isDisabled(),true,'A correct unscored repair cannot unlock the next dialogue');
   assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'Fits viewport');
   await p.locator('#retry').click();
   assert.equal(await repair.count(),0);
   await choose(false);
   await p.locator('#check').click();
   assert.equal((await points())[0].score,5);
   assert.equal(await advance.isEnabled(),true);
   assert.equal(await repair.count(),0);
   assert.deepEqual(errors,[]);
   console.log(`PASS ${width}px ${level}: listening gate, selected errors only, multiple choice and word order repair, original score and XP kept, real 5/5 opens next`);
   await context.close();
  }
 }
} finally {await browser.close();}
