/*
 * portfolio.js — comportamiento de la portada (basado en la plantilla elegida).
 * El contenido sale de data.js, la misma fuente que validan las pruebas.
 */
import { PROJECTS, CATEGORIES, EXPERIENCE, CERTIFICATIONS, LINKS, SKILL_EN } from './data.js';
import { detectLang, translateStatic, UI } from './portfolio-i18n.js';
import { sha256 } from './fingerprint.js';

/* =========================================================
   ✏️ DATOS DE LA PORTADA
   ========================================================= */
const LANG = detectLang();
const T = UI[LANG];
const ROLES = T.roles;
const FEATURED = ['docintegrity', 'iprintyfun', 'emotion-vit', 'crm-mas-limpio', 'sales-forecast', 'api-solicitudes', 'freezetech', 'wonderstay'];
const GRADIENTS = [
  'linear-gradient(135deg,#ff3d8b,#7a2cff)', 'linear-gradient(135deg,#0ea5e9,#22d3ee)', 'linear-gradient(135deg,#f97316,#facc15)',
  'linear-gradient(135deg,#10b981,#065f46)', 'linear-gradient(135deg,#6366f1,#a855f7)', 'linear-gradient(135deg,#ec4899,#f43f5e)',
];
/* Anillos: el número es la cantidad de proyectos y empleos de este portafolio donde se usó la tecnología. */
const SKILLS = [
  { nombre: 'C# · .NET', icono: 'devicon-csharp-plain colored', match: ['C#', '.NET', 'ASP.NET', 'ASP.NET Core'] },
  { nombre: 'SQL', icono: 'devicon-microsoftsqlserver-plain colored', match: ['SQL', 'SQL Server', 'PostgreSQL', 'MySQL', 'JDBC'] },
  { nombre: 'React', icono: 'devicon-react-original colored', match: ['React'] },
  { nombre: 'JavaScript', icono: 'devicon-javascript-plain colored', match: ['JavaScript'] },
  { nombre: 'Python', icono: 'devicon-python-plain colored', match: ['Python', 'PyTorch'] },
  { nombre: 'WordPress', icono: 'devicon-wordpress-plain', match: ['WordPress', 'WooCommerce'] },
];
const CERT_PREVIEW = 6;
const GRID_PREVIEW = 9;

/* =========================================================
   UTILIDADES
   ========================================================= */
const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = matchMedia('(pointer: fine)').matches;
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const pad = (n) => String(n).padStart(2, '0');
const tr = (v) => (v && typeof v === 'object' && !Array.isArray(v) ? v[LANG] ?? v.es : v);
const tag = (t) => (LANG === 'en' ? SKILL_EN[t] ?? t : t);
const byId = (id) => PROJECTS.find((p) => p.id === id);
function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(t._t); t._t = setTimeout(() => t.classList.remove('show'), 2600); }

function scramble(el, text) {
  const chars = '!<>-_\\/[]{}=+*^?#01';
  const q = [...text].map((ch, i) => ({ ch, end: Math.floor(i * 1.6 + Math.random() * 12) + 6 }));
  let f = 0; cancelAnimationFrame(el._raf);
  (function tick() {
    let out = '', done = 0;
    for (const o of q) {
      if (f >= o.end || o.ch === ' ') { out += esc(o.ch); done++; }
      else out += `<span class="dud">${esc(chars[Math.floor(Math.random() * chars.length)])}</span>`;
    }
    el.innerHTML = out;
    if (done < q.length) { f++; el._raf = requestAnimationFrame(tick); }
  })();
}

function wordsOf(el) {
  const parts = []; let prevSpace = true;
  el.childNodes.forEach((n) => {
    const isEm = n.nodeType === 1, txt = n.textContent;
    const glueFirst = !prevSpace && !/^\s/.test(txt);
    txt.split(/\s+/).filter(Boolean).forEach((w, i) => parts.push({ w, isEm, glue: i === 0 && glueFirst }));
    if (txt.length) prevSpace = /\s$/.test(txt);
  });
  return parts;
}
const joinParts = (parts, fn) => parts.map((p, i) => (i && !p.glue ? ' ' : '') + fn(p, i)).join('');

/* =========================================================
   IDIOMA
   ========================================================= */
document.documentElement.lang = LANG;
if (LANG === 'en') {
  translateStatic();
  document.title = 'Sahory Cano | Backend & Full Stack Developer';
  document.querySelector('meta[name=description]')?.setAttribute('content', 'Portfolio of Sahory Cano Herrera, computer systems engineer and backend & full-stack developer: C#, .NET, REST APIs, SQL and React, with experience in automation, applied AI, systems integration and data.');
}
const langBtn = $('#langToggle');
langBtn.textContent = T.langBtn;
langBtn.setAttribute('aria-label', T.langLabel);
langBtn.addEventListener('click', () => {
  const next = LANG === 'es' ? 'en' : 'es';
  try { localStorage.setItem('lang', next); sessionStorage.setItem('skipLoader', '1'); } catch (e) { /* sin almacenamiento */ }
  const url = new URL(location.href); url.searchParams.set('lang', next); url.hash = '';
  location.replace(url);
});
$$('.term-chips button').forEach((b, i) => { if (T.chips[i]) { b.dataset.cmd = T.chips[i]; b.textContent = T.chips[i].split(' ')[0]; } });

