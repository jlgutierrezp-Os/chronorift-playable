# MOD360 — Sistema de estudio de primos y referencias

## Acceso directo

### Nueva versión propuesta: v1.4

**Rama de desarrollo; pendiente de revisión e integración.**

- **[ABRIR HTML v1.4 — inspector semántico]( https://github.com/jlgutierrezp-Os/chronorift-playable/blob/feature/mod360-semantic-inspector-v1.4/projects/numeric-visualizations/mod360-spiral-3d/Rueda%20de%20cribado%20MOD360%20estudio%20de%20primos%20y%20referencias%20v%201.4.html )**
- [HTML RAW v1.4](https://raw.githubusercontent.com/jlgutierrezp-Os/chronorift-playable/feature/mod360-semantic-inspector-v1.4/projects/numeric-visualizations/mod360-spiral-3d/Rueda%20de%20cribado%20MOD360%20estudio%20de%20primos%20y%20referencias%20v%201.4.html)

Incluye edición de etiquetas por nodo, conversión de keywords, filtrado inmediato por etiquetas, nexos semánticos compartidos y guardado local del grafo. No reemplaza el motor de primos ni el adaptador de búsqueda.

### Versión estable anterior: v1.3

**Integrada en `main` mediante PR #23.** El HTML existe en la rama principal. La URL de GitHub Pages está pendiente de comprobación independiente.

- **[ABRIR HTML v1.3 — GitHub](https://github.com/jlgutierrezp-Os/chronorift-playable/blob/main/projects/numeric-visualizations/mod360-spiral-3d/Rueda%20de%20cribado%20MOD360%20estudio%20de%20primos%20y%20referencias%20v%201.3.html)**
- [HTML RAW v1.3](https://raw.githubusercontent.com/jlgutierrezp-Os/chronorift-playable/main/projects/numeric-visualizations/mod360-spiral-3d/Rueda%20de%20cribado%20MOD360%20estudio%20de%20primos%20y%20referencias%20v%201.3.html)
- [Worker de búsqueda](https://mod360-live-research.jlgutierrezp.workers.dev/health)
- [Contrato y configuración del adaptador](research-adapter/README.md)
- [Checkpoint v1.3](research-adapter/checkpoint-v1.3.json)
- [PR #23](https://github.com/jlgutierrezp-Os/chronorift-playable/pull/23)

### Original v1.0 — preservada

- [Abrir HTML original en GitHub Pages](https://jlgutierrezp-os.github.io/chronorift-playable/projects/numeric-visualizations/mod360-spiral-3d/Rueda%20de%20cribado%20mod%20360%20en%20espiral%203D%20v%201.0.html)
- [Fuente original en GitHub](Rueda%20de%20cribado%20mod%20360%20en%20espiral%203D%20v%201.0.html)

## Arquitectura funcional v1.3

```
MOD360
├── Estudio de primos [función principal]
│   ├── Rueda MOD360 / espiral 3D
│   ├── Selector y relaciones de primos
│   ├── Matriz y análisis
│   └── Validación CP16
└── Referencias [módulo adicional]
    ├── Catálogo raíz
    ├── Grafo topológico documental
    ├── Búsqueda local y booleana
    ├── Búsqueda multi-proveedor mediante Worker
    ├── Destilación de keywords y metadatos
    ├── Inspección e ingesta explícita
    ├── Expansión hasta Tier 3
    └── Exportación/importación JSON
```

## Búsqueda activa

El navegador consulta el Worker de Cloudflare; las credenciales de proveedores no se exponen en el cliente.

| Proveedor | Recurso |
|---|---|
| OpenAlex | Literatura académica |
| Crossref | Metadatos bibliográficos y DOI |
| arXiv | Preprints y resúmenes |
| GitHub | Repositorios, herramientas y software |
| Brave Search | Web general; requiere secreto opcional en el Worker |

Contrato HTTP: `GET /health` y `GET /api/search?q={query}&mode={all|papers|software|web}&limit=13`.

Límites documentados: 3–300 caracteres por consulta, máximo 13 resultados, timeout de 9 segundos por proveedor y caché de 5 minutos. Los errores parciales se aíslan por proveedor.

Los resultados se incorporan como `DISCOVERED`; las relaciones iniciales son `DISCOVERY_CANDIDATE`. No constituyen citas verificadas, aprobación canónica ni demostraciones matemáticas. La promoción requiere inspección humana.

La expansión calcula `tier(parent)+1` y no permite superar Tier 3. Los checkpoints JSON exportados conservan el grafo local.

## Criterios topológicos y epistemológicos

- Keywords compartidas, coocurrencias y centralidad son señales exploratorias.
- Los atractores son concentraciones observadas en el grafo, no causalidad.
- Una referencia canónica requiere URL/DOI resoluble, metadatos consistentes y revisión del contenido.
- Los picos y valles representan frecuencias y vacíos del corpus registrado.
- Las proyecciones 3D/4D son vistas analíticas, no afirmaciones sobre dimensiones físicas.

## Limitaciones conocidas

- No hay crawler arbitrario ni proxy abierto de URL.
- Brave Search no se activa sin configurar `BRAVE_SEARCH_API_KEY` como secreto del Worker.
- La extracción integral de PDFs/OCR, embeddings semánticos y demostración formal automática no forman parte de v1.3.
- GitHub Pages todavía requiere smoke test de ejecución para esta versión.

## Historial y preservación

| Versión | Estado | Archivo |\n| v1.4 | Propuesta; PR pendiente | [HTML v1.4](https://github.com/jlgutierrezp-Os/chronorift-playable/blob/feature/mod360-semantic-inspector-v1.4/projects/numeric-visualizations/mod360-spiral-3d/Rueda%20de%20cribado%20MOD360%20estudio%20de%20primos%20y%20referencias%20v%201.4.html) |
|---|---|---|
| v1.3 | Vigente; integrada en `main` | [HTML v1.3](Rueda%20de%20cribado%20MOD360%20estudio%20de%20primos%20y%20referencias%20v%201.3.html) |
| v1.2 | Preservada | [HTML v1.2](Rueda%20de%20cribado%20MOD360%20estudio%20de%20primos%20y%20referencias%20v%201.2.html) |
| v1.1 | Preservada; prototipo documental | [HTML v1.1](Rueda%20de%20cribado%20MOD360%20y%20navegador%20topol%C3%B3gico%20documental%20v%201.1.html) |
| v1.0 | Original preservada | [HTML v1.0](Rueda%20de%20cribado%20mod%20360%20en%20espiral%203D%20v%201.0.html) |

## Regla de evolución

Cada nueva versión se crea como archivo independiente; nunca se sobrescribe la original ni el historial. En cada cambio funcional o estructural se actualizan este README y el índice `projects/numeric-visualizations/README.md`, incorporando enlaces directos a la versión nueva. Los enlaces de GitHub Pages solo se declaran operativos después de verificarlos. El estudio de primos permanece como función principal.
