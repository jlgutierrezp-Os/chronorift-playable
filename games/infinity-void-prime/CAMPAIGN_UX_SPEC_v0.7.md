# Infinity Void Prime — Campaign & UX specification v0.7

**Status:** design contract; not yet implemented in the playable runtime.  
**Baseline:** v0.6.2 Precision Controls.  
**Constraint:** extend the existing dependency-free WebGL HTML game. Do not replace the renderer, pilot geometry, tunnel generator, weapon code, or repository layout wholesale.

## 1. Campaign model

### Navigation
The first interactive screen after the title is **Level Select**. Present a horizontal/vertical campaign path with locked, available, completed and perfect-clear states. Selecting an unlocked node opens a compact level briefing; Play starts its first round. After a level result, the player returns to the campaign map and the next level unlocks.

### Level structure
- Standard levels contain exactly three enemy rounds.
- Round durations: 120 s, 125 s and 130 s. General rule: duration(round r) = 120 + 5(r - 1) seconds.
- Every fifth level is a boss level. It has no round timer; it ends only when the boss is defeated or the player is defeated.
- Boss levels still have an intro, boss encounter, result and campaign-map return. Do not add a hidden countdown.

### Three-star result
Each level has three independent, binary achievements:
1. **SURVIVOR:** complete the level without a death.
2. **FULL HULL:** complete the level with health equal to starting health (no health lost).
3. **ACE SHOTS:** hit accuracy >= 70%.

Accuracy definition: successful enemy hits / player shots fired. Exclude shots cancelled before leaving the weapon and shots fired while no target is eligible only if that rule is consistently applied and disclosed. The default should count all launched player shots to avoid inflated accuracy.

Campaign completion:
`campaignPercent = 100 * earnedStars / (3 * unlockedCampaignLevels)`
For a finite currently defined campaign, use total campaign levels rather than unlocked levels in the denominator; locked levels must not inflate progress until the campaign length is declared. Display both level perfection and campaign completion separately. Campaign 100% requires all three stars on every campaign level.

Store best stars per level; replaying with a lower score must never erase a better result.

## 2. Inventory and reward persistence

Use two explicit inventories:
- `roundLoadout`: pickups collected during the active round (temporary weapons, shot modes, ammunition, temporary boosts). Reset at each round boundary.
- `campaignInventory`: rewards awarded only at round-result or boss-result screens. Persist across the next round and next level.

At a round result, convert earned round rewards to campaign inventory using a transparent reward table. At the next round start, build a fresh round loadout from campaign inventory. Boss rewards are added only after boss defeat. Never persist uncollected in-round pickups or temporary weapon state.

Persistence is local and versioned; provide export/import or a clear warning if storage is unavailable. No account or cloud save is implied.

## 3. Combat pickups and support

- **Ammo crate:** adds ammunition to the currently equipped compatible weapon.
- **Shot-type crate:** unlocks or grants a finite number of alternate volleys (spread, arc/chain, mini-missile, toxin, ricochet). Show icon, weapon name and remaining charges.
- **Wing drones:** small lateral support craft that fire in parallel with the player for a visible timed duration. A multiplier increases support count or fire cadence with hard caps. Show remaining seconds and active drone count. Rewards may extend duration; they must not silently stack without a cap.
- Distinguish weapon, ammunition, shield, temporary boost and permanent reward by silhouette, icon, color and HUD text. Never rely on color alone.

## 4. Collision and fairness

Every enemy collision volume must match the full rendered visual bounds (100% visual-size coverage), with no arbitrary oversized invisible padding. Prefer per-archetype AABB or oriented bounds; bosses with appendages need union-of-bounds or compound shapes matching all visible geometry. Use the same collision transform as rendering, including tunnel bend, twist, angle wrap and depth. Add a debug hitbox overlay toggle for QA. Player projectiles should have their own explicit collision dimensions.

Validation cases:
- A projectile grazing the visible edge registers a hit.
- A projectile passing outside the visible bounds does not register.
- A player visually touching an enemy registers contact.
- A player passing outside visible geometry does not take damage.
- Boss appendages and core are independently testable.

## 5. Control UX terminology and design

### iPhone / touch
Default scheme: **direct-drag surface steering + dedicated FIRE**. Keep SHIELD contextual (visible only with charges); ACCEL may be a hold control or configurable toggle. Add optional alternate schemes:
- **Relative drag:** finger movement controls angular and axial delta; no jump-to-touch absolute target.
- **Virtual floating stick:** appears under the first touch on the left steering region, with a dead zone and visible thumb cap.
- **Tap-to-steer / assisted lane:** simplified accessibility alternative with snap-to-lane or soft auto-centering.
Allow sensitivity, acceleration, damping, dead zone, control opacity, left/right-handed layout, button scale and vibration toggles. Do not require simultaneous multi-finger gestures for essential actions.