/* =========================================================
   GENERAR CONTENIDO
   ========================================================= */
$$('[data-split]').forEach((el) => {
  el.innerHTML = joinParts(wordsOf(el), (p, i) => `<span class="w"><span style="--i:${i}">${p.isEm ? `<em>${esc(p.w)}</em>` : esc(p.w)}</span></span>`);
});

const mf = $('#mf');
mf.innerHTML = joinParts(wordsOf(mf), (p) => `<span class="wd${p.isEm ? ' key' : ''}">${esc(p.w)}</span>`);
const mfWords = $$('.wd', mf);

// Experiencia (laboral y liderazgo)
const KIND = T.kind;
$('#xpTabs').insertAdjacentHTML('beforeend', EXPERIENCE.map((x, i) =>
  `<button role="tab" id="xp-tab-${i}" aria-controls="xp-panel-${i}" aria-selected="${i === 0}" tabindex="${i ? -1 : 0}" class="${i ? '' : 'on'}" data-i="${i}">${esc(tr(x.org))}<span class="kind">${esc(KIND[x.kind])}</span></button>`).join(''));
$('#xpPanels').innerHTML = EXPERIENCE.map((x, i) => `
  <div class="xp-panel${i ? '' : ' on'}" role="tabpanel" id="xp-panel-${i}" aria-labelledby="xp-tab-${i}">
    <h3>${esc(tr(x.role))} <span>@ ${esc(tr(x.org))}</span></h3>
    <div class="xp-meta">${esc(tr(x.period))} · ${esc(KIND[x.kind])}</div>
    <ul>${tr(x.points).map((l, j) => `<li style="--i:${j}">${esc(l)}</li>`).join('')}</ul>
    <div class="tags">${x.tags.map((t) => `<span class="tag">${esc(tag(t))}</span>`).join('')}</div>
  </div>`).join('');

// Tarjetas de proyecto
const icoDemo = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 3h7v7h-2V6.41l-9.29 9.3-1.42-1.42 9.3-9.29H14V3zM5 5h5v2H5v12h12v-5h2v7H3V5h2z"/></svg>';
const icoCode = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8.7 16.3 4.4 12l4.3-4.3L7.3 6.3 1.6 12l5.7 5.7 1.4-1.4zm6.6 0 4.3-4.3-4.3-4.3 1.4-1.4 5.7 5.7-5.7 5.7-1.4-1.4z"/></svg>';
const icoCase = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 2h9l5 5v15H6V2zm8 1.5V8h4.5L14 3.5zM8 12h10v1.5H8V12zm0 3.5h10V17H8v-1.5zm0-7h5V10H8V8.5z"/></svg>';
const KIND_P = T.kindP;
const catLabel = (p) => p.cats.map((c) => tr(CATEGORIES.find((x) => x.id === c))).filter(Boolean).join(' · ');

function projectCard(p, i, { num = true, cls = '', lazy = true } = {}) {
  const title = tr(p.title);
  const g = GRADIENTS[i % GRADIENTS.length];
  const links = p.links || {};
  const thumb = p.images?.length
    ? `<img src="assets/img/${p.images[0]}-sm.webp" alt="${esc(T.shot(title))}" loading="${lazy ? 'lazy' : 'eager'}" decoding="async" width="640" height="400">`
    : `<div class="browser" aria-hidden="true"><div class="b-bar"><i></i><i></i><i></i><span>${esc(catLabel(p).toLowerCase())}</span></div>
        <div class="b-body">${p.metric ? `<div class="b-metric">${esc(p.metric.value)}<small>${esc(tr(p.metric))}</small></div>` : '<div class="sk w35"></div><div class="sk w60"></div><div class="sk"></div>'}
          <div class="b-grid" style="--g:${g}"><div></div><div></div><div></div></div></div></div>`;
  const linkHTML = [
    links.case && `<a href="${links.case}" aria-label="${esc(T.caseOf(title))}">${icoCase}</a>`,
    links.live && `<a href="${links.live}" target="_blank" rel="noopener" aria-label="${esc(T.visit(title))}">${icoDemo}</a>`,
    links.repo && `<a href="${links.repo}" target="_blank" rel="noopener" aria-label="${esc(T.codeOf(title))}">${icoCode}</a>`,
  ].filter(Boolean).join('');
  return `
  <article class="card project tilt ${cls}" data-cursor="${linkHTML ? T.cursorSee : ''}">
    <div class="thumb" style="background:${g}">
      ${num ? `<span class="p-num" aria-hidden="true">${pad(i + 1)}</span>` : ''}
      ${thumb}
    </div>
    <div class="p-body">
      <span class="p-kind">${esc(KIND_P[p.type] || '')}${p.year ? ` · ${esc(p.year)}` : ''}</span>
      <div class="p-head"><h3>${esc(title)}</h3>${linkHTML ? `<div class="p-links">${linkHTML}</div>` : ''}</div>
      <p>${esc(tr(p.tagline))}</p>
      ${p.note ? `<p class="p-note">${esc(tr(p.note))}</p>` : ''}
      <div class="tags">${p.stack.slice(0, 4).map((t) => `<span class="tag">${esc(tag(t))}</span>`).join('')}</div>
    </div>
  </article>`;
}

