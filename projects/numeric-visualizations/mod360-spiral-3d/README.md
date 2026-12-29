# MOD360 — Sistema de estudio de primos y referencias

## Abrir y ejecutar

Los enlaces abren la aplicación publicada, no el archivo de código fuente.

- **[EJECUTAR MOD360 v1.4 — inspector semántico]( https://jlgutierrezp-os.github.io/chronorift-playable/projects/numeric-visualizations/mod360-spiral-3d/Rueda%20de%20cribado%20MOD360%20estudio%20de%20primos%20y%20referencias%20v%201.4.html )** — última versión.
- [Ejecutar MOD360 v1.3]( https://jlgutierrezp-os.github.io/chronorift-playable/projects/numeric-visualizations/mod360-spiral-3d/Rueda%20de%20cribado%20MOD360%20estudio%20de%20primos%20y%20referencias%20v%201.3.html ).
- [Ejecutar MOD360 v1.2]( https://jlgutierrezp-os.github.io/chronorift-playable/projects/numeric-visualizations/mod360-spiral-3d/Rueda%20de%20cribado%20MOD360%20estudio%20de%20primos%20y%20referencias%20v%201.2.html ).
- [Ejecutar MOD360 v1.1]( https://jlgutierrezp-os.github.io/chronorift-playable/projects/numeric-visualizations/mod360-spiral-3d/Rueda%20de%20cribado%20MOD360%20y%20navegador%20topol%C3%B3gico%20documental%20v%201.1.html ).
- [Ejecutar MOD360 v1.0 — original]( https://jlgutierrezp-os.github.io/chronorift-playable/projects/numeric-visualizations/mod360-spiral-3d/Rueda%20de%20cribado%20mod%20360%20en%20espiral%203D%20v%201.0.html ).

v1.4 está integrada en `main` mediante PR #24. La disponibilidad efectiva de GitHub Pages queda pendiente de smoke test; los enlaces son las rutas de ejecución previstas.

## Funciones principales v1.4

- Estudio de primos y rueda MOD360.
- Visualización geométrica y relaciones numéricas.
- Módulo Referencias con búsqueda multi-proveedor.
- Inspector de nodos.
- Edición de etiquetas y conversión de keywords.
- Filtrado semántico y nexos candidatos.
- Importación/exportación del grafo documental.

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

## Historial

| Versión | Estado | Abrir aplicación |
|---|---|---|
| v1.4 | Integrada en `main`; Pages pendiente de smoke test | [Ejecutar v1.4]( https://jlgutierrezp-os.github.io/chronorift-playable/projects/numeric-visualizations/mod360-spiral-3d/Rueda%20de%20cribado%20MOD360%20estudio%20de%20primos%20y%20referencias%20v%201.4.html ) |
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
