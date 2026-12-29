# Changelog — Infinity Void Prime

## v0.2 — WebGL 3D tunnel shooter
- Nueva versión independiente: el juego abandona la representación Canvas 2D en perspectiva y utiliza geometría WebGL tridimensional real.
- Túnel cilíndrico con anillos, segmentos longitudinales, profundidad y perspectiva de cámara.
- Nave 3D controlable dentro de la sección transversal; movimiento continuo con teclado, botones táctiles y arrastre.
- Enemigos y jefe con volumen, proyectiles 3D, detección de colisiones, daño, oleadas, puntuación y cinco modos de arma.
- El GIF/vórtice no se usa en el túnel ni en la partida. La escena de juego es el túnel WebGL; el fondo animado queda reservado al menú de navegación si se integra el asset GIF original.
- v0.1.1 se conserva intacta como versión histórica.
- Limitación: prototipo 3D de geometría procedural; no incluye todavía modelos rigged GLB ni animación esquelética. No se declara como producción final.


## v0.1.1 — hotfix de verificación y arsenal
- Limita la división de prueba local a n ≤ 10^12; números mayores se marcan pending en vez de bloquear el navegador o afirmar primalidad.
- Muestra recuento de pendientes en el informe de lote.
- Añade selector visual de armas al menú de pausa y tecla M; 1–5 siguen siendo accesos rápidos.
- Añade solicitud de bloqueo horizontal cuando el navegador lo permite, con fallback a pantalla completa.
- Conserva v0.1.0 como archivo original independiente.


## v0.1.0 — primera versión jugable de prueba
- Proyecto independiente games/infinity-void-prime; no modifica ChronoRift ni MOD360.
- Menú principal, registro local de piloto con consentimiento, cinco pilotos toon y cinco ranuras de equipo.
- Túnel procedural en perspectiva, movimiento, disparo, enemigos por oleadas y jefes.
- Cinco armas, teclado, controles táctiles, pausa, reinicio, ayuda y menú.
- Mapa inicial, importación de listas, verificación por división de prueba y exportación de logs CSV/JSON.
- Backend OAuth/registro remoto documentado, no desplegado por falta de secretos OAuth y credencial GitHub de escritura.

### Deuda conocida
- Pilotos toon procedurales, no rigs 3D: el árbol del repositorio no contiene modelos GLB/GLTF/FBX ni sprites de personajes reutilizables.
- Render Canvas 2D con perspectiva 3D, no WebGL 3D real.
- Logs locales; sincronización remota pendiente.
- Google/Apple OAuth, mapa completo, rig animation, armas con cadenas y daño detallado, obstáculos y motor segmentado quedan para siguientes versiones.
- Smoke test móvil pendiente.
