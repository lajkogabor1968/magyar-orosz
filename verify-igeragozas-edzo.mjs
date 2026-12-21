import {workshopPanel,workshopPractice} from './test-workshop-navigation.mjs';
import assert from 'node:assert/strict';
import {join} from 'node:path';
import m from './igeragozas-motor.js';
const gold=`
kér kérek kérsz kér kérem kéred kéri
olvas olvasok olvasol olvas olvasom olvasod olvassa
ír írok írsz ír írom írod írja
néz nézek nézel néz nézem nézed nézi
kifizet kifizetek kifizetsz kifizet kifizetem kifizeted kifizeti
küld küldök küldesz küld küldöm küldöd küldi
keres keresek keresel keres keresem keresed keresi
vesz veszek veszel vesz veszem veszed veszi
választ választok választasz választ választom választod választja
megnyit megnyitok megnyitsz megnyit megnyitom megnyitod megnyitja
lefordít lefordítok lefordítasz lefordít lefordítom lefordítod lefordítja
felhív felhívok felhívsz felhív felhívom felhívod felhívja
`.trim().split('\n').map(l=>l.split(' '));
assert.equal(m.questions.length,72);
for(const [lemma,...forms] of gold){
 for(const [g,s] of [['indef',0],['def',3]])for(let d=0;d<3;d++){
  const q=m.find.get(lemma+':'+g+':'+d);
  assert(q,lemma);
  assert.equal(m.model(q.w,d),forms[s+d],lemma);
  assert.equal(m.diagnose(q,forms[s+d].toUpperCase()).correct,true,lemma);
  assert.equal(m.diagnose(q,forms[s+(d+1)%3]).kind,'person',lemma);
  assert.equal(m.diagnose(q,forms[(3-s)+d]).kind,'object',lemma);
  const items=m.options(q,'mixed');
  assert.equal(new Set(items).size,3);
  assert(items.includes(forms[s+d]));
 }
}
assert.equal(m.diagnose(m.find.get('olvas:def:2'),'olvasja').kind,'sound');
assert.equal(m.diagnose(m.find.get('kér:def:0'),'kerem').kind,'accent');
assert.match(m.diagnose(m.find.get('felhív:def:0'),'felhívok').rule,/артикля нет/);
for(const topic of Object.keys(m.topics))for(let i=0;i<30;i++){
 const a=m.round(topic), b=m.round(topic,a);
 assert.equal(a.length,6);assert.equal(b.length,6);
 assert.equal(new Set(a.map(id=>m.find.get(id).w.lemma)).size,6);
 assert.equal(b.some(id=>a.includes(id)),false,'successive rounds should differ');
 for(let d=0;d<3;d++)assert.equal(a.filter(id=>m.find.get(id).dir===d).length,2);
 if(topic==='mixed')for(const g of ['indef','def'])assert.equal(a.filter(id=>m.find.get(id).w.group===g).length,3);
}
const {chromium}=process.env.CODEX_PRIMARY_RUNTIME_NODE_MODULES?await import(join(process.env.CODEX_PRIMARY_RUNTIME_NODE_MODULES,'playwright/index.mjs')):await import('playwright');
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE||'/usr/bin/chromium',args:['--no-sandbox']});
const base=process.env.CASE_COURSE_URL || 'http://127.0.0.1:8765/';
const key='magyarorosz.conjugation-trainer.v1',unaffected=['magyarorosz.possessive-trainer.v1','magyarorosz.case-trainer.v1','magyarorosz.lesson-route.v1'];
try {
 for(const width of [390,820]){
  const context=await browser.newContext({viewport:{width,height:820}});
  const page=await context.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));
  const open=(path)=>page.goto(new URL(path,base).href);
  const state=()=>page.evaluate(k=>JSON.parse(localStorage.getItem(k)),key);
  const btn=name=>page.getByRole('button',{name,exact:true});
  if(width===390){
   await open('index.html?level=A2');
   await workshopPractice(page);await page.locator('#homeExtras > summary').click();
   await page.getByRole('link',{name:/Тренажёр спряжения/}).click();
  }else{
   await open('tananyag-utvonalak.html');
   await page.getByRole('link',{name:/Определённое и неопределённое спряжение/}).click();
  }
  assert.match(page.url(),/igeragozas-edzo/);
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'Fits viewport');
  await page.evaluate(keys=>keys.forEach(k=>localStorage.setItem(k,'{"old":"untouched"}')),unaffected);
  await btn('Начать 6 заданий').click();
  assert.equal(await page.locator('.anna-lesson-guide').getAttribute('open'),null);
  const current=async()=>{const r=(await state()).run;return m.find.get(r.ids[r.at]);};
  const first=await current();
  const bad=m.model(m.lexicon.find(w=>w.lemma===first.w.lemma&&w.group!==first.w.group),first.dir);
  assert.equal(await page.locator('.case-feedback').count(),0);
  await btn(bad).click();
  assert.match(await page.locator('.case-feedback').innerText(),/другому типу дополнения/);
  await page.reload();assert.match(await page.locator('.case-feedback').innerText(),/другому типу дополнения/);
  for(let i=1;i<6;i++){
   await btn('Следующее задание').click();
   const q=await current();
   await btn(m.model(q.w,q.dir)).click();
  }
  await btn('Посмотреть результат').click();
  assert.match(await page.locator('#case-view').innerText(),/5 из 6/);
  await btn('Повторить ошибки (1)').click();
  const review=(await state()).run;assert.deepEqual(review.ids,[first.id]);
  await btn(m.model(first.w,first.dir)).click();
  await btn('Посмотреть результат').click();
  assert.match(await page.locator('#case-view').innerText(),/Результат обычного подхода не изменился: 5 \/ 6/);
  await btn('В меню тренажёра').click();
  await page.getByText('Тема и способ ответа',{exact:true}).click();
  await page.getByLabel('Формат').selectOption('write');
  await page.getByLabel('Тип спряжения').selectOption('def');
  await btn('Начать 6 заданий').click();
  const q=await current();assert.equal(q.w.group,'def');
  await page.getByLabel('Введите венгерскую форму глагола').fill(m.model(q.w,q.dir));
  await btn('Проверить').click();
  assert.match(await page.locator('.case-feedback').innerText(),/Верно/);
  for(const k of unaffected)assert.equal(await page.evaluate(k=>localStorage.getItem(k),k),'{"old":"untouched"}');
  assert.deepEqual(errors,[]);
  console.log(`PASS ${width}px: 72 verb forms, object/person diagnostics, persistence, targeted review and typing; other trainers and course unchanged`);
  await context.close();
 }
} finally {await browser.close();}
