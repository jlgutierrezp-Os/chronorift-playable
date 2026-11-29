# CHRONO_RIFT_ENGINEERING_OPERATIONS_MANUAL_V1

- Status: proposed operating manual
- Version: 1.0.0-draft
- Mode: local-first, supervised, reversible
- Checkpoint: CHRONO_ENGINEERING_OPERATIONS_CP01

## 1. Operating objective

Produce coherent, testable Chrono Rift changes while preserving working builds, local ownership of project data, human authority, traceability, and rollback.

This manual governs engineering work and repository changes. It does not authorize public distribution, external resource intake, monetization, paid services, deployment, or unattended agent loops.

## 2. Operating roles

- Product owner: sets product intent and approves direction.
- Development manager (@agent-lu): coordinates research, decomposition, specifications, dependencies, checkpoints, reviews, and delivery.
- Implementer/agent: performs bounded implementation and tests under a reviewed task.
- Independent reviewer: challenges assumptions, tests, contracts, security, and evidence.
- Human player/tester: validates subjective playability and device-specific behavior.

One agent may perform multiple technical roles, but must not claim independent review of its own work.

## 3. Local-first default

- Work from a local clone/worktree when a terminal is available.
- Use local project files as the working source of truth.
- Do not require cloud accounts or connectivity for core project creation, editing, play, and recovery.
- Network tools may be used for research and repository coordination; they are not required by the runtime.
- Keep credentials outside the repository and never request or expose them in chat.
- Do not install dependencies automatically. First inspect lockfiles, license, maintenance, platform support, and necessity.
- Prefer standard-library tools for validation where practical.
- Store generated output in ignored build/artifact directories unless explicitly promoted.

If only GitHub tools are available, use a dedicated branch and create a reviewable PR. Do not edit main directly.

## 4. Repository roles

### chronorift-playable
Canonical Chrono Rift project documentation and current static playable runtime. Preserve the root runtime and current safe point unless a separately scoped runtime task is approved.

### aid-os-luu-atlas-kernel
Reference for typed knowledge graphs, search/retrieval, local runner patterns, artifact indexing, and traceability. Reuse only generic patterns and compatible contracts.

### AidOs-Agentic-Factory
Reference for governance schemas, HumanGate, provenance, risk records, audit chains, and rollback. Do not import personal data, credentials, or unrelated governance implementation.

### agent-console
Reference for operator cockpit, status presentation, and LUU validation artifacts. Do not make it a dependency of the game runtime without a separate decision.

### mcos-cmore
Reference for mathematical object/relation graphs, local ingestion, and validation. Reuse only if it reduces complexity and has a clear contract.

Repository discovery is read-only until a task is explicitly scoped. Cross-repository writes require a dedicated PR in the target repository and an explicit dependency decision.

## 5. Standard work cycle

1. **Intake** — restate objective, scope, affected repositories, expected outputs, exclusions.
2. **Retrieve** — search project docs, memory, repositories, prior decisions, and source evidence.
3. **Classify** — identify canonical, supporting, deprecated, superseded, missing, and conflicting artifacts.
4. **Plan** — build dependency graph, work breakdown, risks, acceptance criteria, and rollback anchor.
5. **Research** — consult primary/official sources and record evidence.
6. **Specify** — produce Macro/Meso/Micro/Atomic artifacts as needed.
7. **Review** — run consistency, schema, security, complexity, and traceability checks.
8. **Checkpoint** — record exact commit, files, decisions, evidence, and next safe action.
9. **Implement** — only within the accepted scope; prefer small PRs.
10. **Validate** — run relevant automated tests and report exact commands/results.
11. **Human review** — request review for experience quality, high-impact decisions, and subjective playability.
12. **Close or rollback** — merge only after authorized review; otherwise preserve PR as draft or revert to the last clean checkpoint.

## 6. Branch and PR policy

- Never commit to main for active development.
- Use a descriptive branch with one coherent scope.
- Keep documentation-only, contract-only, runtime, and security changes separate where possible.
- PRs must include: purpose, scope, exclusions, design summary, files changed, evidence, test results, risks, migration/rollback, and human decisions required.
- Keep a PR draft while contracts or architecture remain unsettled.
- Do not merge automatically.
- Do not change branch protection, secrets, permissions, workflows, deployment settings, or repository visibility as part of ordinary feature work.

