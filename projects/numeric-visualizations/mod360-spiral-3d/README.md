# MOD360 — Sistema de estudio de primos y referencias

## Abrir y ejecutar

Los enlaces abren la aplicación publicada, no el archivo de código fuente.

<!-- MOD360_AUTO_VERSIONS_START -->
**Última versión: [Ejecutar MOD360 v1.6](https://jlgutierrezp-os.github.io/chronorift-playable/projects/numeric-visualizations/mod360-spiral-3d/Rueda%20de%20cribado%20MOD360%20estudio%20de%20primos%20y%20referencias%20v%201.6.html)**

| Versión | Abrir aplicación |
|---|---|
| v1.6 | [Ejecutar v1.6](https://jlgutierrezp-os.github.io/chronorift-playable/projects/numeric-visualizations/mod360-spiral-3d/Rueda%20de%20cribado%20MOD360%20estudio%20de%20primos%20y%20referencias%20v%201.6.html) |
| v1.5 | [Ejecutar v1.5](https://jlgutierrezp-os.github.io/chronorift-playable/projects/numeric-visualizations/mod360-spiral-3d/Rueda%20de%20cribado%20MOD360%20estudio%20de%20primos%20y%20referencias%20v%201.5.html) |
| v1.4.1 | [Ejecutar v1.4.1](https://jlgutierrezp-os.github.io/chronorift-playable/projects/numeric-visualizations/mod360-spiral-3d/Rueda%20de%20cribado%20MOD360%20estudio%20de%20primos%20y%20referencias%20v%201.4.1.html) |
| v1.4 | [Ejecutar v1.4](https://jlgutierrezp-os.github.io/chronorift-playable/projects/numeric-visualizations/mod360-spiral-3d/Rueda%20de%20cribado%20MOD360%20estudio%20de%20primos%20y%20referencias%20v%201.4.html) |
| v1.3 | [Ejecutar v1.3](https://jlgutierrezp-os.github.io/chronorift-playable/projects/numeric-visualizations/mod360-spiral-3d/Rueda%20de%20cribado%20MOD360%20estudio%20de%20primos%20y%20referencias%20v%201.3.html) |
| v1.2 | [Ejecutar v1.2](https://jlgutierrezp-os.github.io/chronorift-playable/projects/numeric-visualizations/mod360-spiral-3d/Rueda%20de%20cribado%20MOD360%20estudio%20de%20primos%20y%20referencias%20v%201.2.html) |
| v1.1 | [Ejecutar v1.1](https://jlgutierrezp-os.github.io/chronorift-playable/projects/numeric-visualizations/mod360-spiral-3d/Rueda%20de%20cribado%20MOD360%20y%20navegador%20topol%C3%B3gico%20documental%20v%201.1.html) |
| v1.0 | [Ejecutar v1.0](https://jlgutierrezp-os.github.io/chronorift-playable/projects/numeric-visualizations/mod360-spiral-3d/Rueda%20de%20cribado%20mod%20360%20en%20espiral%203D%20v%201.0.html) |
<!-- MOD360_AUTO_VERSIONS_END -->

La v1.5 es un archivo independiente; v1.4 y anteriores permanecen intactas. GitHub Pages solo se considera publicado después de un smoke test real.

## Funciones principales v1.6

- Etiquetas persistentes, guardado explícito y recuperación local versionada.
- Indicador de etiquetas huérfanas y convergencias por etiqueta compartida.
- Arrastre manual de nodos, selección rectangular y selección múltiple, con inclusión/exclusión individual.
- Layout normalizado persistente entre vistas 1D/2D/3D/4D/radial.
- Constructor booleano con términos incluidos/excluidos, chips eliminables y vista previa editable.
- Envío directo a búsqueda API y apertura de Google/Bing.

## Funciones principales v1.5

- Ayuda contextual, visor de versión e historial navegable.
- Feedback visual: captura, señalización de área y reporte prellenado para GitHub.
- Corrección de la inicialización del módulo Referencias (SyntaxError por salto de línea escapado literal).

- Estudio de primos y rueda MOD360.
- Visualización geométrica y relaciones numéricas.
- Módulo Referencias con búsqueda multi-proveedor.
- Inspector de nodos.
- Edición de etiquetas y conversión de keywords.
- Filtrado semántico y nexos candidatos.
- Importación/exportación del grafo documental.
- Ayuda contextual, enlaces directos a GitHub y panel de versión/historial.
- Feedback visual con captura/carga de imagen, señalización de área y reporte GitHub prellenado.
- Recuperación de apertura de Referencias con estado de inicialización visible.

## Arquitectura funcional

```
MOD360
├── Estudio de primos [función principal]
│   ├── Rueda MOD360 / espiral 3D
│   ├── Selector y relaciones de primos
│   ├── Matriz y análisis
│   └── Validación matemática
└── Referencias [módulo integrado]
    ├── Catálogo y búsqueda booleana
    ├── Búsqueda multi-proveedor mediante Worker
    ├── Destilación de keywords y metadatos
    ├── Inspector de nodos y etiquetas
    ├── Nexos y exploración topológica
    ├── Inspección e ingesta explícita
    └── Exportación/importación JSON
```

## Historial y registro de cambios

- [Registro de cambios v1.6](CHANGELOG-v1.6.md)
- [Registro de cambios v1.5](CHANGELOG-v1.5.md)


| Versión | Estado | Abrir aplicación |
|---|---|---|
| v1.6 | Nueva versión independiente de prueba; Pages pendiente de smoke test | [Ejecutar v1.6](https://jlgutierrezp-os.github.io/chronorift-playable/projects/numeric-visualizations/mod360-spiral-3d/Rueda%20de%20cribado%20MOD360%20estudio%20de%20primos%20y%20referencias%20v%201.6.html) |
| v1.5 | Versión preservada; Pages pendiente de smoke test | [Ejecutar v1.5](https://jlgutierrezp-os.github.io/chronorift-playable/projects/numeric-visualizations/mod360-spiral-3d/Rueda%20de%20cribado%20MOD360%20estudio%20de%20primos%20y%20referencias%20v%201.5.html) |
| v1.3 | Preservada | [Ejecutar v1.3]( https://jlgutierrezp-os.github.io/chronorift-playable/projects/numeric-visualizations/mod360-spiral-3d/Rueda%20de%20cribado%20MOD360%20estudio%20de%20primos%20y%20referencias%20v%201.3.html ) |
| v1.2 | Preservada | [Ejecutar v1.2]( https://jlgutierrezp-os.github.io/chronorift-playable/projects/numeric-visualizations/mod360-spiral-3d/Rueda%20de%20cribado%20MOD360%20estudio%20de%20primos%20y%20referencias%20v%201.2.html ) |
| v1.1 | Preservada | [Ejecutar v1.1]( https://jlgutierrezp-os.github.io/chronorift-playable/projects/numeric-visualizations/mod360-spiral-3d/Rueda%20de%20cribado%20MOD360%20y%20navegador%20topol%C3%B3gico%20documental%20v%201.1.html ) |
| v1.0 | Original preservada | [Ejecutar v1.0]( https://jlgutierrezp-os.github.io/chronorift-playable/projects/numeric-visualizations/mod360-spiral-3d/Rueda%20de%20cribado%20mod%20360%20en%20espiral%203D%20v%201.0.html ) |

## Documentación y trazabilidad

- [Índice principal de visualizaciones](../README.md)
- [Integración v1.4 — PR #24](https://github.com/jlgutierrezp-Os/chronorift-playable/pull/24)
- [Worker de búsqueda](https://mod360-live-research.jlgutierrezp.workers.dev/health)
- [Contrato y configuración del adaptador](research-adapter/README.md)

## Regla de evolución

Cada versión nueva se guarda como HTML independiente. Nunca se sobrescribe el original ni el historial. En cada versionado se actualizan este README, el índice de visualizaciones y el README raíz, incorporando enlaces de ejecución GitHub Pages. Los enlaces a código fuente quedan fuera del acceso principal. Pages solo se declara verificado tras una prueba de apertura.
