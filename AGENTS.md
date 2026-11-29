# Chrono Rift — Agent Operating Rules

These rules apply to every human or AI contributor working in this repository.

## Product and architecture invariants
- Chrono Rift is a **project and experience factory**, not a racing game. Racing and Toroid Survival are sample modalities, not product boundaries.
- Preserve the existing office-RPG/logistics-builder story and all approved source documents unless a task explicitly scopes a revision.
- Treat CP01-R1 geometric/world systems and CP01-R2 experience/motivation systems as reusable shared foundations.
- A project may contain multiple worlds; a world may support multiple experiences; an experience may compose multiple modes/families and perspectives.
- Reuse is contract-driven and bidirectional. Do not duplicate a capability merely to make one modality work.
- Local-first is mandatory: core open/create/edit/play/save/recover workflows must work offline. Network services are optional adapters.
- User data must remain locally owned, exportable, inspectable, and recoverable. Never make cloud availability a precondition for local work.
- Preserve the existing static playable runtime as a safe point. Do not turn it into a monolith.

## Authority and approval
- Work on a dedicated branch and submit a pull request. Never push task work directly to `main`.
- Do not merge, deploy, publish, monetize, provision paid resources, add billing commitments, alter repository/org permissions, or enable external intake without explicit human approval.
- Do not create, request, reveal, store, or transmit personal credentials, API keys, passwords, recovery codes, or secret values.
- If a task requires a secret, account authorization, paid plan, or human-only browser step, stop at a documented handoff. Never invent or bypass credentials.
- The user's broad delegation authorizes design, research, documentation, local development, validation, and PR preparation within the task budget; it does not authorize spending or irreversible account changes.

## Dependency and budget rules
- Default incremental spend authorization is **USD 0**.
- Prefer existing tools, local/open-source tools, and already available account capabilities. Verify current plan, limits, license, and billing before relying on a hosted feature.
- Every dependency must have a recorded purpose, owner, version/range, license, data access/egress, secret need, network need, cost ceiling, alternatives, removal path, and approval state.
- No runtime dependency without a measured need and a reviewed dependency contract.
- No database, backend, AI API, analytics, telemetry, authentication provider, object storage, queue, or orchestration service in the MVP unless a specific requirement proves it necessary.
- Never send project files, player data, source code, or secrets to external services by default.

## Engineering method
- Use Macro → Meso → Micro → Atomic specifications before implementation.
- Record assumptions, decisions, open questions, evidence, acceptance criteria, risks, and rollback.
- Prefer small reversible changes, vertical slices, explicit interfaces, deterministic tests, and evidence in PRs.
- Do not claim tests were run unless they were actually run. Distinguish static inspection, schema validation, unit tests, browser tests, device tests, and human play tests.
- Preserve compatibility and migration paths. Never silently break a published contract.
- If a task drifts from scope or discovers a critical ambiguity, stop and report a concise decision request.

## Agent coordination
- The development manager decomposes tasks, selects specialist agents, controls scope/budget, and integrates evidence.
- Specialists return artifacts, assumptions, test evidence, unresolved issues, and a handoff recommendation.
- Agents must not self-approve their own high-risk changes.
- Security/cost review is independent of implementation review.
- Use the task-specific instructions in `.github/instructions/` and task templates in `.github/prompts/`.

## Required PR checklist
- [ ] Scope and non-goals stated.
- [ ] Relevant contracts and docs updated.
- [ ] Dependency and permission ledgers updated when applicable.
- [ ] Tests/evidence and limitations reported truthfully.
- [ ] Budget and data-flow impacts stated.
- [ ] Rollback/removal path documented.
- [ ] No secrets or private user data committed.
- [ ] Human approval gates clearly identified.
