# MOD360 — rueda de cribado y navegador topológico documental

**Versión de trabajo: v1.1.** Proyecto principal de `projects/numeric-visualizations`, independiente del runtime de ChronoRift.

## Accesos y versionado

- **Ejecutar v1.1:** [GitHub Pages](https://jlgutierrezp-os.github.io/chronorift-playable/projects/numeric-visualizations/mod360-spiral-3d/Rueda%20de%20cribado%20mod%20360%20en%20espiral%203D%20v%201.1.html)
- **Editar/revisar v1.1:** [HTML en la rama de trabajo](https://github.com/jlgutierrezp-Os/chronorift-playable/blob/feature/mod360-topological-navigator-v1-1/projects/numeric-visualizations/mod360-spiral-3d/Rueda%20de%20cribado%20mod%20360%20en%20espiral%203D%20v%201.1.html)
- **RAW v1.1:** [HTML fuente](https://raw.githubusercontent.com/jlgutierrezp-Os/chronorift-playable/feature/mod360-topological-navigator-v1-1/projects/numeric-visualizations/mod360-spiral-3d/Rueda%20de%20cribado%20mod%20360%20en%20espiral%203D%20v%201.1.html)
- **Versión previa preservada:** [MOD360 v1.0](https://github.com/jlgutierrezp-Os/chronorift-playable/blob/main/projects/numeric-visualizations/mod360-spiral-3d/Rueda%20de%20cribado%20mod%20360%20en%20espiral%203D%20v%201.0.html)
- **Contrato de investigación:** [CP-MOD360-RESEARCH-01](../../../research/CP-MOD360-RESEARCH-01.md)
- **Estrategia booleana:** [BOOLEAN_QUERY_STRATEGY](../../../research/BOOLEAN_QUERY_STRATEGY.md)
- **Catálogo raíz (30 referencias):** [CSV original](../../../research/references/prime_number_theory_references.csv)

## Qué incorpora v1.1

El botón **Navegador documental** abre un módulo nativo integrado en el HTML. No introduce frameworks, paquetes ni llamadas de API nuevas. El catálogo existente de 30 referencias se carga como conjunto de raíces Tier 0.

- **Vistas:** topológica, 1D, 2D, 3D y 4D. 3D/4D son proyecciones visuales de atributos en SVG; 4D codifica cuatro atributos en una proyección 2D y no pretende mostrar una dimensión espacial literal.
- **Nodos:** raíces y documentos, identificador estable, título, URL, tier, especialización, palabras clave/etiquetas `#`, estado de búsqueda y estado de calidad.
- **Nexos tipados:** `DOCUMENT_LINK`, `CITES`, `CONCEPTUAL_RELATION`, `IMPLEMENTS`, `SAME_SOURCE`. Solo `DOCUMENT_LINK` verificado con evidencia participa en el recorrido documental.
- **Profundidad:** Tier 0–3; máximo tres aristas documentales desde una raíz.
- **Atractores:** `A_roots` (raíces distintas con ruta), `A_docs` (documentos con enlace entrante verificado) y `A_depth` (longitud máxima de ruta simple verificada, acotada a tres).
- **Picos/valles:** frecuencia de `key`, `air`, `link`, `cite` y `ref` en el corpus cargado. Es una señal de densidad para encontrar gaps; no mide por sí sola calidad, relevancia o autoridad.
- **Búsqueda:** modo booleano restringido a dominios derivados del catálogo y modo alternativo libre. Ambos abren Google/Bing; no scrapean, descargan ni verifican resultados.
- **Inspección e ingesta:** estados separados de búsqueda (`PENDING`, `IN_PROGRESS`, `FOUND`, `NO_RESULT`, `BLOCKED`) y calidad (`UNVERIFIED` → `LINK_VERIFIED` → `CONTENT_RETRIEVED` → `CONTENT_REVIEWED`). La marca ★ canónica exige revisión de contenido.
- **Persistencia:** importación JSON/CSV y exportación JSON desde el navegador. El estado no se guarda automáticamente en servidor ni en Git.

## Flujo operativo recomendado

1. Seleccionar una vista y explorar las 30 raíces existentes.
2. Introducir términos en el generador booleano restringido; cada token debe estar soportado por el catálogo. Usar la búsqueda alternativa solo como descubrimiento exploratorio.
3. Inspeccionar manualmente el resultado externo. Rechazar homepages, índices vacíos, páginas de búsqueda, duplicados y documentos sin contenido sustantivo.
4. Crear el nodo con ID estable, URL canónica, especialización y etiquetas. No marcarlo canónico todavía.
5. Registrar cada nexo con tipo correcto. Para `DOCUMENT_LINK`, conservar la URL donde se observó el hipervínculo; no inferir enlaces por similitud semántica.
6. Elevar calidad solo cuando exista evidencia. La marca ★ queda reservada a documentos con `CONTENT_REVIEWED`.
7. Calcular rutas y atractores. Una coincidencia de keywords no es convergencia documental.
8. Revisar picos y valles de frecuencia para localizar términos y tipos de relación infrarepresentados.
9. Exportar el manifiesto JSON como checkpoint. Validar IDs, extremos de aristas, URL de evidencia, tiers y duplicados antes de reimportarlo o incorporarlo al corpus.

## Semántica de métricas

- `A_roots(S)`: cantidad de raíces distintas con una ruta verificada hasta S.
- `A_docs(S)`: cantidad de documentos independientes con enlace documental entrante directo y verificado hacia S.
- `A_depth(S)`: máxima longitud de una ruta simple verificada desde una raíz, limitada a 3 aristas.
- `Common source`: `A_roots ≥ 2`.
- `Attractor candidate`: `A_roots ≥ 3` y `A_docs ≥ 2`.
- `Strong documentary attractor`: candidato, contenido revisado, identidad documental y evidencia de enlaces verificadas.

Las relaciones conceptuales, citas bibliográficas y coocurrencias se conservan como nexos tipados distintos; no deben elevar artificialmente `A_roots`.

## Dependencias y límites técnicos

- El **módulo documental v1.1** usa SVG, DOM, FileReader, Blob y JavaScript nativo; no añade dependencias externas.
- El **motor 3D heredado** de la rueda sigue cargando Three.js 0.128.0 y OrbitControls desde CDN.
- La importación ZIP heredada sigue usando JSZip 3.10.1 desde CDN. Por tanto, el HTML completo aún requiere red para esos dos componentes heredados; no se afirma que toda la aplicación v1.1 sea offline/autónoma.
- La búsqueda externa abre Google o Bing y requiere conexión. El módulo no hace scraping ni recuperación automática.
- Los datos del navegador permanecen en memoria hasta exportación. No hay sincronización automática, base de datos ni backend.
- La geometría topológica es exploratoria. El orden visual no demuestra causalidad ni calidad documental.
- La frecuencia de términos depende del corpus y del vocabulario normalizado; antes de interpretar valles/picos debe revisarse la cobertura de metadatos.
- Un documento añadido manualmente no equivale a una referencia validada. La ingesta científica exige recuperación, identidad, contenido y revisión.

## Conservación y cambios

- v1.0 se conserva sin modificación como versión de retorno.
- v1.1 se desarrolla en la rama `feature/mod360-topological-navigator-v1-1`; no se ha sobrescrito el HTML canónico v1.0.
- Cada versión estructural debe tener un nuevo HTML versionado, actualización de este manual y del índice `projects/numeric-visualizations/README.md`, además de un checkpoint JSON exportado cuando cambie la matriz de nodos/aristas.
- No modificar el runtime de ChronoRift para cambiar MOD360.

## Decision Log propuesto — MOD360-DOC-NAV-01

- Reutilizar el CSV original de 30 referencias como raíces Tier 0; no reescribirlo.
- Integrar el navegador documental en el HTML existente, sin frameworks ni dependencias nuevas.
- Mantener separados descubrimiento, evidencia de hipervínculo, recuperación, revisión y aceptación.
- Restringir rutas documentales a tres aristas y calcular atractores solo con `DOCUMENT_LINK` verificados.
- Preservar v1.0 y versionar HTML/manual/índice de carpeta en cada cambio estructural.
