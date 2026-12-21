import {workshopPanel,workshopPractice} from './test-workshop-navigation.mjs';
import assert from 'node:assert/strict';
import {join} from 'node:path';
import m from './birtokos-motor.js';
const gold=`
ház házam házad háza
telefon telefonom telefonod telefonja
asztal asztalom asztalod asztala
ablak ablakom ablakod ablaka
kulcs kulcsom kulcsod kulcsa
kabát kabátom kabátod kabátja
barát barátom barátod barátja
szék székem széked széke
könyv könyvem könyved könyve
füzet füzetem füzeted füzete
szekrény szekrényem szekrényed szekrénye
üveg üvegem üveged üvege
bőrönd bőröndöm bőröndöd bőröndje
ismerős ismerősöm ismerősöd ismerőse
szótár szótáram szótárad szótára
táska táskám táskád táskája
szoba szobám szobád szobája
óra órám órád órája
ceruza ceruzám ceruzád ceruzája
autó autóm autód autója
cipő cipőm cipőd cipője
bicikli biciklim biciklid biciklije
kávé kávém kávéd kávéje
csésze csészém csészéd csészéje
tükör tükröm tükröd tükre
név nevem neved neve
kéz kezem kezed keze
levél levelem leveled levele
kenyér kenyerem kenyered kenyere
víz vizem vized vize
egér egerem egered egere
`.trim().split('\n').map(l=>l.split(' '));
assert.equal(m.lexicon.length,31);assert.equal(m.questions.length,93);
for(const [lemma,...forms] of gold){
 for(const [dir,form] of forms.entries()){
  const q=m.find.get(lemma+':'+dir);
  assert(q,lemma);
  assert.equal(m.model(q.w,dir),form,lemma);
  assert.equal(m.diagnose(q,form.toUpperCase()).correct,true,lemma);
  assert.equal(m.diagnose(q,forms[(dir+1)%3]).kind,'owner',lemma);
  assert.deepEqual(new Set(m.options(q,'mixed')),new Set(forms));
 }
}
assert.equal(m.diagnose(m.find.get('név:0'),'névem').kind,'stem');
assert.equal(m.diagnose(m.find.get('telefon:2'),'telefona').kind,'j');
assert.equal(m.diagnose(m.find.get('ház:2'),'házja').kind,'j');
assert.equal(m.diagnose(m.find.get('ház:0'),'hazam').kind,'accent');
assert.equal(m.diagnose(m.find.get('ház:0'),'дом').kind,'script');
function seeded(seed){
 let x=seed>>>0;
 return ()=>{x=(Math.imul(x,1664525)+1013904223)>>>0;return x/4294967296;};
}
const priorSmallGroup=['kéz:1','tükör:2','egér:2','kenyér:0','víz:1','levél:0'];
const freshSmallGroup=m.round('special',priorSmallGroup,seeded(10017));
assert.equal(freshSmallGroup.length,6);
assert.equal(freshSmallGroup.some(id=>priorSmallGroup.includes(id)),false,'do not repeat an item when a fresh word still fits by swapping earlier choices');
for(const topic of Object.keys(m.topics))for(let i=0;i<128;i++){
 const a=m.round(topic,[],seeded(i)), b=m.round(topic,a,seeded(i+10000));
 assert.equal(a.length,6);assert.equal(b.length,6);
 assert.equal(new Set(a.map(id=>m.find.get(id).w.lemma)).size,6);
 assert.equal(new Set(b.map(id=>m.find.get(id).w.lemma)).size,6);
 assert.equal(b.some(id=>a.includes(id)),false,'successive rounds should differ');
 for(let d=0;d<3;d++)assert.equal(a.filter(id=>m.find.get(id).dir===d).length,2);
 if(topic==='mixed')for(const g of Object.keys(m.family))assert.equal(a.filter(id=>m.find.get(id).w.group===g).length,2);
}
const {chromium}=process.env.CODEX_PRIMARY_RUNTIME_NODE_MODULES?await import(join(process.env.CODEX_PRIMARY_RUNTIME_NODE_MODULES,'playwright/index.mjs')):await import('playwright');
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE||'/usr/bin/chromium',args:['--no-sandbox']});
const base=process.env.CASE_COURSE_URL || 'http://127.0.0.1:8765/';
const key='magyarorosz.possessive-trainer.v1',place='magyarorosz.case-trainer.v1',core='magyarorosz.lesson-route.v1';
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
   await page.getByRole('link',{name:/Тренажёр окончаний: чей/}).click();
  }else{
   await open('tananyag-utvonalak.html');
   await page.getByRole('link',{name:/Притяжательные окончания/}).click();
  }
  assert.match(page.url(),/birtokos-edzo/);
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'Fits viewport');
  await page.evaluate(keys=>keys.forEach(k=>localStorage.setItem(k,'{"old":"untouched"}')),[core,place]);
  await btn('Начать 6 заданий').click();
  assert.equal(await page.locator('.anna-lesson-guide').getAttribute('open'),null);
  const current=async()=>{const r=(await state()).run;return m.find.get(r.ids[r.at]);};
  const first=await current();
  const bad=m.model(first.w,(first.dir+1)%3);
  assert.equal(await page.locator('.case-feedback').count(),0);
  await btn(bad).click();
  assert.match(await page.locator('.case-feedback').innerText(),/друг|Ваш ответ обозначает/);
  await page.reload();assert.match(await page.locator('.case-feedback').innerText(),/Ваш ответ обозначает/);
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
  await page.getByLabel('Группа окончаний').selectOption('special');
  await btn('Начать 6 заданий').click();
  const q=await current();assert.equal(q.w.group,'special');
  await page.getByLabel('Введите венгерское слово с окончанием').fill(m.model(q.w,q.dir).normalize('NFD'));
  await btn('Проверить').click();
  assert.match(await page.locator('.case-feedback').innerText(),/Верно/);
  for(const k of [core,place])assert.equal(await page.evaluate(k=>localStorage.getItem(k),k),'{"old":"untouched"}');
  assert.deepEqual(errors,[]);
  console.log(`PASS ${width}px: 93 singular possessive forms, wrong-owner feedback, persistence, targeted review and typing; course and place-case state unchanged`);
  await context.close();
 }
} finally {await browser.close();}
