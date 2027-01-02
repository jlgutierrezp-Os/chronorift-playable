# CHRONO_PROJECT_LIFECYCLE_STATE_MACHINE_V1

- Status: meso-level lifecycle candidate
- Version: 1.0.0-draft
- Checkpoint: CHRONO_PROJECT_LIFECYCLE_CP01

## 1. Project lifecycle

```text
DRAFT
  -> CONFIGURING
  -> RESOLVING_DEPENDENCIES
  -> VALIDATING
  -> READY_FOR_PROTOTYPE
  -> PROTOTYPE
  -> FROZEN
  -> PACKAGED

Any pre-package state may enter BLOCKED when a required contract, dependency,
rights check, safety check, or validation fails. BLOCKED returns only to the
earliest state whose inputs changed. RETIRED is terminal for a project version.
```

No PUBLISHED or COMMERCIAL state is defined in this contract. Those states belong to a later distribution/marketplace decision.

### State meanings

| State | Entry condition | Allowed actions | Exit condition |
|---|---|---|---|
| DRAFT | Project ID created | Define intent and constraints | Minimum project manifest valid |
| CONFIGURING | Intent accepted | Select world, experiences, target platforms | Composition graph declared |
| RESOLVING_DEPENDENCIES | Composition graph exists | Resolve versions and dependencies | All required dependencies resolved |
| VALIDATING | Dependencies resolved | Run schema, rights, capability, safety, and quality checks | Required gates pass or BLOCKED |
| READY_FOR_PROTOTYPE | Validation passes | Generate local prototype plan | Prototype execution begins |
| PROTOTYPE | Local build exists | Play, measure, iterate, checkpoint | Human/technical acceptance or return to CONFIGURING |
| FROZEN | Scope and content frozen | Reproduce and package | Package validation passes |
| PACKAGED | Package and evidence exist | Local install/export | Retire or create a new version |
| BLOCKED | A required gate failed | Inspect findings, repair inputs | Return to affected earlier state |
| RETIRED | Project/version retired | Read/export/archive | Terminal |

## 2. Resource lifecycle

```text
DRAFT -> REGISTERED_UNVALIDATED -> LOCAL_VALIDATED
      -> INTEGRATION_VALIDATED -> CROSS_EXPERIENCE_VALIDATED
      -> APPROVED_FOR_INTERNAL_USE
      -> DEPRECATED / REJECTED
```

External resource intake is not active. If introduced in a later approved phase, it requires a separate pipeline:
RECEIVE -> QUARANTINE -> INSPECT -> RIGHTS_REVIEW -> VALIDATE -> CONVERT -> TEST -> HUMAN_APPROVE -> REGISTER.

## 3. Checkpoint transaction

A checkpoint is a durable record of:
- project and manifest version;
- source commit and branch;
- selected experience/world/resource versions;
- validation report hashes;
- local save/recovery format version;
- decisions accepted and still open;
- rollback anchor.

A checkpoint must not be marked clean if required validation has not run.

## 4. State invariants

- A project cannot enter READY_FOR_PROTOTYPE with unresolved required dependencies.
- A project cannot enter FROZEN with open critical/high findings.
- A project cannot be PACKAGED without a reproducible package manifest and validation evidence.
- A failed transition must not partially mutate the previous valid project state.
- State changes are recorded with actor, timestamp, source version, and reason.
- A project may have multiple experience profiles; each profile has its own validation status.
- Creating a new experience profile does not silently rewrite another profile's progression or save data.
