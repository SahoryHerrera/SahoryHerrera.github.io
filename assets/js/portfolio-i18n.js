/*
 * portfolio-i18n.js — inglés de la portada.
 * El español vive en index.html; en inglés se reemplazan textos y atributos
 * antes de que corran las animaciones. Para editar una traducción, busca aquí
 * el texto en español tal como aparece en el HTML.
 */

export function detectLang() {
  let l = null;
  try { l = new URLSearchParams(location.search).get('lang') || localStorage.getItem('lang'); } catch { /* sin almacenamiento */ }
  if (l !== 'es' && l !== 'en') l = (navigator.language || 'es').slice(0, 2) === 'en' ? 'en' : 'es';
  return l;
}

/* Textos simples y atributos (alt, aria-label, title, data-cursor): español → inglés. */
export const TEXT_EN = {
  'Saltar al contenido': 'Skip to content',
  'Portafolio ©': 'Portfolio ©',
  'Inicio': 'Home',
  'Sobre mí': 'About',
  'Experiencia': 'Experience',
  'Proyectos': 'Projects',
  'Habilidades': 'Skills',
  'Contacto': 'Contact',
  'Contáctame': 'Contact me',
  'Abierta a roles backend y full stack': 'Open to backend and full-stack roles',
  'Descargar CV': 'Download CV',
  'Ver proyectos': 'View projects',
  'proyectos de software, web y datos': 'software, web and data projects',
  'Años de experiencia en tecnología': 'Years of experience in technology',
  'Proyectos de software, web y datos': 'Software, web and data projects',
  'Sitios web entregados a clientes': 'Websites delivered to clients',
  'Certificaciones (Cisco, INSEAD, DeepLearning.AI)': 'Certifications (Cisco, INSEAD, DeepLearning.AI)',
  'Automatización': 'Automation',
  'IA aplicada': 'Applied AI',
  'Integración': 'Integration',
  'Análisis de datos': 'Data analysis',
  'Manifiesto': 'Manifesto',
  'Conóceme': 'Get to know me',
  'Mi enfoque': 'My approach',
  'Arquitectura por capas, validaciones y pruebas: software que se puede mantener y verificar.': 'Layered architecture, validation and tests: software that can be maintained and verified.',
  'Mi huella': 'My fingerprint',
  'Trayectoria': 'Career',
  'Portafolio': 'Portfolio',
  'Archivo': 'Archive',
  'Experiencia laboral, software propio, proyectos académicos y sitios para clientes.': 'Work experience, my own software, academic projects and client websites.',
  'Ver todos': 'See all',
  'Cómo trabajo': 'How I work',
  'Analizar': 'Analyze',
  'Entender el problema y los requerimientos': 'Understand the problem and the requirements',
  'Antes de escribir código defino qué se necesita, para quién y cómo se va a medir. Los agentes de IA me ayudan a explorar, pero las decisiones las valido yo.': 'Before writing code I define what is needed, for whom and how it will be measured. AI agents help me explore, but I validate the decisions.',
  'Requerimientos': 'Requirements',
  'Casos de uso': 'Use cases',
  'Criterios de aceptación': 'Acceptance criteria',
  'Diseñar': 'Design',
  'Arquitectura, datos y API': 'Architecture, data and APIs',
  'Modelo los datos, separo responsabilidades por capas y diseño contratos de API claros antes de implementarlos.': 'I model the data, separate responsibilities into layers and design clear API contracts before implementing them.',
  'Arquitectura por capas': 'Layered architecture',
  'Modelado SQL': 'SQL modeling',
  'Diseño de endpoints': 'Endpoint design',
  'Construir': 'Build',
  'Código limpio respaldado por pruebas': 'Clean code backed by tests',
  'Desarrollo en pasos pequeños, con validaciones, manejo de errores, pruebas automatizadas (xUnit) y commits descriptivos.': 'I work in small steps, with validation, error handling, automated tests (xUnit) and descriptive commits.',
  'Pruebas': 'Testing',
  'Revisión de código': 'Code review',
  'Integrar': 'Integrate',
  'Conectar, verificar y mejorar': 'Connect, verify and improve',
  'Integro servicios externos (pagos, autenticación, IA, blockchain), verifico el resultado y documento lo necesario para que otros puedan continuar.': 'I integrate external services (payments, authentication, AI, blockchain), verify the result and document what others need to carry on.',
  'Integraciones': 'Integrations',
  'Documentación': 'Documentation',
  'Mejora continua': 'Continuous improvement',
  'Sin porcentajes inventados: el número de cada anillo indica en cuántos proyectos y empleos de este portafolio usé esa tecnología.': 'No invented percentages: the number in each ring is how many projects and jobs in this portfolio used that technology.',
  '// también trabajo con:': '// I also work with:',
  'Formación': 'Education',
  'Educación': 'Degrees',
  'Ingeniería en Sistemas Computacionales': 'B.S. in Computer Systems Engineering',
  'Bachiller Técnico en Informática': 'Technical High School Diploma in Computing',
  'Programación, redes, soporte técnico y diseño de soluciones digitales.': 'Programming, networking, technical support and digital solution design.',
  'Idiomas': 'Languages',
  'Español nativo · Inglés avanzado C1': 'Native Spanish · Advanced English C1',
  'Respondo y trabajo en español o en inglés.': 'I reply and work in Spanish or English.',
  'Certificaciones': 'Certifications',
  'Hablemos': 'Let’s talk',
  'Escríbeme · Backend & Full Stack · Tegucigalpa ·': 'Write to me · Backend & Full Stack · Tegucigalpa ·',
  'Busco unirme a un equipo donde pueda aportar en backend, integración, automatización y datos, y seguir creciendo. También acepto proyectos y colaboraciones. Respondo en español o en inglés.': 'I’m looking to join a team where I can contribute to backend, integration, automation and data while I keep growing. I’m also open to projects and collaborations. I reply in Spanish or English.',
  'copiar': 'copy',
  'TELÉFONO': 'PHONE',
  'UBICACIÓN': 'LOCATION',
  'Tegucigalpa, Honduras · Remoto': 'Tegucigalpa, Honduras · Remote',
  'MI HORA LOCAL': 'MY LOCAL TIME',
  'Nombre': 'Name',
  '// MOTIVO': '// REASON',
  'Oportunidad laboral': 'Job opportunity',
  'Proyecto': 'Project',
  'Colaboración': 'Collaboration',
  'Otro': 'Other',
  'Cuéntame qué tienes en mente': 'Tell me what you have in mind',
  'Preparar correo': 'Prepare email',
  'Se abrirá tu aplicación de correo con el mensaje listo para enviar.': 'Your email app will open with the message ready to send.',
  'Trabajemos juntos ✦': 'Let’s work together ✦',
  '· Diseñado y desarrollado con cuidado': '· Designed and built with care',
  // Atributos
  'Principal': 'Main',
  'Sahory Cano, inicio': 'Sahory Cano, home',
  'Color de acento': 'Accent color',
  'Acento rosa': 'Pink accent',
  'Acento cian': 'Cyan accent',
  'Abrir menú': 'Open menu',
  'Correo electrónico': 'Email',
  'Fotografía de Sahory Cano': 'Photo of Sahory Cano',
  'Escribe un comando': 'Type a command',
  'Filtrar proyectos': 'Filter projects',
  'Escríbeme un correo': 'Email me',
  'Escribir': 'Write',
  'Volver arriba': 'Back to top',
};

