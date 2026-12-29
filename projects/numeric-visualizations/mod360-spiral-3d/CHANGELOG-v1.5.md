# MOD360 v1.5 — Registro de cambios

- **Versión:** 1.5
- **Identificador:** MOD360-CP015
- **Fecha de build:** 2026-12-29
- **Rama:** `feature/mod360-v1.5-references-help-feedback`
- **Archivo:** `Rueda de cribado MOD360 estudio de primos y referencias v 1.5.html`
- **Commit del artefacto HTML:** `8dab2868f2ad8868a3f7efcb4e7280038a0ae794`
- **Blob SHA del HTML:** `e84339ddd37e653b3626e7ba55e7f64cf4f57cf2`

## Diagnóstico y corrección principal

La inicialización del submódulo Referencias contenía los caracteres literales `\\n` fuera de una cadena JavaScript, entre el bloque de recuperación de `localStorage` y el registro del listener `resize`. Esto provocaba un `SyntaxError` durante el parseo del script completo; por tanto, no se registraban los manejadores del panel ni se ejecutaba `renderResults()`.

En v1.5 se reemplazó ese separador por un salto de línea real. Se verificó el parseo de los cuatro scripts inline.

## Funcionalidad añadida

1. **Ayuda contextual:** instrucciones de controles, paneles, búsqueda, exploración Tier 1–3, etiquetas, ingesta y checkpoints.
2. **Controles GitHub:** enlaces al repositorio, Issues, Pull Requests, Actions, historial de commits y documentación del módulo.
3. **Ver versión:** versión/build visible, registro de cambios y enlaces directos a v1.4, v1.3, v1.2, v1.1 y v1.0.
4. **Feedback visual:** captura de pantalla o carga de imagen, selección rectangular con marcador numerado, coordenadas normalizadas, contexto de versión/viewport y reporte prellenado para GitHub.
5. **Seguridad:** no se incrustan tokens ni credenciales. El usuario revisa el Issue, adjunta el PNG descargado y confirma su publicación en GitHub.
6. **Descubrimiento documental:** benchmark comparativo y roadmap de SearchRun reproducible, deduplicación, citation chaining bidireccional, extracción estructurada y procedencia.
7. **Versionado documental:** generador idempotente y workflow que sincroniza los tres README al incorporar un HTML versionado; el workflow de esta PR terminó en SUCCESS.

## Validación

| Control | Resultado |
|---|---|
| Parseo sintáctico de scripts inline | **4/4 PASS** |
| Presencia de controles Ayuda / Versión / Feedback | **PASS** |
| Diagnóstico de error de inicialización | **PASS** |
| Parseo de scripts inline | **4/4 PASS** |
| IDs HTML duplicados | **0** |
| Sincronización automática de README (GitHub Actions) | **PASS** |
| Smoke test interactivo en navegador real | **PENDIENTE** |
| Smoke test de GitHub Pages | **PENDIENTE** |
| Verificación del adaptador Worker desde el navegador | **PENDIENTE** |
| Promoción a `main` | **NO REALIZADA** |

No se declara v1.5 publicada ni jugable hasta completar los smoke tests y la promoción correspondiente. El benchmark está documentado en [RESEARCH_DISCOVERY_BENCHMARK.md](RESEARCH_DISCOVERY_BENCHMARK.md).

## Criterios de aceptación para promoción

- Abrir v1.5 desde el enlace de GitHub Pages.
- Abrir y cerrar Referencias al menos tres veces sin error.
- Verificar búsqueda local, búsqueda booleana, búsqueda externa y manejo de error del adaptador.
- Añadir un candidato, seleccionar nodo, editar tags, filtrar y exportar/importar JSON.
- Abrir Ayuda y Versión en desktop y móvil.
- Capturar pantalla, seleccionar región, descargar PNG y preparar un Issue sin publicar automáticamente.
- Confirmar que v1.0–v1.4 siguen disponibles e intactas.
