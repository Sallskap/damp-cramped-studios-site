import { chromium } from 'playwright';
import { mkdir } from 'node:fs/promises';
import { spawn } from 'node:child_process';

const baseURL = process.env.VISUAL_CHECK_URL || 'http://127.0.0.1:4173';
const outputDir = process.env.VISUAL_CHECK_OUTPUT || 'visual-report';
await mkdir(outputDir, { recursive: true });

const server = spawn('npm', ['run', 'preview', '--', '--host', '127.0.0.1', '--port', '4173', '--strictPort'], {
  stdio: 'ignore',
  shell: process.platform === 'win32'
});

const report = { url: baseURL, checkedAt: new Date().toISOString(), pages: [], failures: [] };
let browser;
try {
  let ready = false;
  for (let attempt = 0; attempt < 40; attempt++) {
    try {
      const response = await fetch(baseURL);
      if (response.ok) { ready = true; break; }
    } catch {}
    await new Promise(resolve => setTimeout(resolve, 500));
  }
  if (!ready) throw new Error('Vite preview did not become ready at ' + baseURL);

  browser = await chromium.launch({ headless: true });
  for (const viewport of [
    { name: 'desktop', width: 1440, height: 1000 },
    { name: 'tablet', width: 820, height: 1180 },
    { name: 'mobile', width: 390, height: 844 }
  ]) {
    const page = await browser.newPage({ viewport: { width: viewport.width, height: viewport.height }, deviceScaleFactor: 1 });
    const errors = [];
    page.on('pageerror', error => errors.push('JavaScript: ' + error.message));
    page.on('console', message => { if (message.type() === 'error') errors.push('Console: ' + message.text()); });
    const response = await page.goto(baseURL, { waitUntil: 'networkidle', timeout: 60000 });
    // Scroll through the document to trigger IntersectionObserver-based reveals and lazy loading.
    await page.evaluate(async () => {
      const pause = ms => new Promise(resolve => setTimeout(resolve, ms));
      const step = Math.max(300, Math.floor(window.innerHeight * 0.7));
      for (let y = 0; y < document.documentElement.scrollHeight; y += step) {
        window.scrollTo(0, y);
        await pause(120);
      }
      window.scrollTo(0, 0);
      await pause(500);
    });
    await page.screenshot({ path: `${outputDir}/${viewport.name}.png`, fullPage: true, animations: 'disabled' });
    const pageData = await page.evaluate(() => ({
      title: document.title,
      pageWidth: document.documentElement.scrollWidth,
      viewportWidth: window.innerWidth,
      height: document.documentElement.scrollHeight,
      brokenImages: [...document.images].filter(image => !image.complete || image.naturalWidth === 0).map(image => image.getAttribute('src') || image.currentSrc),
      sections: [...document.querySelectorAll('main section[id], section[id]')].map(section => section.id)
    }));
    const issues = [...errors];
    if (!response?.ok()) issues.push('HTTP status: ' + response?.status());
    if (pageData.pageWidth > pageData.viewportWidth + 1) issues.push('Horizontal overflow: page is wider than viewport');
    if (pageData.brokenImages.length) issues.push('Broken images: ' + pageData.brokenImages.join(', '));
    report.pages.push({ viewport: viewport.name, ...pageData, issues });
    report.failures.push(...issues.map(issue => viewport.name + ': ' + issue));
    await page.close();
  }
} catch (error) {
  report.failures.push(error.stack || error.message);
} finally {
  if (browser) await browser.close();
  server.kill();
}
await (await import('node:fs/promises')).writeFile(`${outputDir}/report.json`, JSON.stringify(report, null, 2));
console.log(JSON.stringify(report, null, 2));
if (report.failures.length) process.exitCode = 1;
