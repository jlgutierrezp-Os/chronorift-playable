# MOD360 v1.6 — Persistencia semántica, disposición espacial y constructor de consultas

- **Versión:** 1.6
- **Checkpoint:** MOD360-CP016
- **Artefacto:** `projects/numeric-visualizations/mod360-spiral-3d/Rueda de cribado MOD360 estudio de primos y referencias v 1.6.html`
- **Rama de trabajo:** `feature/mod360-v1.6-tag-layout-query`
- **Base funcional:** v1.5, conservada sin sobrescritura.

## Cambios funcionales

### 1. Etiquetas persistentes
- Almacenamiento del grafo bajo la clave versionada `mod360-refgraph-v1.6`.
- Migración de lectura desde la clave histórica v1.4.
- Guardado explícito y guardado tras cambios de etiquetas, ingesta y disposición.
- Estado de guardado visible en la interfaz.
- Las etiquetas se muestran también en la lista de nodos.
- Las etiquetas sin otro nodo que comparta la misma etiqueta se identifican como huérfanas; no se crean nexos automáticamente ni se presentan como relaciones verificadas.
- La exportación JSON conserva tags y posiciones; el importador existente sigue validando el esquema y las raíces.

### 2. Exploración espacial manual
- Modo «Mover nodos»: arrastre individual.
- Modo «Seleccionar área»: rectángulo de selección.
- Selección múltiple de nodos visibles, selección individual desde el catálogo, inclusión/exclusión y limpieza de selección.
- Coordenadas normalizadas `layout.x/layout.y` guardadas en cada nodo, independientes del tamaño del viewport.
- La posición manual se conserva al cambiar la proyección 1D/2D/3D/4D/radial.
- No se añade auto-layout ni se reordena automáticamente una disposición manual.

### 3. Constructor de búsqueda booleana
- Incluir/excluir términos desde los nodos seleccionados.
- Destilar etiquetas de la selección.
- Retirar términos individualmente mediante chips.
- Vista previa editable de la consulta.
- Copiar consulta o transferirla directamente al campo de búsqueda API.
- Apertura directa de Google o Bing con la consulta preparada.

## Búsqueda externa y situación de proveedores

El Worker existente `mod360-live-research` conserva recuperación real mediante OpenAlex, Crossref, arXiv y GitHub. Se inspeccionó su configuración de secretos: no hay secretos configurados; por tanto, Brave Search no está habilitado en este despliegue.

No se incrustan credenciales en el HTML. Google Custom Search JSON API no es una ruta nueva viable: Google la cerró a nuevos clientes y anunció el cese del servicio el 20-ene-2026. Las Bing Search APIs clásicas fueron retiradas el 11-ago-2025. Google y Bing se ofrecen como búsquedas web directas en pestaña nueva; no se presentan como APIs integradas ni como resultados ingeridos automáticamente.

Referencias oficiales:
- Google: https://programmablesearchengine.googleblog.com/2026/01/updates-to-our-web-search-products.html
- Google API: https://developers.google.com/custom-search/v1/overview
- Microsoft: https://learn.microsoft.com/en-us/lifecycle/announcements/bing-search-api-retirement
- OpenAlex: https://help.openalex.org/api/searching/

## Validación estática realizada

| Control | Resultado |
|---|---|
| HTML v1.6 creado como archivo independiente | PASS |
| Cuatro scripts inline compilan sintácticamente | PASS |
| Controles de guardar, mover y selección de área presentes | PASS |
| Constructor de consulta y botones Google/Bing presentes | PASS |
| Clave local versionada y migración de lectura | PASS |
| Versiones v1.0–v1.5 preservadas | PASS por diseño del versionado |
| Smoke test real de navegador desktop/móvil | PENDIENTE |
| Persistencia comprobada tras recarga real | PENDIENTE |
| Recuperación HTTP end-to-end del Worker desde el navegador | PENDIENTE |
| Publicación GitHub Pages / merge | NO REALIZADOS |

## Criterios de aceptación para prueba humana

1. Abrir Referencias, añadir una etiqueta, cerrar y volver a abrir el módulo.
2. Recargar la página y comprobar que la etiqueta sigue presente.
3. Exportar el grafo, importar el JSON y comprobar tags y layout.
4. Arrastrar nodos y verificar que sus posiciones sobreviven a cambio de proyección y recarga.
5. Seleccionar un rectángulo y comprobar que solo los nodos dentro del área quedan seleccionados.
6. Incluir/excluir keywords, quitar chips y editar manualmente la consulta.
7. Ejecutar búsqueda API; abrir Google y Bing; comprobar resultados y errores.
8. Confirmar que ninguna etiqueta huérfana se presenta como nexo verificado.

No se declara v1.6 publicada ni funcionalmente aceptada hasta superar estas pruebas.
