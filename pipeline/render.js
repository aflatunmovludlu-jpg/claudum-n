// node render.js <scenes.js> <words.json> video <out.mp4>
// node render.js <scenes.js> <words.json> stills <prefix> t1 t2 ...
const { chromium } = require('playwright');
const { spawn } = require('child_process');
const fs = require('fs'); const path = require('path');
const [,, scenesFile, wordsFile, mode, out, ...times] = process.argv;
const P = __dirname;
(async () => {
  const html = fs.readFileSync(path.join(P, 'page.html'), 'utf8').replace('PARTFILE', 'file://' + path.resolve(scenesFile));
  const pagePath = path.join(P, `_page_${process.pid}.html`); fs.writeFileSync(pagePath, html);
  const words = JSON.parse(fs.readFileSync(wordsFile, 'utf8'));
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
  await page.goto('file://' + pagePath);
  await page.evaluate(w => { setupVideo(Object.assign({ words: w }, window.PART || {})); window.PART = window.__cfg; }, words);
  await page.evaluate(() => document.fonts.ready);
  if (mode === 'stills') {
    for (const t of times) { await page.evaluate(t => renderAt(t), +t); await page.screenshot({ path: `${out}_${t}.jpg`, type: 'jpeg', quality: 80 }); }
  } else {
    const dur = await page.evaluate(() => window.PART.duration); const fps = 30; const N = Math.round(dur * fps);
    const ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'image2pipe', '-framerate', String(fps), '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p', out], { stdio: ['pipe', 'inherit', 'inherit'] });
    for (let i = 0; i < N; i++) {
      await page.evaluate(t => renderAt(t), i / fps);
      const buf = await page.screenshot({ type: 'jpeg', quality: 92 });
      if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
      if (i % 300 === 0) console.log(i, '/', N);
    }
    ff.stdin.end(); await new Promise(r => ff.on('close', r));
  }
  fs.unlinkSync(pagePath); await browser.close();
})();
