# DigitalRoot · Auditoría SEO y mantenimiento

## Estado inicial y hallazgos

En la auditoría inicial no se pudo atribuir un dominio público a DigitalRoot. El propietario confirmó después `https://digitalrot.netlify.app/` como URL oficial. La verificación de la propiedad, la cobertura real y la posición en Google se comprueban en Search Console. Los resultados del servidor local no son evidencia de indexación pública.

La versión pública consultada antes del nuevo despliegue respondió HTTP 200 en Inicio, robots.txt y sitemap.xml. Inicio todavía emitía `noindex, nofollow` y carecía de la etiqueta de Google. El sitemap estaba vacío y robots.txt carecía de su referencia. El build local con las variables de producción pasó la comprobación HTTP de la etiqueta en el head, las ocho canónicas y el sitemap con el dominio confirmado.

| Prioridad | Evidencia | Estado |
|---|---|---|
| P0 condicional | Sin un origen HTTPS oficial, el sitio emite noindex y el sitemap queda vacío. | Configurar SITE_URL al confirmar el dominio. La protección se conserva para publicar de forma deliberada. |
| P1 | Un preview que heredara SITE_URL podía emitir canónicas y quedar indexable. | Contextos de preview y rama neutralizados en Netlify. El servidor también rechaza esos contextos y URLs temporales de Netlify. |
| P1 | El layout heredaba de Inicio canónica y metadatos sociales en páginas sin metadatos propios completos, incluida la página de error. | El layout conserva metadatos globales y añade metadataBase. Cada página indexable declara su propio origen canónico y la página de error mantiene HTTP 404 y noindex. |
| P2 | Cuatro páginas institucionales compartían la imagen social de Inicio. Los títulos daban poco contexto territorial o funcional. | Ocho tarjetas 1200 × 630, con títulos y descripciones por intención. Se reutilizaron las tarjetas existentes de los tres proyectos. |
| P2 | La entidad del fundador estaba anidada sin identificador estable y faltaba un canal de verificación opcional. | Person y Organization relacionados por ID. Etiqueta de Google habilitada mediante una variable opcional. |
| P3 | El sitemap no podía incorporar fechas editoriales verificadas. | Los proyectos admiten seo.lastModified opcional. Las rutas sin fecha de edición fiable omiten el valor. |

## Presencia digital e intención

