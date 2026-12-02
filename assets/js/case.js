/*
 * case.js — caso de estudio con el estilo de la portada.
 * El texto largo usa bloques data-lang="es|en"; idioma y acento se comparten con la portada.
 */
const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const LANG = document.documentElement.lang === 'en' ? 'en' : 'es';
const store = {
  get: (k) => { try { return localStorage.getItem(k); } catch { return null; } },
  set: (k, v) => { try { localStorage.setItem(k, v); } catch { /* sin almacenamiento */ } },
};

/* ---------- Idioma ---------- */
const ATTR_EN = {
  'Principal': 'Main',
  'Color de acento': 'Accent color',
  'Acento rosa': 'Pink accent',
  'Acento cian': 'Cyan accent',
  'Abrir menú': 'Open menu',
  'Volver arriba': 'Back to top',
  'Captura ampliada': 'Enlarged screenshot',
  'Cerrar': 'Close',
  'Contenido': 'Contents',
  'Diagrama de arquitectura de DocIntegrity': 'DocIntegrity architecture diagram',
  'Detalle de un documento en DocIntegrity: huella visual, hash SHA-256, transacción, bloque y estado en la blockchain': 'Document detail in DocIntegrity: visual fingerprint, SHA-256 hash, transaction, block and blockchain status',
  'Pantalla de comparación de versiones de DocIntegrity': 'DocIntegrity version comparison screen',
  'Inicio de sesión con demostración de huella SHA-256 en vivo': 'Sign-in screen with a live SHA-256 fingerprint demo',
  'Panel principal con documentos y transacciones recientes': 'Dashboard with recent documents and transactions',
  'Biblioteca de documentos registrados': 'Library of registered documents',
  'Vista de blockchain con el contrato y las transacciones': 'Blockchain view with the contract and transactions',
  'Pantalla para verificar un documento': 'Document verification screen',
  'Panel principal en tema claro': 'Dashboard in light theme',
};
if (LANG === 'en') {
  document.title = 'DocIntegrity — Case study · Sahory Cano';
  $('meta[name=description]')?.setAttribute('content', 'DocIntegrity (Huella) case study: document integrity verification with SHA-256, ASP.NET Core, PostgreSQL, Solidity contracts and local AI with Ollama.');
  for (const attr of ['aria-label', 'alt', 'title']) {
    $$(`[${attr}]`).forEach((el) => { const v = el.getAttribute(attr); if (ATTR_EN[v]) el.setAttribute(attr, ATTR_EN[v]); });
  }
  const t = $('#arch-title'); if (t && ATTR_EN[t.textContent]) t.textContent = ATTR_EN[t.textContent];
}
const langBtn = $('#langToggle');
langBtn.textContent = LANG === 'es' ? 'EN' : 'ES';
langBtn.setAttribute('aria-label', LANG === 'es' ? 'EN — Switch to English' : 'ES — Cambiar a español');
langBtn.addEventListener('click', () => {
  const next = LANG === 'es' ? 'en' : 'es';
  store.set('lang', next);
  const url = new URL(location.href); url.searchParams.set('lang', next);
  location.replace(url);
});

/* ---------- Acento (compartido con la portada) ---------- */
function setAccent(n) {
  document.documentElement.dataset.accent = n;
  $$('.accent-toggle button').forEach((b) => { b.classList.toggle('on', b.dataset.set === n); b.setAttribute('aria-pressed', String(b.dataset.set === n)); });
  store.set('accent', n);
}
$$('.accent-toggle button').forEach((b) => { b.onclick = () => setAccent(b.dataset.set); });
setAccent(store.get('accent') === 'cian' ? 'cian' : 'rosa');

/* ---------- Menú móvil ---------- */
const menuBtn = $('#menuBtn'), navLinks = $('#navLinks');
const menuLabel = (open) => (LANG === 'en' ? (open ? 'Close menu' : 'Open menu') : (open ? 'Cerrar menú' : 'Abrir menú'));
const setMenu = (open) => {
  navLinks.classList.toggle('open', open); menuBtn.classList.toggle('x', open);
  menuBtn.setAttribute('aria-expanded', String(open)); menuBtn.setAttribute('aria-label', menuLabel(open));
};
menuBtn.onclick = () => setMenu(!navLinks.classList.contains('open'));
$$('a', navLinks).forEach((a) => a.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && navLinks.classList.contains('open')) { setMenu(false); menuBtn.focus(); } });

/* ---------- Barra, progreso y volver arriba ---------- */
const nav = $('#nav'), progress = $('#progress'), toTop = $('#toTop'), tfg = $('.tfg');
let lastY = 0;
function onScroll() {
  const y = scrollY, p = y / ((document.documentElement.scrollHeight - innerHeight) || 1);
  nav.classList.toggle('scrolled', y > 30);
  nav.classList.toggle('hidden', y > lastY + 2 && y > 400 && !navLinks.classList.contains('open'));
  if (y < lastY - 2) nav.classList.remove('hidden');
  lastY = y;
  progress.style.transform = `scaleX(${p})`;
  tfg.style.strokeDashoffset = 144.5 * (1 - p);
  toTop.classList.toggle('show', y > 600);
}
addEventListener('scroll', onScroll, { passive: true });
onScroll();
toTop.onclick = () => scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });

/* ---------- Índice: resalta la sección visible ---------- */
const tocLinks = $$('.toc a');
const sections = tocLinks.map((a) => document.getElementById(a.hash.slice(1))).filter(Boolean);
if ('IntersectionObserver' in window && sections.length) {
  const io = new IntersectionObserver((entries) => entries.forEach((en) => {
    if (en.isIntersecting) tocLinks.forEach((a) => a.setAttribute('aria-current', String(a.hash === `#${en.target.id}`)));
  }), { rootMargin: '-40% 0px -55% 0px' });
  sections.forEach((s) => io.observe(s));
}

/* ---------- Galería ---------- */
const box = $('#lightbox'), boxImg = $('#lightboxImg');
$$('[data-zoom]').forEach((btn) => {
  btn.addEventListener('click', () => {
    boxImg.src = btn.dataset.zoom;
    boxImg.alt = btn.querySelector('img')?.alt || '';
    box.showModal();
  });
});
box.addEventListener('click', (e) => { if (e.target === box) box.close(); });

/* ---------- Detalles ---------- */
const fm = $('#footMarquee'); fm.innerHTML += fm.innerHTML;
$$('.yr').forEach((e) => { e.textContent = new Date().getFullYear(); });
