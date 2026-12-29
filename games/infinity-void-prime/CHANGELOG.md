# Changelog — Infinity Void Prime

## v0.7.3 — Responsive geometry + iOS orientation lock preflight (candidata)
- Nueva versión HTML independiente; v0.7.2 y anteriores permanecen intactas.
- Ajuste de HUD en portrait con dos columnas para evitar colisiones entre indicadores y botón LOCK; layout landscape compacto y controles táctiles adaptados; escritorio conserva teclado.
- Canvas WebGL recalcula backing resolution y viewport en resize, orientationchange, VisualViewport y ResizeObserver.
- Proyección perspectiva utiliza W/H para preservar proporciones geométricas; test numérico cubre 390×844, 844×390, 1280×800 y 1920×1080.
- Botón de orientación cicla AUTO / LOCK VERTICAL / LOCK HORIZONTAL; Screen Orientation API cuando está disponible y fallback instructivo en iOS Safari cuando el navegador no autoriza bloqueo programático.
- Estado honesto: JavaScript compilado y preflight estático/geométrico; smoke test físico iPhone/iPad y escritorio pendiente.

## v0.7 — Campaign & Control Prototype
- Added campaign level-select screen with sequential unlocks and persistent per-level star records (local storage).
- Added three timed rounds per standard level (120/125/130 seconds) and untimed boss encounters every fifth level.
- Star conditions: finish alive, take no damage, and achieve at least 70% registered shot accuracy.
- Added round/level result screens, campaign mastery summary, and reward inventory progression.
- Improved iPhone interaction: `touch-action:none`, text-selection suppression on controls, pointer default prevention, safe-area-aware controls and press feedback.
- Corrected tunnel coordinates to angular + axial lane, stabilized camera translation, and aligned enemy collision checks more closely with rendered dimensions.
- Added local runtime error capture and JSON export.
- Static inline JavaScript syntax check passed. iPhone Safari / macOS browser smoke tests and hitbox visual calibration are NOT YET PASSED; this is a test candidate, not a certified playable release.
- Preserved v0.6.1 and earlier HTML files unchanged.


## v0.6.1 — Launcher ammunition hotfix
- Launcher pickup grants three finite triple-shot volleys.
- Each PRIME MISSILE volley consumes one charge; after the last charge, the weapon automatically falls back to LASER.
- HUD reflects remaining launcher ammunition.
- v0.6 remains unchanged as a preserved historical build.


## v0.6 — Surface Drift Combat

- Preserved v0.5 unchanged as a historical playable build.
- Surface navigation uses an angular coordinate around the tunnel circumference plus an axial lane coordinate; direct finger drag steers both.
- Added a variable rotational drift load. The tunnel's rotation pushes the pilot around the surface; the player must counter-steer to hold a line or anticipate a turn.
- Separated manual acceleration (held ACCEL / Shift) from the temporary TURBO pickup.
- Pickup silhouettes are distinct: weapon upgrade, launcher (PRIME MISSILE with three charges per pickup), shield charge and temporary turbo.
- World progress is correctly normalized to 0–100% over each 240-unit stage. Enemy collision removes 0.6% in world one; hostile projectile damage removes 0.2%. Later worlds scale penalties moderately.
- Tunnel rings scroll toward the player with distance, improving optical flow and depth perception.
- Mobile remains direct touch-drag on the playfield; FIRE is held to shoot and SHIELD appears only while charges remain.
- Inline JavaScript syntax validation passed. Real-device mobile/WebGL smoke testing remains outstanding.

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


## v0.3 — Tunnel Arcade Gameplay
- Replaced flat triangle pilot with a multi-part 3D WebGL craft assembled from fuselage, wings, cockpit and engine geometry.
- Curved and twisted the tunnel in 3D as it advances; player, shots, enemies and pickups share the tunnel-space transform.
- Removed mobile left/right buttons. Touch-drag directly pilots the ship; FIRE remains the only always-visible gameplay button.
- Added shield pickups and a contextual SHIELD control that appears only while charges are available.
- Added five named pilots (Nova, Rook, Vex, Echo, Blaze), distinct colors, short personalities and handling profiles.\n- Added distinct enemy silhouettes and movement styles; boss silhouette now has side structures.
- Kept menu presentation separate from active gameplay; no vortex GIF is used as a gameplay layer.

### Controls
- Mobile: drag anywhere on the playfield to steer; hold FIRE to shoot; tap SHIELD when a charge is available.
- Desktop: WASD/arrows to steer, Space to fire, P/Esc to pause, 1–5 to switch weapons.

### Validation
- Inline JavaScript syntax compilation passed.
- HTML control/feature assertions passed during authoring.
- Real-device WebGL performance and touch smoke tests remain required before calling this version fully playable.


## v0.4 — 3D tunnel arcade handling and pilot identity

- Preserved v0.3 unchanged as a historical playable build.
- Replaced generic shared ship silhouette with five distinct volumetric pilot silhouettes: NOVA, TITAN, GHOST, VOLT and ROGUE.
- Added acceleration, inertia, damping and circular tunnel movement bounds.
- Mobile steering is direct one-finger touch-and-drag anywhere on the game field; no virtual directional pad or joystick.
- FIRE remains the only permanent gameplay button. SHIELD appears only after a shield pickup grants a charge.
- Collision checks include depth as well as both tunnel cross-section axes.
- Added a procedural animated vortex backdrop only to the main navigation menu; it is absent from active gameplay.
- Kept the build dependency-free with native WebGL.
- Static validation: inline JavaScript syntax PASS. Browser/device playtest remains required before calling this release fully verified.


## v0.7.1 — Continuous cylindrical slider (candidata)
- Reutiliza el mismo motor para niveles y escenarios paramétricos; no hay diseño artesanal por nivel.
- Navegación angular continua 0°–360° con control táctil dedicado, giro incremental y amortiguación.
- Enemigos y pickups fluyen en una sola dirección por el túnel y se reciclan al fondo al salir del loop.
- Coordenadas angulares/carriles axiales compartidas por nave, enemigos, disparos y colisiones.
- Disparo básico infinito; power-ups de arma temporales de 5 s acumulables, con aumento gradual de daño y variantes de divergencia, ráfaga y rebote.
- Cámaras seleccionables: tercera persona, primera persona y bird view.
- Escalado paramétrico de velocidad, densidad y HP por campaña; recompensas por tiers de logro.
- iPhone: botones en pantalla STEER, FIRE, ACCEL y SHIELD contextual; teclado para escritorio.
- Pendiente: smoke test físico en Safari iOS y Mac, comprobación visual de colisiones y balance de dificultad.


## v0.7.1 — Responsive orientation preflight
- Added resize pipeline for window resize, orientationchange, VisualViewport and ResizeObserver.
- Canvas backing-store dimensions are recalculated from its CSS box and capped DPR; projection continues to use W/H aspect ratio.
- Added portrait/landscape touch-layout breakpoints and iOS safe-area offsets.
- Added mobile LOCK VIEW button using Screen Orientation API when supported. Safari iOS fallback explains Control Center orientation lock; no false success state.
- Added runtime responsive preflight notice for canvas visibility, finite aspect ratio and backing-store geometry.
- Validation: JavaScript syntax compile PASS; source-level assertions PASS. Physical iPhone rotation, iPad and desktop browser smoke tests remain pending.
