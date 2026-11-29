# CHRONO_RIFT_PROJECT_EXPERIENCE_FACTORY_ARCHITECTURE_V1

- Status: architecture baseline candidate; documentary only
- Version: 1.0.0-draft
- Checkpoint: CHRONO_PROJECT_EXPERIENCE_FACTORY_CP01
- Baseline commit: 538d4c58ff7aecd146c9a79041837c265560ed68
- Runtime changes: none
- Engine selection: not made
- Approval: pending owner review

## 1. Executive architecture statement

Chrono Rift is a local-first factory for creating, composing, testing, evolving, and packaging projects, geometric universes, and playable experiences. It is not a racing game, a single game genre, or a commitment to one engine.

The factory, shared runtime, and experience portfolio are distinct product concerns:

1. **Chrono Rift Factory** creates and governs projects, worlds, experience profiles, reusable resources, and packages.
2. **Chrono Shared Core** supplies reusable geometric, simulation, presentation, interaction, persistence, and validation capabilities.
3. **Chrono Experiences** are authored products assembled from shared capabilities and modality-specific packages.
4. **Chrono Resource Registry** tracks identity, versions, dependencies, compatibility, rights, capabilities, and validation evidence.
5. **Future exchange/community services** may distribute reviewed resources, but are not required for local creation and are not activated by this architecture.

The current office-RPG/logistics-builder story and existing playable runtime remain valid project assets. They become one authored experience line within the broader architecture; this direction does not erase its story, identity, or already documented gameplay.

## 2. Normative language and status

The words MUST, MUST NOT, SHOULD, SHOULD NOT, and MAY express requirements within this document. A MUST is binding only after this baseline is approved. Draft status is not implementation authorization.

- **Established**: explicitly accepted in project history or user-provided CP01-R2.
- **Proposed**: architecture recommendation awaiting review.
- **Open**: requires evidence or a later decision.
- **Deferred**: deliberately outside the current implementation gate.

## 3. Product ontology

Do not collapse these concepts into a single taxonomy.

| Concept | Definition | Example |
|---|---|---|
| Project | Versioned container for a product line, world, experiences, resources, and release intent | A Chrono Rift project |
| Universe | Coherent setting, rules, visual identity, and connected world model | Toroidal geometric universe |
| World | Spatially addressable environment or world package | A torus region or modular workspace |
| Experience | Player-facing configuration of capabilities, content, objectives, and feedback | Toroid Explorer |
| Experience family | Motivation/experience lens; not an exclusive genre | Exploration, construction, toy/deleite |
| Mode | Rules and session structure selected for an experience | Free play, survival, campaign |
| Perspective | Presentation/camera arrangement; not a game mode | Isometric, first person |
| Capability | A reusable behavior or service with a contract | Portal traversal, inventory, camera |
| Resource | Versioned reusable data, asset, component, system, or package | Vehicle module, surface, camera profile |
| Package | Validated distributable composition of resources and experience data | A playable experience build |

An experience may combine multiple families, modes, perspectives, and capabilities. A perspective MUST NOT silently change simulation rules. A family MUST NOT be treated as an exclusive genre. A mode MUST NOT be confused with a camera profile.

## 4. Product boundaries

### 4.1 Factory

Responsibilities:
- create and initialize a project;
- select or create a universe/world;
- choose experience templates and capabilities;
- compose and configure experiences;
- manage resources, versions, dependencies, and provenance;
- validate, package, export, and recover projects.

### 4.2 Shared Core

Responsibilities:
- geometric and topological primitives;
- spatial transforms and coordinate conventions;
- motion, collision, physics adapters, and deterministic rules;
- entities/components/systems or equivalent engine-neutral domain contracts;
- event and state flow;
- camera, input, UI, audio, haptics, and accessibility adapters;
- local persistence, session recovery, diagnostics, and performance budgets.

The Shared Core MUST NOT contain genre-specific progression or narrative rules merely because one pilot uses them.

### 4.3 Experience packages

An experience package selects capabilities and provides content/configuration:
- family and mode composition;
- objectives, missions, achievements, and difficulty;
- progression and player-facing identity;
- enemy/agent profiles where applicable;
- world/region references;
- allowed perspectives and presentation profiles;
- feedback and accessibility expectations.

An experience profile is declarative. It MUST NOT contain arbitrary executable code, scripts, dynamic imports, shell commands, or unrestricted runtime permissions.

### 4.4 Resource governance

