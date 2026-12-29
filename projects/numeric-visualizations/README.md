# Visualizaciones numéricas

MOD360 es el proyecto principal de esta carpeta. Su producto es el **sistema interactivo de estudio de primos**, ampliado con un modo documental interno. No es un visualizador documental independiente que sustituya el estudio numérico.

## Proyecto principal activo

### MOD360 — Estudio de primos + Referencias v1.3

- **Abrir sistema:** [GitHub Pages — MOD360 v1.2](https://jlgutierrezp-os.github.io/chronorift-playable/projects/numeric-visualizations/mod360-spiral-3d/Rueda%20de%20cribado%20MOD360%20estudio%20de%20primos%20y%20referencias%20v%201.2.html)
- **Código fuente:** [HTML v1.2](mod360-spiral-3d/Rueda%20de%20cribado%20MOD360%20estudio%20de%20primos%20y%20referencias%20v%201.2.html)
- **RAW:** [HTML RAW v1.3](https://raw.githubusercontent.com/jlgutierrezp-Os/chronorift-playable/main/projects/numeric-visualizations/mod360-spiral-3d/Rueda%20de%20cribado%20MOD360%20estudio%20de%20primos%20y%20referencias%20v%201.2.html)
- **Manual técnico:** [README MOD360](mod360-spiral-3d/README.md)

## Versiones y preservación

- **v1.3 — activa:**
- HTML original ampliado con adaptador de investigación en vivo (Cloudflare Worker), búsqueda multi-proveedor, destilación de términos y expansión documental hasta Tier 3.
- Worker: [health](https://mod360-live-research.jlgutierrezp.workers.dev/health) · [contrato y código](mod360-spiral-3d/research-adapter/README.md).
- Proveedores activos por diseño: OpenAlex, Crossref, arXiv y GitHub. Brave Search queda como proveedor web general opcional, pendiente de secreto de servidor.
- La importación desde resultados crea nodos `DISCOVERED` y aristas `DISCOVERY_CANDIDATE`, nunca citas verificadas.

- **v1.2 — histórica:** HTML original del estudio de primos, conservado y ampliado con el submenú Referencias y el modo topológico documental.
- **v1.0 — base original preservada:** [Rueda MOD360 en espiral 3D](mod360-spiral-3d/Rueda%20de%20cribado%20mod%20360%20en%20espiral%203D%20v%201.0.html).
- **v1.1 — prototipo documental separado:** [HTML v1.1](mod360-spiral-3d/Rueda%20de%20cribado%20MOD360%20y%20navegador%20topol%C3%B3gico%20documental%20v%201.1.html). Se conserva como artefacto de documentación/prototipado, no como aplicación principal.

## Arquitectura funcional v1.2

1. **Estudio de primos:** rueda MOD360, espiral 3D, controles, selector, matriz, análisis y validación CP16 procedentes del HTML original.
2. **Referencias:** nuevo submenú dentro del mismo HTML; catálogo de 30 raíces, visualización topológica documental, búsqueda local, consulta booleana derivada del catálogo y búsqueda web alternativa.
3. **Inspección e ingesta:** incorporación manual de documentos y estados de revisión; exportación/importación de manifiesto JSON.
4. **Atractores y gaps:** exploración de nexos por keywords/fuente, selección de nodos y métricas de frecuencia documental. Las relaciones conceptuales no se confunden con citas verificadas.

v1.3 utiliza un Worker externo para recuperación real de metadatos desde APIs públicas. No coloca credenciales en el navegador. El manifiesto JSON continúa siendo local y debe exportarse como checkpoint. La búsqueda web genérica mediante Brave requiere configurar `BRAVE_SEARCH_API_KEY` como secreto del Worker.

## Separación del juego

ChronoRift continúa siendo un proyecto independiente. No se modifica su runtime para evolucionar MOD360.
