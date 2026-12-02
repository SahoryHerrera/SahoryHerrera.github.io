/*
 * data.js — contenido del portafolio (ES / EN).
 * Fuente: CV 2026 y repositorios de GitHub. Las cifras se verificaron contra el código.
 */

export const LINKS = {
  email: 'sahoryherrera2233@gmail.com',
  phone: '+504 9708-8277',
  github: 'https://github.com/SahoryHerrera',
  linkedin: 'https://www.linkedin.com/in/sahory-skarleth-cano-herrera-593a302b0',
  cv: 'assets/docs/CV_Sahory_Cano_2026.pdf',
};

export const CATEGORIES = [
  { id: 'all', es: 'Todos', en: 'All' },
  { id: 'backend', es: 'Backend & APIs', en: 'Backend & APIs' },
  { id: 'web', es: 'Full stack & Web', en: 'Full stack & Web' },
  { id: 'ai', es: 'IA & Datos', en: 'AI & Data' },
  { id: 'automation', es: 'Automatización & Integración', en: 'Automation & Integration' },
  { id: 'blockchain', es: 'Blockchain', en: 'Blockchain' },
  { id: 'academic', es: 'Académicos', en: 'Academic' },
];

const wp = ['WordPress', 'HTML5', 'CSS3', 'JavaScript'];
const woo = ['WordPress', 'WooCommerce', 'PayPal', 'Stripe'];

