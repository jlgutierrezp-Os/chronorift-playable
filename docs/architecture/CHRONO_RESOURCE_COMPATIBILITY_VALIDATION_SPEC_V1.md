# CHRONO_RESOURCE_COMPATIBILITY_VALIDATION_SPEC_V1

- Status: micro-level validation algorithm candidate
- Version: 1.0.0-draft
- Checkpoint: CHRONO_RESOURCE_COMPATIBILITY_CP01

## 1. Purpose

Define how the factory determines whether a resource can be used in a project or experience. Compatibility is a tested relationship, not a free-form tag or an author claim.

## 2. Compatibility tuple

Every evaluation is scoped to:

`(resource_id, resource_version, project_id, experience_id, runtime_adapter, platform_profile, capability_set)`

A compatibility result applies only to this tuple and the exact versions/evidence recorded.

## 3. Validation pipeline

1. **Identity** — validate manifest identity and version.
2. **Integrity** — verify content hashes and package path safety.
3. **Origin** — inspect provenance and source references.
4. **Rights** — verify declared license and intended use permission.
5. **Schema** — validate manifest and interface schemas.
6. **Dependencies** — resolve required dependencies and version ranges.
7. **Capabilities** — ensure the resource requests only permitted declarative effects.
8. **Platform/runtime** — verify required platform and adapter support.
9. **Interfaces** — compare I/O type, units, coordinate frame, and event contract.
10. **Experience** — verify family/mode capability fit.
11. **Performance** — compare resource budget against target profile.
12. **Resource tests** — run isolated conformance tests.
13. **Integration tests** — test in the target experience.
14. **Cross-experience tests** — only claim portability for additional tested targets.
15. **Decision** — emit result, reasons, evidence, and expiry/revalidation trigger.

## 4. Outcomes

- COMPATIBLE: all required gates pass for this exact target.
- COMPATIBLE_WITH_ADAPTER: all gates pass using a declared, tested adapter.
- BLOCKED: missing evidence, unresolved rights, or an unmet required dependency.
- INCOMPATIBLE: a known interface/platform/capability conflict exists.
- REJECTED: a security, integrity, or policy violation exists.
- UNKNOWN: not evaluated; must never be treated as compatible.

## 5. Hard rejection conditions

- executable code or script payload not explicitly authorized by a later separate policy;
- network, filesystem, shell, credential, or process capabilities requested by a resource;
- path traversal, archive bomb, malformed manifest, or hash mismatch;
- missing/contradictory rights evidence for the intended use;
- required dependency cannot be resolved;
- incompatible units or coordinate frames without adapter;
- critical validation failure;
- resource attempts to mutate another resource or canonical project data outside its declared contract.

## 6. Adapter contract

An adapter declares:
- adapter ID/version;
- source and target interface versions;
- conversion semantics;
- lossiness and precision;
- supported platforms;
- performance overhead;
- test evidence;
- rollback behavior.

Adapters are explicit resources with their own manifests and compatibility tests.

## 7. Cache and invalidation

A cached compatibility result is keyed by hashes/versions of:
- resource manifest and content;
- dependencies;
- adapter;
- target runtime and platform profile;
- experience profile;
- validation policy version.

Any changed input invalidates the cached result. "Previously compatible" is not proof for a new version or target.

## 8. Report shape

A validation report includes:
- report ID/version;
- exact compatibility tuple;
- decision/outcome;
- passed and failed gates;
- findings with severity and stable codes;
- evidence references and hashes;
- adapter path if used;
- timestamp and validator version;
- recommended next action.

## 9. Required tests

- valid and invalid SemVer ranges;
- missing and cyclic dependencies;
- unit mismatch and coordinate-frame mismatch;
- platform/runtime mismatch;
- rights missing/denied/unknown;
- content hash mismatch;
- malicious path and oversized archive fixtures;
- unsupported capability request;
- adapter conversion and round-trip error bounds;
- stale cache invalidation;
- same resource version tested against two different experience targets;
- cross-experience portability claim requires independent evidence.
