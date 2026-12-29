# MOD360 Live Research Adapter v1.0

Servidor HTTP para recuperar resultados reales y normalizados desde OpenAlex, Crossref, arXiv y GitHub. Brave Search se habilita opcionalmente mediante el secreto del Worker `BRAVE_SEARCH_API_KEY`.

## Endpoints

- `GET /health`: estado y proveedores disponibles.
- `GET /api/search?q=...&mode=all|papers|software|web&limit=13`: búsqueda multi-proveedor, deduplicación por URL canónica y respuesta `MOD360-SEARCH-1.0`.

El navegador no contiene credenciales ni llama directamente a los proveedores. El HTML usa `MOD360_RESEARCH_API_BASE` para apuntar a este servicio.

## Seguridad

- CORS limitado al GitHub Pages de MOD360 y localhost de desarrollo.
- Longitud de consulta acotada (3–300 caracteres); máximo 13 resultados.
- Timeout por proveedor; fallos parciales no anulan a los demás.
- Cache de resultados durante 5 minutos.
- Sin endpoint de proxy URL arbitrario: se evita SSRF por diseño.
- Brave Search es opcional. Si se configura, almacenar su clave como secreto de Worker, nunca en HTML, GitHub o variables públicas.
- Los proveedores académicos y GitHub se consultan con APIs públicas. Se aplican sus límites y condiciones de uso.

## Despliegue Cloudflare Workers

Nombre sugerido: `mod360-live-research`.

1. Crear Worker desde `worker.js` (módulo ES).
2. Configurar el subdominio `workers.dev` o una ruta propia.
3. Opcional: añadir `BRAVE_SEARCH_API_KEY` como Worker Secret.
4. Configurar en el HTML `MOD360_RESEARCH_API_BASE` con la URL del Worker.
5. Verificar `/health` y consultas `/api/search` antes de promover.

No se incluye token Cloudflare ni clave Brave en este repositorio.
