# Informe técnico de DigitalRoot

Validación local realizada el 8 de diciembre de 2026.

## Implementación

El sitio incluye Inicio, Nosotros, catálogo, fichas de ConectaYa, De 0 a Code y NotiTrack, Servicios, Contacto y una página 404 con su código HTTP. Innovación está integrada en el catálogo. La identidad incluye el monograma «Eje compartido» en SVG editable, wordmark, variantes monocromáticas, favicon y exportaciones PNG. Los dos temas, el menú móvil y el movimiento reducido están operativos.

Netlify queda configurado para prerenderizar las páginas institucionales y resolver los proyectos con Next.js en el servidor. Un archivo nuevo en la rama editorial del repositorio privado puede generar la ficha, su entrada en el catálogo y el sitemap, y la aparición en Inicio si está destacado. Las credenciales y el trabajo de lectura quedan en el servidor.

## Validación funcional

| Comprobación | Resultado |
|---|---|
| Build de producción, ESLint y TypeScript | Correctos |
| Validación editorial | Tres proyectos válidos |
| Playwright con Chrome | 16 pruebas aprobadas, incluidas seis sesiones de captura |
| Playwright con WebKit | 10 pruebas aprobadas |
| GitHub simulado con el mismo build | Altas, ocultaciones, canónicas, sitemap, entrega de medios, error temporal y recuperación por reintento comprobados |
| Accesibilidad automatizada | Sin infracciones detectadas por axe en las páginas auditadas en ambos temas |
| Enlaces y recursos de ConectaYa | Google Play y Soporte devolvieron HTTP 200. Noticias y Perfil coinciden por SHA-256 con los archivos del sitio oficial. |

Playwright comprobó navegación directa, títulos únicos, estado HTTP 404, persistencia de tema, teclado a 320 px, enlaces con JavaScript desactivado y transición al desplazarse. Las pruebas de captura comprobaron desbordamiento a 320, 390, 768 y 1440 px.

## Revisión visual

Se guardaron 60 capturas a pantalla completa y de primera vista en `qa-artifacts/capturas`. Se compararon las maquetas con las páginas reales y se aplicaron estos ajustes.

| Elemento revisado | Resultado de la iteración |
|---|---|
| Tipografía de Inicio | Menor compresión entre letras y los dos CTA visibles en la primera vista de escritorio |
| Raíces | El trazo de escritorio ocupa la altura del hero. En tablet se limita el ancho del texto para dejar libre la gráfica. En móvil se usa un SVG horizontal propio. |
| Catálogo | Superficies distintas para los proyectos, zona negra continua para De 0 a Code y ruta de aprendizaje vertical en móvil |
| Ficha de ConectaYa | Capturas oficiales con encuadre propio, galería en columnas y separación visible de funciones vigentes y futuras |
| Navegación | Selector con Sistema, Claro y Oscuro, menú por teclado y controles adaptados a pantallas estrechas |

## Rendimiento móvil en laboratorio

Lighthouse 13.7.0, mediana de tres ejecuciones por ruta contra el build local. El servidor usó un origen canónico de prueba para medir la configuración indexable. Los nueve informes JSON están en `qa-artifacts/lighthouse`.

| Ruta | Rendimiento | Accesibilidad | Buenas prácticas | SEO | LCP | CLS | TBT |
|---|---:|---:|---:|---:|---:|---:|---:|
| Inicio | 100 | 100 | 100 | 100 | 603 ms | 0,00013 | 1 ms |
| Catálogo | 100 | 100 | 100 | 100 | 602 ms | 0,01263 | 1 ms |
| ConectaYa | 100 | 100 | 100 | 100 | 1.353 ms | 0 | 1 ms |

Las tres rutas alcanzaron los objetivos de puntuación, LCP y CLS en laboratorio. La latencia de GitHub y Netlify y el INP de campo quedan pendientes de una medición con el servicio real.

## Límites de la validación

La conexión con el GitHub privado real y el despliegue en Netlify quedan pendientes de sus credenciales y del dominio. Contacto mantiene un aviso hasta recibir un correo institucional autorizado. El inventario de fotografías y recursos pendientes está en [Fuentes](FUENTES.md). La validación incluye teclado y auditoría automatizada. Una revisión con lector de pantalla y mediciones de campo en dispositivos Android quedan pendientes. Las pruebas se ejecutaron localmente. El repositorio de trabajo conserva los cambios para revisión.