/* type: 'case' (caso de estudio), 'build' (software propio), 'client' (sitio para cliente) */
export const PROJECTS = [
  {
    id: 'docintegrity',
    type: 'case',
    featured: true,
    year: 2026,
    cats: ['backend', 'ai', 'blockchain', 'automation'],
    title: 'DocIntegrity (Huella)',
    tagline: {
      es: 'Verificación documental con SHA-256, blockchain e IA local.',
      en: 'Document verification with SHA-256, blockchain and local AI.',
    },
    summary: {
      es: 'Proyecto de graduación (UNITEC 2026). Plataforma full stack que registra la huella SHA-256 de cada PDF en PostgreSQL y en un contrato inteligente, verifica si un archivo cambió y compara versiones de forma determinista. Un modelo local (Ollama) clasifica el documento y explica los cambios, pero la decisión de integridad siempre la toma la criptografía.',
      en: 'Graduation project (UNITEC 2026). A full-stack platform that stores the SHA-256 fingerprint of every PDF in PostgreSQL and in a smart contract, verifies whether a file changed and compares versions deterministically. A local model (Ollama) classifies documents and explains changes, but integrity is always decided by cryptography.',
    },
    highlights: {
      es: [
        'API REST en ASP.NET Core 10 con 12 endpoints, sesión JWT en cookie HttpOnly y protección CSRF.',
        'Control de acceso por propietario: cada consulta se filtra por la identidad autenticada (404 si el documento es ajeno).',
        'Registro de cada huella en un contrato Solidity (Hardhat) mediante Nethereum, con lectura del estado en la cadena activa.',
        'Comparación de versiones con un diff de Myers propio; la explicación de la IA se valida contra el resultado determinista.',
        '215 pruebas automatizadas con xUnit y 5 migraciones de EF Core versionadas.',
      ],
      en: [
        'ASP.NET Core 10 REST API with 12 endpoints, JWT session in an HttpOnly cookie and CSRF protection.',
        'Owner-based access control: every query is filtered by the authenticated identity (404 for other users’ documents).',
        'Each fingerprint is recorded in a Solidity contract (Hardhat) through Nethereum, with live on-chain status checks.',
        'Version comparison with a custom Myers diff; AI explanations are validated against the deterministic result.',
        '215 automated xUnit tests and 5 versioned EF Core migrations.',
      ],
    },
    stack: ['C#', 'ASP.NET Core', 'PostgreSQL', 'EF Core', 'React', 'Vite', 'Ollama', 'Solidity', 'Hardhat', 'Nethereum', 'JWT', 'xUnit'],
    images: ['docintegrity/panel', 'docintegrity/detalle', 'docintegrity/comparar', 'docintegrity/login-dark'],
    links: { repo: 'https://github.com/SahoryHerrera/DocIntegrity', case: 'projects/docintegrity.html' },
  },
  {
    id: 'crm-mas-limpio',
    type: 'work',
    year: '2021–2023',
    cats: ['backend', 'web', 'automation'],
    title: { es: 'CRM empresarial — Grupo Más Limpio', en: 'Business CRM — Grupo Más Limpio' },
    tagline: {
      es: 'Sistema CRM con módulos de ventas, clientes e inventario.',
      en: 'CRM system with sales, customer and inventory modules.',
    },
    summary: {
      es: 'Desarrollo de un sistema CRM personalizado como técnica informática de Grupo Más Limpio, con módulos de ventas, clientes e inventario. Formó parte de la digitalización de procesos de la empresa y de la mejora de la atención al cliente, junto con el mantenimiento de sitios web y bases de datos.',
      en: 'Built a custom CRM as IT technician at Grupo Más Limpio, with sales, customer and inventory modules. It was part of digitizing the company’s processes and improving customer service, alongside maintaining websites and databases.',
    },
    stack: ['CRM', 'Bases de datos', 'Aplicación web'],
    links: {},
  },
  {
    id: 'api-solicitudes',
    type: 'build',
    year: null,
    cats: ['backend', 'automation'],
    title: { es: 'API de gestión de solicitudes', en: 'Request management API' },
    tagline: {
      es: 'API REST por capas para el ciclo de vida de solicitudes.',
      en: 'Layered REST API for the full lifecycle of requests.',
    },
    summary: {
      es: 'API REST para registrar, consultar, actualizar y cerrar solicitudes. Arquitectura por capas (controladores, servicios, acceso a datos), validaciones de entrada, manejo centralizado de errores y endpoints documentados y probados con Swagger y Postman.',
      en: 'REST API to create, query, update and close requests. Layered architecture (controllers, services, data access), input validation, centralized error handling, and endpoints documented and tested with Swagger and Postman.',
    },
    stack: ['C#', 'ASP.NET Core', 'SQL Server', 'Swagger', 'Postman'],
    links: {},
  },
  {
    id: 'emotion-vit',
    type: 'build',
    year: null,
    cats: ['ai'],
    title: { es: 'Reconocimiento de emociones con IA', en: 'Emotion recognition with AI' },
    tagline: {
      es: 'Vision Transformer entrenado con PyTorch y aceleración CUDA.',
      en: 'Vision Transformer trained with PyTorch and CUDA acceleration.',
    },
    summary: {
      es: 'Entrenamiento y optimización de un modelo Vision Transformer para clasificar emociones en imágenes de rostros, con 89 % de precisión reportada en el conjunto de prueba. Preparación de datos, ajuste de hiperparámetros y entrenamiento en GPU (CUDA / cuDNN).',
      en: 'Training and tuning of a Vision Transformer that classifies emotions in face images, reaching 89% reported accuracy on the test set. Data preparation, hyperparameter tuning and GPU training (CUDA / cuDNN).',
    },
    metric: { value: '89 %', es: 'precisión en prueba', en: 'test accuracy' },
    stack: ['Python', 'PyTorch', 'Vision Transformer', 'CUDA', 'cuDNN'],
    links: {},
  },
  {
    id: 'nft-ai',
    type: 'build',
    year: null,
    cats: ['blockchain', 'ai'],
    title: { es: 'Plataforma de arte NFT con IA', en: 'AI-powered NFT art platform' },
    tagline: {
      es: 'Arte digital generado con IA y registrado como NFT.',
      en: 'AI-generated digital art minted as NFTs.',
    },
    summary: {
      es: 'Plataforma de arte digital que incorpora inteligencia artificial generativa en el proceso creativo y registra las obras como NFT en blockchain.',
      en: 'A digital art platform that brings generative AI into the creative process and records artworks as NFTs on a blockchain.',
    },
    stack: ['IA generativa', 'Blockchain', 'NFT'],
    links: {},
  },
  {
    id: 'sales-forecast',
    type: 'build',
    year: null,
    cats: ['ai', 'automation'],
    title: { es: 'Automatización de proyecciones de ventas', en: 'Automated sales forecasting' },
    tagline: {
      es: 'Pronósticos de ventas con Power BI e inteligencia artificial.',
      en: 'Sales forecasts with Power BI and artificial intelligence.',
    },
    summary: {
      es: 'Análisis histórico y proyección de ventas con Power BI e inteligencia artificial, orientado a automatizar la elaboración de pronósticos y reducir el trabajo manual en hojas de cálculo.',
      en: 'Historical analysis and sales projection with Power BI and AI, aimed at automating forecast preparation and reducing manual spreadsheet work.',
    },
    stack: ['Power BI', 'Excel', 'IA'],
    links: {},
  },
  {
    id: 'nfc-contracts',
    type: 'build',
    year: null,
    cats: ['blockchain'],
    title: { es: 'Contratos y productos NFC', en: 'NFC products & smart contracts' },
    tagline: {
      es: 'Trazabilidad de transacciones de productos con blockchain.',
      en: 'Blockchain traceability for product transactions.',
    },
    summary: {
      es: 'Proyecto académico que vincula productos con etiquetas NFC a contratos inteligentes para registrar y consultar la trazabilidad de sus transacciones.',
      en: 'Academic project linking NFC-tagged products to smart contracts in order to record and query the traceability of their transactions.',
    },
    stack: ['Blockchain', 'Contratos inteligentes', 'NFC'],
    links: {},
  },
  {
    id: 'rust-compiler',
    type: 'build',
    year: 2026,
    cats: ['academic'],
    title: { es: 'Compilador de un subconjunto de Rust', en: 'Rust-subset compiler' },
    tagline: {
      es: 'Análisis léxico y sintáctico con Flex y Bison, AST en C++17.',
      en: 'Lexing and parsing with Flex and Bison, AST in C++17.',
    },
    summary: {
      es: 'Compilador para un subconjunto de Rust (funciones, tipos, condicionales y ciclos while/for) con analizador léxico en Flex, gramática en Bison, árbol de sintaxis abstracta en C++17, batería de casos de prueba e interfaz de escritorio en Python (Tkinter).',
      en: 'Compiler for a Rust subset (functions, types, conditionals and while/for loops) with a Flex lexer, a Bison grammar, an abstract syntax tree in C++17, a test-case suite and a Python (Tkinter) desktop UI.',
    },
    stack: ['C++17', 'Flex', 'Bison', 'Python', 'Tkinter'],
    links: { repo: 'https://github.com/SahoryHerrera/proyecto_compiladoresI' },
  },
  {
    id: 'minic',
    type: 'build',
    year: null,
    cats: ['academic'],
    title: { es: 'Compilador MiniC', en: 'MiniC compiler' },
    tagline: {
      es: 'Análisis léxico, sintáctico y semántico con ANTLR4.',
      en: 'Lexical, syntactic and semantic analysis with ANTLR4.',
    },
    summary: {
      es: 'Compilador para el lenguaje MiniC desarrollado en Java con ANTLR4: gramática, recorrido del árbol y validaciones semánticas (tipos, ámbitos y declaraciones).',
      en: 'Compiler for the MiniC language built in Java with ANTLR4: grammar, tree walking and semantic checks (types, scopes and declarations).',
    },
    stack: ['Java', 'ANTLR4', 'IntelliJ IDEA'],
    links: {},
  },
  {
    id: 'bugtracker',
    type: 'build',
    year: 2022,
    cats: ['academic', 'backend'],
    title: 'BugTracker',
    tagline: {
      es: 'Gestión de incidencias con roles y SQL Server.',
      en: 'Issue tracking with roles and SQL Server.',
    },
    summary: {
      es: 'Sistema de seguimiento de errores con roles (administrador, QA y desarrollador), consultas parametrizadas contra SQL Server y notificaciones por correo.',
      en: 'Bug-tracking system with roles (admin, QA and developer), parameterized SQL Server queries and email notifications.',
    },
    stack: ['Java', 'SQL Server', 'JDBC'],
    links: { repo: 'https://github.com/SahoryHerrera/Proyecto_TBI' },
  },
  {
    id: 'quinielas',
    type: 'build',
    year: 2023,
    cats: ['academic'],
    title: { es: 'Sistema de quinielas', en: 'Football pool system' },
    tagline: {
      es: 'Registro y consulta de apuestas deportivas con MongoDB.',
      en: 'Recording and querying football pools with MongoDB.',
    },
    summary: {
      es: 'Aplicación de escritorio para administrar quinielas de fútbol: equipos, partidos, árbitros y apuestas, con persistencia en MongoDB.',
      en: 'Desktop application to manage football pools: teams, matches, referees and bets, persisted in MongoDB.',
    },
    stack: ['Java', 'MongoDB', 'Swing'],
    links: { repo: 'https://github.com/SahoryHerrera/TBDII_proyect1' },
  },
  {
    id: 'inventario',
    type: 'build',
    year: null,
    cats: ['academic', 'web'],
    title: { es: 'Sistema de inventarios', en: 'Inventory system' },
    tagline: {
      es: 'Gestión de productos con React y MongoDB.',
      en: 'Product management with React and MongoDB.',
    },
    summary: {
      es: 'Aplicación web para gestionar productos e inventario, con interfaz en React y almacenamiento en MongoDB.',
      en: 'Web application to manage products and stock, with a React interface and MongoDB storage.',
    },
    stack: ['React', 'JavaScript', 'MongoDB'],
    links: {},
  },
  {
    id: 'wonderstay',
    type: 'build',
    year: 2023,
    cats: ['web', 'academic'],
    title: 'WonderStay',
    tagline: {
      es: 'Prototipo de app móvil de reservas (UX/UI, en equipo).',
      en: 'Mobile booking app prototype (UX/UI, team project).',
    },
    summary: {
      es: 'Diseño de experiencia de usuario y prototipo de una aplicación móvil para descubrir y reservar alojamientos, desarrollado en equipo para la clase de Experiencia de Usuario.',
      en: 'UX design and prototype of a mobile app to discover and book stays, built as a team for the User Experience course.',
    },
    stack: ['UX/UI', 'Prototipado'],
    images: ['work/wonderstay'],
    links: { live: 'https://nisariv.github.io/WonderStay/' },
  },
  /* ---------- Sitios web para clientes ---------- */
  client('iprintyfun', 'I Printy Fun', 'https://iprintyfun.com/', ['web', 'automation'], woo, 'Agencia de diseño y marketing digital en Utah.', 'Design and digital marketing agency in Utah.'),
  client('freezetech', 'Freezetech USA', 'https://freezetechusa.com/', ['web', 'automation'], woo, 'Tienda de electrodomésticos reacondicionados con financiamiento.', 'Refurbished appliance store with financing options.'),
  client('grupo-persa', 'Grupo Persa', 'https://grupo-persa.com/', ['web', 'automation'], woo, 'Comercio electrónico de moda y artículos para eventos.', 'E-commerce for fashion and event products.'),
  { ...client('fun-in-a-click', 'Fun In A Click', null, ['web', 'automation'], woo, 'Reservas en línea de inflables y artículos para fiestas.', 'Online booking for inflatables and party rentals.'), note: { es: 'El sitio está temporalmente fuera de línea; la captura muestra el trabajo entregado.', en: 'The site is temporarily offline; the screenshot shows the delivered work.' } },
  client('vcards', 'Vcards', 'https://vcards.iprintyfun.com/', ['web', 'automation'], woo, 'Tienda de tarjetas de presentación digitales de metal con NFC.', 'Store for premium metal NFC digital business cards.'),
  client('infinity-technology', 'Infinity Technology', null, ['web', 'automation'], woo, 'Tienda en línea de tecnología y accesorios.', 'Online store for technology and accessories.'),
  { ...client('heeyde-hidalgo', 'Heeyde Hidalgo Realtor', 'https://heeydehidalgorealtor.com', ['web'], wp, 'Sitio bilingüe de bienes raíces en Nueva York y Panamá.', 'Bilingual real estate website for New York and Panama.'), note: { es: 'Captura anonimizada: se ocultaron la fotografía y el teléfono de la persona que aparece en el sitio.', en: 'Anonymized screenshot: the photo and phone number of the person featured are hidden.' } },
  client('angys-cleaning', 'Angy’s Cleaning', 'https://angyscleaning.com', ['web'], wp, 'Sitio para empresa de limpieza en California.', 'Website for a California cleaning company.'),
  client('guaranteed-waterproof', 'Guaranteed Waterproofing', null, ['web'], wp, 'Sitio corporativo de impermeabilización comercial.', 'Corporate site for commercial waterproofing.'),
  client('guaranteed-xs', 'Guaranteed XS', 'https://guaranteedxs.com/', ['web'], wp, 'Sitio corporativo para empresa de protección de estructuras.', 'Corporate site for a structural protection company.'),
  client('dcc-arquitectos', 'DCC Arquitectos', 'https://dccarquitectos.com/', ['web'], wp, 'Diseño y construcción arquitectónica en Panamá.', 'Architecture and construction studio in Panama.'),
  client('utex-builder', 'Utex Builder Exteriors', 'https://utexbuilderexteriors.com/', ['web'], wp, 'Constructora de exteriores residenciales en Utah.', 'Residential exterior contractor in Utah.'),
  client('build-claad', 'CLAAD', 'https://buildclaad.com/', ['web'], wp, 'Expertos en revestimientos exteriores en Utah.', 'Exterior cladding experts in Utah.'),
  client('monteco-build', 'Monteco Build', 'https://montecobuild.com/', ['web'], wp, 'Servicios de construcción en Idaho.', 'Construction services across Idaho.'),
  client('r2-landscape', 'R2 Landscape', 'https://r2landscape.com/', ['web'], wp, 'Paisajismo y espacios exteriores con formulario de cotización.', 'Landscaping and outdoor living with a quote form.'),
  client('onsite-waste', 'On Site Waste Services', 'https://onsitewasteservices.com/', ['web'], wp, 'Servicios de manejo de residuos y contenedores.', 'Waste management and dumpster services.'),
  client('zermenos', 'Zermeño’s', 'https://lenzermenos.com/', ['web'], wp, 'Sitio para empresa familiar de remolque y servicio automotriz.', 'Website for a family towing and auto business.'),
  client('stargaming', 'StarGaming', 'https://github.com/SahoryHerrera/Stargamer.github.io', ['web', 'academic'], ['HTML5', 'CSS3', 'JavaScript'], 'Tienda conceptual de equipos gamer.', 'Concept store for gaming gear.', 'repo', 'build'),
];

