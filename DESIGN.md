---
name: "Portafolio de José Luis Rivera Viera"
description: "Identidad personal y proyectos reales en una composición abierta, clara y granate."
colors:
  primary: "#800000"
  background: "#fafafa"
  foreground: "#242327"
  antoja-surface: "#fff1e9"
  antoja-foreground: "#242327"
  action: "#800000"
  action-hover: "#650000"
  action-foreground: "#ffffff"
  about-surface: "#f0eff1"
  primary-foreground: "#ffffff"
  muted: "#f0eff1"
  muted-foreground: "#66636b"
  accent: "#f5e9e9"
  border: "#dfdde1"
  contact-surface: "#f4f2f3"
  contact-placeholder: "#70666d"
  contact-border: "#bcb4b9"
  tile: "#ffffff"
  dot: "#80000047"
typography:
  display:
    fontFamily: "Manrope"
    fontSize: "clamp(3.25rem, 6.2vw, 5.6rem)"
    fontWeight: 700
    lineHeight: 1.02
    letterSpacing: "-0.045em"
  headline:
    fontFamily: "Manrope"
    fontSize: "clamp(2rem, 3.8vw, 3rem)"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.04em"
  title:
    fontFamily: "Manrope"
    fontSize: "26px"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.035em"
  eyebrow:
    fontFamily: "Manrope"
    fontSize: "12px"
    fontWeight: 700
    lineHeight: 1.5
    letterSpacing: "0.12em"
  body:
    fontFamily: "Manrope"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.85
  project-body:
    fontFamily: "Manrope"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.85
  about-body:
    fontFamily: "Manrope"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.9
  background-title:
    fontFamily: "Manrope"
    fontSize: "18px"
    fontWeight: 600
    lineHeight: 1.6
  label:
    fontFamily: "Manrope"
    fontSize: "13px"
    fontWeight: 600
    lineHeight: 1.65
  label-strong:
    fontFamily: "Manrope"
    fontSize: "13px"
    fontWeight: 700
    lineHeight: 1.65
  contact-action:
    fontFamily: "Manrope"
    fontSize: "12px"
    fontWeight: 700
    lineHeight: 1.65
  control:
    fontFamily: "Manrope"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: 1.65
  caption:
    fontFamily: "Manrope"
    fontSize: "12px"
    fontWeight: 400
    lineHeight: 1.65
rounded:
  field: "0px"
  control: "12px"
  control-compact: "10px"
  pill: "999px"
  media: "18px"
  tile: "18px"
  panel: "20px"
  card: "24px"
  device: "22px"
  device-screen: "17px"
spacing:
  tight-gap: "8px"
  detail-gap: "10px"
  compact-gap: "16px"
  action-inset: "22px"
  panel-inset: "24px"
  layout-gap: "32px"
  card-inset: "40px"
  section-compact: "72px"
  project-row-gap: "96px"
  section: "120px"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.primary-foreground}"
    typography: "{typography.label}"
    rounded: "{rounded.control}"
    height: "50px"
    padding: "0px 22px 0px 24px"
  button-primary-hover:
    backgroundColor: "#650000"
  button-secondary:
    backgroundColor: "{colors.tile}"
    textColor: "{colors.foreground}"
    typography: "{typography.label}"
    rounded: "{rounded.control}"
    height: "50px"
    padding: "0px 20px"
  availability-pill:
    backgroundColor: "{colors.tile}"
    textColor: "{colors.foreground}"
    typography: "{typography.caption}"
    rounded: "{rounded.pill}"
    padding: "6px 14px 6px 12px"
  technology-chip:
    backgroundColor: "{colors.tile}"
    textColor: "{colors.muted-foreground}"
    typography: "{typography.caption}"
    rounded: "{rounded.pill}"
    padding: "3px 11px"
  recognition-badge:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.primary}"
    typography: "{typography.caption}"
    rounded: "{rounded.pill}"
    padding: "6px 14px 6px 10px"
  approach-tile:
    backgroundColor: "{colors.tile}"
    textColor: "{colors.foreground}"
    rounded: "{rounded.tile}"
    padding: "22px"
  contact-card:
    backgroundColor: "{colors.tile}"
    textColor: "{colors.foreground}"
    rounded: "{rounded.card}"
    padding: "40px"
  link-text:
    textColor: "{colors.primary}"
    typography: "{typography.label-strong}"
    padding: "10px 0px"
  button-contact:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.primary-foreground}"
    typography: "{typography.contact-action}"
    rounded: "{rounded.control}"
    height: "52px"
    width: "100%"
    padding: "0px 24px"
  button-contact-hover:
    backgroundColor: "#650000"
  field-contact:
    backgroundColor: "transparent"
    textColor: "{colors.foreground}"
    typography: "{typography.control}"
    rounded: "{rounded.field}"
    height: "46px"
    width: "100%"
    padding: "10px 0px"
  navigation:
    textColor: "{colors.foreground}"
    typography: "{typography.label}"
  project-article:
    textColor: "{colors.foreground}"
  mobile-project-cover:
    backgroundColor: "#e8ede9"
    rounded: "{rounded.media}"
    width: "100%"
  gallery-tab:
    backgroundColor: "{colors.muted}"
    textColor: "{colors.muted-foreground}"
    typography: "{typography.control}"
    rounded: "13px"
    padding: "4px"
  gallery-tab-selected:
    backgroundColor: "{colors.tile}"
    textColor: "{colors.primary}"
    typography: "{typography.label-strong}"
  gallery-filter-selected:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.primary-foreground}"
    rounded: "{rounded.pill}"
    padding: "6px 14px"
  gallery-arrow:
    textColor: "#ffffff"
    rounded: "{rounded.pill}"
    width: "48px"
    height: "48px"
  gallery-panel:
    backgroundColor: "{colors.background}"
    textColor: "{colors.foreground}"
    rounded: "26px"
    padding: "12px"
    width: "min(1240px, calc(100% - 48px))"
    height: "min(840px, calc(100dvh - 48px))"