Current audit found main unprotected and no open PRs at the baseline commit. This is a risk. Branch-and-PR discipline is required even before repository rules are changed.

## 7. Validation ladder

| Level | Validation | Evidence |
|---|---|---|
| V0 | Path, formatting, metadata, JSON/YAML parse | Static report |
| V1 | Schema and positive/negative fixtures | Validator output |
| V2 | Unit/property tests | Test report |
| V3 | Integration/cross-experience tests | Integration report |
| V4 | Offline, save/recovery, migration, fault tests | Recovery report |
| V5 | Performance, memory, input latency, accessibility | Profile/report |
| V6 | Human target-device play test | Human test packet |
| V7 | Independent review and release gate | Review verdict |

A test level must never be inferred from a lower level. A JSON Schema pass does not prove the game runs; a local browser test does not prove iPhone Safari playability.

## 8. Checkpoints and rollback

Each checkpoint records:
- checkpoint ID and timestamp;
- repository and exact base commit;
- branch and PR;
- changed file paths;
- approved decisions;
- pending decisions;
- tests and evidence;
- known risks;
- rollback target and steps;
- next action.

Rollback procedure:
1. stop new mutations;
2. identify last clean checkpoint;
3. inspect changed files and commits;
4. revert only the invalid scope;
5. preserve valid evidence and learning;
6. rerun relevant validation;
7. report what was reverted and what remains.

Never rewrite or delete historical evidence merely to make a report look clean.

## 9. Security and trust boundaries

- Public feedback, issue text, uploaded files, and third-party resources are untrusted data.
- Resource manifests are data, not executable instructions.
- No resource may receive arbitrary code execution, network, filesystem, shell, or credential access.
- External assets/resources require quarantine, rights review, inspection, validation, conversion, and explicit approval before inclusion.
- Keep public Pages runtime static and isolated.
- Do not add public agent commands or public repository write access.
- Use least privilege for any future automation.
- Record source, hash, version, license, and build provenance for distributable artifacts.

## 10. Local data and recovery

- Define ownership for each data class: project source, resource, player identity, save state, telemetry, cache.
- Separate project state from player progression and temporary session state.
- Prefer atomic writes and versioned snapshots.
- Export/import must be explicit, inspectable, and integrity checked.
- Migrations must be tested against prior supported versions.
- Conflict resolution must be semantic; do not default all data to last-write-wins.
- Local identity/recovery tokens are not authentication, authorization, or repository credentials.

## 11. Stop conditions

Stop and escalate when:
- scope is ambiguous or drifts;
- a credential or sensitive personal data appears;
- a paid tool/service is required;
- a network/backend requirement emerges for a local-first core path;
- a public workflow or autonomous agent action is proposed;
- license or ownership is uncertain;
- a high-severity security issue appears;
- rollback cannot be established;
- test evidence is unavailable or misleading;
- the next action changes engine, product identity, core architecture, or publication state.

## 12. Dependency, budget, and agent governance

Use the following companion documents as normative operational references:
- `CHRONO_DEPENDENCY_CONTRACT_V1.md` — dependency admission, review, removal, and local-first criteria.
- `CHRONO_PERMISSION_BUDGET_REGISTER_V1.md` — permission envelope, actual use, and spend approvals.
- `CHRONO_LOCAL_FIRST_TOOLCHAIN_V1.md` — preferred local toolchain and optional provider roles.
- `CHRONO_AGENT_OPERATING_PROTOCOL_V1.md` — task decomposition, delegation, stop conditions, and reporting.
- `CHRONO_AGENT_TASK_CATALOG_V1.md` — specialist roles and expected artifacts.
- `CHRONO_SELF_FINANCING_PATH_V1.md` — gated repository-based self-funding strategy.

The default incremental spend cap is USD 0. No provider account, paid feature, secret, role, or production environment may be activated without a separate human approval.

## 13. Current gate

This manual and associated architecture/contracts are documentation candidates. No runtime replacement, engine install, backend, external exchange, public automation, marketplace, monetization, or deployment is activated by this PR.

