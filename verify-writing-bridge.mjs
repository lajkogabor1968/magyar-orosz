import assert from 'node:assert/strict';
import {chromium} from 'playwright';
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE||undefined,args:['--no-sandbox']});
const base=process.env.TEST_BASE_URL||'http://127.0.0.1:8765/';
const key='magyarorosz.lesson-route.v1',draftKey='magyarorosz.lesson-writing.v1';
try{for(const width of [390,820]){
 const ctx=await browser.newContext({viewport:{width,height:820}}),p=await ctx.newPage(),errors=[];
 p.on('pageerror',err=>errors.push(err.message));
 const open=url=>p.goto(new URL(url,base).href);
 const initial={A1:{lessonIndex:1,step:4},A2:{lessonIndex:3,step:4},a1LessonStages:{1:4},a2LessonStages:{3:4},guidedPath:{A1:{frontier:1},A2:{frontier:3}},migratedFirstUnit20261121:true};
 await open('?level=A1');
 await p.evaluate(({key,initial})=>localStorage.setItem(key,JSON.stringify(initial)),{key,initial});
 for(const c of [
  {level:'A1',lesson:2,query:'a1lesson=2',id:'intro',bad:'Anna vagy.',ok:'Anna vagyok.',goal:'Могу представиться.',rule:/vagyok/},
  {level:'A2',lesson:4,query:'lesson=4',id:'parcel',bad:'Szeretném átvenni egy csomagot.',ok:'Szeretnék egy csomagot átvenni.',goal:'Могу попросить выдать посылку.',rule:/неопределённая/}
 ]){
  const route='?level='+c.level+'&'+c.query+'&guided=1';
  await open(route);
  await p.locator('#lessonWritingBridge a').waitFor();
  await p.locator('#guidedGateLabel').waitFor();
  const draft=p.locator('#integratedCompositionText');
  const write=(a,v)=>a.evaluate((el,value)=>{el.value=value;el.dispatchEvent(new Event('input',{bubbles:true}));},v);
  const own='Ez a saját szövegem.';
  await write(draft,own);
  const before=await p.evaluate(({key,draftKey})=>[localStorage.getItem(key),localStorage.getItem(draftKey)],{key,draftKey});
  await p.locator('#lessonWritingBridge a').click();
  await p.locator('#goal').filter({hasText:c.goal}).waitFor();
  assert.equal(new URL(p.url()).searchParams.get('task'),c.id);
  const submit=p.getByRole('button',{name:'Проверить',exact:true});
  await write(p.locator('#answer'),c.bad);await submit.click();
  assert.match(await p.locator('#feedback').textContent(),c.rule);
  await write(p.locator('#answer'),c.ok);await submit.click();
  assert.match(await p.locator('#feedback').textContent(),/^Верно/);
  const after=await p.evaluate(({key,draftKey})=>[localStorage.getItem(key),localStorage.getItem(draftKey)],{key,draftKey});
  assert.deepEqual(after,before);
  await p.locator('#lessonBack').click();
  await draft.waitFor();
  assert.equal(await draft.inputValue(),own);
  assert.match(await p.locator('#integratedLessonCounter').textContent(),new RegExp('Урок '+c.lesson+' из'));
  await p.locator('#guidedGateLabel').waitFor();
  assert.deepEqual(JSON.parse(after[0]).guidedPath,initial.guidedPath);
 }
 await open('mondatiras.html?level=A2&task=unknown&from=500');
 assert.match(await p.locator('#goal').textContent(),/прочитал/);
 assert.equal(await p.locator('#lessonBack').isVisible(),false);
 await open('?level=A2&lesson=10');
 assert.equal(await p.locator('#lessonWritingBridge').count(),0);
 assert.deepEqual(errors,[]);
 console.log(`PASS ${width}px: optional A1/A2 lesson links, exact task, Russian feedback, return to guided draft, no writes or unlocking`);
 await ctx.close();
}}finally{await browser.close();}
