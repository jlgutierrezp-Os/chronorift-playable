# Chrono Rift repository instructions

Chrono Rift is a **local-first project and experience factory** for multiple game projects, worlds, and composable experiences. It is not defined by racing, Toroid Survival, or any single pilot.

- Preserve prior project material and the office-RPG/logistics-builder story.
- Treat CP01-R1 (geometry/world) and CP01-R2 (experience/motivation) as first-class reusable architecture.
- Keep project, world, experience, mode/family, perspective, runtime, factory, and resource registry as distinct concepts with explicit contracts.
- Offline open/create/edit/play/save/recover is mandatory for core workflows.
- Cloud services, AI, telemetry, identity providers, databases, and marketplaces are optional and must never become hidden prerequisites.
- Default incremental spend cap: USD 0. Any paid dependency, plan upgrade, usage-based service, or billing change requires human approval.
- Work in branches and PRs. Never merge or deploy without explicit approval.
- Do not add dependencies or workflows just for convenience. Justify each by measurable value and maintenance cost.
- Never expose or commit secrets. Stop and request human completion for keys, passwords, or account-only authorization.
- Keep the existing static runtime as a safe point; no monolithic rewrite.
- Use Macro/Meso/Micro/Atomic specs, versioned contracts, tests, evidence, decision logs, and rollback.
- Be precise about what was inspected, changed, validated, and not tested.

For detailed rules see `AGENTS.md`, `docs/operations/CHRONO_DEPENDENCY_CONTRACT_V1.md`, `docs/operations/CHRONO_PERMISSION_BUDGET_REGISTER_V1.md`, and the scoped instructions under `.github/instructions/`.
