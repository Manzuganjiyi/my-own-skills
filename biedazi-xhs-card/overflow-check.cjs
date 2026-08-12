const { chromium } = require('playwright');
const path = require('path');

const file = process.argv[2] || 'index.html';
const url = 'file://' + path.resolve(file);

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1280, height: 1600 } });
  await page.goto(url, { waitUntil: 'load' });
  try { await page.evaluate(() => document.fonts.ready); } catch (e) {}

  const report = await page.evaluate(() => {
    const W = 1080, H = 1440;
    const PAD_R = 88, PAD_B = 96;
    const FOOTER_TOP = H - 56 - 50; // issue-strip approx top
    const out = [];
    document.querySelectorAll('.poster.xhs').forEach(p => {
      const pr = p.getBoundingClientRect();
      let maxBottom = 0, maxRight = 0, minLeft = W;
      p.querySelectorAll('.content *').forEach(el => {
        const r = el.getBoundingClientRect();
        const top = r.top - pr.top;
        const bottom = r.bottom - pr.top;
        const left = r.left - pr.left;
        const right = r.right - pr.left;
        if (bottom > maxBottom) maxBottom = bottom;
        if (right > maxRight) maxRight = right;
        if (left < minLeft) minLeft = left;
      });
      // distance from poster bottom
      const overFooter = maxBottom - FOOTER_TOP;
      const clipBottom = maxBottom - H;
      const rightOver = maxRight - (W - PAD_R);
      const leftOver = PAD_R - minLeft; // negative if inside
      out.push({
        id: p.id,
        maxBottom: Math.round(maxBottom),
        overFooter: Math.round(overFooter),     // >0 means collides with footer
        clipBottom: Math.round(clipBottom),     // >0 means clipped by poster
        maxRight: Math.round(maxRight),
        rightOver: Math.round(rightOver),       // >0 means past right padding
        minLeft: Math.round(minLeft),
        leftOver: Math.round(leftOver),
        bad: (overFooter > 0 || clipBottom > 0 || rightOver > 0 || leftOver > 0)
      });
    });
    return out;
  });

  console.log(JSON.stringify(report, null, 2));
  await browser.close();
})();
