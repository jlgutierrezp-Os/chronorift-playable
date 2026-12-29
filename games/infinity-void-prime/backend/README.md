# Backend — receptor de logs Infinity Void Prime

**Estado:** código preparado; todavía no desplegado ni configurado.

## Arquitectura
- Frontend estático GitHub Pages.
- Cloudflare Worker como API y callback OAuth GitHub.
- OAuth GitHub para identificar al contribuyente sin solicitar contraseña.
- GitHub fine-grained token guardado como secreto Worker, con Contents: read/write limitado al repositorio.
- El Worker valida la sesión GitHub y añade eventos idempotentes al CSV canónico.
- No se guardan sesiones de juego ni credenciales en el navegador. El cookie de autenticación es HttpOnly y dura 8 horas.

## Secrets/variables requeridos
Configurar en Cloudflare Worker, nunca en el repo:
- GITHUB_CLIENT_ID (variable).
- GITHUB_CLIENT_SECRET (secret).
- GITHUB_CONTENTS_TOKEN (secret; fine-grained PAT limitado al repositorio y Contents read/write).
- FRONTEND_URL = https://jlgutierrezp-os.github.io/chronorift-playable/games/infinity-void-prime/
- GITHUB_REPOSITORY = jlgutierrezp-Os/chronorift-playable (variable).
- GITHUB_BRANCH = main (variable).

Registrar GitHub OAuth App con callback exacto: https://<worker-host>/auth/github/callback. El OAuth App solo solicita read:user; la escritura la realiza el token de servicio guardado en Cloudflare.

## API
- GET /auth/github/start — redirección OAuth.
- GET /auth/github/callback — valida state, crea cookie HttpOnly.
- GET /api/me — estado de autenticación.
- POST /api/logs — body { events: [...] }; máximo 1.000 eventos por lote; deduplica por event_id y añade filas al CSV.
- POST /auth/logout — elimina cookie.

## Contrato de evento
event_id, timestamp, pilot_alias, level, family, number, status, factor, source, algorithm, algorithm_version, score. contributor se deriva del login GitHub validado; nunca se acepta del navegador.

## Seguridad y operación
- No exponer GITHUB_CONTENTS_TOKEN ni OAuth client secret al cliente.
- Restringir CORS al origen Pages del proyecto.
- Configurar límites/rate limiting en Cloudflare antes de habilitar público.
- El Worker actual no realiza verificación matemática; solo recibe resultados ya verificados por el cliente. Para una comunidad abierta, el servidor debe volver a verificar o requerir certificados antes de aceptar estados como definitivos.
- Escrituras concurrentes pueden producir conflictos de SHA. En operación pública, sustituir el CSV append por cola/DO o almacenamiento transaccional y exportación consolidada; el CSV de GitHub es una vista de repositorio, no una base de datos de alta concurrencia.
- Probar login, cookie, CORS, duplicados, conflicto de escritura y logout antes de activar.

Google y Apple no están implementados. Añadirlos requeriría proveedores, consentimientos, secretos y políticas separadas.
