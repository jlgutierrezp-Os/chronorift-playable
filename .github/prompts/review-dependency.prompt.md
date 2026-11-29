---
name: review-dependency
description: Evaluate a proposed dependency for Chrono Rift necessity, cost, permissions, security, and local-first compatibility.
---

Evaluate this dependency/service: ${input:dependency:Name, package, or service}.

Assess:
- Concrete requirement it satisfies and why existing code/tools are insufficient.
- Local-first/offline behavior and graceful degradation.
- License, maintenance, versioning, transitive dependencies, supply-chain risk.
- Permissions, secrets, data access/egress, retention, region, and deletion.
- Free tier and current pricing/quota with official evidence; include overage and hidden costs.
- Reversible integration boundary, alternatives, removal plan, and tests.
- Recommendation: REJECT, DEFER, LOCAL-ONLY EXPERIMENT, or APPROVE-WITHIN-ZERO-COST.
Any non-zero spend requires a separate human approval request.