Resources are versioned and independently validated. Their origin, rights, dependencies, capability requirements, compatibility, and evidence must be inspectable before use or distribution.

## 5. Integrated architecture layers

| Layer | Responsibility | Canonical inputs/outputs |
|---|---|---|
| L0 Project Foundation | Project identity, intent, constraints, template, lifecycle | Project manifest |
| L1 Project & Experience Composer | Compose worlds, experience profiles, capabilities, and packages | Project graph and experience profile |
| L2 Experience Architecture (CP01-R2) | Motivation, modes, objectives, progression, identity, immersion, continuity | Experience profile and progression state |
| L3 Geometric World (CP01-R1) | Topology, geometry, surfaces, portals, world regions, procedural structures | World/resource manifests |
| L4 Simulation | Motion, collision, physics, combat, AI/strategy, environment rules | Simulation events and state |
| L5 Presentation & Interaction | Render adapters, cameras, controls, UI, audio, haptics, accessibility | Presentation profiles and input events |
| L6 Local Runtime & Persistence | Local execution, project data, saves, event log, recovery, diagnostics | Local project store and save snapshots |
| L7 Factory & Governance | Workshops, resource registry, validation, versioning, rollback, packaging | Validated resources and release candidates |

These are logical boundaries, not a mandate for microservices or separate processes. The initial implementation SHOULD remain a small local application with explicit module boundaries. Process/network separation requires measured need.

## 6. CP01-R2 experience model

Preserve the original curated CP01-R2 distinctions.

### 6.1 Eight experience families

1. Free play / Toy / Deleite
2. Endless arcade / Survival
3. Route / Puzzle / Resolution
4. Exploration / Adventure / Mystery
5. Construction / Management / Engineering
6. Combat / Tactics / Competition
7. Narrative / Role / Identity
8. Idle / Automation / Observation

These are non-exclusive families. They are not eight independent engines.

### 6.2 Initial mode catalogue

- FREE_PLAY
- ENDLESS
- ROUTE
- PUZZLE
- EXPLORATION
- SURVIVAL
- CAMPAIGN
- CHALLENGE
- SANDBOX
- AUTOMATION

Additional modes may be added through versioned profile values and validated capability combinations.

### 6.3 Perspective catalogue

- TOP_DOWN
- ISOMETRIC
- THIRD_PERSON
- FIRST_PERSON
- FREE_CAMERA
- DYNAMIC_HYBRID

Camera Manager is independent of mode and simulation. Each experience declares allowed/default perspectives; the camera adapter changes presentation only unless an explicit, separately validated mechanic says otherwise.

### 6.4 Motivation and continuity

The experience system SHOULD support autonomy, competence, relatedness, discovery, creativity, mastery, competition, cooperation, immersion, and continuity without assuming every player seeks the same reward.

Continuity is voluntary. No progress system may require daily attendance, impose avoidable loss for absence, or make a non-expiring objective appear mandatory.

### 6.5 Progression

Support independent dimensions where relevant:
- skill/mastery;
- experience/levels;
- equipment/items;
- narrative;
- social/relationship;
- exploration/discovery;
- knowledge;
- identity/personality;
- creation/engineering.

Five horizons:
1. immediate session resources/discoveries;
2. session objectives;
3. character/unit/equipment development;
4. world/region/story/mode access;
5. mastery, legacy, records, and personal creations.

Global identity and global achievements are the recommended shared layer. Experience-specific sessions, consumables, and progression remain scoped to each experience by default. Cross-experience transfer requires explicit compatibility and balance rules.

## 7. Project creation lifecycle

1. Capture project intent, audience, platform, constraints, and quality goals.
2. Create a local project manifest and immutable project identifier.
3. Select or define a universe/world; do not assume a racing or toroidal world.
4. Select experience families and one or more modes.
5. Select perspectives and interaction profiles independently.
6. Compose capabilities from the registry.
7. Resolve resource dependencies and compatibility.
8. Validate project graph, contracts, rights, safety, and performance budget.
9. Generate a runnable local prototype.
10. Run functional, experience, accessibility, performance, and recovery checks.
11. Save a versioned checkpoint.
12. Package/export only after the release gate.

Every step must be resumable from local project state. A failed validation returns actionable findings and does not silently mutate canonical resources.

## 8. Reuse and cross-experience validation

