/*
 * case.js — páginas de caso de estudio.
 * El texto largo usa bloques data-lang="es|en"; la interfaz común usa i18n.js.
 */
import { applyStatic } from './i18n.js';
import { $, $$, initChrome, scrollSpy } from './chrome.js';

applyStatic();
initChrome();
scrollSpy('.toc a');

const box = $('#lightbox');
const boxImg = $('#lightboxImg');
$$('[data-zoom]').forEach((btn) => {
  btn.addEventListener('click', () => {
    boxImg.src = btn.dataset.zoom;
    boxImg.alt = btn.querySelector('img')?.alt || '';
    box.showModal();
  });
});
box?.addEventListener('click', (e) => { if (e.target === box) box.close(); });
