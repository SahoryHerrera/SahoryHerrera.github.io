/*
 * app.js — comportamiento del portafolio.
 * Sin dependencias: módulos ES nativos servidos por GitHub Pages.
 */
import { sha256Bytes, toHex, glyphSVG, bitDistance, escapeHTML as esc } from './fingerprint.js';
import { t, pick, lang, applyStatic, onLangChange } from './i18n.js';
import { $, $$, prefersReducedMotion, glyphFor, initChrome } from './chrome.js';
import { PROJECTS, CATEGORIES, EXPERIENCE, SKILLS, SKILL_EN, EDUCATION, CERTIFICATIONS, SERVICES, FEATURED } from './data.js';

const titleOf = (p) => pick(p.title);
const skillLabel = (s) => (lang() === 'en' ? SKILL_EN[s] ?? s : s);
const img = (path, size = '') => `assets/img/${path}${size}.webp`;

/* ───────────── Laboratorio de huella ───────────── */
function initLab() {
  const input = $('#labInput');
  if (!input) return;
  const glyphEl = $('#labGlyph');
  const hashEl = $('#labHash');
  const diffEl = $('#labDiff');
  const meter = $('#labMeter');
  let prev = null;
  let prevHex = '';
  let lastDistance = null;

  const render = () => {
    const bytes = sha256Bytes(input.value);
    const hex = toHex(bytes);
    glyphEl.innerHTML = glyphSVG(bytes);
    // Resalta los caracteres hexadecimales que cambiaron respecto a la huella anterior.
    hashEl.innerHTML = [...hex].map((c, i) => (prevHex && prevHex[i] !== c ? `<span class="flip">${c}</span>` : c))
      .join('').replace(/((?:<span class="flip">.<\/span>|[0-9a-f]){8})/g, '$1 ');
    if (prev) {
      lastDistance = bitDistance(prev, bytes);
      meter.style.width = `${(lastDistance / 256) * 100}%`;
    }
    diffEl.textContent = lastDistance === null ? t('lab.idle') : t('lab.diff', lastDistance);
    prev = bytes;
    prevHex = hex;
  };

  input.addEventListener('input', render);
  onLangChange(() => { diffEl.textContent = lastDistance === null ? t('lab.idle') : t('lab.diff', lastDistance); });
  render();
}

/* ───────────── Explorador de proyectos ───────────── */
const state = { cat: 'all', q: '', expanded: false };
const PREVIEW = 9;
const total = PROJECTS.length;

function haystack(p) {
  return [titleOf(p), pick(p.tagline), pick(p.summary), ...(p.stack || []), ...(p.stack || []).map((s) => SKILL_EN[s] || '')]
    .join(' ').toLowerCase();
}

function matches(p) {
  if (state.cat !== 'all' && !p.cats.includes(state.cat)) return false;
  if (!state.q) return true;
  const h = haystack(p);
  return state.q.toLowerCase().split(/\s+/).filter(Boolean).every((w) => h.includes(w));
}

function renderFilters() {
  const box = $('#filters');
  if (!box) return;
  box.innerHTML = CATEGORIES.map((c) => {
    const n = c.id === 'all' ? total : PROJECTS.filter((p) => p.cats.includes(c.id)).length;
    return `<button class="filter" type="button" data-cat="${c.id}" aria-pressed="${state.cat === c.id}">${esc(pick(c))}<span class="n">${n}</span></button>`;
  }).join('');
}

function cardHTML(p, i) {
  const title = titleOf(p);
  const media = p.images?.length
    ? `<img src="${img(p.images[0], '-sm')}" alt="" width="640" height="400" loading="lazy" decoding="async">`
    : `<div class="glyph-art">${glyphFor(p.id)}</div>`;
  const year = p.year ? `<span class="card-year mono">${p.year}</span>` : '';
  const metric = p.metric ? `<span class="card-metric"><b>${esc(p.metric.value)}</b>${esc(pick(p.metric))}</span>` : '';
  const chips = (p.stack || []).slice(0, 5).map((s) => `<li>${esc(skillLabel(s))}</li>`).join('');
  return `<li class="card" style="animation-delay:${Math.min(i, 12) * 35}ms">
    <div class="card-media">${media}<span class="card-type mono" data-type="${p.type}">${esc(t(`work.type.${p.type}`))}</span></div>
    <div class="card-body">
      <div class="card-top"><span class="card-sig">${glyphFor(p.id)}</span><h3>${esc(title)}</h3>${year}</div>
      <p>${esc(pick(p.tagline))}</p>
      ${metric}
      <ul class="chips">${chips}</ul>
    </div>
    <button class="card-btn" type="button" data-open="${p.id}"><span class="sr-only">${esc(t('work.open'))}: ${esc(title)}</span></button>
  </li>`;
}

