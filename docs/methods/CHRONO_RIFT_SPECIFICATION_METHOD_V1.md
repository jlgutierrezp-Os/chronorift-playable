# CHRONO_RIFT_SPECIFICATION_METHOD_V1

- Status: proposed engineering method
- Version: 1.0.0-draft
- Applies to: product, architecture, systems, resources, runtime, tools, and operations
- Checkpoint: CHRONO_SPEC_METHOD_CP01

## 1. Purpose

Provide one repeatable method for translating product intent and research into traceable, testable, implementable specifications at Macro, Meso, Micro, and Atomic/Quirurgical levels.

The method is iterative and dependency-aware. It does not require every domain to reach atomic detail before any prototype can be tested.

## 2. Four specification levels

### 2.1 Macro — product and system intent

Capture:
- user/player and stakeholder needs;
- product boundaries and non-goals;
- operating context and platform constraints;
- architecture principles and quality attributes;
- domain map and major flows;
- alternatives and strategic risks;
- measurable outcomes and decision gates.

Artifacts:
- product brief;
- context and container diagrams;
- capability map;
- system quality goals;
- architecture decision records (ADRs);
- risk register.

Exit criteria:
- scope is unambiguous;
- major concepts have canonical definitions;
- critical assumptions are labeled;
- major alternatives are recorded;
- no unresolved contradiction blocks decomposition.

### 2.2 Meso — subsystem and module design

For each subsystem define:
- responsibility and ownership;
- inputs, outputs, events, and state;
- interfaces and contracts;
- dependencies and forbidden dependencies;
- lifecycle and failure behavior;
- data ownership and persistence;
- security/capability boundary;
- performance budget;
- integration and acceptance tests.

Artifacts:
- subsystem specification;
- module map;
- sequence/state diagrams;
- interface contracts;
- dependency graph;
- test strategy.

Exit criteria:
- responsibilities do not overlap ambiguously;
- dependencies are acyclic or explicitly justified;
- each interface has a consumer/provider;
- error and recovery paths are defined;
- integration tests can be designed.

### 2.3 Micro — component and algorithm design

Define:
- component identity and version;
- preconditions and postconditions;
- state machine;
- event semantics;
- algorithm and complexity expectations;
- data structures and serialization;
- boundary and error cases;
- timing, units, coordinate frames, numerical tolerances;
- test vectors and observable outputs.

Artifacts:
- component specification;
- event catalog;
- state transition tables;
- algorithms/pseudocode;
- schema examples;
- unit and property tests.

Exit criteria:
- implementers do not need to infer behavior;
- each state transition has a trigger and outcome;
- deterministic behavior is specified where required;
- failure handling is explicit.

### 2.4 Atomic / surgical — exact implementation contract

Define where relevant:
- exact field names, types, nullability, defaults, ranges, units;
- enum values and version semantics;
- formula, constants, coordinate frame, precision and tolerances;
- ordering, idempotency, retry and timeout rules;
- hash/canonicalization rules;
- error identifiers and recovery action;
- exact test fixtures and expected outputs;
- compatibility and migration behavior;
- resource limits and denial conditions.

Artifacts:
- executable JSON Schema or equivalent;
- conformance fixtures;
- reference implementation or pseudocode;
- test vectors;
- migration tests;
- acceptance checklist.

Atomic detail is required only for decisions that affect interoperability, correctness, safety, persistence, performance, or costly change.

## 3. Requirement quality

Every requirement must be:
- singular: one verifiable obligation;
- necessary: traceable to a user need, risk, law, standard, or architecture decision;
- unambiguous: avoid "fast", "easy", "robust" without a measure;
- feasible: within known platform/resource constraints;
- verifiable: has an inspection, analysis, test, or human evaluation method;
- uniquely identified and versioned.

Requirement identifiers:
- CR-PROD-NNN: product
- CR-ARCH-NNN: architecture
- CR-SYS-NNN: system
- CR-MOD-NNN: module
- CR-RES-NNN: resource
- CR-UX-NNN: experience/usability
- CR-SEC-NNN: security/privacy
- CR-PERF-NNN: performance
- CR-OPS-NNN: operations
- CR-TEST-NNN: validation

