# Visualizaciones numéricas

MOD360 es el proyecto principal de esta carpeta. Conserva el estudio de primos, clases residuales módulo 360, cribado y visualización geométrica. La investigación documental es un módulo adicional; no sustituye el estudio matemático original.

## Versión nueva propuesta — MOD360 v1.4

**Implementación incremental en rama; pendiente de revisión e integración.**

- **[ABRIR HTML v1.4 — inspector semántico]( https://github.com/jlgutierrezp-Os/chronorift-playable/blob/feature/mod360-semantic-inspector-v1.4/projects/numeric-visualizations/mod360-spiral-3d/Rueda%20de%20cribado%20MOD360%20estudio%20de%20primos%20y%20referencias%20v%201.4.html )**
- [HTML RAW v1.4](https://raw.githubusercontent.com/jlgutierrezp-Os/chronorift-playable/feature/mod360-semantic-inspector-v1.4/projects/numeric-visualizations/mod360-spiral-3d/Rueda%20de%20cribado%20MOD360%20estudio%20de%20primos%20y%20referencias%20v%201.4.html)

Novedades: inspector de nodo con etiquetas editables, conversión de keywords a etiquetas, filtrado por etiquetas, nexos inferidos por etiquetas compartidas y persistencia local del grafo en el navegador. v1.3 permanece como versión estable anterior.

## Versión anterior — MOD360 v1.3

**Estado: integrada en `main` mediante PR #23.** El archivo fuente está confirmado en el repositorio. La disponibilidad de GitHub Pages queda pendiente de smoke test independiente.

- **[ABRIR / VER HTML v1.3 — fuente GitHub](https://github.com/jlgutierrezp-Os/chronorift-playable/blob/main/projects/numeric-visualizations/mod360-spiral-3d/Rueda%20de%20cribado%20MOD360%20estudio%20de%20primos%20y%20referencias%20v%201.3.html)**
- [HTML RAW v1.3](https://raw.githubusercontent.com/jlgutierrezp-Os/chronorift-playable/main/projects/numeric-visualizations/mod360-spiral-3d/Rueda%20de%20cribado%20MOD360%20estudio%20de%20primos%20y%20referencias%20v%201.3.html)
- [PR #23 — historial de integración](https://github.com/jlgutierrezp-Os/chronorift-playable/pull/23)
- [Worker de investigación — health](https://mod360-live-research.jlgutierrezp.workers.dev/health)
- [Contrato, configuración y checkpoints](mod360-spiral-3d/research-adapter/README.md)

**Acceso GitHub Pages:** [intentar abrir v1.3](https://jlgutierrezp-os.github.io/chronorift-playable/projects/numeric-visualizations/mod360-spiral-3d/Rueda%20de%20cribado%20MOD360%20estudio%20de%20primos%20y%20referencias%20v%201.3.html). No se declara verificado: la comprobación independiente no pudo recuperar la página.

## Original preservado — MOD360 v1.0

- [ABRIR visualizador original v1.0 en GitHub Pages](https://jlgutierrezp-os.github.io/chronorift-playable/projects/numeric-visualizations/mod360-spiral-3d/Rueda%20de%20cribado%20mod%20360%20en%20espiral%203D%20v%201.0.html)
- [Código fuente original v1.0](mod360-spiral-3d/Rueda%20de%20cribado%20mod%20360%20en%20espiral%203D%20v%201.0.html)

## Capacidades de v1.3

- Conserva el estudio de primos MOD360 como aplicación principal.
- Añade búsqueda multi-proveedor mediante Worker: OpenAlex, Crossref, arXiv y GitHub.
- Destila keywords y metadatos, permite inspección e ingesta explícita de candidatos.
- Expande relaciones documentales hasta Tier 3.
- Conserva exportación e importación del grafo JSON.
- Brave Search es opcional y requiere un secreto configurado en el Worker.
- Los resultados importados como `DISCOVERED` y `DISCOVERY_CANDIDATE` no equivalen a fuentes verificadas ni a pruebas matemáticas.

## Historial de versiones

| Versión | Estado | Acceso |\n| v1.4 | Nueva; PR pendiente | [HTML v1.4](https://github.com/jlgutierrezp-Os/chronorift-playable/blob/feature/mod360-semantic-inspector-v1.4/projects/numeric-visualizations/mod360-spiral-3d/Rueda%20de%20cribado%20MOD360%20estudio%20de%20primos%20y%20referencias%20v%201.4.html) |
|---|---|---|
| v1.3 | Integrada en `main`; Pages pendiente de smoke test | [HTML v1.3](https://github.com/jlgutierrezp-Os/chronorift-playable/blob/main/projects/numeric-visualizations/mod360-spiral-3d/Rueda%20de%20cribado%20MOD360%20estudio%20de%20primos%20y%20referencias%20v%201.3.html) |
| v1.2 | Preservada | [HTML v1.2](mod360-spiral-3d/Rueda%20de%20cribado%20MOD360%20estudio%20de%20primos%20y%20referencias%20v%201.2.html) |
| v1.1 | Preservada; prototipo documental | [HTML v1.1](mod360-spiral-3d/Rueda%20de%20cribado%20MOD360%20y%20navegador%20topol%C3%B3gico%20documental%20v%201.1.html) |
| v1.0 | Original preservada | [HTML v1.0](mod360-spiral-3d/Rueda%20de%20cribado%20mod%20360%20en%20espiral%203D%20v%201.0.html) |

El CSV raíz original no se modifica. Los manifiestos del grafo se exportan como checkpoints.

## Regla permanente de versionado

1. Crear cada nueva versión como archivo independiente.
2. No sobrescribir la versión original ni versiones históricas.
3. Actualizar este README y el README del módulo en el mismo cambio.
4. Añadir un enlace directo a la versión nueva desde ambos README.
5. Verificar que el enlace de GitHub abra el archivo exacto.
6. Etiquetar GitHub Pages como publicado solo después de superar un smoke test.
7. Mantener ChronoRift independiente de MOD360.
