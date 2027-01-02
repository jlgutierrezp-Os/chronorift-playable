# CP046 — ChronoRift consumer adapter for K2A-FSM-001

**State:** candidate consumer adapter; read-only and contract-level.  
**Provider:** `jlgutierrezp-Os/aid-os-luu-atlas-kernel`, contract `K2A-FSM-001 v0.1.0`.  
**Consumer:** `jlgutierrezp-Os/chronorift-playable`.  
**Scope:** map verified CP044 prime-engine provenance into the provider's `EVIDENCE_BOUND -> INTEGRATION_PENDING` evidence requirements.

## Inputs

The adapter accepts two typed records:
- `providerContract`: contract ID/version, provider repository, exact commit SHA, canonical path and YAML blob SHA.
- `primeEngineEvidence`: consumer repository/branch/commit, engine/test paths and blob SHAs, local test result, and exact-head workflow run.

The consumer adapter fails closed when repository identity, contract version, paths, SHAs, workflow result or exact-head binding do not match the CP044 evidence.

## Output

`buildIntegrationPendingEvidence(input)` returns the four provider-required fields:
- `consumer_owner`
- `adapter_contract`
- `compatibility_matrix`
- `integration_plan`

The compatibility matrix maps the provider lifecycle to ChronoRift's domain labels. It explicitly does not claim game/UI integration, deployment, playable confirmation, durable checkpoint/resume or 100M-scale validation.

## Idempotency and effect boundary

This adapter is pure and read-only. It does not generate or normalize request digests, create idempotency keys, persist receipts, write a second ledger, dispatch game events, mutate prime-engine state or activate runtime. Agent-LUU remains the shared intent/idempotency authority; any future side-effect receipt remains owned by the effect-owning consumer.

## Reproduction

```bash
node --test games/infinity-void-prime/tests/k2a-consumer-adapter.test.mjs
```

The fixture pins the provider K2A contract and the CP044 engine/test/workflow evidence. Its test-only marker is not an authoritative LUU digest or a durable consumer receipt.

## Non-goals

- No modification to published Infinity Void Prime HTML or ChronoRift gameplay runtime.
- No game/UI wiring or score/progression changes.
- No external network call or cross-repository write.
- No merge, deployment or runtime activation.