const featured = FEATURED.map(byId).filter(Boolean);
$('#hTrack').innerHTML = featured.map((p, i) => projectCard(p, i, { lazy: false })).join('') + `
  <a href="#todos" class="card project more" data-cursor="${T.cursorAll}">
    <span class="eyebrow">${T.moreEyebrow}</span>
    <h3>${T.moreTitle(PROJECTS.length)}</h3>
    <p>${T.moreText}</p>
    <span class="btn btn-primary">${T.moreBtn}</span>
  </a>`;
$('#hTotal').textContent = pad(featured.length);

// Archivo con filtros
const grid = { cat: 'all', expanded: false };
function renderFilters() {
  $('#filters').innerHTML = CATEGORIES.map((c) => {
    const n = c.id === 'all' ? PROJECTS.length : PROJECTS.filter((p) => p.cats.includes(c.id)).length;
    return `<button type="button" data-cat="${c.id}" aria-pressed="${grid.cat === c.id}">${esc(tr(c))}<span class="n">${n}</span></button>`;
  }).join('');
}
function renderGrid() {
  const list = PROJECTS.filter((p) => grid.cat === 'all' || p.cats.includes(grid.cat));
  const capped = grid.cat === 'all' && !grid.expanded;
  $('#allGrid').innerHTML = (capped ? list.slice(0, GRID_PREVIEW) : list).map((p, i) => projectCard(p, i, { num: false })).join('');
  const more = $('#moreProjects');
  more.hidden = grid.cat !== 'all';
  more.textContent = grid.expanded ? T.less : T.allProjects(list.length);
  more.setAttribute('aria-expanded', String(grid.expanded));
  $$('#filters button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.cat === grid.cat)));
}
renderFilters(); renderGrid();
$('#filters').addEventListener('click', (e) => { const b = e.target.closest('[data-cat]'); if (b) { grid.cat = b.dataset.cat; renderGrid(); } });
$('#moreProjects').addEventListener('click', () => {
  grid.expanded = !grid.expanded; renderGrid();
  if (!grid.expanded) $('#todos').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
});

// Habilidades: anillos con datos reales
const used = (names) => {
  const set = new Set(names.map((n) => n.toLowerCase()));
  const projects = PROJECTS.filter((p) => p.stack.some((s) => set.has(s.toLowerCase()))).length;
  const jobs = EXPERIENCE.filter((x) => x.tags.some((s) => set.has(s.toLowerCase()))).length;
  return { projects, jobs, total: projects + jobs };
};
$('#rings').innerHTML = SKILLS.map((h, i) => {
  const u = used(h.match);
  const detail = T.used(u.projects, u.jobs);
  return `
  <div class="card ring-card tilt reveal" style="--d:${i * 0.08}s">
    <div class="ring" data-p="100" data-n="${u.total}" aria-hidden="true">
      <svg viewBox="0 0 120 120"><circle class="bgc" cx="60" cy="60" r="52"/><circle class="fg" cx="60" cy="60" r="52"/></svg>
      <div class="center"><i class="${h.icono}"></i><small><span class="n">${u.total}</span></small></div>
    </div>
    <h3>${esc(h.nombre)}</h3><p>${esc(detail)}</p>
  </div>`;
}).join('');

// Certificaciones
let certsExpanded = false;
const icoCert = '<svg viewBox="0 0 24 24"><circle cx="12" cy="9" r="6"/><path d="m8.5 14-1.5 8 5-3 5 3-1.5-8"/></svg>';
function renderCerts() {
  const list = certsExpanded ? CERTIFICATIONS : CERTIFICATIONS.slice(0, CERT_PREVIEW);
  $('#certs').innerHTML = list.map((c, i) => `<div class="card cert${i < CERT_PREVIEW ? ' reveal in' : ''}"><div class="icon-box">${icoCert}</div><div><h4>${esc(c.name)}</h4><small>${esc(c.issuer)} · ${c.year}</small></div></div>`).join('');
  const b = $('#moreCerts');
  b.textContent = certsExpanded ? T.less : T.allCerts(CERTIFICATIONS.length);
  b.setAttribute('aria-expanded', String(certsExpanded));
}
renderCerts();
$('#moreCerts').addEventListener('click', () => { certsExpanded = !certsExpanded; renderCerts(); });

['#rib1', '#rib2', '#footMarquee'].forEach((s) => { const r = $(s); r.innerHTML += r.innerHTML; });
$$('.yr').forEach((e) => { e.textContent = new Date().getFullYear(); });

$$('.split').forEach((el, li) => {
  el.innerHTML = [...el.textContent].map((c, i) => `<span class="ch" style="--i:${i + li * 6}">${c === ' ' ? '&nbsp;' : esc(c)}</span>`).join('');
  el.setAttribute('aria-label', el.textContent);
});

/* =========================================================
   PANTALLA DE CARGA
   ========================================================= */
(function () {
  const L = $('#loader'), log = $('#ldLog'), bar = $('#ldBar'), pct = $('#ldPct');
  const lines = T.loader;
  const finish = () => { L.classList.add('done'); document.body.classList.add('loaded'); };
  let skip = false;
  try { skip = sessionStorage.getItem('skipLoader') === '1'; sessionStorage.removeItem('skipLoader'); } catch (e) { /* sin almacenamiento */ }
  if (reduce || skip) { finish(); return; }
  const dur = 1400, t0 = performance.now();
  (function step(now) {
    const k = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - k, 3);
    bar.style.width = (e * 100) + '%'; pct.textContent = Math.round(e * 100);
    log.innerHTML = lines.slice(0, Math.ceil(e * lines.length)).join('\n');
    if (k < 1) requestAnimationFrame(step); else setTimeout(finish, 150);
  })(t0);
})();

