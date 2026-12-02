# sahoryherrera.github.io

Portafolio de **Sahory Skarleth Cano Herrera**, ingeniera en sistemas y desarrolladora backend y full stack: C#, .NET, API REST, SQL y React, con experiencia en automatización de procesos, IA aplicada, integración de sistemas y análisis de datos.

🔗 https://sahoryherrera.github.io

> *Tecnología que conecta, automatiza y deja huella.* La portada usa la plantilla elegida por Sahory (fondo de partículas, cursor personalizado, terminal interactiva y proyectos con scroll horizontal), llena con su información real.

## Qué incluye

| Sección | Detalle |
| --- | --- |
| **Portada** | Nombre animado, fotografía, roles rotativos, CV descargable y cifras reales (años, proyectos, sitios para clientes, certificaciones). |
| **Sobre mí + terminal** | Perfil y una terminal interactiva: `help`, `sobremi`, `stack`, `experiencia`, `contacto`, `cv` y `huella [texto]` (SHA-256 real). |
| **Experiencia** | Pestañas accesibles con teclado: REMAC, I Printy Fun, Grupo Más Limpio, RNP y Mujer Digital (liderazgo). |
| **Proyectos destacados** | Ocho proyectos con capturas reales en scroll horizontal. |
| **Archivo** | Los 31 proyectos con filtros por área y «ver todos». |
| **Habilidades** | Anillos con la cantidad real de proyectos y empleos donde se usó cada tecnología (sin porcentajes inventados). |
| **Formación** | UNITEC, Instituto San Francisco de Asís, idiomas y 21 certificaciones. |
| **Contacto** | El formulario prepara un correo en la aplicación del visitante (el sitio no tiene servidor). Hora local de Tegucigalpa. |
| **Bilingüe** | Español e inglés con el botón ES/EN (o `?lang=en`). La elección se recuerda y se comparte con el caso de estudio. |
| **Caso de estudio** | [`projects/docintegrity.html`](projects/docintegrity.html), con el mismo estilo de la plantilla: arquitectura, flujo, IA verificable, seguridad, API y capturas. |

## Tecnología

HTML, CSS y JavaScript con módulos ES nativos. **Sin frameworks ni paso de compilación**: GitHub Pages sirve el repositorio tal cual. Iconos de [Devicon](https://devicon.dev/) y fuentes de Google Fonts.

```
index.html                 Portada (plantilla)
projects/docintegrity.html Caso de estudio
404.html                   Página de error
about|portfolio|resume|contact.html  Redirecciones de las URL antiguas
assets/
  css/portfolio.css        Estilos de la portada (cambia colores en :root)
  css/case.css             Caso de estudio y 404, con las variables de la plantilla
  js/portfolio.js          Comportamiento de la portada
  js/portfolio-i18n.js     Inglés de la portada (el español está en index.html)
  js/data.js               Proyectos, experiencia y certificaciones (fuente única)
  js/fingerprint.js        SHA-256 síncrono + huellas SVG
  js/case.js               Caso de estudio: idioma, acento, índice y galería
  img/work/                Capturas de sitios (WebP, tamaño completo y -sm)
  img/docintegrity/        Capturas reales de DocIntegrity con datos de demostración
  docs/                    CV en PDF
tests/                     Validación estática, pruebas E2E y auditoría de accesibilidad
```

## Desarrollo local

```bash
npm install          # solo herramientas de prueba (opcional)
npm run serve        # http://localhost:5280
```

Sin Node, cualquier servidor estático sirve: `python -m http.server`.

## Pruebas

| Comando | Qué valida |
| --- | --- |
| `npm test` | Sin dependencias. Enlaces e imágenes locales, anclas, `alt`, `rel=noopener`, paridad de traducciones, integridad de los datos, cifras de la portada y vectores de SHA-256. También corre en GitHub Actions. |
| `npm run test:e2e` | 50 comprobaciones en Chrome: pantalla de carga, nombre y foto, pestañas de experiencia con teclado, proyectos, filtros, certificaciones, terminal (`huella` calcula el SHA-256 correcto), acento, formulario, redirecciones, menú móvil y desbordamiento en móvil. |
| `npm run test:a11y` | axe-core (WCAG 2 A/AA) en la portada, el caso de estudio y la página 404. |

Las pruebas de navegador necesitan el servidor local en marcha y Chrome instalado (`CHROME_PATH` para otra ruta).

Resultados: 0 infracciones de axe. Lighthouse móvil da 100 en buenas prácticas y SEO y 97 en accesibilidad (el texto decorativo de la cinta, marcado como `aria-hidden`). El rendimiento varía entre 50 y 78 por los efectos de la plantilla (pantalla de carga, partículas y animaciones continuas).

## Cómo actualizar el contenido

- **Agregar un proyecto:** añade un objeto en `PROJECTS` dentro de [`assets/js/data.js`](assets/js/data.js) con `id`, `type` (`case`, `build`, `work` o `client`), `cats`, `title`, `tagline`, `summary`, `stack`, `images` y `links`. Aparece automáticamente en el archivo; para destacarlo, agrega su `id` a `FEATURED` en `assets/js/portfolio.js`.
- **Roles del encabezado y anillos de habilidades:** `ROLES` y `SKILLS` en `assets/js/portfolio.js`.
- **Traducciones de la portada:** el español se edita en `index.html` y el inglés en `assets/js/portfolio-i18n.js` (`TEXT_EN` usa el texto en español como clave). `npm test` avisa si una clave ya no coincide con el HTML.
- **Colores:** variables en `:root` de `assets/css/portfolio.css` (acento rosa o cian).
- **Cifras de la portada:** en `index.html` (`data-count`); `npm test` verifica que coincidan con los datos.
- **CV:** reemplaza `assets/docs/CV_Sahory_Cano_2026.pdf`.

## Privacidad de las capturas

Las capturas de DocIntegrity se tomaron de la aplicación real ejecutada localmente, con respuestas de API simuladas: usuario y documentos de demostración, sin credenciales ni datos personales. La captura de Heeyde Hidalgo Realtor se anonimizó antes de tomarla (fotografía desenfocada y teléfonos enmascarados).

## Contacto

sahoryherrera2233@gmail.com · [LinkedIn](https://www.linkedin.com/in/sahory-skarleth-cano-herrera-593a302b0) · [GitHub](https://github.com/SahoryHerrera)