A resource is reusable only when:
- its contract is engine/runtime independent where intended;
- its dependencies and required capabilities are declared;
- units, coordinate frames, event semantics, and state transitions are explicit;
- version and compatibility ranges are satisfied;
- rights permit the intended use;
- resource-specific tests pass;
- integration tests pass in the target experience.

Examples of bidirectional reuse:
- vehicle dynamics in racing, exploration, transport puzzles, or combat;
- inventory and equipment in RPG, survival, construction, or adventure;
- geometry/topology in route puzzles, world generation, vehicle assembly, or portals;
- camera profiles in several modalities if their input and clipping requirements match.

Do not promise universal portability. Compatibility is proven per target profile.

## 9. Local-first architecture requirements

- Project creation, editing, play, validation, and recovery MUST work without a network connection for supported local workflows.
- Local project files are the primary working source of truth.
- Remote services are optional adapters, not prerequisites for core workflows.
- The local data model MUST be versioned and migratable.
- Export/import MUST use explicit manifests and integrity checks.
- Sync, collaboration, accounts, public exchange, and marketplace are deferred capabilities.
- Conflict resolution MUST be domain-aware. Last-write-wins is not acceptable for arbitrary project graphs, resource manifests, or authored content.
- Local persistence MUST have atomic-write/backup or equivalent recovery semantics.
- User secrets and credentials MUST NOT be embedded in project packages or Git.

Browser storage is an implementation candidate, not an architectural guarantee. Storage quotas, eviction, browser support, and user-mediated export/recovery must be measured on target devices.

## 10. Current implementation boundary

The existing public runtime is a static HTML/CSS/JavaScript/iPhone test surface. Preserve it as a safe point and experimental delivery adapter. It is not yet the full factory architecture.

Do not:
- replace app.js as part of this documentation baseline;
- add a backend or network requirement;
- install an engine or dependencies without a separate implementation decision;
- add public code execution or untrusted plug-ins;
- activate public resource intake, community publication, marketplace, or monetization;
- claim human playability without target-device confirmation.

## 11. Pilot portfolio

Use these pilots as architectural validation cases, not as the only product categories:

| Pilot | Primary architecture pressure |
|---|---|
| Toroid Free Play | responsive movement, camera, toy/deleite, no mandatory goals |
| Toroid Survival | simulation, combat, adaptive challenge, equipment progression |
| Toroid Puzzle Explorer | topology, portals, knowledge, route objectives |
| Geometric Backrooms | first-person camera, atmosphere, environmental narrative |
| Vehicle Engineering Lab | workshop composition, declarative modules, measurable vehicle tests |

The existing office RPG/logistics-builder narrative remains a separate authored experience line and must be represented in the product portfolio rather than overwritten by these pilots.

## 12. Quality attributes and gates

Evaluate at minimum:
- functional suitability;
- performance efficiency;
- compatibility/interoperability;
- usability/accessibility;
- reliability/recoverability;
- security;
- maintainability/modifiability;
- portability;
- player experience quality.

Gate order:
1. contract validity;
2. deterministic unit tests where applicable;
3. integration and cross-experience tests;
4. local-first/offline and recovery tests;
5. target-device performance and input tests;
6. human experience review;
7. packaging/release review.

## 13. Open decisions (not selected by this document)

- engine/runtime selection;
- browser-first versus native packaging balance;
- local storage implementation per platform;
- event persistence format and retention;
- geometry/physics adapter selection;
- multiplayer/network architecture;
- creator exchange and marketplace;
- account and cross-device synchronization;
- monetization and payout model.

Each requires a decision record with evidence, alternatives, cost, reversibility, and validation plan.

## 14. References

- ISO/IEC/IEEE 42010:2022, architecture description: https://www.iso.org/standard/74393.html
- ISO/IEC/IEEE 12207:2026, software life-cycle processes: https://www.iso.org/standard/90219.html
- ISO/IEC/IEEE 29148:2018, requirements engineering (current edition at research date): https://www.iso.org/standard/72089.html
- ISO/IEC 25010:2023, product quality model: https://www.iso.org/standard/78176.html
- JSON Schema Draft 2020-12: https://json-schema.org/draft/2020-12
- Android offline-first architecture guidance (principles reference): https://developer.android.com/topic/architecture/data-layer/offline-first
- Khronos glTF 2.0 (runtime asset interchange): https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html
- NIST SP 800-218 SSDF: https://csrc.nist.gov/pubs/sp/800/218/final

Research snapshot: 2026-11-29.
