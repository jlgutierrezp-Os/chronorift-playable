# CHRONO_RIFT_FACTORY_DOCUMENTATION_INDEX_V1

- Status: initial documentation index
- Version: 1.0.0-draft
- Checkpoint: CHRONO_PROJECT_EXPERIENCE_FACTORY_CP01

## Purpose

Provide one entry point to the current architecture, contracts, methods, operations, evidence, and decision records for the Chrono Rift Project & Experience Factory.

## Canonical documents in this work package

| Area | Artifact | Level | Status |
|---|---|---|---|
| Architecture | [Geometry, Topology & Portal Contract](architecture/CHRONO_GEOMETRY_TOPOLOGY_PORTAL_CONTRACT_V1.md) | Micro | Candidate |
| Architecture | [Simulation Time & Physics Contract](architecture/CHRONO_SIMULATION_TIME_AND_PHYSICS_CONTRACT_V1.md) | Micro | Candidate |
| Architecture | [Input, Camera & Accessibility Contract](architecture/CHRONO_INPUT_CAMERA_ACCESSIBILITY_CONTRACT_V1.md) | Micro | Candidate |
| Architecture | [Player Identity & Progression Contract](architecture/CHRONO_PLAYER_IDENTITY_PROGRESSION_CONTRACT_V1.md) | Micro | Candidate |
| Architecture | [Resource Compatibility & Validation Spec](architecture/CHRONO_RESOURCE_COMPATIBILITY_VALIDATION_SPEC_V1.md) | Micro | Candidate |
| Architecture | [Project & Experience Factory Architecture](architecture/CHRONO_RIFT_PROJECT_EXPERIENCE_FACTORY_ARCHITECTURE_V1.md) | Macro | Candidate |
| Architecture | [Subsystem Boundaries & Event Contract](architecture/CHRONO_SUBSYSTEM_BOUNDARIES_AND_EVENT_CONTRACT_V1.md) | Meso | Candidate |
| Architecture | [Local-first Data & Recovery Contract](architecture/CHRONO_LOCAL_FIRST_DATA_AND_RECOVERY_CONTRACT_V1.md) | Meso/Micro | Candidate |
| Architecture | [Project Lifecycle State Machine](architecture/CHRONO_PROJECT_LIFECYCLE_STATE_MACHINE_V1.md) | Meso | Candidate |
| Validation | [Cross-Experience Conformance Matrix](validation/CHRONO_CROSS_EXPERIENCE_CONFORMANCE_MATRIX_V1.md) | Meso/Micro | Candidate |
| Contract | [Dependency Contract Schema](contracts/CHRONO_DEPENDENCY_CONTRACT_V1.schema.json) | Atomic | Draft |
| Contract | [Torus Surface Schema](contracts/CHRONO_TORUS_SURFACE_V1.schema.json) | Atomic | Draft |
| Contract | [Portal Pair Schema](contracts/CHRONO_PORTAL_PAIR_V1.schema.json) | Atomic | Draft |
| Contract | [Simulation Profile Schema](contracts/CHRONO_SIMULATION_PROFILE_V1.schema.json) | Atomic | Draft |
| Contract | [Camera Profile Schema](contracts/CHRONO_CAMERA_PROFILE_V1.schema.json) | Atomic | Draft |
| Contract | [Input Profile Schema](contracts/CHRONO_INPUT_PROFILE_V1.schema.json) | Atomic | Draft |
| Contract | [Progression Profile Schema](contracts/CHRONO_PROGRESSION_PROFILE_V1.schema.json) | Atomic | Draft |
| Contract | [Project Manifest Schema](contracts/CHRONO_PROJECT_MANIFEST_V1.schema.json) | Atomic | Draft |
| Contract | [Experience Profile Schema](contracts/CHRONO_EXPERIENCE_PROFILE_V1.schema.json) | Atomic | Draft |
| Contract | [Resource Manifest Schema](contracts/CHRONO_RESOURCE_MANIFEST_V1.schema.json) | Atomic | Draft |
| Contract | [Enemy Destroyed Payload Schema](contracts/CHRONO_ENEMY_DESTROYED_PAYLOAD_V1.schema.json) | Atomic | Draft |
| Contract | [Domain Event Schema](contracts/CHRONO_DOMAIN_EVENT_V1.schema.json) | Atomic | Draft |
| Method | [Specification Method](methods/CHRONO_RIFT_SPECIFICATION_METHOD_V1.md) | All | Candidate |
| Operations | [Engineering Operations Manual](operations/CHRONO_RIFT_ENGINEERING_OPERATIONS_MANUAL_V1.md) | Operational | Candidate |
| Operations | [Dependency Contract](operations/CHRONO_DEPENDENCY_CONTRACT_V1.md) | Governance | Draft |
| Operations | [Permission & Budget Register](operations/CHRONO_PERMISSION_BUDGET_REGISTER_V1.md) | Governance | Draft |
| Operations | [Local-first Toolchain](operations/CHRONO_LOCAL_FIRST_TOOLCHAIN_V1.md) | Operational | Candidate |
| Operations | [Agent Operating Protocol](operations/CHRONO_AGENT_OPERATING_PROTOCOL_V1.md) | Operational | Candidate |
| Operations | [Agent Task Catalog](operations/CHRONO_AGENT_TASK_CATALOG_V1.md) | Operational | Candidate |
| Operations | [Self-financing Path](operations/CHRONO_SELF_FINANCING_PATH_V1.md) | Governance | Candidate |
| Research | [Research Evidence Register](research/CHRONO_RIFT_RESEARCH_EVIDENCE_REGISTER_V1.md) | Evidence | Living |
| Decisions | [Decision Log](decisions/CHRONO_RIFT_DECISION_LOG_V1.md) | Governance | Living |