---

# Design System: Portafolio de José Luis Rivera Viera

## Overview

**Creative North Star: "Documentación de ingeniería"**

El sistema construido presenta al autor y su trabajo como un archivo abierto: fondo claro, tinta neutra, retrato personal, imágenes de proyectos y granate para la identidad y la interacción. La composición tiene aire y una jerarquía precisa, coherentes con el carácter minimalista y profesional registrado en PRODUCT.md.

Manrope sostiene toda la superficie, desde el nombre de gran tamaño hasta los metadatos. La separación se obtiene con espacio, líneas finas y cambios de tono. Las capturas principales mantienen el artefacto completo; el retrato y las miniaturas tienen el recorte específico que requiere su función.

La portada reúne disponibilidad, nombre, presentación profesional, retrato y una franja de cuatro datos verificables (enfoque, stack principal, reconocimientos y formación); los proyectos aparecen después como artículos de igual jerarquía. Cada sección abre con un índice numerado (01 Trabajo, 02 Perfil, 03 Trayectoria, 04 Contacto) que da a la página una columna editorial. La lectura sigue siendo abierta: las superficies elevadas se reservan a piezas pequeñas (píldoras, chips, tarjetas de principios, canales de contacto y la tarjeta del formulario). El granate se concentra en acciones, selección y detalles: el índice de sección, el número de proyecto, el trazo bajo el nombre, el marco desplazado del retrato, los nodos de la línea de tiempo y el progreso de lectura. El movimiento presenta el contenido una vez y responde a la interacción con gestos breves.

**Key Characteristics:**

- Un solo acento granate sobre neutros claros; los tintes y líneas derivan del mismo granate.
- Una sola familia tipográfica y jerarquía por tamaño, peso, espaciado y etiquetas en versalitas espaciadas.
- Presentación personal con retrato enmarcado, datos verificables y una selección de proyectos de igual jerarquía.
- Artículos abiertos con capturas completas, número de proyecto, chips de tecnología y acciones alineadas sobre una línea fina.
- Experiencia y formación como líneas de tiempo con nodos granate.
- Controles con esquinas suaves, foco visible, sección activa en la navegación y estados de envío explícitos.
- Entradas sutiles y escalonadas, trazo de firma y progreso de lectura sin animaciones en bucle.

**The Complete Image Rule.** Las galerías y sus miniaturas muestran las capturas completas. Las portadas móviles enmarcan capturas originales con proporción de teléfono; el recorte editorial se reserva al retrato.

