# sahoryherrera.github.io

Portafolio de **Sahory Skarleth Cano Herrera**, ingeniera en sistemas y desarrolladora backend y full stack: C#, .NET, API REST, SQL y React, con experiencia en automatización de procesos, IA aplicada, integración de sistemas y análisis de datos.

🔗 https://sahoryherrera.github.io

> *Tecnología que conecta, automatiza y deja huella.* La marca gira en torno a mi nombre y mi retrato; la **huella** SHA-256 (256 bits dibujados como 8 anillos de 32 segmentos, idea nacida en [DocIntegrity](https://github.com/SahoryHerrera/DocIntegrity)) es el elemento gráfico que la acompaña.

## Qué incluye

| Sección | Detalle |
| --- | --- |
| **Portada editorial** | Nombre y retrato protagonistas, con la huella como halo; eslogan y seis competencias. |
| **Qué hago** | Backend, full stack, automatización, IA aplicada, integración y datos, cada una con proyectos como evidencia. |
| **Trabajo seleccionado** | Cuatro proyectos destacados de áreas distintas. |
| **Mi huella** | Explica el símbolo y permite probar el SHA-256 en vivo (cuántos bits cambian con una letra). |
| **Caso de estudio** | [`projects/docintegrity.html`](projects/docintegrity.html): arquitectura, flujo, IA verificable, seguridad, API y capturas reales. |
| **Explorador de proyectos** | 31 proyectos (experiencia laboral, software, académicos y clientes) con filtros, búsqueda, enlaces profundos (`?cat=ai`, `?q=react`, `#p/docintegrity`) y galería accesible. |
| **Stack** | Cada tecnología enlaza con los proyectos que la usan; al hacer clic filtra el explorador. |
| **Bilingüe** | Español e inglés (`?lang=en`), recordado en el navegador. |
| **Temas** | Oscuro y claro, según la preferencia del sistema. |

## Tecnología

HTML, CSS y JavaScript con módulos ES nativos. **Sin frameworks ni paso de compilación**: GitHub Pages sirve el repositorio tal cual.

```
index.html                 Página principal
projects/docintegrity.html Caso de estudio
404.html                   Página de error (huella de la ruta)
about|portfolio|resume|contact.html  Redirecciones de las URL antiguas
assets/
  css/styles.css           Sistema de diseño (tokens, temas, componentes)
  js/fingerprint.js        SHA-256 síncrono + generador de huellas SVG
  js/i18n.js               Textos de la interfaz (es/en)
  js/data.js               Proyectos, experiencia, habilidades y certificaciones
  js/chrome.js             Tema, idioma, menú y navegación compartidos
  js/app.js                Página principal (explorador, modal, laboratorio)
  js/case.js               Páginas de caso de estudio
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
| `npm run test:e2e` | 46 comprobaciones en Chrome: teclado, filtros, modal y foco, galería, enlaces profundos, idioma, tema, laboratorio, redirecciones y menú móvil. |
| `npm run test:a11y` | axe-core (WCAG 2 A/AA) en todas las páginas, ambos temas e idiomas. |

Las pruebas de navegador necesitan el servidor local en marcha y Chrome instalado (`CHROME_PATH` para otra ruta).

Resultados al publicar: Lighthouse móvil 97–99 en rendimiento (CLS ≈ 0 gracias a fuentes de respaldo con métricas ajustadas) y 100 en accesibilidad, buenas prácticas y SEO; 0 infracciones de axe.

## Cómo actualizar el contenido

- **Agregar un proyecto:** añade un objeto en `PROJECTS` dentro de [`assets/js/data.js`](assets/js/data.js) con `id`, `type` (`case`, `build` o `client`), `cats`, `title`, `tagline`, `summary` (`es`/`en`), `stack`, `images` y `links`. Las imágenes van en `assets/img/` como `nombre.webp` y `nombre-sm.webp`. Sin imágenes, la tarjeta muestra la huella del proyecto.
- **Textos de la interfaz:** [`assets/js/i18n.js`](assets/js/i18n.js). Cada clave debe existir en `es` y `en` (lo comprueba `npm test`).
- **Cifras de la portada:** en `index.html` (`data-count`); `npm test` verifica que coincidan con los datos.
- **CV:** reemplaza `assets/docs/CV_Sahory_Cano_2026.pdf`.

## Privacidad de las capturas

Las capturas de DocIntegrity se tomaron de la aplicación real ejecutada localmente, con respuestas de API simuladas: usuario y documentos de demostración, sin credenciales ni datos personales. La captura de Heeyde Hidalgo Realtor se anonimizó antes de tomarla (fotografía desenfocada y teléfonos enmascarados).

## Contacto

sahoryherrera2233@gmail.com · [LinkedIn](https://www.linkedin.com/in/sahory-skarleth-cano-herrera-593a302b0) · [GitHub](https://github.com/SahoryHerrera)
