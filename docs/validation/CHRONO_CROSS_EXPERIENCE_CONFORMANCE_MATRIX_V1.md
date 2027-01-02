# CHRONO_CROSS_EXPERIENCE_CONFORMANCE_MATRIX_V1

- Status: validation design
- Version: 1.0.0-draft
- Checkpoint: CHRONO_CROSS_EXPERIENCE_CP01

## 1. Purpose

Demonstrate that Chrono Rift is a reusable project/experience factory rather than a racing-specific codebase or a collection of independent engines.

A resource is not cross-experience compatible because its label says so. Compatibility requires passing resource, interface, integration, performance, rights, and safety checks for each target.

## 2. Pilot portfolio

| Pilot | Experience families | Modes/perspectives | Main capabilities to exercise |
|---|---|---|---|
| Toroid Free Play | Free Play/Toy, Exploration | FREE_PLAY; third person/free camera | Movement, geometry, camera, input, audio, local session |
| Toroid Survival | Survival, Combat/Tactics, Mastery | SURVIVAL/ENDLESS; third person/top-down | Motion, collision, combat, enemies, equipment, difficulty, progression |
| Toroid Puzzle Explorer | Route/Puzzle, Exploration, Knowledge | PUZZLE/EXPLORATION; isometric/top-down | Topology, portals, route graph, objective, mission, discovery |
| Geometric Backrooms | Exploration/Adventure, Narrative/Identity | EXPLORATION/CAMPAIGN; first person | Spatial world, first-person camera, atmosphere, audio, environmental narrative |
| Vehicle Engineering Lab | Construction/Engineering, Creation, Automation | SANDBOX/AUTOMATION; orbit/free camera | Workshops, vehicle resource, parameter constraints, physics test, comparison |

The existing office RPG/logistics-builder remains an additional authored product line and regression case.

## 3. Cross-experience test matrix

| Shared resource/capability | Free Play | Survival | Puzzle Explorer | Backrooms | Engineering Lab |
|---|---:|---:|---:|---:|---:|
| Geometry primitives | Required | Required | Required | Required | Required |
| Coordinate frames/transforms | Required | Required | Required | Required | Required |
| Camera profiles | Required | Required | Required | Required | Required |
| Input abstraction | Required | Required | Required | Required | Required |
| Local save/recovery | Required | Required | Required | Required | Required |
| Movement | Required | Required | Optional | Required | Test rig |
| Vehicle dynamics | Optional | Optional | Optional | Not assumed | Required |
| Portal/topology capability | Optional | Optional | Required | Optional | Optional |
| Objective/achievement events | Optional | Required | Required | Optional | Required |
| Inventory/equipment | Optional | Required | Optional | Optional | Required |
| Reactive audio/haptics | Optional | Required | Optional | Required | Optional |
| Difficulty director | Not required | Required | Optional | Optional | Not required |

"Optional" means the experience may choose not to compose the capability. It does not imply the capability can be omitted from its own contract.

## 4. Mandatory conformance checks

For every shared resource:
1. Manifest schema passes.
2. Required dependencies resolve.
3. Interface types, units, and coordinate frames match.
4. Capability permissions are within the approved declarative model.
5. Rights/license permit the intended use.
6. Resource tests pass.
7. Integration tests pass in each claimed target experience.
8. Performance budgets pass on the target profile.
9. Save/migration behavior remains valid if the resource affects persistent state.
10. Failure is isolated and produces a typed finding.

## 5. Required architecture proofs

- Camera change does not mutate simulation state.
- A vehicle resource can be used in the engineering lab and at least one non-racing pilot without copying its source.
- A geometry/topology resource can be used in puzzle exploration and another pilot.
- An inventory/equipment capability can be used in survival and the office RPG where semantics match.
- An achievement subscriber can consume domain events without modifying combat or movement code.
- A world can expose multiple experience profiles without duplicating the world geometry package.
- All five pilots can open/play/save/recover locally without a network service.

## 6. Performance and experience measures

Record per target device:
- frame-time distribution (p50/p95/p99);
- input-to-visible-response latency;
- memory high-water mark;
- scene/resource load time;
- save/recovery time;
- dropped frames and simulation-step overruns;
- CPU/GPU utilization where available.

Record per experience:
- task completion and failure reasons;
- voluntary exploration and return behavior;
- control comprehension;
- accessibility friction;
- player-reported enjoyment/presence;
- whether the experience fulfills its declared promise.

Do not optimize for session duration alone. A short satisfying session is not a failure.

## 7. Acceptance

Cross-experience validation passes only when:
- every claimed compatibility pair has a reproducible test;
- no duplicated implementation is required for the same reusable resource;
- incompatible combinations fail early with an actionable reason;
- no high-severity safety or data-integrity finding remains open;
- performance and target-device evidence are attached;
- human experience review is recorded where subjective judgment is required.
