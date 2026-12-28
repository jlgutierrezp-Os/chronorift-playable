# Research tool registry

All tools are versioned, typed, and inert until their specific use is authorized.

## Required ToolRecord

| Field | Type | Meaning |
|---|---|---|
| tool_id | String | Stable tool identifier |
| domain | Enum | geometry, mathematics, algorithms, visualization, data, wolfram |
| version | SemVer | Independent tool version |
| input_schema | JSON Schema | Typed input contract |
| output_schema | JSON Schema | Typed output contract |
| preconditions | String[] | Conditions required before execution |
| postconditions | String[] | Conditions guaranteed after successful execution |
| invariants | String[] | Properties that must remain true |
| determinism | Enum | deterministic, seeded, nondeterministic |
| complexity | String | Time/space complexity or bounded estimate |
| failure_modes | String[] | Explicit errors and recovery behavior |
| provenance | URI[] | Source documentation and implementation |
| tests | URI[] | Fixtures and validation evidence |
| approval_gate | Enum | none, human_review, explicit_human_approval |
| rollback | String | Reversal or prior version pointer |

## Domains

- geometry: graph layout, coordinates, transforms, spatial indexes.
- mathematics: exact/modular arithmetic, graph metrics, set theory, statistics.
- algorithms: canonicalization, hashes, deduplication, bounded graph traversal.
- visualization: SVG, pivot/crosstab tables, histograms, responsive interaction.
- data: import, schema validation, typing, provenance, normalization, export.
- wolfram: independent symbolic calculation and audit scripts.

## Change lifecycle

PROPOSED → TYPED → TESTED → REVIEWED → APPROVED → RELEASED

Every transition creates a log record. A failing test returns the tool to PROPOSED or REVIEWED; do not overwrite the last accepted version. No tool is activated merely because its specification exists.
