# CHRONO_RIFT_PERMISSION_AND_BUDGET_REGISTER_V1

- Status: active governance register / draft
- Project: Chrono Rift
- Budget currency: USD
- Default additional spend authorization: **0 USD**
- Last reviewed: 2026-11-29

## 1. Permission model

Delegation is task-scoped. Use the narrowest capability that can complete the task; do not elevate account roles to make automation easier. A tool connection does not grant new account permissions.

| Capability | Current delegation | Boundary |
|---|---|---|
| Read repository, branches, files, PRs | Allowed for Chrono Rift task scope | No secret extraction |
| Create task branch and commit scoped docs/contracts | Allowed | Never direct to main |
| Open/update draft PR and comments | Allowed | Human review before merge |
| Read public documentation and standards | Allowed | Prefer primary sources |
| Local analysis and validation | Allowed | No external upload of project data |
| Install dependencies | Not pre-approved | Dependency contract + approval gate |
| Modify GitHub org/repo roles or settings | Not allowed | Human approval |
| Add GitHub Actions/workflows | Not pre-approved | Separate scope and security review |
| Vercel project linking/deploy/env changes | Not allowed by default | Human approval |
| Cloudflare account/resource/billing changes | Not allowed by default | Human approval |
| Canva creation/editing | Task-dependent | No paid assets/credits without approval |
| Access/create/rotate secrets | Not allowed | Human handles secret entry |
| Merge PR / deploy / publish / monetize | Not allowed | Explicit human approval |
| External file intake or execution | Not allowed | Separate security architecture approval |

## 2. Current dependency and usage ledger

| ID | Tool | Purpose | Permission used | Data exposure | Incremental cost authorized | State |
|---|---|---|---|---|---:|---|
| TOOL-GITHUB-01 | GitHub connector | Read repo, create branch/files, maintain PR | Repo-scoped read/write operations used through connected tool | Repository docs/contracts/metadata | 0 USD additional authorized | Active for docs/PR |
| TOOL-WEB-01 | Web research | Official documentation and standards research | Public read-only | Search queries only | 0 USD additional authorized | Active |
| TOOL-VERCEL-01 | Vercel connector | Future read-only project/deployment inspection when needed | No account changes authorized | Not used in this work package | 0 USD | Available, inactive |
| TOOL-CLOUDFLARE-01 | Cloudflare connector | Future docs/account discovery when needed | No resource/billing changes authorized | Not used in this work package | 0 USD | Available, inactive |
| TOOL-CANVA-01 | Canva connector | Optional diagrams/presentations | No paid generation or asset purchase authorized | Only user-approved design brief/assets | 0 USD | Available, inactive |
| DEP-LOCAL-01 | Local tooling | JSON/Markdown validation and analysis | Local workspace only | No external transfer | 0 USD | Proposed; no package install |

## 3. Budget rules

- USD 0 is the default cap for incremental project spending.
- Free quotas are not assumed. Confirm current account plan, usage, billing unit, quota, and overage before use.
- Usage-based services require a numeric per-task and monthly cap approved by the user.
- Evaluation and design of repository self-funding are authorized. GitHub Sponsors is the first candidate. No sponsor profile, `.github/FUNDING.yml`, donation link, paid tier, asset sale, payout, or revenue sharing is activated until rights, eligibility, tax, platform, moderation, and fraud controls are reviewed and the human owner explicitly approves. GitHub documents no fee for personal-account sponsorships and up to 6% for organization sponsorships; verify current terms before activation.
- Revenue, if later approved, must be tracked separately from project operating budget and creator balances.

## 4. Permission-use audit entry template

| Date | Task/PR | Tool/dependency | Action | Scope/permission | Data touched | Cost | Approval | Result |
|---|---|---|---|---|---|---:|---|---|
| 2026-11-29 | PR #22 / CP02 | TOOL-GITHUB-01 | Read repo, create branch, create/update scoped documentation and contracts, open draft PR | Repository docs and PR only; no main write, merge, or deployment | Public repository docs/contracts/metadata | 0 additional | User's task authorization | PR #22 |
| YYYY-MM-DD | PR/issue | ID | Read/write/deploy/etc. | Exact scope | Data class | USD | Ref | Evidence |

## 5. Approval request format

Before any non-zero spend or expanded permission, present:
1. Requirement and why free/local alternatives fail.
2. Exact provider, product, plan, billing unit, and current official pricing.
3. Maximum one-time and recurring spend in USD.
4. Quota/overage and automatic-spend behavior.
5. Exact permission scopes and data exposure.
6. Reversibility, cancellation, deletion, and migration path.
7. A clear yes/no approval request.

No response means no approval.
