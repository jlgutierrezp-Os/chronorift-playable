# MOD360 — Sistema de estudio de primos y referencias

## Acceso a versiones

- **[HTML v1.3 — nueva versión candidata]( https://github.com/jlgutierrezp-Os/chronorift-playable/blob/feature/mod360-live-research-adapter-v1.3/projects/numeric-visualizations/mod360-spiral-3d/Rueda%20de%20cribado%20MOD360%20estudio%20de%20primos%20y%20referencias%20v%201.3.html )** · [RAW]( https://raw.githubusercontent.com/jlgutierrezp-Os/chronorift-playable/feature/mod360-live-research-adapter-v1.3/projects/numeric-visualizations/mod360-spiral-3d/Rueda%20de%20cribado%20MOD360%20estudio%20de%20primos%20y%20referencias%20v%201.3.html ) · [PR #23](https://github.com/jlgutierrezp-Os/chronorift-playable/pull/23)
- [MOD360 v1.0 — original en GitHub Pages](https://jlgutierrezp-os.github.io/chronorift-playable/projects/numeric-visualizations/mod360-spiral-3d/Rueda%20de%20cribado%20mod%20360%20en%20espiral%203D%20v%201.0.html)

La v1.3 está en rama de desarrollo. Su enlace GitHub Pages se considera activo únicamente después de integrar el PR y superar el smoke test. La v1.0 permanece intacta.

# MOD360 — Sistema de estudio de primos y referencias v1.3

**Aplicación principal.** v1.3 deriva del HTML original: conserva el estudio de primos MOD360 como función central y añade investigación documental activa dentro de Referencias.

## Estado y acceso

- **Estado:** candidato funcional en `feature/mod360-live-research-adapter-v1.3`; pendiente de revisión e integración.
- **HTML v1.3:** [fuente en GitHub](https://github.com/jlgutierrezp-Os/chronorift-playable/blob/feature/mod360-live-research-adapter-v1.3/projects/numeric-visualizations/mod360-spiral-3d/Rueda%20de%20cribado%20MOD360%20estudio%20de%20primos%20y%20referencias%20v%201.3.html).
- **Worker:** [health endpoint](https://mod360-live-research.jlgutierrezp.workers.dev/health).
- **Contrato del adaptador:** [research-adapter/README](research-adapter/README.md).

## Arquitectura de interfaz

```
MOD360 v1.3
├── Estudio de primos [preservado]
│   ├── Rueda MOD360 / espiral 3D
│   ├── Selector y relaciones de primos
│   ├── Matriz
│   ├── Análisis
│   └── Validación CP16
└── Referencias [ampliado]
    ├── 30 raíces Tier 0 del catálogo original
    ├── Grafo topológico documental
    ├── Búsqueda local y booleana
    ├── Búsqueda activa multi-proveedor
    ├── Destilación de keywords y metadatos
    ├── Ingesta explícita al grafo
    ├── Expansión hasta Tier 3
    └── Exportación/importación JSON
```

## Búsqueda activa y destilación

El HTML consulta un Worker de Cloudflare; no llama a proveedores con credenciales desde el navegador.

| Proveedor | Tipo de recurso | Credencial cliente |
|---|---|---|
| OpenAlex | Literatura académica | Ninguna |
| Crossref | Metadatos bibliográficos / DOI | Ninguna |
| arXiv | Preprints | Ninguna |
| GitHub | Repositorios, herramientas y software | Ninguna |
| Brave Search | Web general | Secreto opcional del Worker |

Contrato HTTP:

- `GET /health`
- `GET /api/search?q={query}&mode={all|papers|software|web}&limit=13`

Límites: consulta de 3–300 caracteres, máximo 13 resultados, timeout de 9 s por proveedor y caché de 5 minutos. Los fallos de un proveedor se reportan sin cancelar los demás.

La destilación extrae keywords candidatas de título y resumen. Cada resultado se puede abrir o añadir manualmente al grafo. El nodo nuevo queda en estado `DISCOVERED`; su arista es `DISCOVERY_CANDIDATE`. El estado no implica revisión de contenido, validación bibliográfica ni aprobación canónica.

La expansión requiere un nodo padre y calcula `tier(parent)+1`; se bloquea cualquier profundidad mayor que Tier 3. La ronda predeterminada permite 13 resultados y puede reducirse a 11 u 8.

## Topología y criterios epistemológicos

- Las relaciones por keywords compartidas o fuente común son exploratorias.
- Coocurrencia, similitud textual y centralidad documental no demuestran causalidad ni relación matemática.
- Una cita o vínculo verificado requiere inspección y evidencia explícita.
- Los picos y atractores son indicadores del grafo registrado, no afirmaciones científicas.
- Las vistas 3D/4D son proyecciones visuales, no espacios físicos 3D/4D.

## Límites actuales

- No se implementa crawler arbitrario ni proxy de URL abierto; se evita convertir el adaptador en un vector SSRF.
- La búsqueda Brave general no queda habilitada hasta configurar su clave como secreto del Worker. El resto de proveedores se consulta sin credenciales en el cliente.
- La extracción de contenido íntegro de documentos, OCR/PDF, embeddings semánticos y verificación formal de teoremas quedan fuera de esta entrega; los metadatos y abstracts disponibles se recuperan en tiempo real.
- El manifiesto del grafo permanece local: exportar checkpoints JSON para preservar el trabajo.

## Artefactos preservados

- [HTML original v1.0](Rueda%20de%20cribado%20mod%20360%20en%20espiral%203D%20v%201.0.html) — base gráfica.
- [Prototipo documental v1.1](Rueda%20de%20cribado%20MOD360%20y%20navegador%20topol%C3%B3gico%20documental%20v%201.1.html) — historial del prototipo separado.
- [Base anterior v1.2](Rueda%20de%20cribado%20MOD360%20estudio%20de%20primos%20y%20referencias%20v%201.2.html) — versión integrada anterior.
- [Catálogo raíz CSV](../../../research/references/prime_number_theory_references.csv) — 30 registros, sin modificación.

## Historial

| Versión | Estado | Alcance |
|---|---|---|
| v1.3 | Candidato en rama | Búsqueda activa multi-proveedor, destilación e ingesta Tier 3. |
| v1.2 | Base anterior | HTML original ampliado; submenú Referencias y topología documental. |
| v1.1 | Prototipo documental | Visualizador separado, preservado como historial. |
| v1.0 | Base preservada | Sistema original de estudio de primos MOD360. |

## Regla de evolución y versionado

Cada nueva versión se crea como archivo HTML independiente; nunca se sobrescribe la original ni una versión histórica. El README debe actualizarse en el mismo cambio e incluir enlaces directos a la nueva versión y al historial. El enlace GitHub Pages solo se etiqueta como publicado después de verificar que resuelve al archivo exacto. No sustituir el estudio de primos por el navegador documental.
