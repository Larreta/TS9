# ESPOL MateLab · publicación en GitHub Pages

Este paquete contiene 49 archivos de publicación. Conserva las soluciones, teoría, laboratorios, imágenes y PDF de la versión V4. Las 475 fórmulas vectoriales se agrupan en formulas.js para reducir la cantidad de archivos; no se recalculan ni se convierten en imágenes de mapa de bits.

## Subir la página

1. Descomprime el ZIP en tu computadora.
2. En la opción de carga de GitHub, arrastra TODO el contenido descomprimido: los archivos de la raíz y las carpetas assets y pdf. No subas el ZIP como si fuera la página.
3. Confirma la carga con Commit changes en la rama donde publicarás el sitio.
4. En Settings > Pages selecciona esa misma rama y la carpeta raíz (root) como origen de publicación, si usas la publicación desde una rama.
5. Espera la publicación y abre la dirección que muestra GitHub Pages.

El archivo index.html debe quedar en la raíz de la carpeta publicada. No hace falta instalar dependencias ni ejecutar compiladores. Mantén los nombres de los archivos y de las carpetas. Puedes abrir index.html directamente para comprobar el contenido antes de publicarlo.

## Archivos

- index.html: estructura y controles.
- estilos.css: diseño adaptable y temas.
- datos.js: enunciados, teoría y soluciones.
- laboratorio.js, construcciones.js y rotulos.js: laboratorios interactivos.
- app.js: navegación y controles de avance.
- formulas.js: fórmulas SVG vectoriales obtenidas con LaTeX.
- assets/: 19 imágenes originales.
- pdf/: documento completo y 19 documentos individuales.

Los PDF y el código de las soluciones y laboratorios son idénticos a los de V4. Este es un paquete de publicación; los generadores y archivos auxiliares de edición siguen disponibles en el paquete completo anterior.