Este documento registra la superficie construida. La autoridad de los valores es [globals.css](src/app/globals.css), con la fuente cargada en [el layout raíz](src/app/layout.tsx). Los patrones se observan en [la página](src/app/(presentation)/page.tsx), [su layout](src/app/(presentation)/layout.tsx), [la galería](src/components/project-modal.tsx) y [el formulario](src/components/contact-form.tsx). El frontmatter contiene los valores normativos; la prosa describe su aplicación. La estructura sigue [el formato DESIGN.md](https://raw.githubusercontent.com/google-labs-code/design.md/main/docs/spec.md).

## Colors

La paleta combina un acento profundo con una base neutra clara. Los nombres de esta sección corresponden a las claves del frontmatter.

### Primary

| Token | Carácter y uso observado |
| --- | --- |
| primary | Granate: marca, trazo del nombre, acentos en titulares, acciones, enlaces, selección y progreso de lectura. |
| primary-foreground | Blanco: texto de las acciones con fondo granate, incluido el envío. |
| accent | Tinte de granate: respuesta al pasar el puntero sobre las flechas de galería. |

### Neutral

| Token | Carácter y uso observado |
| --- | --- |
| background | Blanco neutral: página, cabecera, pie y panel de galería. |
| foreground | Tinta: texto principal y enlaces neutrales. |
| muted | Gris de superficie: bloque biográfico, retrato y marcos de proyectos. |
| muted-foreground | Gris de lectura: descripciones, categorías, pies y metadatos. |
| border | Gris de estructura: separadores de la cabecera, proyectos, chips, tarjetas y controles de galería. |
| tile | Blanco elevado (#ffffff; #2a242a en oscuro): píldoras, chips, tarjetas de principios, canales de contacto y tarjeta del formulario. |
| dot | Granate translúcido: trama de puntos decorativa junto al retrato. |
| contact-surface | Neutro suave: banda de contacto que mantiene la lectura en tinta. |
| contact-placeholder | Gris de ayuda: texto de ejemplo en campos de contacto. |
| contact-border | Gris de campo: línea inferior de los campos en reposo. |

Las imágenes conservan sus propios colores. Las portadas móviles utilizan tonos vinculados a cada producto: gris verdoso para Civix, lavanda para ArmonyX y melocotón para Antoja. Esos fondos pertenecen a la presentación de los artefactos y no introducen acentos nuevos para la navegación.

**The Single Accent Rule.** El granate reúne identidad, enlaces, selección y acción. En esta superficie se reserva a controles y detalles; la presentación personal y el contacto conservan fondos neutros.

## Typography

**Display Font:** Manrope.
**Body Font:** Manrope, cargada mediante next/font/google con el fallback generado por Next.js y visualización swap.

La familia tiene una presencia sobria y legible. Los titulares emplean un espaciado apretado; el texto descriptivo dispone de mayor interlineado. La escala responde a funciones y anchos de pantalla, sin una razón matemática única.

| Rol del frontmatter | Uso observado |
| --- | --- |
| display | Nombre del autor en tinta; tamaño fluido y trazo granate bajo la segunda línea. |
| headline | Titulares de sección: proyectos, biografía y trayectoria. |
| title | Títulos de los artículos de proyecto. |
| eyebrow | Índice de sección en mayúsculas espaciadas, con número granate y una línea corta. |
| body | Descripciones de proyectos y texto de contacto. |
| label | Navegación y acción principal. |
| label-strong | Enlaces de texto y selección de Imágenes/Video. |
| contact-action | Texto del botón de envío. |
| control | Campos y botones de contenido de la galería en reposo. |
| caption | Metadatos y texto auxiliar de menor tamaño. |

El rol profesional utiliza un cuerpo destacado (21px, peso 600) y la introducción un cuerpo más amplio (16.5px). Las etiquetas de datos, tecnologías, canales y columnas de trayectoria usan mayúsculas pequeñas espaciadas (11–12px, peso 700, 0.1em). El pie del retrato presenta una frase sobre el desarrollo (12.5px) y un acceso a GitHub, sin localidad. La experiencia combina fecha auxiliar (12px, números tabulares), título (19px, peso 700), puesto (13.5px) y contribuciones (15px). Las descripciones extensas limitan su línea (60–62ch). El texto de la galería admite una línea más larga (72ch). El contador de imágenes usa números tabulares.

En el rango intermedio, el nombre usa clamp(3rem, 6.4vw, 4.2rem). En móvil usa clamp(2.7rem, 12.5vw, 4rem) con interlineado 1.04. Los titulares de sección se fijan (32px) y los títulos de proyecto se compactan (23px). El contacto tiene su propia escala de titular (clamp(2.5rem, 4.8vw, 3.75rem)) y pasa a un tamaño fijo en móvil (40px).

**The One Typeface Rule.** Manrope cubre titulares, texto y controles. La jerarquía cambia con tamaño, peso y espaciado, sin introducir una segunda familia.

## Layout

El contenedor central combina ancho máximo (1160px) y margen flexible. En escritorio ocupa el ancho de ventana menos un espacio total (96px), equivalente a un margen lateral (48px). La cabecera permanece visible, translúcida con desenfoque de fondo, y utiliza una altura de 76px; las anclas tienen una compensación de desplazamiento (96px).

La composición inicial emplea dos columnas con proporción (1.55fr / .9fr), separación amplia (96px) y espacio superior (80px). La píldora de disponibilidad, el nombre y la presentación profesional ocupan la columna principal; el retrato se alinea a la derecha con ancho máximo (360px), frase breve y enlace social. Debajo, la franja de datos ocupa ambas columnas en cuatro celdas separadas por líneas finas (88px por encima). Los ocho proyectos utilizan dos columnas iguales, con separación horizontal (48px) y vertical (96px). Todos conservan el mismo marco y jerarquía de artículo, sin una fila destacada de Konansa. La biografía y los principios ocupan dos columnas (1fr / 1.05fr, 88px); la trayectoria usa dos columnas (1.2fr / 1fr, 80px); el contacto combina invitación, canales y la tarjeta del formulario sobre una banda neutra suave. Las secciones principales usan un espacio vertical de 112–120px.

El ritmo reúne distancias cortas para controles y metadatos, distancias medias para grupos y espacios amplios entre secciones. Las tecnologías fluyen como chips y se envuelven según el espacio disponible.

| Rango observado | Adaptación construida |
| --- | --- |
| De 761px a 1050px | El contenedor deja 32px por lado; mantiene el héroe en dos columnas, la franja de datos pasa a 2 × 2, la biografía se apila y se reducen huecos y rellenos. |
| Hasta 760px | El contenedor deja márgenes laterales (20px); cabecera en dos filas (104px); presentación, proyectos, biografía, trayectoria y contacto pasan a una columna. Las acciones del héroe ocupan el ancho disponible, el retrato aparece completo en 4:5 bajo las acciones, con su marco y su frase, y los datos se listan en filas. Los principios usan una columna con el icono a la izquierda. Las secciones acortan su espacio vertical (72px). |
| Hasta 400px | Los márgenes laterales se reducen (16px), la navegación se compacta, cada dato apila etiqueta y valor y los dos campos iniciales del formulario pasan a una columna. |

La galería cabe en la ventana mediante ancho y altura limitados, con desplazamiento vertical dentro del panel. En escritorio deja una separación exterior total (40px), usa ancho máximo (980px) y relleno (24px). En móvil deja una separación exterior total (20px) y relleno (16px). Las miniaturas se desplazan horizontalmente cuando exceden el espacio.

**The Responsive Flow Rule.** Cuando el ancho deja de sostener dos columnas, los contenidos pasan a una secuencia vertical y conservan su orden de lectura.

## Elevation & Depth

La página usa superficies mayoritariamente planas: líneas finas separan regiones y los cambios de tono delimitan biografía y contacto. La cabecera es translúcida (82% del fondo) con desenfoque, de modo que el contenido pasa por debajo sin perder legibilidad. La presentación personal permanece abierta sobre el fondo de página; el retrato tiene una sombra amplia y suave, un marco granate desplazado y una trama de puntos. Los artículos no tienen caja ni sombra en reposo; al pasar el puntero, la portada se eleva 3px con una sombra difusa. Las piezas pequeñas usan la superficie tile con borde de 1px; solo la tarjeta del formulario lleva sombra propia (tile-shadow). Los marcos de teléfono incorporan una sombra breve para separar el dispositivo de su fondo. La galería añade profundidad funcional: el visor se superpone a un fondo oscuro atenuado (62%) con desenfoque de 8px; dentro, el dock y las flechas son de vidrio esmerilado y los dispositivos proyectan sombras amplias sobre el escenario.

Las sombras distintivas son device-frame (teléfono), modal-gallery (superposición amplia y suave), tile-shadow (tarjeta del formulario) y la sombra granate tenue bajo las acciones sólidas. El panel se abre y cierra con fundido y un cambio breve de escala; ese movimiento pertenece al diálogo.

**The Modal Depth Rule.** La sombra expresa superposición o interacción: la galería, el relieve de los teléfonos, la tarjeta del formulario y la elevación de una portada bajo el puntero. Los artículos de proyecto se separan con espacio, líneas y tono.

## Shapes

Las esquinas suavizadas siguen la función: acciones (12px; 10px en la variante compacta), píldoras y chips completamente redondeados (999px), tarjetas de principios (18px), portadas (18px; 14px en móvil), panel modal (20px) y tarjeta del formulario (24px; 20px en móvil). La presentación personal no lleva una caja exterior en escritorio. Los campos de contacto son rectos y se delimitan mediante una única línea inferior. Los separadores de sección son finos (1px).

El visor usa esquinas de 26px (24px arriba en la hoja móvil), el escenario 18px (16px en móvil), el video 14px, el dock 16px, las miniaturas 5–6px y las acciones 12px; los filtros son píldoras y las flechas, círculos. Las capturas móviles utilizan un teléfono de borde oscuro (6px), esquinas exteriores (28px; 26px en móvil) e interiores (22px). Las panorámicas tienen un marco de navegador y una barra superior discreta. Las flechas de proyecto se apoyan en un círculo pequeño (42px); no definen la silueta del artículo.

Los marcos de todos los proyectos usan proporción panorámica (16:10) con un anillo interior de 1px. Civix y ArmonyX enmarcan dos capturas de portada y Antoja tres, en teléfonos con proporción (390:844), borde oscuro y esquinas exteriores (22px) e interiores (17px); en móvil se compactan (16px y 12px). El retrato inicial usa la fotografía vertical de estudio (`public/imagenes/yo.jpg`, JPEG de 800 × 1421) en un marco 4:5 con esquinas (20px) y un recorte que deja aire sobre la cabeza (object-position 50% 24%); detrás, un marco granate de 1.5px desplazado 18px hacia abajo y la derecha, y una trama de puntos granate en la esquina superior izquierda. En móvil el retrato conserva el formato 4:5 y ocupa el ancho disponible menos 16px (hasta 400px), con esquinas de 18px, el marco granate desplazado 14px y una trama de puntos más pequeña; la frase y el acceso a GitHub siguen debajo. Las galerías y sus miniaturas usan ajuste completo; el retrato usa recorte. El trazo bajo el nombre es una línea curva granate fina (2px), ligeramente inclinada. La línea de tiempo usa nodos circulares (11px, borde granate de 2px) unidos por una línea de 1px.

**The Open Article Rule.** La captura puede tener esquinas suaves; el artículo completo no necesita una caja exterior. Título, categoría, descripción y enlace permanecen fuera del marco de la imagen.

## Components

### Buttons and links

La acción principal es un botón granate (50px de alto) con texto blanco, flecha y una sombra granate tenue. Su color se oscurece al pasar el puntero. La acción secundaria (Conectemos, LinkedIn y GitHub) es un botón tile con borde fino e icono; al pasar el puntero, borde y texto se tiñen de granate. Los enlaces de texto usan granate, peso fuerte y subrayado al pasar el puntero; Visitar sitio usa tinta cuando acompaña a una galería.

El envío ocupa el ancho de la tarjeta del formulario, con fondo granate y texto blanco; al pasar el puntero se oscurece. Durante el envío queda deshabilitado y atenuado, con icono de carga y el texto Enviando. Los iconos de la interfaz proceden de Lucide y acompañan texto o nombres accesibles. Las flechas de los accesos se desplazan ligeramente en la dirección de la acción al pasar el puntero (2px, 240ms).

### Navigation

La cabecera reúne una marca textual, tres enlaces de ancla, un selector Español/English y una acción de tema con iconos de luna/sol y nombres accesibles. El selector usa Radix Select con un panel de 168px, radio de 12px y sombra suave; sus opciones miden 44px de alto. La opción elegida tiene fondo granate tenue y una marca de verificación. El panel hereda las superficies de ambos temas, admite flechas, selección por teclado, Escape y cierre exterior; aparece con un desplazamiento de 4px durante 160ms y respeta movimiento reducido. La marca mezcla granate y tinta; Hablemos es una píldora con borde granate tenue y flecha que se rellena de granate al pasar el puntero o cuando el contacto es la sección activa. Los enlaces cambian a granate al pasar el puntero; el subrayado se dibuja al pasar el puntero o recibir foco. PortfolioMotion marca con `aria-current="true"` el enlace de la sección que cruza el 40% superior de la ventana (y la última al llegar al final); ese enlace queda en granate y subrayado. Una línea granate fina (2px) indica el avance de lectura bajo la cabecera. En móvil, marca y preferencias ocupan la primera fila y los tres enlaces permanecen visibles en una segunda fila. Las acciones de preferencias miden al menos 44px de alto y admiten teclado.

Al cambiar de tema, el nuevo modo se revela como un círculo que crece desde el botón de luna/sol (View Transitions, 680ms) y el icono entra girando; sin soporte o con movimiento reducido, el cambio es inmediato. La etiqueta theme-color sigue al tema elegido (#fafafa o #171517) para teñir la barra del navegador móvil.

El enlace Saltar al contenido se muestra al recibir foco. El pie reúne la marca con su lema, la autoría, los accesos sociales (fondo granate tenue al pasar el puntero) y una píldora Volver arriba; el lema se retira en móvil y la autoría pasa a su propia línea.

### Project articles and image frames

Cada artículo reúne captura, número, categoría, título, descripción, reconocimiento, tecnologías y acciones. El título y la línea de metadatos forman un `hgroup`: en el documento el h3 va primero y la línea «01 — categoría» se muestra encima mediante `order`; el número es decorativo (aria-hidden). El reconocimiento, cuando existe, es una insignia en píldora con tinte granate, icono y texto granate. Las tecnologías son chips con borde fino dentro de una lista con nombre accesible. Las acciones se empujan al final del artículo sobre una línea fina, de modo que quedan alineadas entre las dos columnas. La captura enlazada tiene un botón circular sobre tile que, al pasar el puntero o recibir foco, se despliega en píldora con el número de vistas de la galería («6 vistas»); en pantallas táctiles el número se muestra siempre. La portada además tiene un aumento de escala leve de la imagen (1.03) y una elevación de 3px al pasar el puntero.

Los ocho proyectos comparten estructura: imagen, número, categoría, título, descripción y acciones; la tecnología y el reconocimiento aparecen cuando existen datos. Las portadas de Civix y ArmonyX presentan dos capturas móviles reales; Antoja presenta tres, una por rol. Los teléfonos se inclinan de forma opuesta y se organizan mediante CSS. La interfaz capturada no se regenera. Todas las portadas abren una galería con un titular y un marco decorado por imagen, y sus notas indican el contexto de demostración.

Las fotografías gastronómicas de Antoja son cuatro imágenes ilustrativas creadas con ImageGen para completar el catálogo demo, que originalmente carecía de fotos. Se incorporan como contenido del entorno externo antes de capturar la aplicación Flutter original. La nota de fuente distingue esta intervención del diseño y la interfaz del producto; las capturas del portafolio no regeneran pantallas mediante IA.

Konansa ocupa un artículo de la misma selección. Su portada utiliza una composición del panel financiero; la galería conserva dos composiciones recompuestas, identificadas como presentaciones, la captura histórica y el video original. La galería ocupa el lugar de su sitio desaparecido. La presentación del autor utiliza su retrato y descripción profesional, sin mostrar su localidad.

La banda biográfica abre con el índice 02, un texto personal sobre curiosidad y construcción de productos y dos botones secundarios (LinkedIn y GitHub). A su lado, cuatro cualidades se presentan como tarjetas tile en una rejilla 2 × 2, cada una con su icono Lucide sobre un cuadrado de tinte granate; las tecnologías siguen debajo como chips. La introducción se apila hasta 1050px para dar espacio de lectura a las cualidades; estas usan una columna hasta 760px, con el icono a la izquierda. «Experiencia y formación» tiene su índice 03, un título propio y dos columnas encabezadas por un icono y una etiqueta en mayúsculas: experiencia con fechas, puesto y contribuciones concretas (marcadas con un guion granate), y formación con programa, institución y periodo. Cada entrada es un nodo de una línea de tiempo vertical. Las contribuciones y fechas proceden del CV; las descripciones de los ocho proyectos explican también sus tecnologías.

La franja de datos del héroe es una lista de definiciones con nombre accesible (En resumen / At a glance): enfoque, stack principal, reconocimientos y formación. Sus valores proceden del CV y de los proyectos documentados; no introduce métricas, promedios ni distinciones nuevas.

### Language and color preferences

El primer HTML se genera en español o inglés según `Accept-Language`, con prioridad para la cookie funcional `jlrv-locale` si existe. La selección manual actualiza el contenido del servidor sin navegar a otra página; el proveedor mantiene el atributo `lang` sincronizado. No se sustituye texto después de hidratar para detectar el idioma. La traducción comprende navegación, contenido, metadatos, mensajes del formulario, controles accesibles, notas y pies de las 42 imágenes. Las capturas conservan los textos originales de los proyectos.

El modo claro conserva sus superficies y el granate #800000. El oscuro utiliza fondo #171517, superficie biográfica #211d21 y contacto #251e23, texto #f2ebed y secundario #bcb1b8. Los enlaces y el foco usan un tinte de granate #f0a0af; las acciones sólidas usan #8b263c con texto blanco y #a33850 al pasar el puntero. `next-themes` conserva la elección en `jlrv-theme` y aplica la clase antes de mostrar la página. El modo inicial es claro; al cambiar se desactivan las transiciones globales para evitar destellos de color. Los controles renderizan una estructura estable entre servidor y cliente.

El selector de idioma adapta el ancho a sus etiquetas. Las secciones permiten el crecimiento de las traducciones y utilizan propiedades lógicas para la separación. Las galerías adaptan su superficie exterior al tema. El durazno de Antoja (#fff1e9) y su tinta (#242327) son colores propios del proyecto y permanecen iguales en ambos modos.

### Contact fields and feedback

La sección abre con el índice 04, el titular en tinta con Hablemos en granate, una invitación breve y la etiqueta «También me encuentras en», seguida de dos canales (LinkedIn y GitHub) como filas tile con icono sobre tinte granate, nombre, dirección abreviada y flecha. El formulario vive en una tarjeta tile con sombra suave.

Los campos conservan etiquetas visibles de nombre, correo y mensaje. Nombre y correo se presentan juntos cuando el ancho lo permite; el mensaje ocupa la fila completa. Los campos son transparentes sobre la tarjeta, con etiquetas y texto en tinta, cursor granate y línea inferior gris. El texto de ejemplo usa el gris de ayuda. El foco vuelve granate la línea inferior, añade una línea de énfasis y una variación tonal tenue. El mensaje permite cambiar su altura.

La validación es propia (noValidate): al enviar, cada campo vacío o inválido muestra bajo su línea un mensaje granate con icono, su etiqueta y su línea se vuelven granate, el campo recibe aria-invalid y aria-describedby, el foco va al primer error y el estado anuncia «Revisa los campos marcados». Tras el primer intento, los mensajes se actualizan mientras se escribe. El mensaje requiere al menos 10 caracteres y el correo un formato válido. Tras un envío correcto, la tarjeta sustituye el formulario por una confirmación: un círculo con check que se dibuja, el titular de éxito, el agradecimiento y «Enviar otro mensaje», que devuelve un formulario vacío con el foco en Nombre.

El formulario conserva el envío existente mediante Formspree: validación de campos requeridos y correo, petición JSON, bloqueo de campos y acción durante la carga, confirmación o error visible y notificación mediante Sonner. El texto de estado utiliza una región de anuncio cortés. El éxito limpia los campos; el fallo conserva el mensaje para reintentar y ofrece LinkedIn como alternativa. El endpoint no forma parte del sistema visual.

### Project gallery

La galería es un visor de proyecto. En escritorio (desde 900px) ocupa hasta 1240 × 840px y combina un escenario a la izquierda con un panel lateral de 360px (320px entre 900 y 1100px). El panel reúne número y categoría, título, «Sobre el proyecto» con la descripción visible, reconocimiento, chips de tecnología, controles, la información de la vista, las acciones y la nota de fuente. Por debajo de 900px el visor se apila en una columna con desplazamiento interno; hasta 760px se abre como hoja inferior que sube desde el borde (94dvh como máximo, esquinas superiores de 24px y respeto del área segura).

El escenario conserva el fondo propio de cada proyecto: durazno para Antoja (con tinta #242327), índigo para ArmonyX, verde para Civix y tonos discretos asociados a los otros cinco productos. Sobre ese color añade una luz radial suave y una trama de puntos con máscara. Las capturas forman un carrusel en perspectiva: la activa ocupa el centro a tamaño completo y sus vecinas aparecen a los lados reducidas (0.8 y 0.64), atenuadas y giradas hacia el centro (14° y 20° en teléfonos; 9° y 12° en navegador). La navegación es circular, así que la última captura asoma a la izquierda de la primera. Las capturas móviles usan un teléfono con bisel proporcional y las panorámicas un marco de navegador con barra de 30px y pantalla 16:10. Todas se muestran completas (object-fit: contain) y «Ampliar» abre el recurso original. Pulsar una vecina la activa.

Las miniaturas viven en un dock de vidrio esmerilado sobre la base del escenario y toman la forma de su captura: teléfonos de 24 × 52px (20 × 43px en móvil) y ventanas de 64 × 40px (46 × 29px en móvil). La activa se eleva y recibe un contorno del color de tinta del escenario; el dock se desplaza solo para centrarla sin mover el diálogo. Las flechas anterior/siguiente son círculos de vidrio de 48px (38px en móvil). El escenario recibe el foco al abrir y admite las flechas del teclado en todo el diálogo, además de deslizar con el dedo o arrastrar con el ratón.

Bajo el escenario (o en el panel en escritorio), la información de la vista muestra «Vista 01 / 06» con número tabular, una barra de progreso granate y el titular de la captura, que se anuncia en una región cortés; la categoría, la marca de tiempo o la nota aparecen debajo. Konansa ofrece un control segmentado Imágenes/Video con indicador deslizante; el video ocupa el escenario a 16:9. Antoja ofrece filtros en píldora (Todas, Cliente, Negocio y Repartidor); la activa es granate sólido, y cambiar de filtro vuelve a la primera imagen y limita el contador, el carrusel y el dock a esa selección. Las acciones son botones tile: Ampliar, Visitar sitio (granate sólido cuando existe) y Ver en YouTube.

El diálogo conserva la gestión de foco de Radix, el cierre mediante Escape y la devolución de foco al acceso que lo abrió; el botón de cierre es un cuadrado tile de 40px que gira al pasar el puntero. Al cerrarlo vuelve a la primera imagen y a la vista Imágenes. La ausencia de imágenes tiene un mensaje propio.

La galería de Konansa reúne dos composiciones locales WebP, producto-v2.webp y panel-v2.webp, y la captura histórica de su página. Las composiciones mejoran la presentación a partir del material original y llevan la nota Composición de presentación. Los cinco fotogramas del video m_L6e_WbdYo permanecen como material fuente documentado en [el README de capturas](public/imagenes/konansa/README.md); las etiquetas y textos alternativos residen en [los datos del portafolio](src/lib/portfolio.ts).

**The Contextual Focus Rule.** El foco usa granate sobre las superficies claras. Los campos de contacto señalan el foco con su línea inferior y cursor granate.

Los cambios de color de acciones, navegación y enlaces sociales son breves (180ms, ease). Las imágenes de proyecto usan un cambio de escala más pausado (600ms). Las acciones sólidas (Ver proyectos y Enviar mensaje) reciben un barrido de luz al pasar el puntero (780ms). Con un puntero fino, cada portada se inclina en 3D hacia el cursor (hasta 2.5° y 3.5°) y muestra un brillo radial que lo sigue; al salir vuelve a su sitio (600ms). Al pasar sobre el retrato, la foto se acerca levemente y el marco granate y la trama de puntos se separan. La cabecera gana una sombra suave en cuanto la página se desplaza.

El visor se abre con una subida y escala breves (560ms; en móvil, la hoja sube desde abajo en 520ms y baja en 260ms al cerrarse). El escenario se descubre con un recorte que se abre (760ms), las capturas se despliegan en abanico desde el centro (900ms), el dock y las flechas suben después y los bloques del panel entran escalonados (de 140 a 360ms). Al cambiar de captura, el carrusel se desliza (760ms), la barra de progreso avanza, el número sube y el titular entra con un leve desenfoque que se aclara (560ms).

La entrada inicial es escalonada: disponibilidad, rol, descripción y acciones suben 12px con fundido (720ms, retrasos de 0 a 260ms). Cada línea del nombre sube desde detrás de una máscara (1000ms, la segunda 100ms después), el retrato conserva su descubrimiento (850ms) y el trazo granate se dibuja una sola vez cuando el nombre ya está en su sitio (760ms, tras 760ms). El punto de disponibilidad emite tres pulsos y queda en reposo. Los teléfonos responden al pasar el puntero con cambios cortos de inclinación y desplazamiento (480ms). Durante la lectura, PortfolioMotion descubre los medios (900ms, desde 28px con un recorte que se abre) y el texto marcado (720ms, desde 18px) —incluidos cada dato del héroe y cada tarjeta de principios con retrasos de 45ms, el cuerpo de cada proyecto, cada nodo de la trayectoria y la segunda columna de proyectos con 90ms de retraso— con una curva común (cubic-bezier(0.16, 1, 0.3, 1)). Los titulares de sección (Proyectos seleccionados, La curiosidad…, Experiencia y formación y el titular de contacto) usan RevealWords: cada palabra sube desde detrás de su máscara (860ms, 70ms entre palabras) y los lectores de pantalla reciben la frase completa en un texto oculto; el índice, los párrafos y la tarjeta del formulario entran por separado. Donde el navegador admite animaciones ligadas al desplazamiento, las líneas de la trayectoria y la línea del índice de cada sección se dibujan a medida que entran en la ventana. El contenido base permanece visible y cada entrada se ejecuta una vez. El motor excluye controles interactivos y deja el contenido legible si no dispone de las APIs de animación. En el mismo ciclo de desplazamiento actualiza el progreso de lectura y la sección activa de la navegación.

**The Purposeful Motion Rule.** El movimiento presenta contenido o confirma una interacción. Las entradas ocurren una vez, sin bucles, y la preferencia de movimiento reducido conserva una lectura estática.

La preferencia de movimiento reducido elimina el desplazamiento suave, desactiva las entradas (incluidas las del nombre, los pulsos, el visor y su carrusel), el trazo y los dibujos ligados al desplazamiento, cancela las entradas gestionadas por PortfolioMotion, desactiva la inclinación y el brillo de las portadas y el barrido de las acciones, y retira los desplazamientos de respuesta. Las transiciones restantes se reducen a una duración mínima (0.01ms), con una sola repetición. El progreso bajo la cabecera refleja el desplazamiento sin una animación autónoma. Estas extensiones están registradas en el sidecar.

### Identity, sharing and not found

Las imágenes pasan por la optimización de Next.js: cada dispositivo recibe WebP del ancho que necesita según `sizes` (portadas: 100vw en móvil, 50vw en tablet y 560px en escritorio; teléfonos de portada: 100–150px; capturas del visor: 160–320px en móvil y hasta 760px en navegador). Las capturas del visor usan calidad 85 para conservar el texto de las interfaces; el resto, 75. Las dos primeras portadas cargan de inmediato y las demás de forma diferida. El retrato se importa como recurso estático: su URL lleva un hash de contenido (reemplazar `public/imagenes/yo.jpg` renueva todas las cachés) y muestra un desenfoque mientras carga.

Para buscadores, la página declara su URL canónica, autor, `sitemap.xml` y `robots.txt`, y datos estructurados schema.org (WebSite y Person) con nombre, puesto, foto, descripción, LinkedIn, GitHub, universidad y tecnologías. No incluyen correo, teléfono ni ubicación.

El favicon es un monograma «JL»: trazos blancos redondeados sobre un cuadrado granate de esquinas suaves, en `icon.svg`, `favicon.ico` (16–64px) y `apple-icon.png` (180px, a sangre para la máscara de iOS). La vista previa al compartir (`opengraph-image`, 1200 × 630) reproduce la portada: barra granate superior, índice «PORTAFOLIO · JLRV.DEV», nombre en Manrope 800 con punto granate, trazo, rol, chips de stack y retrato con marco granate desplazado. Manrope se descarga como subconjunto al construir; sin red se usa la fuente por defecto. Los metadatos declaran la URL pública como base y tarjetas `summary_large_image`.

La página 404 conserva la identidad sobre una trama de puntos con máscara: marca, un «404» de gran tamaño con el cero granate que entra girando, titular, explicación y dos acciones (Volver al inicio y Ver proyectos), en el idioma del visitante.

## Do's and Don'ts

### Do

- Do conservar Manrope, los neutros claros y el granate como vocabulario de esta superficie; los tintes y líneas nuevas derivan del mismo granate.
- Do abrir cada sección con su índice numerado y mantener la numeración correlativa si se añaden secciones.
- Do mostrar las capturas principales completas, con texto alternativo y una descripción próxima.
- Do mantener el foco visible, los nombres accesibles de los controles y los mensajes de estado del formulario.
- Do conservar la adaptación de columnas, el desplazamiento de miniaturas y la preferencia de movimiento reducido.
- Do mantener el fondo propio de cada proyecto en el escenario del visor y mostrar cada captura completa dentro de su teléfono o navegador.
- Do limitar los datos del héroe a información documentada en el CV o en los proyectos.
- Do usar RevealWords para nuevos titulares de sección y la clase heading-accent para el acento granate; no colorear todos los span de un titular.

### Don't

- Don't recortar las capturas o miniaturas para llenar su marco; el retrato tiene una función distinta.
- Don't encerrar cada proyecto en un panel con fondo y sombra; los artículos construidos se organizan mediante imagen, tipografía y espacio. Las superficies tile se reservan a piezas pequeñas y al formulario.
- Don't convertir la presentación personal o el contacto en grandes superficies granate; el acento se concentra en detalles y acciones.
- Don't añadir métricas, años de experiencia o distinciones no documentadas a la franja de datos.
- Don't añadir animaciones en bucle ni ocultar contenido detrás de una entrada obligatoria.
- Don't reemplazar las etiquetas de los campos ni los nombres accesibles de las flechas por iconos sin descripción.

Las rampas tonales del sidecar son muestras generadas para el panel de diseño; no amplían la paleta usada por esta página.

