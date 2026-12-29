# Infinity Void Prime

**Versión candidata:** v0.7.3 (preflight responsivo estático superado; smoke test físico pendiente) · **Histórica estable publicada:** v0.6.1.

**[▶ ABRIR CANDIDATA v0.7.3 — RESPONSIVE + ORIENTATION LOCK](https://github.com/jlgutierrezp-Os/chronorift-playable/blob/feature/infinity-void-prime-v0.7-campaign-controls/games/infinity-void-prime/Infinity-Void-Prime-v0.7.3.html)**

[▶ JUGAR VERSIÓN PUBLICADA v0.6.1](https://jlgutierrezp-os.github.io/chronorift-playable/games/infinity-void-prime/Infinity-Void-Prime-v0.6.1.html)

[HTML histórico v0.7.2](Infinity-Void-Prime-v0.7.2.html) · [HTML histórico v0.7.1](Infinity-Void-Prime-v0.7.1.html)

### v0.7.3 — Responsive geometry and orientation lock (candidata)
- Conserva la versión anterior v0.7.2 sin sobrescribirla.
- El canvas recalcula tamaño físico, viewport WebGL y proyección con relación W/H en cada resize, giro de dispositivo y cambio de VisualViewport.
- Proyección perspectiva compensa el aspect ratio; preflight matemático comprueba que unidades X/Y proyectadas conservan escala en portrait, landscape y escritorio.
- Layout portrait usa HUD en dos columnas; landscape compacta controles y HUD; escritorio oculta controles táctiles y conserva teclado.
- Safe areas iOS respetadas; controles táctiles mantienen touch-action:none y no seleccionan texto.
- Botón LOCK cicla automático, vertical y horizontal. Usa Screen Orientation API cuando el navegador lo permite; iOS Safari puede denegar el bloqueo desde una página web. En ese caso muestra instrucciones explícitas para usar el Centro de control y girar el dispositivo; no simula un bloqueo.
- Preflight automatizado: compilación del JavaScript y comprobaciones de geometría/responsive. Smoke test físico en iPhone/iPad y escritorio sigue pendiente.

### v0.7.2 — Responsive orientation and lock control (histórica candidata)
- Primer botón de orientación con Screen Orientation API y fallback manual iOS.
- Resize con ResizeObserver, resize, orientationchange y VisualViewport.
- Media queries portrait/landscape y proyección dependiente de W/H.
- Conservada como archivo histórico independiente.

### v0.7.1 — Continuous cylindrical slider + responsive preflight (candidata)
- Preflight geométrico al iniciar y al cambiar viewport: valida dimensiones positivas, relación de aspecto finita y correspondencia entre canvas CSS y backing store.
- Resize sincronizado con resize, orientationchange, visualViewport y ResizeObserver; DPR limitado para preservar rendimiento móvil.
- Layout específico portrait/landscape, safe-area de iOS y controles táctiles redimensionados en landscape compacto.
- Botón 🔒 LOCK VIEW: solicita bloqueo de orientación al navegador cuando Screen Orientation API está disponible. En Safari iOS, que no expone bloqueo web fiable, informa cómo usar el Centro de control; nunca afirma haber bloqueado el sistema si no pudo hacerlo.
- Escritorio mantiene canvas adaptable y controles de teclado; el control de orientación queda oculto.
- Smoke test estático de JavaScript superado. La rotación física en Safari iOS y escritorio real queda pendiente de dispositivo/navegador; no se declara aprobada sin esa prueba.

- El vehículo recorre una circunferencia real parametrizada por ángulo 0°–360°; izquierda y derecha cambian el ángulo incrementalmente, sin invertir la dirección al cruzar 0°.
- Los enemigos avanzan continuamente por el eje longitudinal del túnel. Al sobrepasar la zona de salida se reciclan al fondo, manteniendo el loop de slider; no retroceden ni hacen ciclos de ida y vuelta.
- Enemigos y pickups usan coordenadas angulares y carriles axiales; las colisiones respetan la distancia angular circular.
- Control móvil en pantalla STEER + FIRE + ACCEL y SHIELD contextual. El disparo básico es infinito; las mejoras de arma duran 5 segundos, acumulan tiempo y aumentan potencia.
- Selector de cámara: tercera persona, primera persona y bird view.
- La campaña reutiliza el mismo motor y cambia parámetros de escenario, velocidad, densidad y HP; no crea niveles artesanales independientes.
- Recompensas por tier de rendimiento; los módulos comunes aparecen más y los raros menos.
- El primer mundo usa una curva de dificultad gradual; HP y presión aumentan en hitos de boss.

### v0.6.1 — Launcher ammunition hotfix
- La lanzadora consume realmente una carga por disparo triple; al agotarse las cargas, vuelve automáticamente al láser básico.
- El contador de cargas se actualiza en el HUD. v0.6 permanece intacta.

[Versión anterior v0.5 — Surface Combat](https://jlgutierrezp-os.github.io/chronorift-playable/games/infinity-void-prime/Infinity-Void-Prime-v0.5.html)

### v0.6 — Surface Drift Combat
- El piloto se desliza sobre la pared interior del túnel: coordenada angular alrededor de la circunferencia y coordenada axial para cambiar de carril.
- Deriva rotacional variable del túnel; la inercia desplaza al piloto y el usuario debe corregirla arrastrando el dedo.
- ACCEL es aceleración manual mantenida; TURBO es un módulo distinto que concede velocidad temporal.
- Cuatro pickups se distinguen por geometría y color: ARMA (cambia mejora), LANZADORA (activa PRIME MISSILE y añade cargas), ESCUDO (carga defensiva contextual) y TURBO (aceleración temporal).
- El HUD muestra porcentaje real de la etapa de 0 a 100% por cada tramo de 240 unidades; no se reinicia al 200% por un error de escala.
- En el mundo 1, impactos enemigos reducen el avance de forma pequeña (0,6% por colisión y 0,2% por proyectil); en mundos posteriores la penalización aumenta moderadamente.
- El túnel se desplaza hacia el jugador mediante avance de anillos, reforzando sensación de velocidad y profundidad.

**Orientación v0.7.2:** el botón superior alterna automático, bloqueo vertical y bloqueo horizontal cuando el navegador lo permite. En iOS Safari puede ser necesario usar el Centro de control. El juego recalcula geometría y viewport sin deformar la escena.\n\n**Controles candidata v0.7.1:** móvil: STEER gira gradualmente por la circunferencia completa; arrastrar en el área del túnel cambia de carril; FIRE dispara sin consumir munición básica; ACCEL aumenta velocidad; SHIELD aparece con cargas. Mac/PC: ←/→ gira, ↑/↓ cambia carril, espacio dispara, Shift acelera y Ctrl desacelera. La ayuda permite alternar cámara. Escritorio: WASD/flechas, espacio, Shift, P y 1–5.

[v0.4 — Túnel 3D arcade](https://jlgutierrezp-os.github.io/chronorift-playable/games/infinity-void-prime/Infinity-Void-Prime-v0.4.html)

### Novedades v0.5
- Pilotaje sobre la superficie interior del túnel curvo: el desplazamiento horizontal orbita alrededor de la circunferencia y el vertical cambia de carril axial.
- Inercia, deslizamiento, límites con rebote y continuidad al completar una vuelta.
- Formaciones enemigas coordinadas y jefes con salvas dirigidas y ataques múltiples.
- Módulos visualmente diferenciados: mejora de arma, lanzadora, escudo y turbo temporal.
- BOOST mantenido en móvil; Shift o BOOST en escritorio. FIRE sigue siendo el botón de disparo.
- Barra de progreso del mundo en porcentaje; las bajas aportan pequeños incrementos y el avance por distancia completa la etapa.
- Colisiones con distancia angular circular, adaptadas a la superficie enrollada.

**Controles:** dedo deslizando por la pantalla para orbitar/cambiar de carril; FIRE para disparar; BOOST para acelerar; SHIELD solo cuando hay carga. En escritorio: WASD/flechas, espacio, Shift, P y 1–5.

**[▶ JUGAR v0.4 — TÚNEL 3D ARCADE](https://jlgutierrezp-os.github.io/chronorift-playable/games/infinity-void-prime/Infinity-Void-Prime-v0.4.html)**

[Versión anterior v0.3 — WebGL 3D](https://jlgutierrezp-os.github.io/chronorift-playable/games/infinity-void-prime/Infinity-Void-Prime-v0.3.html)

[Versión anterior v0.2 — WebGL 3D](https://jlgutierrezp-os.github.io/chronorift-playable/games/infinity-void-prime/Infinity-Void-Prime-v0.2.html)

**Versión:** v0.2 · **Estado:** prototipo WebGL 3D jugable en pruebas

**[▶ JUGAR INFINITY VOID PRIME v0.2 — TÚNEL 3D REAL](https://jlgutierrezp-os.github.io/chronorift-playable/games/infinity-void-prime/Infinity-Void-Prime-v0.2.html)**

[Versión histórica v0.1.1](https://jlgutierrezp-os.github.io/chronorift-playable/games/infinity-void-prime/Infinity-Void-Prime-v0.1.1.html)

**[▶ JUGAR INFINITY VOID PRIME](https://jlgutierrezp-os.github.io/chronorift-playable/games/infinity-void-prime/Infinity-Void-Prime-v0.1.1.html)**

Arcade web móvil de desplazamiento por túneles geométricos derivados de familias de números primos. El jugador combate oleadas y jefes mientras contribuye a una criba comunitaria reproducible.

## Jugabilidad v0.4 — arcade de túnel 3D

- El escenario, la nave, los enemigos, los proyectiles y los efectos se dibujan como geometría volumétrica WebGL; no se usan sprites planos ni un rig 2D como sustituto del mundo de juego.
- El túnel se curva, gira y ondula mientras avanza. El piloto maniobra dentro de su sección transversal; enemigos y disparos ocupan profundidad real en el eje longitudinal.
- El movimiento tiene aceleración, inercia y amortiguación. Los límites de maniobra siguen una sección circular, no una caja rectangular.
- Las colisiones consideran separación lateral, vertical y profundidad. Recoger cargas de escudo y golpear enemigos modifica el estado de juego.
- En móvil, un único dedo toca y arrastra directamente sobre el área de juego para pilotar. No hay cruceta ni joystick virtual. FIRE es el único botón permanente; SHIELD aparece solo después de recoger cargas.
- Cinco pilotos con siluetas 3D y perfiles diferenciados: NOVA (equilibrado), TITAN (pesado), GHOST (ágil), VOLT (especialista eléctrico) y ROGUE (ofensivo).
- El vórtice animado decorativo queda restringido al menú de navegación; no se superpone al túnel durante la partida.

## Referencias de diseño

Se adoptan patrones de control táctil directo y zonas amplias de interacción descritos por MDN, junto con escena WebGL, geometría 3D, colisiones y cuerpos simplificados como prácticas estándar de motores 3D. El MVP conserva WebGL nativo y cero dependencias externas; no incorpora Babylon.js, Three.js ni motores externos.

- [MDN — Mobile touch controls](https://developer.mozilla.org/en-US/docs/Games/Techniques/Control_mechanisms/Mobile_touch)
- [MDN — Pointer Events](https://developer.mozilla.org/en-US/docs/Web/API/Pointer_events)
- [Three.js — WebGLRenderer](https://threejs.org/docs/pages/WebGLRenderer)
- [Babylon.js — Physics and collision shapes](https://doc.babylonjs.com/features/featuresDeepDive/physics)

## Jugabilidad v0.3
- Nave y enemigos construidos con geometría 3D WebGL; el túnel se curva y rota mientras avanza.
- La posición del piloto, los proyectiles y los enemigos se evalúan dentro de las coordenadas del túnel.
- En móvil, arrastra directamente sobre el área de juego para maniobrar; no hay cruceta virtual.
- FIRE es el único control permanente en pantalla. SHIELD aparece únicamente al recoger cargas verdes; cada activación protege durante un breve intervalo.
- Recoge cargas, esquiva formaciones, elimina enemigos y jefes. La pantalla de menú conserva el fondo sobrio; no se usa el GIF de vórtice durante la partida.

## Inicio rápido
1. Abre el enlace de juego.
2. Crea un alias de piloto. No uses contraseñas ni datos sensibles.
3. Elige uno de cinco pilotos singleton y configura cinco módulos corporales.
4. Inicia la expedición. A/D o flechas mueven; espacio dispara; P pausa; M abre arsenal; 1–5 cambia de arma.
5. Carga CSV/TXT en Laboratorio para estudiar otra lista.
6. Exporta el historial como CSV o JSON desde Registro.

## Incluido en v0.2
- Renderizado 3D real mediante WebGL nativo: geometría del túnel, profundidad, perspectiva, enemigos volumétricos, nave, disparos y colisiones en coordenadas del mundo.
- Movimiento del jugador en dos ejes dentro de la sección transversal del túnel; teclado, arrastre táctil y botones móviles.
- Oleadas, enemigos, jefe, disparo continuo y cambio de cinco armas.
- Sin rigs 2D, sin GIF en gameplay, sin librerías ni dependencias externas.

## Incluido en v0.1
- HTML autónomo, Canvas 2D con perspectiva procedural de túnel 3D; sin librerías externas.
- Cinco pilotos toon vectoriales generados proceduralmente: Aido, Blob, Euclid, Sieve y Rift.
- Cinco ranuras de equipamiento, siete módulos visuales por ranura.
- Cinco armas: láser, arco eléctrico, mini-misiles, toxina y rebote primo.
- Movimiento lateral, disparo, oleadas, enemigos que persiguen la posición, jefes, vida y puntuación.
- Mapa inicial, menú de armas, ayuda, teclado, controles táctiles y solicitud de orientación horizontal.
- Carga de listas, verificación exacta por división de prueba para enteros seguros, registro local idempotente y exportación CSV/JSON.
- La sesión activa no se recupera al cerrar la pestaña. El consentimiento local conserva solo perfil e historial de verificaciones.

## Modelo matemático
Los patrones geométricos construyen rutas, familias y orden de exploración; no prueban primalidad. Un número se etiqueta primo solo si el verificador exacto lo confirma por división de prueba. Compuestos incluyen un factor encontrado; las entradas no válidas se marcan invalid.

El verificador de v0.1 es para rangos moderados, no para 100 millones de valores ni enteros enormes. La siguiente etapa debe incorporar cribado segmentado, algoritmos deterministas adecuados al dominio y certificados reproducibles.

## Registro y backend
**Disponible:** guardado local opcional, exportación CSV/JSON. La sesión activa no se guarda.

**Preparado, no desplegado:** receptor Cloudflare Worker en backend/worker.js, con autenticación GitHub OAuth y escritura idempotente del CSV del repositorio. Requiere registrar una OAuth App y configurar secretos en Cloudflare. No se incluye ningún token en HTML o Git. Google y Apple no están habilitados.

El Worker no debe declararse operativo hasta configurar secretos, CORS, permisos mínimos y completar pruebas de autenticación, escritura y privacidad.

## Archivos
- index.html: juego autocontenido.
- data/prime-verification-log.csv: registro comunitario inicial.
- data/prime-candidates-sample.csv: dataset demostrativo.
- backend/worker.js y backend/README.md: receptor propuesto y configuración.
- PRIVACY-AND-LEGAL.md: privacidad y aviso legal.
- CHANGELOG.md: historial de versiones.

## Privacidad y legal
Proyecto experimental “AS IS”, sin garantía de disponibilidad, exactitud para cualquier tamaño de entrada ni cumplimiento legal universal. No es certificación criptográfica o científica. El usuario decide si activa almacenamiento local; no introduzcas datos sensibles. Consulta PRIVACY-AND-LEGAL.md.

## Donativos y soporte
- [GitHub Sponsors](https://github.com/sponsors)
- [Issues y reportes](https://github.com/jlgutierrezp-Os/chronorift-playable/issues)

Los donativos son voluntarios y no compran ventajas de juego ni alteran la validación matemática.

## Referencias técnicas
- [Phaser](https://phaser.io/oss/docs/) — referencia de UX y arquitectura, no dependencia de v0.1.
- [PlayCanvas](https://github.com/playcanvas/engine) — referencia de evolución 3D.
- [GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site) — hosting estático.

## Validación
La sintaxis JavaScript inline se comprobó estáticamente. Pendiente smoke test real en Safari iOS y Android Chrome, orientación, persistencia y carga CSV.
