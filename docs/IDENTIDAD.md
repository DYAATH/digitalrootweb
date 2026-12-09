# Identidad visual

## Logotipo

El isotipo usa un eje compartido entre las iniciales D y R. La forma cerrada y angular sugiere la D. Una diagonal desde el mismo eje dibuja la pierna de la R y enlaza con las raíces de la interfaz.

Los archivos de [identidad](../public/brand/digitalroot/) incluyen isotipos y variantes horizontales negras, blancas y en `currentColor`, y el wordmark con contornos vectoriales. Los PNG transparentes sirven para documentos, presentaciones y material externo. El favicon SVG se adapta a la preferencia del sistema. El ICO incluye 16, 32 y 48 px.

- Usa negro puro `#000000` sobre fondos claros y blanco puro `#FFFFFF` sobre fondos oscuros.
- Conserva un área libre alrededor equivalente al menos a un cuarto de la altura de la caja del isotipo.
- Usa el isotipo a partir de 16 px y la composición horizontal a partir de 100 px. Para fondos fotográficos elige una zona con contraste uniforme.
- Conserva las proporciones al escalar. Para adaptar el color dentro del sitio usa el componente de marca o el SVG `currentColor` en línea.
- Encuadra las marcas de los proyectos en sus superficies propias. Utiliza los originales suministrados y sus optimizaciones equivalentes.

## Tipografía y superficies

Space Grotesk se usa en titulares, wordmark y ubicaciones. Geist se usa en el cuerpo, enlaces, navegación y controles. El build aloja ambas tipografías con los subconjuntos latinos de Fontsource. Las licencias OFL están incluidas en los respectivos paquetes `@fontsource-variable`.

El modo oscuro parte de `#080808`, con superficies `#111111` y `#191919`. El modo claro parte de `#FAFAFA`, con superficies `#FFFFFF` y `#F0F0F0`. Los tokens CSS definen contraste, espaciado, anchos, foco y tiempos. El azul `#4FACFE` aparece en ConectaYa. Los colores propios de De 0 a Code y NotiTrack provienen de los archivos suministrados.

## Raíces y movimiento

Las raíces son SVG decorativos con líneas rectas y ramas a 45°. En escritorio, un trazo ocupa la segunda mitad del hero y continúa con el ecosistema cuando se desplaza la página. En móvil se usa un trazo horizontal corto. El gráfico y el contenido llegan visibles en el HTML. El movimiento reducido mantiene las composiciones estáticas.

El selector admite Sistema, Claro y Oscuro y guarda la elección localmente. Un script anterior al primer pintado restaura la selección. Con JavaScript desactivado se aplica el tema del sistema.
