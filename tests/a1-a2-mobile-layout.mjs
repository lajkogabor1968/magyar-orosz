import assert from 'node:assert/strict';
import {join} from 'node:path';
import {writeFile} from 'node:fs/promises';
const {chromium}=process.env.CODEX_PRIMARY_RUNTIME_NODE_MODULES?await import(join(process.env.CODEX_PRIMARY_RUNTIME_NODE_MODULES,'playwright/index.mjs')):await import('playwright');
const base=process.env.QA_BASE_URL||'http://127.0.0.1:8765/', width=Number(process.env.QA_WIDTH||360), level=process.env.QA_LEVEL||'A1', limit=Number(process.env.QA_LIMIT||46);
const height=800,route='magyarorosz.lesson-route.v1',cp='magyarorosz.lesson-checkpoint.v1';
const stageIds=['lessonWords','lessonGrammar','lessonDialogue','lessonWriting','lessonComposition','lessonExercise'];
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE||undefined,headless:true,args:['--no-sandbox']});
const ctx=await browser.newContext({viewport:{width,height},hasTouch:true,isMobile:true,deviceScaleFactor:1,serviceWorkers:'block'}),p=await ctx.newPage();
const issues=[],jsErrors=[];p.on('pageerror',e=>jsErrors.push(e.message));
let stageCount=0,keyboardCount=0,lessonCount=0,menuChecks=0;
const inspect=()=>p.evaluate(()=>{
 const view=document.querySelector('#integratedLessonView'),w=document.documentElement.clientWidth;
 const visible=e=>{
  if(!e||!e.getClientRects().length||e.closest('[hidden]'))return false;
  const closed=e.closest('details:not([open])');if(closed&&e!==closed&&!closed.querySelector(':scope > summary')?.contains(e))return false;
  if(e.checkVisibility&&!e.checkVisibility({checkOpacity:true,checkVisibilityCSS:true,contentVisibilityAuto:true}))return false;
  const r=e.getBoundingClientRect(),s=getComputedStyle(e);
  return r.width>2&&r.height>2&&s.visibility==='visible'&&s.display!=='none'&&s.opacity!=='0'&&!(s.clipPath!=='none'||s.clip!=='auto');
 };
 const label=e=>e.id?'#'+e.id:e.classList.length?e.tagName+'.'+[...e.classList].slice(0,2).join('.'):e.tagName+(e.getAttribute('aria-label')?'[aria-label]':'');
 const round=n=>Math.round(n*10)/10;
 const data={documentWidth:w,scrollWidth:document.documentElement.scrollWidth,outside:[],clipped:[],nestedScroll:[],tiny:[],overlap:[]};
 for(const e of view.querySelectorAll('*')){
  if(!visible(e)||['SCRIPT','STYLE','SVG','PATH','CANVAS'].includes(e.tagName))continue;
  const r=e.getBoundingClientRect(),s=getComputedStyle(e);
  if(r.right>w+2||r.left< -2){
   const nested=e.closest('.lesson-visual,svg,[aria-hidden="true"]');
   if(!nested)data.outside.push({selector:label(e),left:round(r.left),right:round(r.right),text:(e.textContent||'').trim().slice(0,60)});
  }
  if(e.clientWidth>3&&e.scrollWidth>e.clientWidth+3&&/hidden|clip/.test(s.overflowX)&&!e.matches('input,textarea,select,svg')&&!e.closest('.lesson-visual,svg,[aria-hidden="true"]')&&!e.querySelector('button,input,textarea,select'))
   data.clipped.push({selector:label(e),width:e.clientWidth,scroll:e.scrollWidth,text:(e.textContent||'').trim().slice(0,60)});
  if(e.clientWidth>3&&e.scrollWidth>e.clientWidth+3&&/auto|scroll/.test(s.overflowX)&&!e.matches('input,textarea,select,svg,progress')&&!e.closest('.lesson-visual,svg,[aria-hidden="true"]'))
   data.nestedScroll.push({selector:label(e),width:e.clientWidth,scroll:e.scrollWidth});
 }
 const controls=[...view.querySelectorAll('button,a[href],summary,select,input:not([type=hidden]),textarea')].filter(e=>visible(e)&&!e.disabled&&e.getAttribute('aria-disabled')!=='true');
 const rects=new Map(controls.map(e=>[e,e.getBoundingClientRect()]));
 const important=e=>e.matches('#integratedStepNext,#integratedPreviousStep,#integratedLessonPrev,#integratedLessonForward,#integratedLessonSelect,#integratedCardSpeak,#integratedCardFlip,#integratedCardNext,#integratedWritingListen,#integratedWritingInput,#integratedWritingNext,#integratedWritingCheck,#integratedNextQuestion,#integratedQuestion button,#integratedAccentKeys button,#integratedCompositionSave,#integratedCompositionCheck,#lessonReadingPlay,#lessonReadingAnswers button,.lesson-primary,.integrated-answer');
 for(const e of controls.filter(important)){const r=e.getBoundingClientRect();if(r.height<44||r.width<44)data.tiny.push({selector:label(e),width:round(r.width),height:round(r.height),text:(e.textContent||'').trim().slice(0,35)})}
 for(let i=0;i<controls.length;i++)for(let j=i+1;j<controls.length;j++){
  const a=controls[i],b=controls[j];if(a.contains(b)||b.contains(a)||!important(a)&&!important(b)||a.closest('.lesson-continue-bar')||b.closest('.lesson-continue-bar'))continue;
  const ar=rects.get(a),br=rects.get(b);
  const x=Math.min(ar.right,br.right)-Math.max(ar.left,br.left),y=Math.min(ar.bottom,br.bottom)-Math.max(ar.top,br.top);
  if(x>4&&y>4)data.overlap.push({a:label(a),b:label(b),x:round(x),y:round(y)});
 }
 return data;
});
function report(i,stage,kind,data){
 if(kind==='document'||data.length)issues.push({level,width,lesson:i+1,stage,kind,data});
}
async function inspectStage(index,stage){
 const text=await p.locator('#integratedRouteProgress').textContent();assert.match(text,new RegExp('Этап '+(stage+1)+' из 6'));
 assert(await p.locator('#'+stageIds[stage]).isVisible());
 const d=await inspect();if(d.scrollWidth>d.documentWidth+2)report(index,stage+1,'document',{width:d.documentWidth,scroll:d.scrollWidth});
 for(const type of ['outside','clipped','nestedScroll','tiny','overlap'])report(index,stage+1,type,d[type]);
 stageCount++;
 if(stage===3||stage===4){
  const field=p.locator(stage===3?'#integratedWritingInput':'#integratedCompositionText');
  await p.setViewportSize({width,height:420});await field.scrollIntoViewIfNeeded();await field.focus();
  const f=await field.evaluate(e=>{const r=e.getBoundingClientRect();return {focus:document.activeElement===e,left:r.left,right:r.right,top:r.top,bottom:r.bottom,viewport:innerHeight,w:innerWidth,visible:Math.min(r.bottom,innerHeight)-Math.max(r.top,0),scroll:document.documentElement.scrollWidth}});
  if(!f.focus||f.left< -2||f.right>f.w+2||f.visible<Math.min(40,f.bottom-f.top)||f.scroll>f.w+2)report(index,stage+1,'keyboard',[f]);
  keyboardCount++;await field.blur();await p.setViewportSize({width,height});
  if(stage===3)await p.locator('#integratedAccentKeys button').first().click({trial:true});
 }
}
try{
 await p.goto(new URL('index.html?level='+level+'&lesson=1',base).href);await p.locator('#integratedLessonCounter').waitFor({state:'visible',timeout:20000});
 await p.evaluate(({route,cp,level})=>{
  const stages={},checkpoints={};
  for(let i=0;i<46;i++){stages[i]=5;checkpoints[level+':'+i]={flipped:Array.from({length:10},(_,i)=>i),written:[0,1,2],a1CheckedBatches:[0,1],grammar:true,dialogue:true,sentence:'Teszt.',a2HousingRowsVersion:2};}
  localStorage.setItem(route,JSON.stringify({migratedFirstUnit20261121:true,[level]:{lessonIndex:0,step:5},[level==='A1'?'a1LessonStages':'a2LessonStages']:stages}));
  localStorage.setItem(cp,JSON.stringify(checkpoints));
 },{route,cp,level});
 await p.reload();await p.locator('#integratedLessonCounter').waitFor({state:'visible',timeout:20000});
 for(let i=0;i<limit;i++){
  if(i){
   if(!await p.locator('#integratedLessonSelect').isVisible())await p.locator('#lessonMenu > summary').click();
   if(i===1){
    const d=await inspect();if(d.scrollWidth>d.documentWidth+2)report(i-1,'menu','document',{width:d.documentWidth,scroll:d.scrollWidth});
    for(const type of ['outside','clipped','nestedScroll','tiny','overlap'])report(i-1,'menu',type,d[type]);
    menuChecks++;
   }
   await p.locator('#integratedLessonSelect').selectOption(String(i));
   if(await p.locator('#lessonMenu').getAttribute('open')!==null)await p.locator('#lessonMenu > summary').click();
  }
  assert.equal(await p.locator('#integratedLessonCounter').textContent(),'Урок '+(i+1)+' из 46');
  for(let stage=5;stage>=0;stage--){
   await inspectStage(i,stage);
   if(stage>0)await p.locator('#integratedPreviousStep').click();
  }
  lessonCount++;
  if(i%10===9)console.log('AUDITED',level,width,lessonCount,'lessons',stageCount,'stages');
 }
 assert.equal(lessonCount,limit);assert.equal(stageCount,limit*6);assert.equal(keyboardCount,limit*2);
 const result={level,width,lessons:lessonCount,stages:stageCount,keyboard:keyboardCount,menuChecks,issues,jsErrors};
 if(process.env.QA_REPORT)await writeFile(process.env.QA_REPORT,JSON.stringify(result,null,2));
 const counts={};for(const it of issues)counts[it.kind]=(counts[it.kind]||0)+1;
 const examples={};for(const it of issues){examples[it.kind]??=[];if(examples[it.kind].length<4)examples[it.kind].push(it)}
 console.log('AUDIT',JSON.stringify({level,width,lessonCount,stageCount,keyboardCount,menuChecks,counts,examples,jsErrors:jsErrors.slice(0,5)}));
 if(process.env.QA_GATE==='1'){
  const failures=issues.filter(x=>['document','outside','clipped','nestedScroll','overlap','keyboard','tiny'].includes(x.kind));
  assert.equal(failures.length,0,'layout gate: '+JSON.stringify(failures.slice(0,5)));
  assert.deepEqual(jsErrors,[]);
 }
}finally{await ctx.close();await browser.close();}