function client(id, title, url, cats, stack, es, en, linkKind = 'live', type = 'client') {
  return {
    id,
    type,
    year: null,
    cats,
    title,
    tagline: { es, en },
    summary: type === 'client'
      ? {
        es: `${es} Diseño y desarrollo responsivo, configuración del CMS, optimización de rendimiento y mantenimiento del sitio.`,
        en: `${en} Responsive design and development, CMS setup, performance tuning and ongoing maintenance.`,
      }
      : {
        es: `${es} Sitio estático responsivo maquetado a mano con HTML, CSS y JavaScript.`,
        en: `${en} Hand-built responsive static site with HTML, CSS and JavaScript.`,
      },
    stack,
    images: [`work/${id}`],
    links: url ? { [linkKind]: url } : {},
  };
}

/* kind: 'work' (experiencia laboral) o 'leadership' (liderazgo y voluntariado). */
export const EXPERIENCE = [
  {
    kind: 'work',
    org: 'REMAC',
    role: { es: 'Pasante de Desarrollo .NET', en: '.NET Development Intern' },
    period: { es: 'Jun. – Nov. 2026', en: 'Jun – Nov 2026' },
    points: {
      es: [
        'Desarrollo y mantenimiento de aplicaciones backend con C#, .NET y ASP.NET.',
        'Creación, consumo e integración de API REST; consultas SQL para la gestión de datos.',
        'Pruebas funcionales, diagnóstico de errores y mejoras en aplicaciones existentes.',
      ],
      en: [
        'Built and maintained backend applications with C#, .NET and ASP.NET.',
        'Created, consumed and integrated REST APIs; wrote SQL queries for data management.',
        'Functional testing, bug diagnosis and improvements to existing applications.',
      ],
    },
    tags: ['C#', '.NET', 'ASP.NET', 'REST', 'SQL'],
  },
  {
    kind: 'work',
    org: 'I Printy Fun',
    role: { es: 'Diseñadora web, desarrolladora y soporte técnico', en: 'Web Designer, Developer & Technical Support' },
    period: { es: 'Mar. 2023 – Nov. 2025', en: 'Mar 2023 – Nov 2025' },
    points: {
      es: [
        'Desarrollo de sitios responsivos y tiendas en línea con WordPress y WooCommerce para la agencia y sus clientes.',
        'Creación de plugins personalizados y configuración de productos, envíos y lógica de negocio.',
        'Integración de pasarelas de pago (PayPal, Stripe) y automatización de pedidos.',
        'Diagnóstico de incidencias, optimización de rendimiento y mantenimiento de plataformas digitales.',
      ],
      en: [
        'Built responsive websites and online stores with WordPress and WooCommerce for the agency and its clients.',
        'Created custom plugins and configured products, shipping and business logic.',
        'Integrated payment gateways (PayPal, Stripe) and automated order processing.',
        'Incident diagnosis, performance tuning and maintenance of digital platforms.',
      ],
    },
    tags: ['WordPress', 'WooCommerce', 'PayPal', 'Stripe', 'Automatización'],
  },
  {
    kind: 'work',
    org: 'Grupo Más Limpio',
    role: { es: 'Técnica informática', en: 'IT Technician' },
    period: { es: '2021 – 2023', en: '2021 – 2023' },
    points: {
      es: [
        'Desarrollo de un sistema CRM personalizado con módulos de ventas, clientes e inventario.',
        'Digitalización de procesos de la empresa y mejora de la atención al cliente mediante soluciones web.',
        'Soporte técnico y mantenimiento de sitios web y bases de datos.',
      ],
      en: [
        'Built a custom CRM with sales, customer and inventory modules.',
        'Digitized company processes and improved customer service through web solutions.',
        'Technical support and maintenance of websites and databases.',
      ],
    },
    tags: ['CRM', 'Bases de datos', 'Automatización', 'Soporte'],
  },
  {
    kind: 'work',
    org: { es: 'Registro Nacional de las Personas', en: 'National Registry of Persons (RNP)' },
    role: { es: 'Practicante de soporte técnico', en: 'Technical Support Intern' },
    period: { es: 'Ago. – Oct. 2018', en: 'Aug – Oct 2018' },
    points: {
      es: ['Soporte a equipos y redes, cableado Ethernet y extracción, preprocesamiento y limpieza de información.'],
      en: ['Hardware and network support, Ethernet cabling, and data extraction, preprocessing and cleaning.'],
    },
    tags: ['Redes', 'Soporte', 'Datos'],
  },
  {
    kind: 'leadership',
    org: 'Mujer Digital',
    role: { es: 'Tutora de ciberseguridad', en: 'Cybersecurity Tutor' },
    period: { es: '2022', en: '2022' },
    points: {
      es: [
        'Capacitación a mujeres en ciberseguridad, redes y gestión de vulnerabilidades.',
        'Asesoría en herramientas digitales para el desarrollo profesional.',
      ],
      en: [
        'Trained women in cybersecurity, networking and vulnerability management.',
        'Advised participants on digital tools for professional growth.',
      ],
    },
    tags: ['Ciberseguridad', 'Mentoría'],
  },
];

