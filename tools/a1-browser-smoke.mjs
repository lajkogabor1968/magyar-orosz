import {chromium} from 'playwright';
import assert from 'node:assert/strict';
const browser=await chromium.launch({executablePath: process.env.CHROMIUM_EXECUTABLE, args:['--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream']});
let passed=0;
async function test(name,viewport,fn){const ctx=await browser.newContext({viewport});const p=await ctx.newPage();const errors=[];p.on('pageerror',e=>errors.push(e.message));try{await fn(p);assert.deepEqual(errors,[]);assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'horizontal overflow');console.log('PASS',name,viewport.width);passed++}finally{await ctx.close()}}
async function open(p,path){assert.ok((await p.goto('http://127.0.0.1:8765/'+path)).ok());await p.waitForLoadState('load')}
async function navigateHome(p,page){
 await p.locator('#workshopNavigation').waitFor({state:'visible'});
 const button=p.locator('[data-workshop-page="'+page+'"]');
 if(await p.evaluate(()=>matchMedia('(max-width:760px)').matches) && ['practice','progress','settings'].includes(page) && !await button.isVisible())await p.locator('.workshop-nav-more').click();
 await button.click();
}
try{for(const viewport of [{width:390,height:844},{width:1024,height:768}]){
await test('Anna city relative turns, all tasks and adaptive retry',viewport,async p=>{
 await open(p,'index.html');await navigateHome(p,'practice');await p.locator('#workshopCityLink').click();await p.waitForURL(/a1-anna-varos/);
 await p.locator('#city-lesson-29').click();await p.locator('#cityStart').click();
 assert.ok(await p.evaluate(async()=>{const i=new Image();i.src='a1-city-tiles.webp';try{await i.decode();return i.naturalWidth===900}catch{return false}}));
 assert.equal(await p.locator('#cityMap .current').getAttribute('data-place'),'school');
 await p.locator('[data-place="shop"]').click();assert.match(await p.locator('#cityFeedback').innerText(),/Попробуйте/);assert.equal(await p.locator('#cityMap .current').getAttribute('data-place'),'school');
 await p.locator('[data-place="bank"]').click();await p.locator('#cityNext').click();
 await p.locator('[data-place="shop"]').click();await p.locator('#cityNext').click();
 await p.locator('[data-place="park"]').click();await p.locator('#cityNext').click();
 await p.locator('[data-place="shop"]').click();assert.equal(await p.locator('#cityMap .current .arrow').innerText(),'→');
 await p.locator('[data-place="pharmacy"]').click();await p.locator('#cityNext').click();
 await p.locator('[data-place="school"]').click();await p.locator('[data-place="park"]').click();await p.locator('[data-place="post"]').click();await p.locator('#cityNext').click();
 assert.match(await p.locator('#cityScore').innerText(),/4 из 5/);
 const saved=await p.evaluate(()=>window.TanmuhelySkillReview.read());assert.equal(saved['city:29:straight'].weak,true);assert.equal(saved['city:29:two'].weak,false);
 await open(p,'index.html');await navigateHome(p,'review');assert.equal(await p.locator('#workshopPersonalReviewStart').getAttribute('href'),'a1-anna-varos.html?review=1');
 await p.locator('#workshopPersonalReviewStart').click();await p.waitForURL(/review=1/);await p.locator('#cityPrompt').waitFor();
 assert.match(await p.locator('#cityCount').innerText(),/1 \/ 1/);assert.equal(await p.locator('#cityPrompt').innerText(),'Menj egyenesen!');
 await open(p,'a1-anna-varos.html?lesson=17');await p.locator('#cityStart').click();await p.locator('[data-place="shop"]').click();assert.match(await p.locator('#cityFeedback').innerText(),/Верно/);
 await open(p,'a1-anna-varos.html?lesson=28');await p.locator('#cityStart').click();await p.locator('[data-place="post"]').click();assert.match(await p.locator('#cityFeedback').innerText(),/Верно/);
});
await test('Anna basket quantity game, first attempts and adaptive replay',viewport,async p=>{
 await open(p,'index.html');await navigateHome(p,'practice');await p.locator('#workshopBasketLink').click();await p.waitForURL(/a1-anna-kosar/);
 await p.locator('#shop-lesson-25').click();await p.locator('#shopStart').click();
 assert.ok(await p.evaluate(async()=>{const i=new Image();i.src='a1-shopping-tiles.webp';try{await i.decode();return i.naturalWidth===900}catch{return false}}));
 assert.equal(await p.locator('#shopPrompt').innerText(),'Három almát kérek.');
 await p.locator('[data-product="apple"]').click();await p.locator('#shopCheck').click();assert.match(await p.locator('#shopFeedback').innerText(),/Проверьте/);
 await p.locator('[data-product="apple"]').click();await p.locator('[data-product="apple"]').click();await p.locator('#shopCheck').click();assert.match(await p.locator('#shopFeedback').innerText(),/Верно/);await p.locator('#shopNext').click();
 await p.locator('[data-product="egg"]').click();await p.locator('[data-product="egg"]').click();await p.locator('#shopCheck').click();await p.locator('#shopNext').click();
 await p.locator('#shopHint').click();assert.ok(await p.locator('#shopTranslation').isVisible());await p.locator('#shopSkip').click();await p.locator('#shopNext').click();
 await p.locator('[data-product="milk"]').click();await p.locator('#shopCheck').click();await p.locator('#shopNext').click();
 for(let n=0;n<3;n++)await p.locator('[data-product="apple"]').click();for(let n=0;n<2;n++)await p.locator('[data-product="egg"]').click();
 await p.locator('#shopCheck').click();await p.locator('#shopNext').click();assert.match(await p.locator('#shopScore').innerText(),/3 из 5/);
 const saved=await p.evaluate(()=>window.TanmuhelySkillReview.read());assert.equal(saved['basket:25:apples'].weak,true);assert.equal(saved['basket:25:eggs'].weak,false);
 await open(p,'index.html');await navigateHome(p,'review');assert.equal(await p.locator('#workshopPersonalReviewStart').getAttribute('href'),'a1-anna-kosar.html?review=1');
 await p.locator('#workshopPersonalReviewStart').click();await p.waitForURL(/review=1/);await p.locator('#shopPrompt').waitFor();
 assert.match(await p.locator('#shopCount').innerText(),/1 \/ 2/);assert.equal(await p.locator('#shopPrompt').innerText(),'Három almát kérek.');
});
await test('Personal A1 review ranks mistakes and opens only due written words',viewport,async p=>{
 await open(p,'index.html');
 const seed=await p.evaluate(()=>{const h=window.TanmuhelyPersonalReview;const rows=[...new Map(window.MAGYAR_OROSZ_DATA.A1.filter(r=>r.length===4&&r.every(x=>typeof x==='string'&&x.trim())).map(r=>[h.senseKey(r),r])).values()];const [a,b,c]=rows;const now=Date.now();
 localStorage.setItem('magyarorosz.a1-vocab-mistakes.v1',JSON.stringify({[h.senseKey(a)]:{active:true,errors:3,nextReview:now-1000}}));
 localStorage.setItem('magyarorosz.a1-coverage-trainer-senses.v1',JSON.stringify({[h.senseKey(a)]:{typedVerified:true,due:now-2000},[h.senseKey(b)]:{typedVerified:true,due:now-1000},[h.senseKey(c)]:{typedVerified:true,due:now+86400000}}));
 localStorage.setItem('magyarorosz.a1-skill-review.v1',JSON.stringify({'reading:future':{kind:'reading',id:'future',weak:true,due:now+86400000}}));
 return {a:a[0],b:b[0],key:h.senseKey(a)}});
 await navigateHome(p,'review');assert.equal(await p.locator('#workshopPersonalReviewStart').getAttribute('href'),'a1-szokincs-trener.html?mode=mistakes');
 await p.locator('#workshopPersonalReview details summary').click();assert.match(await p.locator('[data-review-kind="written"]').innerText(),/К повторению: 1/);assert.equal(await p.locator('[data-review-kind="reading"]').count(),0);
 await p.locator('#workshopPersonalReviewStart').click();await p.waitForURL(/mode=mistakes/);await p.waitForLoadState('load');await p.getByRole('heading',{name:seed.a,exact:true}).waitFor({state:'visible',timeout:10000}).catch(async e=>{throw new Error('Expected '+seed.a+'; trainer: '+await p.locator('#trainer').innerText()+'; '+e.message)});
 await p.goBack();await navigateHome(p,'review');
 await p.evaluate(key=>{const k='magyarorosz.a1-vocab-mistakes.v1';const r=JSON.parse(localStorage.getItem(k));r[key].nextReview=Date.now()+86400000;localStorage.setItem(k,JSON.stringify(r))},seed.key);
 await navigateHome(p,'home');await navigateHome(p,'review');assert.equal(await p.locator('#workshopPersonalReviewStart').getAttribute('href'),'a1-szokincs-trener.html?mode=due');
 await p.locator('#workshopPersonalReviewStart').click();await p.waitForURL(/mode=due/);await p.waitForLoadState('load');await p.getByRole('heading',{name:seed.b,exact:true}).waitFor({state:'visible',timeout:10000}).catch(async e=>{throw new Error('Expected '+seed.b+'; trainer: '+await p.locator('#trainer').innerText()+'; '+e.message)});assert.match(await p.locator('#trainer').innerText(),/1 \/ 1/);
 await p.evaluate(()=>localStorage.removeItem('magyarorosz.a1-coverage-trainer-senses.v1'));await p.reload();await p.getByRole('heading',{name:'На сегодня всё!',exact:true}).waitFor({state:'visible'});
});
await test('Anna roleplay branching, typed response, hints and microphone',viewport,async p=>{
 await p.addInitScript(()=>{window.SpeechRecognition=class{start(){this.onresult?.({results:[[{transcript:'Kávét kérek'}]]});this.onend?.()}abort(){}}});
 await open(p,'index.html');await navigateHome(p,'practice');await p.locator('#workshopRoleplayLink').click();
 await p.locator('#rp-cafe').click();
 await p.locator('#rpMic').click();assert.equal(await p.locator('#rpInput').inputValue(),'Kávét kérek');
 await p.locator('#rpForm button[type=submit]').click();assert.match(await p.locator('#rpChat').innerText(),/Rendben, kávét kérsz/);
 await p.locator('#rpInput').fill('Nem koszonom');await p.locator('#rpForm button[type=submit]').click();assert.match(await p.locator('#rpFeedback').innerText(),/долготу гласных/);
 await p.locator('#rpInput').fill('Nem, köszönöm!');await p.locator('#rpForm button[type=submit]').click();assert.match(await p.locator('#rpChat').innerText(),/akkor csak az ital/);
 await p.locator('#rpHint').click();await p.locator('#rpChoices button').first().click();await p.locator('#rpForm button[type=submit]').click();
 assert.match(await p.locator('#rpScore').innerText(),/1 из 3/);await p.locator('#rpDone').click();await p.reload();assert.match(await p.locator('#rp-cafe').innerText(),/1 из 3/);
 await p.locator('#rp-bakery').click();await p.locator('#rpInput').fill('Kérek két kiflit.');await p.locator('#rpForm button[type=submit]').click();assert.match(await p.locator('#rpChat').innerText(),/Rendben, két kiflit/);
 await p.locator('#rpInput').fill('Igen, kérek.');await p.locator('#rpForm button[type=submit]').click();assert.match(await p.locator('#rpChat').innerText(),/egy zsemlét is/);
 await p.locator('#rpInput').fill('Szia!');await p.locator('#rpForm button[type=submit]').click();assert.match(await p.locator('#rpScore').innerText(),/3 из 3/);
});
await test('Illustrated A1 stories and first-attempt results',viewport,async p=>{
 await open(p,'index.html');await navigateHome(p,'practice');await p.locator('#workshopStoriesLink').click();
 await p.locator('#story-bakery').click();
 assert.ok(await p.locator('#storyScene').isVisible());
 assert.ok(await p.evaluate(async()=>{const i=new Image();i.src='a1-story-scenes.webp';try{await i.decode();return i.naturalWidth>0}catch{return false}}));
 assert.ok(await p.locator('#storyTranslation').isHidden());await p.locator('#storyTranslate').click();assert.ok(await p.locator('#storyTranslation').isVisible());
 await p.locator('#storyChoices').getByRole('button',{name:'Кофе',exact:true}).click();
 assert.match(await p.locator('#storyFeedback').innerText(),/Попробуйте/);
 await p.locator('#storyChoices').getByRole('button',{name:'Два рогалика',exact:true}).click();await p.locator('#storyNext').click();
 await p.locator('#storyChoices').getByRole('button',{name:'400 форинтов',exact:true}).click();await p.locator('#storyNext').click();
 assert.match(await p.locator('#storyScore').innerText(),/1 из 2/);await p.locator('#storyDone').click();await p.reload();
 assert.match(await p.locator('#story-bakery').innerText(),/1 из 2/);
 await p.locator('#story-cafe').click();await p.locator('#storyChoices').getByRole('button',{name:'Кофе',exact:true}).click();await p.locator('#storyNext').click();
 await p.locator('#storyChoices').getByRole('button',{name:'Да',exact:true}).click();await p.locator('#storyNext').click();assert.match(await p.locator('#storyScore').innerText(),/2 из 2/);
});
await test('Study route, clinic review and daily goal',viewport,async p=>{
 await open(p,'index.html');
 await p.evaluate(()=>localStorage.setItem('magyarorosz.zero-start.v1','{"at":8}'));
 await p.reload();
 await p.locator('#homeHabit select').selectOption('10');
 await p.locator('#landingStart').click();
 assert.ok(await p.locator('#integratedLessonHeading').isVisible());
 await p.locator('.landing-back').click();
 await navigateHome(p,'practice');
 await p.locator('#homeExtras summary').click();
 await p.locator('#clinicLink').click();
 await p.locator('#topic').selectOption('4');
 const fields=p.locator('#questions fieldset');
 for(const [i,answer] of ['Őt','Őt','írt'].entries())await fields.nth(i).getByRole('radio',{name:answer,exact:true}).check();
 await p.locator('#check').click();
 assert.match(await p.locator('#result').innerText(),/2 из 3/);
 await p.locator('#courseBack').click();
 assert.equal(await p.locator('#homeHabit select').inputValue(),'10');
 assert.match(await p.locator('#homeHabit').innerText(),/10 XP/);
 await navigateHome(p,'review');
 await p.getByRole('link',{name:/Грамматическая практика/}).click();
 assert.equal(await p.locator('#questions fieldset').count(),1);
 await p.getByRole('radio',{name:'Öt',exact:true}).check();
 await p.locator('#check').click();
 assert.ok(await p.locator('#review').isHidden());
});
await test('Anna task progress and pause resume',viewport,async p=>{
 await open(p,'index.html');
 await p.evaluate(()=>localStorage.setItem('magyarorosz.zero-start.v1','{"at":8}'));
 await p.reload();
 await p.locator('#landingStart').click();
 await p.locator('#integratedMicroLabel').waitFor({state:'visible'});
 assert.match(await p.locator('#integratedMicroLabel').innerText(),/Открыто переводов: 0 \/ /);
 await p.locator('#integratedCardFlip').click();
 assert.match(await p.locator('#integratedMicroLabel').innerText(),/Открыто переводов: 1 \/ /);
 assert.equal(await p.locator('#integratedMicroBar').evaluate(el=>el.value),1);
 await p.locator('#integratedCoachPause').click();
 await p.locator('#landingStart').waitFor({state:'visible'});
 await p.locator('#landingStart').click();
 await p.locator('#integratedMicroLabel').waitFor({state:'visible'});
 assert.match(await p.locator('#integratedMicroLabel').innerText(),/Открыто переводов: 1 \/ /);
 assert.ok(await p.locator('#integratedStepNext').isDisabled());
 await p.locator('#integratedCoachPause').click();
 await p.locator('#landingLevelMenu label:has(input[value=A2])').click();
 await p.locator('#landingStart').click();
 await p.locator('#integratedMicroLabel').waitFor({state:'visible'});
 assert.match(await p.locator('#integratedMicroLabel').innerText(),/Открыто переводов: 0 \/ /);
 assert.ok(await p.locator('#integratedStepNext').isDisabled());
});
await test('Five-word blocks give a clear next action',viewport,async p=>{
 await open(p,'index.html');
 await p.evaluate(()=>localStorage.setItem('magyarorosz.zero-start.v1','{"at":8}'));
 await p.reload();
 await p.locator('#landingStart').click();
 for(let i=0;i<5;i++){
  await p.locator('#integratedCardFlip').click();
  assert.equal(await p.locator('#workshopWordBlockBar').evaluate(el=>el.value),i+1);
  if(i<4)await p.locator('#integratedCardNext').click();
 }
 assert.ok(await p.locator('#workshopBlockCheckJump').isVisible());
 await p.locator('#workshopBlockCheckJump').click();
 assert.ok(await p.locator('#a1CardCheckpoint').isVisible());
 assert.ok(await p.locator('#a1CardCheckOptions button').first().evaluate(el=>document.activeElement===el));
 // The first unit is the familiar-international-words lesson; the actual
 // target is chosen by the lesson from word indexes 1 and 3.
 const answers=['metró','rádió'];
 for(let i=0;i<2;i++){
  await p.locator('#a1CardCheckOptions').getByRole('button',{name:answers[i],exact:true}).click();
  await p.locator('#a1CardCheckOptions .primary').click();
 }
 assert.match(await p.locator('#workshopWordBlockLabel').innerText(),/Блок 2 из 2/);
 assert.equal(await p.locator('#workshopWordBlockBar').evaluate(el=>el.value),0);
 await p.locator('#a1PackPause').click();
 await p.locator('#landingStart').click();
 assert.match(await p.locator('#workshopWordBlockLabel').innerText(),/Блок 2 из 2/);
 await p.locator('#integratedCoachPause').click();
 await p.locator('#landingLevelMenu label:has(input[value=A2])').click();
 await p.locator('#landingStart').click();
 for(let i=0;i<5;i++){
  await p.locator('#integratedCardFlip').click();
  if(i<4)await p.locator('#integratedCardNext').click();
 }
 assert.match(await p.locator('#integratedCardNext').innerText(),/Следующий блок/);
 assert.ok(await p.locator('#a1PackPause').isVisible());
 await p.locator('#integratedCardNext').click();
 assert.match(await p.locator('#workshopWordBlockLabel').innerText(),/Блок 2 из 2/);
 assert.equal(await p.locator('#workshopWordBlockBar').evaluate(el=>el.value),0);
 assert.ok(await p.locator('#integratedStepNext').isDisabled());
});
await test('Anna explains errors and repairs only missed words without changing score',viewport,async p=>{
 await open(p,'index.html');
 await p.evaluate(()=>{
  localStorage.setItem('magyarorosz.zero-start.v1','{"at":8}');
  localStorage.setItem('magyarorosz.lesson-route.v1',JSON.stringify({A1:{lessonIndex:0,step:1},a1LessonStages:{0:1},migratedFirstUnit20261121:true}));
 });
 await p.reload();await p.locator('#landingStart').click();
 await p.locator('#integratedGrammarOptions').getByRole('button',{name:'Это метро.',exact:true}).click();
 assert.ok(await p.locator('#integratedGrammarRepair').isVisible());
 assert.match(await p.locator('#integratedGrammarRepairBody').innerText(),/неопределённый артикль/);
 await p.locator('#integratedGrammarRepairBody').getByRole('button',{name:'egy',exact:true}).click();
 assert.match(await p.locator('#integratedGrammarRepairBody').innerText(),/✓ Верно!/);
 assert.ok(await p.locator('#integratedStepNext').isDisabled());
 await p.locator('#integratedGrammarOptions').getByRole('button',{name:'Это телефон.',exact:true}).click();
 assert.ok(await p.locator('#integratedStepNext').isEnabled());
 await p.locator('#integratedCoachPause').click();
 await p.evaluate(()=>{
  const order=['telefon','metró','taxi','rádió','internet','bank','pizza','banán','film','park'];
  const answers=order.map(w=>window.MAGYAR_OROSZ_DATA.A1.find(row=>row[0]===w)[1]);answers[0]='неверный ответ';
  const state=JSON.parse(localStorage.getItem('magyarorosz.lesson-route.v1'));state.A1={lessonIndex:0,step:5};state.a1LessonStages={0:5};
  localStorage.setItem('magyarorosz.lesson-route.v1',JSON.stringify(state));
  localStorage.setItem('magyarorosz.lesson-quiz.v1',JSON.stringify({'A1:0':{order,answers,index:9,done:true}}));
 });
 await p.reload();await p.locator('#landingStart').click();
 await p.locator('#integratedTargetedReview').waitFor({state:'visible'});
 const score=await p.locator('#integratedAnswerFeedback').innerText();assert.match(score,/9 \/ 10/);
 const saved=await p.evaluate(()=>localStorage.getItem('magyarorosz.lesson-quiz.v1'));
 await p.locator('#integratedTargetedReview').getByRole('button',{name:'Повторить только эти слова'}).click();
 await p.locator('#integratedTargetedReview .integrated-answer').filter({hasNotText:'telefon'}).first().click();
 await p.locator('#integratedTargetedFeedback').getByText(/Попробуйте ещё раз/).waitFor({state:'visible'});
 await p.locator('#integratedTargetedReview').getByRole('button',{name:'telefon',exact:true}).click();
 await p.locator('#integratedTargetedReview').getByRole('button',{name:'Готово',exact:true}).click();
 assert.match(await p.locator('#integratedTargetedStatus').innerText(),/1 \/ 1/);
 assert.equal(await p.locator('#integratedAnswerFeedback').innerText(),score);
 assert.equal(await p.evaluate(()=>localStorage.getItem('magyarorosz.lesson-quiz.v1')),saved);
});
await test('Dialogue map remembers the selected B1 and B2 dialogue',viewport,async p=>{
 for(const level of ['b1','b2']){
  await open(p,level+'.html');
  await p.locator('#dialogRoute summary').click();
  const nodes=p.locator('#dialogRoute li button');
  assert.equal(await nodes.count(),await p.locator('#lesson option').count());
  await nodes.nth(1).click();assert.equal(await p.locator('#lesson').inputValue(),'1');
  await p.reload();assert.equal(await p.locator('#lesson').inputValue(),'1');
 }
});
await test('Five missions, local recording and open writing',viewport,async p=>{
 await open(p,'elethelyzet-missziok.html');
 const answers=['Csütörtökön nem érek rá. Péntek délelőtt van szabad időpont?', 'Elnézést, kell sorszámot húznom?', 'A lányom ma beteg, ezért nem megy iskolába.', 'Szia! Tíz percet kések.', 'A rezsi benne van a lakbérben?'];
 for(const [i,answer] of answers.entries()){
  await p.locator('#mission').selectOption(String(i));
  const options=p.locator('#options button');
  await options.filter({hasNotText:answer}).first().click();
  assert.ok(await p.locator('#talk').isHidden());
  await p.getByRole('button',{name:answer,exact:true}).click();
  assert.ok(await p.locator('#culture').isVisible());
  await p.locator('#draft').fill('Elnézést, tudna segíteni?');
  await p.locator('#check').click();
  assert.match(await p.locator('#response').innerText(),/формулировки/);
  await p.locator('#model summary').click();
  assert.ok((await p.locator('#example').innerText()).length>4);
 }
 await p.context().grantPermissions(['microphone']);
 await p.locator('#integratedVoiceRecordStart').click();
 await p.waitForFunction(()=>!document.getElementById('integratedVoiceRecordStop').disabled);
 await p.locator('#integratedVoiceRecordStop').click();
 await p.waitForFunction(()=>!document.getElementById('integratedVoiceRecordPlayback').disabled);
});
await test('Premium account route and review without a transaction',viewport,async p=>{
 const days=Math.floor(Date.now()/86400000);
 const lessons=[{slug:'a1-ruha',title:'Одежда'},{slug:'a1-pekseg',title:'В пекарне'}];
 const writes=[];
 await p.route('https://cdn.paddle.com/**',r=>r.abort());
 await p.route('https://*.supabase.co/**',async r=>{
  const req=r.request(),url=new URL(req.url()),body=req.postDataJSON()||{};
  let response={};
  if(url.pathname.includes('/auth/v1/token'))response={access_token:'test-session',user:{id:'local-test'}};
  else if(url.pathname.endsWith('/tanmuhely-billing')){
   if(body.action==='status')response={premium:true};
   if(body.action==='catalog')response={lessons,progress:[]};
   if(body.action==='lesson')response={title:'В пекарне',activity:{words:[['kifli','рогалик']],lines:[['Két kiflit kérek.','Два рогалика, пожалуйста.']],quiz:[['Mit kér?', ['Két kiflit.','Tejet.'],0,0]],task:'Kérj valamit! / Попросите что-нибудь.',model:'Kiflit kérek.',modelRu:'Мне рогалик, пожалуйста.'}};
   if(body.action==='progress')response={saved:true};
  }else if(url.pathname.endsWith('/tm_study_review'))response=writes;
  else if(url.pathname.endsWith('/tm_put_study_review')){
   const row={lesson_slug:body.p_lesson,item_key:body.p_item,stage:body.p_stage,due_day:body.p_due};
   const i=writes.findIndex(r=>r.lesson_slug===row.lesson_slug&&r.item_key===row.item_key);
   if(i<0)writes.push(row);else writes[i]=row;
  }else throw Error('Unexpected request '+url.pathname);
  await r.fulfill({json:response});
 });
 await open(p,'billing-account.html?course=all');
 await p.locator('#accountAccess > summary').click();
 await p.locator('#email').fill('learner@example.test');await p.locator('#password').fill('practice-only');
 await p.locator('#signin').click();await p.getByRole('button',{name:'Начать со слов'}).click();
 assert.equal(await p.locator('#lessonText h3[lang=hu]').first().innerText(),'igen');
 await p.getByRole('button',{name:'Далее',exact:true}).click();
 await p.getByRole('button',{name:'A2',exact:true}).click();
 await p.getByRole('button',{name:'A1',exact:true}).click();
 await p.getByRole('button',{name:'Продолжить',exact:true}).click();
 assert.equal(await p.locator('#lessonText h3[lang=hu]').first().innerText(),'nem');
 await p.getByRole('button',{name:'Я уже знаю эти слова'}).click();
 await p.getByRole('button',{name:'Я уже знаю эти слова'}).click();
 await p.getByRole('button',{name:'Tejet.',exact:true}).click();
 await p.getByRole('button',{name:'← К маршруту'}).click();
 await p.getByText('Повторить сегодня · 1',{exact:true}).click();
 await p.getByRole('button',{name:/Вопросы: 1/}).click();
 await p.getByRole('button',{name:'Két kiflit.',exact:true}).click();
 await p.getByRole('button',{name:'← К маршруту'}).click();
 await p.getByText('Повторить сегодня · 0',{exact:true}).waitFor();
 assert.equal(writes.length,1);assert.equal(writes[0].stage,1);assert.ok(Math.abs(writes[0].due_day-days-1)<=1);
 await p.getByRole('button',{name:'Продолжить',exact:true}).click();
 await p.locator('details.flashcards summary').first().click();
 await p.getByRole('button',{name:/С венгерского на русский/}).click();
 await p.getByRole('button',{name:/Показать ответ/}).click();
 await p.getByRole('button',{name:/Вспомнил/}).click();
 await p.getByRole('button',{name:/Показать ответ/}).click();
 await p.getByRole('button',{name:'Ismétlem / Повторить',exact:true}).click();
 await p.getByRole('button',{name:'← К маршруту'}).click();
 await p.getByText('Повторить сегодня · 1',{exact:true}).click();
 await p.getByRole('button',{name:/Карточки: 1/}).click();
 await p.getByRole('button',{name:/К повторению · HU/}).click();
 await p.getByRole('button',{name:/Показать ответ/}).click();
 await p.getByRole('button',{name:/Вспомнил/}).click();
 await p.getByRole('button',{name:'← К маршруту'}).click();
 await p.getByText('Повторить сегодня · 0',{exact:true}).waitFor();
 await p.getByText('Практика с пояснениями преподавателя',{exact:true}).click();
 await p.getByRole('button',{name:'Грамматика для русскоязычных'}).click();
 await p.frameLocator('iframe').getByRole('heading',{name:'Грамматика для русскоязычных'}).waitFor();
 await p.getByRole('button',{name:'← К маршруту'}).click();
 assert.ok(await p.getByRole('button',{name:'Продолжить',exact:true}).isVisible());
});
await test('Home and responsive navigation',viewport,async p=>{
 await open(p,'index.html');assert.ok(await p.evaluate(()=>!!window.TanmuhelyDailyPlan&&!!window.TanmuhelySkillReview));
 assert.ok(await p.locator('#landingStart').isVisible());assert.ok(await p.locator('#homeHabit').isVisible());
 for(const page of ['route','review','dictionary','practice','progress','settings','home']){
  await navigateHome(p,page);assert.ok(await p.locator('#workshop-'+page).isVisible());
  assert.equal(await p.locator('[data-workshop-panel]:visible').count(),1);
  assert.equal(await p.locator('[data-workshop-page][aria-current=page]').getAttribute('data-workshop-page'),page);
 }
 await navigateHome(p,'route');await p.locator('#landingChooseLesson').click();assert.ok(await p.locator('#courseCatalog').isVisible());
});
await test('A2 level navigation and topic search',viewport,async p=>{
 await open(p,'index.html?level=A2');
 assert.equal(await p.locator('#landingLevelMenu input:checked').inputValue(),'A2');
 await navigateHome(p,'dictionary');
 const directory=p.locator('#landingScreen .level-directory');
 const search=directory.locator('input[type=search]');
 await search.fill('Ruhavásárlás');
 const link=directory.locator('a[href*="tema=10"]');
 await link.waitFor();const href=await link.getAttribute('href');
 const dest=new URL(href,p.url());assert.equal(dest.searchParams.get('level'),'A2');assert.equal(dest.searchParams.get('tema'),'10');
 await Promise.all([p.waitForURL(u=>u.pathname.endsWith('/a1-a2-tematikus-olvasmanyok.html')&&u.searchParams.get('level')==='A2'),link.click()]);
 await p.waitForLoadState('load');
 await p.waitForFunction(()=>document.querySelector('#level')?.value==='A2'&&document.querySelector('#lesson')?.value==='10');
 assert.equal(await p.locator('#level').inputValue(),'A2');
 assert.equal(await p.locator('#lesson').inputValue(),'10');
 await Promise.all([p.waitForURL(u=>u.pathname.endsWith('/index.html')&&u.searchParams.get('level')==='A2'),p.locator('a.study-return-link').first().click()]);
 await p.waitForLoadState('load');
 assert.equal(await p.locator('#landingLevelMenu input:checked').inputValue(),'A2');
});
await test('Female voice manual sentence playback',viewport,async p=>{
 await open(p,'elo-magyar-a1-parbeszedek.html');
 await p.evaluate(()=>{window.__played=[];window.Audio=class{constructor(path){this.path=path;window.__played.push(this)}play(){return Promise.resolve()}pause(){this.paused=true}addEventListener(){}}});
 await p.locator('#play').click();
 assert.equal(await p.evaluate(()=>window.__played.length),1);
 assert.ok(await p.evaluate(()=>{const path=window.__played[0].path;return Object.entries(window.TanuloElevenLabsPilot.clips).some(([k,v])=>JSON.parse(k)[0]==='female'&&v===path)}));
 await p.evaluate(()=>window.__played[0].onended());
 assert.equal(await p.evaluate(()=>window.__played.length),1,'No automatic continuation');
 await p.locator('#play').click();
 assert.equal(await p.evaluate(()=>window.__played.length),2);
 await p.locator('#elevenlabs-stop-floating').click();
 assert.ok(await p.evaluate(()=>window.__played[1].paused),'Floating stop must pause playback');
 await p.evaluate(()=>window.__played[1].onended());
 assert.equal(await p.evaluate(()=>window.__played.length),2);
 await p.locator('#play').click();
 assert.equal(await p.evaluate(()=>window.__played.length),3,'The stopped sentence can be replayed');
 assert.equal(await p.evaluate(()=>window.__played[2].path),await p.evaluate(()=>window.__played[1].path));
});
await test('Grammar',viewport,async p=>{await open(p,'a1-nyelvtani-ismetles.html');assert.equal(await p.evaluate(()=>window.TanmuhelyGrammarReviewBank.length),220);await p.locator('select').selectOption('A1:0');let typed=0;for(let i=0;i<5;i++){const input=p.locator('#practice input[type=text]');if(await input.count()){await input.fill('hibás');await p.getByRole('button',{name:'Проверить',exact:true}).click();typed++}else await p.locator('#practice button').first().click();await p.getByRole('button',{name:'Далее',exact:true}).click()}assert.equal(typed,2);assert.ok(await p.getByText('Блок завершён').isVisible())});
await test('Reading',viewport,async p=>{await open(p,'a1-szovegertes.html');await p.locator('#readingType').selectOption('extended');await p.locator('#lessonPicker').selectOption('44');assert.equal(await p.locator('#practice .review-sentence details').count(),0);for(let i=0;i<3;i++){await p.locator('#practice button').first().click();await p.getByRole('button',{name:'Далее',exact:true}).click()}const translation=p.locator('#practice .review-sentence details').first();assert.ok(await translation.locator('summary').isVisible());assert.equal(await translation.locator('p[lang=ru]').isVisible(),false);await translation.locator('summary').click();assert.ok(await translation.locator('p[lang=ru]').isVisible())});
await test('Listening',viewport,async p=>{await open(p,'a1-hallasertes.html');await p.locator('#picker').selectOption('44');assert.equal(await p.locator('fieldset').count(),0);assert.ok(await p.evaluate(async()=>{const l=window.TanmuhelyReadingBank.find(x=>x.index===44);const path=window.TanuloA1Audio[l.lines.map(x=>x[0]).join(' ')];if(!path)return false;const r=await fetch(path);return r.ok&&(await r.arrayBuffer()).byteLength>100}));await p.evaluate(()=>{window.Audio=class{play(){queueMicrotask(()=>this.onended?.());return Promise.resolve()}pause(){}removeAttribute(){}load(){}}});await p.getByRole('button',{name:'▶ Прослушать',exact:true}).click();await p.locator('fieldset').first().waitFor();assert.equal(await p.locator('fieldset').count(),2);for(const f of await p.locator('fieldset').all())await f.locator('button').first().click();await p.getByRole('button',{name:'Проверить ответы'}).click();assert.ok(await p.getByText('Текст и перевод',{exact:true}).isVisible())});
await test('Writing',viewport,async p=>{await open(p,'a1-irasgyakorlas.html');await p.locator('#stage').selectOption('solo');await p.locator('textarea').fill('Szia! Anna vagyok.');await p.getByRole('button',{name:'Сохранить черновик'}).click();await p.reload();await p.locator('#stage').selectOption('solo');assert.equal(await p.locator('textarea').inputValue(),'Szia! Anna vagyok.');await p.getByRole('button',{name:'Завершить практику'}).click();assert.ok(await p.getByText('Посмотреть пример ответа').isVisible())});
await test('Speaking',viewport,async p=>{await open(p,'a1-beszedgyakorlas.html');await p.locator('#mode').selectOption('solo');await p.locator('input[type=checkbox]').first().check();await p.getByRole('button',{name:'Завершить практику'}).click();assert.ok(await p.getByText('Посмотреть пример',{exact:true}).isVisible())});
await test('Vocabulary review queue',viewport,async p=>{await open(p,'a1-szokincs-trener.html?mode=new');assert.equal(await p.evaluate(()=>new Set(window.MAGYAR_OROSZ_DATA.A1.map(r=>window.TanmuhelyAdaptive.norm(r[0]))).size),609);for(let i=0;i<5;i++){await p.getByRole('button',{name:'Показать перевод',exact:true}).click();await p.getByRole('button',{name:'Далее',exact:true}).click()}for(let i=0;i<5;i++){await p.locator('#trainer button').nth(1).click();await p.getByRole('button',{name:'Далее',exact:true}).click()}assert.ok(await p.getByText('Блок завершён').isVisible());assert.equal(await p.evaluate(()=>Object.keys(window.TanmuhelyAdaptive.read()).length),5)});
await test('Listening failure does not unlock answers',viewport,async p=>{await open(p,'a1-hallasertes.html');await p.locator('#picker').selectOption('44');await p.evaluate(()=>{window.Audio=class{play(){return Promise.reject(new Error('test media failure'))}pause(){}removeAttribute(){}load(){}}});await p.getByRole('button',{name:'▶ Прослушать',exact:true}).click();await p.getByText('Не удалось воспроизвести всю запись.',{exact:false}).waitFor();assert.equal(await p.locator('fieldset').count(),0);assert.equal(await p.evaluate(()=>Object.keys(window.TanmuhelySkillReview.read()).length),0)});
await test('Mock exam without audio',viewport,async p=>{await open(p,'a1-komplex-vizsga.html');for(let i=0;i<15;i++){await p.locator('input[type=radio]').first().check();await p.getByRole('button',{name:'Далее →',exact:true}).click()}for(let i=0;i<5;i++){assert.equal(await p.locator('input[type=radio]:enabled').count(),0);await p.getByRole('button',{name:'Пропустить аудирование',exact:true}).click()}assert.ok(await p.getByText('Аудирование: не оценено',{exact:true}).isVisible());assert.ok(await p.getByText('Полный итог недоступен: аудирование не оценено.',{exact:true}).isVisible());await p.getByRole('button',{name:'Сохранить результат и письменную работу',exact:true}).click();assert.equal(await p.evaluate(()=>JSON.parse(localStorage.getItem('magyarorosz.a1-complex-exam.v1')).validAudio),false)});
await test('Cancelled writing navigation preserves text',viewport,async p=>{await open(p,'a1-irasgyakorlas.html');await p.locator('textarea').fill('Szia! Megmarad a szöveg.');await p.evaluate(()=>{Storage.prototype.setItem=function(){throw new Error('test storage full')}});p.once('dialog',d=>d.dismiss());await p.locator('#topic').selectOption('W:1');assert.equal(await p.locator('#topic').inputValue(),'W:0');assert.equal(await p.locator('textarea').inputValue(),'Szia! Megmarad a szöveg.')});
await test('Speaking microphone recording with synthetic device',viewport,async p=>{await p.context().grantPermissions(['microphone']);await open(p,'a1-beszedgyakorlas.html');await p.getByRole('button',{name:'Начать запись',exact:true}).click();await p.getByText('Идёт запись…',{exact:true}).waitFor();await p.waitForTimeout(800);await p.getByRole('button',{name:'Остановить запись',exact:true}).click();await p.locator('audio').waitFor();assert.ok((await p.locator('audio').getAttribute('src')).startsWith('blob:'));await p.locator('#topic').selectOption('S:1');assert.equal(await p.locator('audio').count(),0)});
await test('Late microphone denial does not stop newer recording',viewport,async p=>{await p.context().grantPermissions(['microphone']);await open(p,'a1-beszedgyakorlas.html');await p.evaluate(()=>{const original=navigator.mediaDevices.getUserMedia.bind(navigator.mediaDevices);let calls=0;navigator.mediaDevices.getUserMedia=async options=>{if(++calls===1)return new Promise((_,reject)=>{window.rejectOldMic=()=>reject(new Error('late permission denial'))});const s=await original(options);window.testMicTrack=s.getAudioTracks()[0];return s}});await p.getByRole('button',{name:'Начать запись',exact:true}).click();await p.waitForFunction(()=>typeof window.rejectOldMic==='function');await p.locator('#topic').selectOption('S:1');await p.getByRole('button',{name:'Начать запись',exact:true}).click();await p.getByText('Идёт запись…',{exact:true}).waitFor();await p.evaluate(async()=>{window.rejectOldMic();await new Promise(resolve=>setTimeout(resolve,0))});assert.equal(await p.evaluate(()=>window.testMicTrack.readyState),'live');await p.waitForTimeout(800);await p.getByRole('button',{name:'Остановить запись',exact:true}).click();await p.locator('audio').waitFor();assert.equal(await p.evaluate(()=>window.testMicTrack.readyState),'ended')});
await test('A1 personal daily goal, calendar challenge and evidence badges',viewport,async p=>{
 await open(p,'index.html');
 const seeded=await p.evaluate(()=>{const range=window.TanmuhelyMotivation.weekRange();const last=new Date(range.start+'T12:00:00');last.setDate(last.getDate()-1);const prev=[last.getFullYear(),String(last.getMonth()+1).padStart(2,'0'),String(last.getDate()).padStart(2,'0')].join('-');
 localStorage.setItem('magyarorosz.a1-achievements.v1',JSON.stringify({days:{[range.today]:{count:4,xp:20},[prev]:{count:99,xp:99}},items:{'word:alma':{first:range.today,last:range.today},'grammar:x':{first:range.today,last:range.today},'dialog:old':{first:prev,last:prev}}}));
 localStorage.setItem('magyarorosz.a1-anna-dialogues.v1',JSON.stringify({bakery:3}));window.TanmuhelyMotivation.render();return range});
 assert.match(await p.locator('#workshopDailyReward').innerText(),/4 \/ 10/);
 await p.locator('#workshopDailyReward a').click();await p.waitForURL(/a1-fejlodes/);await p.locator('#a1AnswerGoal').waitFor();
 await p.locator('#a1AnswerGoal').selectOption('5');assert.equal(await p.locator('#a1AnswerGoal').inputValue(),'5');assert.match(await p.locator('.motivation-goal').innerText(),/4 \/ 5/);
 assert.match(await p.locator('[data-challenge="correct"]').innerText(),/4 \/ 30/);assert.match(await p.locator('[data-challenge="variety"]').innerText(),/2 \/ 3/);
 assert.equal(await p.locator('[data-badge="role"]').getAttribute('data-earned'),'true');assert.equal(await p.locator('[data-badge="words"]').getAttribute('data-earned'),'false');
 const xp=await p.evaluate(()=>{const a=window.TanmuhelyRewards.record('word','tesztúj'),b=window.TanmuhelyRewards.record('word','tesztúj');return [a,b]});assert.deepEqual(xp,[5,0]);
 assert.match(await p.locator('.motivation-goal').innerText(),/5 \/ 5/);assert.match(await p.locator('[data-challenge="correct"]').innerText(),/5 \/ 30/);
 await p.reload();await p.locator('#a1AnswerGoal').waitFor();assert.equal(await p.locator('#a1AnswerGoal').inputValue(),'5');
 await open(p,'index.html');assert.match(await p.locator('#workshopDailyReward').innerText(),/5 \/ 5/);
});
await test('Dashboard skill map displays verified results and separates self-check',viewport,async p=>{
 await open(p,'index.html');await navigateHome(p,'progress');await p.locator('#workshopSkillMap').click();await p.waitForURL(/a1-fejlodes/);await p.locator('[data-skill="vocabulary"]').waitFor();
 assert.equal(await p.locator('.map-grid .map-card').count(),6);
 assert.ok(await p.getByText('Мои языковые навыки',{exact:true}).isVisible());
 assert.ok(await p.getByText('Самостоятельная письменная практика',{exact:true}).isVisible());
 await p.evaluate(()=>{const row=window.MAGYAR_OROSZ_DATA.A1.find(r=>r.length===4&&r.every(x=>typeof x==='string'&&x.trim()));const k=JSON.stringify([row[0].normalize('NFC').trim().toLocaleLowerCase('hu-HU'),row[1].normalize('NFC').trim()]);const date=new Date().toISOString();
 localStorage.setItem('magyarorosz.lesson-route.v1',JSON.stringify({completed:{'A1:44':{score:9,max:10},'A1:45':{score:9,max:10}}}));
 localStorage.setItem('magyarorosz.a1-coverage-trainer-senses.v1',JSON.stringify({[k]:{typedVerified:true}}));
 localStorage.setItem('magyarorosz.a1-skill-review.v1',JSON.stringify({'reading:test':{kind:'reading',correct:4,wrong:1,streak:3,weak:false,due:Date.now()+86400000},'listening:test':{kind:'listening',correct:1,wrong:0,streak:1,weak:false,due:Date.now()+86400000}}));
 localStorage.setItem('magyarorosz.a1-writing-practice.v1',JSON.stringify({'W:0:solo':{completed:true,text:'Szia!',date},'W:1:solo':{completed:false,text:'draft'}}));
 localStorage.setItem('magyarorosz.a1-speaking-practice.v1',JSON.stringify({'S:0:solo':{checked:2,total:3,date},'S:1:hints':{checked:3,total:3,date}}));
 localStorage.setItem('magyarorosz.a1-stories.v1',JSON.stringify({bakery:2}));localStorage.setItem('magyarorosz.a1-anna-dialogues.v1',JSON.stringify({cafe:1}));
 });await p.reload();await p.locator('.map-grid').waitFor();
 assert.equal(await p.locator('.map-journey .map-number').innerText(),'2 из 46');
 assert.match(await p.locator('[data-skill="vocabulary"] .map-value').innerText(),/^1 \/ \d+$/);
 assert.equal(await p.locator('[data-skill="reading"] .map-value').innerText(),'80%');
 assert.equal(await p.locator('[data-skill="listening"] .map-value').innerText(),'1 попытка');
 assert.equal(await p.locator('[data-skill="writing"] .map-value').innerText(),'1 / 20');
 assert.equal(await p.locator('[data-skill="speaking"] .map-value').innerText(),'1 / 20');
 await p.locator('[data-skill="writing"] summary').click();assert.match(await p.locator('[data-skill="writing"] li').first().innerText(),/самопроверка завершена/);
 assert.match(await p.locator('.map-story').first().innerText(),/Чтение: 2 из 2/);assert.match(await p.locator('.map-story').nth(1).innerText(),/Диалог без подсказок: 1 из 3/);
});
}}finally{await browser.close()}console.log('Passed scenarios:',passed);