function renderGrid() {
  const grid = $('#projectGrid');
  if (!grid) return;
  const list = PROJECTS.filter(matches);
  const filtered = state.cat !== 'all' || state.q;
  // Sin filtros se muestra una selección; con filtros, todos los resultados.
  const visible = filtered || state.expanded ? list : list.slice(0, PREVIEW);
  grid.innerHTML = list.length
    ? visible.map(cardHTML).join('')
    : `<li class="empty">${esc(t('work.empty'))}</li>`;
  const more = $('#moreProjects');
  if (more) {
    more.hidden = filtered || list.length <= PREVIEW;
    more.setAttribute('aria-expanded', String(Boolean(state.expanded)));
    more.textContent = state.expanded ? t('work.less') : t('work.more', list.length);
  }
  $('#explorerStatus').innerHTML = `<span>${esc(t('work.count', list.length, total))}</span>` +
    (filtered ? `<button type="button" id="clearFilters">${esc(t('work.clear'))}</button>` : '');
  $$('#filters .filter').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.cat === state.cat)));
}

function syncURL() {
  const url = new URL(location.href);
  state.cat === 'all' ? url.searchParams.delete('cat') : url.searchParams.set('cat', state.cat);
  state.q ? url.searchParams.set('q', state.q) : url.searchParams.delete('q');
  history.replaceState(null, '', url);
}

function setFilter({ cat = state.cat, q = state.q } = {}) {
  state.cat = CATEGORIES.some((c) => c.id === cat) ? cat : 'all';
  state.q = q.trim();
  const search = $('#search');
  if (search && search.value !== q) search.value = q;
  renderGrid();
  syncURL();
}

function initExplorer() {
  const params = new URLSearchParams(location.search);
  state.cat = params.get('cat') || 'all';
  state.q = params.get('q') || '';
  if (!CATEGORIES.some((c) => c.id === state.cat)) state.cat = 'all';
  const search = $('#search');
  if (search) search.value = state.q;

  renderFilters();
  renderGrid();

  $('#filters')?.addEventListener('click', (e) => {
    const b = e.target.closest('[data-cat]');
    if (b) setFilter({ cat: b.dataset.cat });
  });
  let timer;
  search?.addEventListener('input', () => { clearTimeout(timer); timer = setTimeout(() => setFilter({ q: search.value }), 120); });
  $('#moreProjects')?.addEventListener('click', (e) => {
    state.expanded = !state.expanded;
    renderGrid();
    if (!state.expanded) $('#work')?.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    e.currentTarget.focus();
  });
  $('#explorerStatus')?.addEventListener('click', (e) => { if (e.target.id === 'clearFilters') setFilter({ cat: 'all', q: '' }); });
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-open]');
    if (b && !b.closest('dialog')) openProject(b.dataset.open, b);
  });

  document.addEventListener('keydown', (e) => {
    const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName);
    if (e.key === '/' && !typing && !$('#projectModal')?.open) { e.preventDefault(); search?.focus(); }
  });
}

/* ───────────── Modal de proyecto ───────────── */
let modalState = { id: null, index: 0, opener: null };