export const SKILLS = [
  { id: 'backend', es: 'Backend & APIs', en: 'Backend & APIs', items: ['C#', '.NET', 'ASP.NET Core', 'ASP.NET', 'REST', 'Swagger', 'Postman', 'JWT'] },
  { id: 'data', es: 'Datos', en: 'Data', items: ['SQL Server', 'PostgreSQL', 'EF Core', 'MySQL', 'MongoDB', 'Power BI', 'Excel'] },
  { id: 'frontend', es: 'Frontend', en: 'Frontend', items: ['React', 'JavaScript', 'HTML5', 'CSS3', 'Bootstrap', 'Vite'] },
  { id: 'ai', es: 'IA aplicada', en: 'Applied AI', items: ['Ollama', 'IA generativa', 'Python', 'PyTorch', 'Vision Transformer', 'CUDA', 'Salidas JSON validadas', 'Mitigación de prompt injection'] },
  { id: 'chain', es: 'Blockchain', en: 'Blockchain', items: ['Solidity', 'Hardhat', 'Nethereum'] },
  { id: 'quality', es: 'Calidad & arquitectura', en: 'Quality & architecture', items: ['xUnit', 'POO', 'Arquitectura por capas', 'Validaciones', 'Depuración', 'Documentación', 'Scrum'] },
  { id: 'langs', es: 'Lenguajes & compiladores', en: 'Languages & compilers', items: ['Java', 'C++', 'ANTLR4', 'Flex', 'Bison'] },
  { id: 'platform', es: 'Plataformas & seguridad', en: 'Platforms & security', items: ['Git', 'GitHub', 'Docker (básico)', 'Firebase', 'WordPress', 'WooCommerce', 'Seguridad de endpoints', 'Redes'] },
];

