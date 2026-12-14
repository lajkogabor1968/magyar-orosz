import {chromium} from 'playwright';
import assert from 'node:assert/strict';
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE,args:['--no-sandbox']});
const url=(process.env.TEST_BASE_URL||'http://127.0.0.1:8765')+'/a1-grammar-review.html';
const key='magyarorosz.a1-grammar-journal.v1';
async function next(p){await p.getByRole('button',{name:/^(Далее →|Мой результат)$/}).click()}
async function choose(p,correct=true){
 const answer=await p.evaluate(()=>{
  const q=document.querySelector('#journal > p:last-of-type').textContent;
  return Object.values(TanmuhelyA1GrammarBank.topics).flatMap(t=>t.items).find(x=>x[0]===q)?.[1];
 });
 assert.ok(answer);
 const options=p.locator('button.option');
 if(correct)await p.getByRole('button',{name:answer,exact:true}).click();
 else {const labels=await options.allTextContents();await p.getByRole('button',{name:labels.find(x=>x!==answer),exact:true}).click()}
}
async function type(p,answer){await p.getByLabel('Ответ по-венгерски').fill(answer);await p.getByRole('button',{name:'Проверить',exact:true}).click()}
async function expected(p){return p.evaluate(()=>{
 const q=[...document.querySelectorAll('#journal > p')].map(n=>n.textContent);
 return Object.values(TanmuhelyA1GrammarBank.topics).flatMap(t=>t.items).find(x=>q.includes(x[0]))[1];
})}
try{
 for(const width of [390,1024]){
  const context=await browser.newContext({viewport:{width,height:844}}),p=await context.newPage(),errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  await p.goto(url);await p.getByRole('button',{name:'Гармония гласных',exact:true}).click();
  for(let i=0;i<3;i++){await choose(p);await next(p)}
  for(let i=0;i<3;i++){await type(p,' '+(await expected(p)).toUpperCase()+'. ');await next(p)}
  assert.match(await p.locator('#journal').innerText(),/Самостоятельно: 6 \/ 6/);
  assert.ok(await p.evaluate(k=>JSON.parse(localStorage.getItem(k)).harmony.lastVerifiedAt,key));
  // A failed answer is persisted even when the learner leaves mid-session.
  await p.getByRole('button',{name:'Повторить',exact:true}).click();await choose(p,false);
  assert.equal(await p.evaluate(k=>JSON.parse(localStorage.getItem(k)).harmony.active,key),true);
  await next(p);for(let i=0;i<2;i++){await choose(p);await next(p)}
  for(let i=0;i<3;i++){await type(p,await expected(p));await next(p)}
  assert.match(await p.locator('#journal h3').innerText(),/Закрепляем трудное/);
  await type(p,await expected(p));await next(p);
  assert.match(await p.locator('#journal').innerText(),/Самостоятельно: 5 \/ 6/);
  assert.match(await p.locator('#journal').innerText(),/Повторение трудного: 1 \/ 1/);
  assert.equal(await p.evaluate(k=>JSON.parse(localStorage.getItem(k)).harmony.streak,key),0);
  // A hint cannot count as independent recall, even with a correct answer.
  await p.getByRole('button',{name:'Повторить',exact:true}).click();
  for(let i=0;i<3;i++){await choose(p);await next(p)}
  await p.locator('#journal summary').click();await p.waitForTimeout(100);
  await type(p,await expected(p));await next(p);
  for(let i=0;i<2;i++){await type(p,await expected(p));await next(p)}
  await type(p,await expected(p));await next(p);
  assert.match(await p.locator('#journal').innerText(),/С подсказкой: 1/);
  assert.match(await p.locator('#journal').innerText(),/Самостоятельно: 5 \/ 6/);
  // Accent keys insert at the caret and empty submission does not advance.
  await p.getByRole('button',{name:'Повторить',exact:true}).click();
  for(let i=0;i<3;i++){await choose(p);await next(p)}
  const input=p.getByLabel('Ответ по-венгерски');await input.fill('kert');
  await input.evaluate(n=>n.setSelectionRange(1,2));await p.getByRole('button',{name:'é',exact:true}).click();
  assert.equal(await input.inputValue(),'kért');await input.fill('');await p.getByRole('button',{name:'Проверить',exact:true}).click();assert.ok(await input.isEnabled());
  assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
  assert.deepEqual(errors,[]);await context.close();console.log('PASS grammar recall, corrections, hints, persistence and keyboard at',width);
 }
 // Non-curated lesson questions retain choice answers to avoid exact-text grading.
 const p=await browser.newPage();await p.goto(url);await p.evaluate(k=>localStorage.setItem(k,JSON.stringify({'question:A1:0':{active:true,due:0,errors:1,lesson:'A1:0',question:{q:'Как перевести?',a:['Это телефон.','Где телефон?'],ok:0,why:'Ez — это.'}}})),key);
 await p.goto(url+'?mode=due');await p.getByRole('button',{name:'Это телефон.',exact:true}).click();await next(p);assert.match(await p.locator('#journal').innerText(),/Самостоятельно: 1 \/ 1/);console.log('PASS fallback translations remain multiple choice');await p.close();
}finally{await browser.close()}
