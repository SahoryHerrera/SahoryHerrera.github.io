// Auditoría de accesibilidad con axe-core (WCAG 2 A/AA). Requiere el servidor local en marcha.

const puppeteer = require('puppeteer-core');
const CHROME = process.env.CHROME_PATH || (process.platform === 'win32' ? 'C:/Program Files/Google/Chrome/Application/chrome.exe' : '/usr/bin/google-chrome');
const axeSrc = require('fs').readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8');
let total = 0;
(async () => {
  const browser = await puppeteer.launch({ executablePath: CHROME, headless: 'new' });
  for (const [path, theme, lang] of [['/', 'dark', 'es'], ['/', 'light', 'en'], ['/projects/docintegrity.html', 'dark', 'en'], ['/projects/docintegrity.html', 'light', 'es'], ['/nope', 'dark', 'es']]) {
    const page = await browser.newPage();
    await page.setViewport({ width: 1280, height: 900 });
    await page.evaluateOnNewDocument((t, l) => { localStorage.setItem('theme', t); localStorage.setItem('lang', l); }, theme, lang);
    await page.goto((process.env.BASE_URL || 'http://localhost:5280') + path, { waitUntil: 'networkidle0' });
    await new Promise((r) => setTimeout(r, 2000)); // pantalla de carga
    await page.evaluate(() => document.querySelectorAll('.reveal,.w').forEach((e) => e.classList.add('in')));
    await new Promise((r) => setTimeout(r, 800));
    await page.evaluate(axeSrc);
    const res = await page.evaluate(async () => (await axe.run(document, { runOnly: ['wcag2a', 'wcag2aa', 'best-practice'] })).violations.map(v => ({ id: v.id, impact: v.impact, n: v.nodes.length, sample: v.nodes.slice(0, 3).map(n => n.target.join(' ') + ' :: ' + (n.failureSummary || '').split('\n')[1]) })));
    console.log(`\n## ${path} ${theme} ${lang}: ${res.length} violations`);
    total += res.length;
    res.forEach(v => console.log(`- [${v.impact}] ${v.id} (${v.n})\n   ${v.sample.join('\n   ')}`));
    await page.close();
  }
  await browser.close();
  process.exit(total ? 1 : 0);
})();
