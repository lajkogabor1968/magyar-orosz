// Navigate through the same controls as learners, including the compact mobile menu.
export async function workshopPanel(page,panel){
 const btn=page.locator('[data-workshop-page="'+panel+'"]');
 if(!await btn.isVisible()){
  const more=page.locator('.workshop-nav-more');
  await more.click();
 }
 await btn.click();
 await page.locator('[data-workshop-panel="'+panel+'"]').waitFor({state:'visible'});
}
export async function workshopPractice(page){
 await workshopPanel(page,'practice');
 const extras=page.locator('#landingExtras');
 if(await extras.getAttribute('open')===null)await extras.locator('summary').first().click();
}