Use safe-area insets. Primary controls should target at least 44 × 44 CSS points; critical buttons should be comfortably larger. Use large spacing, visible pressed state, and do not place actions over the Home indicator or Dynamic Island. FIRE must never be selectable text.

### MacBook
Default: WASD or arrows to steer, Space to fire, Shift to accelerate, Escape/P to pause, number keys or configurable keys to select weapon. Support trackpad/mouse drag on the playfield and optional gamepad via Gamepad API feature detection. Avoid hover-only interaction. Show remapping and focus states.

### Input implementation
- Pointer Events unify touch, pen, mouse and trackpad.
- Capture pointer on down; release safely on up, cancel, lost capture and blur.
- Separate steering pointer state from action-button state.
- Use `touch-action: none` only on active playfield/control surfaces; do not disable gestures across help, menus or legal text.
- Prevent text selection and iOS touch callouts only on the game interaction layer.
- Use requestAnimationFrame with delta-time simulation; cap dt after tab suspension and reset all held inputs on visibilitychange/blur.
- Use bounded acceleration, damping, dead zone and sensitivity calibration. Avoid unbounded velocity accumulation and absolute coordinate jumps.

## 6. iOS platform limits and Game Mode

A web page cannot force iOS Game Mode or suppress system accessibility features. On supported iPhone/iPad versions, Apple's Game Mode is controlled by the OS and is associated with a supported game running full screen. On iPhone Safari, generic Element Fullscreen API support is not equivalent to desktop/iPad; provide a best-effort fullscreen/PWA route and a visible instruction to use Add to Home Screen when the player wants an app-like full-screen launch. Never claim Game Mode is active unless the OS itself confirms it.

Do not disable Zoom or system accessibility globally. Prevent accidental browser gestures within the active playfield while preserving system accessibility and an escape route.

## 7. UX flow / state machine

`title -> levelSelect -> levelBriefing -> roundIntro -> roundActive -> roundResult -> (next roundIntro | levelResult)`
Boss path:
`levelSelect -> levelBriefing -> bossIntro -> bossActive -> levelResult`
Failure path:
`roundActive|bossActive -> defeatResult -> levelSelect`

Pause path:
`roundActive|bossActive -> pauseOverlay -> roundActive|bossActive`

Every state has an explicit primary action, back path and recoverable transition. No dead ends. Results expose stars, accuracy, health, rewards and next action. Campaign map shows locked levels and previous best stars.

## 8. QA release gates

- G0: syntax, no duplicate IDs, no external runtime dependencies.
- G1: input tests for touch, pointer, mouse, keyboard; cancellation and blur release.
- G2: iPhone Safari physical-device test in portrait and landscape; no text selection on FIRE; no browser zoom while steering; preserve accessibility escape.
- G3: MacBook Safari/Chrome test with keyboard and trackpad.
- G4: hitbox overlay and edge-grazing collision tests for every enemy archetype.
- G5: three-round timer, fifth-level boss untimed flow, pause/resume and retry tests.
- G6: star criteria and campaign percentage tests; ensure FULL HULL requires zero damage and ACE SHOTS uses correct denominator.
- G7: inventory reset/persistence tests across round, boss and page reload.
- G8: performance smoke test at 30/60 fps targets on representative mobile hardware.

## 9. Reference standards

- Apple Human Interface Guidelines — Game controls: touch target sizing, thumb reach, safe areas, visible press feedback, dynamic/contextual controls, keyboard support.
- Apple Human Interface Guidelines — Designing for games: legible UI and platform-specific target sizes.
- W3C Pointer Events: pointer capture, pointercancel and touch-action behavior.
- MDN Pointer Events / Mobile touch controls: unified pointer input and mobile interaction patterns.
- Game Accessibility Guidelines: configurable sensitivity, speed, remapping, larger controls, alternative to held/multi-action inputs.
- Apple Support — Game Mode: OS-managed mode; full-screen supported games activate it automatically on supported platforms.

## 10. Implementation sequencing

1. Stabilize and verify v0.6.2 input/hitboxes on actual devices.
2. Add level-select and result screens without changing the existing WebGL renderer.
3. Add round state machine and timers.
4. Add star ledger and campaign progress.
5. Split temporary loadout from persistent rewards.
6. Add ammo/shot-type crates and timed wing drones.
7. Add fifth-level boss schedule and geometry-driven turns/curves.
8. Complete device QA and update links/version history.
