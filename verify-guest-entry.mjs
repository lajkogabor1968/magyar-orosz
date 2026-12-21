import {workshopPanel,workshopPractice} from './test-workshop-navigation.mjs';
import assert from 'node:assert/strict';
import {chromium} from 'playwright';
const base=process.env.GUEST_ENTRY_URL||'http://127.0.0.1:8765/';
const live=base.startsWith('https:'),version=process.env.GUEST_ENTRY_VERSION;
const proxy=live&&process.env.HTTPS_PROXY?{proxy:{server:new URL(process.env.HTTPS_PROXY).origin}}:{};
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE||undefined,args:['--no-sandbox'],...proxy});
function url(path){const u=new URL(path,base);if(version)u.searchParams.set('v',version);return u.href}
try{
 for(const width of [320,820]){
  const context=await browser.newContext({viewport:{width,height:820},serviceWorkers:'block',ignoreHTTPSErrors:live});
  const p=await context.newPage(),errors=[],writes=[];
  p.on('pageerror',e=>errors.push(e.message));
  // No network access to the actual billing or auth endpoints during this UI test.
  await p.route('https://cdn.paddle.com/**',r=>r.abort());
  await p.route('https://*.supabase.co/**',r=>{if(r.request().method()!=='GET')writes.push(r.request().url());return r.abort()});
  const start=p.locator('#landingStart'),note=p.locator('#guestStudyNote');
  await p.goto(url('index.html?level=A1'));
  await p.getByRole('button',{name:/Начать с нуля/}).waitFor();
  assert.match(await note.innerText(),/без регистрации/);
  assert.equal(await p.locator('#homeOptionalAccount').isVisible(),false);
  assert.equal(await p.locator('input[type=email]').count(),0);
  await start.click();
  await p.locator('.phrase[lang=hu]').waitFor();
  assert.match(await p.locator('#position').innerText(),/Фраза 1 из 5/);
  assert.match(p.url(),/kezdes[.]html/);

  await p.goto(url('index.html?level=B2'));
  assert.equal(await p.locator('#landingLevelMenu input:checked').inputValue(),'B2');
  await workshopPanel(p,'settings');
  assert.equal(await p.locator('#homeOptionalAccount').isVisible(),false);
  await p.locator('#premiumOverview > summary').click();
  const option=p.locator('#homeOptionalAccount');
  assert.match(await option.innerText(),/по желанию/);
  assert.match(await option.getAttribute('href'),/billing-account[.]html[?]level=B2$/);
  if(version)await option.evaluate((a,href)=>a.href=href,url('billing-account.html?level=B2'));
  await option.click();
  const guest=p.locator('#free'),form=p.locator('#accountAccess');
  await guest.waitFor();
  assert.match(await guest.innerText(),/без аккаунта/);
  assert.match(await guest.getAttribute('href'),/[?]level=B2$/);
  assert.equal(await form.evaluate(el=>el.open),false);
  assert.equal(await p.locator('#email').isVisible(),false);
  await form.locator('summary').waitFor();
  await form.locator('summary').press('Enter');
  assert.equal(await p.locator('#signup').isVisible(),true);
  await form.locator('summary').click();
  assert.equal(await p.locator('#email').isVisible(),false);
  assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'Fits viewport');
  if(version)await guest.evaluate((a,href)=>a.href=href,url('index.html?level=B2'));
  await guest.click();
  await p.waitForURL(/level=B2/);
  await p.locator('#landingLevelMenu input[value="B2"]:checked').waitFor({state:'attached'});
  assert.equal(await p.locator('#landingLevelMenu input:checked').inputValue(),'B2');
  await p.locator('#courseLanguage button[lang=hu]').click();
  await p.getByText('Az A1–B2 alaptanfolyam regisztráció nélkül elérhető.',{exact:true}).waitFor();
  assert.deepEqual(errors,[]);
  assert.deepEqual(writes,[]);
  console.log(`PASS ${width}px: guest starts with Anna, account form optional, free return preserves B2, Hungarian menu and no auth or payment writes`);
  await context.close();
 }
} finally {await browser.close();}
