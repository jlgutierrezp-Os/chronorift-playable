# CP-MOD360-RESEARCH-01 — contrato documental y de visualización

Estado: contrato versionado; corpus y resultados documentales pendientes. Versión 0.1.0.

## Invariantes
- Universo de entrada: 30 raíces preexistentes. No crear raíces por conveniencia del buscador.
- Tier 0: raíces. Tier 1–3: documentos alcanzados por hipervínculos verificables.
- Máxima profundidad: tres aristas documentales.
- Relación matemática/semántica no equivale a enlace documental.
- Corpus inicial del proyecto: mínimo 11 y objetivo 13 documentos sustantivos; no es cuota por raíz.
- Excluir homepages, buscadores, índices vacíos, perfiles sin contenido, duplicados y referencias sin contenido obtenible.
- No modificar ni reconstruir el CSV original. Manifiesto JSON paralelo y aditivo.

## Modelo tipado
| Entidad | Campos esenciales | Invariante |
|---|---|---|
| RootNode | id, tier=0, allowed_domains[] | Raíz existente y autorizada |
| Document | id, tier 1..3, type=document, url, format, verification_status | Contenido obtenible |
| DocumentEdge | from, to, relation_type=DOCUMENT_LINK, evidence_url, verified | Hipervínculo sustentado |
| NumericList | source_url, values[] | Fuente GitHub pública |
| Attractor | A_roots, A_docs, A_depth, class | Derivado, nunca inventado |

## Pipeline
1. Importar manifiesto JSON, CSV/TXT numérico o archivo público GitHub.
2. Validar IDs únicos, extremos de aristas, tipos y evidencia.
3. Canonicalizar URLs e IDs y deduplicar por identidad documental/hash antes de contar.
4. Extraer enlaces solo de documentos recuperados.
5. Rechazar relaciones no documentales y tier > 3.
6. Ejecutar BFS desde cada raíz sobre aristas verificadas.
7. Calcular métricas de atractor y agregaciones dinámicas.
8. Exportar manifiesto y registrar log/revisión.

## Métricas de atractores
- A_roots(S): número de raíces distintas con ruta verificada a S.
- A_docs(S): documentos independientes que enlazan directamente a S.
- A_depth(S): longitud máxima de una ruta simple verificada desde una raíz, acotada a tres aristas; no es el máximo de las distancias mínimas.

| Clase | Criterio |
|---|---|
| Unverified convergence | Coincidencia sin independencia/contenido verificados |
| Common source | A_roots ≥ 2 |
| Attractor candidate | A_roots ≥ 3 y A_docs ≥ 2 |
| Strong documentary attractor | Candidato + contenido revisado + identidad y evidencia verificadas |

## Búsqueda web
Consultas booleanas subordinadas a términos y dominios obtenidos del universo raíz y sus documentos. Formatos: PDF, TXT, EPUB, HTML sustantivo, DOCX y Markdown. Excluir login, homepage, category, tag y search-results. No se permite búsqueda abierta.

La interfaz genera una consulta y abre Google/Bing. No scrapea ni certifica resultados automáticamente. El operador registra URL, extracto, hash, estado de recuperación y revisión. Sin dominios autorizados la búsqueda queda bloqueada.

## Búsqueda booleana alternativa derivada del catálogo
La interfaz References tiene un segundo generador de consultas que usa el CSV de 30 referencias. Divide los términos introducidos por espacios, comas o punto y coma; exige que cada token aparezca en al menos un registro; selecciona los registros que coinciden con uno o más tokens; extrae sus dominios; y genera una consulta con dominios unidos por OR, términos unidos por AND y una cláusula de términos generales de teoría de números.

Contrato detallado: [BOOLEAN_QUERY_STRATEGY.md](BOOLEAN_QUERY_STRATEGY.md). El siguiente diseño de procesamiento a escala está separado y marcado como propuesta: [SCALABLE_PRIME_ENGINE_PLAN.md](SCALABLE_PRIME_ENGINE_PLAN.md).

Este flujo es exploratorio. La presencia de un término en el catálogo no verifica el resultado externo. Recuperación, identidad, contenido y enlaces documentales siguen requiriendo validación separada.

## Interfaz y presupuesto
Explore: SVG de nodos/aristas, tabla filtrable/ordenable, tabla dinámica y atractores. Data: importación JSON/CSV/TXT y listas numéricas GitHub. References: fuentes técnicas y contrato. Settings: límites y motor. Sin paquetes externos, API pagada, secretos, backend, Actions ni acceso cross-repo. Wolfram es capa externa de auditoría, no runtime del navegador.

## Auditoría matemática MOD360
El script [CP_MOD360_WHEEL_AUDIT.wl](tools/wolfram/CP_MOD360_WHEEL_AUDIT.wl) enumera las 96 clases reducidas módulo 360, cuenta primos en un intervalo finito y contrasta el total con PrimePi. Para k=0,...,1000, la comprobación da 30,782 primos mayores que 5 y coincide con PrimePi. No demuestra patrones infinitos ni primalidad de todos los elementos de una clase.

## Estados
PENDING → IN_PROGRESS → FOUND | NO_RESULT | BLOCKED
UNVERIFIED → LINK_VERIFIED → CONTENT_RETRIEVED → CONTENT_REVIEWED

Los estados no se saltan por inferencia. Un artefacto preparado no equivale a una búsqueda ejecutada.
