import assert from 'node:assert/strict';
import {join} from 'node:path';
import m from './mult-ido-motor.js';
const gold=[
 ['ír','írtál','írt','írtunk','írtad','írta','írtuk'],
 ['olvas','olvastál','olvasott','olvastunk','olvastad','olvasta','olvastuk'],
 ['néz','néztél','nézett','néztünk','nézted','nézte','néztük'],
 ['kifizet','kifizettél','kifizetett','kifizettünk','kifizetted','kifizette','kifizettük'],
 ['küld','küldtél','küldött','küldtünk','küldted','küldte','küldtük'],
 ['keres','kerestél','keresett','kerestünk','kerested','kereste','kerestük'],
 ['vesz','vettél','vett','vettünk','vetted','vette','vettük'],
 ['választ','választottál','választott','választottunk','választottad','választotta','választottuk'],
 ['megnyit','megnyitottál','megnyitott','megnyitottunk','megnyitottad','megnyitotta','megnyitottuk'],
 ['felhív','felhívtál','felhívott','felhívtunk','felhívtad','felhívta','felhívtuk']
];
assert.equal(m.questions.length,60);
assert.deepEqual(m.direction.map(x=>x.hu),['te','ő','mi']);
for(const [lemma,...forms] of gold)for(let n=0;n<6;n++){
 const p=n%3,g=n<3?'indef':'def',q=m.find.get(lemma+':'+g+':'+p),same=n<3?0:3,other=n<3?3:0;
 assert.equal(m.model(q.w,p),forms[n]);
 assert.equal(m.diagnose(q,forms[n].normalize('NFD').toUpperCase()+'.').correct,true);
 assert.equal(m.diagnose(q,forms[other+p]).kind,'object');
 assert.equal(m.diagnose(q,forms[same+(p+1)%3]).kind,'person');
 assert.equal(m.diagnose(q,forms[other+(p+1)%3]).kind,'both');
 assert.equal(new Set(m.options(q,'mixed',()=>0.5)).size,3);
 assert.match(m.frame(q.w,p).hu,/tegnap ___/);
 assert.match(m.frame(q.w,p).ru,/вчера/);
}
assert.equal(m.diagnose(m.find.get('ír:def:0'),'irtad').kind,'accent');
assert.match(m.diagnose(m.find.get('felhív:def:1'),'felhívta').rule,/артикля нет/);
assert.match(m.frame(m.find.get('küld:def:0').w,0).ru,/свою посылку/);
const rng=seed=>()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
for(const topic of Object.keys(m.topics))for(let i=0;i<100;i++){
 const a=m.round(topic,[],rng(i)),b=m.round(topic,a,rng(i+1000));
 assert.equal(a.length,6);assert.equal(b.length,6);
 assert(!a.some(x=>b.includes(x)));
 assert.equal(new Set(b.map(x=>m.find.get(x).w.lemma)).size,6);
 for(let p=0;p<3;p++)assert.equal(b.filter(id=>m.find.get(id).dir===p).length,2);
 if(topic==='mixed')assert.equal(b.filter(id=>m.find.get(id).w.group==='def').length,3);
}
const {chromium}=process.env.CODEX_PRIMARY_RUNTIME_NODE_MODULES?await import(join(process.env.CODEX_PRIMARY_RUNTIME_NODE_MODULES,'playwright/index.mjs')):await import('playwright');
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE||'/usr/bin/chromium',args:['--no-sandbox']});
const base=process.env.CASE_COURSE_URL || 'http://127.0.0.1:8765/';
const key='magyarorosz.past-tense-trainer.v1',older=['magyarorosz.conjugation-trainer.v1','magyarorosz.possessive-trainer.v1','magyarorosz.case-trainer.v1','magyarorosz.lesson-route.v1'];
try {
 for(const width of [390,820]){
  const context=await browser.newContext({viewport:{width,height:820}});
  const page=await context.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.goto(new URL(width===390?'tananyag-utvonalak.html':'igeragozas-edzo.html',base).href);
  await page.getByRole('link',{name:width===390?/Прошедшее время: írtál/:'Прошедшее время'}).click();
  assert.match(page.url(),/mult-ido-edzo/);
  await page.evaluate(keys=>keys.forEach(k=>localStorage.setItem(k,'{"old":"untouched"}')),older);
  const state=()=>page.evaluate(k=>JSON.parse(localStorage.getItem(k)),key);
  const btn=name=>page.getByRole('button',{name,exact:true});
  await btn('Начать 6 заданий').click();
  assert.equal(await page.locator('.anna-lesson-guide').getAttribute('open'),null);
  const current=async()=>{const r=(await state()).run;return m.find.get(r.ids[r.at]);};
  const first=await current();
  const translation=page.getByText('Перевод предложения',{exact:true});
  assert.equal(await page.getByText(m.frame(first.w,first.dir).ru,{exact:true}).isVisible(),false);
  await translation.click();
  assert.equal(await page.getByText(m.frame(first.w,first.dir).ru,{exact:true}).isVisible(),true);
  const other=first.w.group==='def'?'indef':'def';
  await btn(m.model(m.find.get(first.w.lemma+':'+other+':'+first.dir).w,first.dir)).click();
  await page.reload();
  assert.match(await page.locator('.case-feedback').innerText(),/другому типу дополнения/);
  for(let i=1;i<6;i++){
   await btn('Следующее задание').click();
   const q=await current();await btn(m.model(q.w,q.dir)).click();
  }
  await btn('Посмотреть результат').click();
  assert.match(await page.locator('#case-view').innerText(),/5 из 6/);
  await btn('Повторить ошибки (1)').click();
  assert.deepEqual((await state()).run.ids,[first.id]);
  await btn(m.model(first.w,first.dir)).click();await btn('Посмотреть результат').click();
  assert.match(await page.locator('#case-view').innerText(),/не изменился: 5 \/ 6/);
  await btn('В меню тренажёра').click();await page.getByText('Тема и способ ответа',{exact:true}).click();
  await page.getByLabel('Формат').selectOption('write');
  await btn('Начать 6 заданий').click();
  const q=await current();const input=page.getByLabel('Введите венгерскую форму глагола');
  const present=await page.evaluate(w=>window.IgeragozasMotor.find.get(w+':indef:0').w.forms[0],q.w.lemma);
  await input.fill(present);await btn('Проверить').click();
  assert.match(await page.locator('.case-feedback').innerText(),/форма настоящего времени/);
  await btn('Следующее задание').click();
  const q2=await current();await input.fill(m.model(q2.w,q2.dir).normalize('NFD'));await btn('Проверить').click();
  assert.match(await page.locator('.case-feedback').innerText(),/Верно/);
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'Fits viewport');
  for(const k of older)assert.equal(await page.evaluate(key=>localStorage.getItem(key),k),'{"old":"untouched"}');
  assert.deepEqual(errors,[]);
  console.log('PASS '+width+'px: 60 past forms, separate object/person/tense feedback, optional translation and Anna, persistence and isolated review');
  await context.close();
 }
} finally {await browser.close();}
