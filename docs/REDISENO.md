# DigitalRoot · Rediseño visual y movimiento

## Diagnóstico y dirección visual

Se guardó una referencia de las páginas anteriores en ambos temas antes de editar el sitio. La prueba de esa versión confirmó que ScrollTrigger cambiaba la posición y la opacidad del trazo del ecosistema. En pantalla, las transiciones compartían una escala pequeña, el hero tenía un ramal angular aislado y los proyectos repetían una estructura de texto y superficie plana. La presentación de ConectaYa aprovechaba una captura; las otras dos se apoyaban casi por completo en sus logotipos.

El rediseño toma las raíces digitales como motivo narrativo. Los filamentos convergen en un origen y salen como tres caminos que reaparecen en el propósito y el catálogo. Las luces orientan la mirada hacia el producto. En oscuro se usan superficies grafito e iluminación de borde. En claro se usan superficies perladas, sombras de contacto y color localizado. La marca, Space Grotesk, Geist y los recursos oficiales conservan su identidad.

## Referencias

- En Chrome se inspeccionaron Framer, Cursor, Apple, Linear y el ejemplo Card Spotlight de Aceternity. Framer sirvió para estudiar la luz localizada, Cursor para la economía de la interfaz, Apple para la separación de presentaciones y Linear para el ritmo de la navegación. La primera captura de Linear solo mostró la navegación y se complementó con su página pública. [Framer](https://www.framer.com/) · [Cursor](https://cursor.com/) · [Apple](https://www.apple.com/) · [Linear](https://linear.app/) · [Card Spotlight](https://ui.aceternity.com/components/card-spotlight)
- Se consultaron también el borde localizado de Aceternity, las secuencias de GSAP, Vercel, Magic UI, React Bits y Lapa Ninja. La lectura automatizada de Awwwards y Godly no estuvo disponible durante la consulta. [Glowing Effect](https://ui.aceternity.com/components/glowing-effect) · [GSAP Showcase](https://gsap.com/showcase/) · [ScrollTrigger](https://gsap.com/docs/v3/Plugins/ScrollTrigger/) · [Vercel](https://vercel.com/) · [Magic UI](https://magicui.design/) · [React Bits](https://reactbits.dev/) · [Lapa Ninja](https://www.lapa.ninja/)
- Se verificó la correspondencia de ConectaYa con López de Micay y su ficha de Android. Se usan las capturas auténticas de Noticias y Perfil que ya pertenecían al sitio. [Sitio de ConectaYa](https://conectaya-online.netlify.app/) · [Google Play](https://play.google.com/store/apps/details?id=com.conectaya.app)

Los estudios de composición se exploraron con ImageGen. Los recursos del sitio son SVG propios, CSS y los archivos oficiales que ya estaban en el proyecto.

## Cambios por sección

| Sección | Cambio visible y comportamiento |
|---|---|
| Inicio y propósito | Secuencia corta de entrada por líneas, filamentos SVG, luz en una capa separada y prolongación de las ramas durante el desplazamiento. El propósito divide su texto en columnas y reutiliza el trazo como continuidad. |
| Ecosistema | Retícula asimétrica con ConectaYa a todo el ancho. Cada superficie tiene luz ambiental, borde y sombra propios. El puntero desplaza el foco y la perspectiva del recurso dentro de cada tarjeta. |
| ConectaYa | Dos marcos CSS en perspectiva con las capturas oficiales. La ficha usa una superficie azul, una galería escalonada y columnas separadas para problema, funciones actuales y evolución. |
| De 0 a Code | Logotipo oficial sobre una placa, trayectoria ascendente con nodos y pasos de aprendizaje. La ficha amplía ese recurso con su ruta de formación. |
| NotiTrack | Capas abstractas que se separan y reúnen durante la entrada. El logotipo aportado y el estado experimental siguen visibles. La portada desplaza la composición visual a la izquierda en escritorio. |
| Capacidades, filosofía y raíces | Seis diagramas SVG, principios en una secuencia tipográfica de tres columnas y una ilustración topográfica abstracta que acompaña el origen en Cacahual. |
| Navegación y pie | Cabecera con profundidad al desplazarse, menú móvil con aparición breve, enlaces con microinteracciones y pie con un gradiente neutro. |
| Entre fichas y catálogo | React ViewTransition enlaza por slug la tarjeta y el recurso de la ficha. Las rutas directas, el historial y el SEO siguen la navegación de Next.js. |

## Decisiones técnicas y mantenimiento

El HTML, los metadatos y la lectura de proyectos continúan en el servidor. Se mantienen las dependencias existentes. `app/experience.css` define los nuevos temas, la luz, las superficies, los estados de puntero y la secuencia de entrada. `components/root-field.tsx` dibuja la geometría. `components/projects.tsx` compone los productos con datos del catálogo y conserva el mismo identificador de transición entre tarjetas y fichas.

- **Velocidad.** Ajusta `--motion-hover` y `--motion-intro` en `app/experience.css`. Los tiempos de revelado, desfase y seguimiento del scroll están en el objeto `motion` de `components/motion.tsx`. `scrub` controla cuánto tarda el trazo en alcanzar su posición de desplazamiento.
- **Profundidad.** Cambia los desplazamientos de `field` y `light` para el parallax de Inicio. Las variables `--project-mix`, `--project-sheen` y `--project-halo` cambian la intensidad ambiental, del foco y del borde, respectivamente. Ajusta cada tema dentro de su bloque CSS.
- **Nuevo proyecto.** El campo `theme` selecciona una composición existente y el campo opcional `color` admite un hexadecimal de seis dígitos. `projectAccent()` lo convierte en la variable CSS de la superficie. Las imágenes de una composición con teléfono se toman de los recursos publicados del proyecto.
- **Desactivar movimiento.** La preferencia de movimiento reducido conserva la escena estática. Para un cambio permanente, los retornos a la composición base están en `ExperienceMotion` y en las reglas CSS `prefers-reduced-motion`. El editor puede retirar una escena de ScrollTrigger eliminando su atributo `data-title-reveal`, `data-product-visual` o `data-spotlight` según el efecto.
- **Coste en ejecución.** ScrollTrigger se carga dinámicamente con un ancho mínimo de 880 px y movimiento permitido. El foco se activa con puntero fino y actualiza propiedades CSS dentro de un único `requestAnimationFrame` de la tarjeta activa. Se liberan los listeners y el contexto de GSAP al cambiar de ruta o de preferencia. Se conserva el desplazamiento nativo, con revelados dentro del flujo de la página.

## Evidencia y resultados

`qa-artifacts/antes` conserva 60 capturas de la versión anterior. `qa-artifacts/capturas` contiene 60 capturas del rediseño y `qa-artifacts/movimiento` conserva siete fotogramas de la raíz, los dos puntos de luz y su retirada. Se compararon dirección de luz, encuadre de teléfonos y logotipos, tamaño de titulares, jerarquía, unión entre hero y propósito y composición móvil. Los ajustes finales redujeron los cortes de luminosidad, acortaron el encabezado del catálogo, movieron el logotipo destacado y dieron espacio a las tres salidas de la raíz en móvil.

| Comprobación | Resultado |
|---|---|
| Build, ESLint, TypeScript, catálogo y diff | Aprobados |
| Chrome | 20 pruebas aprobadas |
| WebKit | 13 pruebas aprobadas |
| Diseño responsive | Rutas principales revisadas a 320, 375, 390, 768, 1024, 1440 y 1920 px en ambos temas |
| Motion | Trazo ligado al scroll, desplazamiento y apagado del foco y activación nativa de la transición entre rutas verificados |
| Navegación y accesibilidad | Teclado, persistencia, historial, movimiento reducido, JavaScript desactivado, errores de consola y axe en las páginas auditadas |
| Arquitectura y SEO | HTTP 404, títulos, metadatos, integración editorial simulada, sitemap, canónicas y medios aprobados |

### Lighthouse móvil en el servidor local

Medianas de tres mediciones por ruta con Lighthouse 13.7.0 y una configuración canónica de prueba. Se obtuvieron 100 puntos en rendimiento, accesibilidad, buenas prácticas y SEO antes y después para las tres rutas. Las nueve mediciones de cada versión están en `qa-artifacts/antes-lighthouse` y `qa-artifacts/lighthouse`.

| Ruta | LCP antes | LCP después | CLS antes | CLS después | TBT antes | TBT después |
|---|---:|---:|---:|---:|---:|---:|
| Inicio | 603 ms | 774 ms | 0,00013 | 0 | 1 ms | 1 ms |
| Catálogo | 602 ms | 601 ms | 0,01263 | 0 | 1 ms | 1 ms |
| ConectaYa | 1.353 ms | 1.353 ms | 0 | 0,00015 | 1 ms | 14 ms |

Inicio añadió 171 ms de LCP en laboratorio. El mayor LCP medido entre las tres rutas fue 1.353 ms. El INP y la latencia del alojamiento necesitan mediciones de campo.

## Alcance y recursos pendientes

La entrega quedó local. La API privada se probó con un proveedor simulado. Siguen pendientes las fotos reales y autorizadas del territorio o del fundador y las capturas autorizadas de NotiTrack. El inventario completo está en [Fuentes y recursos](FUENTES.md).
