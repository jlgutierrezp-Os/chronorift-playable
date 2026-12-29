# MOD360 — Sistema de estudio de primos y referencias v1.3

**Aplicación principal de la carpeta.** La interpretación correcta es una ampliación del HTML original: el estudio de primos permanece como modo principal y el navegador topológico documental se incorpora como modo alternativo dentro del submenú **Referencias**.

## Abrir

- **Ejecutar:** [GitHub Pages — MOD360 v1.2](https://jlgutierrezp-os.github.io/chronorift-playable/projects/numeric-visualizations/mod360-spiral-3d/Rueda%20de%20cribado%20MOD360%20estudio%20de%20primos%20y%20referencias%20v%201.2.html)
- **Fuente editable:** [HTML v1.2](Rueda%20de%20cribado%20MOD360%20estudio%20de%20primos%20y%20referencias%20v%201.2.html)
- **RAW:** [HTML RAW v1.2](https://raw.githubusercontent.com/jlgutierrezp-Os/chronorift-playable/main/projects/numeric-visualizations/mod360-spiral-3d/Rueda%20de%20cribado%20MOD360%20estudio%20de%20primos%20y%20referencias%20v%201.2.html)

## Arquitectura de interfaz

```
MOD360
├── Estudio de primos [modo principal, preservado]
│   ├── Rueda MOD360 / espiral 3D
│   ├── Selector y relaciones de primos
│   ├── Matriz
│   ├── Análisis
│   └── Validación CP16
└── Referencias [submenú añadido]
    ├── Catálogo de referencias del repositorio
    ├── Grafo topológico documental seleccionable
    ├── Búsqueda local de catálogo
    ├── Búsqueda booleana restringida por dominios derivados
    ├── Búsqueda web alternativa (Google/Bing)
    ├── Inspección e ingesta manual
    ├── Detección de concentraciones, picos y valles
    └── Exportación/importación JSON
```

## Funciones del modo Referencias v1.3

- **Búsqueda activa en servidor:** Cloudflare Worker `https://mod360-live-research.jlgutierrezp.workers.dev`.
- Proveedores sin credenciales cliente: OpenAlex, Crossref, arXiv y GitHub. Brave Search es opcional y requiere secreto de servidor.
- Consultas de 3–300 caracteres, máximo configurable de 13 resultados, timeout por proveedor y caché de 5 minutos.
- Destilación local de keywords desde título y resumen, visualización de resultados, apertura de fuente e incorporación manual al grafo.
- Expansión explícita desde un nodo padre, con límite Tier 3; cada incorporación queda como `DISCOVERED` + `DISCOVERY_CANDIDATE`.
- Las relaciones exploratorias, coocurrencias y keywords no se presentan como demostraciones matemáticas ni citas verificadas.
- Endpoint de salud: [Worker health](https://mod360-live-research.jlgutierrezp.workers.dev/health).
- Contrato y documentación del servicio: [research-adapter](research-adapter/README.md).

## Funciones del modo Referencias

- Los 30 registros del CSV original se integran como nodos raíz Tier 0. El CSV no se modifica.
- Los nodos se seleccionan desde el mapa o desde el listado; el panel muestra título, fuente, tipo, resumen, keywords y URL canónica.
- Las proyecciones disponibles son 1D, 2D, 3D proyectada, 4D proyectada y radial.
- Los nexos visuales por keywords compartidas o fuente común son **relaciones exploratorias**, no citas ni hipervínculos certificados.
- La búsqueda de catálogo aplica coincidencia local. La búsqueda booleana construye dominios desde los registros coincidentes y abre el buscador seleccionado. La búsqueda web alternativa abre Google o Bing con los términos del usuario.
- La ingesta de documentos es manual. Los estados no se elevan automáticamente por aparecer en resultados de búsqueda.
- El manifiesto JSON conserva nodos, aristas y metadatos de sesión. Exportar checkpoints regularmente.

## Límites epistemológicos y técnicos

- No hay crawler, scraping ni descarga automática.
- Un enlace documental solo debe marcarse verificado tras inspección del enlace y evidencia correspondiente. La proximidad por keywords no es evidencia.
- Las vistas 3D/4D son proyecciones geométricas 2D, no espacios físicos 3D/4D ni WebGL.
- Los indicadores de atractores se basan en relaciones registradas; no equivalen a centralidad científica ni demuestran causalidad.
- La búsqueda booleana es una estrategia de recuperación, no una garantía de relevancia.
- La ingesta crea nodos derivados del nodo seleccionado, calcula Tier padre + 1 y bloquea profundidades superiores a Tier 3. Para declarar estados verificados exige una URL de evidencia inspeccionada. La validación profunda de contenido y deduplicación por hash quedan para una iteración posterior.

## Artefactos preservados

- [HTML original v1.0](Rueda%20de%20cribado%20mod%20360%20en%20espiral%203D%20v%201.0.html) — base gráfica original.
- [Prototipo documental v1.1](Rueda%20de%20cribado%20MOD360%20y%20navegador%20topol%C3%B3gico%20documental%20v%201.1.html) — se conserva como artefacto documental, no como aplicación principal.
- [Catálogo raíz CSV](../../../research/references/prime_number_theory_references.csv) — 30 referencias originales, sin modificación.
- [Estrategia booleana documentada](../../../research/BOOLEAN_QUERY_STRATEGY.md).

## Historial

| Versión | Estado | Alcance |
|---|---|---|
| v1.2 | Base anterior | HTML original ampliado; submenú Referencias; topología documental integrada. |
| v1.1 | Prototipo documental | Visualizador documental separado; se conserva como registro del desvío de interpretación. |
| v1.0 | Base preservada | Sistema original de estudio de primos MOD360. |

## Regla de evolución

Las futuras mejoras se aplican al HTML principal v1.2 o a una nueva versión derivada de él. No sustituir el modo de estudio de primos por el navegador documental. Actualizar este README con cada cambio funcional o estructural.
