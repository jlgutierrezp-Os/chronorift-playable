# Visualizaciones numéricas

MOD360 es el proyecto principal de esta carpeta. Conserva el estudio de primos y clases residuales módulo 360; la investigación documental se integra como módulo adicional, nunca como sustituto.

## Versión nueva — MOD360 v1.3

**Estado: candidata en rama de desarrollo; pendiente de integración y smoke test.**

- **[Abrir HTML v1.3 en GitHub]( https://github.com/jlgutierrezp-Os/chronorift-playable/blob/feature/mod360-live-research-adapter-v1.3/projects/numeric-visualizations/mod360-spiral-3d/Rueda%20de%20cribado%20MOD360%20estudio%20de%20primos%20y%20referencias%20v%201.3.html )**
- [HTML RAW v1.3]( https://raw.githubusercontent.com/jlgutierrezp-Os/chronorift-playable/feature/mod360-live-research-adapter-v1.3/projects/numeric-visualizations/mod360-spiral-3d/Rueda%20de%20cribado%20MOD360%20estudio%20de%20primos%20y%20referencias%20v%201.3.html )
- [Pull request #23](https://github.com/jlgutierrezp-Os/chronorift-playable/pull/23)
- [Worker de búsqueda — health](https://mod360-live-research.jlgutierrezp.workers.dev/health)
- [Contrato del adaptador](mod360-spiral-3d/research-adapter/README.md)
- [Checkpoint v1.3](mod360-spiral-3d/research-adapter/checkpoint-v1.3.json)

Acceso previsto después de integrar y desplegar: [GitHub Pages — MOD360 v1.3]( https://jlgutierrezp-os.github.io/chronorift-playable/projects/numeric-visualizations/mod360-spiral-3d/Rueda%20de%20cribado%20MOD360%20estudio%20de%20primos%20y%20referencias%20v%201.3.html ). No se declara publicado hasta comprobarlo en vivo.

## Original preservado — MOD360 v1.0

- [Abrir visualizador original en GitHub Pages](https://jlgutierrezp-os.github.io/chronorift-playable/projects/numeric-visualizations/mod360-spiral-3d/Rueda%20de%20cribado%20mod%20360%20en%20espiral%203D%20v%201.0.html)
- [Código fuente original](mod360-spiral-3d/Rueda%20de%20cribado%20mod%20360%20en%20espiral%203D%20v%201.0.html)

## Capacidades de v1.3

- Estudio de primos MOD360 conservado.
- Búsqueda multi-proveedor desde Worker: OpenAlex, Crossref, arXiv y GitHub.
- Destilación de keywords, selección e ingesta explícita de candidatos.
- Expansión documental con profundidad máxima Tier 3.
- Exportación e importación del grafo JSON.
- Brave Search opcional; requiere secreto configurado en el Worker.

## Historial y preservación

| Versión | Estado | Regla |
|---|---|---|
| v1.3 | Candidata en rama | Nueva versión; no publicada en Pages hasta integración y prueba. |
| v1.2 | Preservada | No sobrescribir. |
| v1.1 | Preservada | Prototipo documental histórico. |
| v1.0 | Original preservada | No sobrescribir ni reemplazar. |

El CSV raíz original no se modifica. Los manifiestos del grafo se exportan como checkpoints.

## Regla permanente

Cada versión nueva se guarda en un archivo independiente. Se conserva intacta la versión original y todo el historial. Cada README debe enlazar directamente a la versión más reciente; el enlace de ejecución se verifica después del despliegue. ChronoRift permanece independiente de MOD360.