function modalHTML(p) {
  const title = titleOf(p);
  const imgs = p.images || [];
  const i = Math.min(modalState.index, Math.max(imgs.length - 1, 0));
  const stage = imgs.length
    ? `<img src="${img(imgs[i])}" alt="${esc(title)} — ${i + 1}/${imgs.length}" width="1200" height="1200" decoding="async">`
    : `<div class="glyph-art">${glyphFor(p.id, { title: t('modal.fingerprint') })}</div>`;
  const nav = imgs.length > 1
    ? `<div class="gallery-nav">
        <button class="icon-btn" type="button" data-gal="-1" aria-label="${esc(t('modal.prev'))}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg></button>
        <div class="gallery-dots">${imgs.map((_, k) => `<button type="button" data-gal-to="${k}" aria-label="${k + 1}" aria-current="${k === i}"></button>`).join('')}</div>
        <button class="icon-btn" type="button" data-gal="1" aria-label="${esc(t('modal.next'))}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg></button>
      </div>`
    : imgs.length ? '' : `<p class="shot-cap">${esc(t('modal.noimage'))}</p>`;
  const hl = pick(p.highlights);
  const links = p.links || {};
  const actions = [
    links.case && `<a class="btn btn-primary btn-sm" href="${links.case}">${esc(t('modal.case'))}</a>`,
    links.live && `<a class="btn btn-ghost btn-sm" href="${links.live}" target="_blank" rel="noopener">${esc(t('modal.live'))}</a>`,
    links.repo && `<a class="btn btn-ghost btn-sm" href="${links.repo}" target="_blank" rel="noopener">${esc(t('modal.repo'))}</a>`,
  ].filter(Boolean).join('');
  const tags = p.cats.map((c) => pick(CATEGORIES.find((x) => x.id === c))).join(' · ');

  return `<div class="modal-gallery"><div class="stage">${stage}</div>${nav}</div>
    <div class="modal-info">
      <form method="dialog"><button class="icon-btn modal-close" autofocus aria-label="${esc(t('modal.close'))}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button></form>
      <div><p class="tag">${esc(t(`work.type.${p.type}`))} · ${esc(tags)}${p.year ? ` · ${p.year}` : ''}</p>
      <h2 id="modalTitle">${esc(title)}</h2></div>
      <p>${esc(pick(p.summary))}</p>
      ${p.note ? `<p class="note">${esc(pick(p.note))}</p>` : ''}
      ${hl ? `<div><h3>${esc(t('modal.highlights'))}</h3><ul class="points">${hl.map((h) => `<li>${esc(h)}</li>`).join('')}</ul></div>` : ''}
      <div><h3>${esc(t('modal.stack'))}</h3><ul class="chips">${p.stack.map((s) => `<li>${esc(skillLabel(s))}</li>`).join('')}</ul></div>
      ${actions ? `<div class="modal-actions">${actions}</div>` : ''}
      <p class="modal-hash mono">sha256("${esc(p.id)}") = ${toHex(sha256Bytes(p.id))}</p>
    </div>`;
}

function renderModal() {
  const p = PROJECTS.find((x) => x.id === modalState.id);
  if (p) $('#modalContent').innerHTML = modalHTML(p);
}

function openProject(id, opener) {
  const dlg = $('#projectModal');
  const p = PROJECTS.find((x) => x.id === id);
  if (!dlg || !p) return;
  modalState = { id, index: 0, opener: opener || document.activeElement };
  renderModal();
  if (!dlg.open) dlg.showModal();
  if (location.hash !== `#p/${id}`) history.replaceState(null, '', `#p/${id}`);
}

function initModal() {
  const dlg = $('#projectModal');
  if (!dlg) return;
  const move = (delta, to) => {
    const p = PROJECTS.find((x) => x.id === modalState.id);
    const n = p?.images?.length || 0;
    if (n < 2) return;
    modalState.index = to ?? (modalState.index + delta + n) % n;
    renderModal();
    $(to != null ? `[data-gal-to="${to}"]` : `[data-gal="${delta}"]`, dlg)?.focus();
  };
  dlg.addEventListener('click', (e) => {
    if (e.target === dlg) return dlg.close(); // clic en el fondo
    const g = e.target.closest('[data-gal]');
    if (g) move(Number(g.dataset.gal));
    const d = e.target.closest('[data-gal-to]');
    if (d) move(0, Number(d.dataset.galTo));
  });
  dlg.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') move(1);
    if (e.key === 'ArrowLeft') move(-1);
  });
  dlg.addEventListener('close', () => {
    if (location.hash.startsWith('#p/')) history.replaceState(null, '', location.pathname + location.search);
    modalState.opener?.focus?.({ preventScroll: true });
    modalState.id = null;
  });

  const fromHash = () => {
    const m = location.hash.match(/^#p\/([\w-]+)$/);
    if (m && PROJECTS.some((p) => p.id === m[1])) {
      $('#work')?.scrollIntoView({ behavior: 'instant' });
      openProject(m[1]);
    }
  };
  addEventListener('hashchange', fromHash);
  fromHash();
}

/* ───────────── Experiencia ───────────── */
function renderTimeline() {
  for (const [id, kind] of [['#timeline', 'work'], ['#leadership', 'leadership']]) {
    const el = $(id);
    if (el) el.innerHTML = jobsHTML(EXPERIENCE.filter((j) => j.kind === kind));
  }
}

