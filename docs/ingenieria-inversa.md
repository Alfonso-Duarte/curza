# Ingeniería inversa · Platzi (Catálogo y Rutas de Aprendizaje)

> Historia H1.1. Estudia el sitio con las DevTools del navegador (F12) y documenta al menos
> 10 hallazgos con capturas. Guarda las capturas en `docs/img/`.
>
> Reglas: se recrea la experiencia, no la marca. No descargues sus archivos; no recrees
> pantallas de inicio de sesión ni de pago.

## 1. Estructura (pestaña Elements)

- **Etiquetas semánticas presentes:** Utiliza `<header>` para la barra superior fija (`#micro-ui.public-header`) y el encabezado de sección (`#courses-header`), `<main>` (`._Courses_7732bef`) para el contenedor principal del catálogo, `<article>` para tarjetas de eventos en vivo, listas semánticas `<ul>` / `<li>` para agrupar escuelas, rutas y cursos, y `<footer>` al pie.
- **Etiquetas semánticas ausentes o mejorables:** El contenedor raíz del layout (`._BaseLayout_fdb6677`) envuelve el contenido central en un `<div>` genérico antes de llegar a `<main>`, los enlaces de navegación superior se agrupan dentro de `<div>` en lugar de una etiqueta `<nav>` explícita, y el pie del `<body>` acumula más de una veintena de etiquetas `<script>` de terceros.
- **Organización del layout (Flexbox y Grid):**
  - **Flexbox (`display: flex`):** Se usa en la barra de navegación superior, en las filas de metadatos dentro de cada tarjeta (profesor y nivel) y en la alineación interna de cada tarjeta de curso (`<a class="Card-module_Card...">`).
  - **CSS Grid (`display: grid`):** Se aplica en el contenedor principal de la página y en la cuadrícula de cursos de cada ruta (`._CourseLearningPath__courses_de247e7`), pasando de **1 columna** en móvil (**375 px**) a **2 columnas** en el catálogo de escritorio (**1280 px**).

## 2. Sistema de diseño (pestaña Elements → Computed)

| Elemento | Valor |
| --- | --- |
| Color principal | `#0AE98A` (verde acento en logotipo, indicadores y botón *Acceder*) |
| Color de fondo | `#121212` / `#0C162B` (tema oscuro `sinapsis-dark`) y `#252726` (superficie de tarjetas) |
| Tipografía de títulos | `"Bricolage Grotesque", sans-serif` (`font-weight: 600` / `700`) |
| Tipografía de texto | `"Bricolage Grotesque", sans-serif` (`color: #DCE5E4` / `rgb(220, 229, 228)`) |
| Tamaño base del texto | `16px` (`line-height: 24px`, `letter-spacing: 0.1008px`) en títulos de tarjeta |
| Espaciado típico | `16px` (`1rem`) y `24px` (`1.5rem`) entre tarjetas y bloques de ruta |
| Radio de bordes | `12px`–`16px` (`data-radius="xl"`) en tarjetas; `9999px` (píldora) en botones y etiquetas |

## 3. Red (pestaña Network → Fetch/XHR)

- **Peticiones al cargar:** En la carga inicial de `/cursos/` se registran **24 peticiones `Fetch/XHR`** (de 266 solicitudes totales y `1598 kB` transferidos). El catálogo principal viene pre-renderizado desde el servidor (SSR) en el HTML, mientras que en segundo plano se consultan endpoints como `events/?featured=true`, `lives/`, `banner-data/`, `state/` y `user/` (que responde `403` al navegar sin sesión), además de múltiples llamadas de telemetría (`collect?...`).
- **Formato de los datos (JSON):** Las APIs internas siguen un esquema paginado (`count`, `next`, `previous`, `results`) donde cada ítem expone sus metadatos y requisitos previos:

```json
{
  "count": 29,
  "next": null,
  "previous": null,
  "results": [
    {
      "id": 144,
      "slug": "curso-en-vivo-de-logica-de-programacion",
      "title": "Curso en vivo de Lógica de programación",
      "is_course": true,
      "access": "every_one",
      "requirements": [
        "No necesitas conocimientos técnicos o de programación."
      ]
    }
  ]
}
```

- **Comportamiento al filtrar o buscar:** Al seleccionar una escuela en el desplegable (por ejemplo, *Ciberseguridad*), el contador de `Fetch/XHR` marca **0 peticiones nuevas**: el filtrado ocurre 100 % del lado del cliente sobre el estado hidratado en memoria y habilita dinámicamente un segundo filtro por rutas.

## 4. Estado (pestaña Application)

