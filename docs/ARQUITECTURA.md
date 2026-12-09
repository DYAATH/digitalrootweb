# Arquitectura y mantenimiento

## Renderizado

El sitio usa Next.js 16 con App Router, React 19, TypeScript estricto y CSS. Las páginas institucionales se prerenderizan. Inicio, el catálogo, las fichas y el sitemap consultan los proyectos en tiempo de ejecución. Los componentes de servidor generan HTML y metadatos. El encabezado hidrata el selector de tema, el menú y el estado de navegación. La página inicial carga GSAP y ScrollTrigger para la secuencia de raíces en escritorio.

Los encabezados, enlaces y menú móvil están disponibles en el HTML. Para mantener el estado HTTP 404 en fichas desconocidas se resuelve el proyecto antes de renderizar el resto de la página. `htmlLimitedBots` hace que los metadatos también se resuelvan antes de empezar a enviar el HTML.

- `app/` reúne las rutas y el CSS global.
- `components/` reúne la navegación, la composición editorial, las fichas y el movimiento.
- `content/` contiene la información institucional, el esquema editorial y el catálogo local.
- `lib/` contiene la lectura del catálogo y los metadatos.
- `public/` contiene los recursos iniciales, la identidad y la imagen social.
- `tests/` y `scripts/` contienen las pruebas y la validación editorial.

## Publicar proyectos sin desplegar el sitio

Crea un repositorio privado de contenido con una rama de publicación. Usa `publicacion` como nombre de rama inicial o configura `GITHUB_CONTENT_BRANCH`. Cuando conectes el repositorio por primera vez, copia los tres archivos de `content/projects/` a su carpeta `projects/` para conservar el catálogo inicial. Sus recursos bajo `/projects/` ya se sirven desde el repositorio web.

1. Crea en el repositorio de contenido un archivo `projects/<slug>.json`. Usa [ConectaYa](../content/projects/conectaya.json) como referencia. `id` y `slug` deben ser únicos y el nombre del archivo debe coincidir con el slug.
2. Describe problema, propósito, estado, descripción breve y completa, categoría, datos SEO, orden y visibilidad. `featured` controla si aparece en Inicio. `visibility: "hidden"` lo excluye de las vistas públicas. Mantén las funciones vigentes en `current` y las líneas de evolución en `future`.
3. Guarda los recursos nuevos en `media/<slug>/` dentro del repositorio privado. En el JSON usa rutas como `/media/proyectos/<slug>/portada-v1.webp`. Declara ancho, alto y texto alternativo. Una miniatura opcional se configura con `compact` y `compactWidth`. Usa solo imágenes autorizadas en WebP, AVIF, PNG o JPEG, de hasta 3 MB. Para reemplazar una imagen, publica un nombre nuevo, por ejemplo `portada-v2.webp`. Un video oficial se puede enlazar con un elemento de `videos` que incluya `label` y una URL HTTPS.
4. Desde el repositorio web, ejecuta `npm run content:check -- /ruta/al/repositorio-de-contenido`. Integra el cambio a la rama de publicación cuando estés listo. El sitio revisa esa rama cada cinco minutos con tráfico. Es posible que la primera consulta, al caducar la caché, todavía sirva la versión anterior mientras se revalida.
5. Comprueba el catálogo, el enlace directo, Inicio si el proyecto está destacado y el sitemap si el sitio está configurado como indexable. Para retirar un proyecto cambia su visibilidad a `hidden`. Para deshacer una actualización, revierte el cambio editorial en GitHub.

El servidor consulta el identificador del commit y lee todos los archivos desde esa revisión. Así un cambio en mitad de la lectura no mezcla proyectos de dos publicaciones. La API de medios despacha solo archivos referenciados por proyectos publicados, valida el formato y devuelve el tipo de imagen correspondiente. La caché de medios puede conservar una imagen pública durante cinco minutos.

Si el proveedor falla y se agota la caché utilizable, Inicio conserva el relato institucional. El catálogo ofrece reintentar y una ficha responde con un error de servidor. La ruta de medios responde HTTP 503 durante el fallo. Un proyecto que se confirme oculto o inexistente devuelve HTTP 404.

## Netlify y dominio

Importa únicamente el repositorio web en Netlify. `netlify.toml` define Node 22, `npm run build` y `.next`. Netlify activa su adaptador de Next.js para servir las rutas dinámicas.

| Variable | Uso |
|---|---|
| `SITE_URL` | Origen HTTPS oficial, sin ruta. Configúralo exclusivamente en producción, con alcance en Builds y Functions. Al faltar, las páginas tienen `noindex` y el sitemap no anuncia URLs. |
| `GITHUB_CONTENT_REPO` | Repositorio privado en formato `propietario/repositorio`. |
| `GITHUB_CONTENT_BRANCH` | Rama editorial. Usa `publicacion` por defecto. |
| `GITHUB_CONTENT_TOKEN` | Token fine-grained limitado a ese repositorio con permiso Contents de lectura. Configúralo como secreto dentro de Netlify para Functions. |
| `GITHUB_CONTENT_REVALIDATE_SECONDS` | Intervalo opcional de revalidación. El valor por defecto es 300 segundos. |
| `DIGITALROOT_CONTACT_EMAIL` | Dirección institucional confirmada. Configúrala en Builds y Functions si se quiere incluir el enlace público en todas las páginas. |

Conecta el dominio elegido en Netlify, verifica DNS y HTTPS, fija `SITE_URL` y publica cuando corresponda. Comprueba la canónica, Open Graph, `robots.txt`, sitemap y respuesta 404 usando el dominio real. Para una vista previa sin indexación, conserva `SITE_URL` vacío. Si quieres probar contenido editorial en previews, configura allí una rama distinta.

## Cómo actualizar la interfaz

Los datos institucionales, navegación, valores y capacidades están en `content/site.ts`. Los bloques editoriales se componen en las páginas. Los temas están en `app/globals.css` y en el selector del encabezado. La secuencia de Inicio está en `components/motion.tsx`, con la geometría en `components/site-layout.tsx`. Verifica ambos temas y el movimiento reducido después de cambiar estos componentes.

Consulta [Rediseño visual y movimiento](REDISENO.md) para mantener las nuevas composiciones, cambiar su iluminación y reproducir la comparación visual.