/* Elementos con marcado interno (<em>, <strong>, enlaces). */
export const HTML_EN = {
  '.hero-desc': 'Computer Systems Engineer. I build software that <em>connects</em>, automates and leaves a mark: REST APIs with C# and .NET, SQL databases, React interfaces, integrations and thoughtfully applied artificial intelligence.',
  '#mf': 'I believe in technology that <em>connects</em> systems, <em>automates</em> processes and leaves a <em>mark</em>. I design reliable backends, integrate services and apply artificial intelligence with <em>judgment</em>, backing every delivery with tests.',
  '#sobre-mi .section-title': 'About <em>me</em>',
  '#experiencia .section-title': 'Where I’ve <em>worked</em>',
  '#proyectos .section-title': 'Featured <em>projects</em>',
  '#todos .section-title': 'All my <em>projects</em>',
  '#proceso .section-title': 'A <em>clear</em> process, end to end',
  '#habilidades .section-title': 'Tools I <em>use</em>',
  '#formacion .section-title': 'Always <em>learning</em>',
  '.contact-big': 'Have an opportunity? <em>Let’s build it.</em>',
  '.about-text > p:nth-of-type(1)': 'I’m <strong>Sahory Skarleth Cano Herrera</strong>, a Computer Systems Engineering graduate from UNITEC with experience in <strong>backend, REST APIs, SQL databases and full-stack development</strong>.',
  '.about-text > p:nth-of-type(2)': 'I have worked on projects involving generative AI, process automation, blockchain and machine learning. I use coding agents such as Claude Code, Codex and ChatGPT to analyze requirements, review code and validate solutions with tests. I’m driven by problem solving, software quality and continuous learning.',
  '.about-cards .card:nth-child(2) p': 'Type <code>huella</code> in the terminal: every text has its own unique SHA-256, just like every project I build.',
  '#timeline .t-item p': 'Software development, databases, networking and infrastructure. Graduation project: <a class="link" href="projects/docintegrity.html">DocIntegrity</a>.',
};

