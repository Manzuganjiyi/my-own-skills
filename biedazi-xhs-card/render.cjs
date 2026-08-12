// 通过 NODE_PATH 解析 playwright（运行前设置：NODE_PATH=.../node/workspace/node_modules）
const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');

(async () => {
  // 相对路径：脚本所在目录即项目根，复制到其他设备/路径也能直接用
  const html = path.join(__dirname, 'index.html');
  const outDir = path.join(__dirname, 'output');
  fs.mkdirSync(outDir, { recursive: true });

  const browser = await chromium.launch();
  const page = await browser.newPage({
    viewport: { width: 1200, height: 1600 },
    deviceScaleFactor: 2,
  });
  await page.goto('file://' + html, { waitUntil: 'networkidle' });
  // 等 Web 字体加载完
  await page.evaluate(async () => {
    if (document.fonts && document.fonts.ready) { try { await document.fonts.ready; } catch (e) {} }
  });
  await page.waitForTimeout(1200);

  const sels = ['#xhs-01','#xhs-02','#xhs-03','#xhs-04','#xhs-05','#xhs-06'];
  for (const sel of sels) {
    const el = await page.$(sel);
    if (!el) { console.log('MISSING', sel); continue; }
    const name = sel.replace('#','') + '.png';
    await el.screenshot({ path: path.join(outDir, name) });
    console.log('saved', name);
  }
  await browser.close();
  console.log('DONE');
})().catch(e => { console.error('ERR', e); process.exit(1); });
