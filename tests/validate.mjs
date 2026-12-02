/*
 * Validación estática del portafolio. Sin dependencias: `node tests/validate.mjs`.
 * Comprueba enlaces e imágenes locales, paridad de traducciones, datos y el SHA-256.
 */
import { readFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { dirname, join, resolve, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');

// i18n.js lee document.documentElement al importarse.
globalThis.document = { documentElement: { lang: 'es' } };
const { STRINGS } = await import('../assets/js/i18n.js');
const { PROJECTS, CATEGORIES, CERTIFICATIONS, SKILLS, EXPERIENCE } = await import('../assets/js/data.js');
const { sha256, glyphSVG, sha256Bytes, bitDistance } = await import('../assets/js/fingerprint.js');

let failures = 0;
let passes = 0;
function check(name, ok, detail = '') {
  if (ok) { passes++; return; }
  failures++;
  console.error(`✗ ${name}${detail ? `\n    ${detail}` : ''}`);
}

function walk(dir, ext) {
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    if (f === '.git' || f === 'node_modules') return [];
    return statSync(p).isDirectory() ? walk(p, ext) : p.endsWith(ext) ? [p] : [];
  });
}

const htmlFiles = walk(ROOT, '.html');

/* 1. Enlaces y recursos locales */
for (const file of htmlFiles) {
  const html = readFileSync(file, 'utf8');
  const rel = relative(ROOT, file);
  const refs = [...html.matchAll(/(?:href|src|data-zoom)="([^"]+)"/g)].map((m) => m[1]);
  for (const ref of refs) {
    if (/^(https?:|mailto:|tel:|#|data:|javascript:)/.test(ref)) continue;
    const clean = ref.split(/[?#]/)[0];
    if (!clean) continue;
    const target = clean.startsWith('/') ? join(ROOT, clean) : join(dirname(file), clean);
    const exists = existsSync(target) && (statSync(target).isFile() || existsSync(join(target, 'index.html')));
    check(`${rel}: recurso local "${ref}"`, exists, `no existe ${relative(ROOT, target)}`);
  }
  // Anclas internas de la misma página
  const ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
  for (const [, anchor] of html.matchAll(/href="#([\w-]+)"/g)) {
    check(`${rel}: ancla #${anchor}`, ids.has(anchor));
  }
  // Enlaces externos que abren pestaña nueva deben llevar rel=noopener
  for (const [tag] of html.matchAll(/<a [^>]*target="_blank"[^>]*>/g)) {
    check(`${rel}: rel=noopener en ${tag.slice(0, 60)}…`, /rel="[^"]*noopener/.test(tag));
  }
  // Imágenes con alt
  for (const [tag] of html.matchAll(/<img\b[^>]*>/g)) {
    check(`${rel}: <img> con alt`, /\salt="/.test(tag), tag.slice(0, 80));
  }
  // Bloques de idioma emparejados
  const es = (html.match(/data-lang="es"/g) || []).length;
  const en = (html.match(/data-lang="en"/g) || []).length;
  check(`${rel}: bloques data-lang es/en emparejados`, es === en, `es=${es} en=${en}`);
  check(`${rel}: <html lang>`, /<html lang="(es|en)"/.test(html));
  check(`${rel}: <title>`, /<title>[^<]+<\/title>/.test(html));
}

/* 2. Traducciones */
const esKeys = Object.keys(STRINGS.es).sort();
const enKeys = Object.keys(STRINGS.en).sort();
check('i18n: mismas claves en es y en', JSON.stringify(esKeys) === JSON.stringify(enKeys),
  `solo es: ${esKeys.filter((k) => !enKeys.includes(k))} · solo en: ${enKeys.filter((k) => !esKeys.includes(k))}`);
for (const file of htmlFiles) {
  const html = readFileSync(file, 'utf8');
  for (const [, key] of html.matchAll(/data-i18n(?:-html|-alt)?="([^"]+)"/g)) {
    check(`${relative(ROOT, file)}: clave i18n "${key}"`, key in STRINGS.es);
  }
}

/* 3. Datos */
const ids = PROJECTS.map((p) => p.id);
check('datos: ids de proyecto únicos', new Set(ids).size === ids.length);
const catIds = new Set(CATEGORIES.map((c) => c.id));
for (const p of PROJECTS) {
  check(`datos: ${p.id} tiene categorías válidas`, p.cats.length > 0 && p.cats.every((c) => catIds.has(c)));
  check(`datos: ${p.id} tiene título, resumen y stack`, Boolean(p.title && p.summary?.es && p.summary?.en && p.stack?.length));
  check(`datos: ${p.id} tiene tagline es/en`, Boolean(p.tagline?.es && p.tagline?.en));
  for (const img of p.images || []) {
    for (const size of ['', '-sm']) {
      const f = join(ROOT, 'assets/img', `${img}${size}.webp`);
      check(`datos: imagen ${img}${size}.webp`, existsSync(f));
    }
  }
  for (const url of Object.values(p.links || {})) {
    if (!/^https?:/.test(url)) check(`datos: enlace local ${url}`, existsSync(join(ROOT, url)));
  }
  if (p.highlights) check(`datos: ${p.id} highlights es/en del mismo largo`, p.highlights.es.length === p.highlights.en.length);
}
for (const j of EXPERIENCE) check(`datos: experiencia ${JSON.stringify(j.org)} es/en`, j.points.es.length === j.points.en.length);
check('datos: grupos de habilidades no vacíos', SKILLS.every((g) => g.items.length));

/* 4. Cifras de la portada coinciden con los datos */
const index = readFileSync(join(ROOT, 'index.html'), 'utf8');
// Las cifras de la portada se identifican por la etiqueta que las acompaña.
const factOf = (label) => Number(index.match(new RegExp(`data-count="(\\d+)"[^>]*>[^<]*</b><small>${label}`))?.[1]);
const facts = { projects: factOf('Proyectos de software'), sites: factOf('Sitios web entregados'), certs: factOf('Certificaciones') };
check('cifras: la portada declara años, proyectos, sitios y certificaciones', Object.values(facts).every(Number.isFinite), JSON.stringify(facts));
check('cifras: la tarjeta flotante coincide con el total de proyectos', index.includes(`<b>${PROJECTS.length}</b>proyectos`));
check('portada: el CV enlazado existe', existsSync(join(ROOT, 'assets/docs/CV_Sahory_Cano_2026.pdf')));
const { TEXT_EN, HTML_EN, UI } = await import('../assets/js/portfolio-i18n.js');
for (const key of Object.keys(TEXT_EN)) {
  check(`i18n portada: "${key.slice(0, 40)}" existe en index.html`, index.includes(key) || index.includes(key.replace(/&/g, '&amp;')));
}
check('i18n portada: mismas claves de interfaz en es y en', JSON.stringify(Object.keys(UI.es).sort()) === JSON.stringify(Object.keys(UI.en).sort()));
check('i18n portada: hay traducciones de bloques con marcado', Object.keys(HTML_EN).length >= 10);
check('portada: sin datos de la plantilla de ejemplo', !/Tu Nombre|tucorreo@|tu-usuario|tu\.nombre/i.test(index));
check('cifras: certificaciones', facts.certs === CERTIFICATIONS.length, `${facts.certs} vs ${CERTIFICATIONS.length}`);
check('cifras: sitios de clientes', facts.sites === PROJECTS.filter((p) => p.type === 'client').length);
check('cifras: proyectos', facts.projects === PROJECTS.length, `${facts.projects} vs ${PROJECTS.length}`);
check('cifras: 215 pruebas en el caso de estudio', readFileSync(join(ROOT, 'projects/docintegrity.html'), 'utf8').includes('215 pruebas'));
const { SERVICES, FEATURED } = await import('../assets/js/data.js');
for (const sv of SERVICES) check(`competencia ${sv.id}: evidencia válida`, sv.proof.every((id) => ids.includes(id)) && sv.es.t && sv.en.t);
check('destacados válidos', FEATURED.every((id) => ids.includes(id)));
for (const j of EXPERIENCE) check(`experiencia: tipo válido`, ['work', 'leadership'].includes(j.kind));

/* 5. SHA-256 y huella */
const vectors = ['', 'abc', 'Sahory Cano', 'ñandú 🚀', 'x'.repeat(55), 'x'.repeat(56), 'x'.repeat(64), 'y'.repeat(1000)];
for (const v of vectors) {
  check(`sha256(${JSON.stringify(v.slice(0, 10))}…)`, sha256(v) === createHash('sha256').update(v).digest('hex'));
}
check('glyph: SVG determinista', glyphSVG(sha256Bytes('a')) === glyphSVG(sha256Bytes('a')));
check('glyph: entradas distintas producen huellas distintas', glyphSVG(sha256Bytes('a')) !== glyphSVG(sha256Bytes('b')));
check('bitDistance: idénticos = 0', bitDistance(sha256Bytes('a'), sha256Bytes('a')) === 0);
const d = bitDistance(sha256Bytes('Sahory Cano'), sha256Bytes('Sahory Cana'));
check('bitDistance: efecto avalancha razonable (80–176 bits)', d > 80 && d < 176, `d=${d}`);

console.log(`${passes} comprobaciones correctas, ${failures} fallidas`);
process.exit(failures ? 1 : 0);