function jobsHTML(list) {
  return list.map((j) => `<li class="job reveal">
    <p class="job-when">${esc(pick(j.period))}</p>
    <div>
      <h3>${esc(pick(j.role))} <span>· ${esc(pick(j.org))}</span></h3>
      <ul class="points">${pick(j.points).map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
      <ul class="chips">${j.tags.map((x) => `<li>${esc(skillLabel(x))}</li>`).join('')}</ul>
    </div>
  </li>`).join('');
}

/* ───────────── Competencias y destacados ───────────── */
const byId = (id) => PROJECTS.find((p) => p.id === id);

function renderServices() {
  const el = $('#servicesList');
  if (!el) return;
  el.innerHTML = SERVICES.map((sv, i) => {
    const c = sv[lang()];
    const proof = sv.proof.map(byId).filter(Boolean)
      .map((p) => `<li><button type="button" class="proof" data-open="${p.id}"><span class="proof-g">${glyphFor(p.id)}</span>${esc(titleOf(p))}</button></li>`).join('');
    return `<li class="service reveal">
      <span class="service-n mono">${String(i + 1).padStart(2, '0')}</span>
      <h3>${esc(c.t)}</h3>
      <p>${esc(c.d)}</p>
      <p class="proof-label mono">${esc(t('services.proof'))}</p>
      <ul class="proof-list">${proof}</ul>
    </li>`;
  }).join('');
}

function renderFeatured() {
  const el = $('#featuredGrid');
  if (!el) return;
  el.innerHTML = FEATURED.map(byId).filter(Boolean).map((p, i) => {
    const media = p.images?.length
      ? `<img src="${img(p.images[0], i === 0 ? '' : '-sm')}" alt="" loading="lazy" decoding="async">`
      : `<div class="glyph-art">${glyphFor(p.id)}</div>`;
    const metric = p.metric ? `<span class="card-metric"><b>${esc(p.metric.value)}</b>${esc(pick(p.metric))}</span>` : '';
    return `<li class="feature reveal" data-i="${i}">
      <div class="feature-media">${media}</div>
      <div class="feature-body">
        <p class="tag mono">${esc(p.cats.map((c) => pick(CATEGORIES.find((x) => x.id === c))).join(' · '))}</p>
        <h3>${esc(titleOf(p))}</h3>
        <p>${esc(pick(p.tagline))}</p>
        ${metric}
        <ul class="chips">${p.stack.slice(0, 4).map((x) => `<li>${esc(skillLabel(x))}</li>`).join('')}</ul>
      </div>
      <button class="card-btn" type="button" data-open="${p.id}"><span class="sr-only">${esc(t('work.open'))}: ${esc(titleOf(p))}</span></button>
    </li>`;
  }).join('');
}

function renderPortraitSig() {
  const el = $('#portraitSig');
  if (el) el.textContent = `sha256("Sahory Cano") · ${toHex(sha256Bytes('Sahory Cano')).slice(0, 12)}…`;
}

/* ───────────── Stack ───────────── */
const norm = (s) => s.toLowerCase().replace(/\s+/g, ' ').trim();
function projectsUsing(skill) {
  const k = norm(skill);
  return PROJECTS.filter((p) => (p.stack || []).some((s) => {
    const n = norm(s);
    return n === k || (k === '.net' && n.startsWith('asp.net')) || (k === 'asp.net core' && n === 'asp.net core 10');
  }));
}

function renderStack() {
  const el = $('#stackGrid');
  if (!el) return;
  el.innerHTML = SKILLS.map((g) => `<div class="stack-group reveal">
    <h3><span class="g">${glyphFor(g.id)}</span>${esc(pick(g))}</h3>
    <ul class="skill-list">${g.items.map((s) => {
      const n = projectsUsing(s).length;
      return n
        ? `<li><button class="skill" type="button" data-skill="${esc(s)}" title="${esc(t('stack.used', n))}">${esc(skillLabel(s))}<span class="n">${n}</span></button></li>`
        : `<li><span class="skill">${esc(skillLabel(s))}</span></li>`;
    }).join('')}</ul>
  </div>`).join('');
}

function initStack() {
  renderStack();
  $('#stackGrid')?.addEventListener('click', (e) => {
    const b = e.target.closest('[data-skill]');
    if (!b) return;
    setFilter({ cat: 'all', q: b.dataset.skill });
    $('#work')?.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  });
}

