import {workshopPanel,workshopPractice} from './test-workshop-navigation.mjs';
import assert from 'node:assert/strict';
import {join} from 'node:path';
import m from './helyrag-motor.js';
const gold=`
ház házba házban házból
szoba szobába szobában szobából
iskola iskolába iskolában iskolából
iroda irodába irodában irodából
bolt boltba boltban boltból
mozi moziba moziban moziból
könyvtár könyvtárba könyvtárban könyvtárból
kert kertbe kertben kertből
terem terembe teremben teremből
üzlet üzletbe üzletben üzletből
fiók fiókba fiókban fiókból
szekrény szekrénybe szekrényben szekrényből
lift liftbe liftben liftből
asztal asztalra asztalon asztalról
polc polcra polcon polcról
szék székre széken székről
pad padra padon padról
tálca tálcára tálcán tálcáról
lap lapra lapon lapról
papír papírra papíron papírról
pult pultra pulton pultról
föld földre földön földről
tányér tányérra tányéron tányérról
ágy ágyra ágyon ágyról
orvos orvoshoz orvosnál orvostól
fodrász fodrászhoz fodrásznál fodrásztól
szerelő szerelőhöz szerelőnél szerelőtől
tanár tanárhoz tanárnál tanártól
pék pékhez péknél péktől
ügyvéd ügyvédhez ügyvédnél ügyvédtől
szomszéd szomszédhoz szomszédnál szomszédtól
főnök főnökhöz főnöknél főnöktől
ügyintéző ügyintézőhöz ügyintézőnél ügyintézőtől
nagymama nagymamához nagymamánál nagymamától
edző edzőhöz edzőnél edzőtől
`.trim().split('\n').map(l=>l.split(' '));
assert.equal(m.lexicon.length,35);assert.equal(m.questions.length,105);
for(const [lemma,...forms] of gold){
 for(const [dir,form] of forms.entries()){
  const q=m.find.get(lemma+':'+dir);
  assert(q,lemma);
  assert.equal(m.model(q.w,dir),form,lemma);
  assert.equal(m.diagnose(q,form.toUpperCase()).correct,true,lemma);
  assert.equal(m.diagnose(q,forms[(dir+1)%3]).kind,'direction',lemma);
  for(const topic of ['mixed',q.w.group]){
   const options=m.options(q,topic);
   assert.equal(new Set(options).size,3);
   assert(options.includes(form));
  }
 }
}
assert.equal(m.diagnose(m.find.get('ház:0'),'házbe').kind,'harmony');
assert.equal(m.diagnose(m.find.get('ház:0'),'házra').kind,'family');
assert.equal(m.diagnose(m.find.get('szoba:0'),'szobaba').kind,'stem');
assert.equal(m.diagnose(m.find.get('ház:2'),'hazbol').kind,'accent');
assert.equal(m.diagnose(m.find.get('ház:2'),'домой').kind,'script');
for(const topic of Object.keys(m.topics))for(let i=0;i<30;i++){
 const a=m.round(topic), b=m.round(topic,a);
 assert.equal(a.length,6);assert.equal(b.length,6);
 assert.equal(new Set(a.map(id=>m.find.get(id).w.lemma)).size,6);
 assert.equal(b.some(id=>a.includes(id)),false,'successive rounds should differ');
 for(let d=0;d<3;d++)assert.equal(a.filter(id=>m.find.get(id).dir===d).length,2);
 if(topic==='mixed')for(const g of Object.keys(m.family))assert.equal(a.filter(id=>m.find.get(id).w.group===g).length,2);
}
const {chromium}=process.env.CODEX_PRIMARY_RUNTIME_NODE_MODULES?await import(join(process.env.CODEX_PRIMARY_RUNTIME_NODE_MODULES,'playwright/index.mjs')):await import('playwright');
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE||'/usr/bin/chromium',args:['--no-sandbox']});
const base=process.env.CASE_COURSE_URL || 'http://127.0.0.1:8765/';
const key='magyarorosz.case-trainer.v1',core='magyarorosz.lesson-route.v1';
try {
 for(const width of [390,820]){
  const context=await browser.newContext({viewport:{width,height:820}});
  const page=await context.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));
  const open=(path)=>page.goto(new URL(path,base).href);
  const state=()=>page.evaluate(k=>JSON.parse(localStorage.getItem(k)),key);
  const btn=name=>page.getByRole('button',{name,exact:true});
  if(width===390){
   await open('index.html?level=A1');
   await workshopPractice(page);await page.locator('#homeExtras > summary').click();
   await page.getByRole('link',{name:/Тренажёр окончаний: куда/}).click();
  }else{
   await open('tananyag-utvonalak.html');
   await page.getByRole('link',{name:/Тренажёр окончаний: куда/}).click();
  }
  assert.match(page.url(),/helyrag-edzo/);
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'Fits viewport');
  await page.evaluate(k=>localStorage.setItem(k,'{"old":"untouched"}'),core);
  await btn('Начать 6 заданий').click();
  assert.equal(await page.locator('.anna-lesson-guide').getAttribute('open'),null);
  const current=async()=>{const r=(await state()).run;return m.find.get(r.ids[r.at]);};
  const first=await current();
  const bad=m.model(first.w,(first.dir+1)%3);
  assert.equal(await page.locator('.case-feedback').count(),0);
  await btn(bad).click();
  assert.match(await page.locator('.case-feedback').innerText(),/Ваш вариант отвечает/);
  await page.reload();assert.match(await page.locator('.case-feedback').innerText(),/Ваш вариант отвечает/);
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
  await page.getByLabel('Группа окончаний').selectOption('mixed');
  await btn('Начать 6 заданий').click();
  const q=await current();
  await page.getByLabel('Введите венгерское слово с окончанием').fill(m.model(q.w,q.dir));
  await btn('Проверить').click();
  assert.match(await page.locator('.case-feedback').innerText(),/Верно/);
  assert.equal(await page.evaluate(k=>localStorage.getItem(k),core),'{"old":"untouched"}');
  assert.deepEqual(errors,[]);
  console.log(`PASS ${width}px: six generated forms, diagnostic feedback, persistence, targeted review and typing; course state unchanged`);
  await context.close();
 }
} finally {await browser.close();}