let ri = 0;
setInterval(() => { if (document.hidden || reduce) return; ri = (ri + 1) % ROLES.length; scramble($('#role'), ROLES[ri]); }, 3000);

/* =========================================================
   FONDO DE PARTÍCULAS
   ========================================================= */
(function () {
  const cv = $('#net'), ctx = cv.getContext('2d'); let W, H, pts = [], rgb;
  const m = { x: -9999, y: -9999 }, dpr = Math.min(devicePixelRatio || 1, 2);
  const readRGB = () => { rgb = getComputedStyle(document.documentElement).getPropertyValue('--accent-rgb').trim(); };
  addEventListener('accentchange', readRGB); readRGB();
  function size() {
    W = innerWidth; H = innerHeight; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.round(Math.min(90, W * H / 15000));
    pts = Array.from({ length: n }, () => ({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - 0.5) * 0.35, vy: (Math.random() - 0.5) * 0.35 }));
  }
  size(); addEventListener('resize', size);
  addEventListener('pointermove', (e) => { m.x = e.clientX; m.y = e.clientY; });
  document.addEventListener('pointerleave', () => { m.x = m.y = -9999; });
  function draw() {
    ctx.clearRect(0, 0, W, H);
    for (const p of pts) {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > W) p.vx *= -1; if (p.y < 0 || p.y > H) p.vy *= -1;
      const dx = m.x - p.x, dy = m.y - p.y, d = Math.hypot(dx, dy);
      if (d < 180) { p.x -= dx * 0.012; p.y -= dy * 0.012; ctx.strokeStyle = `rgba(${rgb},${(1 - d / 180) * 0.5})`; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(m.x, m.y); ctx.stroke(); }
      ctx.fillStyle = `rgba(${rgb},.7)`; ctx.beginPath(); ctx.arc(p.x, p.y, 1.5, 0, Math.PI * 2); ctx.fill();
    }
    for (let i = 0; i < pts.length; i++) for (let j = i + 1; j < pts.length; j++) {
      const a = pts[i], b = pts[j], d = Math.hypot(a.x - b.x, a.y - b.y);
      if (d < 130) { ctx.strokeStyle = `rgba(255,255,255,${(1 - d / 130) * 0.09})`; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); }
    }
    requestAnimationFrame(draw);
  }
  if (!reduce) draw();
})();

/* =========================================================
   CURSOR, MAGNÉTICOS, TILT 3D, BRILLO, PARALLAX
   ========================================================= */
