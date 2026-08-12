const { chromium } = require('playwright');
const path = require('path');

(async () => {
  const file = 'montage.html';
  const url = 'file://' + path.resolve(file);
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 2200, height: 4400 }, deviceScaleFactor: 1 });
  await page.goto(url, { waitUntil: 'load' });
  const grid = await page.$('.grid');
  await grid.screenshot({ path: 'output/_montage.png', fullPage: false });
  console.log('saved output/_montage.png');
  await browser.close();
})();
