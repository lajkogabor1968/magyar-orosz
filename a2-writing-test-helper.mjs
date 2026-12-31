import assert from 'node:assert/strict';
// Supports both the older integrated renderer and the guarded A2 writing candidate.
// Existing checks for individual Hungarian models and nested Russian disclosures remain intact.
export async function revealA2WritingModels(page){
 const disclosure=page.locator('details#a2WritingModels');
 if(!await disclosure.count()||await disclosure.getAttribute('open')!==null)return;
 const firstHu=disclosure.locator('.a2-learning-pair p[lang=hu]').first();
 assert.equal(await firstHu.isVisible(),false,'HU model must be hidden until the learner requests it');
 const summary=disclosure.locator(':scope > summary');
 await summary.focus();await summary.press('Enter');
 assert.equal(await disclosure.getAttribute('open'),'');
 assert.equal(await firstHu.isVisible(),true);
}

// Older renderer: all text in the prompt. January split renderer: explicitly
// reveal optional instructions before verifying historical recall text.
export async function revealA2CompositionInstructions(page){
 const prompt=page.locator('#integratedCompositionPrompt');
 await prompt.waitFor({state:'visible'});
 const required=await prompt.textContent(),optional=page.locator('details#a2CompositionOptional');
 if(!await optional.count())return required;
 const text=optional.locator(':scope > p');
 if(await optional.getAttribute('open')===null){
  assert.equal(await text.isVisible(),false,'Optional instructions should initially be concealed');
  const summary=optional.locator(':scope > summary');
  await summary.focus();await summary.press('Enter');
 }
 assert.equal(await text.isVisible(),true,'Historical recall remains available by choice');
 return required+' '+await text.textContent();
}
