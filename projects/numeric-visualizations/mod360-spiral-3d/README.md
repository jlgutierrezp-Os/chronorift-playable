# MOD360 · Navegador topológico documental — v1.1

**Proyecto principal de visualización numérica y exploración documental.** Es independiente de ChronoRift y no forma parte del runtime del juego.

## Accesos oficiales

- **Ejecutar:** [GitHub Pages — MOD360 documental v1.1](https://jlgutierrezp-os.github.io/chronorift-playable/projects/numeric-visualizations/mod360-spiral-3d/Rueda%20de%20cribado%20MOD360%20y%20navegador%20topol%C3%B3gico%20documental%20v%201.1.html)
- **Editar/revisar:** [HTML fuente v1.1](Rueda%20de%20cribado%20MOD360%20y%20navegador%20topol%C3%B3gico%20documental%20v%201.1.html)
- **RAW:** [HTML RAW v1.1](https://raw.githubusercontent.com/jlgutierrezp-Os/chronorift-playable/main/projects/numeric-visualizations/mod360-spiral-3d/Rueda%20de%20cribado%20MOD360%20y%20navegador%20topol%C3%B3gico%20documental%20v%201.1.html)
- **Versión gráfica preservada:** [MOD360 espiral 3D v1.0](Rueda%20de%20cribado%20mod%20360%20en%20espiral%203D%20v%201.0.html)

El enlace **Ejecutar** abre GitHub Pages; **Editar/revisar** abre el fuente versionado; **RAW** entrega el HTML fuente.

## Funciones v1.1

1. **Navegación:** proyecciones 1D, 2D, 3D y 4D proyectada, además de una vista topológica. La vista 3D/4D es una proyección 2D calculada en Canvas; no utiliza WebGL.
2. **Universo raíz:** integra como Tier 0 las 30 referencias del catálogo `research/references/prime_number_theory_references.csv`. Sus IDs, títulos y URLs se mantienen como registros raíz; el CSV original no se modifica.
3. **Búsqueda de catálogo:** valida que cada token exista en el catálogo, deriva los dominios de los registros coincidentes y genera una consulta booleana AND/OR.
4. **Búsqueda web alternativa:** abre Google o Bing con consulta restringida o exploratoria. No scrapea, descarga ni verifica resultados automáticamente.
5. **Nodos y nexos:** cada documento ingresado registra URL, título, especialización, keywords, tipo, Tier, estado y padre. Las aristas documentales requieren evidencia explícita. Nexos conceptuales por coincidencia de keywords no se convierten en `DOCUMENT_LINK`.
6. **Calidad e ingesta:** estados `UNVERIFIED`, `LINK_VERIFIED`, `CONTENT_RETRIEVED`, `CONTENT_REVIEWED` y `BLOCKED`. La interfaz impide registrar un enlace verificado sin URL de evidencia.
7. **Atractores:** presenta frecuencia de enlaces entrantes, candidatos a atractor, picos y valles. Las métricas documentales usan solo aristas explícitas verificadas.
8. **Persistencia:** exporta e importa un manifiesto JSON local. No hay backend ni almacenamiento remoto automático.

## Modelo documental

- Tier 0: 30 raíces preexistentes del catálogo.
- Tier 1–3: documentos derivados de un padre explícito; no se permite superar profundidad 3.
- `DOCUMENT_LINK`: arista documental respaldada por URL de evidencia.
- Nexos conceptuales: relaciones exploratorias separadas; no acreditan citas ni hipervínculos.
- `A_roots`: raíces distintas con ruta documental verificada al documento.
- `A_docs`: documentos independientes con enlaces documentales verificados al destino.
- Un nodo solo es candidato a atractor con convergencia suficiente; la clasificación fuerte requiere revisión del contenido y evidencia.

La implementación inicial usa un grafo dirigido de relaciones explícitas y una proyección geométrica determinista. No afirma extraer enlaces automáticamente ni calcular centralidad científica a partir de snippets.

## Operación recomendada

1. Selecciona una raíz del catálogo.
2. Ejecuta búsqueda de catálogo para términos autorizados o búsqueda web alternativa.
3. Inspecciona manualmente el resultado y registra su URL canónica, título y especialización.
4. Introduce la URL de evidencia donde se observó el hipervínculo.
5. Avanza el estado solo cuando la inspección correspondiente esté completada.
6. Ingresa el documento y comprueba el nuevo nodo/arista en el grafo.
7. Revisa atractores, picos, valles y gaps; exporta el manifiesto JSON como checkpoint.
8. Reimporta el manifiesto para continuar la sesión.

## Contratos de investigación

- [Contrato documental CP-MOD360](../../../research/CP-MOD360-RESEARCH-01.md)
- [Estrategia booleana derivada del catálogo](../../../research/BOOLEAN_QUERY_STRATEGY.md)
- [Catálogo original de 30 referencias](../../../research/references/prime_number_theory_references.csv)
- [Auditoría Wolfram de rueda MOD360](../../../research/tools/wolfram/CP_MOD360_WHEEL_AUDIT.wl)

## Limitaciones conocidas de v1.1

- La búsqueda externa depende del navegador y de inspección humana; no certifica páginas ni descarga documentos.
- Los documentos nuevos se añaden manualmente; no hay crawler.
- Los nexos por keywords son exploratorios, no prueba documental.
- La vista 4D codifica una dimensión adicional en la proyección; no representa un espacio 4D literal.
- El almacenamiento es mediante exportación/importación JSON. Descarga un checkpoint después de cada lote validado.
- Los recuentos de atractores se limitan a aristas verificadas registradas en el manifiesto. No se infieren citas no observadas.

## Historial de versiones

| Versión | Estado | Cambios |
|---|---|---|
| v1.1 | Nueva versión activa | Navegador documental topológico, proyecciones 1D–4D, búsqueda booleana, inspección/ingesta, manifiesto JSON, análisis de convergencia y gaps. |
| v1.0 | Preservada | Rueda MOD360 en espiral 3D, matriz, selector de primos, grupos y validación CP16. |

## Separación de proyectos

- [Juego ChronoRift](../../../games/chronorift/README.md)
- [Índice de visualizaciones](../README.md)
- [Índice principal del repositorio](../../../README.md)