/* Traducciones de nombres de habilidades que no son nombres propios. */
export const SKILL_EN = {
  'IA generativa': 'Generative AI',
  'Salidas JSON validadas': 'Validated JSON outputs',
  'Mitigación de prompt injection': 'Prompt-injection mitigation',
  'Prototipado': 'Prototyping',
  'Contratos inteligentes': 'Smart contracts',
  'POO': 'OOP',
  'Arquitectura por capas': 'Layered architecture',
  'Validaciones': 'Validation',
  'Depuración': 'Debugging',
  'Documentación': 'Documentation',
  'Docker (básico)': 'Docker (basic)',
  'Seguridad de endpoints': 'Endpoint security',
  'Redes': 'Networking',
  'Soporte': 'Support',
  'Datos': 'Data',
  'Ciberseguridad': 'Cybersecurity',
  'Mentoría': 'Mentoring',
  'Automatización': 'Automation',
  'Bases de datos': 'Databases',
  'Aplicación web': 'Web application',
  'IA': 'AI',
};

export const EDUCATION = [
  {
    org: 'UNITEC',
    title: { es: 'Ingeniería en Sistemas Computacionales', en: 'B.S. in Computer Systems Engineering' },
    period: '2020 – 2026',
  },
  {
    org: 'Instituto San Francisco de Asís',
    title: { es: 'Bachiller Técnico en Informática', en: 'Technical High School Diploma in Computing' },
    period: '2016 – 2018',
  },
];

