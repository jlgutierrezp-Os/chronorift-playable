# MOD360 — Registro de cambios

## v1.5 — MOD360-CP015

**Objetivo:** recuperar la accesibilidad del módulo Referencias y cerrar el circuito de ayuda, versionado y feedback visual sin alterar el motor matemático.

### Cambios
- Se conserva el HTML v1.4 como artefacto independiente e intacto.
- Se añade una ruta de apertura de respaldo para Referencias. Si la inicialización del módulo falla, el panel sigue siendo accesible y comunica el estado en pantalla en lugar de dejar el botón sin respuesta.
- Se registra explícitamente el estado de inicialización del módulo para distinguir panel abierto de módulo operativo.
- Se incorpora Ayuda contextual con controles del visualizador, flujo documental, límites epistemológicos y enlaces directos a repositorio, Issues, Pull Requests, Actions e historial de GitHub.
- Se incorpora pantalla de versión con historial y enlaces de ejecución a v1.0–v1.5.
- Se añade feedback visual: captura de pantalla cuando el navegador lo permite o carga de imagen alternativa, selección rectangular de área, marcador numerado y coordenadas relativas.
- El feedback prepara un Issue de GitHub con tipo, versión, URL, viewport, coordenadas y descripción; descarga la captura anotada para adjuntarla manualmente. No se introduce ningún token de GitHub en el cliente.
- Se añade automatización idempotente para mantener los enlaces de versión de los tres README.
- Se integra un benchmark de herramientas de descubrimiento documental y una ruta priorizada: SearchRun reproducible, deduplicación, citation chaining bidireccional, extracción estructurada y procedencia.
- Se añade una ruta de respaldo visible si el navegador bloquea la ventana emergente del formulario GitHub.

### Validación y límites
- Validación estática de estructura HTML/IDs: **PASS**; cuatro scripts inline compilan sintácticamente (4/4), controles requeridos presentes y cero IDs duplicados.
- Smoke test real de apertura e interacción en navegador: **PENDIENTE** (no se dispuso de una sesión de navegador conectada en este checkpoint).
- La captura de pantalla depende de las capacidades y permisos del navegador; existe alternativa de carga de imagen.
- La creación del Issue requiere sesión de GitHub y adjuntar manualmente el PNG descargado.
- El Worker `mod360-live-research` está desplegado y tiene endpoint workers.dev habilitado; la respuesta HTTP y el flujo de búsqueda desde el navegador siguen **PENDIENTES** de smoke test.

### Compatibilidad y reversión
- v1.4 y versiones anteriores no se sobrescriben.
- Reversión: abrir el HTML v1.4 desde el historial de versiones.
