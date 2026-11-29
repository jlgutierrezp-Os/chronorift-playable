# CHRONO_RIFT_LOCAL_FIRST_TOOLCHAIN_V1

- Status: recommended toolchain / no runtime activation
- Target: low-cost, local-first development across multiple projects and experiences
- Incremental spend cap: USD 0

## 1. Core workflow

Human request → GitHub issue/task → branch → local work → deterministic checks → specialist review → draft PR → human review → explicit merge authorization.

The local project remains usable without GitHub, Vercel, Cloudflare, Canva, or an AI agent.

## 2. Recommended baseline

| Concern | First choice | Why | Admission state |
|---|---|---|---|
| Source and review | Git + GitHub | Existing repo and PR workflow | Existing capability |
| Agent guidance | AGENTS.md + Copilot instructions + scoped instruction files | Portable, repository-visible rules | Documentation only |
| Specialist agents | GitHub Copilot custom agent profiles where supported | Task separation and repeatable expertise | Profiles proposed; availability depends on plan/client |
| Task prompts | Markdown prompt files | Repeatable planning/review tasks | Documentation only |
| Contracts | JSON Schema Draft 2020-12 | Portable, tool-neutral manifests | Existing direction |
| Local validation | Browser/platform-native tools and a locally run validator selected later | Avoid cloud dependency | No package installed |
| Local application data | Browser/platform-native local persistence, with explicit export/import | Offline and user ownership | Specification required |
| 3D interchange | glTF/GLB where appropriate | Open asset interchange | Existing candidate |
| Research | Official docs, standards, peer-reviewed papers | Traceable decisions | Existing capability |
| Visual communication | Markdown/diagrams first; Canva only when a visual deliverable adds value | Avoid unnecessary credits and tool lock-in | Optional |

## 3. Provider roles — when they become useful

### GitHub
Use for repository history, branches, issues, pull requests, code review, release evidence, and agent instructions. Do not store secrets in repository files or issue/PR comments. Do not enable workflows merely to automate a task unless the workflow itself is reviewed.

### Vercel
Do not provision for the current static/local-first foundation. Consider only when a specific preview or frontend hosting requirement cannot be served adequately by the existing GitHub Pages/runtime path. First inspect project linkage, plan, usage, build limits, and billing. No environment variables, deployment, integration install, or paid resource without approval.

### Cloudflare
Do not introduce Workers, D1, KV, R2, Durable Objects, AI, or analytics into the core local-first path. Consider static delivery or a narrow optional adapter only when measured scale/security requirements justify it. Wrangler local simulation is not a hardened sandbox for untrusted code; never use it to run untrusted user resources. Remote bindings and remote development require explicit data-flow and cost review.

### Canva
Optional for diagrams, pitch materials, onboarding, or public-facing visual documentation. Not part of the software build chain. Do not generate paid assets or consume paid credits without approval. Source-of-truth specifications remain in Markdown/JSON in Git.

## 4. Local-first storage requirements

- The device/local workspace is authoritative for active project data.
- Every project has a versioned, portable manifest and export package.
- Save writes must be atomic or recoverable; snapshots and migrations are versioned.
- Handle browser quota, eviction, private mode, app interruption, corruption, and user-controlled deletion.
- A user can export and re-import without a server.
- Sync, backup, and collaboration are opt-in adapters; conflicts are visible and recoverable.
- No login is required for local play, creation, or recovery.

## 5. Dependency adoption order

1. Existing browser/runtime APIs.
2. Existing repository code.
3. Small, maintained, permissively licensed local library if it measurably reduces risk/complexity.
4. Optional hosted service adapter after an approved business/technical requirement.
5. Paid service only with explicit numeric approval.

## 6. Current non-goals

No backend, cloud database, identity service, AI inference API, telemetry, marketplace, payment processor, remote user-code execution, or production deployment in this checkpoint.