export const CERTIFICATIONS = [
  ['Generative AI and Blockchain', 'INSEAD', 2026],
  ['Generative AI for Everyone', 'DeepLearning.AI', 2026],
  ['Programar en Python', 'INFOP', 2025],
  ['Conociendo la Big Data', 'INFOP', 2025],
  ['Base de Datos MySQL', 'INFOP', 2025],
  ['EF SET English Certificate 67/100 (C1 Advanced)', 'EF SET', 2024],
  ['Introduction to IoT', 'Cisco', 2024],
  ['Introduction to Data Science', 'Cisco', 2024],
  ['Cisco Certified Support Technician Cybersecurity (CCST)', 'Cisco', 2024],
  ['Cyber Threat Management', 'Cisco', 2024],
  ['Network Defense', 'Cisco', 2024],
  ['Endpoint Security', 'Cisco', 2024],
  ['Networking Devices and Initial Configuration', 'Cisco', 2024],
  ['Networking Basics', 'Cisco', 2024],
  ['Introduction to Cybersecurity', 'Cisco', 2024],
  ['Diseño Web HTML5 y WordPress', 'INFOP', 2024],
  ['MS Excel Básico', 'INFOP', 2024],
  ['Publicidad Creativa', 'INFOP', 2024],
  ['CCNA: Introduction to Networks', 'Cisco', 2023],
  ['Innovar', 'Coursera', 2022],
  ['C++', 'Sololearn', 2021],
].map(([name, issuer, year]) => ({ name, issuer, year }));