La consulta por marca encontró una [DigitalRoot ecuatoriana](https://digitalroot.ec/nosotros/) y un [perfil comercial homónimo en CodeCanyon](https://codecanyon.net/user/digitalroot). Conviene sostener la relación entre DigitalRoot, Cauca, el fundador y ConectaYa en títulos, biografía y enlaces autorizados. La [página oficial de ConectaYa](https://conectaya-online.netlify.app/) y [Google Play](https://play.google.com/store/apps/details?id=com.conectaya.app) son señales verificables. La [votación de la Gala 2026](https://www.izivote.com/v/votaciones-gala-de-la-juventud-micaicena-y-nayense-2026-54oqem) registra una candidatura, sin confirmar premio. De 0 a Code carece de fuente pública atribuible en la muestra consultada. NotiTrack comparte nombre con [otra app Android](https://www.appbrain.com/app/notitrack-history/com.nk.notitracker). La búsqueda genérica de historial de notificaciones encuentra también [documentación oficial de Android](https://source.android.com/docs/core/display/notification-history?hl=es-419). Estas observaciones son cualitativas. No se midieron volúmenes, dificultad ni posiciones.

| Página | Intención principal | Consultas a observar |
|---|---|---|
| Inicio | Identificar la organización | DigitalRoot Colombia, DigitalRoot Cauca |
| Nosotros | Verificar origen y fundador | Jhonatan Yessid Riascos Garcés, fundador de DigitalRoot |
| Servicios | Evaluar capacidades | Desarrollo de aplicaciones móviles en Cauca, software para comunidades |
| Proyectos | Explorar el portafolio | Proyectos tecnológicos DigitalRoot |
| ConectaYa | Encontrar la aplicación comunitaria | ConectaYa López de Micay, aplicación de comunicación comunitaria |
| De 0 a Code | Conocer la iniciativa educativa | De 0 a Code, educación tecnológica desde cero en López de Micay |
| NotiTrack | Conocer un experimento Android | NotiTrack DigitalRoot, historial local de notificaciones Android |
| Contacto | Iniciar una colaboración | Contacto DigitalRoot, colaboraciones DigitalRoot |

Las búsquedas de noticias locales pueden tener intención editorial inmediata. La ficha de ConectaYa describe la aplicación y su descarga. La consulta de cursos con inscripción pide fechas y cupos que la iniciativa aún no anuncia. Los términos «en Cauca» y «en López de Micay» se usan cuando aportan contexto verificable. No se añadieron páginas para variantes de consultas. Evalúa Perfil de Empresa solo si DigitalRoot cumple el requisito de interacción presencial con clientes. [Guía de Google Business Profile](https://support.google.com/business/answer/3038177)

## Arquitectura, rastreo y publicación

Next.js 16.5.1 usa App Router. Nosotros, Servicios, Contacto y robots.txt se prerenderizan. Inicio, proyectos, recursos autorizados y sitemap se resuelven en el servidor para aprovechar el catálogo privado que cambia sin desplegar la web. El catálogo en GitHub se fija por revisión y revalida la rama. El contenido esencial, los enlaces y los metadatos están en el HTML inicial. Si GitHub falla, Inicio conserva su contenido institucional y el catálogo o sitemap reflejan un error temporal en lugar de confirmar una ausencia. Una ficha confirmada como oculta o inexistente devuelve 404. [JavaScript SEO](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics)

El sitemap incorpora automáticamente las cinco páginas institucionales y las fichas públicas. Para un proyecto nuevo, declara slug único, título, descripción, visibilidad y tarjeta social publicada. Añade seo.lastModified en formato YYYY-MM-DD solo si corresponde a la edición real. Para artículos futuros, incorpora una colección editorial y añade al mismo generador únicamente artículos aprobados con URL canónica, autor, fuentes y fecha real. Mantén los borradores fuera del sitemap y del catálogo público.

Los datos estructurados identifican Organization, WebSite y Person. Las fichas incluyen BreadcrumbList, y ConectaYa incorpora MobileApplication, Android, imagen y descarga oficial. De 0 a Code sigue siendo una iniciativa educativa y NotiTrack un experimento. Se comprobaron sintaxis y coherencia con el HTML. La elegibilidad en resultados enriquecidos depende de requisitos específicos de Google y no se declara para ConectaYa. Tras publicar, comprueba la entidad en el [validador de Schema.org](https://validator.schema.org/) y los tipos compatibles con la [prueba de resultados enriquecidos](https://search.google.com/test/rich-results). [Requisitos de software en Google](https://developers.google.com/search/docs/appearance/structured-data/software-app)

## Lista para la persona que administra el sitio

1. En Netlify define `SITE_URL=https://digitalrot.netlify.app` en Production y hazlo disponible para Builds y Functions. `netlify.toml` ya fija el mismo origen para el build de producción. Define la variable también en el panel o la CLI para que llegue a las funciones de Next.js, incluido el sitemap. Las canónicas, sitemap y enlaces internos deben coincidir. [Variables de Netlify Functions](https://docs.netlify.com/build/functions/environment-variables/) · [Canónicas y duplicados](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls)
2. Después de publicar, revisa robots.txt, sitemap.xml, el HTML de Inicio y una ficha, y un 404. Confirma que la canónica y og:image usan el dominio real, que producción está libre de noindex y que la vista previa permanece excluida. robots.txt permite rastrear recursos y leer noindex. Para confidencialidad usa protección de acceso de Netlify.
3. En Search Console elige **Prefijo de URL**, introduce `https://digitalrot.netlify.app/` y selecciona **Etiqueta HTML**. Guarda solo el valor `content` en `GOOGLE_SITE_VERIFICATION`, en Production y disponible para Builds y Functions. El layout lo emite con `Metadata.verification.google`. Después del despliegue, comprueba el HTML inicial de Inicio y pulsa **Verificar**. Conserva la variable tras la verificación. [Verificación de propiedad](https://support.google.com/webmasters/answer/9008080)
4. Envía sitemap.xml en Search Console. Usa Inspección de URL para Inicio y las fichas, prueba la URL publicada y solicita indexación de páginas prioritarias. Revisa Páginas, Rendimiento y Core Web Vitals. Una solicitud de indexación no garantiza inclusión. [Inspección de URL](https://support.google.com/webmasters/answer/9012289)
5. Añade Bing Webmaster Tools si interesa medir Bing. Empieza por Search Console y métricas agregadas de alojamiento. Evalúa Plausible o Matomo configurado para minimizar datos si necesitas medición adicional. Considera GA4 si necesitas atribución y puedes definir consentimiento y retención. No se añadió seguimiento. [Bing Webmaster Tools](https://www.bing.com/webmasters/)

## Plan de 90 días

| Plazo | Contenido y autoridad | Medición |
|---|---|---|
| 0 a 30 días | Confirmar dominio, correo y perfiles oficiales. Publicar un caso de ConectaYa centrado en el problema comunitario, decisiones y capturas autorizadas. Proponer un enlace recíproco desde su sitio solo con autorización. | Verificar canónicas, cobertura y primeras consultas de marca. |
| 31 a 60 días | Preparar una nota técnica de React Native y Expo basada en decisiones verificadas, y una guía de alfabetización digital de De 0 a Code. Documentar condiciones y resultados solo cuando exista evidencia. | Comparar clics e impresiones por página y consulta con las semanas previas. |
| 61 a 90 días | Documentar el experimento Android de NotiTrack y publicar un caso territorial sobre innovación comunitaria. Ofrecer recursos útiles a comunidades educativas e instituciones pertinentes. | Revisar páginas de entrada, consultas no asociadas a la marca y datos de campo cuando haya volumen suficiente. |

## Pruebas y mantenimiento

Ejecuta npm run build, npm run lint, npm run typecheck, npm test y npm run test:runtime. Para validar indexación local, compila y arranca con un SITE_URL HTTPS de prueba y ejecuta Playwright en tests/seo.spec.ts con SEO_TEST_ORIGIN y DIGITALROOT_TEST_URL. Ejecuta npm run perf contra ese servidor para repetir las medianas móviles. Tras cambiar una URL publicada, configura una redirección permanente al destino equivalente. Revisa enlaces, canónicas y sitemap cada vez que se oculte o publique un proyecto. Usa LCP, CLS y TBT de Lighthouse como señales de laboratorio. El INP y el TTFB de usuarios requieren datos de campo y el despliegue real. [Core Web Vitals](https://web.dev/articles/vitals)

## Resultados de esta auditoría

- Build de Next.js, ESLint, TypeScript y validación editorial aprobados. La compilación con contexto de vista previa y SITE_URL deliberadamente informado pasó las 20 pruebas de regresión. La prueba específica de producción se ejecutó por separado con un dominio reservado de ejemplo y verificó las ocho rutas.
- HTTP inicial validado en producción local con user agent Googlebot. Se comprobaron contenido y encabezados, títulos y descripciones únicos, canónicas, Open Graph, ocho imágenes accesibles, JSON-LD, enlaces internos, robots.txt, todas las entradas del sitemap y un 404 sin canónica.
- Se inspeccionaron nuevas capturas y la tarjeta social de Servicios. La primera pantalla de Inicio en escritorio oscuro y móvil claro coincide píxel a píxel con la referencia visual anterior una vez aplicado el mismo recorte y codificación. CSS y animaciones permanecen intactos.
- Lighthouse móvil 13.7.0 dio 100 en rendimiento, accesibilidad, buenas prácticas y SEO en las tres rutas evaluadas. Se compararon medianas de tres ejecuciones locales. Las referencias anteriores están en qa-artifacts/antes-seo-lighthouse y las nuevas en qa-artifacts/lighthouse.

| Ruta | LCP antes → después | CLS antes → después | TBT antes → después |
|---|---:|---:|---:|
| Inicio | 774 → 753 ms | 0 → 0 | 1 → 2 ms |
| Catálogo | 601 → 602 ms | 0 → 0 | 1 → 2 ms |
| ConectaYa | 1.353 → 1.353 ms | 0,00015 → 0 | 14 → 1 ms |

Los cambios pequeños pueden ser variación del laboratorio. Lighthouse registró alrededor de 151–152 kB transferidos en scripts en la segunda ejecución de cada ruta. Las tarjetas Open Graph son metadatos y se recuperan de manera independiente cuando una plataforma las solicita.

Archivos centrales de la auditoría: lib/seo.ts, app/layout.tsx, app/sitemap.ts, netlify.toml, los metadatos de páginas y fichas, el esquema editorial y tests/seo.spec.ts. Se añadieron cuatro tarjetas institucionales en public/brand/digitalroot. La entrega quedó en el repositorio local.
