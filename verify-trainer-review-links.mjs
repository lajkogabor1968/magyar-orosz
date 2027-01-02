import {workshopPanel,workshopPractice} from './test-workshop-navigation.mjs';
import assert from 'node:assert/strict';
import {chromium} from 'playwright';
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE||undefined,args:['--no-sandbox']});
const base=process.env.TEST_BASE_URL||'http://127.0.0.1:8765/';
const cases=[
 ['helyrag-edzo','case-trainer','HelyragMotor'],
 ['birtokos-edzo','possessive-trainer','BirtokosMotor'],
 ['igeragozas-edzo','conjugation-trainer','IgeragozasMotor'],
 ['mult-ido-edzo','past-tense-trainer','MultIdoMotor']
];
try{for(const width of [390,820]){
 const ctx=await browser.newContext({viewport:{width,height:820}}),p=await ctx.newPage(),errors=[];
 p.on('pageerror',err=>errors.push(err.message));
 const open=url=>p.goto(new URL(url,base).href);
 const exact=n=>p.getByRole('button',{name:n,exact:true});
 const choice=n=>p.locator('.choices').getByRole('button',{name:n,exact:true});
 for(const [path,name,motor] of cases){
  const key='magyarorosz.'+name+'.v1',href=path+'.html?review=1&level=A2';
  const state=()=>p.evaluate(k=>JSON.parse(localStorage.getItem(k)),key);
  await open(path+'.html');
  await exact('Начать 6 заданий').click();
  const options=await p.locator('.choices button').allTextContents();
  const expected=await p.evaluate(({key,motor})=>{
    const run=JSON.parse(localStorage.getItem(key)).run,m=window[motor],q=m.find.get(run.ids[run.at]);
    return m.diagnose(q,'').expected;
  },{key,motor});
  const bad=options.find(t=>t!==expected);
  await choice(bad).click();
  const initial=await state();
  const id=initial.run.ids[0];
  assert.equal(initial.errors[id],1);
  assert.equal(initial.run.answers.length,1);
  await p.evaluate(k=>{const s=JSON.parse(localStorage.getItem(k));s.last={good:4,total:6};localStorage.setItem(k,JSON.stringify(s));},key);
  await open('index.html?level=A2');
  await workshopPanel(p,'review');
  assert.equal(await p.locator('#homeReview').evaluate(panel=>panel.open),true,'Review navigation must open the panel');
  const link=p.locator('#reviewLinks a[href="'+href+'"]');
  assert.equal(await link.isVisible(),true,'Targeted trainer review link must be visible');
  assert.match(await link.textContent(),/ · 1$/);
  await link.click();
  await p.getByText('Повторение · 1 / 1',{exact:true}).waitFor();
  assert.deepEqual((await state()).parked,initial.run);
  assert.equal((await state()).run.review,true);
  await p.reload();
  await choice(expected).click();
  await exact('Посмотреть результат').click();
  assert.equal((await state()).errors[id],undefined);
  assert.deepEqual((await state()).last,{good:4,total:6});
  await exact('Продолжить обычный подход').click();
  assert.deepEqual((await state()).run,initial.run);
  assert.equal((await state()).parked,null);
  await open('index.html?level=A2');
  assert.equal(await p.locator('#reviewLinks a[href="'+href+'"]').count(),0);
 }
 assert.deepEqual(errors,[]);
 console.log(`PASS ${width}px: four real mistakes, main review links, route changes and reload, each corrected item removed, ordinary round and scores preserved`);
 await ctx.close();
}}finally{await browser.close();}
