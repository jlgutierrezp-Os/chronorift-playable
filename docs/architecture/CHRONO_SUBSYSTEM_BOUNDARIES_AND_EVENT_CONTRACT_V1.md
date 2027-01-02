# CHRONO_SUBSYSTEM_BOUNDARIES_AND_EVENT_CONTRACT_V1

- Status: meso-level design candidate
- Version: 1.0.0-draft
- Checkpoint: CHRONO_SUBSYSTEM_BOUNDARIES_CP01

## 1. Boundary rules

1. Project/Factory services compose resources; runtime systems execute validated capabilities.
2. Experience systems select and parameterize registered capabilities; they do not own geometry or physics primitives.
3. World and simulation systems emit domain events; mission, achievement, progression, history, and UI systems subscribe without being called directly by combat/movement systems.
4. Presentation systems consume state/events; camera changes do not mutate simulation state.
5. Persistence records versioned domain state and event/snapshot data; it does not become the owner of gameplay rules.
6. Cross-subsystem calls must follow declared interfaces. No hidden global state or direct file access across module boundaries.
7. Circular dependencies are prohibited unless a reviewed adapter boundary demonstrably breaks the cycle.

## 2. Subsystem responsibility matrix

| Subsystem | Owns | Inputs | Outputs/events | Must not own |
|---|---|---|---|---|
| Project Foundation | Project identity, intent, lifecycle | User choices, templates | ProjectCreated, ProjectConfigured | Runtime simulation |
| Project Composer | Project graph and composition | Manifests, selected capabilities | CompositionResolved, DependencyConflict | Arbitrary code execution |
| Experience Composer | Experience profiles and capability selection | Families, modes, objectives, profiles | ExperienceComposed, ExperienceValidationRequested | Physics implementation |
| Resource Registry | Resource metadata, versions, rights, dependencies | Resource manifests and evidence | ResourceRegistered, ResourceDeprecated | Executing resource code |
| World/Topology | World graph, surfaces, portals, coordinate frames | World manifest, geometry resources | RegionEntered, PortalActivated | Player progression |
| Geometry | Shapes, transforms, surfaces, mesh/primitive data | Geometry contracts | GeometryResolved, GeometryInvalid | Mode-specific objectives |
| Simulation | Motion, collision, physics, combat, environment | Inputs, world state, capability config | CollisionOccurred, DamageApplied, EntityMoved | UI, achievements |
| Input Manager | Device input normalization and calibration | Touch, keyboard, controller, native input | InputAction | Gameplay reward rules |
| Camera Manager | Camera state and allowed perspectives | Camera profile, target transforms | PerspectiveChanged | World physics |
| Presentation | Render/audio/visual feedback adapters | World state and feedback events | PresentationFault | Canonical game state |
| Objective/Mission | Objective graph and completion state | Domain events | ObjectiveProgressed, MissionCompleted | Combat mechanics |
| Achievement | Achievement predicates and awards | Domain events, player profile | AchievementUnlocked | Event source behavior |
| Progression | Experience-specific progression and unlocks | Validated progress events | ProgressionChanged, UnlockGranted | Arbitrary resource modification |
| Identity | Global identity metadata and global achievements | Explicit player profile updates | IdentityUpdated | Authentication unless separately designed |
| Equipment | Equipment configuration and modifiers | Resource refs, compatibility rules | EquipmentChanged, ModifierApplied | Editing resource definitions |
| Session/Save | Session checkpoints and recovery | State snapshots, event log | SessionSaved, SessionRecovered | Network sync by default |
| Validation | Contract, compatibility, quality and safety checks | Manifests, resources, builds | ValidationPassed/Failed | Silently mutating source data |
| Packaging | Reproducible package assembly | Frozen project graph and evidence | PackageCreated | Public publication |

## 3. Event envelope

All cross-subsystem domain events SHOULD use a versioned envelope equivalent to:

```json
{
  "event_id": "evt_<stable-unique-id>",
  "event_type": "ENTITY_MOVED",
  "event_schema_version": "1.0.0",
  "project_id": "crp_example",
  "experience_id": "toroid_explorer",
  "source_subsystem": "simulation.motion",
  "subject_id": "entity_player",
  "occurred_at": "2026-11-29T12:00:00Z",
  "simulation_tick": 120,
  "correlation_id": "corr_<stable-id>",
  "causation_id": "evt_<parent-id>",
  "payload": {
    "position": [0.0, 1.0, 0.0],
    "coordinate_frame": "world.local.v1",
    "units": "meter"
  }
}
```

This is an illustrative shape, not yet a normative event schema. Exact time source, deterministic ordering, replay semantics, and canonical serialization remain open atomic decisions.

## 4. Event ownership and examples

- `ENTITY_MOVED`: emitted by movement/simulation; consumed by telemetry, discovery, objectives, and presentation as needed.
- `COLLISION_OCCURRED`: emitted by collision; consumed by damage, feedback, objectives, and player history.
- `ENEMY_DESTROYED`: emitted by combat; consumed by mission, achievement, progression, and history.
- `REGION_DISCOVERED`: emitted by world/discovery; consumed by map, narrative, achievement, and global discovery records.
- `PUZZLE_SOLVED`: emitted by puzzle capability; consumed by mission, progression, and story flags.
- `EQUIPMENT_CHANGED`: emitted by equipment; consumed by simulation adapter, UI, and history after compatibility validation.
- `PERSPECTIVE_CHANGED`: emitted by Camera Manager; presentation-only, not a simulation event.
- `PROJECT_CHECKPOINT_SAVED`: emitted by persistence; consumed by recovery/reporting.

Consumers must be idempotent for duplicate event delivery where event replay or retries are supported. Event handlers must declare whether ordering is required.

## 5. Dependency direction

Preferred dependency direction:

Project Foundation
  -> Project Composer
  -> Experience Composer
  -> Registries / Validation
  -> Runtime capability composition
  -> World + Simulation + Presentation
  -> Session persistence / diagnostics

Experience systems may depend on declared capability interfaces. Core simulation MUST NOT depend on an individual experience, story chapter, achievement catalog, or marketplace.

## 6. State ownership

- Project manifests own project composition metadata.
- World packages own world topology and geometry references.
- Resource manifests own resource metadata and compatibility declarations.
- Experience profiles own mode/family/objective/progression selection.
- Runtime systems own ephemeral simulation state.
- Save/session layer owns serialized recovery snapshots.
- Player profile owns global identity and approved global achievements.
- Each experience save owns experience-specific progression and inventory by default.

## 7. Failure contract

Each subsystem must return typed failures with:
- stable error code;
- subsystem and operation;
- affected object/resource;
- retryable boolean;
- safe recovery action;
- evidence/correlation reference.

No subsystem may silently drop a required capability and continue as if composition succeeded.

## 8. Required tests

- event schema validation;
- unknown event handling;
- duplicate event/idempotency behavior;
- event ordering where specified;
- camera changes preserve simulation state;
- mission/achievement subscribers do not couple into combat;
- invalid dependencies fail composition;
- resource incompatibility blocks activation;
- recovery snapshot restores equivalent state;
- cross-experience composition uses the same declared contracts.
