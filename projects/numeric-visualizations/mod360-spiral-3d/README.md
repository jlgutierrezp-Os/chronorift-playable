# Rueda de cribado MOD360 en espiral 3D — v1.0

**Proyecto independiente de visualización gráfica y exploración numérica.** No es ChronoRift ni forma parte de su runtime de juego.

## Abrir la visualización

- **Ejecutar en navegador (GitHub Pages):** [Rueda MOD360 3D v1.0](https://jlgutierrezp-os.github.io/chronorift-playable/projects/numeric-visualizations/mod360-spiral-3d/Rueda%20de%20cribado%20mod%20360%20en%20espiral%203D%20v%201.0.html)
- **Ver código HTML en GitHub:** [Rueda de cribado mod 360 en espiral 3D v 1.0.html](https://github.com/jlgutierrezp-Os/chronorift-playable/blob/main/projects/numeric-visualizations/mod360-spiral-3d/Rueda%20de%20cribado%20mod%20360%20en%20espiral%203D%20v%201.0.html)
- **Obtener el HTML sin formato (RAW):** [raw.githubusercontent.com](https://raw.githubusercontent.com/jlgutierrezp-Os/chronorift-playable/main/projects/numeric-visualizations/mod360-spiral-3d/Rueda%20de%20cribado%20mod%20360%20en%20espiral%203D%20v%201.0.html)

## Uso

1. Abre el enlace **Ejecutar en navegador** en un navegador moderno. Para usar la versión publicada, no necesitas clonar el repositorio.
2. Espera a que se cargue la escena 3D y sus bibliotecas externas.
3. Arrastra sobre la escena para rotar la vista; usa la rueda del ratón o el gesto de pellizco para acercar o alejar.
4. Usa **Superior**, **Lateral** o **Isométrica** para cambiar la cámara.
5. Ajusta la cantidad de primos y la representación: espiral 3D o matriz XYZ; modifica ángulo, radio, altura y color.
6. Selecciona una familia (r\) módulo 360 para resaltarla. Activa las guías, los primos gemelos o la rotación automática cuando lo necesites.
7. Abre **Selector** para consultar un primo, explorar relaciones y trazar patrones de varios saltos. Puedes crear grupos, asignarles colores y examinar sus familias, profundidad o ramificaciones.
8. Abre **Matriz** para explorar la relación N = 360k + r, cambiar los orígenes y el número de vueltas, colorear por menor factor primo o marcar gemelos.
9. Abre **Análisis** y **Validación CP16** para revisar los resúmenes y las comprobaciones incluidas en esta versión.
10. Para cargar una lista propia, usa el selector de archivo del panel **Controles**. La versión actual admite archivos ZIP/TXT/CSV/LST/DAT; la carga está limitada por la memoria del navegador y la validación descrita por el propio HTML.

## Teclas y gestos

- **Arrastrar:** rotar la escena.
- **Rueda / pellizco:** zoom.
- **H:** ocultar o volver a mostrar los paneles.
- **Toque o clic en un punto:** seleccionar y mostrar relaciones.

## Modificar el proyecto

Edita el HTML canónico en esta carpeta. El enlace RAW permite descargarlo o consumirlo como texto plano; el enlace GitHub permite revisar el historial y proponer cambios.

La visualización usa bibliotecas externas cargadas desde CDN. Se requiere conexión a Internet para obtenerlas. El HTML es autocontenido en estructura, estilos y lógica, pero no incluye una copia local de esas bibliotecas.

## Alcance y límites de la versión

- La interfaz representa primos por clases módulo 360, con espiral 3D y matriz origen × vuelta.
- La importación de listas no equivale a un motor de cálculo escalable para 100 millones de valores; no debe interpretarse como procesamiento streaming.
- Los indicadores y afirmaciones visibles son resultados de la implementación de esta versión; deben verificarse con conjuntos y métodos independientes antes de usarse como conclusiones matemáticas.

## Separación de proyectos

- **Juego ChronoRift:** [entrada del proyecto](../../../games/chronorift/README.md).
- **Visualizaciones numéricas:** este directorio.
