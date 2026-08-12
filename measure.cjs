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
    const CONTENT_W = 1080 - 88 - 88; // 904
    const SAFE = 880;
    const out = [];
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');

    function measure(seg, font) {
      ctx.font = font;
      // approximate letter-spacing by adding it between chars
      return ctx.measureText(seg).width;
    }

    function fontStr(el) {
      const cs = getComputedStyle(el);
      return `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
    }

    const sels = ['.poster.xhs .h-display', '.poster.xhs .h-xl'];
    sels.forEach(sel => {
      document.querySelectorAll(sel).forEach(el => {
        const id = el.closest('.poster').id;
        const cs = getComputedStyle(el);
        const ls = parseFloat(cs.letterSpacing) || 0;
        const fstr = fontStr(el);
        // split into lines by <br> and explicit newlines
        const lines = [];
        el.childNodes.forEach(n => {
          if (n.nodeType === 3) {
            n.textContent.split('\n').forEach(t => { if (t.trim()) lines.push(t.trim()); });
          } else if (n.nodeName === 'BR') {
            // marker: handled by segmenting text before/after
          } else {
            if (n.textContent.trim()) lines.push(n.textContent.trim());
          }
        });
        // Better: rebuild segments honoring <br> by walking with a buffer
        // (childNodes already give text before/after br as separate text nodes)
        const segs = [];
        el.childNodes.forEach(n => {
          if (n.nodeType === 3) {
            const parts = n.textContent.split('\n');
            parts.forEach(p => { if (p.trim()) segs.push(p.trim()); });
          } else if (n.nodeName !== 'BR') {
            if (n.textContent.trim()) segs.push(n.textContent.trim());
          }
        });

        const widths = segs.map(s => {
          const base = measure(s, fstr);
          // add letter-spacing across chars
          const lsTotal = ls * Math.max(0, s.length - 1);
          return Math.round(base + lsTotal);
        });
        const max = Math.max(...widths, 0);
        out.push({ id, sel, fontSize: cs.fontSize, lines: segs, widths, contentW: CONTENT_W, max, overflow: max > SAFE });
      });
    });
    return out;
  });

  console.log(JSON.stringify(report, null, 2));
  await browser.close();
})();