/* Competencias profesionales; `proof` enlaza proyectos que las demuestran. */
export const SERVICES = [
  {
    id: 'backend',
    es: { t: 'Backend y API', d: 'API REST con C#, .NET y ASP.NET Core: arquitectura por capas, validaciones, autenticación, manejo de errores y pruebas automatizadas.' },
    en: { t: 'Backend & APIs', d: 'REST APIs with C#, .NET and ASP.NET Core: layered architecture, validation, authentication, error handling and automated tests.' },
    proof: ['docintegrity', 'api-solicitudes', 'bugtracker'],
  },
  {
    id: 'web',
    es: { t: 'Desarrollo full stack', d: 'De la base de datos a la interfaz: React y JavaScript en el frontend, SQL y .NET en el backend, y comercio electrónico con WordPress y WooCommerce.' },
    en: { t: 'Full-stack development', d: 'From database to interface: React and JavaScript on the front end, SQL and .NET on the back end, plus e-commerce with WordPress and WooCommerce.' },
    proof: ['docintegrity', 'iprintyfun', 'inventario'],
  },
  {
    id: 'automation',
    es: { t: 'Automatización de procesos', d: 'Digitalización de procesos de negocio: CRM a medida, pedidos automatizados y pronósticos que reemplazan trabajo manual.' },
    en: { t: 'Process automation', d: 'Digitizing business processes: custom CRM, automated order handling and forecasts that replace manual work.' },
    proof: ['crm-mas-limpio', 'sales-forecast', 'iprintyfun'],
  },
  {
    id: 'ai',
    es: { t: 'Inteligencia artificial aplicada', d: 'Modelos locales con salidas JSON validadas, mitigación de prompt injection, visión por computadora y uso responsable de IA generativa.' },
    en: { t: 'Applied AI', d: 'Local models with validated JSON output, prompt-injection mitigation, computer vision and responsible use of generative AI.' },
    proof: ['docintegrity', 'emotion-vit', 'nft-ai'],
  },
  {
    id: 'integration',
    es: { t: 'Integración de sistemas', d: 'Conexión entre servicios: API de terceros, pasarelas de pago, inicio de sesión con Google y contratos inteligentes.' },
    en: { t: 'Systems integration', d: 'Connecting services: third-party APIs, payment gateways, Google sign-in and smart contracts.' },
    proof: ['docintegrity', 'freezetech', 'nfc-contracts'],
  },
  {
    id: 'data',
    es: { t: 'Análisis de datos', d: 'Consultas SQL, modelado de datos, limpieza y preparación de información, y tableros en Power BI para tomar decisiones.' },
    en: { t: 'Data analysis', d: 'SQL queries, data modeling, data cleaning and preparation, and Power BI dashboards that support decisions.' },
    proof: ['sales-forecast', 'emotion-vit', 'crm-mas-limpio'],
  },
];

export const FEATURED = ['docintegrity', 'iprintyfun', 'emotion-vit', 'sales-forecast'];
