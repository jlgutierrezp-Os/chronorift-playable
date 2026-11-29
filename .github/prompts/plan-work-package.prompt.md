---
name: plan-work-package
description: Create a bounded Chrono Rift work package with dependencies, budget, permissions, tests, and rollback.
---

Plan a Chrono Rift work package.

Inputs: ${input:objective:What outcome must be achieved?} ${input:constraints:Known constraints or checkpoint?}

Return:
1. Outcome and non-goals.
2. Macro/Meso/Micro/Atomic work breakdown.
3. Reusable assets/contracts to inspect before creating anything.
4. Dependency candidates ranked by necessity, including local/free alternatives.
5. Permission matrix and data-flow boundaries.
6. Budget estimate and maximum exposure; default USD 0.
7. Acceptance tests, evidence, rollback, and human approval gates.
8. Branch and PR plan.
Do not implement or add dependencies during planning.