## Examples

- [Toroid portfolio project manifest](examples/CHRONO_PROJECT_EXAMPLE_TOROID_PORTFOLIO_V1.json)
- [Toroid Free Play profile](examples/CHRONO_EXPERIENCE_PROFILE_TOROID_FREE_PLAY_V1.json)
- [Toroid Survival profile](examples/CHRONO_EXPERIENCE_PROFILE_TOROID_SURVIVAL_V1.json)
- [Toroid Puzzle Explorer profile](examples/CHRONO_EXPERIENCE_PROFILE_TOROID_PUZZLE_EXPLORER_V1.json)
- [Geometric Backrooms profile](examples/CHRONO_EXPERIENCE_PROFILE_GEOMETRIC_BACKROOMS_V1.json)
- [Vehicle Engineering Lab profile](examples/CHRONO_EXPERIENCE_PROFILE_VEHICLE_ENGINEERING_LAB_V1.json)
- [Toroidal surface resource manifest](examples/CHRONO_RESOURCE_MANIFEST_TORUS_SURFACE_V1.json)
- [Enemy destroyed domain event](examples/CHRONO_DOMAIN_EVENT_ENEMY_DESTROYED_V1.json)
- [Torus surface example](examples/CHRONO_TORUS_SURFACE_EXAMPLE_V1.json)
- [Portal pair example](examples/CHRONO_PORTAL_PAIR_EXAMPLE_V1.json)
- [Simulation profile example](examples/CHRONO_SIMULATION_PROFILE_EXAMPLE_V1.json)
- [Camera profile example](examples/CHRONO_CAMERA_PROFILE_EXAMPLE_V1.json)
- [Input profile example](examples/CHRONO_INPUT_PROFILE_EXAMPLE_V1.json)
- [Progression profile example](examples/CHRONO_PROGRESSION_PROFILE_EXAMPLE_V1.json)
- [Dependency register example](examples/CHRONO_DEPENDENCY_REGISTER_EXAMPLE_V1.json)

## Agent configuration

- Repository baseline: [AGENTS.md](../AGENTS.md)
- [Copilot repository instructions](../.github/copilot-instructions.md)
- [Development Manager agent](../.github/agents/chrono-development-manager.agent.md)
- [Architecture agent](../.github/agents/chrono-architecture.agent.md)
- [Local-first agent](../.github/agents/chrono-local-first.agent.md)
- [Contract QA agent](../.github/agents/chrono-contract-qa.agent.md)
- [Security & Cost agent](../.github/agents/chrono-security-cost.agent.md)
- Reusable task prompts: [plan work](../.github/prompts/plan-work-package.prompt.md), [review dependency](../.github/prompts/review-dependency.prompt.md), [review PR](../.github/prompts/review-pull-request.prompt.md)

## Existing project sources preserved

This work package supplements, rather than replaces:
- `docs/CHRONORIFT_SERIOUS_DEVELOPMENT_PROGRAM_V1.md`
- `docs/CHRONORIFT_STORY_BIBLE_UIX_VISUAL_MICROGAMES_V1.md`
- `docs/CHRONORIFT_GAME_DESCRIPTION_CHAPTERS_STAGES_BADGES_V1.md`
- `docs/CHRONORIFT_CUBICLE_CORE_SPEC_V1.md`
- `docs/CHRONORIFT_WORKSPACE_20x20x20_CONTRACT_V1.md`
- `docs/PHASE_1_LOCAL_ONLY_BUILD_PLAN_V1.md`
- `ROADMAP_BATCHES.md`

## Validation status

- JSON syntax parsing: performed on all 25 schema/example JSON files in this work package.
- Lightweight structural/constraint checks: performed across project, experience, resource, event, torus, portal, simulation, camera, input, and progression examples; selected cross-reference and semantic checks also passed.
- Full JSON Schema Draft 2020-12 meta-schema validation: pending a local validator/toolchain decision.
- Runtime, integration, browser, and iPhone tests: not performed by this documentation-only work package.
- Human playability: not claimed.

## Next specification increments

1. Complete world manifest and coordinate-frame schemas, including cross-frame conformance fixtures.
2. Define remaining capability-specific input/output schemas and event payload schemas.
3. Define local save/snapshot and migration schemas and recovery fixtures.
4. Expand geometry, portal, physics, and simulation invariants into executable conformance tests.
5. Define target-device performance, accessibility, and UX acceptance profiles.
6. Build a comparative runtime vertical slice only after architecture review.
