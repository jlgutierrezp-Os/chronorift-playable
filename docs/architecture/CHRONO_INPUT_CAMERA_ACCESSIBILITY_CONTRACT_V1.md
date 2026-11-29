# CHRONO_INPUT_CAMERA_ACCESSIBILITY_CONTRACT_V1

- Status: micro-level interaction contract candidate
- Version: 1.0.0-draft
- Checkpoint: CHRONO_INPUT_CAMERA_CP01

## 1. Purpose

Normalize device input and camera behavior across experiences while preserving predictable controls, accessibility, and separation between presentation and simulation.

## 2. Input pipeline

```text
DEVICE INPUT
  -> PLATFORM ADAPTER
  -> INPUT NORMALIZATION
  -> SEMANTIC ACTION MAP
  -> GAMEPLAY SYSTEM
  -> DOMAIN EVENT
```

Adapters may include:
- touch/pointer;
- keyboard and mouse;
- gamepad;
- optional gyroscope/motion;
- native accessibility and assistive input.

Gameplay systems consume semantic actions, not raw device events.

## 3. Semantic action vocabulary

Initial action IDs:
- MOVE_XY
- LOOK_XY
- INTERACT
- CONFIRM
- CANCEL
- JUMP
- GRAB
- RELEASE
- USE_PRIMARY
- USE_SECONDARY
- SWITCH_PERSPECTIVE
- OPEN_OBJECTIVE
- OPEN_INVENTORY
- PAUSE
- FREE_CAMERA_ORBIT
- FREE_CAMERA_ZOOM

Experience profiles may declare required/optional actions and bindings. New action IDs require versioned contracts.

## 4. Normalized action sample

A normalized input sample contains:
- action ID;
- value/vector and bounded magnitude;
- source device class;
- pointer/controller identifier where relevant;
- timestamp or simulation tick assignment;
- calibration profile version;
- active context (gameplay/menu/editor);
- cancellation state.

Device identity is not player identity.

## 5. Touch and pointer rules

- Use a unified pointer abstraction for mouse, pen, and touch where available.
- Track pointer IDs independently; multi-touch must not merge contacts.
- Handle pointer cancellation, lost capture, orientation change, app suspension, and focus loss.
- A press that can cause irreversible action must have an undo/cancel path where feasible.
- Essential functions must not depend exclusively on drag gestures.
- Touch targets SHOULD meet WCAG 2.2 minimum target size; larger targets are preferred for primary game controls.
- Use visual states for pressed, active, disabled, and calibrated controls.

## 6. Control profiles

Profiles are declarative and selected by experience/perspective:
- TOUCH_VIRTUAL_STICK
- TOUCH_DIRECT_LOOK
- TOUCH_CONTEXT_ACTIONS
- KEYBOARD_MOUSE
- GAMEPAD
- GYROSCOPE_STEERING
- ACCESSIBLE_ALTERNATIVE

A profile defines:
- action bindings;
- dead zones;
- sensitivity and response curve;
- smoothing/filter;
- calibration;
- orientation compensation;
- safe transition rules;
- cancellation and reset behavior.

Numerical tuning values are device/experience-specific and must be measured, not guessed globally.

## 7. Camera Manager

Camera is a presentation adapter with:
- camera profile ID/version;
- allowed perspectives;
- target/anchor;
- position/orientation constraints;
- field of view/projection;
- smoothing and collision behavior;
- transition state;
- user override state.

Supported perspective IDs:
TOP_DOWN, ISOMETRIC, THIRD_PERSON, FIRST_PERSON, FREE_CAMERA, DYNAMIC_HYBRID.

Changing perspective must not change world coordinates, physics state, object velocity, objective state, or progression. If camera-relative controls are used, the control-frame mapping must be explicit and tested.

## 8. Camera transition state machine

States:
- STABLE;
- TRANSITIONING;
- USER_OVERRIDE;
- RECOVERY.

A transition:
1. stores previous camera and control mapping;
2. checks target perspective is allowed;
3. computes destination camera pose;
4. transitions with bounded duration;
5. verifies control mapping;
6. commits new camera state or rolls back.

An alert cutaway must restore the exact prior view/control mapping unless the player explicitly selects another view.

## 9. Gyroscope rules

Gyroscope input is optional and must:
- be explicitly enabled by the player;
- have a calibration step;
- provide a recenter action;
- compensate device orientation changes;
- have a sensitivity/dead-zone setting;
- be disableable without losing equivalent core functionality.

Motion actuation must have a non-motion alternative unless it is essential to the experience.

## 10. Audio and haptic feedback

Feedback uses a device-neutral event:
`GAMEPLAY_FEEDBACK -> VISUAL/AUDIO/HAPTIC ADAPTERS`

Haptics are optional. Critical events require a visual or audio equivalent. Unsupported haptics must fail silently and not block gameplay.

## 11. Required tests

- touch single and multi-pointer;
- pointer cancellation and orientation change;
- input loss on tab/app background;
- touch-to-gamepad action equivalence;
- camera transition and rollback;
- camera change preserves physics;
- camera-relative movement remains predictable;
- gyroscope calibration/recenter;
- no-motion alternative;
- target size and keyboard accessibility checks;
- haptic unavailable fallback;
- input latency and frame-time profiling on real devices.

## 12. References

- W3C Pointer Events Level 3 Recommendation (2026): https://www.w3.org/TR/pointerevents3/
- W3C WCAG 2.2: https://www.w3.org/TR/wcag/
- Apple Human Interface Guidelines — Game Controls: https://developer.apple.com/design/human-interface-guidelines/game-controls
- Apple Core Haptics: https://developer.apple.com/documentation/corehaptics

