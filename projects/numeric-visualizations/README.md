# Visualizaciones numéricas

MOD360 es el proyecto principal de esta carpeta: un sistema interactivo para estudiar primos, clases residuales módulo 360, cribado y patrones geométricos. El modo documental amplía el estudio; no lo sustituye.

## Proyecto principal

### MOD360 — Estudio de primos + Referencias v1.3

- **Estado:** candidato funcional en la rama `feature/mod360-live-research-adapter-v1.3`; pendiente de revisión e integración.
- **HTML v1.3:** [abrir fuente en GitHub](https://github.com/jlgutierrezp-Os/chronorift-playable/blob/feature/mod360-live-research-adapter-v1.3/projects/numeric-visualizations/mod360-spiral-3d/Rueda%20de%20cribado%20MOD360%20estudio%20de%20primos%20y%20referencias%20v%201.3.html).
- **Worker de búsqueda:** [health](https://mod360-live-research.jlgutierrezp.workers.dev/health).
- **Contrato y configuración:** [research-adapter](mod360-spiral-3d/research-adapter/README.md).

## Capacidades de v1.3

- Búsqueda real desde servidor mediante OpenAlex, Crossref, arXiv y GitHub.
- Hasta 13 resultados por ronda, deduplicación canónica, timeout por proveedor y caché de 5 minutos.
- Destilación de keywords desde título y resumen, visualización y apertura de las fuentes.
- Incorporación explícita al grafo como `DISCOVERED` y `DISCOVERY_CANDIDATE`, con expansión desde un nodo padre hasta Tier 3.
- El modo web general Brave Search está implementado como adaptador opcional, pero requiere configurar `BRAVE_SEARCH_API_KEY` como secreto del Worker. No se almacena ninguna credencial en el HTML.
- Las relaciones por keywords son exploratorias, no citas verificadas ni demostraciones matemáticas.

## Versiones y preservación

- **v1.3:** candidato actual con búsqueda activa en servidor.
- **v1.2:** versión previa del estudio de primos y navegador topológico.
- **v1.1:** prototipo documental separado, preservado como historial.
- **v1.0:** base original del estudio MOD360, preservada sin sustitución.

El CSV raíz original no se modifica. Los manifiestos de grafo se exportan como checkpoints locales.

## Separación del juego

ChronoRift continúa siendo un proyecto independiente. No se modifica su runtime para evolucionar MOD360.