/* Textos generados por portfolio.js. */
export const UI = {
  es: {
    roles: ['Backend Developer', 'Full Stack Developer', 'Automatización de procesos', 'IA aplicada', 'Integración de sistemas'],
    kind: { work: 'Experiencia laboral', leadership: 'Liderazgo y voluntariado' },
    kindP: { case: 'Caso de estudio', build: 'Software', work: 'Experiencia laboral', client: 'Sitio para cliente' },
    shot: (t) => `Captura de ${t}`,
    caseOf: (t) => `Caso de estudio de ${t}`,
    visit: (t) => `Visitar ${t}`,
    codeOf: (t) => `Código de ${t} en GitHub`,
    moreEyebrow: '¿Quieres ver más?',
    moreTitle: (n) => `Explora los <em>${n} proyectos</em>`,
    moreText: 'Experiencia laboral, software, proyectos académicos y sitios para clientes.',
    moreBtn: 'Ver archivo →',
    cursorSee: 'Ver', cursorAll: 'Ver todo',
    less: 'Mostrar menos',
    allProjects: (n) => `Ver los ${n} proyectos`,
    allCerts: (n) => `Ver las ${n} certificaciones`,
    used: (p, j) => [p && `${p} ${p === 1 ? 'proyecto' : 'proyectos'}`, j && `${j} ${j === 1 ? 'empleo' : 'empleos'}`].filter(Boolean).join(' · '),
    loader: ['<b>$</b> dotnet run --project Portafolio', '<b>✓</b> conectando API', '<b>✓</b> cargando proyectos', '<b>✓</b> verificando huella sha256', '<b>→</b> listo.'],
    menuOpen: 'Abrir menú', menuClose: 'Cerrar menú',
    langBtn: 'EN', langLabel: 'EN — Switch to English',
    copied: 'Email copiado al portapapeles ✓', copyFail: 'No se pudo copiar, selecciónalo manualmente',
    mailOpened: 'Se abrió tu aplicación de correo con el mensaje listo ✓',
    lastLogin: (d) => `Último inicio de sesión: ${d} en Tegucigalpa`,
    locale: 'es-HN',
    chips: ['help', 'sobremi', 'stack', 'experiencia', 'huella Sahory Cano', 'contacto', 'clear'],
    notFound: (c) => `comando no encontrado: ${c}. Prueba con <b>help</b>`,
  },
  en: {
    roles: ['Backend Developer', 'Full Stack Developer', 'Process automation', 'Applied AI', 'Systems integration'],
    kind: { work: 'Work experience', leadership: 'Leadership & volunteering' },
    kindP: { case: 'Case study', build: 'Software', work: 'Work experience', client: 'Client website' },
    shot: (t) => `Screenshot of ${t}`,
    caseOf: (t) => `${t} case study`,
    visit: (t) => `Visit ${t}`,
    codeOf: (t) => `${t} source code on GitHub`,
    moreEyebrow: 'Want to see more?',
    moreTitle: (n) => `Explore all <em>${n} projects</em>`,
    moreText: 'Work experience, software, academic projects and client websites.',
    moreBtn: 'Open archive →',
    cursorSee: 'View', cursorAll: 'See all',
    less: 'Show less',
    allProjects: (n) => `See all ${n} projects`,
    allCerts: (n) => `See all ${n} certifications`,
    used: (p, j) => [p && `${p} ${p === 1 ? 'project' : 'projects'}`, j && `${j} ${j === 1 ? 'job' : 'jobs'}`].filter(Boolean).join(' · '),
    loader: ['<b>$</b> dotnet run --project Portfolio', '<b>✓</b> connecting API', '<b>✓</b> loading projects', '<b>✓</b> verifying sha256 fingerprint', '<b>→</b> ready.'],
    menuOpen: 'Open menu', menuClose: 'Close menu',
    langBtn: 'ES', langLabel: 'ES — Cambiar a español',
    copied: 'Email copied to clipboard ✓', copyFail: 'Could not copy, please select it manually',
    mailOpened: 'Your email app opened with the message ready ✓',
    lastLogin: (d) => `Last login: ${d} from Tegucigalpa`,
    locale: 'en-US',
    chips: ['help', 'about', 'stack', 'experience', 'fingerprint Sahory Cano', 'contact', 'clear'],
    notFound: (c) => `command not found: ${c}. Try <b>help</b>`,
  },
};

/* Aplica el inglés al HTML estático. */
export function translateStatic(root = document) {
  for (const [sel, html] of Object.entries(HTML_EN)) {
    const el = root.querySelector(sel);
    if (el) el.innerHTML = html;
  }
  const walker = document.createTreeWalker(root.body || root, NodeFilter.SHOW_TEXT);
  let n;
  while ((n = walker.nextNode())) {
    const key = n.nodeValue.trim();
    if (key && TEXT_EN[key]) n.nodeValue = n.nodeValue.replace(key, TEXT_EN[key]);
  }
  for (const attr of ['alt', 'aria-label', 'title', 'data-cursor']) {
    root.querySelectorAll(`[${attr}]`).forEach((el) => {
      const v = el.getAttribute(attr);
      if (TEXT_EN[v]) el.setAttribute(attr, TEXT_EN[v]);
    });
  }
}
