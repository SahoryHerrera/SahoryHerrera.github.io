/*
 * chrome.js — piezas compartidas por todas las páginas:
 * tema, idioma, menú móvil, cabecera y resaltado de la sección visible.
 */
import { sha256Bytes, glyphSVG } from './fingerprint.js';
import { t, lang, setLang, onLangChange } from './i18n.js';

export const $ = (s, r = document) => r.querySelector(s);
export const $$ = (s, r = document) => [...r.querySelectorAll(s)];
export const prefersReducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

export const store = {
  get: (k) => { try { return localStorage.getItem(k); } catch { return null; } },
  set: (k, v) => { try { localStorage.setItem(k, v); } catch { /* sin almacenamiento */ } },
};

const glyphCache = new Map();
export function glyphFor(text, opts) {
  const key = `${text}|${opts?.className || ''}|${opts?.title || ''}`;
  if (!glyphCache.has(key)) glyphCache.set(key, glyphSVG(sha256Bytes(text), opts));
  return glyphCache.get(key);
}

export function updateChromeLabels() {
  const code = lang() === 'es' ? 'EN' : 'ES';
  const label = $('#langToggle [data-lang-label]');
  if (label) label.textContent = code;
  $('#langToggle')?.setAttribute('aria-label', `${code} — ${t('ui.lang')}`);
  $('#themeToggle')?.setAttribute('aria-label', t('ui.theme'));
  const menu = $('#menuToggle');
  menu?.setAttribute('aria-label', t(menu.getAttribute('aria-expanded') === 'true' ? 'ui.menuClose' : 'ui.menu'));
}

/** Resalta el enlace cuya sección está en el centro de la pantalla. */
export function scrollSpy(selector) {
  const links = $$(selector);
  const targets = links.map((a) => document.getElementById(a.hash.slice(1))).filter(Boolean);
  if (!('IntersectionObserver' in window) || !targets.length) return;
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      links.forEach((a) => a.setAttribute('aria-current', String(a.hash === `#${en.target.id}`)));
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  targets.forEach((s) => io.observe(s));
}

export function initChrome() {
  $$('[data-glyph]').forEach((el) => { el.innerHTML = glyphFor(el.dataset.glyph); });

  $('#themeToggle')?.addEventListener('click', () => {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    store.set('theme', next);
    $('meta[name="theme-color"]')?.setAttribute('content', next === 'dark' ? '#0b0f14' : '#f4f2ec');
  });

  $('#langToggle')?.addEventListener('click', () => setLang(lang() === 'es' ? 'en' : 'es'));
  onLangChange(updateChromeLabels);

  const menuBtn = $('#menuToggle');
  const nav = $('#nav');
  const setMenu = (open) => {
    nav?.classList.toggle('open', open);
    menuBtn?.setAttribute('aria-expanded', String(open));
    menuBtn?.setAttribute('aria-label', t(open ? 'ui.menuClose' : 'ui.menu'));
  };
  menuBtn?.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
  nav?.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && nav?.classList.contains('open')) { setMenu(false); menuBtn?.focus(); } });

  const header = $('.site-header');
  const onScroll = () => header?.classList.toggle('scrolled', scrollY > 8);
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  scrollSpy('#nav a[href*="#"]');

  const yearEl = $('#year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
  updateChromeLabels();
}