Use requirement states: PROPOSED, ACCEPTED, IMPLEMENTED, VERIFIED, REJECTED, SUPERSEDED. Never mark VERIFIED from a plan or a successful schema parse alone.

## 4. Traceability chain

Maintain bidirectional links:

Player/stakeholder need
  -> product requirement
  -> capability
  -> subsystem/module
  -> contract/schema
  -> implementation path
  -> test/fixture
  -> evidence
  -> decision/checkpoint

A requirement without an implementation or validation plan is incomplete. An implementation without a requirement, defect, or explicit exploratory purpose is suspect.

## 5. Evidence classes

- E0: assertion or idea, not independently checked.
- E1: primary documentation or source artifact inspected.
- E2: reproducible static analysis or schema validation.
- E3: automated test executed on a pinned commit.
- E4: integration/performance test executed in a declared environment.
- E5: target-device or human play test with recorded protocol and outcome.
- E6: independent review or replication.

Evidence levels are not interchangeable. Do not describe E2 as a runtime test or E5 as broad statistical validation.

## 6. Research protocol

1. Translate the question into a bounded research brief.
2. Search standards bodies, official documentation, primary research, and maintained reference implementations first.
3. Capture title, publisher/author, version/date, URL, access date, scope, and claim supported.
4. Separate normative requirements from informative guidance and opinion.
5. Compare at least two credible alternatives for high-cost or high-risk decisions.
6. Record maturity, license, maintenance, target support, migration risk, performance evidence, and lock-in.
7. Identify gaps and contradictions; do not average conflicting claims.
8. Turn findings into a decision record or explicit open question.
9. Preserve negative findings and rejected alternatives.

"Doctoral-level" means depth, rigor, reproducibility, critical synthesis, and transparent uncertainty; it does not mean a claim of academic degree, peer review, or formal certification.

## 7. Design review and decision protocol

Every major decision record includes:
- ID, date, status, owner;
- context and forces;
- decision drivers and constraints;
- alternatives considered;
- evidence and confidence;
- selected option and rationale;
- consequences, trade-offs, and reversibility;
- validation plan and review date.

Statuses: PROPOSED, ACCEPTED, REJECTED, SUPERSEDED. Approval of one document does not silently approve every open decision it contains.

## 8. Change and version policy

- Immutable identifiers; versions change independently.
- SemVer for public resource/API contracts where compatibility rules are defined.
- MAJOR: incompatible contract change.
- MINOR: additive compatible capability.
- PATCH: correction that preserves contract behavior.
- Schema changes require positive and negative fixtures.
- Migration must preserve the previous source and produce a rollback path.
- Deprecated resources remain discoverable with a replacement pointer; never silently reuse identifiers.

## 9. Definition of ready

A work item is ready for implementation when:
- purpose, scope, and non-goals are explicit;
- dependencies and contracts are stable enough;
- acceptance criteria are measurable;
- test fixtures exist or are specified;
- security/privacy and performance implications are reviewed;
- rollback is possible;
- required approvals are present.

## 10. Definition of done

A work item is done only when:
- implementation matches the accepted specification;
- required tests pass on a pinned commit;
- docs, schemas, indexes, and changelog are updated;
- evidence is linked;
- known limitations are recorded;
- rollback/recovery is tested where applicable;
- the PR is reviewed and accepted by the authorized human.

## 11. Complexity control

Prefer the smallest architecture that satisfies validated requirements. Do not introduce microservices, distributed databases, custom physics engines, plug-in execution, Kubernetes, or a new programming language without a measured need and a documented decision.

Use prototypes to answer high-uncertainty questions, not as hidden production commitments.

## 12. Core references

- ISO/IEC/IEEE 29148:2018: https://www.iso.org/standard/72089.html
- ISO/IEC/IEEE 42010:2022: https://www.iso.org/standard/74393.html
- ISO/IEC/IEEE 12207:2026: https://www.iso.org/standard/90219.html
- ISO/IEC 25010:2023: https://www.iso.org/standard/78176.html
- arc42 architecture decisions: https://docs.arc42.org/section-9/
- NIST SSDF SP 800-218: https://csrc.nist.gov/pubs/sp/800/218/final
