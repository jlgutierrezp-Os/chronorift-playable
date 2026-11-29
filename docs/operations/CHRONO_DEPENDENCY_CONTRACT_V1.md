# CHRONO_RIFT_DEPENDENCY_CONTRACT_V1

- Status: governance baseline / draft
- Scope: development, test, documentation, and future runtime dependencies
- Default incremental budget: USD 0
- Applies to: packages, SDKs, CLIs, hosted services, APIs, agent skills, MCP connectors, fonts, assets, and external datasets

## 1. Admission rule

A dependency is admitted only when a documented requirement cannot be met adequately by existing project code, platform primitives, or a lower-cost local tool. Convenience alone is insufficient.

## 2. Required contract fields

| Field | Requirement |
|---|---|
| dependency_id | Stable unique ID |
| name/provider | Exact package, service, or tool |
| category | runtime, build, test, docs, agent, hosting, storage, identity, AI, analytics, media, funding |
| purpose | Specific requirement and measurable benefit |
| lifecycle | proposed, evaluated, approved, active, deprecated, removed |
| scope | local, dev-only, test-only, preview, production |
| version_policy | exact pin/range and update owner |
| license | SPDX identifier or documented service terms |
| permissions | Files, repo, network, account roles, scopes |
| data_access | Data classes accessed |
| data_egress | What leaves the device/repository and where |
| secrets | None / secret names only / human-managed secret required |
| network | offline, optional, required |
| cost | currency, fixed/variable, free quota, overage, billing unit |
| budget_cap | explicit maximum per task/month; USD 0 by default |
| owner | responsible role |
| alternative | lower-cost/local alternative |
| removal | steps to remove and restore prior behavior |
| evidence | official docs, tests, benchmark, license |
| approval | pending, human-approved, rejected |
| review_date | date for re-evaluation |

## 3. Dependency classes

- **D0 — Existing capability:** already present in repo or connected tool; no new install.
- **D1 — Local/open-source:** runs locally; license and maintenance still reviewed.
- **D2 — Hosted free/allowance:** account/plan-dependent; use only after quota and terms verification.
- **D3 — Paid/usage-based:** requires explicit human approval with a numeric ceiling.
- **D4 — Sensitive/privileged:** secrets, account roles, user data, production, external intake; separate approval regardless of price.

## 4. Admission gates

1. State the requirement and success metric.
2. Search existing repo, standards, and installed tools.
3. Compare at least one local/no-new-dependency alternative.
4. Review license, maintenance, supply chain, permissions, data flow, limits, and cost.
5. Define adapter boundary, tests, rollback, and removal.
6. Record approval before installation or provisioning.
7. Recheck cost and permissions at each material version or usage change.

## 5. Local-first requirements

- Core functions must work with network disconnected.
- Hosted services may provide optional sync, backup, collaboration, distribution, or publishing only.
- Local source of truth and export/import must remain available.
- No external code execution from user-created resources.
- No hidden telemetry or data transfer.
- Graceful degradation is mandatory when a service is unavailable.

## 6. Prohibited by default

No database/backend, hosted auth, AI API, analytics, remote execution, cloud sync, marketplace, payment processor, paid asset, or production hosting dependency is admitted by default. Each needs a concrete approved requirement.

## 7. Review and exit

Every active dependency is reviewed at each release/checkpoint. Remove dependencies that are unused, replaceable by platform primitives, exceed budget, weaken offline behavior, or have an unacceptable license/security posture.
