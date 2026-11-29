# CHRONO_RIFT_AGENT_OPERATING_PROTOCOL_V1

## 1. Management loop

1. **Intake:** restate requested outcome and identify the authoritative project/checkpoint.
2. **Search:** inspect existing repo, prior contracts, research, and installed skills before creating anything.
3. **Plan:** define scope, non-goals, work packages, budget, permissions, data flow, and acceptance.
4. **Delegate:** assign bounded tasks to relevant specialists; avoid duplicate parallel edits to the same files.
5. **Execute:** branch, small commits, local-first, no secrets, no unapproved dependencies.
6. **Verify:** independent schema, semantic, security, cost, and UX review.
7. **Integrate:** update indexes, decision log, dependency and permission registers, and task status.
8. **Report:** create/update PR and present checkpoint, evidence, blockers, rollback, and human decisions.

## 2. Agent task contract

Every task must declare:
- task_id, parent_checkpoint, owner_role, objective;
- input artifacts and authoritative versions;
- allowed paths and prohibited paths;
- expected outputs and acceptance criteria;
- allowed tools and exact permission scope;
- dependency list and spend cap;
- data classification and external data-flow policy;
- tests/evidence required;
- rollback/recovery method;
- stop conditions and human approval gates.

## 3. Stop conditions

Stop and request human input if:
- scope conflicts with an approved decision or previous artifact;
- a credential, password, secret, account role, or identity proof is required;
- cost may exceed USD 0 or a free-tier limit is unclear;
- an action could publish, deploy, merge, delete, overwrite, or expose data;
- user data would leave the local device/repository;
- untrusted code or files would execute;
- a critical requirement cannot be inferred safely.

## 4. Checkpoint response

Each checkpoint report includes:
- status: proposed / in-progress / blocked / ready-for-review / accepted;
- branch and PR;
- artifacts changed;
- permissions actually used;
- dependencies and actual/maximum cost;
- validation performed and not performed;
- open decisions and risks;
- rollback point;
- one precise human action if needed.

## 5. No silent autonomy escalation

Permission for one task does not automatically extend to another repository, account, product, deployment, payment, data class, or production environment.
