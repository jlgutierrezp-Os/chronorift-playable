---
applyTo: "docs/contracts/**/*.json,docs/examples/**/*.json"
---

# Contract and schema authoring rules

- Use JSON Schema Draft 2020-12 for machine-readable contracts unless a documented interoperability reason requires another format.
- Include stable identifiers, explicit versioning, units, coordinate frames, lifecycle, compatibility, and validation semantics where relevant.
- Distinguish schema validity from domain-semantic validity and runtime conformance.
- Avoid arbitrary executable code in manifests. Profiles select registered capabilities and bounded parameters only.
- Use explicit references and verify they resolve in the repository.
- Prefer additive MINOR changes; incompatible changes require MAJOR versioning and migration notes.
- Include valid and invalid fixtures, boundary cases, and cross-reference tests.
- Never claim full schema validation from JSON parsing or a hand-written subset validator.
- Keep examples generic enough to demonstrate reuse beyond the torus/racing pilot.
