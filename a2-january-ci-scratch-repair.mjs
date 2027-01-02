import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
// Integrator-only: patch the three reviewed A1 TESTS and release-cache references
// inside the assembled, isolated candidate. Never edit the repository checkout.
const root=fs.realpathSync(process.argv[2]);
const repository=fs.realpathSync(execFileSync('git',['rev-parse','--show-toplevel'],{encoding:'utf8'}).trim());
assert(root!==repository&&!root.startsWith(repository+path.sep),'Require a scratch directory outside the repo');
const read=f=>fs.readFileSync(path.join(root,f),'utf8');
const sha=s=>createHash('sha1').update('blob '+Buffer.byteLength(s)+'\0').update(s).digest('hex');
assert.equal(sha(read('lesson-book.js')),'41cf57b94e1d2de8a9ecafc31e8dced82491e397');
assert.equal(sha(read('course-review.js')),'38892b1d59f427cc1f83eaad8ca5350554d2723a');
assert.equal(sha(read('data.js')),'517bda2e0fb775f45e29c54c9170c76adcfda6ff');
assert.equal(sha(read('audio/elevenlabs-pilot.js')),'e55c74ac61f2c4f829995ae59c30c59ef9d66a51');
const one=(s,a,b)=>{assert.equal(s.split(a).length,2,'Unique reviewed anchor: '+a.slice(0,100));return s.replace(a,b);};
function fix(f,before,after,edit){
 const s=read(f);
 assert.equal(sha(s),before,f+' input changed');
 const result=edit(s);
 assert.equal(sha(result),after,f+' unexpected candidate');
 fs.writeFileSync(path.join(root,f),result);
 console.log(f,after);
}
fix('verify-a1-conversations-browser.mjs','daac31ac4c9cb9ea9dedcffc719ab44ac62f5c1b','a51f894d7cfd81cbfba861116c47ee27bc17268b',s=>{
 s=one(s,"import {workshopPanel} from './test-workshop-navigation.mjs';","import {workshopPanel,workshopPractice} from './test-workshop-navigation.mjs';");
 s=one(s,"  assert.equal(await route(),old);\n  await click('landingStart');","  assert.equal(await route(),old);\n  await workshopPanel(page,'home');\n  assert.equal(await page.locator('#landingStart').isVisible(),true);\n  await click('landingStart');");
 return one(s,"    const daily=page.locator('.a1-daily-mission-entry a').first();","    await workshopPractice(page);\n    const daily=page.locator('.a1-daily-mission-entry a').first();");
});
fix('verify-a1-listening-recall-browser.mjs','bdf607d3fc251269132a889159c5e9c32d8da244','2b40d91dab6141149782af3b27da278fa3f314fd',s=>{
 s=one(s,"    assert.match(await el('integratedCardPosition').innerText(),/Блок 2 · Слово 1/);","    assert.equal(await el('workshopWordBlockLabel').isVisible(),true);\n    assert.match(await el('workshopWordBlockLabel').innerText(),/Блок 2 из 2/);\n    assert.equal(await el('integratedCardPosition').isVisible(),true);\n    assert.match(await el('integratedCardPosition').innerText(),/^Слово 1 из \\d+$/);");
 return one(s,`    const words=[];
    for(let i=0;i<5;i++){
      words.push(await el('integratedCardHungarian').innerText());
      await click('integratedCardFlip');
      if(i<4)await click('integratedCardNext');
    }
    for(const word of [words[1],words[3]]){
      await el('a1CardCheckOptions').getByRole('button',{name:word,exact:true}).click();
`,`    const cards=[];
    for(let i=0;i<5;i++){
      const hu=await el('integratedCardHungarian').innerText();
      await click('integratedCardFlip');
      cards.push({hu,ru:await el('integratedCardRussian').innerText()});
      if(i<4)await click('integratedCardNext');
    }
    for(let q=1;q<=2;q++){
      const prompt=await el('a1CardCheckPrompt').innerText();
      assert.match(prompt,new RegExp('Блок 1 · Вопрос '+q+' из 2'));
      const ru=prompt.match(/«([^»]+)»/)?.[1];
      assert(ru);
      const choices=await el('a1CardCheckOptions').getByRole('button').allTextContents();
      const matches=[...new Set(cards.filter(card=>card.ru===ru&&choices.includes(card.hu)).map(card=>card.hu))];
      assert.equal(matches.length,1,'Adaptive checkpoint must ask a taught meaning with one visible answer');
      await el('a1CardCheckOptions').getByRole('button',{name:matches[0],exact:true}).click();
`);
});
fix('verify-a1.mjs','d500350a8a6e56a0e2615d07869227785ea1a00c','89a707e137b83d0bac71b2a122f4349a79fc80b6',s=>one(s,
 "const expectedA1Hash = 'e45687b411e97b7035fba78f5395bbe3ef1c10e3aa4aa290d6e8c47eab36a651';",
 "// 2026-12-31: owner-approved bátya → báty at the same A1 index 36; all other 599 headwords and order unchanged.\nconst expectedA1Hash = 'b7305914879bc1cd7bd82fffee83207ad25b7fcb53946d8afbfd094441143af3';"));
const tag='20261231-januari-candidate';
const assets=new Set(['audio/elevenlabs-pilot.js','data.js','a2-guided-lessons.js','a2-grammar-drills.js','lesson-book.js','course-review.js','a2-clothing-roleplay.js','a1-game-context.js','a1-vocab-route.js','a1-sense-history.js','a1-grammar-review-bank.js','a1-topic-supplements.js','a1-adaptive.js']);
let count=0;
function walk(dir){
 for(const entry of fs.readdirSync(dir,{withFileTypes:true})){
  if(entry.name==='node_modules'||entry.name==='.git')continue;
  const file=path.join(dir,entry.name);
  if(entry.isDirectory())walk(file);
  if(!entry.isFile()||!entry.name.endsWith('.html'))continue;
  const original=fs.readFileSync(file,'utf8');
  const updated=original.replace(/(<script[^>]+\bsrc=")([^"]+)"/g,(match,pre,src)=>{
   const p=src.split('?')[0];if(!assets.has(p))return match;
   const next=pre+p+'?v='+tag+'"';if(next!==match)count++;
   return next;
  });
  if(updated!==original)fs.writeFileSync(file,updated);
 }
}
walk(root);assert.equal(count,48,'Unexpected cache-link delta');
console.log('PASS: 48 direct script URLs refreshed; test assertions preserved; scratch only.');
