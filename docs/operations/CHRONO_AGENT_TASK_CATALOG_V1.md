# CHRONO_RIFT_AGENT_TASK_CATALOG_V1

This catalog maps task types to reusable agent profiles. Actual execution depends on agent availability in the user's chosen client/plan.

| Task type | Agent profile | Input | Expected artifact | Required review |
|---|---|---|---|---|
| Product architecture | chrono-architecture | Product scope, prior ADRs, CP01-R1/R2 | Macro/Meso/Micro contracts | Manager + contract QA |
| Local persistence/offline | chrono-local-first | Data lifecycle, platform targets | Save/export/recovery contracts and tests | Security/cost + QA |
| Schema and conformance | chrono-contract-qa | Schemas, examples, invariants | Validation report, fixtures, defect list | Independent human/manager |
| Dependency/security/budget | chrono-security-cost | Candidate package/service | Dependency contract and risk/cost record | Manager + human for paid/sensitive |
| Work package orchestration | chrono-development-manager | Approved request | Task plan, delegation, PR summary | Human checkpoint |
| Documentation | Repository instructions + docs task prompts | Approved decisions and evidence | Manuals, indexes, decision records | Manager |

## Task statuses

BACKLOG → READY → IN_PROGRESS → REVIEW → READY_FOR_HUMAN → ACCEPTED
Alternate states: BLOCKED, REWORK, DEFERRED, REJECTED.

No task is ACCEPTED merely because an agent completed it.
