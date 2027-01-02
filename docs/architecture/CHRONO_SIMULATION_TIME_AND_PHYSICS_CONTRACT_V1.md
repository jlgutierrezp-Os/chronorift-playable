# CHRONO_SIMULATION_TIME_AND_PHYSICS_CONTRACT_V1

- Status: micro-level simulation contract candidate
- Version: 1.0.0-draft
- Checkpoint: CHRONO_SIMULATION_PHYSICS_CP01

## 1. Purpose

Define simulation-time and physical-state invariants that remain stable across experience modes and engine adapters. This is not a decision to build a custom physics engine.

## 2. Simulation time versus render time

Simulation and rendering are separate clocks:
- simulation advances in fixed logical steps;
- rendering may occur at a variable frame rate;
- presentation interpolates between simulation states;
- input is sampled and assigned to a simulation step according to a declared policy.

A variable render frame duration MUST NOT silently change gravity, acceleration, collision response, or game-rule timing.

## 3. Fixed-step model

Reference candidate:

`dt = 1/60 s`

The exact tick rate is an open project-wide decision until benchmarks and gameplay tests justify it. Once selected for a build/profile, the simulation uses that fixed step rather than changing the physics delta to match device frame rate.

Accumulator model:

```text
accumulator += min(frame_delta, MAX_FRAME_DELTA)
while accumulator >= fixed_dt and steps < MAX_SUBSTEPS:
    previous_state = current_state
    simulate(fixed_dt)
    accumulator -= fixed_dt
render(interpolate(previous_state, current_state, accumulator/fixed_dt))
```

`MAX_FRAME_DELTA` and `MAX_SUBSTEPS` are profile limits. If the system cannot keep up, it must record an overload diagnostic and apply a declared policy; it must not silently simulate a giant variable step.

Interpolation is presentation-only. It must not feed interpolated positions back into authoritative collision or gameplay state.

## 4. Units and dimensions

Physics-facing contracts use SI units:
- length: meter (m);
- time: second (s);
- mass: kilogram (kg);
- velocity: m/s;
- acceleration: m/s²;
- force: newton (N);
- torque: N·m;
- angle: radian.

World editors may display cells, tiles, or artistic units. Each world declares a conversion scale. Never mix display units and physical units without an explicit adapter.

## 5. State contract

A physical body may expose:
- stable entity ID;
- body type: STATIC, KINEMATIC, DYNAMIC;
- position and orientation;
- linear and angular velocity;
- mass/inverse mass where applicable;
- collision shape reference;
- material/contact profile;
- gravity/environment profile reference;
- enabled/sleeping state;
- owner/world/experience scope.

A render mesh is not automatically a collision mesh. Use simplified collision geometry when that preserves gameplay and performance.

## 6. Forces, impulses, and constraints

- Continuous forces are integrated over simulation time.
- Impulses represent discrete momentum changes.
- Torque is `τ = r × F` about the declared center of mass.
- Rotational state and angular velocity are separate from linear movement.
- Friction, restitution, damping, and constraints are material/profile properties with bounded values.
- Portal transport, teleportation, respawn, and camera changes are distinct operations; they must not be conflated with physical impulses.

The engine adapter owns solver implementation. Chrono owns units, body semantics, event meaning, constraints, and acceptance tests.

## 7. Gravity and environment profiles

Gravity is an environment/profile input, not a hardcoded assumption for every project. A profile declares:
- acceleration vector;
- coordinate frame;
- field region;
- transition/blend behavior if any;
- affected body classes;
- activation condition;
- numerical bounds.

The toroidal portal design may reorient local gravity across surface patches, but that behavior must be an explicit world/simulation rule with tests. Do not assume a single global down direction for every world.

## 8. Determinism and replay

The initial target is repeatable behavior within a declared runtime/platform profile, not an unsupported promise of bitwise determinism across all engines and devices.

For reproducibility:
- fixed timestep;
- stable entity/system ordering where relevant;
- explicit random seeds;
- versioned physics and content profiles;
- recorded input/action sequence for diagnostic replay;
- no wall-clock reads inside deterministic simulation rules.

Cross-platform deterministic physics is an open requirement and must be tested before multiplayer/competitive claims.

## 9. Physics adapter boundary

The adapter maps Chrono contracts to the selected physics engine. It must report:
- engine and version;
- solver settings;
- collision backend;
- fixed-step and substep configuration;
- platform/build target;
- known nondeterministic behavior;
- supported body/joint/vehicle features;
- performance measurements.

No physics engine is selected by this document. No custom physics engine is authorized.

## 10. Required tests

- frame-rate independence at 30/60/120/144 Hz render rates;
- fixed-step state equivalence under varying render schedules;
- accumulator overload handling;
- interpolation does not alter authoritative state;
- collision tunneling and fast-body tests;
- mass/force/impulse unit checks;
- torque and angular response tests;
- portal entry/exit momentum tests;
- gravity-field transition tests;
- deterministic seed/input replay tests;
- low-end device CPU and memory profiling.

## 11. References

- Godot fixed physics tick/interpolation explanation: https://docs.godotengine.org/en/stable/tutorials/physics/interpolation/physics_interpolation_introduction.html
- Box2D simulation and fixed timestep guidance: https://box2d.org/documentation/md_simulation.html
- Godot CPU optimization and physics profiling guidance: https://docs.godotengine.org/en/latest/tutorials/performance/cpu_optimization.html

