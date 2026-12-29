# MOD360 — Changelog

Este registro es acumulativo. Cada versión se conserva como archivo HTML independiente. El historial de cambios describe comportamiento observable; las afirmaciones de validación se limitan a pruebas realmente ejecutadas.

## v1.4.1 — 2026-12-28

- **Fix crítico:** reparación de la inicialización JavaScript del módulo Referencias; el literal de salto de línea que invalidaba el script fue sustituido por un salto real.
- Se conserva el estudio de primos MOD360 original.
- Se añade Ayuda en pantalla con controles de navegación, búsqueda, inspección, ingesta y accesos directos a GitHub.
- Se añade panel de versión con historial y enlaces de ejecución a versiones anteriores.
- Se añade acceso a comparación de cambios, commits, PRs y changelog.
- Estado: HTML creado en `main`; pendiente smoke test real en navegador/GitHub Pages.

## v1.4

- Inspector semántico por nodo, etiquetas manuales y conversión de keywords a etiquetas.
- Filtro por etiquetas y nexos candidatos basados en términos compartidos.
- Persistencia local del grafo y exportación/importación JSON.
- Incidencia conocida: el módulo Referencias no inicializaba por un error de sintaxis en el script de cierre; corregido en v1.4.1.

## v1.3

- Búsqueda documental y recuperación externa mediante adaptador de servicio.

## v1.0–v1.2

- Versiones históricas preservadas. Consultar los enlaces directos en el índice de versiones.
