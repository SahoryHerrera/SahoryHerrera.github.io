// Pruebas de interacción en Chrome real. Requiere: npm install && npm run serve (en otra terminal).

const puppeteer = require('puppeteer-core');
const CHROME = process.env.CHROME_PATH || (process.platform === 'win32' ? 'C:/Program Files/Google/Chrome/Application/chrome.exe' : '/usr/bin/google-chrome');
const B = process.env.BASE_URL || 'http://localhost:5280';
let fails = 0;
const ok = (name, cond, extra = '') => { console.log(`${cond ? '✓' : '✗'} ${name}${extra ? ' — ' + extra : ''}`); if (!cond) fails++; };
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
(async () => {
  const browser = await puppeteer.launch({ executablePath: CHROME, headless: 'new' });
  const page = await browser.newPage();
  const errors = []; page.on('pageerror', (e) => errors.push(e.message)); page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  await page.setViewport({ width: 1280, height: 900 });
  await page.evaluateOnNewDocument(() => { localStorage.clear(); });
  await page.goto(B + '/?lang=es', { waitUntil: 'networkidle0' });
  const count = () => page.$$eval('#projectGrid .card', (c) => c.length);
  const status = () => page.$eval('#explorerStatus', (e) => e.textContent);
  const total = await count();
  ok('shows a 9-project preview without filters', total === 9, `${total}`);
  ok('status reports all 31 projects', (await status()).includes('31'));
  await page.click('#moreProjects'); await wait(150);
  ok('"see all" expands to 31 projects', (await count()) === 31 && await page.$eval('#moreProjects', (b) => b.getAttribute('aria-expanded') === 'true'));
  await page.click('#moreProjects'); await wait(1200); // espera el desplazamiento suave de vuelta al explorador
  ok('"show less" collapses back to 9', (await count()) === 9);
  ok('certifications preview shows 8', (await page.$$eval('#certList li', (x) => x.length)) === 8);
  await page.click('#moreCerts'); await wait(100);
  ok('"see all" certifications shows 21', (await page.$$eval('#certList li', (x) => x.length)) === 21);
  ok('name and photo in hero', await page.$eval('#hero-title', (h) => h.textContent.includes('Sahory')) && await page.$eval('.portrait-arch img', (i) => i.complete && i.naturalWidth > 0));
  ok('six services rendered', (await page.$$eval('.service', (x) => x.length)) === 6);
  ok('four featured projects', (await page.$$eval('.feature', (x) => x.length)) === 4);
  ok('work timeline includes Grupo Más Limpio', (await page.$eval('#timeline', (e) => e.textContent)).includes('Grupo Más Limpio'));
  ok('leadership separated (Mujer Digital)', (await page.$eval('#leadership', (e) => e.textContent)).includes('Mujer Digital') && !(await page.$eval('#timeline', (e) => e.textContent)).includes('Mujer Digital'));
  await page.click('.service [data-open="crm-mas-limpio"]'); await wait(300);
  ok('service proof opens project modal', await page.$eval('#projectModal', (d) => d.open && d.textContent.includes('Grupo Más Limpio')));
  await page.keyboard.press('Escape'); await wait(200);

  await page.keyboard.press('/');
  ok('"/" focuses search', await page.evaluate(() => document.activeElement.id === 'search'));
  await page.keyboard.type('mongodb'); await wait(300);
  ok('search filters (mongodb)', (await count()) === 2, await status());
  ok('URL keeps ?q', page.url().includes('q=mongodb'));
  await page.click('#clearFilters'); await wait(100);
  ok('clear filters', (await count()) === total);

  await page.click('[data-cat="blockchain"]'); await wait(100);
  ok('category filter (blockchain)', (await count()) === 3, await status());
  ok('filter aria-pressed', await page.$eval('[data-cat="blockchain"]', (b) => b.getAttribute('aria-pressed') === 'true'));
  await page.click('[data-cat="all"]');

  await page.click('[data-skill="PostgreSQL"]'); await wait(200);
  ok('skill chip filters explorer', (await page.$eval('#search', (e) => e.value)) === 'PostgreSQL' && (await count()) === 1);
  await page.click('#clearFilters');

  // Modal por teclado
  await page.focus('[data-open="docintegrity"]'); await page.keyboard.press('Enter'); await wait(400);
  ok('Enter opens modal', await page.$eval('#projectModal', (d) => d.open));
  ok('focus moves to close button', await page.evaluate(() => document.activeElement.classList.contains('modal-close')));
  ok('deep link hash set', page.url().endsWith('#p/docintegrity'));
  const src1 = await page.$eval('#modalContent .stage img', (i) => i.getAttribute('src'));
  await page.keyboard.press('ArrowRight'); await wait(100);
  const src2 = await page.$eval('#modalContent .stage img', (i) => i.getAttribute('src'));
  ok('ArrowRight changes gallery image', src1 !== src2, `${src1} → ${src2}`);
  await page.keyboard.press('Escape'); await wait(300);
  ok('Escape closes modal', !(await page.$eval('#projectModal', (d) => d.open)));
  ok('focus returns to card', await page.evaluate(() => document.activeElement.dataset.open === 'docintegrity'));
  ok('hash cleared on close', !page.url().includes('#p/'));

  // Idioma
  await page.click('#langToggle'); await wait(200);
  ok('lang toggle → en', await page.evaluate(() => document.documentElement.lang === 'en'));
  ok('hero translated', (await page.$eval('[data-i18n="hero.role"]', (e) => e.textContent)) === 'Backend & Full Stack Developer');
  ok('services translated', (await page.$eval('#servicesList', (e) => e.textContent)).includes('Process automation'));
  ok('cards translated', (await page.$eval('#explorerStatus', (e) => e.textContent)).includes('projects'));
  ok('timeline translated', (await page.$eval('#timeline', (e) => e.textContent)).includes('.NET Development Intern'));
  ok('lang persisted', await page.evaluate(() => localStorage.getItem('lang') === 'en'));

  // Tema
  const before = await page.evaluate(() => document.documentElement.dataset.theme);
  await page.click('#themeToggle');
  const after = await page.evaluate(() => document.documentElement.dataset.theme);
  ok('theme toggles', before !== after, `${before} → ${after}`);

  // Laboratorio
  await page.click('#labInput', { clickCount: 3 }); await page.keyboard.type('Sahory Cana'); await wait(200);
  const diff = await page.$eval('#labDiff', (e) => e.textContent);
  ok('lab shows bit distance', /\d+ of 256 bits changed/.test(diff), diff);
  const hash = await page.$eval('#labHash', (e) => e.textContent.replace(/\s/g, ''));
  const expected = require('crypto').createHash('sha256').update(await page.$eval('#labInput', (e) => e.value)).digest('hex');
  ok('lab hash correct', hash === expected);

  // Enlaces profundos
  await page.goto(B + '/?cat=ai', { waitUntil: 'networkidle0' });
  ok('?cat=ai deep link', (await count()) === 4, await status());
  await page.goto(B + '/?lang=es#p/fun-in-a-click', { waitUntil: 'networkidle0' }); await wait(300);
  ok('offline project keeps description and shows note', await page.$eval('#projectModal', (d) => d.open && d.textContent.includes('temporalmente fuera de línea') && !d.querySelector('a[href*="funinaclick"]')));
  await page.goto(B + '/#p/wonderstay', { waitUntil: 'networkidle0' }); await wait(300);
  ok('#p/<id> opens project', await page.$eval('#projectModal', (d) => d.open && d.textContent.includes('WonderStay')));
  await page.goto(B + '/portfolio.html', { waitUntil: 'networkidle0' });
  ok('legacy portfolio.html redirects', page.url().endsWith('/index.html#work') || page.url().endsWith('/#work'), page.url());
  const pageHash = await page.$eval('#pageHash', (e) => e.textContent);
  ok('footer page fingerprint', /^[0-9a-f]{16}…$/.test(pageHash), pageHash);

  // Móvil
  await page.setViewport({ width: 375, height: 760 });
  await page.goto(B + '/', { waitUntil: 'networkidle0' });
  await page.click('#menuToggle'); await wait(300);
  ok('mobile menu opens', await page.$eval('#nav', (n) => n.classList.contains('open') && getComputedStyle(n).visibility === 'visible'));
  await page.keyboard.press('Escape'); await wait(300);
  ok('Escape closes mobile menu', !(await page.$eval('#nav', (n) => n.classList.contains('open'))));
  ok('no horizontal overflow on mobile', await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  for (const path of ['/projects/docintegrity.html', '/nope']) {
    await page.goto(B + path, { waitUntil: 'networkidle0' });
    ok(`no horizontal overflow on mobile: ${path}`, await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  }

  const real = errors.filter((e) => !e.includes('status of 404')); // /nope devuelve 404 a propósito
  ok('no JS errors', real.length === 0, real.join(' | '));
  await browser.close();
  console.log(fails ? `\n${fails} failed` : '\nall passed');
  process.exit(fails ? 1 : 0);
})();
