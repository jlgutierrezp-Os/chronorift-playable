# CHRONO_RIFT_DECISION_LOG_V1

- Status: living decision register
- Version: 1.0.0-draft
- Checkpoint: CHRONO_PROJECT_EXPERIENCE_FACTORY_CP01

## 1. Accepted project direction (historical/user-approved)

| ID | Decision | Status | Boundary |
|---|---|---|---|
| CR-DIR-001 | Chrono Rift is a factory for multiple projects, universes, and composable game experiences; racing is one modality, not the product definition | ACCEPTED | Product direction |
| CR-DIR-002 | CP01-R2 is a central product layer: motivation, experience families, modes, perspectives, progression, identity, immersion, continuity, and experience metrics | ACCEPTED | Preserve original curated list |
| CR-DIR-003 | Reuse is bidirectional across experiences when contracts and compatibility tests pass | ACCEPTED | No universal compatibility assumption |
| CR-DIR-004 | Local-first is the default operating and product architecture | ACCEPTED | Network features optional and separately gated |
| CR-DIR-005 | Macro/Meso/Micro/Atomic specifications, operations manuals, and methods are required before broad implementation | ACCEPTED | Incremental, domain-by-domain depth |
| CR-DIR-006 | Work may use relevant connected repositories/tools and produce reviewable PRs | ACCEPTED | Branch/PR; no silent merge |
| CR-DIR-007 | Global identity and achievements with experience-local progress/resources is the recommended hybrid model | PROPOSED | Final data-sharing contract requires validation |

## 2. Existing project constraints to preserve

- Current public playable repository remains a static, isolated runtime.
- Do not replace the root runtime as part of the architecture/documentation checkpoint.
- Human playability remains unconfirmed until the target-device human test passes.
- Existing office RPG/logistics-builder narrative and prior specifications remain valid assets.
- Public player feedback is untrusted input and never authorizes repository writes.
- Resource exchange, executable extensions, public automation, marketplace, monetization, and deployment remain deferred.

## 3. Proposed architecture decisions (not yet accepted)

| ID | Proposal | Rationale | Required evidence |
|---|---|---|---|
| CR-ADR-001 | One local-first factory with explicit project, world, experience, capability, and resource boundaries | Prevent genre-specific monolith | Cross-experience composition test |
| CR-ADR-002 | Experience profiles are declarative and cannot run arbitrary code | Safety and reproducibility | Schema, validator, negative fixtures |
| CR-ADR-003 | Shared Core is logical modularity, not microservices | Lower operational complexity | Dependency and performance evidence |
| CR-ADR-004 | Engine selection remains open pending comparative vertical slice | Avoid premature lock-in | Same-workload platform/device benchmark |
| CR-ADR-005 | Local project data remains source of truth; remote sync is optional | Local-first ownership | Offline, export, migration, conflict tests |
| CR-ADR-006 | Camera profiles are independent from simulation rules | View changes should not mutate gameplay | Camera/simulation invariance tests |
| CR-ADR-007 | Cross-experience resource compatibility is evidence-based | Prevent false portability claims | Conformance fixtures across pilot experiences |

## 4. Governance and tooling decisions (2026-11-29)

| ID | Decision | Status | Boundary |
|---|---|---|---|
| CR-GOV-001 | Local-first remains mandatory; cloud services are optional adapters, not core dependencies | ACCEPTED | Offline core and local ownership |
| CR-GOV-002 | GitHub is the coordination/source-control hub; all development changes use branches and PRs | ACCEPTED | No automatic merge |
| CR-GOV-003 | Default incremental spend authorization is USD 0; any non-zero spend needs explicit numeric approval | ACCEPTED | No billing changes |
| CR-GOV-004 | Dependency, permission, data-flow, and budget ledgers are required for every dependency | ACCEPTED | Re-evaluate on material change |
| CR-GOV-005 | Agent profiles and repository instructions may be prepared in Markdown; activation depends on the user's agent client/plan | ACCEPTED | No assumed agent availability |
| CR-GOV-006 | Vercel, Cloudflare, and Canva are optional and are not dependencies for the current local-first foundation | ACCEPTED | No provisioning in this checkpoint |
| CR-GOV-007 | Self-financing/marketplace activity remains gated by legal, operational, moderation, rights, and owner approval | ACCEPTED | No charging or payouts in current phase |
| CR-GOV-008 | Evaluate repository-based self-financing; GitHub Sponsors is the first low-complexity candidate, subject to open-source rights and eligibility | ACCEPTED | Strategy only; no FUNDING.yml, sponsor profile, or payment activation without human approval |

## 5. Open decisions

- Runtime/engine and native/web strategy.
- Local persistence and save format per platform.
- Event log/replay architecture.
- Geometry, topology, physics, and collision implementation boundaries.
- Global identity and achievements exact scope.
- Resource package and asset interchange formats.
- Input, camera, accessibility, audio, and haptic adapters.
- Multiplayer, sync, community, exchange, and marketplace.
- Commercial licensing, creator credits, payouts, and monetization.

## 6. Decision rules

- Accepted historical decisions are not silently overwritten.
- A proposal becomes accepted only through explicit owner approval.
- New evidence may supersede a decision only through a new ADR.
- Each ADR records alternatives, trade-offs, reversibility, and verification plan.
- An implementation PR cannot turn an open proposal into an accepted decision by implication.