- **Parámetros en la URL:** Mantiene rutas limpias basadas en slugs (`/cursos/`, `/cursos/malware-moviles/`, `/escuela/web/`). Al filtrar por escuela o ruta en `/cursos/`, la URL no añade parámetros *query string*, por lo que el filtro activo no se conserva si se comparte el enlace.
- **Cookies y almacenamiento local:** Incluso en navegación privada sin iniciar sesión, almacena más de 20 cookies de seguridad Cloudflare (`__cf_bm`, `cf_clearance`), analítica y atribución (`_ga`, `_gcl_au`, `_fbp`, `_ttp`, `ttcsid`, `rl_anonymous_id`, `rl_session`), consentimiento (`cookieyes-consent`) y experimentos A/B (`platzi_experiments`, `mv_paywall`, `entry_path`).

## 5. Rendimiento y accesibilidad (pestaña Lighthouse)

| Métrica | Sitio original | Mi versión |
| --- | --- | --- |
| Rendimiento | 27 | 99 |
| Accesibilidad | 82 | 96 |
| Buenas prácticas | 77 | 100 |

![Auditoría Lighthouse Curza](img/11-lighthouse-curza.png)

## 6. Hallazgos

| # | Hallazgo | Captura |
| --- | --- | --- |
| 1 | La estructura general emplea `<header>`, `<main>`, `<article>` y `<footer>`, pero envuelve el layout raíz en `<div>` genéricos y carece de `<nav>` en la barra superior. | ![Estructura semántica](img/01-estructura-semantica.png) |
| 2 | Las tarjetas de cada ruta se organizan mediante CSS Grid (`._CourseLearningPath__courses_de247e7`) y cada tarjeta implementa `display: flex` con soporte de foco por teclado. | ![Layout Grid](img/02-layout-grid-cards.png) |
| 3 | En vista móvil (**375 px**), la cuadrícula colapsa a 1 columna y el menú se oculta en un botón hamburguesa, pero el botón flotante de WhatsApp tapa parcialmente los títulos de las tarjetas inferiores. | ![Vista 375px](img/03-responsive-375px.png) |
| 4 | En escritorio (**1280 px**), el catálogo distribuye las tarjetas en 2 columnas paralelas bajo cada ruta y despliega todos los enlaces de navegación en la cabecera. | ![Vista 1280px](img/04-responsive-1280px.png) |
| 5 | El sistema de diseño `sinapsis-dark` usa tipografía `"Bricolage Grotesque"` (`16px`, peso `600`), superficies `#252726` y texto `#DCE5E4` con alto contraste (`11.71`). | ![Sistema de diseño](img/05-sistema-diseno-computed.png) |
| 6 | En **Network**, la carga inicial descarga 266 recursos (`1598 kB`) y 24 peticiones `Fetch/XHR`, saturadas por scripts externos de seguimiento y analítica. | ![Network carga inicial](img/06-network-carga-inicial.png) |
| 7 | Las respuestas JSON de catálogo usan paginación (`count`, `results`) e incluyen un arreglo `requirements` con los conocimientos previos sugeridos por curso. | ![Network JSON](img/07-network-respuesta-json.png) |
| 8 | Al filtrar por escuela o ruta en `/cursos/`, se realizan **0 peticiones de red** (filtrado local en cliente), pero la URL no refleja el filtro seleccionado. | ![Network búsqueda y filtros](img/08-network-busqueda-filtro.png) |
| 9 | En **Application**, el sitio registra más de 20 cookies de terceros y experimentos A/B (`platzi_experiments`, `mv_paywall`) desde el primer acceso anónimo. | ![Application Storage](img/09-application-storage.png) |
| 10 | La auditoría **Lighthouse** arroja un **Rendimiento de 27**, penalizado principalmente por el peso de JavaScript de terceros y datos almacenados en el cliente. | ![Lighthouse original](img/10-lighthouse-original.png) |
| 11 | Aunque los cursos se agrupan secuencialmente dentro de cada ruta, no existe una indicación visual de qué cursos están bloqueados o disponibles según los prerrequisitos aprobados. | ![Layout Grid](img/02-layout-grid-cards.png) |

## 7. Tres mejoras que hice en mi versión (H1.3)

1. **Rendimiento limpio sin rastreadores (Lighthouse Performance ≥ 95):** Eliminación de scripts de analítica y bundles pesados, construyendo las vistas de **Curza** con HTML5 semántico, CSS puro e íconos SVG ligeros.
2. **Accesibilidad semántica y diseño móvil sin obstrucciones (375 px):** Uso de `<nav>`, `<article>` y `<button>` nativos con foco visible (`:focus-visible`), sincronización de filtros en la URL y eliminación de botones flotantes que tapen las tarjetas en pantallas pequeñas.
3. **Grafo interactivo de prerrequisitos y desbloqueo por niveles:** Visualización explícita por niveles topológicos (`Nivel 0`, `Nivel 1`, `Nivel 2`) que diferencia cursos `Completados`, `Disponibles` y `Bloqueados` según las dependencias aprobadas por el estudiante.