if (finePointer && !reduce) {
  document.documentElement.classList.add('cursor-on');
  const dot = $('.cursor-dot'), ring = $('.cursor-ring'), label = $('.cursor-label'); let mx = -100, my = -100, rx = -100, ry = -100;
  addEventListener('pointermove', (e) => { mx = e.clientX; my = e.clientY; dot.style.transform = `translate(${mx}px,${my}px)`; });
  (function loop() { rx += (mx - rx) * 0.16; ry += (my - ry) * 0.16; ring.style.transform = `translate(${rx}px,${ry}px)`; requestAnimationFrame(loop); })();
  document.addEventListener('pointerover', (e) => {
    const lab = e.target.closest('[data-cursor]:not([data-cursor=""])');
    ring.classList.toggle('label', !!lab); label.textContent = lab ? lab.dataset.cursor : '';
    ring.classList.toggle('hover', !lab && !!e.target.closest('a,button,.tilt,input,textarea,label'));
  });
  $$('.magnetic').forEach((b) => {
    b.addEventListener('pointermove', (e) => { const r = b.getBoundingClientRect(); b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.3}px,${(e.clientY - r.top - r.height / 2) * 0.4}px)`; });
    b.addEventListener('pointerleave', () => { b.style.transform = ''; });
  });
  document.addEventListener('pointermove', (e) => {
    const t = e.target.closest('.tilt'); if (!t) return;
    const r = t.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
    t.style.transform = `perspective(900px) rotateX(${-y * 7}deg) rotateY(${x * 7}deg) translateY(-4px)`;
  });
  document.addEventListener('pointerout', (e) => { const t = e.target.closest('.tilt'); if (t && !t.contains(e.relatedTarget)) t.style.transform = ''; });
  let raf = 0, px = 0, py = 0;
  addEventListener('pointermove', (e) => {
    px = e.clientX; py = e.clientY; if (!raf) raf = requestAnimationFrame(() => {
      raf = 0;
      $$('.card').forEach((c) => {
        const r = c.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight || r.right < 0 || r.left > innerWidth) return;
        c.style.setProperty('--mx', (px - r.left) + 'px'); c.style.setProperty('--my', (py - r.top) + 'px');
      });
    });
  });
  const hv = $('#heroVisual');
  addEventListener('pointermove', (e) => {
    const x = e.clientX / innerWidth - 0.5, y = e.clientY / innerHeight - 0.5;
    $$('[data-depth]', hv).forEach((el) => { const d = +el.dataset.depth; el.style.translate = `${x * d}px ${y * d}px`; });
  });
}

/* =========================================================
   NAVBAR + ACENTO
   ========================================================= */
const nav = $('#nav'), links = $$('.nav-links a'), pill = $('.nav-pill'), toTop = $('#toTop'), tfg = $('.tfg');
const navSections = links.map((a) => $(a.hash)).filter(Boolean);
function movePill(a) { if (a) { pill.style.left = a.offsetLeft + 'px'; pill.style.width = a.offsetWidth + 'px'; } }
let lastY = 0;
function onScroll() {
  const y = scrollY;
  nav.classList.toggle('scrolled', y > 30);
  nav.classList.toggle('hidden', y > lastY + 2 && y > 400 && !$('#navLinks').classList.contains('open'));
  if (y < lastY - 2) nav.classList.remove('hidden');
  lastY = y;
  toTop.classList.toggle('show', y > 600);
  let cur = navSections[0];
  navSections.forEach((s) => { if (y + innerHeight * 0.4 >= s.offsetTop) cur = s; });
  links.forEach((a) => a.classList.toggle('active', a.hash === '#' + cur.id));
  movePill($('.nav-links a.active'));
}
addEventListener('scroll', onScroll, { passive: true });
addEventListener('load', () => movePill($('.nav-links a.active')));
toTop.onclick = () => scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
const setMenu = (open) => {
  $('#navLinks').classList.toggle('open', open); $('#menuBtn').classList.toggle('x', open);
  $('#menuBtn').setAttribute('aria-expanded', String(open)); $('#menuBtn').setAttribute('aria-label', open ? T.menuClose : T.menuOpen);
};
$('#menuBtn').onclick = () => setMenu(!$('#navLinks').classList.contains('open'));
links.forEach((a) => a.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && $('#navLinks').classList.contains('open')) { setMenu(false); $('#menuBtn').focus(); } });
$$('a[href^="#"]').forEach((a) => a.addEventListener('click', (e) => {
  const t = a.hash && $(a.hash); if (!t) return; e.preventDefault();
  scrollTo({ top: t.getBoundingClientRect().top + scrollY - (a.hash === '#inicio' ? 0 : 20), behavior: reduce ? 'auto' : 'smooth' });
}));

function setAccent(n) {
  document.documentElement.dataset.accent = n;
  $$('.accent-toggle button').forEach((b) => { b.classList.toggle('on', b.dataset.set === n); b.setAttribute('aria-pressed', String(b.dataset.set === n)); });
  dispatchEvent(new Event('accentchange'));
  try { localStorage.setItem('accent', n); } catch (e) { /* sin almacenamiento */ }
}
$$('.accent-toggle button').forEach((b) => { b.onclick = () => setAccent(b.dataset.set); });
try { const s = localStorage.getItem('accent'); setAccent(s === 'cian' ? 'cian' : 'rosa'); } catch (e) { setAccent('rosa'); }

/* =========================================================
   APARICIÓN AL SCROLL
   ========================================================= */
function countUp(el, end, suffix = '') {
  if (reduce) { el.textContent = end + suffix; return; }
  const t0 = performance.now(), dur = 1600;
  (function s(now) { const k = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - k, 4); el.textContent = Math.round(end * e) + suffix; if (k < 1) requestAnimationFrame(s); })(t0);
}
const io = new IntersectionObserver((entries) => entries.forEach((e) => {
  if (!e.isIntersecting) return; const el = e.target; el.classList.add('in');
  el.querySelectorAll('[data-count]').forEach((c) => countUp(c, +c.dataset.count, c.dataset.suffix || ''));
  el.querySelectorAll('.ring').forEach((r) => { r.querySelector('.fg').style.strokeDashoffset = 326.7 * (1 - (+r.dataset.p) / 100); countUp(r.querySelector('.n'), +r.dataset.n); });
  if (el.id === 'terminal') termIntro();
  io.unobserve(el);
}), { threshold: 0.15 });
$$('.reveal').forEach((el) => io.observe(el));

/* =========================================================
   MOTOR DE SCROLL
   ========================================================= */
const progress = $('#progress'), heroCopy = $('#heroCopy'), heroVwrap = $('#heroVwrap');
const hSec = $('#proyectos'), hTrack = $('#hTrack'), hBar = $('#hBar'), hNow = $('#hNow');
const stackCards = $$('.stack-card');
const tl = $('#timeline'), tFill = $('#tFill'), tItems = $$('.t-item');
const ribs = [{ el: $('#rib1'), dir: -1, x: 0 }, { el: $('#rib2'), dir: 1, x: 0 }];
let hDist = 0, hOn = false, prevY = scrollY, vel = 0, dirS = 1;

function layout() {
  hOn = innerWidth > 880 && !reduce;
  document.documentElement.classList.toggle('h-on', hOn);
  if (hOn) { hDist = Math.max(0, hTrack.scrollWidth - innerWidth); hSec.style.height = (hDist + innerHeight) + 'px'; }
  else { hSec.style.height = ''; hTrack.style.transform = ''; }
  movePill($('.nav-links a.active'));
}
layout(); addEventListener('resize', layout); addEventListener('load', layout);

function frame() {
  const y = scrollY, vh = innerHeight;
  vel += ((y - prevY) - vel) * 0.12; prevY = y;
  const p = y / ((document.documentElement.scrollHeight - vh) || 1);
  progress.style.transform = `scaleX(${p})`; tfg.style.strokeDashoffset = 144.5 * (1 - p);

  if (!reduce) {
    if (y < vh * 1.2) {
      const k = y / vh;
      heroCopy.style.transform = `translateY(${y * 0.25}px)`; heroCopy.style.opacity = 1 - k * 1.2;
      heroVwrap.style.transform = `translateY(${y * 0.12}px) scale(${1 - k * 0.18}) rotate(${k * -6}deg)`; heroVwrap.style.opacity = 1 - k * 0.9;
    }
    if (vel > 0.3) dirS = 1; else if (vel < -0.3) dirS = -1;
    const sp = 0.6 + Math.min(Math.abs(vel) * 0.45, 16), sk = clamp(vel * 0.35, -9, 9);
    ribs.forEach((r) => {
      const half = r.el.scrollWidth / 2; r.x += r.dir * dirS * sp;
      if (r.x <= -half) r.x += half; if (r.x > 0) r.x -= half;
      r.el.style.transform = `translate3d(${r.x}px,0,0) skewX(${sk}deg)`;
    });
  }

  const mr = mf.getBoundingClientRect();
  const mk = reduce ? 1 : clamp((vh * 0.85 - mr.top) / (mr.height + vh * 0.35));
  const lit = Math.round(mk * mfWords.length);
  mfWords.forEach((w, i) => w.classList.toggle('lit', i < lit));

  const total = featured.length;
  if (hOn) {
    const r = hSec.getBoundingClientRect(), k = clamp(-r.top / (hDist || 1));
    hTrack.style.transform = `translate3d(${-k * hDist}px,0,0)`;
    hBar.style.transform = `scaleX(${k})`;
    hNow.textContent = pad(Math.min(total, Math.round(k * (total - 1)) + 1));
  } else {
    const k = clamp(hTrack.scrollLeft / ((hTrack.scrollWidth - hTrack.clientWidth) || 1));
    hBar.style.transform = `scaleX(${k})`;
    hNow.textContent = pad(Math.min(total, Math.round(k * (total - 1)) + 1));
  }

  if (!reduce) stackCards.forEach((c, i) => {
    const next = stackCards[i + 1]; if (!next) return;
    const r = c.getBoundingClientRect(), nr = next.getBoundingClientRect();
    const k = clamp((r.bottom - nr.top) / r.height);
    c.style.transform = `scale(${1 - k * 0.07})`; c.style.filter = `brightness(${1 - k * 0.5})`;
  });

  const tr = tl.getBoundingClientRect(), tk = clamp((vh * 0.65 - tr.top) / tr.height);
  tFill.style.height = (tk * 100) + '%';
  tItems.forEach((it) => it.classList.toggle('on', it.offsetTop + 28 <= tk * tr.height));

  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

/* =========================================================
   EXPERIENCIA — pestañas
   ========================================================= */
const xpInd = $('.xp-ind'), xpBtns = $$('#xpTabs button'), xpPanels = $$('.xp-panel');
function moveXp(b) {
  if (innerWidth > 980) { xpInd.style.top = b.offsetTop + 'px'; xpInd.style.height = b.offsetHeight + 'px'; xpInd.style.left = '-1px'; xpInd.style.width = '2px'; }
  else { xpInd.style.left = (b.offsetLeft - b.parentElement.scrollLeft) + 'px'; xpInd.style.width = b.offsetWidth + 'px'; }
}
function selectXp(i, focus = false) {
  xpBtns.forEach((x, j) => { x.classList.toggle('on', i === j); x.setAttribute('aria-selected', String(i === j)); x.tabIndex = i === j ? 0 : -1; });
  xpPanels.forEach((p, j) => p.classList.toggle('on', i === j)); moveXp(xpBtns[i]);
  if (focus) xpBtns[i].focus();
}
xpBtns.forEach((b, i) => {
  b.onclick = () => selectXp(i);
  b.onkeydown = (e) => {
    if (['ArrowDown', 'ArrowRight'].includes(e.key)) { e.preventDefault(); selectXp((i + 1) % xpBtns.length, true); }
    if (['ArrowUp', 'ArrowLeft'].includes(e.key)) { e.preventDefault(); selectXp((i - 1 + xpBtns.length) % xpBtns.length, true); }
  };
});
$('#xpTabs').addEventListener('scroll', () => moveXp($('#xpTabs .on')));
addEventListener('resize', () => moveXp($('#xpTabs .on'))); addEventListener('load', () => moveXp($('#xpTabs .on'))); moveXp(xpBtns[0]);

/* =========================================================
   TERMINAL INTERACTIVA
   ========================================================= */
const tBody = $('#termBody'), tInput = $('#termInput');
const EN = LANG === 'en';
const CMDS = {
  help: () => EN ? `Available commands:
  <b>about</b>              who I am
  <b>stack</b>              technologies I use
  <b>experience</b>         career
  <b>projects</b>           go to my projects
  <b>fingerprint</b> [text] SHA-256 of a text
  <b>contact</b>            how to reach me
  <b>cv</b>                 download my résumé
  <b>theme</b>              change accent color
  <b>clear</b>              clear the terminal` : `Comandos disponibles:
  <b>sobremi</b>         quién soy
  <b>stack</b>           tecnologías que uso
  <b>experiencia</b>     trayectoria
  <b>proyectos</b>       ir a mis proyectos
  <b>huella</b> [texto]  SHA-256 de un texto
  <b>contacto</b>        cómo contactarme
  <b>cv</b>              descargar mi CV
  <b>tema</b>            cambiar color de acento
  <b>clear</b>           limpiar la terminal`,
  whoami: () => EN ? `<span class="ok">Sahory Cano</span> — Backend &amp; Full Stack Developer
Computer Systems Engineer · Tegucigalpa, Honduras.
Type <b>help</b> to see what else I can tell you.` : `<span class="ok">Sahory Cano</span> — Backend &amp; Full Stack Developer
Ingeniera en Sistemas Computacionales · Tegucigalpa, Honduras.
Escribe <b>help</b> para ver qué más puedo contarte.`,
  sobremi: () => EN ? `Computer Systems Engineering graduate (UNITEC).
Backend, REST APIs, SQL and full-stack development, with
AI, automation, blockchain and data projects.
English C1 · I reply in Spanish or English.` : `Egresada de Ingeniería en Sistemas (UNITEC).
Backend, API REST, SQL y desarrollo full stack, con
proyectos de IA, automatización, blockchain y datos.
Inglés C1 · respondo en español o en inglés.`,
  stack: () => `backend   → C#, .NET, ASP.NET Core, ${EN ? 'REST APIs' : 'API REST'}, Swagger
${EN ? 'data    ' : 'datos   '}  → SQL Server, PostgreSQL, EF Core, MySQL, MongoDB, Power BI
frontend  → React, JavaScript, HTML5, CSS3, Bootstrap
${EN ? 'ai      ' : 'ia      '}  → Ollama, Python, PyTorch, Vision Transformer
${EN ? 'other   ' : 'otros   '}  → Git, xUnit, Solidity, Hardhat, Docker ${EN ? '(basic)' : '(básico)'}`,
  experiencia: () => EXPERIENCE.map((x) => `${tr(x.period).padEnd(22)} ${esc(tr(x.role))} · ${esc(tr(x.org))}`).join('\n'),
  proyectos: () => { setTimeout(() => scrollTo({ top: hSec.offsetTop, behavior: reduce ? 'auto' : 'smooth' }), 400); return `${EN ? 'Opening projects' : 'Abriendo proyectos'}… <span class="ok">✓</span>`; },
  huella: (arg) => {
    const text = arg || 'Sahory Cano';
    const h = sha256(text);
    return `sha256("${esc(text)}")
<span class="ok">${h.match(/.{1,16}/g).join(' ')}</span>
${EN ? 'Change a single letter and about half of the 256 bits will flip.' : 'Cambia una sola letra y cambiará cerca de la mitad de los 256 bits.'}`;
  },
  contacto: () => `email     → ${LINKS.email}
${EN ? 'phone   ' : 'teléfono'}  → ${LINKS.phone}
linkedin  → linkedin.com/in/sahory-skarleth-cano-herrera-593a302b0
github    → github.com/SahoryHerrera`,
  cv: () => { setTimeout(() => { const a = document.createElement('a'); a.href = LINKS.cv; a.download = ''; a.click(); }, 300); return `${EN ? 'Downloading résumé' : 'Descargando CV'}… <span class="ok">✓</span>`; },
  tema: () => { const n = document.documentElement.dataset.accent === 'rosa' ? 'cian' : 'rosa'; setAccent(n); return `${EN ? 'Accent changed to' : 'Acento cambiado a'} <b>${EN ? (n === 'rosa' ? 'pink' : 'cyan') : n}</b> <span class="ok">✓</span>`; },
  sudo: () => EN ? 'Permission denied. But you can email me 😉' : 'Permiso denegado. Pero puedes escribirme 😉',
  fecha: () => new Date().toLocaleString(T.locale, { timeZone: 'America/Tegucigalpa' }),
};
/* Alias en inglés (funcionan en ambos idiomas). */
Object.assign(CMDS, { about: CMDS.sobremi, experience: CMDS.experiencia, projects: CMDS.proyectos, fingerprint: CMDS.huella, contact: CMDS.contacto, theme: CMDS.tema, date: CMDS.fecha });
function tPrint(html, cls = 'out') { const d = document.createElement('div'); d.className = cls; d.innerHTML = html; tBody.appendChild(d); tBody.scrollTop = tBody.scrollHeight; }
function tRun(raw) {
  const [cmd, ...rest] = raw.trim().split(/\s+/);
  const c = (cmd || '').toLowerCase();
  tPrint(`<span class="p">❯</span> ${esc(raw)}`, 'cmd');
  if (!c) return;
  if (c === 'clear') { tBody.innerHTML = ''; return; }
  tPrint(CMDS[c] ? CMDS[c](rest.join(' ')) : T.notFound(esc(c)));
}
$('#termForm').addEventListener('submit', (e) => { e.preventDefault(); tRun(tInput.value); tInput.value = ''; });
$('#terminal').addEventListener('click', (e) => { if (!e.target.closest('button')) tInput.focus({ preventScroll: true }); });
$$('.term-chips button').forEach((b) => { b.onclick = () => typeCmd(b.dataset.cmd); });
let typing = false;
function typeCmd(cmd) {
  if (typing) return; typing = true; tInput.value = ''; let i = 0;
  const t = setInterval(() => { tInput.value += cmd[i++]; if (i >= cmd.length) { clearInterval(t); setTimeout(() => { tRun(cmd); tInput.value = ''; typing = false; }, 250); } }, reduce ? 0 : 45);
}
let introDone = false;
function termIntro() {
  if (introDone) return; introDone = true;
  tPrint(T.lastLogin(new Date().toLocaleDateString(T.locale)));
  setTimeout(() => typeCmd('whoami'), 700);
}

/* =========================================================
   CONTACTO
   ========================================================= */
$('#copyEmail').onclick = async () => {
  try { await navigator.clipboard.writeText($('#emailTxt').textContent); toast(T.copied); }
  catch (e) { toast(T.copyFail); }
};
// Sin servidor: se prepara el correo en la aplicación de correo del visitante.
$('#contactForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const f = new FormData(e.target);
  const subject = `[Portafolio] ${f.get('tipo')} — ${f.get('nombre')}`;
  const body = `${f.get('mensaje')}\n\n— ${f.get('nombre')} (${f.get('email')})`;
  const btn = $('.send'); btn.classList.add('sending');
  const url = `mailto:${LINKS.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  e.target.dataset.mailto = url; // permite verificar el enlace en las pruebas
  location.href = url;
  toast(T.mailOpened);
  setTimeout(() => btn.classList.remove('sending'), 1600);
});
function clock() {
  $('#clock').textContent = new Date().toLocaleTimeString(T.locale, { hour: '2-digit', minute: '2-digit', timeZone: 'America/Tegucigalpa' }) + ' (GMT−6)';
}
clock(); setInterval(clock, 30000);

onScroll();
