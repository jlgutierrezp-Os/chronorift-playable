# MOD360 — Benchmark de búsqueda documental y mejoras de descubrimiento

**Alcance:** búsqueda y recuperación de literatura, exploración topológica, metadatos, referencias, procedencia y detección de gaps.  
**Criterio:** complementar búsqueda booleana reproducible con descubrimiento semántico y navegación de citas; no sustituir lectura crítica ni bases bibliográficas institucionales.

## 1. Patrones observados en herramientas actuales

| Patrón | Herramientas representativas | Capacidad útil | Riesgo que MOD360 debe controlar |
|---|---|---|---|
| Descubrimiento semántico | Semantic Scholar, OpenAlex, Keenious | Recuperación por conceptos y similitud, además de coincidencia léxica | Ranking opaco, cobertura incompleta y deriva respecto de la pregunta |
| Mapeo de literatura | ResearchRabbit, Litmaps, Connected Papers, Inciteful | Grafos de relaciones, obras similares, anteriores y posteriores, co-citación y acoplamiento bibliográfico | Sesgo por cobertura/citación y exploración sin criterio de parada |
| Extracción estructurada | Elicit | Comparación de campos de estudios y evidencia en tablas | Extracciones incompletas o erróneas; exige comprobación contra fuente |
| Contexto de citación | Scite | Contextualiza cómo se cita una obra y distingue apoyo, contraste o mención | La clasificación automática no reemplaza leer la cita y su contexto |
| Infraestructura de metadatos | Crossref, OpenAlex, Semantic Scholar, OpenCitations | DOI, autores, fechas, referencias, citas y relaciones interoperables | No garantizan texto completo ni cobertura total |

## 2. Diseño objetivo para MOD360

La arquitectura recomendada es híbrida y explícita:

1. **Recuperación lexical reproducible:** consulta booleana, dominios, filtros, fecha, proveedor y cadena exacta.
2. **Expansión semántica controlada:** sinónimos y conceptos relacionados, conservando la consulta original y registrando cada expansión.
3. **Citation chasing bidireccional:** referencias hacia atrás (backward) y obras citantes hacia adelante (forward), con nivel de profundidad y procedencia de cada arista.
4. **Normalización y deduplicación:** DOI primero; después URL canónica, PMID/arXiv/OpenAlex ID y huella de título+autor+año. Nunca fusionar registros con conflicto no resuelto.
5. **Extracción estructurada:** objetivo, método, corpus/muestra, resultado, limitación, tipo de evidencia y fragmento/localizador de origen. Cada campo debe registrar fuente, extractor, timestamp y estado de verificación.
6. **Análisis topológico:** frecuencia, grado, co-citación, acoplamiento bibliográfico, convergencia temática y vacíos documentales.
7. **Cierre de búsqueda:** registro de cobertura, fuentes consultadas, consultas ejecutadas, duplicados, exclusiones y criterio de parada.

## 3. Modelo tipado mínimo propuesto

- SearchRun: id, query_original, query_expansions[], providers[], started_at, filters, result_count, errors[].
- DocumentRecord: canonical_id, doi?, title, authors[], year?, venue?, abstract?, url, provider_ids{}, metadata_provenance[].
- CitationEdge: from_document, to_document, direction, relation_type, provider, evidence_url, verification_status.
- EvidenceField: field_name, value, source_locator, extractor, verification_status, confidence?.
- GapRecord: gap_type, target_document_or_claim, missing_evidence, search_attempts[], status.

Los estados de descubrimiento, recuperación, inspección, verificación y aprobación deben permanecer separados. Una arista inferida por coincidencia temática no se etiqueta como cita; un nodo muy conectado no se interpreta como verdad.

## 4. Ruta de integración optimizada

| Prioridad | Capacidad | Dependencia | Criterio de aceptación |
|---|---|---|---|
| P0 | Registro de búsqueda reproducible y estado por proveedor | API actual | Repetir consulta con mismos parámetros y comparar resultados/errores |
| P0 | Deduplicación por DOI/ID y URL canónica | APIs actuales | Repeticiones idempotentes; no crear nodos duplicados |
| P1 | Citas hacia atrás/adelante | OpenAlex, Crossref, OpenCitations, Semantic Scholar | Cada arista incluye proveedor y evidencia; sin aristas inventadas |
| P1 | Exportación RIS/BibTeX/CSV | Modelo documental | Round-trip de metadatos y procedencia |
| P2 | Extracción comparativa de evidencia | Documentos accesibles | Campos con localizador y revisión humana |
| P2 | Contexto de citación | Scite u OpenCitations/servicios compatibles | Separar clasificación automática de verificación humana |
| P3 | Alertas y actualizaciones | Identidad persistente de búsquedas | Nuevos registros deduplicados y cambios trazables |

## 5. Reglas anti-callejón-sin-salida

- La interfaz siempre conserva un camino alternativo: catálogo local, búsqueda externa alternativa o carga manual.
- Errores por proveedor no cancelan resultados válidos de los demás.
- Los estados de carga terminan en resultados, vacío explicativo, error accionable o cancelación; nunca en spinner infinito.
- Los controles muestran profundidad, límite y proveedor antes de ejecutar.
- La exploración registra un camino de retorno al nodo/consulta anterior.
- Se recomienda un límite de expansión configurable y un criterio de parada por saturación marginal; no expandir automáticamente hasta Tier 3 sin selección del usuario.

## 6. Fuentes para revisión

- [University of Bath — AI literature discovery tools](https://library.bath.ac.uk/ai-tools/discovery)
- [University of Bath — literature mapping tools](https://library.bath.ac.uk/ai-tools/mapping)
- [HKUST — citation chaining and mapping comparison](https://libguides.hkust.edu.hk/citation-chaining/citation-mapping-tools-comparison)
- [Temple University — literature mapping tools](https://guides.temple.edu/ai-research-tools/mapping)
- [Semantic Scholar Open Data Platform (arXiv)](https://arxiv.org/abs/2301.10140)

**Conclusión:** MOD360 ya contiene la base de catálogo, búsqueda booleana, nodos, etiquetas, grafo y candidatos. La mejora con mayor retorno no es añadir más proveedores de forma indiscriminada: es formalizar SearchRun, deduplicación y CitationEdge con procedencia, y después añadir expansión de citas bidireccional. Esto acerca la experiencia a ResearchRabbit/Litmaps/Inciteful sin perder la transparencia y control semántico que son centrales en tu propuesta.
