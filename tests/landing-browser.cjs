const {chromium} = require('playwright');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const root = process.env.LANDING_TEST_URL || 'http://127.0.0.1:5173/';

(async () => {
  const browser = await chromium.launch({channel:'msedge',headless:true});
  try {
    fs.mkdirSync('test-results',{recursive:true});
    const page = await browser.newPage({reducedMotion:'reduce',acceptDownloads:true});
    const errors=[];
    page.on('pageerror',error=>errors.push(error.message));
    await page.goto(root);
    await page.waitForSelector('html[data-profile-source="firebase"]');
    await page.locator('.portrait img').evaluate(img=>img.decode());
    const portrait = await page.locator('.portrait img').getAttribute('src');
    const view = page.getByRole('link',{name:'View Portfolio'});
    for (const [width,height] of [[320,568],[360,740],[390,844],[768,1024],[1024,768],[1366,768],[1440,900]]) {
      await page.setViewportSize({width,height});
      await page.evaluate(()=>document.fonts.ready);
      assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),width);
      assert.equal(await page.evaluate(()=>document.getAnimations().length),0);
      assert.ok(await page.locator('.portrait img').evaluate(e=>e.naturalWidth>0));
      const photo=await page.locator('.portrait').boundingBox();
      const image=await page.locator('.portrait img').boundingBox();
      assert.ok(Math.abs(image.x-photo.x)<1 && Math.abs(image.y-photo.y)<1);
      const name=await page.locator('h1').boundingBox();
      if(width>=1024) assert.ok(photo.x+photo.width < name.x);
      else assert.ok(photo.y+photo.height < name.y);
      const box=await view.boundingBox();
      assert.ok(box.height>=44 && box.y+box.height<height);
      if (width===390 || width===1366) {
        await page.screenshot({path:'test-results/landing-'+width+'.png',fullPage:true});
      }
    }
    await page.emulateMedia({reducedMotion:'no-preference'});
    await page.waitForFunction(()=>matchMedia('(prefers-reduced-motion: no-preference) and (pointer: fine)').matches);
    await page.mouse.move(140,180,{steps:6});
    await page.waitForFunction(()=>document.querySelector('.portrait-accent').style.transform,null,{timeout:3000});
    await page.emulateMedia({reducedMotion:'reduce'});
    await page.waitForFunction(()=>!document.querySelector('.portrait-accent').style.transform);
    await view.focus();
    await page.keyboard.press('Enter');
    await page.waitForURL('**/portfolio.html');
    await page.waitForFunction(()=>window._portfolioData?.header);
    assert.ok(await page.locator('#admin-login-trigger').count());
    for (const selector of ['#avatar-img','#pm-avatar-img']) {
      assert.equal(await page.locator(selector).getAttribute('src'),portrait);
      const matches = await page.locator(selector).evaluate(img => {
        const {profilePhoto,avatar} = window._portfolioData.header;
        const source = profilePhoto || avatar;
        const expected = source === 'image/1217VUTP0792.JPG' ? 'image/phat-tran.png' : source;
        return img.getAttribute('src') === expected;
      });
      assert.ok(matches, 'Detail view respects the current owner portrait');
    }
    await page.goBack();
    await view.waitFor();
    await page.setViewportSize({width:390,height:844});
    await page.locator('#export-btn').click();
    await page.locator('#public-cv-download:enabled').waitFor();
    console.log(await page.locator('#public-cv-status').textContent());
    const download = page.waitForEvent('download');
    await page.locator('#public-cv-download').click();
    await (await download).saveAs('test-results/landing-cv.pdf');
    await page.keyboard.press('Escape');
    await page.locator('#public-cv-dialog').waitFor({state:'detached'});
    await page.goto(root+'#projects',{waitUntil:'commit'});
    await page.waitForURL('**/portfolio.html#projects');
    await page.waitForFunction(()=>window._portfolioData?.projects);
    await page.waitForFunction(()=>Math.abs(document.querySelector('#projects').getBoundingClientRect().top)<180,null,{timeout:8000});
    await page.getByRole('link',{name:'Home',exact:true}).click();
    await view.waitFor();
    const noJs=await browser.newPage({javaScriptEnabled:false,reducedMotion:"reduce"});
    await noJs.goto(root);
    await noJs.getByRole('link',{name:'View Portfolio'}).click();
    await noJs.waitForURL('**/portfolio.html',{waitUntil:'domcontentloaded'});
    assert.deepEqual(errors,[]);
    console.log('Landing: responsive layout, motion preferences, keyboard, Back, CV, deep link, Home and no-JS navigation passed.');
  } finally {await browser.close();}
})().catch(error=>{console.error(error);process.exit(1)});
