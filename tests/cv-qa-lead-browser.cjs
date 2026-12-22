const {chromium} = require('playwright');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const mock = fs.readFileSync('tests/browser-regression.cjs', 'utf8').match(/const mock=`([\s\S]*?)`;/)[1];

(async () => {
  const browser = await chromium.launch({channel: 'msedge', headless: true});
  try {
    const page = await browser.newPage({viewport: {width: 1440, height: 1000}, acceptDownloads: true});
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    page.on('dialog', dialog => dialog.accept());
    await page.route('**/js/firebase-config.js*', route =>
      route.fulfill({contentType: 'application/javascript', body: mock}));
    await page.goto(process.env.PORTFOLIO_TEST_URL || 'http://127.0.0.1:5173/portfolio.html', {waitUntil: 'domcontentloaded'});
    await page.waitForFunction(() => window._portfolioData);
    await page.evaluate(() => {
      Object.assign(window.__docs.header, {name: 'Phat Tran', title: 'Senior Quality Assurance Engineer'});
      window.__docs.experience.jobs[0].role = 'Quality Assurance Engineer';
    });
    const click = selector => page.locator(selector).evaluate(element => element.click());
    const ready = () => page.waitForFunction(() => document.getElementById('am-cv-dl')?.disabled === false);
    await click('#admin-login-trigger');
    await page.locator('#admin-pw-input').fill('test');
    await click('#admin-pw-submit');
    await page.waitForSelector('#admin-workspace:not([hidden])');
    await click('[data-ws-nav="cv"]');
    await page.waitForFunction(() => /^\d+ pages?$/.test(document.getElementById('am-cv-page-count')?.textContent || ''));
    const official = await page.evaluate(() => JSON.stringify(window.__officialCv || window.__docs.cv || null));
    const writes = await page.evaluate(() => [...window.__writes]);
    const cases = [
      {focus:'lead', jd:'Lead QA delivery, track ETA, manage release readiness, coach engineers, and oversee API automation, performance, and security.',
        evidence:[/more than 10 QA engineers/i, /one-on-one/i, /report progress and release risks to management/i, /15 products and projects/i, /ETA tracking/i, /deployment planning/i, /monthly training/i, /AI-Assisted QA Workflow/i, /CRM System/i]},
      {focus:'automation', jd:'Build API regression suites with Postman CLI and Newman, run them in CI/CD, and report results.',
        evidence:[/Postman CLI/i, /Newman/i, /regression reports/i, /GitHub Actions/i, /API Automation & AI Reporting/i, /Communication Hub/i]},
      {focus:'validation', jd:'Validate load and stress behaviour using JMeter, test web security with OWASP ZAP, and report vulnerabilities.',
        evidence:[/JMeter/i, /load and stress/i, /200,000\+ records/i, /OWASP ZAP/i, /security vulnerabilities/i, /CRM System/i]},
    ];
    fs.mkdirSync('test-results/cv-qa-lead', {recursive: true});
    for (const sample of cases) {
      const start = Date.now();
      await click('[data-cv-tab="ai"]');
      await page.locator('#am-cv-job').fill(sample.jd);
      await click('[data-cv-tab="format"]');
      await page.locator('#am-cv-lead-focus').selectOption(sample.focus);
      await click('#am-cv-lead-preset');
      await ready();
      assert.equal(await page.locator('#am-cv-page-count').textContent(), '2 pages');
      const extracted = await page.locator('#am-cv-text-preview').textContent();
      assert.match(extracted, /Company tenure: Aug 2021 - Present/i);
      assert.doesNotMatch(extracted, /Mentored 5|documentationation|LinkedIn|GitHub \/ Portfolio/i);
      if (sample.focus === 'lead') {
        const text = extracted.replace(/\s+/g,' ');
        for (const evidence of [/Promotion Claim Automation/, /50,000\+ concurrent users/, /12 security vulnerabilities/, /more than 60%/, /requirements review and test planning/]) assert.match(text, evidence);
      }
      for (const pattern of sample.evidence) assert.match(extracted.replace(/\s+/g, ' '), pattern);
      const download = page.waitForEvent('download');
      await click('#am-cv-dl');
      const file = await download;
      assert.match(file.suggestedFilename(), /Quality_Assurance_Lead(?:_API_Automation|_Performance_and_Security)?\.pdf$/);
      await file.saveAs(path.resolve('test-results/cv-qa-lead', `${sample.focus}-studio.pdf`));
      assert.equal(await page.evaluate(() => JSON.stringify(window.__officialCv || window.__docs.cv || null)), official);
      assert.deepEqual(await page.evaluate(() => window.__writes), writes);
      console.log(`${sample.focus}: draft downloaded in ${Date.now() - start} ms with ${sample.evidence.length}/${sample.evidence.length} evidence checks and no wording edits`);
    }
    await page.locator('#am-cv-limit').selectOption('1');
    await page.waitForFunction(() => document.getElementById('am-cv-preview-state')?.textContent === 'NEEDS SHORTENING');
    await page.waitForSelector('#am-cv-pdf-preview canvas');
    assert.match(await page.locator('#am-cv-preview-message').textContent(), /Extra content starts on page 2/);
    assert.equal(await page.locator('#am-cv-dl').isDisabled(), true);
    assert.equal(await page.locator('#am-cv-publish').isDisabled(), true);
    await click('[data-cv-tab="content"]');
    await page.locator('[data-cv-key="summary"]').fill('CUSTOM QA SUMMARY');
    await page.evaluate(() => {window.__docs.summary.overview = 'New source summary from portfolio.';});
    await click('#am-cv-refresh-source');
    const summary = page.locator('.am-cv-field').filter({has:page.locator('[data-cv-key="summary"]')});
    await summary.getByText('Compare previous CV with source').waitFor();
    assert.equal(await summary.locator('[data-cv-key="summary"]').textContent(),'CUSTOM QA SUMMARY');
    await summary.getByText('Compare previous CV with source').click();
    assert.match(await summary.textContent(),/New source summary from portfolio/);
    await summary.getByRole('button',{name:'Restore source text'}).click();
    assert.equal(await summary.locator('[data-cv-key="summary"]').textContent(),'New source summary from portfolio.');
    const crm = page.locator('.cv-content-group').filter({hasText:'CRM System'});
    await crm.getByRole('button',{name:'Exclude group'}).click();
    assert.equal(await crm.getByRole('button',{name:'Include group'}).count(),1);
    await click('#am-cv-undo');
    assert.equal(await crm.getByRole('button',{name:'Exclude group'}).count(),1);
    await page.waitForFunction(() => document.getElementById('am-cv-preview-state')?.textContent === 'NEEDS SHORTENING');
    await summary.getByRole('button',{name:'View in PDF'}).click();
    assert.equal(await page.locator('#am-cv-overlay').getAttribute('data-step'),'format');
    await click('[data-cv-tab="content"]');
    await click('#am-cv-reset');
    await page.waitForFunction(() => document.getElementById('am-cv-draft-status')?.textContent.includes('reset to current portfolio'));
    await click('[data-cv-tab="format"]');
    await page.locator('#am-cv-suggest-fit').waitFor({state:'visible'});
    await click('#am-cv-suggest-fit');
    await page.locator('#am-cv-dismiss-fit').waitFor({state:'visible'});
    assert.match(await page.locator('#am-cv-fit').textContent(),/Source field:/);
    assert.equal(await page.locator('#am-cv-publish').isDisabled(), true);
    await click('#am-cv-dismiss-fit');
    await page.locator('#am-cv-suggest-fit').waitFor({state:'visible'});
    await page.setViewportSize({width:390,height:844});
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth),false);
    assert.deepEqual(errors, []);
    console.log('QA Lead Studio: presets, private downloads, overflow, source comparison, grouped edits, Undo and mobile passed.');
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error); process.exit(1); });
