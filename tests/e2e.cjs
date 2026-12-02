// Pruebas de interacción en Chrome real. Requiere: npm install && npm run serve (en otra terminal).

const puppeteer = require('puppeteer-core');
const { createHash } = require('crypto');
const CHROME = process.env.CHROME_PATH || (process.platform === 'win32' ? 'C:/Program Files/Google/Chrome/Application/chrome.exe' : '/usr/bin/google-chrome');
const B = process.env.BASE_URL || 'http://localhost:5280';
let fails = 0;
const ok = (name, cond, extra = '') => { console.log(`${cond ? '✓' : '✗'} ${name}${extra ? ' — ' + extra : ''}`); if (!cond) fails++; };
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

(async () => {
  const browser = await puppeteer.launch({ executablePath: CHROME, headless: 'new' });
  const page = await browser.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  await page.setViewport({ width: 1280, height: 900 });
  // Limpia el almacenamiento solo en la primera carga, para poder comprobar que las preferencias se recuerdan.
  await page.evaluateOnNewDocument(() => { try { if (!sessionStorage.getItem('e2e')) { localStorage.clear(); sessionStorage.setItem('e2e', '1'); } } catch {} });
  await page.goto(B + '/', { waitUntil: 'networkidle0' });
  await wait(2000);

  // Portada
  ok('loader finishes', await page.$eval('#loader', (l) => l.classList.contains('done')) && await page.$eval('body', (b) => b.classList.contains('loaded')));
  ok('name in hero', (await page.$eval('.hero-name', (h) => h.textContent.replace(/\s/g, ''))) === 'SahoryCano.');
  ok('photo loaded in blob', await page.$eval('.blob img', (i) => i.complete && i.naturalWidth > 0));
  ok('no template placeholders left', !(await page.evaluate(() => /Tu Nombre|tucorreo@|tu-usuario/.test(document.body.innerText))));

  // Experiencia
  const tabs = await page.$$eval('#xpTabs [role=tab]', (t) => t.map((x) => x.textContent));
  ok('5 experience tabs incl. Grupo Más Limpio and Mujer Digital', tabs.length === 5 && tabs.some((t) => t.includes('Grupo Más Limpio')) && tabs.some((t) => t.includes('Mujer Digital')));
  await page.focus('#xp-tab-0'); await page.keyboard.press('ArrowDown'); await wait(100);
  ok('arrow keys move between experience tabs', await page.$eval('#xp-tab-1', (b) => b.getAttribute('aria-selected') === 'true' && document.activeElement === b));
  ok('panel follows the selected tab', (await page.$eval('.xp-panel.on', (p) => p.textContent)).includes('I Printy Fun'));

  // Proyectos
  ok('8 featured projects + "see more" card', (await page.$$eval('#hTrack .project', (x) => x.length)) === 9);
  ok('featured screenshots load', await page.$$eval('#hTrack img', (imgs) => imgs.length >= 4 && imgs.every((i) => i.loading === 'eager')));
  const cards = () => page.$$eval('#allGrid .project', (x) => x.length);
  ok('archive shows 9 projects by default', (await cards()) === 9);
  await page.click('#moreProjects'); await wait(150);
  ok('"see all" shows the 31 projects', (await cards()) === 31 && await page.$eval('#moreProjects', (b) => b.getAttribute('aria-expanded') === 'true'));
  await page.click('#filters [data-cat="blockchain"]'); await wait(150);
  ok('blockchain filter shows 3', (await cards()) === 3 && await page.$eval('#filters [data-cat="blockchain"]', (b) => b.getAttribute('aria-pressed') === 'true'));
  await page.click('#filters [data-cat="automation"]'); await wait(150);
  ok('automation filter includes the CRM', (await page.$eval('#allGrid', (g) => g.textContent)).includes('Grupo Más Limpio'));
  await page.click('#filters [data-cat="all"]'); await wait(150);
  ok('offline project keeps its note', (await page.$eval('#allGrid', (g) => g.textContent)).includes('temporalmente fuera de línea'));

  // Habilidades y certificaciones
  ok('6 skill rings with real counts', (await page.$$eval('#rings .ring', (r) => r.map((x) => +x.dataset.n))).every((n) => n > 0));
  ok('6 certifications by default', (await page.$$eval('#certs .cert', (x) => x.length)) === 6);
  await page.click('#moreCerts'); await wait(100);
  ok('"see all" shows 21 certifications', (await page.$$eval('#certs .cert', (x) => x.length)) === 21);

  // Terminal
  await page.evaluate(() => document.getElementById('terminal').scrollIntoView()); await wait(3500);
  await page.$eval('#termInput', (i) => { i.value = 'huella abc'; });
  await page.$eval('#termForm', (f) => f.requestSubmit());
  await wait(200);
  const expected = createHash('sha256').update('abc').digest('hex');
  ok('terminal "huella" prints the real SHA-256', (await page.$eval('#termBody', (b) => b.textContent.replace(/\s/g, ''))).includes(expected));
  await page.$eval('#termInput', (i) => { i.value = 'experiencia'; });
  await page.$eval('#termForm', (f) => f.requestSubmit()); await wait(150);
  ok('terminal "experiencia" lists REMAC', (await page.$eval('#termBody', (b) => b.textContent)).includes('REMAC'));

  // Acento
  await page.click('.accent-toggle [data-set="cian"]');
  ok('accent toggle switches and persists', await page.evaluate(() => document.documentElement.dataset.accent === 'cian' && localStorage.getItem('accent') === 'cian'));

  // Contacto: el formulario arma un mailto con los datos (el cliente de correo no existe en Chrome headless)
  await page.type('#nombre', 'Prueba'); await page.type('#email', 'prueba@example.com'); await page.type('#mensaje', 'Hola Sahory');
  await page.$eval('#contactForm', (f) => f.requestSubmit()); await wait(200);
  const mailto = await page.$eval('#contactForm', (f) => f.dataset.mailto || '');
  ok('contact form prepares a mailto to Sahory with the message', mailto.startsWith('mailto:sahoryherrera2233@gmail.com?subject=') && decodeURIComponent(mailto).includes('Hola Sahory'), mailto.slice(0, 70));
  ok('clock shows Tegucigalpa time', /\d{1,2}:\d{2}.*GMT−6/.test(await page.$eval('#clock', (c) => c.textContent)));

  // Idioma: el botón cambia a inglés, recuerda la elección y no repite la pantalla de carga
  await page.evaluate(() => scrollTo(0, 0)); await wait(800); // la barra se oculta al bajar
  ok('page starts in Spanish', await page.evaluate(() => document.documentElement.lang === 'es') && (await page.$eval('#langToggle', (b) => b.textContent)) === 'EN');
  await Promise.all([page.waitForNavigation({ waitUntil: 'networkidle0' }), page.click('#langToggle')]);
  await wait(400);
  ok('language toggle switches to English', await page.evaluate(() => document.documentElement.lang === 'en' && localStorage.getItem('lang') === 'en') && page.url().includes('lang=en'));
  ok('loader skipped after switching language', await page.$eval('#loader', (l) => l.classList.contains('done')));
  ok('static text translated', (await page.$eval('.status', (s) => s.textContent)).includes('Open to backend') && (await page.$eval('#navLinks', (n) => n.textContent)).includes('Experience'));
  ok('headings translated before animation', (await page.$eval('#experiencia .section-title', (h) => h.textContent.replace(/\s+/g, ' ').trim())) === 'Where I’ve worked');
  ok('experience from data in English', (await page.$eval('.xp-panel.on', (p) => p.textContent)).includes('.NET Development Intern'));
  ok('filters and cards in English', (await page.$eval('#filters', (f) => f.textContent)).includes('Automation & Integration') && (await page.$eval('#allGrid', (g) => g.textContent)).includes('Case study'));
  ok('skill rings in English', (await page.$eval('#rings', (r) => r.textContent)).includes('projects'));
  await page.evaluate(() => document.getElementById('terminal').scrollIntoView()); await wait(300);
  await page.$eval('#termInput', (i) => { i.value = 'fingerprint abc'; });
  await page.$eval('#termForm', (f) => f.requestSubmit()); await wait(200);
  ok('English terminal command "fingerprint" works', (await page.$eval('#termBody', (b) => b.textContent.replace(/\s/g, ''))).includes(expected));
  ok('no Spanish UI words left in English mode', !(await page.evaluate(() => /Descargar|Contáctame|Habilidades|Trayectoria|Ver proyectos|Mostrar menos|Experiencia laboral/.test(document.body.innerText))));
  await page.evaluate(() => scrollTo(0, 0)); await wait(800);
  await Promise.all([page.waitForNavigation({ waitUntil: 'networkidle0' }), page.click('#langToggle')]);
  ok('toggle returns to Spanish', await page.evaluate(() => document.documentElement.lang === 'es' && localStorage.getItem('lang') === 'es'));

  // Otras páginas
  await page.goto(B + '/portfolio.html', { waitUntil: 'networkidle0' });
  ok('legacy portfolio.html redirects to the projects section', /\/(index\.html)?#proyectos$/.test(page.url()), page.url());
  for (const [old, anchor] of [['about', 'sobre-mi'], ['resume', 'experiencia'], ['contact', 'contacto']]) {
    await page.goto(`${B}/${old}.html`, { waitUntil: 'networkidle0' });
    ok(`legacy ${old}.html redirects to an existing section`, page.url().endsWith(`#${anchor}`) && await page.evaluate((a) => !!document.getElementById(a), anchor), page.url());
  }
  await page.goto(B + '/projects/docintegrity.html', { waitUntil: 'networkidle0' });
  ok('case study loads', (await page.$eval('h1', (h) => h.textContent)).includes('DocIntegrity'));
  ok('case study uses the template styles', await page.evaluate(() => !!document.querySelector('link[href$="portfolio.css"]') && getComputedStyle(document.querySelector('.cs-title')).fontFamily.includes('Space Grotesk')));
  ok('case study nav links point to existing homepage sections', await page.$$eval('#navLinks a', (as) => as.every((a) => /#(sobre-mi|experiencia|proyectos|habilidades|contacto)$/.test(a.getAttribute('href')))));
  await page.click('.shots [data-zoom]'); await wait(300);
  ok('case study gallery opens the enlarged screenshot', await page.$eval('#lightbox', (d) => d.open) && await page.$eval('#lightboxImg', (i) => i.getAttribute('src').endsWith('.webp')));
  await page.keyboard.press('Escape'); await wait(200);
  ok('case study follows the saved language (Spanish)', await page.evaluate(() => document.documentElement.lang === 'es' && getComputedStyle(document.querySelector('.lead[data-lang="en"]')).display === 'none'));
  await page.evaluate(() => scrollTo(0, 0)); await wait(500);
  await Promise.all([page.waitForNavigation({ waitUntil: 'networkidle0' }), page.click('#langToggle')]);
  ok('case study switches to English', await page.evaluate(() => document.documentElement.lang === 'en' && localStorage.getItem('lang') === 'en' && document.title.includes('Case study') && getComputedStyle(document.querySelector('.lead[data-lang="es"]')).display === 'none'));
  await page.click('.accent-toggle [data-set="rosa"]');
  ok('case study shares the accent setting', await page.evaluate(() => localStorage.getItem('accent') === 'rosa' && document.documentElement.dataset.accent === 'rosa'));
  await page.evaluate(() => localStorage.setItem('lang', 'es'));

  // Móvil
  await page.setViewport({ width: 375, height: 760 });
  await page.goto(B + '/', { waitUntil: 'networkidle0' }); await wait(2000);
  await page.click('#menuBtn'); await wait(400);
  ok('mobile menu opens', await page.$eval('#navLinks', (n) => n.classList.contains('open') && getComputedStyle(n).visibility === 'visible') && await page.$eval('#menuBtn', (b) => b.getAttribute('aria-expanded') === 'true'));
  await page.keyboard.press('Escape'); await wait(400);
  ok('Escape closes mobile menu', !(await page.$eval('#navLinks', (n) => n.classList.contains('open'))));
  for (const path of ['/', '/projects/docintegrity.html', '/nope']) {
    await page.goto(B + path, { waitUntil: 'networkidle0' });
    ok(`no horizontal overflow on mobile: ${path}`, await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  }

  const real = errors.filter((e) => !e.includes('status of 404')); // /nope devuelve 404 a propósito
  ok('no JS errors', real.length === 0, real.join(' | '));
  await browser.close();
  console.log(fails ? `\n${fails} failed` : '\nall passed');
  process.exit(fails ? 1 : 0);
})();
