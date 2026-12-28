# Rueda de cribado MOD360 en espiral 3D — v1.0

**Proyecto independiente de visualización matemática y gráfica.** No es ChronoRift ni forma parte del runtime del juego.

## Accesos oficiales

- **Ejecutar:** [GitHub Pages — MOD360 3D v1.0](https://jlgutierrezp-os.github.io/chronorift-playable/projects/numeric-visualizations/mod360-spiral-3d/Rueda%20de%20cribado%20mod%20360%20en%20espiral%203D%20v%201.0.html)
- **Editar/revisar:** [HTML fuente en GitHub](Rueda%20de%20cribado%20mod%20360%20en%20espiral%203D%20v%201.0.html)
- **RAW:** [Descargar o consumir el HTML sin formato](https://raw.githubusercontent.com/jlgutierrezp-Os/chronorift-playable/main/projects/numeric-visualizations/mod360-spiral-3d/Rueda%20de%20cribado%20mod%20360%20en%20espiral%203D%20v%201.0.html)

El enlace **Ejecutar** abre la aplicación publicada. El enlace **Editar/revisar** abre el archivo versionado. El enlace **RAW** entrega el texto fuente, no una vista ejecutable.

## Instrucciones de uso

1. Abre **Ejecutar** en un navegador moderno. No necesitas clonar el repositorio.
2. Mantén conexión a Internet: Three.js 0.128.0, OrbitControls y JSZip se cargan desde CDN.
3. Arrastra sobre la escena para rotar; usa la rueda del ratón o el gesto de pellizco para acercar/alejar.
4. Usa **Superior**, **Lateral** o **Isométrica** para cambiar la cámara.
5. En **Controles**, selecciona **Espiral 3D** o **Matriz XYZ**; ajusta cantidad visible, ángulo, radio, altura y codificación de color.
6. Usa **Resaltar una familia r (mod 360)** para destacar una clase. **Guías de las 96 familias** muestra las direcciones de las clases reducidas.
7. Activa **Marcar primos gemelos** o **Rotación automática** para comparar la geometría.
8. En **Selector**, escribe un primo o selecciona un punto. Puedes seguir relaciones (gemelos, separados por 4 o 6, misma familia +360k, primo consecutivo y relaciones de Cunningham/Sophie Germain), trazar varios saltos y crear grupos.
9. En **Matriz**, explora N = 360k + r, cambia entre orígenes CP16 y las 96 familias, y ajusta el número de vueltas.
10. En **Análisis**, revisa los recuentos y gráficos de la muestra cargada. En **Validación CP16**, consulta las afirmaciones incluidas en esta versión.
11. Pulsa **H** u **Ocultar todo** para ocultar/mostrar paneles. En móvil, los paneles se adaptan; toca los controles para abrirlos.

## Importar una lista propia

El selector de archivo del panel **Controles** acepta .zip, .txt, .csv, .lst y .dat. En ZIP se leen los archivos TXT/CSV/LST/DAT encontrados dentro.

Límites observados en el HTML v1.0:

- Extrae secuencias de dígitos, elimina duplicados y ordena los valores.
- El lector intenta detener cada archivo de texto al alcanzar 2,000,000 de valores únicos; en ZIP el corte no está implementado como un límite global estricto para todos sus miembros. No lo trates como una garantía de memoria.
- Requiere al menos 100 valores.
- **La comprobación de primalidad es por muestreo disperso (aproximadamente hasta 300 posiciones), no exhaustiva.** Un compuesto situado entre las posiciones examinadas podría pasar. No uses esta carga como certificación de que todos los valores son primos.
- La lista se mantiene en memoria del navegador. El renderizado interactivo limita el número de puntos mostrados a 100,000.
- No implementa lectura streaming, segmentación incremental ni procesamiento validado de 100 millones de valores.

Para resultados de investigación, valida los archivos completos con un método independiente (por ejemplo, Wolfram PrimeQ, un certificado de primalidad adecuado o una implementación de cribado validada) antes de incorporarlos al corpus.

## Qué significa MOD360

N = 360k + r, con 0 ≤ r < 360.

Como 360 = 2³ × 3² × 5, todo primo mayor que 5 debe satisfacer gcd(r,360)=1. Hay exactamente **96 residuos reducidos** módulo 360.

Esto es una condición necesaria, no suficiente: muchas posiciones 360k+r son compuestas. Por ejemplo, que r=49 sea coprimo con 360 no convierte 360k+49 en primo. El residuo r=1 tampoco implica que 1 sea primo.

### Auditoría finita reproducible

- [Script Wolfram: auditoría de rueda MOD360](../../../research/tools/wolfram/CP_MOD360_WHEEL_AUDIT.wl)
- [Contrato de búsqueda booleana derivada del catálogo](../../../research/BOOLEAN_QUERY_STRATEGY.md)
- [Catálogo de 30 referencias](../../../research/references/prime_number_theory_references.csv)

La auditoría Wolfram para k=0,...,1000 cuenta exactamente 30,782 primos mayores que 5 en las 96 clases y contrasta el total con PrimePi. Es una comprobación de un intervalo finito; no demuestra patrones infinitos ni sesgos permanentes por clase.

## Dependencias y alcance

- Three.js 0.128.0 y OrbitControls: renderizado y cámara 3D.
- JSZip 3.10.1: lectura de archivos ZIP.
- Las dependencias se cargan desde CDN; no hay copia local en este HTML.
- El HTML es un visualizador exploratorio. Sus gráficos y agrupaciones no sustituyen pruebas matemáticas, certificados de primalidad ni análisis estadístico.

## Modificar el proyecto

El archivo canónico que debe editarse es **Rueda de cribado mod 360 en espiral 3D v 1.0.html**, en este directorio. No modificar los archivos del juego para cambiar la rueda. Antes de aceptar cambios, conserva la versión anterior en el historial Git y verifica carga, controles, cámara, importación y paneles.

## Separación de proyectos

- [Juego ChronoRift](../../../games/chronorift/README.md)
- [Índice de proyectos](../../README.md)
- [Índice principal del repositorio](../../../README.md)