/* ───────────── Formación ───────────── */
let certIssuer = 'all';
let certsExpanded = false;
const CERT_PREVIEW = 8;
function renderEducation() {
  const deg = $('#degrees');
  if (deg) {
    deg.innerHTML = EDUCATION.map((d) => `<li class="degree reveal"><p class="when">${esc(d.period)}</p><h3>${esc(pick(d.title))}</h3><p>${esc(d.org)}</p></li>`).join('');
  }
  const issuers = ['all', ...new Set(CERTIFICATIONS.map((c) => c.issuer))];
  const tabs = $('#certTabs');
  if (tabs) {
    tabs.innerHTML = issuers.map((i) => {
      const n = i === 'all' ? CERTIFICATIONS.length : CERTIFICATIONS.filter((c) => c.issuer === i).length;
      return `<button class="filter" type="button" data-issuer="${esc(i)}" aria-pressed="${certIssuer === i}">${esc(i === 'all' ? t('edu.all') : i)}<span class="n">${n}</span></button>`;
    }).join('');
  }
  const list = $('#certList');
  if (list) {
    const certs = CERTIFICATIONS.filter((c) => certIssuer === 'all' || c.issuer === certIssuer);
    const capped = certIssuer === 'all' && !certsExpanded && certs.length > CERT_PREVIEW;
    const more = $('#moreCerts');
    if (more) {
      more.hidden = certIssuer !== 'all' || certs.length <= CERT_PREVIEW;
      more.setAttribute('aria-expanded', String(certsExpanded));
      more.textContent = certsExpanded ? t('work.less') : t('edu.more', certs.length);
    }
    list.innerHTML = (capped ? certs.slice(0, CERT_PREVIEW) : certs)
      .map((c) => `<li><span>${esc(c.name)}</span><span class="issuer">${esc(c.issuer)}</span><span class="yr">${c.year}</span></li>`).join('');
  }
}

function initEducation() {
  renderEducation();
  $('#moreCerts')?.addEventListener('click', (e) => { certsExpanded = !certsExpanded; renderEducation(); e.currentTarget.focus(); });
  $('#certTabs')?.addEventListener('click', (e) => {
    const b = e.target.closest('[data-issuer]');
    if (!b) return;
    certIssuer = b.dataset.issuer;
    renderEducation();
    $(`#certTabs [data-issuer="${CSS.escape(certIssuer)}"]`)?.focus();
  });
}

/* ───────────── Contacto, toast y huella de la página ───────────── */
function toast(msg) {
  const el = $('#toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => el.classList.remove('show'), 2200);
}

function initContact() {
  $('#copyEmail')?.addEventListener('click', async () => {
    const email = $('.mail-link')?.textContent.trim();
    try {
      await navigator.clipboard.writeText(email);
      toast(t('contact.copied'));
    } catch {
      location.href = `mailto:${email}`;
    }
  });
}

async function pageFingerprint() {
  const el = $('#pageHash');
  if (!el) return;
  try {
    const res = await fetch(location.pathname, { cache: 'force-cache' });
    const hex = toHex(sha256Bytes(await res.text()));
    el.textContent = `${hex.slice(0, 16)}…`;
    el.title = hex;
  } catch {
    el.textContent = '—';
  }
}

/* ───────────── Revelado ───────────── */
let revealer = null;
function observeReveals() {
  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    $$('.reveal').forEach((el) => el.classList.add('in'));
    return;
  }
  revealer ??= new IntersectionObserver((entries) => {
    entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('in'); revealer.unobserve(en.target); } });
  }, { rootMargin: '0px 0px -8% 0px' });
  $$('.reveal:not(.in)').forEach((el) => revealer.observe(el));
}

/* ───────────── Arranque ───────────── */
function renderLocalized() {
  renderServices();
  renderFeatured();
  renderFilters();
  renderGrid();
  renderTimeline();
  renderStack();
  renderEducation();
  if (modalState.id) renderModal();
  $$('.job, .stack-group, .degree, .service, .feature').forEach((el) => el.classList.add('in'));
}

applyStatic();
initChrome();
initLab();
initExplorer();
initModal();
renderServices();
renderFeatured();
renderPortraitSig();
renderTimeline();
initStack();
initEducation();
initContact();
observeReveals();
pageFingerprint();
onLangChange(renderLocalized);
